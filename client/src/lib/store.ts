export type Doctor = { id:string; name:string; specialty:string; role:string; exp:number; fee:number; timing:string; days:string; rating:number; patients:string; color:string; bio:string; online:boolean; email?:string; phone?:string; qualification?:string; joined?:string; photo?:string };
export type Appointment = { reg:string; patient:string; phone:string; age:string; gender:string; specialty:string; doctor:string; date:string; time:string; fee:number; status:string; created:string };
export type Report = { id:string; patient:string; reg:string; title:string; type:string; date:string; doctor:string; status:string; summary:string; values:string };
export type AppUser = { name:string; email:string; phone:string; password:string };

export const HOSPITAL = {
  name: "ApolloCare Hospital",
  tagline: "Care You Can Trust, 24/7",
  address: "12-4-168, MG Road, Banjara Hills, Hyderabad, Telangana 500034",
  phone: "+91 98765 43210",
  emergency: "108",
  email: "care@apollocarehospital.in",
  timing: "Open 24 Hours / 7 Days",
};

export const SPECIALTIES = ["Cardiologist","Physiotherapy","Neurology","Orthopedics","Pediatrics","Dermatology","General Medicine"] as const;

export const seedDoctors: Doctor[] = [
  {id:"d1",name:"Dr. Arjun Mehta",specialty:"Cardiologist",role:"Senior Cardiologist",exp:18,fee:1200,timing:"10:00 AM – 6:00 PM",days:"Mon – Sat",rating:4.9,patients:"12,400+",color:"bg-teal-600",photo:"https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&q=80&auto=format&fit=crop",bio:"Interventional cardiology, angioplasty, heart failure & preventive care.",online:true},
  {id:"d2",name:"Dr. Priya Sharma",specialty:"Cardiologist",role:"Interventional Cardiologist",exp:14,fee:1000,timing:"9:00 AM – 5:00 PM",days:"Mon – Fri",rating:4.8,patients:"9,800+",color:"bg-teal-700",photo:"https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80&auto=format&fit=crop",bio:"ECG, stress testing, hypertension and women's heart health specialist.",online:true},
  {id:"d3",name:"Dr. Rohan Verma",specialty:"Cardiologist",role:"Cardiac Surgeon",exp:20,fee:1500,timing:"11:00 AM – 7:00 PM",days:"Tue – Sat",rating:5.0,patients:"15,200+",color:"bg-teal-600",photo:"https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80&auto=format&fit=crop",bio:"Bypass surgery, valve repair and advanced cardiac surgery.",online:false},
  {id:"d4",name:"Dr. Sneha Iyer",specialty:"Cardiologist",role:"Preventive Cardiologist",exp:10,fee:800,timing:"8:00 AM – 4:00 PM",days:"Mon – Sat",rating:4.7,patients:"7,600+",color:"bg-teal-700",photo:"https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&q=80&auto=format&fit=crop",bio:"Cholesterol, diabetes-heart care and lifestyle cardiac programmes.",online:true},
  {id:"d5",name:"Dr. Kavya Reddy",specialty:"Physiotherapy",role:"Orthopaedic Physiotherapist",exp:12,fee:700,timing:"9:00 AM – 6:00 PM",days:"Mon – Sat",rating:4.9,patients:"11,100+",color:"bg-teal-700",photo:"https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=400&q=80&auto=format&fit=crop",bio:"Back pain, arthritis, joint replacement rehab and posture correction.",online:true},
  {id:"d6",name:"Dr. Vikram Singh",specialty:"Physiotherapy",role:"Neuro Physiotherapist",exp:15,fee:1000,timing:"10:00 AM – 6:00 PM",days:"Mon – Fri",rating:4.8,patients:"8,900+",color:"bg-teal-600",photo:"https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&q=80&auto=format&fit=crop",bio:"Stroke rehab, Parkinson's, balance training and neuro recovery.",online:false},
  {id:"d7",name:"Dr. Ananya Patel",specialty:"Physiotherapy",role:"Sports Physiotherapist",exp:9,fee:800,timing:"7:00 AM – 3:00 PM",days:"Mon – Sun",rating:4.7,patients:"6,700+",color:"bg-teal-600",photo:"https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&q=80&auto=format&fit=crop",bio:"Sports injuries, ACL rehab, fitness and performance therapy.",online:true},
  {id:"d8",name:"Dr. Manish Kumar",specialty:"Physiotherapy",role:"Geriatric Physiotherapist",exp:11,fee:650,timing:"9:00 AM – 5:00 PM",days:"Mon – Sat",rating:4.8,patients:"9,300+",color:"bg-teal-700",photo:"https://images.unsplash.com/photo-1638202993928-7267aad84c31?w=400&q=80&auto=format&fit=crop",bio:"Elderly care, mobility, fall prevention and home rehab plans.",online:true},
  {id:"d9",name:"Dr. Neeraj Rao",specialty:"Neurology",role:"Consultant Neurologist",exp:16,fee:1100,timing:"9:00 AM – 4:00 PM",days:"Mon – Fri",rating:4.8,patients:"8,200+",color:"bg-teal-600",photo:"https://images.unsplash.com/photo-1618498082410-b4aa22193b38?w=400&q=80&auto=format&fit=crop",bio:"Stroke care, headaches, epilepsy and nerve disorders.",online:true},
  {id:"d10",name:"Dr. Meera Joshi",specialty:"Orthopedics",role:"Senior Orthopedic Surgeon",exp:17,fee:1300,timing:"10:00 AM – 6:00 PM",days:"Mon – Sat",rating:4.9,patients:"10,500+",color:"bg-teal-700",photo:"https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80&auto=format&fit=crop",bio:"Joint replacement, fractures, arthritis and sports injuries.",online:true},
  {id:"d11",name:"Dr. Aisha Khan",specialty:"Pediatrics",role:"Consultant Pediatrician",exp:13,fee:900,timing:"9:00 AM – 3:00 PM",days:"Mon – Sun",rating:4.9,patients:"13,100+",color:"bg-teal-600",photo:"https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&q=80&auto=format&fit=crop",bio:"Newborn care, vaccinations, nutrition and child wellness.",online:true},
  {id:"d12",name:"Dr. Rahul Nair",specialty:"Dermatology",role:"Consultant Dermatologist",exp:11,fee:850,timing:"11:00 AM – 7:00 PM",days:"Tue – Sun",rating:4.7,patients:"6,400+",color:"bg-teal-700",photo:"https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&q=80&auto=format&fit=crop",bio:"Skin, hair, allergy and cosmetic dermatology care.",online:true},
  {id:"d13",name:"Dr. Lakshmi Iyer",specialty:"General Medicine",role:"Senior Physician",exp:19,fee:700,timing:"8:00 AM – 2:00 PM",days:"Mon – Sat",rating:4.8,patients:"18,600+",color:"bg-teal-600",photo:"https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&q=80&auto=format&fit=crop",bio:"Preventive health, diabetes, fever and complete family medicine.",online:true},
];

