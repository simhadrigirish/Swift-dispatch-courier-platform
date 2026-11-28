import React, { useEffect, useMemo, useState } from 'react';
import { api, DEMO } from './api';
import {
  Activity, ArrowDownLeft, ArrowRight, Bell, Box, Check, ChevronDown, CircleHelp,
  Clock3, Command, Compass, Download, Filter, Gauge, LogOut, MapPin, Menu, Package,
  PackageCheck, Plus, Search, Send, Settings, ShieldCheck, Truck, UserRound, Users,
  X, Zap, Moon, Sun
} from 'lucide-react';

const seed = [
 {id:'SD-20481', trackingNumber:'SD-20481', receiverName:'Priya Sharma', origin:'Vijayawada, AP', destination:'Hyderabad, TS', status:'In Transit', currentLocation:'Suryapet, Telangana', date:'Oct 26, 2026', eta:'Today, 6:30 PM', progress:68, timeline:[['Shipment booked','Vijayawada, AP','Oct 25 · 10:20 AM','done'],['Picked up','Vijayawada, AP','Oct 25 · 12:05 PM','done'],['Arrived at sorting hub','Guntur, AP','Oct 25 · 5:40 PM','done'],['In transit','Suryapet, TS','Today · 11:15 AM','active'],['Out for delivery','Hyderabad, TS','Pending','pending'],['Delivered','Hyderabad, TS','Pending','pending']]},
 {id:'SD-20479', trackingNumber:'SD-20479', receiverName:'Arjun Reddy', origin:'Guntur, AP', destination:'Chennai, TN', status:'Out for Delivery', currentLocation:'Chennai delivery hub', date:'Oct 26, 2026', eta:'Today, 3:45 PM', progress:88, timeline:[['Shipment booked','Guntur, AP','Oct 24 · 9:10 AM','done'],['Picked up','Guntur, AP','Oct 24 · 11:20 AM','done'],['Arrived at sorting hub','Nellore, AP','Oct 24 · 6:00 PM','done'],['In transit','Chennai, TN','Oct 25 · 8:40 PM','done'],['Out for delivery','Chennai, TN','Today · 9:25 AM','active'],['Delivered','Chennai, TN','Pending','pending']]},
 {id:'SD-20462', trackingNumber:'SD-20462', receiverName:'Meera Rao', origin:'Hyderabad, TS', destination:'Visakhapatnam, AP', status:'Delivered', currentLocation:'Delivered to recipient', date:'Oct 24, 2026', eta:'Delivered Oct 24', progress:100, timeline:[['Shipment booked','Hyderabad, TS','Oct 22 · 9:00 AM','done'],['Picked up','Hyderabad, TS','Oct 22 · 11:00 AM','done'],['Arrived at sorting hub','Rajahmundry, AP','Oct 23 · 2:30 PM','done'],['In transit','Visakhapatnam, AP','Oct 23 · 8:20 PM','done'],['Out for delivery','Visakhapatnam, AP','Oct 24 · 8:15 AM','done'],['Delivered','Visakhapatnam, AP','Oct 24 · 12:32 PM','done']]},
 {id:'SD-20451', trackingNumber:'SD-20451', receiverName:'Kiran Kumar', origin:'Tirupati, AP', destination:'Bengaluru, KA', status:'Processing', currentLocation:'Tirupati pickup centre', date:'Oct 26, 2026', eta:'Oct 27, 2026', progress:22, timeline:[['Shipment booked','Tirupati, AP','Today · 8:40 AM','done'],['Picked up','Tirupati, AP','Pending','active'],['Arrived at sorting hub','Chittoor, AP','Pending','pending'],['In transit','Bengaluru, KA','Pending','pending'],['Out for delivery','Bengaluru, KA','Pending','pending'],['Delivered','Bengaluru, KA','Pending','pending']]}
];
const seedNotes = [
 {title:'Package is moving',body:'SD-20481 passed the Suryapet checkpoint.',time:'11 min ago',kind:'blue'},
 {title:'Out for delivery',body:'SD-20479 is with your delivery partner.',time:'42 min ago',kind:'green'},
 {title:'Delivery completed',body:'SD-20462 was delivered successfully.',time:'Yesterday',kind:'green'}
];
const statusClass = s => ({'In Transit':'transit','Out for Delivery':'delivery','Delivered':'delivered','Processing':'processing','Delayed':'delayed'}[s] || 'processing');
function Logo(){return <div className="brand"><div className="brand-mark"><Command size={21}/></div><div><b>swift<span>dispatch</span></b><small>SHIPMENT INTELLIGENCE</small></div></div>}
function Status({value}){return <span className={`status ${statusClass(value)}`}><i/>{value}</span>}
function Login({onLogin}) {
 const [isRegister,setIsRegister]=useState(false);
 const [name,setName]=useState('Alex Morgan');
 const [email,setEmail]=useState('customer@swiftdispatch.com');
 const [password,setPassword]=useState('Demo123!');
 const [role,setRole]=useState('Customer');
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState('');

 function selectRole(r) {
  setRole(r);
  setError('');
  if(isRegister) return;
  if(r==='Admin') {
   setEmail('admin@swiftdispatch.com');
   setPassword('Admin123!');
  } else {
   setEmail('customer@swiftdispatch.com');
   setPassword('Demo123!');
  }
 }

 function fillDemo(r) {
  selectRole(r);
  setIsRegister(false);
 }

 async function submit(e){
  e.preventDefault();
  setBusy(true);
  setError('');
  try {
   if(DEMO){
    onLogin({name:isRegister?name:(role==='Admin'?'Operations Admin':'Alex Morgan'),email,role,token:'demo-token'});
   } else {
    let result;
    if(isRegister) {
     result = await api.register(name, email, password, role);
    } else {
     result = await api.login(email, password);
    }
    localStorage.setItem('sd_token', result.token);
    onLogin({...result, role: result.role || role});
   }
  } catch(err) {
   setError(err.message || 'Authentication request failed.');
  } finally {
   setBusy(false);
  }
 }

 return <div className="login-page">
  <div className="login-art">
   <Logo/>
   <div className="art-copy">
    <span className="eyebrow light">THE FUTURE OF DELIVERY</span>
    <h1>Every package.<br/><em>Every mile.</em><br/>In your hands.</h1>
    <p>One intelligent platform for shipment visibility, real-time tracking, and delivery confidence.</p>
    <div className="art-stats">
     <div><b>99.8%</b><small>DELIVERY VISIBILITY</small></div>
     <div><b>24/7</b><small>LIVE MONITORING</small></div>
     <div><b>1.2M+</b><small>SHIPMENTS TRACKED</small></div>
    </div>
   </div>
   <div className="route-art">
    <div className="route-line"/>
    <span className="route-dot dot-a"><Package size={18}/></span>
    <span className="route-dot dot-b"><MapPin size={18}/></span>
    <span className="route-label label-a">PICKUP HUB</span>
    <span className="route-label label-b">DESTINATION</span>
   </div>
   <div className="art-foot">© 2026 SwiftDispatch Logistics <span>Built for every journey.</span></div>
  </div>
  <div className="login-panel">
   <div className="login-mobile-logo"><Logo/></div>
   <div className="login-form-wrap">
    <div className="welcome-icon"><ShieldCheck size={23}/></div>
    <span className="eyebrow">{isRegister ? 'GET STARTED' : 'WELCOME BACK'}</span>
    <h2>{isRegister ? <>Create your<br/>account.</> : <>Sign in to your<br/>workspace.</>}</h2>
    <p className="muted">{isRegister ? 'Register as a new customer or dispatch operations admin.' : 'Access your shipments and delivery updates.'}</p>

    <div className="role-switch" style={{marginBottom:'12px'}}>
     <button className={!isRegister?'selected':''} onClick={()=>{setIsRegister(false);setError('')}} type="button"><ShieldCheck size={15}/> Sign In</button>
     <button className={isRegister?'selected':''} onClick={()=>{setIsRegister(true);setError('')}} type="button"><Plus size={15}/> Register</button>
    </div>

    <div className="role-switch">
     <button className={role==='Customer'?'selected':''} onClick={()=>selectRole('Customer')} type="button"><UserRound size={16}/> Customer</button>
     <button className={role==='Admin'?'selected':''} onClick={()=>selectRole('Admin')} type="button"><ShieldCheck size={16}/> Admin</button>
    </div>

    {!isRegister && <div style={{display:'flex',gap:'8px',marginBottom:'16px',fontSize:'11px'}}>
     <button type="button" onClick={()=>fillDemo('Customer')} style={{flex:1,padding:'7px 8px',borderRadius:'8px',border:'1px solid var(--line)',background:'#fff',color:'#356df3',fontWeight:600,cursor:'pointer'}}>⚡ Fill Customer Demo</button>
     <button type="button" onClick={()=>fillDemo('Admin')} style={{flex:1,padding:'7px 8px',borderRadius:'8px',border:'1px solid var(--line)',background:'#fff',color:'#111c2d',fontWeight:600,cursor:'pointer'}}>⚡ Fill Admin Demo</button>
    </div>}

    <form onSubmit={submit}>
     {isRegister && <>
      <label>Full name</label>
      <div className="input-wrap">
       <UserRound size={17}/>
       <input type="text" required value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Alex Morgan"/>
      </div>
     </>}

     <label>Email address</label>
     <div className="input-wrap">
      <UserRound size={17}/>
      <input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/>
     </div>

     <div className="label-row">
      <label>Password</label>
      {!isRegister && <a href="#help" onClick={e=>{e.preventDefault();setError('For college demonstration, use Demo123! for customer or Admin123! for admin.')}}>Forgot password?</a>}
     </div>
     <div className="input-wrap">
      <ShieldCheck size={17}/>
      <input type="password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password"/>
     </div>

     {error && <div className="error-msg">{error}</div>}

     <button className="primary-btn full" disabled={busy}>
      {busy ? (isRegister ? 'Creating account…' : 'Signing in…') : (isRegister ? 'Register securely' : 'Sign in securely')} <ArrowRight size={17}/>
     </button>
    </form>

    <div className="secure-note">
     <ShieldCheck size={15}/> Protected with JWT Bearer authentication {DEMO && <span>· Demo mode</span>}
    </div>
    {DEMO && <div className="demo-hint">Demo access active. Quick-fill buttons load preconfigured credentials, or enter any email and password.</div>}
   </div>
   <div className="login-bottom">Need help? <a href="mailto:support@swiftdispatch.example">Contact support</a><span>Privacy · Terms</span></div>
  </div>
 </div>
}
function App(){
 const [user,setUser]=useState(null),[page,setPage]=useState('Overview'),[shipments,setShipments]=useState(seed),[notes,setNotes]=useState(seedNotes),[query,setQuery]=useState(''),[selected,setSelected]=useState(seed[0]),[showBooking,setShowBooking]=useState(false),[mobileNav,setMobileNav]=useState(false),[toast,setToast]=useState(''),[filter,setFilter]=useState('All status'),[loading,setLoading]=useState(false),[theme,setTheme]=useState(()=>localStorage.getItem('sd_theme')||'light');
 useEffect(()=>{if(!user||DEMO)return;let live=true;setLoading(true);Promise.all([user.role==='Admin'?api.allShipments():api.myShipments(),api.notifications().catch(()=>[]) ]).then(([s,n])=>{if(live){setShipments(s);setNotes(n)}}).catch(e=>setToast(e.message)).finally(()=>setLoading(false));return()=>{live=false}},[user]);
 useEffect(()=>{localStorage.setItem('sd_theme',theme);document.documentElement.style.colorScheme=theme},[theme]);
 useEffect(()=>{const elements=[...document.querySelectorAll('.content .page-heading,.content .page-heading h1,.content .page-heading p,.content .metric-card,.content .panel,.content .panel-head h3,.content .timeline-step,.content .timeline-content b,.content .timeline-content span,.content .detail-row,.content .location-card')];if(!('IntersectionObserver' in window)){elements.forEach(element=>element.classList.add('is-visible'));return}const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.1,rootMargin:'0px 0px -24px 0px'});elements.forEach(element=>{element.classList.add('scroll-reveal');observer.observe(element)});return()=>observer.disconnect()},[user,page,selected,shipments.length]);
 const isAdmin=user?.role?.toLowerCase()==='admin';
 const visible=useMemo(()=>shipments.filter(s=>(`${s.trackingNumber||s.id} ${s.receiverName||''} ${s.origin||''} ${s.destination||''}`).toLowerCase().includes(query.toLowerCase())&&(filter==='All status'||s.status===filter)),[shipments,query,filter]);
 function notify(t){setToast(t);setTimeout(()=>setToast(''),3200)}
 function login(u){setUser(u);setPage('Overview')}
 function logout(){localStorage.removeItem('sd_token');setUser(null);setPage('Overview')}
 async function book(payload){const id='SD-'+Math.floor(20500+Math.random()*490);const item={...payload,id,trackingNumber:id,status:'Processing',currentLocation:payload.origin||'Pickup requested',date:new Date().toLocaleDateString('en-IN',{month:'short',day:'2-digit',year:'numeric'}),eta:'Est. 2–3 business days',progress:12,timeline:[['Shipment booked',payload.origin||'Pickup location','Just now','done'],['Picked up','Awaiting pickup','Pending','active'],['Arrived at sorting hub','Pending','Pending','pending'],['In transit','Pending','Pending','pending'],['Out for delivery','Pending','Pending','pending'],['Delivered','Pending','Pending','pending']]};try{if(!DEMO){const result=await api.createShipment(payload);setShipments(p=>[result,...p]);setSelected(result)}else{setShipments(p=>[item,...p]);setSelected(item)}setShowBooking(false);setPage('Shipments');notify(`Shipment ${id} created successfully.`)}catch(e){notify(e.message)}}
 async function updateStatus(id,status,location,note){try{if(!DEMO)await api.updateTracking(id,{status,currentLocation:location,note});setShipments(prev=>prev.map(s=>s.trackingNumber===id||s.id===id?{...s,status,currentLocation:location,progress:status==='Delivered'?100:status==='Out for Delivery'?88:status==='In Transit'?65:status==='Delayed'?48:22,timeline:(s.timeline||[]).map((t,i)=>i===Math.min((s.timeline||[]).length-1, status==='Delivered'?5:status==='Out for Delivery'?4:status==='In Transit'?3:1)?[t[0],location,'Just now','active']:t)}:s));notify(`Tracking update sent for ${id}.`)}catch(e){notify(e.message)}}
 if(!user)return <Login onLogin={login}/>;
 const nav = isAdmin ? [{label:'WORKSPACE',items:[['Overview',Gauge],['Shipments',Package],['Live tracking',Compass],['Notifications',Bell]]},{label:'MANAGEMENT',items:[['Customers',Users],['Settings',Settings]]}] : [{label:'WORKSPACE',items:[['Overview',Gauge],['My shipments',Package],['Track package',Compass],['Notifications',Bell]]},{label:'ACCOUNT',items:[['Profile',UserRound],['Help & support',CircleHelp]]}];
 const title=page==='My shipments'?'My shipments':page==='Track package'?'Track a package':page==='Live tracking'?'Live tracking':page;
 return <div className="app-shell" data-theme={theme}><aside className={`sidebar ${mobileNav?'open':''}`}><div className="side-top"><Logo/><button className="icon-btn close-nav" onClick={()=>setMobileNav(false)}><X/></button></div><div className="workspace-chip"><div className="workspace-avatar"><Zap size={16}/></div><div><b>{isAdmin?'Operations HQ':'Personal workspace'}</b><small>{isAdmin?'ADMIN CONSOLE':'CUSTOMER PORTAL'}</small></div><ChevronDown size={15}/></div><nav>{nav.map(group=><div className="nav-group" key={group.label}><div className="nav-label">{group.label}</div>{group.items.map(([label,Icon])=><button key={label} className={`nav-item ${page===label?'active':''}`} onClick={()=>{setPage(label);setMobileNav(false)}}><Icon size={18}/><span>{label}</span>{label==='Notifications'&&notes.length>0&&<b className="nav-count">{notes.length}</b>}</button>)}</div>)}</nav><div className="sidebar-bottom"><div className="support-card"><div className="support-icon"><CircleHelp size={17}/></div><b>Need a hand?</b><p>Our logistics team is here to help.</p><button onClick={()=>notify('Support request feature can be connected to your backend.')}>Get support <ArrowRight size={14}/></button></div><div className="user-mini"><div className="avatar">{(user.name||'A').split(' ').map(x=>x[0]).join('').slice(0,2)}</div><div className="user-info"><b>{user.name}</b><small>{user.email}</small></div><button className="icon-btn" title="Sign out" onClick={logout}><LogOut size={17}/></button></div></div></aside><main className="main-area"><header className="topbar"><div className="top-left"><button className="icon-btn menu-toggle" onClick={()=>setMobileNav(true)}><Menu/></button><div className="breadcrumb">SwiftDispatch <span>/</span> <b>{title}</b></div></div><div className="top-actions"><button className="theme-toggle" type="button" onClick={()=>setTheme(current=>{const next=current==='dark'?'light':'dark';localStorage.setItem('sd_theme',next);return next})} aria-label={`Switch to ${theme==='dark'?'light':'dark'} theme`} title={`Switch to ${theme==='dark'?'light':'dark'} theme`}>{theme==='dark'?<Sun size={17}/>:<Moon size={17}/>}</button><div className="system-status"><i/> All systems operational</div><button className="icon-btn notification-btn" onClick={()=>setPage('Notifications')}><Bell size={19}/><i/></button><div className="top-divider"/><div className="top-user"><div className="avatar small">{(user.name||'A').split(' ').map(x=>x[0]).join('').slice(0,2)}</div><div><b>{user.name}</b><small>{isAdmin?'Administrator':'Customer'}</small></div></div></div></header><div className="content"><div className="page-heading"><div><div className="eyebrow">{isAdmin?'OPERATIONS CENTER':'YOUR DELIVERY HUB'} <span className="live-tag"><i/> LIVE</span></div><h1>{page==='Overview'?(isAdmin?'Operations overview':`Good afternoon, ${user.name.split(' ')[0]}.`):title}</h1><p>{page==='Overview'?(isAdmin?'Monitor network activity, shipment flow, and delivery performance.':'Here’s what’s happening with your shipments today.'):page==='Notifications'?'Stay up to date with every important shipment milestone.':'Manage and monitor your delivery activity in one place.'}</p></div><div className="heading-actions"><span className="date-chip"><Clock3 size={15}/> Monday, Oct 26, 2026</span>{!isAdmin&&<button className="primary-btn" onClick={()=>setShowBooking(true)}><Plus size={17}/> Book a shipment</button>}{isAdmin&&<button className="primary-btn" onClick={()=>setPage('Shipments')}><Package size={17}/> Manage shipments</button>}</div></div>
 {page==='Overview'&&<><div className="metric-grid"><Metric icon={Package} label={isAdmin?'Total shipments':'Active shipments'} value={isAdmin?'2,481':shipments.filter(s=>s.status!=='Delivered').length} delta="+12.8%" note="vs. last month" color="blue"/><Metric icon={Truck} label="In transit" value={shipments.filter(s=>s.status==='In Transit').length+124} delta="+8.2%" note="on the move" color="violet"/><Metric icon={PackageCheck} label="Delivered" value={isAdmin?'1,842':shipments.filter(s=>s.status==='Delivered').length} delta="+5.4%" note="successfully completed" color="green"/><Metric icon={Activity} label={isAdmin?'On-time rate':'Delivery success'} value="98.6%" delta="+2.1%" note="performance score" color="orange"/></div><div className="dashboard-grid"><section className="panel shipments-panel"><div className="panel-head"><div><h3>{isAdmin?'Recent shipments':'Your recent shipments'}</h3><p>{isAdmin?'Latest activity across the network':'Track your latest package activity'}</p></div><button className="text-btn" onClick={()=>setPage(isAdmin?'Shipments':'My shipments')}>View all <ArrowRight size={15}/></button></div><ShipmentTable rows={visible.slice(0,4)} onSelect={s=>{setSelected(s);setPage('Track package')}} compact/></section><section className="panel activity-panel"><div className="panel-head"><div><h3>Recent activity</h3><p>Latest shipment notifications</p></div><button className="icon-btn" onClick={()=>setPage('Notifications')}><ArrowRight size={17}/></button></div><div className="activity-list">{notes.slice(0,4).map((n,i)=><div className="activity-item" key={i}><div className={`activity-icon ${n.kind||'blue'}`}>{i===0?<Truck size={16}/>:i===1?<PackageCheck size={16}/>:<Bell size={16}/>}</div><div className="activity-copy"><b>{n.title}</b><p>{n.body}</p><small>{n.time}</small></div></div>)}</div><div className="activity-footer"><span><i/> Notifications enabled</span><button onClick={()=>notify('You are subscribed to shipment progress alerts.')}>Manage alerts</button></div></section></div><section className="panel quick-track"><div className="quick-track-icon"><Compass size={22}/></div><div className="quick-track-copy"><h3>Track any shipment</h3><p>Have a tracking number? Get the latest checkpoint and estimated delivery.</p></div><form onSubmit={e=>{e.preventDefault();const found=shipments.find(s=>(s.trackingNumber||s.id).toLowerCase()===query.toLowerCase());if(found){setSelected(found);setPage(isAdmin?'Live tracking':'Track package')}else notify('No matching shipment found. Try SD-20481 or one of your listed tracking IDs.')}}><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Enter tracking number…"/><button className="primary-btn">Track package <ArrowRight size={16}/></button></form></section></>}
 {(page==='Shipments'||page==='My shipments')&&<section className="panel table-page"><div className="panel-head"><div><h3>Shipment directory</h3><p>{visible.length} shipment records · Updated just now</p></div><div className="table-tools"><div className="search-box"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search shipments"/></div><select value={filter} onChange={e=>setFilter(e.target.value)}><option>All status</option>{['Processing','In Transit','Out for Delivery','Delivered','Delayed'].map(x=><option key={x}>{x}</option>)}</select>{!isAdmin&&<button className="primary-btn" onClick={()=>setShowBooking(true)}><Plus size={16}/> New shipment</button>}</div></div><ShipmentTable rows={visible} onSelect={s=>{setSelected(s);setPage(isAdmin?'Live tracking':'Track package')}}/></section>}
 {(page==='Track package'||page==='Live tracking')&&<TrackingPage selected={selected} shipments={shipments} onChoose={setSelected} isAdmin={isAdmin} onUpdate={updateStatus} query={query} setQuery={setQuery}/>}
 {page==='Notifications'&&<section className="panel notifications-page"><div className="panel-head"><div><h3>All notifications</h3><p>Shipment alerts and service updates</p></div><button className="text-btn" onClick={()=>{setNotes([]);notify('Notifications marked as read.')}}>Mark all as read <Check size={15}/></button></div>{notes.length?notes.map((n,i)=><div className="notification-row" key={i}><div className={`activity-icon ${n.kind||'blue'}`}><Bell size={17}/></div><div className="activity-copy"><b>{n.title}</b><p>{n.body}</p><small>{n.time}</small></div><span className="unread-dot"/></div>):<Empty icon={Bell} title="You’re all caught up" body="New shipment alerts will appear here."/ >}</section>}
 {page==='Customers'&&<section className="panel table-page"><div className="panel-head"><div><h3>Customer directory</h3><p>Customer records associated with shipments</p></div></div><div className="customer-list">{['Priya Sharma','Arjun Reddy','Meera Rao','Kiran Kumar'].map((n,i)=><div className="customer-row" key={n}><div className="avatar">{n.split(' ').map(x=>x[0]).join('')}</div><div><b>{n}</b><small>{['priya.sharma@example.com','arjun.reddy@example.com','meera.rao@example.com','kiran.kumar@example.com'][i]}</small></div><span>{i===0?'4 shipments':i===1?'2 shipments':'1 shipment'}</span><span className="customer-active">Active</span></div>)}</div></section>}
 {(page==='Settings'||page==='Profile'||page==='Help & support')&&<section className="panel settings-page"><div className="settings-symbol"><Settings size={25}/></div><h3>{page}</h3><p>This section is ready for integration with your authentication and customer profile APIs.</p><div className="settings-row"><div><b>Account</b><small>{user.email}</small></div><span className="status delivered"><i/> Active</span></div><div className="settings-row"><div><b>Authentication</b><small>JWT bearer token {DEMO?'(demo mode)':'enabled'}</small></div><ShieldCheck size={19} color="#16a36a"/></div><button className="secondary-btn" onClick={()=>notify('Your account settings are up to date.')}>Save preferences</button></section>}
 <footer className="page-footer"><span>© 2026 SwiftDispatch Logistics</span><span><i/> All services operational <span className="footer-sep">·</span> Platform v1.0.0</span></footer></div></main>{showBooking&&<BookingModal onClose={()=>setShowBooking(false)} onSubmit={book}/ >}{toast&&<div className="toast"><Check size={17}/>{toast}<button onClick={()=>setToast('')}><X size={15}/></button></div>}</div>
}
function Metric({icon:Icon,label,value,delta,note,color}){return <div className="metric-card"><div className="metric-top"><span className={`metric-icon ${color}`}><Icon size={19}/></span><span className="metric-delta"><ArrowDownLeft size={13}/>{delta}</span></div><div className="metric-label">{label}</div><div className="metric-value">{value}</div><div className="metric-note">{note}</div><div className={`metric-spark ${color}`}><svg viewBox="0 0 120 26" preserveAspectRatio="none"><path d={color==='orange'?'M0 21 C10 19 15 22 24 14 S40 17 50 10 S65 14 76 8 S100 11 120 2':color==='green'?'M0 20 C15 20 18 10 28 14 S45 6 55 11 S78 4 88 8 S105 2 120 3': 'M0 22 C12 19 16 23 28 12 S40 18 53 9 S68 13 82 6 S105 10 120 2'}/></svg></div></div>}
function ShipmentTable({rows,onSelect,compact=false}){return <div className="table-scroll"><table><thead><tr><th>TRACKING ID</th><th>RECIPIENT</th><th>ROUTE</th><th>STATUS</th><th>{compact?'ETA':'BOOKED ON'}</th><th></th></tr></thead><tbody>{rows.map(s=><tr key={s.trackingNumber||s.id} onClick={()=>onSelect(s)}><td><b className="tracking-id">{s.trackingNumber||s.id}</b><small className="cell-sub">{s.packageDescription||'Standard parcel'}</small></td><td><div className="recipient-cell"><div className="tiny-avatar">{(s.receiverName||'C').split(' ').map(x=>x[0]).join('').slice(0,2)}</div><span>{s.receiverName||'Recipient'}</span></div></td><td><div className="route-cell"><span>{s.origin||'Pickup'}</span><ArrowRight size={13}/><span>{s.destination||'Destination'}</span></div></td><td><Status value={s.status}/></td><td><span className="date-cell">{compact?(s.eta||'—'):(s.date||'—')}</span></td><td><button className="row-arrow" title="View tracking"><ArrowRight size={16}/></button></td></tr>)}</tbody></table>{!rows.length&&<Empty icon={Package} title="No shipments found" body="Try changing your search or status filter."/>}</div>}
function TrackingPage({selected,shipments,onChoose,isAdmin,onUpdate,query,setQuery}){const [status,setStatus]=useState(selected?.status||'In Transit'),[location,setLocation]=useState(selected?.currentLocation||''),[note,setNote]=useState('Checkpoint reached');useEffect(()=>{setStatus(selected?.status||'In Transit');setLocation(selected?.currentLocation||'')},[selected]);return <div className="tracking-layout"><section className="panel tracking-main"><div className="tracking-search"><div className="search-box"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search tracking ID"/></div><select value={selected?.trackingNumber||selected?.id||''} onChange={e=>{const s=shipments.find(x=>(x.trackingNumber||x.id)===e.target.value);if(s)onChoose(s)}}>{shipments.map(s=><option key={s.trackingNumber||s.id} value={s.trackingNumber||s.id}>{s.trackingNumber||s.id}</option>)}</select></div>{selected?<><div className="tracking-hero"><div><span className="eyebrow">TRACKING NUMBER</span><h2>{selected.trackingNumber||selected.id}</h2><Status value={selected.status}/></div><div className="eta-box"><span>ESTIMATED DELIVERY</span><b>{selected.eta||'To be confirmed'}</b><small><Clock3 size={13}/> Live estimate</small></div></div><div className="route-visual"><div className="route-end"><span className="route-pin origin"><Package size={18}/></span><small>FROM</small><b>{selected.origin||'Pickup point'}</b><small className="route-address">{selected.pickupAddress||'No pickup address provided'}</small></div><div className="route-progress"><div className="route-progress-line"><span style={{width:`${selected.progress||40}%`}}/></div><Truck size={20} className="route-truck" style={{left:`${Math.max(4,Math.min(94,selected.progress||40))}%`}}/><small>{selected.progress||40}% journey completed</small></div><div className="route-end right"><span className="route-pin destination"><MapPin size={18}/></span><small>TO</small><b>{selected.destination||'Delivery point'}</b><small className="route-address">{selected.deliveryAddress||'No delivery address provided'}</small></div></div><div className="location-card"><div className="location-icon"><MapPin size={20}/></div><div><small>CURRENT CHECKPOINT</small><b>{selected.currentLocation||'Location pending'}</b><span>Last update: just now · GPS telemetry</span></div><span className="gps-pulse"><i/> LIVE</span></div><div className="timeline-head"><div><h3>Shipment journey</h3><p>Every checkpoint, from pickup to delivery</p></div><span className="timeline-count">{(selected.timeline||[]).filter(t=>t[3]==='done').length} of {(selected.timeline||[]).length} complete</span></div><div className="timeline">{(selected.timeline||[]).map((t,i)=><div className={`timeline-step ${t[3]}`} key={i}><div className="timeline-marker">{t[3]==='done'?<Check size={14}/>:t[3]==='active'?<span/>:<span className="empty-dot"/>}</div><div className="timeline-content"><b>{t[0]}</b><span><MapPin size={12}/>{t[1]}</span></div><time>{t[2]}</time></div>)}</div></>:<Empty icon={Search} title="Select a shipment" body="Choose a shipment to see its tracking journey."/>}</section><aside className="tracking-side"><section className="panel details-panel"><div className="panel-head"><div><h3>Shipment details</h3><p>Package information</p></div><Box size={18} color="#7b8799"/></div><div className="detail-row"><span>Recipient</span><b>{selected?.receiverName||'—'}</b></div><div className="detail-row"><span>Booked on</span><b>{selected?.date||'—'}</b></div><div className="detail-row"><span>Pickup address</span><b>{selected?.pickupAddress||'No pickup address provided'}</b></div><div className="detail-row tracking-address-row"><span>Delivery address</span><b>{selected?.deliveryAddress||'No delivery address provided'}</b></div><div className="detail-row"><span>Service level</span><b>{selected?.serviceLevel||'Swift Standard'}</b></div><div className="detail-row"><span>Tracking ID</span><b className="tracking-id">{selected?.trackingNumber||selected?.id||'—'}</b></div><div className="detail-row"><span>Alerts</span><b className="alert-enabled"><Check size={13}/> Enabled</b></div></section>{isAdmin&&selected&&<section className="panel update-panel"><div className="panel-head"><div><h3>Update checkpoint</h3><p>Publish a live tracking event</p></div><Activity size={18} color="#7b8799"/></div><label>Shipment status</label><select value={status} onChange={e=>setStatus(e.target.value)}>{['Processing','In Transit','Out for Delivery','Delivered','Delayed'].map(s=><option key={s}>{s}</option>)}</select><label>Current location</label><input value={location} onChange={e=>setLocation(e.target.value)} placeholder="e.g. Suryapet, Telangana"/><label>Checkpoint note</label><input value={note} onChange={e=>setNote(e.target.value)} placeholder="Update note"/><button className="primary-btn full" onClick={()=>onUpdate(selected.trackingNumber||selected.id,status,location,note)}><Send size={15}/> Publish update</button><small className="form-help">In production, this action calls the Tracking Service through the API Gateway.</small></section>}<section className="help-card"><div className="support-icon"><CircleHelp size={18}/></div><b>Need help with this delivery?</b><p>Our support team can help with a delayed or missing shipment.</p><button onClick={()=>alert('Connect this button to your support endpoint.')}>Contact support <ArrowRight size={14}/></button></section></aside></div>}
function BookingModal({onClose,onSubmit}){const [form,setForm]=useState({senderName:'Alex Morgan',senderPhone:'',receiverName:'',receiverPhone:'',origin:'Vijayawada, Andhra Pradesh',destination:'Hyderabad, Telangana',pickupAddress:'',deliveryAddress:'',packageDescription:'Documents',serviceLevel:'Standard'});const [err,setErr]=useState('');function change(e){setForm({...form,[e.target.name]:e.target.value})}function submit(e){e.preventDefault();if(!form.receiverName||!form.receiverPhone||!form.origin||!form.destination){setErr('Please fill in all required fields.');return}onSubmit(form)}return <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)onClose()}}><div className="booking-modal"><div className="modal-head"><div><span className="eyebrow">NEW SHIPMENT</span><h2>Book a delivery</h2><p>Tell us where your package needs to go.</p></div><button className="icon-btn" onClick={onClose}><X/></button></div><form onSubmit={submit}><div className="form-section-title"><span>01</span> RECIPIENT INFORMATION</div><div className="form-grid"><div><label>Recipient name *</label><input name="receiverName" required value={form.receiverName} onChange={change} placeholder="Full name"/></div><div><label>Recipient phone *</label><input name="receiverPhone" required value={form.receiverPhone} onChange={change} placeholder="+91 98765 43210"/></div></div><div className="form-section-title"><span>02</span> DELIVERY ROUTE</div><div className="form-grid"><div><label>Pickup city *</label><input name="origin" required value={form.origin} onChange={change}/></div><div><label>Destination city *</label><input name="destination" required value={form.destination} onChange={change}/></div><div className="wide"><label>Pickup address</label><textarea name="pickupAddress" value={form.pickupAddress} onChange={change} placeholder="Street, area, city, PIN code"/></div><div className="wide"><label>Delivery address</label><textarea name="deliveryAddress" value={form.deliveryAddress} onChange={change} placeholder="Street, area, city, PIN code"/></div></div><div className="form-section-title"><span>03</span> PACKAGE DETAILS</div><div className="form-grid"><div><label>Package description</label><input name="packageDescription" value={form.packageDescription} onChange={change} placeholder="Documents, electronics…"/></div><div><label>Service level</label><select name="serviceLevel" value={form.serviceLevel} onChange={change}><option>Standard</option><option>Express</option><option>Same Day</option></select></div></div>{err&&<div className="error-msg">{err}</div>}<div className="modal-footer"><span><ShieldCheck size={15}/> Secure shipment booking</span><button type="button" className="secondary-btn" onClick={onClose}>Cancel</button><button className="primary-btn"><Package size={16}/> Confirm booking</button></div></form></div></div>}
function Empty({icon:Icon,title,body}){return <div className="empty-state"><span><Icon size={24}/></span><b>{title}</b><p>{body}</p></div>}
export default App;