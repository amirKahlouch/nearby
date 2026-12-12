import React, { useMemo, useState } from 'react';

const categories = [
  { id:'all', label:'الكل', icon:'✦' }, { id:'food', label:'مطاعم', icon:'☕' },
  { id:'fashion', label:'ملابس', icon:'✧' }, { id:'beauty', label:'جمال', icon:'✿' },
  { id:'tech', label:'إلكترونيات', icon:'⌁' }, { id:'home', label:'المنزل', icon:'⌂' }
];
const offers = [
 {id:1,name:'قهوة ومخبزة النخبة',category:'food',type:'مقهى ومخبزة',area:'وسط العلمة',distance:'350 م',discount:'20%',title:'تخفيض على القهوة والحلويات',tone:'peach',symbol:'☕',ends:'ينتهي اليوم'},
 {id:2,name:'Urban Style',category:'fashion',type:'ملابس رجالية',area:'شارع دبي',distance:'700 م',discount:'30%',title:'تخفيضات على التشكيلة الجديدة',tone:'lilac',symbol:'U',ends:'باقي 3 أيام'},
 {id:3,name:'Beauty House',category:'beauty',type:'مواد التجميل',area:'وسط سطيف',distance:'1.2 كم',discount:'15%',title:'عرض خاص على منتجات العناية',tone:'rose',symbol:'✿',ends:'باقي يومين'},
 {id:4,name:'Tech Zone',category:'tech',type:'هواتف وإكسسوارات',area:'العلمة',distance:'2 كم',discount:'10%',title:'أسعار خاصة على الإكسسوارات',tone:'mint',symbol:'⌁',ends:'باقي 5 أيام'}
];
function App(){
 const [city,setCity]=useState('العلمة'); const [category,setCategory]=useState('all');
 const [query,setQuery]=useState(''); const [tab,setTab]=useState('home'); const [notice,setNotice]=useState(''); const [mode,setMode]=useState('customer');
 const filtered=useMemo(()=>offers.filter(o=>(category==='all'||o.category===category)&&(o.name+o.title+o.type+o.area).toLowerCase().includes(query.toLowerCase())),[category,query]);
 const go=(v)=>{setTab(v);setNotice(''); if(v==='discover')document.getElementById('discover')?.scrollIntoView({behavior:'smooth'});else if(v==='guide')document.getElementById('guide')?.scrollIntoView({behavior:'smooth'});else window.scrollTo({top:0,behavior:'smooth'});};
 return <div className="app-shell" dir="rtl">
  <header className="topbar"><a className="brand" href="#"><span className="brand-icon">n</span><span>nearby<small>القريب منك يستاهل تكتشفه</small></span></a><div className="top-actions"><button className="mode-switch" onClick={()=>setMode(mode === "customer" ? "merchant" : "customer")}>{mode === "customer" ? "أنا تاجر" : "أنا زبون"}</button><span className="city-pill">⌖ <select value={city} onChange={e=>setCity(e.target.value)}><option>العلمة</option><option>سطيف</option></select></span><button className="profile-btn" onClick={()=>setNotice('إنشاء الحسابات سيكون متاحاً في المرحلة القادمة.')}>دخول</button></div></header>
  <main>
   <section className="hero"><div className="hero-copy"><div className="eyebrow"><i/> اكتشف مدينتك بطريقة جديدة</div><h1>كل ما هو قريب منك،<br/><span>في متناول يدك.</span></h1><p>محلات، صفحات تجارية وعروض حقيقية من محيطك. اكتشف الجديد في العلمة وسطيف ووفّر وقتك.</p>
    <div className="search-panel"><span className="search-icon">⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="قلب على متجر، منتج أو عرض..." /><button onClick={()=>go('discover')}>اكتشف <b>←</b></button></div>
    <div className="hero-foot"><span>●</span> نبدأو من العلمة وسطيف، والتوسع قريباً</div>
   </div><div className="hero-visual"><div className="map-grid"/><div className="map-circle circle-a"/><div className="map-circle circle-b"/><div className="map-pin">⌖</div><div className="float-tag tag-a"><b>12</b><span>متجر قريب</span></div><div className="float-tag tag-b"><b>08</b><span>عرض جديد</span></div><div className="you-tag">أنت هنا <i/></div><div className="visual-caption"><strong>Nearby</strong><span>قريب ليك. أقرب ليك.</span></div></div></section>
   <section className="quick-stats"><div><b>01</b><span>اكتشف محلات حومتك</span></div><div><b>02</b><span>استفد من عروض قريبة</span></div><div><b>03</b><span>تواصل مباشرة مع التاجر</span></div></section>
   <section className="section discover" id="discover"><div className="section-heading"><div><span className="eyebrow dark-eye">مختار ليك</span><h2>اكتشف <em>القريب منك</em></h2><p>عروض ومتاجر في {city} والمناطق القريبة.</p></div><button className="text-link" onClick={()=>{setCategory('all');setQuery('');}}>عرض الكل ←</button></div>
    <div className="category-row">{categories.map(c=><button key={c.id} className={category===c.id?'selected':''} onClick={()=>setCategory(c.id)}><span>{c.icon}</span>{c.label}</button>)}</div>
    {notice&&<div className="notice">{notice}</div>}
    <div className="results-line"><b>{filtered.length} عروض قريبة</b><span>بيانات تجريبية للعرض</span></div>
    <div className="offer-grid">{filtered.map(o=><article className="offer-card" key={o.id}><div className={'offer-visual '+o.tone}><span className="visual-symbol">{o.symbol}</span><span className="discount">{o.discount} تخفيض</span><span className="visual-brand">NEARBY FINDS</span></div><div className="offer-body"><div className="card-meta"><span>{o.type}</span><span className="distance">⌖ {o.distance}</span></div><h3>{o.name}</h3><p>{o.title}</p><div className="card-bottom"><span>⌖ {o.area}</span><span>{o.ends}</span></div><button className="details-btn" onClick={()=>setNotice('تفاصيل العرض ستتوفر عند تفعيل حسابات التجار.')}>شوف العرض <b>←</b></button></div></article>)}</div>
    {!filtered.length&&<div className="empty">ما لقيناش نتائج. جرّب كلمة أخرى أو تصنيف مختلف.</div>}
   </section>
   <section className="merchant-banner section"><div><span className="eyebrow">لأصحاب المحلات والصفحات</span><h2>خلي زبائن حومتك<br/><em>يلقاوك بسهولة.</em></h2><p>عرّف الناس بمتجرك، انشر عروضك، ووصل للزبائن القريبين منك.</p><button onClick={()=>setNotice('تسجيل التجار سيكون متاحاً في المرحلة القادمة.')}>اكتشف مساحة التاجر <b>←</b></button></div><div className="shop-art"><div className="shop-icon">⌂</div><span>YOUR STORE</span><strong>متجرك هنا</strong><small>قريب من زبائنك</small><i>✦</i></div></section>
   <section className="section guide" id="guide"><div className="section-heading"><div><span className="eyebrow dark-eye">دليل Nearby</span><h2>كيفاش <em>تخدم المنصة؟</em></h2><p>ثلاث خطوات بسيطة باش تبدأ تكتشف وتستفاد.</p></div></div><div className="guide-grid"><article><span className="step-no">01</span><div className="step-icon">⌖</div><h3>اختار مدينتك</h3><p>حدد العلمة أو سطيف، واسمح للموقع بتحديد مكانك إذا حبيت تشوف الأقرب ليك.</p></article><article><span className="step-no">02</span><div className="step-icon">⌕</div><h3>اكتشف العروض</h3><p>قلب حسب النشاط، شوف تفاصيل المتجر والمسافة ومدة صلاحية العرض.</p></article><article><span className="step-no">03</span><div className="step-icon">↗</div><h3>تواصل واستفد</h3><p>تواصل مع التاجر أو زور المحل، واستعمل رمز QR إذا كان العرض يدعمه.</p></article></div>
    <div className="merchant-guide"><div className="merchant-guide-icon">✳</div><div><b>راك تاجر؟</b><p>سجّل متجرك، أضف موقعك وصورك، وانشر تخفيضات محددة المدة حتى يلقاوك الزبائن القريبين.</p></div><button onClick={()=>setNotice('دليل التاجر التفصيلي قيد التحضير.')}>دليل التاجر ←</button></div>
   </section>
  </main>
  <footer><a className="brand" href="#"><span className="brand-icon">n</span><span>nearby<small>القريب منك يستاهل تكتشفه</small></span></a><span>© 2026 Nearby · تجربة محلية جزائرية</span></footer>
  <nav className="mobile-nav"><button className={tab==='home'?'active':''} onClick={()=>go('home')}><b>⌂</b><span>الرئيسية</span></button><button className={tab==='discover'?'active':''} onClick={()=>go('discover')}><b>⌕</b><span>اكتشف</span></button><button className={tab==='guide'?'active':''} onClick={()=>go('guide')}><b>ⓘ</b><span>الدليل</span></button><button onClick={()=>setNotice('حسابك الشخصي سيكون متاحاً قريباً.')}><b>♙</b><span>حسابي</span></button></nav>
 </div>;
}
export default App;