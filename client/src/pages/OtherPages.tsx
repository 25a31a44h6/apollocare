import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { FileText, Search, Download, Eye, X, Plus, CreditCard, ShieldCheck, BadgeCheck, Lock, User, Mail, Phone, Printer } from "lucide-react";
import { Layout, inputCls, labelCls } from "@/components/Layout";
import { getReports, saveReports, getAppointments, Report, getUsers, saveUsers, setSession, getSession, getPayments, savePayments, inr, HOSPITAL } from "@/lib/store";
import { toast } from "sonner";

/* ---------- REPORTS ---------- */
export function ReportsPage(){
  const [reports,setReports]=useState<Report[]>([]);
  const [q,setQ]=useState(""); const [view,setView]=useState<Report|null>(null);
  const [form,setForm]=useState({patient:"",reg:"",title:"",type:"Cardiology",doctor:"Dr. Arjun Mehta",summary:"",values:""});
  const [showAdd,setShowAdd]=useState(false);
  useEffect(()=>{ setReports(getReports()); },[]);
  const filtered=reports.filter(r=>(r.patient+r.title+r.reg+r.type).toLowerCase().includes(q.toLowerCase()));
  const add=(e:any)=>{ e.preventDefault(); const r:Report={...form,id:"r"+Date.now(),date:new Date().toISOString().slice(0,10),status:"Ready"}; const list=[r,...reports]; setReports(list); saveReports(list); setShowAdd(false); toast.success("Report added"); setForm({patient:"",reg:"",title:"",type:"Cardiology",doctor:"Dr. Arjun Mehta",summary:"",values:""}); };
  const del=(id:string)=>{ if(!confirm("Delete this report?"))return; const list=reports.filter(r=>r.id!==id); setReports(list); saveReports(list); };
  const download=(r:Report)=>{ const txt=`ApolloCare Hospital\n${"=".repeat(40)}\nPatient: ${r.patient}\nReg No: ${r.reg}\nReport: ${r.title}\nType: ${r.type}\nDate: ${r.date}\nDoctor: ${r.doctor}\nStatus: ${r.status}\n\nSummary:\n${r.summary}\n\nValues:\n${r.values}\n\n${HOSPITAL.name}, ${HOSPITAL.address}\nContact: ${HOSPITAL.phone}`; const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([txt],{type:"text/plain"})); a.download=`${r.reg}-${r.title.replace(/\s+/g,"-")}.txt`; a.click(); toast.success("Report downloaded"); };

  return <Layout>
    <section className="relative bg-teal-700 text-white py-14 overflow-hidden"><img src="/images/ct-scan.jpg" alt="CT scan and medical reports" className="absolute inset-0 w-full h-full object-cover opacity-30"/><div className="container relative"><p className="text-teal-100 font-black text-xs tracking-widest">PATIENT REPORTS</p><h1 className="text-4xl font-black mt-2">Medical Reports</h1><p className="text-zinc-300 mt-2">Search by patient name or registration number. View, download or print your reports.</p></div></section>
    <section className="container py-10">
      <div className="flex flex-wrap gap-3 justify-between">
        <div className="relative flex-1 min-w-[260px] max-w-md"><Search className="w-5 h-5 absolute left-3 top-3.5 text-zinc-400"/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search patient, report or AC-2026-..." className="w-full border-2 border-zinc-300 rounded-xl pl-10 pr-4 py-3 text-sm outline-none focus:border-teal-600"/></div>
        <button onClick={()=>setShowAdd(!showAdd)} className="bg-teal-600 text-white px-5 py-3 rounded-xl font-black text-sm flex items-center gap-2"><Plus className="w-5 h-5"/>Add Report</button>
      </div>
      {showAdd && <form onSubmit={add} className="mt-6 bg-teal-50 border-2 border-teal-600 rounded-3xl p-6"><h3 className="font-black text-lg">Add New Report</h3><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
        <div><label className={labelCls}>Patient Name</label><input required value={form.patient} onChange={e=>setForm({...form,patient:e.target.value})} className={inputCls}/></div>
        <div><label className={labelCls}>Registration No</label><input required value={form.reg} onChange={e=>setForm({...form,reg:e.target.value})} className={inputCls} placeholder="AC-2026-10482"/></div>
        <div><label className={labelCls}>Report Title</label><input required value={form.title} onChange={e=>setForm({...form,title:e.target.value})} className={inputCls}/></div>
        <div><label className={labelCls}>Type</label><select value={form.type} onChange={e=>setForm({...form,type:e.target.value})} className={inputCls}><option>Cardiology</option><option>Physiotherapy</option><option>Laboratory</option><option>Radiology</option></select></div>
        <div><label className={labelCls}>Doctor</label><input value={form.doctor} onChange={e=>setForm({...form,doctor:e.target.value})} className={inputCls}/></div>
        <div><label className={labelCls}>Key Values</label><input value={form.values} onChange={e=>setForm({...form,values:e.target.value})} className={inputCls}/></div>
        <div className="sm:col-span-3"><label className={labelCls}>Summary / Doctor Notes</label><textarea required rows={3} value={form.summary} onChange={e=>setForm({...form,summary:e.target.value})} className={inputCls}/></div>
      </div><button className="mt-4 bg-teal-700 text-white px-6 py-3 rounded-xl font-black">Save Report</button></form>}

      <div className="grid md:grid-cols-2 gap-5 mt-8">
        {filtered.map(r=><article key={r.id} className="border-2 border-zinc-200 rounded-3xl p-6 hover:border-teal-600 transition">
          <div className="flex justify-between gap-3"><div className="flex gap-3"><span className="w-12 h-12 bg-teal-600 rounded-2xl flex items-center justify-center shrink-0"><FileText className="text-white w-6 h-6"/></span><div><h3 className="font-black leading-tight">{r.title}</h3><p className="text-sm text-zinc-500">{r.patient} • {r.reg}</p></div></div><span className={`h-fit text-xs font-black px-2.5 py-1 rounded-full ${r.status==="Ready"?"bg-green-100 text-green-800":"bg-yellow-100 text-yellow-800"}`}>{r.status}</span></div>
          <p className="text-sm text-zinc-600 mt-4">{r.summary}</p><p className="text-xs font-bold bg-zinc-50 border rounded-lg px-3 py-2 mt-3">{r.values}</p>
          <p className="text-xs text-zinc-400 mt-3 font-semibold">{r.type} • {r.doctor} • {r.date}</p>
          <div className="flex gap-2 mt-4"><button onClick={()=>setView(r)} className="flex-1 bg-teal-700 text-white py-2.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2"><Eye className="w-4 h-4"/>View</button><button onClick={()=>download(r)} className="flex-1 bg-teal-600 text-white py-2.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2"><Download className="w-4 h-4"/>Download</button><button onClick={()=>del(r.id)} className="px-3 border-2 border-zinc-300 rounded-xl hover:text-red-600 hover:border-red-600 font-bold text-sm">Delete</button></div>
        </article>)}
      </div>
      {filtered.length===0&&<p className="text-center text-zinc-500 py-14 font-semibold">No reports found for "{q}"</p>}
    </section>
    {view && <div className="fixed inset-0 bg-teal-700/70 z-[60] flex items-center justify-center p-4" onClick={()=>setView(null)}><div className="bg-white rounded-3xl max-w-lg w-full p-7 max-h-[90vh] overflow-auto" onClick={e=>e.stopPropagation()}>
      <div className="flex justify-between"><h3 className="font-black text-xl">{view.title}</h3><button onClick={()=>setView(null)}><X/></button></div>
      <div className="border-b-2 border-teal-600 pb-4 mt-2"><p className="font-black text-teal-800">{HOSPITAL.name}</p><p className="text-xs text-zinc-500">{HOSPITAL.address} • {HOSPITAL.phone}</p></div>
      <div className="grid grid-cols-2 gap-3 mt-4 text-sm">{[["Patient",view.patient],["Reg No",view.reg],["Date",view.date],["Doctor",view.doctor],["Type",view.type],["Status",view.status]].map(([k,v])=><div key={k} className="bg-zinc-50 border rounded-xl p-3"><p className="text-xs text-zinc-400 font-bold">{k}</p><p className="font-bold">{v}</p></div>)}</div>
      <p className="font-black mt-5">Doctor Summary</p><p className="text-sm text-zinc-600 mt-1">{view.summary}</p>
      <p className="font-black mt-4">Key Values</p><p className="text-sm bg-teal-50 border border-teal-200 rounded-xl p-3 mt-1 font-semibold">{view.values}</p>
      <div className="flex gap-2 mt-6"><button onClick={()=>download(view)} className="flex-1 bg-teal-600 text-white py-3 rounded-xl font-bold">Download</button><button onClick={()=>window.print()} className="flex-1 bg-teal-700 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2"><Printer className="w-4 h-4"/>Print</button></div>
    </div></div>}
  </Layout>
}

