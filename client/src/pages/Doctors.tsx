import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Search, Star, Clock, CalendarDays, Plus, Pencil, Trash2, X, HeartPulse, Bone, IndianRupee, Wifi, WifiOff, Video, Users } from "lucide-react";
import { Layout, inputCls, labelCls } from "@/components/Layout";
import { getDoctors, saveDoctors, Doctor, initials, inr, SPECIALTIES } from "@/lib/store";
import { toast } from "sonner";

const empty:Doctor={id:"",name:"",specialty:"Cardiologist",role:"",exp:5,fee:600,timing:"9:00 AM – 5:00 PM",days:"Mon – Sat",rating:4.8,patients:"1,000+",color:"bg-teal-600",bio:"",online:true};

function Toggle({on,onChange}:{on:boolean;onChange:(v:boolean)=>void}){
  return <button type="button" onClick={()=>onChange(!on)} aria-pressed={on} className={`relative w-14 h-8 rounded-full transition shrink-0 ${on?"bg-green-600":"bg-zinc-400"}`}>
    <span className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow transition-all ${on?"right-1":"left-1"}`}/>
  </button>;
}

export default function Doctors(){
  const [loc]=useLocation();
  const params=new URLSearchParams(loc.includes("?")?loc.split("?")[1]:"");
  const initialSpec=params.get("specialty")||"All";
  const [doctors,setDoctors]=useState<Doctor[]>([]);
  const [filter,setFilter]=useState(initialSpec);
  const [avail,setAvail]=useState<"All"|"Online"|"Offline">("All");
  const [q,setQ]=useState("");
  const [showForm,setShowForm]=useState(false);
  const [form,setForm]=useState<Doctor>(empty);
  const [editing,setEditing]=useState(false);

  useEffect(()=>{ setDoctors(getDoctors()); },[]);
  useEffect(()=>{ const s=new URLSearchParams(loc.includes("?")?loc.split("?")[1]:"").get("specialty"); if(s) setFilter(s); },[loc]);

  const onlineCount=doctors.filter(d=>d.online).length;
  const filtered=doctors.filter(d=>
    (filter==="All"||d.specialty===filter) &&
    (avail==="All"||(avail==="Online"?d.online:!d.online)) &&
    (d.name.toLowerCase().includes(q.toLowerCase())||d.role.toLowerCase().includes(q.toLowerCase()))
  );

  const toggleOnline=(doc:Doctor,v:boolean)=>{
    const list=doctors.map(d=>d.id===doc.id?{...d,online:v}:d);
    setDoctors(list); saveDoctors(list);
    toast.success(v?`${doc.name} is now ONLINE — available for booking`:`${doc.name} is now OFFLINE — not accepting bookings`);
  };
  const setAll=(v:boolean)=>{ const list=doctors.map(d=>({...d,online:v})); setDoctors(list); saveDoctors(list); toast.success(v?"All doctors set ONLINE":"All doctors set OFFLINE"); };

  const save=(e:any)=>{ e.preventDefault();
    let list:Doctor[];
    if(editing){ list=doctors.map(d=>d.id===form.id?form:d); toast.success("Doctor updated"); }
    else{ const nd={...form,id:"d"+Date.now(),color:form.specialty==="Cardiologist"?"bg-teal-600":"bg-teal-700"}; list=[nd,...doctors]; toast.success("Doctor added successfully"); }
    setDoctors(list); saveDoctors(list); setShowForm(false); setForm(empty); setEditing(false);
  };
  const del=(id:string)=>{ if(!confirm("Remove this doctor?"))return; const list=doctors.filter(d=>d.id!==id); setDoctors(list); saveDoctors(list); toast.success("Doctor removed"); };

  return <Layout>
    <section className="relative bg-teal-700 text-white py-14 overflow-hidden"><img src="/images/cardiology-digital.jpg" alt="ApolloCare doctors" className="absolute inset-0 w-full h-full object-cover opacity-30"/><div className="container relative">
      <p className="text-teal-100 font-black text-xs tracking-widest">DOCTOR MANAGEMENT</p>
      <h1 className="text-4xl font-black mt-2">Our Specialist Doctors</h1>
      <p className="text-zinc-300 mt-2 max-w-2xl">Our specialist doctors across Cardiology, Physiotherapy, Neurology, Orthopedics, Pediatrics, Dermatology and General Medicine. Use the toggle on each doctor to set them <b className="text-green-400">Online</b> (available for booking) or <b className="text-zinc-300">Offline</b> (not accepting bookings).</p>
      <div className="flex flex-wrap gap-3 mt-6">
        <span className="flex items-center gap-2 bg-zinc-900 border border-zinc-700 px-4 py-2.5 rounded-full text-sm font-bold"><span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"/> {onlineCount} Online Now</span>
        <span className="flex items-center gap-2 bg-zinc-900 border border-zinc-700 px-4 py-2.5 rounded-full text-sm font-bold"><span className="w-2.5 h-2.5 rounded-full bg-zinc-500"/> {doctors.length-onlineCount} Offline</span>
        <span className="flex items-center gap-2 bg-zinc-900 border border-zinc-700 px-4 py-2.5 rounded-full text-sm font-bold"><Users className="w-4 h-4 text-teal-100"/> {doctors.length} Doctors Total</span>
      </div>
    </div></section>

    <section className="container py-10">
      <div className="flex flex-wrap gap-3 items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {["All",...SPECIALTIES].map(s=><button key={s} onClick={()=>setFilter(s)} className={`px-5 py-3 rounded-xl font-black text-sm flex items-center gap-2 ${filter===s?"bg-teal-600 text-white shadow":"bg-white border-2 border-zinc-300 hover:border-teal-700"}`}>{s==="Cardiologist"?<HeartPulse className="w-4 h-4"/>:s==="Physiotherapy"?<Bone className="w-4 h-4"/>:<span className="w-4 h-4 text-center">✦</span>}{s}</button>)}
        </div>
        <div className="flex gap-2 flex-wrap">
          <div className="relative"><Search className="w-5 h-5 absolute left-3 top-3.5 text-zinc-400"/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search doctor..." className="border-2 border-zinc-300 rounded-xl pl-10 pr-4 py-3 text-sm w-64 outline-none focus:border-teal-600"/></div>
          <button onClick={()=>{setForm(empty);setEditing(false);setShowForm(true);}} className="bg-teal-700 text-white px-4 py-3 rounded-xl font-bold text-sm flex items-center gap-2"><Plus className="w-4 h-4"/>Add Doctor</button>
        </div>
      </div>

      {/* Availability filter + bulk toggles */}
      <div className="mt-5 bg-zinc-50 border-2 border-zinc-200 rounded-2xl p-4 flex flex-wrap items-center gap-3 justify-between">
        <div className="flex flex-wrap gap-2 items-center">
          <span className="font-black text-sm mr-1">Availability:</span>
          {(["All","Online","Offline"] as const).map(a=><button key={a} onClick={()=>setAvail(a)} className={`px-4 py-2 rounded-full font-black text-sm flex items-center gap-1.5 ${avail===a?(a==="Online"?"bg-green-600 text-white":a==="Offline"?"bg-teal-700 text-white":"bg-teal-600 text-white"):"bg-white border-2 border-zinc-300"}`}>{a==="Online"?<><Wifi className="w-4 h-4"/>Online</>:a==="Offline"?<><WifiOff className="w-4 h-4"/>Offline</>:"All"}</button>)}
          <span className="text-sm text-zinc-500 font-semibold ml-2">Showing <b className="text-teal-950">{filtered.length}</b> doctor(s){filter!=="All"&&<> for <b className="text-teal-800">{filter}</b></>}{avail!=="All"&&<> • <b className={avail==="Online"?"text-green-700":"text-teal-950"}>{avail}</b></>}</span>
        </div>
        <div className="flex gap-2">
          <button onClick={()=>setAll(true)} className="bg-green-600 text-white px-4 py-2 rounded-lg font-black text-xs">Set All Online</button>
          <button onClick={()=>setAll(false)} className="bg-zinc-500 text-white px-4 py-2 rounded-lg font-black text-xs">Set All Offline</button>
        </div>
      </div>

      {showForm && <form onSubmit={save} className="mt-6 bg-teal-50 border-2 border-teal-600 rounded-3xl p-6">
        <div className="flex justify-between items-center"><h3 className="font-black text-xl">{editing?"Edit Doctor":"Add New Doctor"}</h3><button type="button" onClick={()=>setShowForm(false)}><X/></button></div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-5">
          <div><label className={labelCls}>Doctor Name</label><input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className={inputCls} placeholder="Dr. ..."/></div>
          <div><label className={labelCls}>Speciality</label><select value={form.specialty} onChange={e=>setForm({...form,specialty:e.target.value})} className={inputCls}>{SPECIALTIES.map(s=><option key={s}>{s}</option>)}</select></div>
          <div><label className={labelCls}>Role / Title</label><input required value={form.role} onChange={e=>setForm({...form,role:e.target.value})} className={inputCls} placeholder="Senior Cardiologist"/></div>
          <div><label className={labelCls}>Experience (years)</label><input type="number" min={1} value={form.exp} onChange={e=>setForm({...form,exp:+e.target.value})} className={inputCls}/></div>
          <div><label className={labelCls}>Consultation Fee (₹)</label><input type="number" min={100} step={50} value={form.fee} onChange={e=>setForm({...form,fee:+e.target.value})} className={inputCls}/></div>
          <div><label className={labelCls}>Timing</label><input value={form.timing} onChange={e=>setForm({...form,timing:e.target.value})} className={inputCls}/></div>
          <div><label className={labelCls}>Working Days</label><input value={form.days} onChange={e=>setForm({...form,days:e.target.value})} className={inputCls}/></div>
          <div><label className={labelCls}>Online Availability</label><div className="flex items-center gap-3 bg-white border-2 border-zinc-300 rounded-xl px-4 py-3"><Toggle on={form.online} onChange={v=>setForm({...form,online:v})}/><span className={`font-black text-sm ${form.online?"text-green-700":"text-zinc-500"}`}>{form.online?"Online — Accepting Bookings":"Offline — Not Available"}</span></div></div>
          <div className="sm:col-span-2"><label className={labelCls}>Bio / Expertise</label><input value={form.bio} onChange={e=>setForm({...form,bio:e.target.value})} className={inputCls} placeholder="Special expertise..."/></div>
        </div>
        <button className="mt-5 bg-teal-600 text-white px-6 py-3 rounded-xl font-black">{editing?"Update Doctor":"Add Doctor"}</button>
      </form>}

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mt-8">
        {filtered.map(d=><article key={d.id} className={`border-2 rounded-3xl overflow-hidden transition bg-white ${d.online?"border-zinc-200 hover:border-teal-600 hover:shadow-xl":"border-zinc-200 opacity-90"}`}>
          <div className="bg-teal-700 text-white p-6 flex gap-4 items-center relative">
            <div className="relative shrink-0">
              {d.photo ? <img src={d.photo} alt={d.name} className="w-20 h-20 rounded-2xl object-cover border-2 border-white/40"/> : <div className={`w-20 h-20 ${d.color} rounded-2xl flex items-center justify-center text-2xl font-black border-2 border-white/20`}>{initials(d.name)}</div>}
              <span className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-teal-700 ${d.online?"bg-green-500 animate-pulse":"bg-zinc-500"}`} title={d.online?"Online":"Offline"}/>
            </div>
            <div className="min-w-0">
              <h3 className="font-black text-lg leading-tight truncate">{d.name}</h3>
              <p className="text-teal-100 text-sm font-bold">{d.role}</p>
              <div className="flex flex-wrap gap-1.5 mt-2">
                <span className="bg-teal-600 text-xs font-black px-2.5 py-1 rounded-full">{d.specialty}</span>
                <span className={`text-xs font-black px-2.5 py-1 rounded-full flex items-center gap-1 ${d.online?"bg-green-600":"bg-zinc-600"}`}>{d.online?<><Wifi className="w-3 h-3"/>Online</>:<><WifiOff className="w-3 h-3"/>Offline</>}</span>
              </div>
            </div>
          </div>
          <div className="p-6">
            {/* AVAILABILITY TOGGLE */}
            <div className={`flex items-center justify-between rounded-2xl border-2 px-4 py-3 ${d.online?"bg-green-50 border-green-300":"bg-zinc-50 border-zinc-300"}`}>
              <div>
                <p className={`font-black text-sm ${d.online?"text-green-800":"text-zinc-600"}`}>{d.online?"● Available Online":"● Currently Offline"}</p>
                <p className="text-xs text-zinc-500">{d.online?"Patients can book this doctor now":"Booking disabled for this doctor"}</p>
              </div>
              <Toggle on={d.online} onChange={v=>toggleOnline(d,v)}/>
            </div>
            <p className="text-sm text-zinc-600 min-h-[42px] mt-4">{d.bio}</p>
            <div className="grid grid-cols-2 gap-3 mt-4 text-sm">
              <span className="flex items-center gap-2 bg-zinc-50 border rounded-lg px-3 py-2"><Star className="w-4 h-4 text-yellow-500 fill-yellow-500"/><b>{d.rating}</b> rating</span>
              <span className="flex items-center gap-2 bg-zinc-50 border rounded-lg px-3 py-2"><IndianRupee className="w-4 h-4 text-teal-700"/><b>{inr(d.fee)}</b></span>
              <span className="flex items-center gap-2 bg-zinc-50 border rounded-lg px-3 py-2"><Clock className="w-4 h-4 text-teal-700 shrink-0"/><span className="text-xs font-semibold">{d.timing}</span></span>
              <span className="flex items-center gap-2 bg-zinc-50 border rounded-lg px-3 py-2"><CalendarDays className="w-4 h-4 text-teal-700"/>{d.days}</span>
            </div>
            <p className="text-xs text-zinc-500 mt-3 font-semibold">{d.exp} years experience • {d.patients} patients treated</p>
            <div className="flex gap-2 mt-5">
              {d.online
                ? <Link href={`/appointment?doctor=${encodeURIComponent(d.name)}`} className="flex-1 text-center bg-teal-600 text-white py-3 rounded-xl font-black text-sm hover:bg-teal-700 flex items-center justify-center gap-2"><Video className="w-4 h-4"/>Book Appointment</Link>
                : <button disabled className="flex-1 bg-zinc-300 text-zinc-500 py-3 rounded-xl font-black text-sm cursor-not-allowed">Offline — Not Available</button>}
              <button onClick={()=>{setForm(d);setEditing(true);setShowForm(true);}} className="p-3 border-2 border-zinc-300 rounded-xl hover:border-teal-700" title="Edit"><Pencil className="w-5 h-5"/></button>
              <button onClick={()=>del(d.id)} className="p-3 border-2 border-zinc-300 rounded-xl hover:border-red-600 hover:text-red-600" title="Delete"><Trash2 className="w-5 h-5"/></button>
            </div>
          </div>
        </article>)}
      </div>
      {filtered.length===0 && <div className="text-center py-16 border-2 border-dashed rounded-3xl mt-8"><p className="font-black text-xl">No doctors found</p><p className="text-zinc-500 text-sm mt-2">Try another speciality / availability filter or add a new doctor.</p></div>}
    </section>
  </Layout>
}
