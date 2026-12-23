import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "wouter";
import {
  ShieldCheck, Lock, Mail, LogOut, LayoutDashboard, Users, Stethoscope, CalendarCheck,
  FileText, CreditCard, Clock, Plus, Pencil, Trash2, X, Search, HeartPulse, Bone,
  Wifi, WifiOff, IndianRupee, UserPlus, Eye, Globe, BadgeCheck
} from "lucide-react";
import { Logo, inputCls, labelCls } from "@/components/Layout";
import {
  ADMIN, getAdminSession, setAdminSession, getDoctors, saveDoctors, getAppointments, saveAppointments,
  getReports, getUsers, getPayments, Doctor, initials, inr, formatTime12h, HOSPITAL, SPECIALTIES
} from "@/lib/store";
import { toast } from "sonner";

/* ================= SEPARATE ADMIN LOGIN ================= */
export function AdminLoginPage(){
  const [,navigate]=useLocation();
  const [form,setForm]=useState({email:"",password:""});
  const [showPw,setShowPw]=useState(false);
  useEffect(()=>{ if(getAdminSession()) navigate("/admin"); },[navigate]);

  const submit=(e:any)=>{ e.preventDefault();
    if(form.email.trim().toLowerCase()!==ADMIN.email || form.password!==ADMIN.password){
      toast.error("Invalid admin credentials. Use admin@apollocare.in / admin123");
      return;
    }
    setAdminSession({name:ADMIN.name,email:ADMIN.email,loginAt:new Date().toISOString()});
    toast.success("Welcome, Admin! Logged in successfully.");
    navigate("/admin");
  };

  return <div className="min-h-screen bg-teal-700 flex flex-col">
    <div className="bg-teal-600 text-white text-xs sm:text-sm"><div className="container py-2.5 flex justify-between flex-wrap gap-2"><span className="font-bold flex items-center gap-2"><ShieldCheck className="w-4 h-4"/> ApolloCare Hospital — Restricted Area</span><span className="font-bold">Admin Access Only • 24/7</span></div></div>
    <div className="flex-1 grid lg:grid-cols-2">
      <div className="hidden lg:flex flex-col justify-center p-14 bg-zinc-950 text-white">
        <span className="inline-flex w-fit items-center gap-2 bg-teal-600 px-4 py-1.5 rounded-full text-xs font-black tracking-wider"><Lock className="w-3.5 h-3.5"/> SEPARATE ADMIN LOGIN</span>
        <h1 className="text-5xl font-black leading-tight mt-6">Hospital<br/><span className="text-teal-500">Admin Panel</span></h1>
        <p className="text-zinc-400 mt-4 max-w-md">Manage patients, recruit doctors, change doctor timings, online availability, appointments, reports and payments — all from one secure dashboard.</p>
        <div className="grid grid-cols-3 gap-3 mt-10 max-w-lg">
          {[["👥","Patients & Bookings"],["🩺","Recruit Doctors"],["🕐","Doctor Timings"]].map(([i,l])=><div key={l} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 text-center"><p className="text-2xl">{i}</p><p className="text-xs font-bold mt-2 text-zinc-300">{l}</p></div>)}
        </div>
        <p className="text-xs text-zinc-500 mt-10">This login is separate from patient login. Patients cannot access this panel.</p>
      </div>
      <div className="flex items-center justify-center p-6 bg-white">
        <div className="w-full max-w-md">
          <div className="flex justify-center mb-6"><Logo/></div>
          <div className="border-2 border-teal-700 rounded-[2rem] p-8 shadow-[8px_8px_0_#0d9488]">
            <div className="flex items-center gap-3">
              <span className="w-14 h-14 bg-teal-700 rounded-2xl flex items-center justify-center"><ShieldCheck className="w-8 h-8 text-teal-100"/></span>
              <div><h1 className="text-2xl font-black leading-none">Admin Login</h1><p className="text-sm text-zinc-500 mt-1">Only for hospital administrators</p></div>
            </div>
            <form onSubmit={submit} className="mt-7 space-y-4">
              <div><label className={labelCls}>Admin Email</label><div className="relative"><Mail className="w-5 h-5 absolute left-3 top-3.5 text-zinc-400"/><input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className={inputCls+" pl-11"} placeholder="admin@apollocare.in"/></div></div>
              <div><label className={labelCls}>Admin Password</label><div className="relative"><Lock className="w-5 h-5 absolute left-3 top-3.5 text-zinc-400"/><input required type={showPw?"text":"password"} value={form.password} onChange={e=>setForm({...form,password:e.target.value})} className={inputCls+" pl-11 pr-20"} placeholder="••••••••"/><button type="button" onClick={()=>setShowPw(!showPw)} className="absolute right-3 top-3 text-xs font-black text-teal-700">{showPw?"HIDE":"SHOW"}</button></div></div>
              <button className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3.5 rounded-xl font-black flex items-center justify-center gap-2"><ShieldCheck className="w-5 h-5"/>Login to Admin Panel</button>
            </form>
            <div className="bg-teal-50 border border-teal-200 rounded-xl p-4 mt-5 text-sm">
              <p className="font-black text-teal-900">🔑 Demo Admin Credentials</p>
              <p className="mt-1">Email: <b>admin@apollocare.in</b><br/>Password: <b>admin123</b></p>
              <button onClick={()=>setForm({email:ADMIN.email,password:ADMIN.password})} className="mt-2 text-teal-700 font-black text-xs underline">Auto-fill demo credentials →</button>
            </div>
            <p className="text-center text-sm text-zinc-500 mt-5">Are you a patient? <Link href="/login" className="text-teal-700 font-black">Patient Login →</Link></p>
          </div>
          <p className="text-center text-xs text-zinc-400 mt-5">ApolloCare Hospital • {HOSPITAL.phone} • Open 24/7</p>
        </div>
      </div>
    </div>
  </div>;
}

/* ================= ADMIN PANEL ================= */
type Tab = "dashboard"|"doctors"|"recruit"|"timings"|"patients"|"appointments"|"payments";

const emptyDoctor:Doctor={id:"",name:"",specialty:"Cardiologist",role:"",exp:5,fee:800,timing:"9:00 AM – 5:00 PM",days:"Mon – Sat",rating:4.8,patients:"New",color:"bg-teal-600",bio:"",online:true,email:"",phone:"",qualification:""};

function Toggle({on,onChange}:{on:boolean;onChange:(v:boolean)=>void}){
  return <button type="button" onClick={()=>onChange(!on)} aria-pressed={on} className={`relative w-14 h-8 rounded-full transition shrink-0 ${on?"bg-green-600":"bg-zinc-400"}`}><span className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow transition-all ${on?"right-1":"left-1"}`}/></button>;
}

export function AdminPanelPage(){
  const [,navigate]=useLocation();
  const admin=getAdminSession();
  const [tab,setTab]=useState<Tab>("dashboard");
  const [doctors,setDoctors]=useState<Doctor[]>([]);
  const [appts,setAppts]=useState<any[]>([]);
  const [reports,setReports]=useState<any[]>([]);
  const [users,setUsers]=useState<any[]>([]);
  const [payments,setPayments]=useState<any[]>([]);
  const [q,setQ]=useState("");
  const [form,setForm]=useState<Doctor>(emptyDoctor);
  const [editing,setEditing]=useState(false);
  const [timingForm,setTimingForm]=useState<{id:string;start:string;end:string;days:string}|null>(null);

  const loadAll=()=>{ setDoctors(getDoctors()); setAppts(getAppointments()); setReports(getReports()); setUsers(getUsers()); setPayments(getPayments()); };
  useEffect(()=>{ if(!admin){ navigate("/admin/login"); return; } loadAll(); },[]); // eslint-disable-line
  if(!admin) return null;

  const persistDoctors=(list:Doctor[])=>{ setDoctors(list); saveDoctors(list); };
  const logout=()=>{ setAdminSession(null); toast.success("Admin logged out"); navigate("/admin/login"); };

  const stats=useMemo(()=>{
    const uniquePatients=new Set(appts.map((a:any)=>a.phone||a.patient)).size;
    const revenue=payments.reduce((s:number,p:any)=>s+(p.amount||0),0);
    const expectedRevenue=appts.reduce((s:number,a:any)=>s+(a.fee||0),0);
    return {
      patients: uniquePatients + users.length,
      uniquePatients,
      doctors: doctors.length,
      onlineDoctors: doctors.filter(d=>d.online).length,
      appointments: appts.length,
      cardiologists: doctors.filter(d=>d.specialty==="Cardiologist").length,
      physios: doctors.filter(d=>d.specialty==="Physiotherapy").length,
      reports: reports.length,
      revenue, expectedRevenue,
      registeredUsers: users.length,
    };
  },[doctors,appts,reports,users,payments]);

  const saveDoctor=(e:any)=>{ e.preventDefault();
    let list:Doctor[];
    if(editing){ list=doctors.map(d=>d.id===form.id?form:d); toast.success(`${form.name} updated successfully`); }
    else{ const nd={...form,id:"d"+Date.now(),joined:new Date().toISOString().slice(0,10),color:form.specialty==="Cardiologist"?"bg-teal-600":"bg-teal-700",rating:form.rating||4.8,patients:form.patients||"New"}; list=[nd,...doctors]; toast.success(`🎉 ${nd.name} recruited successfully! Now visible on Doctor Management page.`); }
    persistDoctors(list); setForm(emptyDoctor); setEditing(false); setTab("doctors");
  };
  const deleteDoctor=(d:Doctor)=>{ if(!confirm(`Remove ${d.name} from hospital?`))return; persistDoctors(doctors.filter(x=>x.id!==d.id)); toast.success("Doctor removed"); };
  const toggleOnline=(doc:Doctor,v:boolean)=>{ persistDoctors(doctors.map(d=>d.id===doc.id?{...d,online:v}:d)); toast.success(v?`${doc.name} is now ONLINE`:`${doc.name} is now OFFLINE`); };

  const saveTiming=(e:any)=>{ e.preventDefault(); if(!timingForm) return;
    const timing=`${formatTime12h(timingForm.start)} – ${formatTime12h(timingForm.end)}`;
    persistDoctors(doctors.map(d=>d.id===timingForm.id?{...d,timing,days:timingForm.days}:d));
    const doc=doctors.find(d=>d.id===timingForm.id);
    toast.success(`Timings updated for ${doc?.name}: ${timing} (${timingForm.days}) — live on website now`);
    setTimingForm(null);
  };
  const cancelAppt=(reg:string)=>{ if(!confirm("Cancel this appointment?"))return; const list=appts.filter((a:any)=>a.reg!==reg); setAppts(list); saveAppointments(list); toast.success("Appointment cancelled"); };

  const nav:[Tab,string,any][]=[
    ["dashboard","Dashboard",LayoutDashboard],["doctors","Doctors",Stethoscope],["recruit","Recruit Doctor",UserPlus],
    ["timings","Doctor Timings",Clock],["patients","Patients",Users],["appointments","Appointments",CalendarCheck],["payments","Payments & Reports",CreditCard],
  ];

  const filteredDoctors=doctors.filter(d=>(d.name+d.role+d.specialty).toLowerCase().includes(q.toLowerCase()));

  return <div className="min-h-screen bg-zinc-100 text-teal-950">
    {/* Admin top bar */}
    <header className="bg-teal-700 text-white sticky top-0 z-50 shadow">
      <div className="container flex items-center justify-between gap-3 py-3 flex-wrap">
        <div className="flex items-center gap-3"><span className="w-11 h-11 bg-teal-600 rounded-xl flex items-center justify-center"><ShieldCheck className="w-6 h-6"/></span><div><p className="font-black leading-none">ApolloCare <span className="text-teal-100">Admin Panel</span></p><p className="text-[11px] text-zinc-400 font-bold mt-1">Separate admin access • {admin.email}</p></div></div>
        <div className="flex items-center gap-2 flex-wrap">
          <Link href="/" className="border border-zinc-600 px-3 py-2 rounded-lg text-sm font-bold hover:bg-white hover:text-teal-950 flex items-center gap-1.5"><Globe className="w-4 h-4"/>View Website</Link>
          <Link href="/doctors" className="border border-zinc-600 px-3 py-2 rounded-lg text-sm font-bold hover:bg-white hover:text-teal-950 hidden sm:block">Doctor Page</Link>
          <span className="hidden md:flex items-center gap-2 bg-zinc-900 border border-zinc-700 px-3 py-2 rounded-full text-sm font-bold"><span className="w-8 h-8 rounded-full bg-teal-600 flex items-center justify-center text-xs font-black">A</span>{admin.name}</span>
          <button onClick={logout} className="bg-teal-600 px-4 py-2 rounded-lg text-sm font-black flex items-center gap-1.5 hover:bg-teal-600"><LogOut className="w-4 h-4"/>Admin Logout</button>
        </div>
      </div>
      <div className="bg-zinc-900 border-t border-zinc-800 overflow-x-auto"><div className="container flex gap-1 py-2 min-w-max">
        {nav.map(([k,label,Icon])=><button key={k} onClick={()=>{setTab(k); if(k==="recruit"&&!editing) setForm(emptyDoctor);}} className={`px-4 py-2.5 rounded-lg font-black text-sm flex items-center gap-2 whitespace-nowrap ${tab===k?"bg-teal-600 text-white":"text-zinc-300 hover:bg-zinc-800 hover:text-white"}`}><Icon className="w-4 h-4"/>{label}</button>)}
      </div></div>
    </header>

    <main className="container py-8">
      {tab==="dashboard" && <>
        <div className="flex justify-between flex-wrap gap-3 items-end"><div><p className="text-teal-700 font-black text-xs tracking-widest">ADMIN DASHBOARD</p><h1 className="text-3xl font-black mt-1">Hospital Overview</h1><p className="text-zinc-500 text-sm mt-1">Live counts from bookings, registrations and doctor management on this device.</p></div><button onClick={()=>setTab("recruit")} className="bg-teal-700 text-white px-5 py-3 rounded-xl font-black text-sm flex items-center gap-2"><UserPlus className="w-5 h-5"/>Recruit New Doctor</button></div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-7">
          {[
            {icon:Users,label:"Total Patients",value:stats.patients,sub:`${stats.uniquePatients} from bookings + ${stats.registeredUsers} registered`,color:"bg-teal-600"},
            {icon:Stethoscope,label:"Total Doctors",value:stats.doctors,sub:`${stats.cardiologists} Cardiologists • ${stats.physios} Physiotherapists • 7 specialities`,color:"bg-teal-700"},
            {icon:Wifi,label:"Doctors Online Now",value:stats.onlineDoctors,sub:`${stats.doctors-stats.onlineDoctors} currently offline`,color:"bg-green-600"},
            {icon:CalendarCheck,label:"Appointments Booked",value:stats.appointments,sub:"With unique registration numbers",color:"bg-teal-600"},
            {icon:IndianRupee,label:"Payments Collected",value:inr(stats.revenue),sub:"Demo online payments received",color:"bg-teal-700"},
            {icon:CreditCard,label:"Booking Value",value:inr(stats.expectedRevenue),sub:"Total fees of all bookings",color:"bg-teal-600"},
            {icon:FileText,label:"Medical Reports",value:stats.reports,sub:"Reports in system",color:"bg-teal-700"},
            {icon:HeartPulse,label:"Cardiologists",value:stats.cardiologists,sub:`${doctors.filter(d=>d.specialty==="Cardiologist"&&d.online).length} online now`,color:"bg-teal-700"},
          ].map(c=><div key={c.label} className="bg-white border-2 border-zinc-200 rounded-3xl p-5 hover:border-teal-600 transition"><div className="flex justify-between items-start"><span className={`w-12 h-12 ${c.color} rounded-2xl flex items-center justify-center`}><c.icon className="w-6 h-6 text-white"/></span></div><p className="text-3xl font-black mt-4">{c.value}</p><p className="font-black mt-1">{c.label}</p><p className="text-xs text-zinc-500 mt-1">{c.sub}</p></div>)}
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mt-6">
          <div className="bg-white border-2 border-zinc-200 rounded-3xl p-6">
            <div className="flex justify-between items-center"><h3 className="font-black text-lg">Doctors & Availability</h3><button onClick={()=>setTab("doctors")} className="text-teal-700 font-black text-sm">Manage →</button></div>
            <div className="space-y-3 mt-4">{doctors.map(d=><div key={d.id} className="flex items-center gap-3 border rounded-2xl p-3">{d.photo ? <img src={d.photo} alt={d.name} className="w-11 h-11 rounded-xl object-cover shrink-0"/> : <span className={`w-11 h-11 ${d.color} rounded-xl flex items-center justify-center text-white font-black text-sm shrink-0`}>{initials(d.name)}</span>}<div className="flex-1 min-w-0"><p className="font-black text-sm truncate">{d.name}</p><p className="text-xs text-zinc-500">{d.specialty} • {d.timing}</p></div><span className={`text-xs font-black px-2.5 py-1 rounded-full ${d.online?"bg-green-100 text-green-800":"bg-zinc-200 text-zinc-600"}`}>{d.online?"● Online":"● Offline"}</span></div>)}</div>
          </div>
          <div className="bg-white border-2 border-zinc-200 rounded-3xl p-6">
            <div className="flex justify-between items-center"><h3 className="font-black text-lg">Recent Appointments</h3><button onClick={()=>setTab("appointments")} className="text-teal-700 font-black text-sm">View All →</button></div>
            <div className="space-y-3 mt-4">{appts.slice(0,5).map((a:any)=><div key={a.reg} className="flex justify-between gap-3 border rounded-2xl p-3 text-sm"><div><p className="font-black">{a.patient} <span className="text-teal-700">• {a.reg}</span></p><p className="text-zinc-500 text-xs mt-0.5">{a.doctor} • {a.date} {a.time}</p></div><b>{inr(a.fee)}</b></div>)}{appts.length===0&&<p className="text-zinc-500 text-sm">No appointments yet.</p>}</div>
          </div>
        </div>
      </>}

      {(tab==="doctors"||tab==="timings") && <>
        <div className="flex justify-between flex-wrap gap-3 items-end"><div><p className="text-teal-700 font-black text-xs tracking-widest">{tab==="doctors"?"DOCTOR MANAGEMENT — ADMIN":"CHANGE DOCTOR TIMINGS"}</p><h1 className="text-3xl font-black mt-1">{tab==="doctors"?"All Doctors":"Doctor Timings"}</h1><p className="text-zinc-500 text-sm mt-1">{tab==="doctors"?"Toggle online/offline, edit details, change timings or remove a doctor. Changes go live instantly.":"Pick a doctor, set new start/end time and working days. The website updates immediately."}</p></div><button onClick={()=>{setForm(emptyDoctor);setEditing(false);setTab("recruit");}} className="bg-teal-600 text-white px-5 py-3 rounded-xl font-black text-sm flex items-center gap-2"><Plus className="w-5 h-5"/>Recruit Doctor</button></div>
        <div className="relative max-w-md mt-6"><Search className="w-5 h-5 absolute left-3 top-3.5 text-zinc-400"/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search doctor..." className="w-full border-2 border-zinc-300 rounded-xl pl-10 pr-4 py-3 text-sm outline-none focus:border-teal-600 bg-white"/></div>

        {timingForm && <form onSubmit={saveTiming} className="mt-6 bg-teal-700 text-white border-4 border-teal-600 rounded-3xl p-6">
          <div className="flex justify-between items-center"><h3 className="font-black text-xl flex items-center gap-2"><Clock className="text-teal-100"/>Change Timing — {doctors.find(d=>d.id===timingForm.id)?.name}</h3><button type="button" onClick={()=>setTimingForm(null)}><X/></button></div>
          <div className="grid sm:grid-cols-3 gap-4 mt-5">
            <div><label className="block text-sm font-bold mb-1.5 text-zinc-300">Start Time</label><input required type="time" value={timingForm.start} onChange={e=>setTimingForm({...timingForm,start:e.target.value})} className="w-full border-2 border-zinc-600 rounded-xl px-4 py-3 text-sm bg-zinc-900 outline-none focus:border-teal-400"/></div>
            <div><label className="block text-sm font-bold mb-1.5 text-zinc-300">End Time</label><input required type="time" value={timingForm.end} onChange={e=>setTimingForm({...timingForm,end:e.target.value})} className="w-full border-2 border-zinc-600 rounded-xl px-4 py-3 text-sm bg-zinc-900 outline-none focus:border-teal-400"/></div>
            <div><label className="block text-sm font-bold mb-1.5 text-zinc-300">Working Days</label><select value={timingForm.days} onChange={e=>setTimingForm({...timingForm,days:e.target.value})} className="w-full border-2 border-zinc-600 rounded-xl px-4 py-3 text-sm bg-zinc-900"><option>Mon – Sat</option><option>Mon – Fri</option><option>Tue – Sat</option><option>Mon – Sun</option><option>Daily (7 Days)</option><option>Weekends Only</option></select></div>
          </div>
          <p className="text-sm text-teal-100 font-bold mt-4">New timing will show as: {formatTime12h(timingForm.start)} – {formatTime12h(timingForm.end)} • {timingForm.days}</p>
          <button className="mt-4 bg-teal-600 px-6 py-3 rounded-xl font-black">Save New Timing</button>
        </form>}

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5 mt-7">
          {filteredDoctors.map(d=><article key={d.id} className="bg-white border-2 border-zinc-200 rounded-3xl p-5 hover:border-teal-600 transition">
            <div className="flex gap-3 items-center">
              {d.photo ? <span className="relative shrink-0"><img src={d.photo} alt={d.name} className="w-16 h-16 rounded-2xl object-cover"/><span className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${d.online?"bg-green-500":"bg-zinc-400"}`}/></span> : <span className={`w-16 h-16 ${d.color} rounded-2xl flex items-center justify-center text-white text-xl font-black shrink-0 relative`}>{initials(d.name)}<span className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${d.online?"bg-green-500":"bg-zinc-400"}`}/></span>}
              <div className="min-w-0"><h3 className="font-black truncate">{d.name}</h3><p className="text-sm text-teal-700 font-bold">{d.role}</p><p className="text-xs text-zinc-500">{d.specialty} • {d.exp} yrs • {inr(d.fee)}</p></div>
            </div>
            <div className="bg-teal-50 border border-teal-200 rounded-xl p-3 mt-4 text-sm"><p className="flex items-center gap-2 font-bold"><Clock className="w-4 h-4 text-teal-700"/>{d.timing}</p><p className="text-zinc-500 text-xs mt-1">{d.days}{d.qualification?` • ${d.qualification}`:""}</p></div>
            <div className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 mt-3 ${d.online?"bg-green-50 border-green-300":"bg-zinc-50 border-zinc-300"}`}>
              <span className={`font-black text-sm flex items-center gap-1.5 ${d.online?"text-green-800":"text-zinc-500"}`}>{d.online?<Wifi className="w-4 h-4"/>:<WifiOff className="w-4 h-4"/>}{d.online?"Online":"Offline"}</span>
              <Toggle on={d.online} onChange={v=>toggleOnline(d,v)}/>
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
              <button onClick={()=>setTimingForm({id:d.id,start:"09:00",end:"17:00",days:d.days})} className="flex-1 bg-teal-700 text-white py-2.5 rounded-lg font-black text-xs flex items-center justify-center gap-1.5"><Clock className="w-4 h-4"/>Change Timing</button>
              <button onClick={()=>{setForm(d);setEditing(true);setTab("recruit");}} className="px-3.5 py-2.5 border-2 border-zinc-300 rounded-lg hover:border-teal-700" title="Edit"><Pencil className="w-4 h-4"/></button>
              <button onClick={()=>deleteDoctor(d)} className="px-3.5 py-2.5 border-2 border-zinc-300 rounded-lg hover:text-red-600 hover:border-red-600" title="Remove"><Trash2 className="w-4 h-4"/></button>
            </div>
          </article>)}
        </div>
        {filteredDoctors.length===0&&<p className="text-center text-zinc-500 font-semibold py-14">No doctors found.</p>}
      </>}

      {tab==="recruit" && <>
        <p className="text-teal-700 font-black text-xs tracking-widest">RECRUITMENT — ADMIN</p>
        <h1 className="text-3xl font-black mt-1">{editing?`Edit ${form.name}`:"Recruit a New Doctor"}</h1>
        <p className="text-zinc-500 text-sm mt-1">Fill the doctor's details. On submit, the doctor appears immediately on the public Doctor Management page and in Appointment Booking.</p>
        <form onSubmit={saveDoctor} className="mt-7 bg-white border-2 border-zinc-200 rounded-3xl p-6 sm:p-8 max-w-4xl">
          <h3 className="font-black text-lg flex items-center gap-2"><UserPlus className="text-teal-700"/>Doctor Details</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-5">
            <div><label className={labelCls}>Full Name *</label><input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className={inputCls} placeholder="Dr. ..."/></div>
            <div><label className={labelCls}>Speciality *</label><select value={form.specialty} onChange={e=>setForm({...form,specialty:e.target.value})} className={inputCls}>{SPECIALTIES.map(s=><option key={s}>{s}</option>)}</select></div>
            <div><label className={labelCls}>Role / Designation *</label><input required value={form.role} onChange={e=>setForm({...form,role:e.target.value})} className={inputCls} placeholder="Senior Cardiologist"/></div>
            <div><label className={labelCls}>Qualification</label><input value={form.qualification||""} onChange={e=>setForm({...form,qualification:e.target.value})} className={inputCls} placeholder="MBBS, MD Cardiology"/></div>
            <div><label className={labelCls}>Experience (years)</label><input type="number" min={0} value={form.exp} onChange={e=>setForm({...form,exp:+e.target.value})} className={inputCls}/></div>
            <div><label className={labelCls}>Consultation Fee (₹)</label><input type="number" min={100} step={50} value={form.fee} onChange={e=>setForm({...form,fee:+e.target.value})} className={inputCls}/></div>
            <div><label className={labelCls}>Email</label><input type="email" value={form.email||""} onChange={e=>setForm({...form,email:e.target.value})} className={inputCls} placeholder="doctor@apollocare.in"/></div>
            <div><label className={labelCls}>Phone</label><input value={form.phone||""} onChange={e=>setForm({...form,phone:e.target.value})} className={inputCls} placeholder="9876543210"/></div>
            <div><label className={labelCls}>Rating (optional)</label><input type="number" min={1} max={5} step={0.1} value={form.rating} onChange={e=>setForm({...form,rating:+e.target.value})} className={inputCls}/></div>
          </div>
          <h3 className="font-black text-lg mt-8 flex items-center gap-2"><Clock className="text-teal-700"/>Timings & Availability</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            <div><label className={labelCls}>Timing</label><input value={form.timing} onChange={e=>setForm({...form,timing:e.target.value})} className={inputCls} placeholder="9:00 AM – 5:00 PM"/></div>
            <div><label className={labelCls}>Working Days</label><select value={form.days} onChange={e=>setForm({...form,days:e.target.value})} className={inputCls}><option>Mon – Sat</option><option>Mon – Fri</option><option>Tue – Sat</option><option>Mon – Sun</option><option>Daily (7 Days)</option></select></div>
            <div><label className={labelCls}>Start as</label><div className="flex items-center gap-3 border-2 border-zinc-300 rounded-xl px-4 py-3 bg-white"><Toggle on={form.online} onChange={v=>setForm({...form,online:v})}/><span className={`font-black text-sm ${form.online?"text-green-700":"text-zinc-500"}`}>{form.online?"🟢 Online — Bookable":"🔴 Offline"}</span></div></div>
            <div className="sm:col-span-3"><label className={labelCls}>Bio / Expertise</label><textarea rows={3} value={form.bio} onChange={e=>setForm({...form,bio:e.target.value})} className={inputCls} placeholder="Doctor expertise, treatments offered..."/></div>
          </div>
          <div className="flex flex-wrap gap-3 mt-7">
            <button className="bg-teal-600 hover:bg-teal-700 text-white px-7 py-3.5 rounded-xl font-black flex items-center gap-2"><BadgeCheck className="w-5 h-5"/>{editing?"Update Doctor":"Recruit Doctor"}</button>
            {editing && <button type="button" onClick={()=>{setForm(emptyDoctor);setEditing(false);}} className="border-2 border-teal-700 px-6 py-3.5 rounded-xl font-black">Cancel Edit</button>}
          </div>
        </form>
      </>}

      {tab==="patients" && <>
        <p className="text-teal-700 font-black text-xs tracking-widest">PATIENTS — ADMIN</p><h1 className="text-3xl font-black mt-1">Patients ({stats.patients})</h1>
        <p className="text-zinc-500 text-sm mt-1">{stats.uniquePatients} unique patients from appointments + {stats.registeredUsers} registered accounts.</p>
        <div className="grid md:grid-cols-2 gap-6 mt-7 items-start">
          <div className="bg-white border-2 border-zinc-200 rounded-3xl p-6"><h3 className="font-black">Registered Accounts</h3><div className="space-y-3 mt-4">{users.map((u:any,i:number)=><div key={i} className="flex gap-3 items-center border rounded-2xl p-3.5"><span className="w-11 h-11 bg-teal-600 text-white rounded-full flex items-center justify-center font-black">{u.name?.[0]||"?"}</span><div className="min-w-0"><p className="font-black text-sm truncate">{u.name}</p><p className="text-xs text-zinc-500 truncate">{u.email} • {u.phone}</p></div></div>)}</div></div>
          <div className="bg-white border-2 border-zinc-200 rounded-3xl p-6"><h3 className="font-black">Patients from Bookings</h3><div className="space-y-3 mt-4">{[...new Map(appts.map((a:any)=>[a.phone,a])).values()].map((a:any)=><div key={a.reg} className="border rounded-2xl p-3.5 text-sm"><p className="font-black">{a.patient} <span className="text-zinc-400 font-semibold">• {a.age} yrs • {a.gender}</span></p><p className="text-xs text-zinc-500 mt-1">{a.phone} • Last: {a.doctor} ({a.reg})</p></div>)}{appts.length===0&&<p className="text-zinc-500 text-sm">No bookings yet.</p>}</div></div>
        </div>
      </>}

      {tab==="appointments" && <>
        <p className="text-teal-700 font-black text-xs tracking-widest">APPOINTMENTS — ADMIN</p><h1 className="text-3xl font-black mt-1">All Appointments ({appts.length})</h1>
        <div className="bg-white border-2 border-zinc-200 rounded-3xl mt-6 overflow-x-auto"><table className="w-full text-sm min-w-[760px]">
          <thead><tr className="bg-teal-700 text-white text-left"><th className="p-4">Registration No</th><th className="p-4">Patient</th><th className="p-4">Doctor</th><th className="p-4">Date & Time</th><th className="p-4">Fee</th><th className="p-4">Status</th><th className="p-4">Action</th></tr></thead>
          <tbody>{appts.map((a:any)=><tr key={a.reg} className="border-t hover:bg-teal-50"><td className="p-4 font-black text-teal-800">{a.reg}</td><td className="p-4"><b>{a.patient}</b><span className="block text-xs text-zinc-500">{a.phone}</span></td><td className="p-4">{a.doctor}<span className="block text-xs text-zinc-500">{a.specialty}</span></td><td className="p-4">{a.date}<span className="block text-xs text-zinc-500">{a.time}</span></td><td className="p-4 font-black">{inr(a.fee)}</td><td className="p-4"><span className="bg-green-100 text-green-800 text-xs font-black px-2.5 py-1 rounded-full">{a.status}</span></td><td className="p-4"><button onClick={()=>cancelAppt(a.reg)} className="text-red-600 font-black text-xs border border-red-200 px-3 py-1.5 rounded-lg hover:bg-red-50">Cancel</button></td></tr>)}</tbody>
        </table>{appts.length===0&&<p className="p-8 text-center text-zinc-500 font-semibold">No appointments yet.</p>}</div>
      </>}

      {tab==="payments" && <>
        <p className="text-teal-700 font-black text-xs tracking-widest">PAYMENTS & REPORTS — ADMIN</p><h1 className="text-3xl font-black mt-1">Payments & Reports</h1>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {[[`Collected`,inr(stats.revenue)],[`Booking Value`,inr(stats.expectedRevenue)],[`Payments`,payments.length],[`Reports`,reports.length]].map(([l,v])=><div key={l} className="bg-white border-2 border-zinc-200 rounded-2xl p-5"><p className="text-2xl font-black">{v}</p><p className="text-sm font-bold text-zinc-500 mt-1">{l}</p></div>)}
        </div>
        <div className="grid lg:grid-cols-2 gap-6 mt-6 items-start">
          <div className="bg-white border-2 border-zinc-200 rounded-3xl p-6"><h3 className="font-black">Payment History</h3>{payments.length===0?<p className="text-zinc-500 text-sm mt-3">No payments yet. Patients pay from the Payments page using their registration number.</p>:payments.map((p:any)=><div key={p.id} className="border rounded-2xl p-3.5 mt-3 text-sm flex justify-between"><div><p className="font-black">{p.reg} • {p.patient}</p><p className="text-xs text-zinc-500 mt-1">{p.id} • {p.method} • {p.date}</p></div><b className="text-green-700">{inr(p.amount)}</b></div>)}</div>
          <div className="bg-white border-2 border-zinc-200 rounded-3xl p-6"><h3 className="font-black">Reports Summary</h3>{reports.map((r:any)=><div key={r.id} className="border rounded-2xl p-3.5 mt-3 text-sm"><p className="font-black">{r.title}</p><p className="text-xs text-zinc-500 mt-1">{r.patient} • {r.reg} • {r.type} • {r.date}</p><span className={`inline-block mt-2 text-xs font-black px-2 py-0.5 rounded-full ${r.status==="Ready"?"bg-green-100 text-green-800":"bg-yellow-100 text-yellow-800"}`}>{r.status}</span></div>)}</div>
        </div>
      </>}
    </main>
    <footer className="border-t bg-white py-5 text-center text-xs text-zinc-500">ApolloCare Hospital Admin Panel • {HOSPITAL.address} • {HOSPITAL.phone} • Logged in as {admin.email}</footer>
  </div>;
}