export const seedAppointments: Appointment[] = [
  {reg:"AC-2026-10482",patient:"Ramesh Gupta",phone:"9848012345",age:"54",gender:"Male",specialty:"Cardiologist",doctor:"Dr. Arjun Mehta",date:"2026-12-24",time:"10:30 AM",fee:1200,status:"Confirmed",created:"Today"},
  {reg:"AC-2026-10483",patient:"Sunita Rao",phone:"9948123456",age:"47",gender:"Female",specialty:"Physiotherapy",doctor:"Dr. Kavya Reddy",date:"2026-12-24",time:"11:00 AM",fee:700,status:"Confirmed",created:"Today"},
  {reg:"AC-2026-10484",patient:"Mohd. Imran",phone:"9703012345",age:"38",gender:"Male",specialty:"Cardiologist",doctor:"Dr. Priya Sharma",date:"2026-12-25",time:"12:00 PM",fee:1000,status:"Confirmed",created:"Yesterday"},
];

export const seedReports: Report[] = [
  {id:"r1",patient:"Ramesh Gupta",reg:"AC-2026-10482",title:"ECG & Lipid Profile Report",type:"Cardiology",date:"2026-12-20",doctor:"Dr. Arjun Mehta",status:"Ready",summary:"ECG normal sinus rhythm. Cholesterol mildly elevated. Continue medication and review after 3 months.",values:"Total Cholesterol: 218 mg/dL • LDL: 138 mg/dL • HDL: 42 mg/dL • BP: 128/82"},
  {id:"r2",patient:"Sunita Rao",reg:"AC-2026-10483",title:"Physiotherapy Assessment",type:"Physiotherapy",date:"2026-12-21",doctor:"Dr. Kavya Reddy",status:"Ready",summary:"Lower back stiffness grade 2. Recommended 12 sessions of strengthening and posture therapy.",values:"Pain Score: 6/10 • Mobility: 70% • Plan: 12 sessions, 3x per week"},
  {id:"r3",patient:"Mohd. Imran",reg:"AC-2026-10484",title:"2D Echo Report",type:"Cardiology",date:"2026-12-22",doctor:"Dr. Priya Sharma",status:"Ready",summary:"LVEF 58%. No regional wall motion abnormality. Mild concentric LVH noted.",values:"LVEF: 58% • IVS: 11 mm • LA: 36 mm • TR Gradient: 22 mmHg"},
  {id:"r4",patient:"Anita Desai",reg:"AC-2026-10485",title:"Blood Sugar (HbA1c) Report",type:"Laboratory",date:"2026-12-23",doctor:"Dr. Sneha Iyer",status:"Pending",summary:"Sample collected. Report expected within 24 hours.",values:"Awaiting laboratory confirmation"},
];