/* ---------- PAYMENTS ---------- */
export function PaymentsPage(){
  const [loc]=useLocation();
  const regParam=new URLSearchParams(loc.includes("?")?loc.split("?")[1]:"").get("reg")||"";
  const appts=getAppointments();
  const [reg,setReg]=useState(regParam);
  const [method,setMethod]=useState("UPI");
  const [card,setCard]=useState(""); const [upi,setUpi]=useState("");
  const [processing,setProcessing]=useState(false);
  const [receipt,setReceipt]=useState<any>(null);
  const [history,setHistory]=useState<any[]>([]);
  useEffect(()=>{ setHistory(getPayments()); if(regParam) setReg(regParam); },[regParam]);
  const appt=appts.find(a=>a.reg===reg);
  const pay=(e:any)=>{ e.preventDefault(); if(!appt){ toast.error("Enter a valid registration number from your booking"); return; }
    if(method==="Card"&&card.replace(/\s/g,"").length<16){ toast.error("Enter valid 16-digit card number"); return; }
    if(method==="UPI"&&!upi.includes("@")){ toast.error("Enter valid UPI ID like name@okaxis"); return; }
    setProcessing(true);
    setTimeout(()=>{ const rec={id:"PAY"+Date.now().toString().slice(-8),reg:appt.reg,patient:appt.patient,doctor:appt.doctor,amount:appt.fee,method,date:new Date().toLocaleString("en-IN"),status:"Paid"}; const h=[rec,...history]; setHistory(h); savePayments(h); setReceipt(rec); setProcessing(false); toast.success("Payment successful!"); },1200);
  };
  return <Layout>
    <section className="relative bg-teal-700 text-white py-14 overflow-hidden"><img src="/images/physio-therapy.jpg" alt="Physiotherapy treatment" className="absolute inset-0 w-full h-full object-cover opacity-30"/><div className="container relative"><p className="text-teal-100 font-black text-xs tracking-widest">ONLINE PAYMENTS</p><h1 className="text-4xl font-black mt-2">Pay Consultation Fee</h1><p className="text-zinc-300 mt-2">Secure demo payment • Instant receipt with registration number</p></div></section>
    <section className="container py-10 grid lg:grid-cols-5 gap-8 items-start">
      <div className="lg:col-span-3">
        {receipt ? <div className="border-4 border-green-600 rounded-3xl p-7 bg-green-50 text-center">
          <span className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto"><BadgeCheck className="w-9 h-9 text-white"/></span>
          <h2 className="font-black text-2xl mt-4">Payment Successful!</h2><p className="text-zinc-600 text-sm">Transaction ID: <b>{receipt.id}</b></p>
          <div className="bg-white border-2 border-dashed border-green-600 rounded-2xl p-5 mt-5 text-left space-y-2 text-sm">
            {[["Registration No",receipt.reg],["Patient",receipt.patient],["Doctor",receipt.doctor],["Amount Paid",inr(receipt.amount)],["Method",receipt.method],["Date",receipt.date],["Status",receipt.status]].map(([k,v])=><div key={k} className="flex justify-between border-b last:border-0 pb-2"><span className="text-zinc-500 font-semibold">{k}</span><b>{v}</b></div>)}
          </div>
          <div className="flex gap-3 mt-6 justify-center flex-wrap"><button onClick={()=>window.print()} className="bg-teal-700 text-white px-5 py-3 rounded-xl font-bold">Print Receipt</button><button onClick={()=>setReceipt(null)} className="bg-teal-600 text-white px-5 py-3 rounded-xl font-bold">Pay Another</button><Link href="/appointment" className="border-2 border-teal-700 px-5 py-3 rounded-xl font-bold">My Appointments</Link></div>
        </div> : <form onSubmit={pay} className="border-2 border-zinc-200 rounded-3xl p-6 sm:p-8">
          <h2 className="font-black text-xl flex items-center gap-2"><CreditCard className="text-teal-700"/>Payment Details</h2>
          <div className="mt-5"><label className={labelCls}>Registration Number *</label><input required value={reg} onChange={e=>setReg(e.target.value.toUpperCase())} className={inputCls} placeholder="AC-2026-10482"/>{appt?<p className="text-sm mt-2 bg-teal-50 border border-teal-200 rounded-lg px-3 py-2"><b>{appt.patient}</b> • {appt.doctor} • {appt.date} {appt.time} — <b className="text-teal-800">{inr(appt.fee)}</b></p>:reg.length>5&&<p className="text-sm mt-2 text-red-600 font-semibold">No booking found with this number. Book an appointment first or check the number.</p>}</div>
          <label className={labelCls+" mt-5"}>Payment Method</label>
          <div className="grid grid-cols-3 gap-3">{["UPI","Card","Net Banking"].map(m=><button type="button" key={m} onClick={()=>setMethod(m)} className={`py-3.5 rounded-xl border-2 font-black text-sm ${method===m?"bg-teal-600 text-white border-teal-600":"border-zinc-300 hover:border-teal-700"}`}>{m}</button>)}</div>
          {method==="UPI"&&<div className="mt-4"><label className={labelCls}>UPI ID</label><input value={upi} onChange={e=>setUpi(e.target.value)} className={inputCls} placeholder="yourname@okaxis"/></div>}
          {method==="Card"&&<div className="grid sm:grid-cols-2 gap-4 mt-4"><div className="sm:col-span-2"><label className={labelCls}>Card Number</label><input value={card} onChange={e=>setCard(e.target.value.replace(/[^\d]/g,"").replace(/(.{4})/g,"$1 ").trim())} maxLength={19} className={inputCls} placeholder="1234 5678 9012 3456"/></div><div><label className={labelCls}>Expiry</label><input className={inputCls} placeholder="12/28"/></div><div><label className={labelCls}>CVV</label><input type="password" maxLength={3} className={inputCls} placeholder="123"/></div></div>}
          {method==="Net Banking"&&<div className="mt-4"><label className={labelCls}>Select Bank</label><select className={inputCls}><option>State Bank of India</option><option>HDFC Bank</option><option>ICICI Bank</option><option>Axis Bank</option><option>Punjab National Bank</option></select></div>}
          <div className="flex justify-between items-center bg-zinc-50 border rounded-xl p-4 mt-6"><span className="font-bold text-sm">Total Payable</span><span className="font-black text-2xl text-teal-800">{appt?inr(appt.fee):"—"}</span></div>
          <button disabled={processing} className="w-full mt-5 bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white py-4 rounded-xl font-black">{processing?"Processing Payment...":`Pay ${appt?inr(appt.fee):""} Securely`}</button>
          <p className="flex items-center justify-center gap-2 text-xs text-zinc-500 mt-3"><ShieldCheck className="w-4 h-4 text-green-600"/>Demo payment — no real money is charged. 256-bit encrypted.</p>
        </form>}
      </div>
      <aside className="lg:col-span-2 space-y-5">
        <div className="bg-teal-600 text-white rounded-3xl p-6"><h3 className="font-black">Consultation Fees</h3><p className="text-3xl font-black mt-2">₹600 – ₹1,500</p><p className="text-teal-100 text-sm mt-2">Cardiologist ₹800–₹1,500 • Physiotherapy ₹600–₹1,000, as per doctor selected. Final amount auto-fills from your registration number.</p></div>
        <div className="border-2 border-zinc-200 rounded-3xl p-6"><h3 className="font-black">Payment History</h3>
          {history.length===0?<p className="text-sm text-zinc-500 mt-3">No payments yet on this device.</p>:history.map((h:any)=><div key={h.id} className="border rounded-xl p-3.5 mt-3 text-sm"><div className="flex justify-between"><b>{h.reg}</b><span className="text-green-700 font-black">Paid</span></div><p className="text-zinc-500 mt-1">{h.patient} • {h.method} • {h.date}</p><p className="font-black text-teal-800 mt-1">{inr(h.amount)}</p></div>)}
        </div>
      </aside>
    </section>
  </Layout>
}

