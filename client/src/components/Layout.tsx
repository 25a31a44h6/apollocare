import { ReactNode, useState } from "react";
import { Link, useLocation } from "wouter";
import { HeartPulse, Phone, Clock, MapPin, Menu, X, User, LogOut, ShieldCheck } from "lucide-react";
import { HOSPITAL, getSession, setSession, getAdminSession } from "@/lib/store";
import { toast } from "sonner";

export function Logo({light=false}:{light?:boolean}){
  return <Link href="/" className="flex items-center gap-3">
    <div className="w-11 h-11 rounded-xl bg-teal-600 flex items-center justify-center shrink-0 shadow"><HeartPulse className="w-6 h-6 text-white"/></div>
    <div><p className={`font-black text-lg leading-none ${light?"text-white":"text-teal-950"}`}>Apollo<span className="text-teal-700">Care</span></p><p className={`text-[10px] tracking-[0.2em] font-bold ${light?"text-teal-100":"text-teal-700"}`}>HOSPITAL • 24/7</p></div>
  </Link>
}

export function Header(){
  const [loc]=useLocation(); const [open,setOpen]=useState(false);
  const user=getSession();
  const links=[["Home","/"],["Appointment Booking","/appointment"],["Doctor Management","/doctors"],["Reports","/reports"],["Payments","/payments"]];
  const logout=()=>{ setSession(null); toast.success("Logged out"); window.location.href="/login"; };
  return <header className="sticky top-0 z-50 shadow-md">
    {/* Top bar */}
    <div className="bg-teal-700 text-white text-xs sm:text-sm">
      <div className="container flex flex-wrap items-center justify-between gap-2 py-2">
        <div className="flex flex-wrap items-center gap-3 sm:gap-5">
          <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-teal-100"/>{HOSPITAL.address}</span>
          <span className="hidden md:flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-teal-100"/>{HOSPITAL.timing} • Open Now</span>
          <span className="flex items-center gap-1.5 font-bold"><Phone className="w-3.5 h-3.5 text-teal-100"/>{HOSPITAL.phone}</span>
        </div>
        <span className="bg-teal-600 px-3 py-1 rounded-full font-bold">Emergency: {HOSPITAL.emergency}</span>
      </div>
    </div>
    {/* Main header - logo right side as requested */}
    <div className="bg-white">
      <div className="container flex items-center justify-between gap-4 py-3">
        <nav className="hidden lg:flex items-center gap-1">
          {links.map(([label,href])=><Link key={href} href={href} className={`px-3 py-2 rounded-lg text-sm font-bold ${loc===href?"bg-teal-600 text-white":"text-teal-950 hover:bg-teal-50 hover:text-teal-800"}`}>{label}</Link>)}
        </nav>
        <button className="lg:hidden p-2" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
        <div className="flex items-center gap-2 sm:gap-3 ml-auto">
          {user ? <>
            <span className="hidden sm:flex items-center gap-2 bg-teal-50 border border-teal-200 px-3 py-2 rounded-full text-sm font-bold"><span className="w-7 h-7 rounded-full bg-teal-600 text-white flex items-center justify-center text-xs">{user.name[0]}</span>{user.name.split(" ")[0]}</span>
            <button onClick={logout} className="flex items-center gap-1.5 border-2 border-teal-700 px-3 py-2 rounded-lg text-sm font-bold hover:bg-teal-700 hover:text-white"><LogOut className="w-4 h-4"/>Logout</button>
          </> : <>
            <Link href="/login" className="hidden sm:block px-4 py-2 rounded-lg border-2 border-teal-700 font-bold text-sm hover:bg-teal-700 hover:text-white">Login</Link>
            <Link href="/register" className="px-4 py-2 rounded-lg bg-teal-700 text-white font-bold text-sm hover:bg-teal-700">Register</Link>
          </>}
          <Link href={getAdminSession()?"/admin":"/admin/login"} className="hidden md:flex items-center gap-1.5 px-4 py-2 rounded-lg bg-teal-700 text-white font-bold text-sm hover:bg-teal-700 shadow"><ShieldCheck className="w-4 h-4"/>{getAdminSession()?"Admin Panel":"Admin Login"}</Link>
          <Link href="/appointment" className="hidden md:block px-4 py-2 rounded-lg bg-teal-600 text-white font-bold text-sm hover:bg-teal-700 shadow">Book Appointment</Link>
          {/* Logo at right corner */}
          <Logo/>
        </div>
      </div>
      {open && <div className="lg:hidden border-t px-4 py-3 space-y-1 bg-white">{[...links,["Login","/login"],["Registration","/register"],["🛡️ Admin Panel Login","/admin/login"]].map(([l,h])=><Link key={h+l} href={h} onClick={()=>setOpen(false)} className="block px-3 py-2.5 rounded-lg font-bold hover:bg-teal-50">{l}</Link>)}</div>}
    </div>
  </header>
}

export function Footer(){
  return <footer className="bg-teal-700 text-white mt-16">
    <div className="container py-12 grid md:grid-cols-4 gap-8">
      <div><Logo light/><p className="text-sm text-zinc-400 mt-4">ApolloCare Hospital provides trusted cardiac and physiotherapy care, round the clock, with transparent consultation pricing.</p><p className="flex gap-2 mt-4 text-sm"><Phone className="w-4 h-4 text-teal-100"/>{HOSPITAL.phone}</p><p className="flex gap-2 mt-2 text-sm"><MapPin className="w-4 h-4 text-teal-100 shrink-0"/>{HOSPITAL.address}</p></div>
      <div><h4 className="font-black mb-4">Quick Links</h4><Link href="/admin/login" className="block text-teal-100 hover:text-white py-1.5 text-sm font-bold">🛡️ Admin Panel Login</Link>{[["Home","/"],["Appointment Booking","/appointment"],["Doctor Management","/doctors"],["Reports","/reports"],["Payments","/payments"]].map(([l,h])=><Link key={h} href={h} className="block text-zinc-400 hover:text-white py-1.5 text-sm">{l}</Link>)}</div>
      <div><h4 className="font-black mb-4">Specialities</h4><Link href="/doctors?specialty=Cardiologist" className="block text-zinc-400 hover:text-white py-1.5 text-sm">❤️ Cardiologist</Link><Link href="/doctors?specialty=Physiotherapy" className="block text-zinc-400 hover:text-white py-1.5 text-sm">🦴 Physiotherapy</Link><p className="text-zinc-400 text-sm py-1.5">24/7 Emergency Care</p><p className="text-zinc-400 text-sm py-1.5">Laboratory & Reports</p></div>
      <div><h4 className="font-black mb-4">Hospital Timings</h4><div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4"><p className="font-black text-teal-100 text-xl">24 / 7 OPEN</p><p className="text-sm text-zinc-400 mt-1">Monday – Sunday<br/>Emergency • OPD • Pharmacy<br/>Laboratory • Ambulance</p><p className="mt-3 text-sm font-bold">Call: {HOSPITAL.phone}</p></div></div>
    </div>
    <div className="border-t border-zinc-800 py-4 text-center text-xs text-zinc-500">© 2026 ApolloCare Hospital, Hyderabad. All rights reserved. | Demo website — payments are simulated.</div>
  </footer>
}

export function Layout({children}:{children:ReactNode}){ return <div className="min-h-screen bg-white text-teal-950 font-sans"><Header/>{children}<Footer/></div> }
export const inputCls="w-full border-2 border-zinc-300 rounded-xl px-4 py-3 text-sm outline-none focus:border-teal-600 bg-white";
export const labelCls="block text-sm font-bold mb-1.5";