function load<T>(key:string, fallback:T):T{ try{ const v=localStorage.getItem(key); return v?JSON.parse(v):fallback }catch{return fallback} }
function save(key:string, val:unknown){ localStorage.setItem(key, JSON.stringify(val)) }

export function getDoctors():Doctor[]{
  const saved=load<Doctor[]|null>("ac_doctors", null);
  if(!saved) return seedDoctors;
  // migrate older saved data: fill fees if still in old 8000-10000 demo range & add online flag
  const feeMap:Record<string,number>={d1:1200,d2:1000,d3:1500,d4:800,d5:700,d6:800,d7:600,d8:650};
  const photoMap:Record<string,string>={d1:"https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&q=80&auto=format&fit=crop",d2:"https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80&auto=format&fit=crop",d3:"https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80&auto=format&fit=crop",d4:"https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&q=80&auto=format&fit=crop",d5:"https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=400&q=80&auto=format&fit=crop",d6:"https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&q=80&auto=format&fit=crop",d7:"https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&q=80&auto=format&fit=crop",d8:"https://images.unsplash.com/photo-1638202993928-7267aad84c31?w=400&q=80&auto=format&fit=crop"};
  const migrated=saved.map(d=>({...d, photo:d.photo||photoMap[d.id], online: typeof d.online==="boolean"?d.online:true, fee:(d.fee>=8000&&feeMap[d.id])?feeMap[d.id]:d.fee}));
  const existing=new Set(migrated.map(d=>d.id));
  return [...migrated,...seedDoctors.filter(d=>!existing.has(d.id))];
}
export function saveDoctors(d:Doctor[]){ save("ac_doctors", d) }
export function getAppointments():Appointment[]{ return load("ac_appointments", seedAppointments) }
export function saveAppointments(a:Appointment[]){ save("ac_appointments", a) }
export function getReports():Report[]{ return load("ac_reports", seedReports) }
export function saveReports(r:Report[]){ save("ac_reports", r) }
export function getUsers():AppUser[]{ return load("ac_users", [{name:"Demo Patient",email:"demo@apollocare.in",phone:"9876543210",password:"demo123"}]) }
export function saveUsers(u:AppUser[]){ save("ac_users", u) }
export function getSession():AppUser|null{ try{ const v=localStorage.getItem("ac_session"); return v?JSON.parse(v):null }catch{return null} }
export function setSession(u:AppUser|null){ if(u) localStorage.setItem("ac_session",JSON.stringify(u)); else localStorage.removeItem("ac_session") }
export function getPayments():any[]{ return load("ac_payments", []) }
export function savePayments(p:any[]){ save("ac_payments", p) }

export const ADMIN = { name:"Hospital Administrator", email:"admin@apollocare.in", password:"admin123" };
export type AdminSession = { name:string; email:string; loginAt:string };
export function getAdminSession():AdminSession|null{ try{ const v=localStorage.getItem("ac_admin_session"); return v?JSON.parse(v):null }catch{return null} }
export function setAdminSession(a:AdminSession|null){ if(a) localStorage.setItem("ac_admin_session",JSON.stringify(a)); else localStorage.removeItem("ac_admin_session") }
export function formatTime12h(v:string):string{ if(!v) return ""; const [h,m]=v.split(":").map(Number); const ap=h>=12?"PM":"AM"; const hr=h%12===0?12:h%12; return `${hr}:${String(m||0).padStart(2,"0")} ${ap}`; }
export function generateReg(existing:Appointment[]):string{
  let reg=""; let tries=0;
  do{ reg=`AC-2026-${Math.floor(10000+Math.random()*89999)}`; tries++; }while(existing.some(a=>a.reg===reg)&&tries<100);
  return reg;
}
export const initials=(name:string)=>name.replace("Dr. ","").split(" ").map(x=>x[0]).slice(0,2).join("");
export const inr=(n:number)=>"₹"+n.toLocaleString("en-IN");