/* ---------- LOGIN / REGISTER ---------- */
function AuthShell({title,sub,children}:{title:string;sub:string;children:any}){
  return <Layout><section className="container py-12 grid lg:grid-cols-2 gap-10 items-center max-w-6xl">
    <div className="hidden lg:block"><img src="/images/cardiology-digital.jpg" alt="ApolloCare Hospital" className="rounded-3xl h-[520px] w-full object-cover"/><div className="bg-teal-700 text-white rounded-2xl p-5 mt-4 flex justify-between"><div><p className="font-black text-teal-100">24/7 OPEN</p><p className="text-sm text-zinc-300">{HOSPITAL.address}</p></div><p className="font-black">{HOSPITAL.phone}</p></div></div>
    <div className="border-2 border-zinc-200 rounded-[2rem] p-7 sm:p-9 shadow-xl"><p className="text-teal-700 font-black text-xs tracking-widest">APOLLOCARE HOSPITAL</p><h1 className="text-3xl font-black mt-2">{title}</h1><p className="text-zinc-500 text-sm mt-2">{sub}</p>{children}</div>
  </section></Layout>
}

export function LoginPage(){
  const [,navigate]=useLocation();
  const [form,setForm]=useState({email:"",password:""});
  const submit=(e:any)=>{ e.preventDefault(); const users=getUsers(); const u=users.find(x=>x.email.toLowerCase()===form.email.toLowerCase()&&x.password===form.password); if(!u){ toast.error("Invalid email or password. Use demo@apollocare.in / demo123 or register first."); return; } setSession(u); toast.success(`Welcome back, ${u.name}!`); navigate("/appointment"); };
  return <AuthShell title="Login to Your Account" sub="Access appointments, reports and payments. Demo: demo@apollocare.in / demo123">
    <form onSubmit={submit} className="mt-7 space-y-4">
      <div><label className={labelCls}>Email Address</label><div className="relative"><Mail className="w-5 h-5 absolute left-3 top-3.5 text-zinc-400"/><input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className={inputCls+" pl-11"} placeholder="you@example.com"/></div></div>
      <div><label className={labelCls}>Password</label><div className="relative"><Lock className="w-5 h-5 absolute left-3 top-3.5 text-zinc-400"/><input required type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} className={inputCls+" pl-11"} placeholder="••••••••"/></div></div>
      <div className="flex justify-between text-sm"><label className="flex gap-2 items-center font-semibold"><input type="checkbox" defaultChecked className="w-4 h-4 accent-teal-600"/>Remember me</label><button type="button" onClick={()=>toast.info("Use demo123 or register a new account")} className="text-teal-700 font-bold">Forgot password?</button></div>
      <button className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3.5 rounded-xl font-black">Login</button>
      <div className="bg-teal-50 border border-teal-200 rounded-xl p-3.5 text-sm text-center"><b>Demo Login:</b> demo@apollocare.in<br/>Password: <b>demo123</b></div>
      <p className="text-center text-sm text-zinc-500">New patient? <Link href="/register" className="text-teal-700 font-black">Create Registration →</Link></p>
    </form>
  </AuthShell>
}

