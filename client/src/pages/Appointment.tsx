import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "wouter";
import { CalendarCheck, BadgeCheck, Printer, CreditCard, Trash2, Phone } from "lucide-react";
import { Layout, inputCls, labelCls } from "@/components/Layout";
import { getDoctors, getAppointments, saveAppointments, generateReg, inr, HOSPITAL, getSession, Appointment, SPECIALTIES } from "@/lib/store";
import { toast } from "sonner";

const times=["9:00 AM","9:30 AM","10:00 AM","10:30 AM","11:00 AM","11:30 AM","12:00 PM","2:00 PM","3:00 PM","4:00 PM","5:00 PM","6:00 PM"];

export default function AppointmentPage(){
  const [loc]=useLocation();
  const params=new URLSearchParams(loc.includes("?")?loc.split("?")[1]:"");
  const preselect=params.get("doctor")||"";
  const doctors=getDoctors();
  const user=getSession();
  const [form,setForm]=useState({patient:user?.name||"",phone:user?.phone||"",age:"",gender:"Female",specialty:"Cardiologist",doctor:preselect,date:new Date().toISOString().slice(0,10),time:"10:00 AM"});
  const [appts,setAppts]=useState<Appointment[]>([]);
  const [confirmed,setConfirmed]=useState<Appointment|null>(null);
  useEffect(()=>{ setAppts(getAppointments()); },[]);

  const specDoctors=useMemo(()=>doctors.filter(d=>d.specialty===form.specialty),[doctors,form.specialty]);
  const onlineDoctors=specDoctors.filter(d=>d.online);
  const selectedDoc=doctors.find(d=>d.name===form.doctor)||onlineDoctors[0]||specDoctors[0];
  useEffect(()=>{ if(preselect){ const d=doctors.find(x=>x.name===preselect); if(d) setForm(f=>({...f,doctor:d.name,specialty:d.specialty})); } },[preselect]);

  const submit=(e:any)=>{ e.preventDefault();
    if(!selectedDoc){ toast.error("Please select a doctor"); return; }
    if(!selectedDoc.online){ toast.error(`${selectedDoc.name} is currently Offline. Please choose an Online doctor.`); return; }
    const reg=generateReg(appts);
    const appt:Appointment={reg,patient:form.patient,phone:form.phone,age:form.age,gender:form.gender,specialty:selectedDoc.specialty,doctor:selectedDoc.name,date:form.date,time:form.time,fee:selectedDoc.fee,status:"Confirmed",created:"Just now"};
    const list=[appt,...appts]; setAppts(list); saveAppointments(list); setConfirmed(appt);
    toast.success(`Appointment booked! Registration No: ${reg}`);
    window.scrollTo({top:0,behavior:"smooth"});
  };
  const cancel=(reg:string)=>{ if(!confirm("Cancel this appointment?"))return; const list=appts.filter(a=>a.reg!==reg); setAppts(list); saveAppointments(list); toast.success("Appointment cancelled"); };

  return <Layout>
    <section className="relative bg-teal-700 text-white py-14 overflow-hidden"><img src="/images/cardiology-heart.jpg" alt="Doctor appointment at ApolloCare" className="absolute inset-0 w-full h-full object-cover opacity-30"/><div className="container relative"><p className="text-teal-100 font-black text-xs tracking-widest">APPOINTMENT BOOKING</p><h1 className="text-4xl font-black mt-2">Book Your Appointment</h1><p className="text-zinc-300 mt-2">Choose speciality & doctor, pick date/time — get an instant unique registration number. Fees as shown per doctor.</p></div></section>
    <section className="container py-10 grid lg:grid-cols-5 gap-8 items-start">
      <div className="lg:col-span-3">
        {confirmed ? <div className="border-4 border-teal-600 rounded-3xl p-7 bg-teal-50">
          <div className="flex items-center gap-3"><span className="w-14 h-14 bg-teal-600 rounded-full flex items-center justify-center"><BadgeCheck className="w-8 h-8 text-white"/></span><div><h2 className="font-black text-2xl">Appointment Confirmed!</h2><p className="text-sm text-zinc-600">Please save your registration number</p></div></div>
          <div className="bg-white border-2 border-dashed border-teal-600 rounded-2xl p-5 mt-6 text-center"><p className="text-xs font-black tracking-widest text-zinc-500">REGISTRATION NUMBER</p><p className="text-3xl sm:text-4xl font-black text-teal-800 tracking-wide mt-1">{confirmed.reg}</p></div>
          <div className="grid sm:grid-cols-2 gap-3 mt-5 text-sm">
            {[["Patient",confirmed.patient],["Phone",confirmed.phone],["Doctor",confirmed.doctor],["Speciality",confirmed.specialty],["Date & Time",`${confirmed.date} • ${confirmed.time}`],["Fee",inr(confirmed.fee)]].map(([k,v])=><div key={k} className="bg-white rounded-xl p-3 border"><p className="text-xs text-zinc-400 font-bold">{k}</p><p className="font-black mt-0.5">{v}</p></div>)}
          </div>
          <div className="flex flex-wrap gap-3 mt-6">
            <button onClick={()=>window.print()} className="bg-teal-700 text-white px-5 py-3 rounded-xl font-bold flex items-center gap-2"><Printer className="w-5 h-5"/>Print Slip</button>
            <Link href={`/payments?reg=${confirmed.reg}`} className="bg-teal-600 text-white px-5 py-3 rounded-xl font-bold flex items-center gap-2"><CreditCard className="w-5 h-5"/>Pay {inr(confirmed.fee)} Online</Link>
            <button onClick={()=>setConfirmed(null)} className="border-2 border-teal-700 px-5 py-3 rounded-xl font-bold">Book Another</button>
          </div>
          <p className="text-xs text-zinc-500 mt-4 flex items-center gap-1"><Phone className="w-3.5 h-3.5"/>For help call {HOSPITAL.phone} • Show registration number at reception.</p>
        </div> : <form onSubmit={submit} className="border-2 border-zinc-200 rounded-3xl p-6 sm:p-8 bg-white shadow-sm">
          <h2 className="font-black text-xl flex items-center gap-2"><CalendarCheck className="text-teal-700"/>Patient Details</h2>
          <div className="grid sm:grid-cols-2 gap-4 mt-5">
            <div className="sm:col-span-2"><label className={labelCls}>Full Name *</label><input required value={form.patient} onChange={e=>setForm({...form,patient:e.target.value})} className={inputCls} placeholder="Patient name"/></div>
            <div><label className={labelCls}>Mobile Number *</label><input required pattern="[0-9+ ]{10,15}" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} className={inputCls} placeholder="9876543210"/></div>
            <div className="grid grid-cols-2 gap-3"><div><label className={labelCls}>Age *</label><input required type="number" min={1} max={120} value={form.age} onChange={e=>setForm({...form,age:e.target.value})} className={inputCls} placeholder="Age"/></div><div><label className={labelCls}>Gender</label><select value={form.gender} onChange={e=>setForm({...form,gender:e.target.value})} className={inputCls}><option>Female</option><option>Male</option><option>Other</option></select></div></div>
          </div>
          <h2 className="font-black text-xl mt-8">Select Speciality & Doctor</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4">
            {SPECIALTIES.map(s=><button type="button" key={s} onClick={()=>{setForm({...form,specialty:s,doctor:""});}} className={`p-4 rounded-2xl border-2 font-black text-left ${form.specialty===s?"border-teal-600 bg-teal-600 text-white":"border-zinc-300 hover:border-teal-700"}`}><span className="text-lg">{s==="Cardiologist"?"❤️":s==="Physiotherapy"?"🦴":s==="Neurology"?"🧠":s==="Orthopedics"?"🦿":s==="Pediatrics"?"👶":s==="Dermatology"?"✨":"🩺"}</span> {s}<span className="block text-xs font-semibold opacity-80 mt-1">{s==="Cardiologist"?"Heart specialists":s==="Physiotherapy"?"Physio & rehab specialists":`${s} specialists`}</span></button>)}
          </div>
          <div className="mt-4"><label className={labelCls}>Doctor *</label><select required value={form.doctor} onChange={e=>setForm({...form,doctor:e.target.value})} className={inputCls}><option value="">-- Select Doctor --</option>{specDoctors.map(d=><option key={d.id} value={d.name} disabled={!d.online}>{d.online?"🟢":"🔴 Offline — "}{d.name} — {d.role} ({inr(d.fee)})</option>)}</select></div>
          {selectedDoc && <div className={`border rounded-xl p-4 mt-3 text-sm flex justify-between flex-wrap gap-2 ${selectedDoc.online?"bg-teal-50 border-teal-200":"bg-red-50 border-red-300"}`}><span><b>{selectedDoc.name}</b> • {selectedDoc.online?"🟢 Online":"🔴 Offline — not accepting bookings"} • {selectedDoc.timing} • {selectedDoc.days}</span><b className="text-teal-800">{inr(selectedDoc.fee)}</b></div>}
          <div className="grid sm:grid-cols-2 gap-4 mt-5">
            <div><label className={labelCls}>Preferred Date *</label><input required type="date" min={new Date().toISOString().slice(0,10)} value={form.date} onChange={e=>setForm({...form,date:e.target.value})} className={inputCls}/></div>
            <div><label className={labelCls}>Time Slot *</label><select value={form.time} onChange={e=>setForm({...form,time:e.target.value})} className={inputCls}>{times.map(t=><option key={t}>{t}</option>)}</select></div>
          </div>
          <button className="w-full mt-7 bg-teal-600 hover:bg-teal-700 text-white py-4 rounded-xl font-black text-base shadow">Confirm Booking • {selectedDoc?inr(selectedDoc.fee):""}</button>
          <p className="text-center text-xs text-zinc-500 mt-3">You will receive a unique registration number instantly. Payment can be done online after booking.</p>
        </form>}
      </div>

      <aside className="lg:col-span-2">
        <div className="bg-teal-700 text-white rounded-3xl p-6">
          <h3 className="font-black text-lg">My Bookings</h3><p className="text-zinc-400 text-sm mt-1">{appts.length} appointment(s) • unique registration numbers</p>
          <div className="space-y-3 mt-5 max-h-[520px] overflow-auto pr-1">
            {appts.map(a=><div key={a.reg} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
              <div className="flex justify-between items-center gap-2"><span className="bg-teal-600 px-2.5 py-1 rounded-md font-black text-xs">{a.reg}</span><span className="text-xs font-bold text-green-400">● {a.status}</span></div>
              <p className="font-bold mt-2.5 text-sm">{a.patient} • {a.doctor}</p><p className="text-xs text-zinc-400 mt-1">{a.date} • {a.time} • {inr(a.fee)}</p>
              <div className="flex gap-2 mt-3"><Link href={`/payments?reg=${a.reg}`} className="flex-1 text-center bg-teal-600 py-2 rounded-lg text-xs font-black">Pay Now</Link><button onClick={()=>cancel(a.reg)} className="px-3 border border-zinc-700 rounded-lg hover:text-red-400"><Trash2 className="w-4 h-4"/></button></div>
            </div>)}
            {appts.length===0&&<p className="text-zinc-500 text-sm">No bookings yet.</p>}
          </div>
        </div>
        <div className="border-2 border-teal-600 rounded-3xl p-6 mt-5"><p className="font-black">Need help booking?</p><p className="text-sm text-zinc-500 mt-1">Call our 24/7 helpdesk</p><a href={`tel:${HOSPITAL.phone}`} className="font-black text-teal-800 text-lg">{HOSPITAL.phone}</a></div>
      </aside>
    </section>
  </Layout>
}
