import React, { useEffect, useMemo, useRef, useState } from 'react';
import Welcome from './Welcome.jsx';

const TYPES = [
  { id: 'all', label: 'الكل', icon: '✦' },
  { id: 'sale', label: 'بيع وشراء', icon: '🚘' },
  { id: 'service', label: 'ميكانيك وصيانة', icon: '🔧' },
  { id: 'parts', label: 'قطع غيار', icon: '⚙' }
];
const SEED = [
  {id:'demo-sale',kind:'sale',title:'مثال إعلان سيارة للبيع',name:'إعلان تجريبي',city:'العلمة',price:'السعر يحدده المعلن',description:'هذا مثال توضيحي فقط. سيتم عرض السيارات الحقيقية بعد تسجيل إعلانات التجار.',phone:'',demo:true},
  {id:'demo-service',kind:'service',title:'مثال ورشة ميكانيك وصيانة',name:'خدمة تجريبية',city:'سطيف',price:'اتصل لمعرفة السعر',description:'مثال توضيحي لقسم الميكانيك والصيانة. ليس إعلاناً تجارياً حقيقياً.',phone:'',demo:true},
  {id:'demo-parts',kind:'parts',title:'مثال متجر قطع غيار',name:'قطع غيار تجريبية',city:'العلمة',price:'حسب القطعة',description:'مثال توضيحي لقسم قطع الغيار. أضف إعلانك لعرض القطع المتوفرة.',phone:'',demo:true}
];
const STORAGE = 'nearby-auto-listings-v1';
const distanceMeters=(a,b)=>{const rad=n=>n*Math.PI/180;const dLat=rad(b.lat-a.lat),dLng=rad(b.lng-a.lng);const x=Math.sin(dLat/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(dLng/2)**2;return 6371000*2*Math.atan2(Math.sqrt(x),Math.sqrt(1-x));};
function App(){
 if (new URLSearchParams(window.location.search).get('welcome') === '1') return <Welcome />;
 const [city,setCity]=useState('الكل');
 const [kind,setKind]=useState('all');
 const [query,setQuery]=useState('');
 const [mode,setMode]=useState('browse');
 const [listings,setListings]=useState(SEED);
 const [selected,setSelected]=useState(null);
 const [notice,setNotice]=useState('');
 const [form,setForm]=useState({kind:'sale',title:'',name:'',city:'العلمة',price:'',year:'',phone:'',description:'',lat:'',lng:'',radius:300,offer:''});
 const [favorites,setFavorites]=useState([]);
 const [geoEnabled,setGeoEnabled]=useState(false);
 const [geoStatus,setGeoStatus]=useState('فعّل موقعك لاكتشاف العروض القريبة.');
 const notified=useRef(new Set());
 useEffect(()=>{try{const saved=JSON.parse(localStorage.getItem(STORAGE)||'[]');if(Array.isArray(saved)&&saved.length)setListings([...saved,...SEED]);}catch{}},[]);
 useEffect(()=>{try{localStorage.setItem(STORAGE,JSON.stringify(listings.filter(x=>!x.demo)));}catch{}},[listings]);
 const visible=useMemo(()=>listings.filter(x=>(kind==='all'||x.kind===kind)&&(city==='الكل'||x.city===city)&&[x.title,x.name,x.city,x.description].join(' ').toLowerCase().includes(query.toLowerCase())),[listings,kind,city,query]);
 const update=(key,value)=>setForm(old=>({...old,[key]:value}));
 const captureShopLocation=()=>{if(!navigator.geolocation){setNotice('المتصفح لا يدعم تحديد الموقع.');return;}setNotice('نحدد موقع المحل...');navigator.geolocation.getCurrentPosition(pos=>{setForm(old=>({...old,lat:String(pos.coords.latitude),lng:String(pos.coords.longitude)}));setNotice('تم تحديد موقع المحل. احفظ الإعلان لتفعيل الاستهداف الجغرافي.');},()=>setNotice('تعذر تحديد الموقع. اسمح للمتصفح باستعمال GPS وحاول مجدداً.'),{enableHighAccuracy:true,timeout:15000,maximumAge:0});};
 const enableGeo=async()=>{if(!navigator.geolocation){setGeoStatus('المتصفح لا يدعم GPS.');return;}if(!('Notification' in window)){setGeoStatus('هذا المتصفح لا يدعم الإشعارات.');return;}const permission=Notification.permission==='granted'?'granted':await Notification.requestPermission();if(permission!=='granted'){setGeoStatus('يلزم السماح بالإشعارات حتى تصلك العروض.');return;}setGeoEnabled(true);setGeoStatus('تم التفعيل. خليك فاتح Nearby باش نكتشف العروض القريبة.');};
 useEffect(()=>{if(!geoEnabled)return;const watch=navigator.geolocation.watchPosition(pos=>{const here={lat:pos.coords.latitude,lng:pos.coords.longitude};const nearby=listings.filter(x=>!x.demo&&x.lat&&x.lng&&distanceMeters(here,{lat:Number(x.lat),lng:Number(x.lng)})<=Number(x.radius||300)&&!notified.current.has(x.id));if(nearby.length){nearby.forEach(item=>{notified.current.add(item.id);const body=item.offer||('عرض قريب منك: '+item.title);try{new Notification('Nearby · '+item.name,{body,tag:'nearby-'+item.id});}catch{setNotice(body);}});setGeoStatus('لقينا '+nearby.length+' عرض قريب منك.');}},()=>setGeoStatus('تعذر الوصول إلى موقعك. راجع صلاحيات GPS.'),{enableHighAccuracy:true,maximumAge:10000,timeout:20000});return()=>navigator.geolocation.clearWatch(watch);},[geoEnabled,listings]);
 const submit=e=>{e.preventDefault();if(!form.title.trim()||!form.name.trim()){setNotice('اكتب عنوان الإعلان واسم صاحب الإعلان.');return;}const item={...form,id:'listing-'+Date.now(),price:form.price?form.price+' دج':'السعر عند الاتصال',description:form.description||'لم يضف المعلن وصفاً.',demo:false};setListings(old=>[item,...old]);setKind(item.kind);setCity('الكل');setMode('browse');setForm({kind:'sale',title:'',name:'',city:'العلمة',price:'',year:'',phone:'',description:'',lat:'',lng:'',radius:300,offer:''});setNotice('تم حفظ الإعلان في هذا المتصفح للمعاينة. نشره للناس يحتاج ربط قاعدة بيانات وحسابات التجار.');window.scrollTo({top:0,behavior:'smooth'});};
 const toggleFav=id=>setFavorites(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);
 const closeNotice=()=>setNotice('');
 return <div className="app" dir="rtl">
  <header className="header"><button className="logo" onClick={()=>{setMode('browse');window.scrollTo({top:0,behavior:'smooth'});}}><span className="logo-mark">N</span><span>Nearby<small>AUTO · العلمة و سطيف</small></span></button><div className="header-actions"><label className="city-select">⌖ <select value={city} onChange={e=>setCity(e.target.value)}><option value="الكل">كل المناطق</option><option>العلمة</option><option>سطيف</option></select></label><button className="merchant-entry" onClick={()=>{setMode(mode==='form'?'browse':'form');setNotice('');window.scrollTo({top:0,behavior:'smooth'});}}>{mode==='form'?'رجوع للعروض':'+ أضف إعلانك'}</button></div></header>
  {notice&&<div className="notice" role="status"><span>{notice}</span><button onClick={closeNotice}>×</button></div>}
  {mode==='form'?<main className="form-page"><div className="eyebrow">مساحة المعلن</div><h1>أضف إعلانك في <em>Nearby Auto</em></h1><p className="intro">عرّف الناس بخدمتك أو السيارة أو قطع الغيار المتوفرة عندك.</p>
   <form className="listing-form" onSubmit={submit}>
    <label>نوع الإعلان<select value={form.kind} onChange={e=>update('kind',e.target.value)}><option value="sale">بيع وشراء السيارات</option><option value="service">ميكانيك وصيانة</option><option value="parts">قطع غيار</option></select></label>
    <label>عنوان الإعلان<input required value={form.title} onChange={e=>update('title',e.target.value)} placeholder={form.kind==='sale'?'مثال: سيارة للبيع - الماركة والطراز':form.kind==='service'?'مثال: ميكانيك عام وتشخيص':'مثال: قطع غيار Renault Clio'}/></label>
    <label>اسم المعرض / الورشة / المحل<input required value={form.name} onChange={e=>update('name',e.target.value)} placeholder="اسم النشاط التجاري"/></label>
    <div className="form-two"><label>المدينة<select value={form.city} onChange={e=>update('city',e.target.value)}><option>العلمة</option><option>سطيف</option></select></label><label>السعر بالدينار (اختياري)<input inputMode="numeric" value={form.price} onChange={e=>update('price',e.target.value)} placeholder="مثال: 2500000"/></label></div>
    {form.kind==='sale'&&<label>سنة الصنع (اختياري)<input inputMode="numeric" value={form.year} onChange={e=>update('year',e.target.value)} placeholder="مثال: 2021"/></label>}
    <label>رقم الهاتف للتواصل<input inputMode="tel" value={form.phone} onChange={e=>update('phone',e.target.value)} placeholder="05 / 06 / 07 ..."/></label>
    <label>تفاصيل إضافية<textarea rows="4" value={form.description} onChange={e=>update('description',e.target.value)} placeholder="الحالة، النوع، التوفر، أوقات العمل..."/></label>
    <div className="geo-merchant"><b>الاستهداف الجغرافي GPS</b><p>حدد موقع المحل من هاتفك حتى تظهر عروضك للزبائن القريبين.</p><button type="button" onClick={captureShopLocation}>⌖ تحديد موقعي الحالي</button>{form.lat&&<small>تم تحديد إحداثيات المحل ✓</small>}<label>نطاق الاستهداف<select value={form.radius} onChange={e=>update('radius',Number(e.target.value))}><option value="100">100 متر</option><option value="300">300 متر</option><option value="500">500 متر</option><option value="1000">1 كلم</option></select></label><label>رسالة العرض القريب<input value={form.offer} onChange={e=>update('offer',e.target.value)} placeholder="مثال: تخفيض 15% اليوم عند زيارتنا"/></label></div>
    <button className="primary submit" type="submit">حفظ الإعلان للمعاينة <span>←</span></button>
    <p className="form-note">حالياً الإعلان يُحفظ على هذا الجهاز فقط. الاستهداف الجغرافي التجريبي يعمل على نفس الجهاز؛ النشر للزبائن يتطلب قاعدة بيانات مشتركة.</p>
   </form>
  </main>:<main>
   <section className="hero"><div className="hero-text"><div className="eyebrow"><i/> سوق السيارات والخدمات القريب منك</div><h1>كل ما يخص سيارتك،<br/><em>قريب ليك.</em></h1><p>بيع وشراء السيارات، ميكانيك وصيانة، وقطع غيار في العلمة وسطيف.</p><div className="hero-search"><span>⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="قلب على سيارة، ورشة أو قطعة غيار..."/><button onClick={()=>document.getElementById('listings')?.scrollIntoView({behavior:'smooth'})}>ابحث</button></div><div className="hero-foot"><span>●</span> Nearby Auto · انطلق محلياً</div></div><div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="car-hero-caption"><span>NEARBY AUTO</span><b>اعثر على سيارتك القادمة</b></div><div className="art-label label-top">BUY <b>·</b> SELL</div><div className="art-label label-bottom">SERVICE · PARTS</div><div className="art-dot dot-one"/><div className="art-dot dot-two"/></div></section>
   <section className="geo-promo"><div><div className="eyebrow dark">NEARBY GEO MARKETING</div><h2>العروض <em>القريبة منك</em></h2><p>فعّل GPS والإشعارات باش تكتشف عروض المحلات المشاركة حولك.</p><button onClick={enableGeo}>{geoEnabled?'GPS مفعّل ✓':'فعّل اكتشاف العروض القريبة'}</button><small>{geoStatus}</small></div><div className="geo-radius"><span>GPS</span><b>300m</b><i>⌖</i></div></section>
   <section className="car-showcase">
    <div className="showcase-heading"><div><div className="eyebrow dark">اختار سيارتك</div><h2>عالم السيارات <em>في Nearby</em></h2><p>اكتشف أشهر الخيارات الصينية والكورية والأوروبية.</p></div></div>
    <div className="origin-grid">
     <article className="origin-card origin-cn"><div><span>01 · CHINA</span><h3>السيارات الصينية</h3><p>BYD · Geely · Chery · MG</p></div></article>
     <article className="origin-card origin-kr"><div><span>02 · KOREA</span><h3>السيارات الكورية</h3><p>Hyundai · Kia · Genesis</p></div></article>
     <article className="origin-card origin-eu"><div><span>03 · EUROPE</span><h3>السيارات الأوروبية</h3><p>Volkswagen · Peugeot · BMW</p></div></article>
    </div>
   </section>
   <section className="service-strip"><div><span>01</span><b>بيع وشراء</b><small>سيارات جديدة ومستعملة</small></div><div><span>02</span><b>ميكانيك وصيانة</b><small>ورشات وخدمات السيارات</small></div><div><span>03</span><b>قطع غيار</b><small>محلات وقطع متوفرة</small></div></section>
   <section className="listing-section" id="listings"><div className="section-top"><div><div className="eyebrow dark">اكتشف السوق المحلي</div><h2>تصفح <em>الإعلانات</em></h2><p>اختار القسم والمنطقة باش تلقى واش تحتاج.</p></div><button className="outline-add" onClick={()=>setMode('form')}>＋ أضف إعلان</button></div>
    <div className="filters">{TYPES.map(t=><button key={t.id} className={kind===t.id?'chosen':''} onClick={()=>setKind(t.id)}><span>{t.icon}</span>{t.label}</button>)}</div>
    <div className="result-bar"><b>{visible.length} إعلانات</b><span>{city==='الكل'?'العلمة و سطيف':city} · {visible.some(x=>x.demo)?'توجد أمثلة توضيحية':''}</span></div>
    {visible.length?<div className="cards">{visible.map(item=><article className="listing-card" key={item.id}><div className={'listing-art '+item.kind}><span>{item.kind==='sale'?'':item.kind==='service'?'🔧':'⚙'}</span><small>{TYPES.find(t=>t.id===item.kind)?.label}</small>{item.demo&&<b className="demo-tag">مثال</b>}</div><div className="listing-content"><div className="listing-meta"><span>{item.city}</span><button className={favorites.includes(item.id)?'fav active':'fav'} onClick={()=>toggleFav(item.id)} aria-label="حفظ الإعلان">♡</button></div><h3>{item.title}</h3><p className="seller">{item.name}</p><div className="listing-price">{item.price||'السعر عند الاتصال'}</div><button className="details" onClick={()=>setSelected(item)}>التفاصيل <b>←</b></button></div></article>)}</div>:<div className="empty"><span>⌕</span><b>ماكانش إعلانات بهذا البحث</b><p>بدّل القسم أو المدينة، أو أضف أول إعلان.</p><button onClick={()=>setMode('form')}>أضف إعلانك</button></div>}
   </section>
   <section className="join"><div><div className="eyebrow">لأصحاب المعارض والورشات ومحلات القطع</div><h2>خلي الزبائن <em>يلقاوك.</em></h2><p>انشر نشاطك وخدماتك في سوق السيارات المحلي.</p><button onClick={()=>setMode('form')}>انشر إعلانك الآن ←</button></div><div className="join-symbol">N<span> AUTO</span></div></section>
   <section className="how"><div className="eyebrow dark">بسيطة وسهلة</div><h2>كيفاش تخدم <em>Nearby Auto؟</em></h2><div className="how-grid"><article><b>01</b><span>⌖</span><h3>اختار المنطقة</h3><p>العلمة أو سطيف.</p></article><article><b>02</b><span>⌕</span><h3>قلب في الأقسام</h3><p>سيارات، صيانة أو قطع غيار.</p></article><article><b>03</b><span>↗</span><h3>شوف التفاصيل</h3><p>تواصل مع المعلن وتأكد من المعلومات.</p></article></div></section>
  </main>}
  {selected&&<div className="overlay" onClick={()=>setSelected(null)}><section className="detail-modal" role="dialog" aria-modal="true" onClick={e=>e.stopPropagation()}><button className="x" onClick={()=>setSelected(null)}>×</button><div className={'modal-art '+selected.kind}>{selected.kind==='sale'?'🚘':selected.kind==='service'?'🔧':'⚙'}</div><div className="eyebrow dark">{TYPES.find(t=>t.id===selected.kind)?.label}</div><h2>{selected.title}</h2><b>{selected.name}</b><p>{selected.description}</p><div className="modal-city">⌖ {selected.city} · {selected.price}</div>{selected.demo?<div className="demo-warning">هذا مثال توضيحي وليس إعلاناً حقيقياً.</div>:selected.phone?<a className="call" href={'tel:'+selected.phone}>اتصل بالمعلن</a>:<div className="demo-warning">لم يضف المعلن رقم هاتف.</div>}<button className="close-detail" onClick={()=>setSelected(null)}>إغلاق</button></section></div>}
  <footer><div className="logo footer-logo"><span className="logo-mark">N</span><span>Nearby<small>AUTO · العلمة و سطيف</small></span></div><span>© 2026 Nearby Auto · سوق السيارات المحلي</span></footer>
  <nav className="bottom-nav"><button onClick={()=>{setMode('browse');window.scrollTo({top:0,behavior:'smooth'});}}>⌂<small>الرئيسية</small></button><button onClick={()=>document.getElementById('listings')?.scrollIntoView({behavior:'smooth'})}>⌕<small>الإعلانات</small></button><button onClick={()=>setMode('form')}>＋<small>أضف إعلان</small></button></nav>
 </div>;
}
export default App;