export function RegisterPage(){
  const [,navigate]=useLocation();
  const [form,setForm]=useState({name:"",email:"",phone:"",password:"",confirm:""});
  const submit=(e:any)=>{ e.preventDefault(); if(form.password!==form.confirm){ toast.error("Passwords do not match"); return; } const users=getUsers(); if(users.some(u=>u.email.toLowerCase()===form.email.toLowerCase())){ toast.error("Account already exists. Please login."); return; } const u={name:form.name,email:form.email,phone:form.phone,password:form.password}; saveUsers([...users,u]); setSession(u); toast.success("Registration successful! Welcome to ApolloCare."); navigate("/appointment"); };
  return <AuthShell title="Patient Registration" sub="Create your account to book appointments, view reports and pay online.">
    <form onSubmit={submit} className="mt-7 space-y-4">
      <div><label className={labelCls}>Full Name</label><div className="relative"><User className="w-5 h-5 absolute left-3 top-3.5 text-zinc-400"/><input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className={inputCls+" pl-11"} placeholder="Your full name"/></div></div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div><label className={labelCls}>Email</label><div className="relative"><Mail className="w-5 h-5 absolute left-3 top-3.5 text-zinc-400"/><input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className={inputCls+" pl-11"} placeholder="you@example.com"/></div></div>
        <div><label className={labelCls}>Mobile Number</label><div className="relative"><Phone className="w-5 h-5 absolute left-3 top-3.5 text-zinc-400"/><input required pattern="[0-9+ ]{10,15}" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} className={inputCls+" pl-11"} placeholder="9876543210"/></div></div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div><label className={labelCls}>Password</label><div className="relative"><Lock className="w-5 h-5 absolute left-3 top-3.5 text-zinc-400"/><input required minLength={6} type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} className={inputCls+" pl-11"} placeholder="Min 6 characters"/></div></div>
        <div><label className={labelCls}>Confirm Password</label><div className="relative"><Lock className="w-5 h-5 absolute left-3 top-3.5 text-zinc-400"/><input required type="password" value={form.confirm} onChange={e=>setForm({...form,confirm:e.target.value})} className={inputCls+" pl-11"} placeholder="Repeat password"/></div></div>
      </div>
      <label className="flex gap-2 text-sm text-zinc-600"><input required type="checkbox" className="mt-0.5 accent-teal-600"/>I agree to the hospital terms and privacy policy.</label>
      <button className="w-full bg-teal-700 hover:bg-teal-700 text-white py-3.5 rounded-xl font-black">Create Account & Register</button>
      <p className="text-center text-sm text-zinc-500">Already registered? <Link href="/login" className="text-teal-700 font-black">Login →</Link></p>
    </form>
  </AuthShell>
}
