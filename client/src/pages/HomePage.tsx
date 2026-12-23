import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { HeartPulse, Bone, Phone, Clock, CalendarCheck, Stethoscope, FileText, CreditCard, Users, BadgeCheck, ArrowRight, MapPin, ShieldCheck, IndianRupee } from "lucide-react";
import { Layout } from "@/components/Layout";
import { HOSPITAL, getAppointments, getDoctors, initials, inr, Appointment, SPECIALTIES } from "@/lib/store";

export default function HomePage(){
  const [,navigate]=useLocation();
  const [appts,setAppts]=useState<Appointment[]>([]);
  useEffect(()=>{ setAppts(getAppointments()); },[]);
  const doctors=getDoctors();
  const goSpec=(s:string)=>navigate(`/doctors?specialty=${encodeURIComponent(s)}`);

  return <Layout>
    {/* HERO */}
    <section className="bg-teal-700 text-white overflow-hidden">
      <div className="container py-14 lg:py-20 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <span className="inline-flex items-center gap-2 bg-teal-600 px-4 py-1.5 rounded-full text-xs font-black tracking-wider"><span className="w-2 h-2 bg-white rounded-full animate-pulse"/> OPEN NOW • 24/7 EMERGENCY</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.05] mt-5">Your Heart &<br/>Body Deserve<br/><span className="text-teal-500">Expert Care.</span></h1>
          <p className="text-zinc-300 mt-5 text-base sm:text-lg max-w-xl">Welcome to {HOSPITAL.name} — Hyderabad's trusted hospital for cardiology and physiotherapy. Book an appointment online, meet specialists, get reports and pay securely.</p>
          <div className="flex flex-wrap gap-3 mt-8">
            <Link href="/appointment" className="bg-teal-600 hover:bg-teal-600 px-6 py-3.5 rounded-xl font-black flex items-center gap-2">Book Appointment <ArrowRight className="w-5 h-5"/></Link>
            <a href={`tel:${HOSPITAL.phone}`} className="border-2 border-white hover:bg-white hover:text-teal-950 px-6 py-3.5 rounded-xl font-black flex items-center gap-2"><Phone className="w-5 h-5"/>{HOSPITAL.phone}</a>
          </div>
          <div className="grid grid-cols-3 gap-3 mt-10 max-w-lg">
            {[["24/7","Hospital Open"],["12,480+","Appointments"],["4.9★","Patient Rating"]].map(([n,l])=><div key={l} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 text-center"><p className="font-black text-xl sm:text-2xl text-teal-100">{n}</p><p className="text-[11px] text-zinc-400 font-bold mt-1">{l}</p></div>)}
          </div>
        </div>
        <div className="relative">
          <img src="/images/cardiology-digital.jpg" alt="Doctors at ApolloCare Hospital" className="rounded-3xl w-full h-[420px] object-cover border-4 border-teal-600"/>
          <div className="absolute -bottom-5 left-4 right-4 sm:right-auto bg-white text-teal-950 rounded-2xl shadow-2xl p-4 flex items-center gap-4">
            <div className="w-12 h-12 bg-teal-600 rounded-xl flex items-center justify-center shrink-0"><Clock className="text-white w-6 h-6"/></div>
            <div><p className="font-black">Open 24 Hours / 7 Days</p><p className="text-xs text-zinc-500">{HOSPITAL.address}</p></div>
          </div>
        </div>
      </div>
    </section>

    {/* INFO STRIP */}
    <section className="bg-teal-600 text-white">
      <div className="container py-5 grid sm:grid-cols-3 gap-4 text-sm font-bold">
        <span className="flex items-center gap-2 justify-center"><MapPin className="w-5 h-5"/>{HOSPITAL.address}</span>
        <span className="flex items-center gap-2 justify-center"><Clock className="w-5 h-5"/>Timings: 24/7 — All Days Open</span>
        <span className="flex items-center gap-2 justify-center"><Phone className="w-5 h-5"/>Contact: {HOSPITAL.phone}</span>
      </div>
    </section>

    {/* SPECIALITIES - click goes to doctor management */}
    <section className="container py-16">
      <p className="text-teal-700 font-black tracking-widest text-xs text-center">OUR SPECIALITIES</p>
      <h2 className="text-3xl sm:text-4xl font-black text-center mt-2">Complete Care Under One Roof</h2>
      <p className="text-center text-zinc-500 mt-3">Choose a speciality to see available doctors and book an appointment.</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-10">
        {[
          {s:"Cardiologist",img:"/images/cardiology-heart.jpg",icon:"❤️",desc:"Heart, ECG, Echo, angioplasty and preventive cardiac care."},
          {s:"Physiotherapy",img:"/images/physio-exercise.jpg",icon:"🦴",desc:"Back pain, sports injuries, stroke rehab and mobility recovery."},
          {s:"Neurology",img:"/images/cardiology-digital.jpg",icon:"🧠",desc:"Stroke care, headaches, epilepsy and nerve disorders."},
          {s:"Orthopedics",img:"/images/physio-mobility.webp",icon:"🦿",desc:"Joint, bone, fracture, arthritis and sports injury care."},
          {s:"Pediatrics",img:"/images/physio-therapy.jpg",icon:"👶",desc:"Newborn care, vaccinations, nutrition and child wellness."},
          {s:"Dermatology",img:"/images/cardiology-digital.jpg",icon:"✨",desc:"Skin, hair, allergy and cosmetic dermatology services."},
          {s:"General Medicine",img:"/images/ct-scan.jpg",icon:"🩺",desc:"Family medicine, diabetes, fever and preventive health."},
        ].map((item,i)=><button key={item.s} onClick={()=>goSpec(item.s)} className={`text-left group text-white rounded-3xl overflow-hidden transition shadow-lg hover:shadow-2xl hover:-translate-y-1 p-0 ${i%2===0?"bg-teal-700 hover:bg-teal-800":"bg-teal-600 hover:bg-teal-700"}`}>
          <img src={item.img} alt={item.s} className="w-full h-36 object-cover group-hover:scale-105 transition duration-500"/>
          <div className="p-5"><div className="flex items-center gap-3"><span className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center text-xl">{item.icon}</span><h3 className="text-xl font-black">{item.s}</h3></div>
          <p className="text-teal-50 text-sm mt-3 min-h-[42px]">{item.desc}</p><p className="mt-4 font-bold text-sm flex items-center gap-2">View {doctors.filter(d=>d.specialty===item.s).length} Doctor(s) <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition"/></p></div>
        </button>)}
      </div>
    </section>

    {/* LIVE REGISTRATION NUMBERS */}
    <section className="bg-zinc-50 border-y py-16">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-teal-700 font-black tracking-widest text-xs">LIVE APPOINTMENTS TODAY</p><h2 className="text-3xl font-black mt-2">Registration Numbers Booked</h2><p className="text-zinc-500 text-sm mt-1">Every booking gets a unique registration number like <b className="text-teal-950">AC-2026-10482</b>. No duplicates.</p></div>
          <Link href="/appointment" className="bg-teal-700 text-white px-5 py-3 rounded-xl font-bold text-sm">+ New Booking</Link>
        </div>
        <div className="grid md:grid-cols-3 gap-5 mt-8">
          {appts.slice(0,6).map(a=><div key={a.reg} className="bg-white border-2 border-zinc-200 rounded-2xl p-5 hover:border-teal-600 transition">
            <div className="flex justify-between items-start"><span className="bg-teal-600 text-white font-black px-3 py-1.5 rounded-lg text-sm tracking-wide">{a.reg}</span><span className="bg-green-100 text-green-800 text-xs font-black px-2.5 py-1 rounded-full flex items-center gap-1"><BadgeCheck className="w-3.5 h-3.5"/>{a.status}</span></div>
            <p className="font-black mt-4">{a.patient} <span className="text-zinc-400 font-semibold text-sm">• {a.age} yrs • {a.gender}</span></p>
            <p className="text-sm text-zinc-500 mt-1">{a.doctor} • {a.specialty}</p>
            <div className="flex justify-between mt-4 pt-4 border-t text-sm"><span className="font-bold">{a.date} • {a.time}</span><span className="font-black text-teal-800">{inr(a.fee)}</span></div>
          </div>)}
          {appts.length===0 && <p className="text-zinc-500">No appointments yet. Book the first one!</p>}
        </div>
        <p className="text-center mt-6 text-sm font-bold text-zinc-600">Total bookings on this device: <span className="bg-teal-700 text-white px-3 py-1 rounded-full">{appts.length}</span> &nbsp;•&nbsp; Contact to confirm: <a className="text-teal-700 underline" href={`tel:${HOSPITAL.phone}`}>{HOSPITAL.phone}</a></p>
      </div>
    </section>

    {/* SERVICES */}
    <section className="container py-16">
      <h2 className="text-3xl font-black text-center">Everything You Need, In One Hospital</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
        {[
          {icon:CalendarCheck,title:"Appointment Booking",desc:"Pick doctor, date & time. Get instant unique registration number.",href:"/appointment",color:"bg-teal-600"},
          {icon:Stethoscope,title:"Doctor Management",desc:"Browse all cardiologists & physiotherapists with fees and timings.",href:"/doctors",color:"bg-teal-700"},
          {icon:FileText,title:"Reports",desc:"View ECG, Echo, lab and physiotherapy reports online.",href:"/reports",color:"bg-teal-600"},
          {icon:CreditCard,title:"Online Payments",desc:"Pay consultation fees securely with instant receipt.",href:"/payments",color:"bg-teal-700"},
        ].map(s=><Link key={s.title} href={s.href} className="border-2 border-zinc-200 rounded-3xl p-6 hover:border-teal-600 hover:shadow-xl transition group">
          <div className={`w-14 h-14 ${s.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition`}><s.icon className="w-7 h-7 text-white"/></div>
          <h3 className="font-black text-lg mt-4">{s.title}</h3><p className="text-sm text-zinc-500 mt-2">{s.desc}</p><p className="text-teal-700 font-black text-sm mt-4 flex items-center gap-1">Open <ArrowRight className="w-4 h-4"/></p>
        </Link>)}
      </div>
      <div className="grid md:grid-cols-3 gap-5 mt-8">
        <div className="flex gap-4 bg-teal-50 border border-teal-200 rounded-2xl p-5"><ShieldCheck className="w-10 h-10 text-teal-700 shrink-0"/><div><p className="font-black">Trusted & Safe</p><p className="text-sm text-zinc-600">NABH-standard care, sterilised equipment and trained staff 24/7.</p></div></div>
        <div className="flex gap-4 bg-zinc-50 border rounded-2xl p-5"><IndianRupee className="w-10 h-10 text-teal-950 shrink-0"/><div><p className="font-black">Transparent Pricing</p><p className="text-sm text-zinc-600">Clear consultation fees shown on every doctor profile. No hidden charges.</p></div></div>
        <div className="flex gap-4 bg-teal-50 border border-teal-200 rounded-2xl p-5"><Users className="w-10 h-10 text-teal-700 shrink-0"/><div><p className="font-black">Patient First</p><p className="text-sm text-zinc-600">Short waiting time with pre-booked slots and digital reports.</p></div></div>
      </div>
    </section>

    {/* DOCTORS PREVIEW */}
    <section className="bg-teal-700 text-white py-16">
      <div className="container">
        <div className="flex justify-between items-end flex-wrap gap-3"><div><p className="text-teal-100 font-black text-xs tracking-widest">MEET OUR SPECIALISTS</p><h2 className="text-3xl font-black mt-2">Top Doctors</h2></div><Link href="/doctors" className="bg-teal-600 px-5 py-3 rounded-xl font-bold text-sm">View All Doctors</Link></div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
          {doctors.slice(0,4).map(d=><div key={d.id} className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 text-center hover:border-teal-400 transition">
            {d.photo ? <img src={d.photo} alt={d.name} className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-teal-600"/> : <div className={`w-20 h-20 ${d.color} rounded-full mx-auto flex items-center justify-center text-2xl font-black`}>{initials(d.name)}</div>}
            <h3 className="font-black mt-4">{d.name}</h3><p className="text-teal-100 text-sm font-bold">{d.role}</p><p className="text-zinc-400 text-xs mt-1">{d.specialty} • {d.exp} yrs experience</p>
            <p className="font-black mt-3">{inr(d.fee)} <span className="text-zinc-400 text-xs font-semibold">/ consultation</span></p>
            <Link href={`/appointment?doctor=${encodeURIComponent(d.name)}`} className="block mt-4 bg-teal-600 py-2.5 rounded-xl font-bold text-sm hover:bg-teal-600">Book Now</Link>
          </div>)}
        </div>
      </div>
    </section>

    {/* HOSPITAL GALLERY */}
    <section className="container py-16">
      <p className="text-teal-700 font-black tracking-widest text-xs text-center">INSIDE APOLLOCARE</p>
      <h2 className="text-3xl font-black text-center mt-2">Our Hospital & Treatments</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
        {[
          {img:"/images/cardiology-digital.jpg",t:"Advanced Cardiology",d:"Digital heart monitoring & diagnostics"},
          {img:"/images/physio-therapy.jpg",t:"Physiotherapy Rehab",d:"Guided exercise & mobility recovery"},
          {img:"/images/ct-scan.jpg",t:"CT Scan & Imaging",d:"Accurate reports within hours"},
          {img:"/images/physio-mobility.webp",t:"Mobility Care",d:"Home mobility & elderly physio programmes"},
        ].map(g=><div key={g.t} className="group relative rounded-3xl overflow-hidden h-64 shadow-lg">
          <img src={g.img} alt={g.t} className="w-full h-full object-cover group-hover:scale-110 transition duration-500"/>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-teal-950/90 to-transparent p-5 pt-12 text-white"><h3 className="font-black">{g.t}</h3><p className="text-xs text-zinc-200">{g.d}</p></div>
        </div>)}
      </div>
    </section>

    {/* CTA */}
    <section className="container py-16 text-center">
      <div className="bg-teal-600 text-white rounded-[2rem] px-6 py-12">
        <h2 className="text-3xl sm:text-4xl font-black">Need Medical Help Right Now?</h2>
        <p className="mt-3 text-teal-100">We are open 24/7. Call us or book your appointment in 2 minutes.</p>
        <div className="flex flex-wrap justify-center gap-3 mt-7">
          <a href={`tel:${HOSPITAL.phone}`} className="bg-white text-teal-950 px-7 py-3.5 rounded-xl font-black flex items-center gap-2"><Phone className="w-5 h-5"/>{HOSPITAL.phone}</a>
          <Link href="/appointment" className="bg-teal-700 px-7 py-3.5 rounded-xl font-black">Book Appointment</Link>
        </div>
      </div>
    </section>
  </Layout>
}
