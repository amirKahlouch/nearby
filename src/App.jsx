import React, { useMemo, useState } from 'react';

const categories = [
  { id: 'all', label: 'الكل', icon: '✦' },
  { id: 'food', label: 'مطاعم ومقاهي', icon: '☕' },
  { id: 'fashion', label: 'ملابس', icon: '◈' },
  { id: 'beauty', label: 'جمال وعناية', icon: '✿' },
  { id: 'tech', label: 'إلكترونيات', icon: '⌁' },
  { id: 'home', label: 'المنزل', icon: '⌂' },
];
const offers = [
  { id: 1, name: 'قهوة ومخبزة النخبة', category: 'food', type: 'مقهى ومخبزة', area: 'وسط العلمة', distance: '350 م', discount: '20%', title: 'تخفيض على القهوة والحلويات', color: 'sand', mark: '☕', ends: 'ينتهي اليوم' },
  { id: 2, name: 'Urban Style', category: 'fashion', type: 'ملابس رجالية', area: 'شارع دبي', distance: '700 م', discount: '30%', title: 'تخفيضات على التشكيلة الجديدة', color: 'blue', mark: 'U', ends: 'باقي 3 أيام' },
  { id: 3, name: 'Beauty House', category: 'beauty', type: 'مواد التجميل', area: 'وسط سطيف', distance: '1.2 كم', discount: '15%', title: 'عرض خاص على منتجات العناية', color: 'pink', mark: '✿', ends: 'باقي يومين' },
  { id: 4, name: 'Tech Zone', category: 'tech', type: 'هواتف وإكسسوارات', area: 'العلمة', distance: '2 كم', discount: '10%', title: 'أسعار خاصة على الإكسسوارات', color: 'dark', mark: '⌁', ends: 'باقي 5 أيام' },
];
function App() {
  const [city, setCity] = useState('العلمة');
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState('offers');
  const [notice, setNotice] = useState('');
  const filtered = useMemo(() => offers.filter(o => (category === 'all' || o.category === category) && (o.name + o.title + o.type + o.area).toLowerCase().includes(query.toLowerCase())), [category, query]);
  const chooseCity = e => { setCity(e.target.value); setNotice(''); };
  return <div className="app-shell">
    <header className="topbar"><a className="brand" href="#"><span className="brand-icon">n.</span><span>nearby<small>قريب ليك، أقرب ليك</small></span></a><nav><a href="#discover">اكتشف</a><a href="#how">كيفاش تخدم</a><a href="#merchant">للتجار</a></nav><button className="outline-btn" onClick={() => setNotice('قريباً: تسجيل الدخول وإنشاء الحسابات.')}>دخول التجار</button></header>
    <main>
      <section className="hero"><div className="hero-copy"><div className="eyebrow"><span></span> اكتشف محيطك التجاري</div><h1>العروض لي قريبة منك،<br/><em>في بلاصتها.</em></h1><p>Nearby تجمعلك المتاجر والصفحات والعروض القريبة منك. اكتشف الجديد في العلمة وسطيف بلا ما تقلب بعيد.</p>
        <div className="search-panel"><div className="search-input"><span>⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="قلب على متجر، منتج أو عرض..." /></div><div className="city-select"><span>⌖</span><select value={city} onChange={chooseCity}><option>العلمة</option><option>سطيف</option></select></div><button className="search-btn" onClick={()=>document.getElementById('discover').scrollIntoView({behavior:'smooth'})}>اكتشف القريب</button></div>
        <div className="hero-note"><span className="live-dot"></span> تجربة الإطلاق الأولى في العلمة وسطيف</div>
      </div><div className="hero-art"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="pin pin-main"><span>⌖</span></div><div className="map-label label-one">متاجر قريبة <b>12</b></div><div className="map-label label-two">عروض اليوم <b>08</b></div><div className="map-label label-three">أنت هنا <i></i></div><div className="mini-card"><div className="mini-icon">%</div><div><b>عروض على بعد خطوات</b><small>اكتشف واش راه قريب ليك</small></div></div></div>
      </section>
      <section className="trust-strip"><div><b>01</b><span>متاجر من محيطك</span></div><div><b>02</b><span>عروض محلية مباشرة</span></div><div><b>03</b><span>اكتشاف سهل وسريع</span></div><div><b>04</b><span>منصة واحدة للجميع</span></div></section>
      <section className="discover section" id="discover"><div className="section-head"><div><div className="eyebrow">اختار واش يهمك</div><h2>اكتشف <em>القريب منك</em></h2><p>عروض ومتاجر مختارة في {city} والمناطق القريبة.</p></div><div className="view-switch"><button className={mode==='offers'?'active':''} onClick={()=>setMode('offers')}>العروض</button><button className={mode==='stores'?'active':''} onClick={()=>{setMode('stores');setNotice('قائمة المتاجر المستقلة قيد التحضير.');}}>المتاجر</button></div></div>
        <div className="category-row">{categories.map(c=><button key={c.id} className={category===c.id?'selected':''} onClick={()=>{setCategory(c.id);setMode('offers');setNotice('')}}><span>{c.icon}</span>{c.label}</button>)}</div>
        {notice && <div className="notice">{notice}</div>}
        <div className="results-line"><b>{filtered.length} عروض</b><span>مرتبة حسب القرب — بيانات تجريبية للعرض</span></div>
        <div className="offer-grid">{filtered.map(o=><article className="offer-card" key={o.id}><div className={'offer-visual '+o.color}><span className="visual-mark">{o.mark}</span><span className="discount">{o.discount} تخفيض</span><span className="visual-caption">NEARBY PICKS</span></div><div className="offer-body"><div className="card-meta"><span>{o.type}</span><span className="distance">⌖ {o.distance}</span></div><h3>{o.name}</h3><p>{o.title}</p><div className="card-bottom"><span>⌖ {o.area}</span><span>{o.ends}</span></div><button className="details-btn" onClick={()=>setNotice('تفاصيل '+o.name+' ستتوفر عند تفعيل حسابات التجار.')}>شوف العرض <b>←</b></button></div></article>)}</div>
        {filtered.length===0 && <div className="empty">ما لقيناش نتائج. جرّب كلمة أخرى أو اختار تصنيف مختلف.</div>}
      </section>
      <section className="merchant section" id="merchant"><div><div className="eyebrow">أنت تاجر؟</div><h2>خلي زبائن <em>حومتك يلقاوك.</em></h2><p>سجّل متجرك، انشر عروضك، ووصل للناس القريبين منك. Nearby تخلي حضورك المحلي أسهل.</p><button className="light-btn" onClick={()=>setNotice('تسجيل التجار سيكون متاحاً في المرحلة القادمة.')}>سجّل متجرك <b>←</b></button></div><div className="merchant-graphic"><div className="store-window"><span>NEARBY</span><b>متجرك هنا</b><small>قريب من زبائنك</small></div><div className="spark">✳</div></div></section>
      <section className="how section" id="how"><div className="eyebrow">بكل بساطة</div><h2>القرب يسهّل <em>كلش.</em></h2><div className="steps"><div><b>01</b><h3>اختار منطقتك</h3><p>حدد المدينة لي راك فيها.</p></div><div><b>02</b><h3>اكتشف المحلات</h3><p>شوف المتاجر والعروض القريبة.</p></div><div><b>03</b><h3>تواصل واشري</h3><p>تواصل مباشرة مع التاجر.</p></div></div></section>
    </main><footer><a className="brand footer-brand" href="#"><span className="brand-icon">n.</span><span>nearby<small>قريب ليك، أقرب ليك</small></span></a><span>© 2026 Nearby. تجربة محلية تبدأ من العلمة وسطيف.</span><span>صُنع بفكرة جزائرية.</span></footer>
  </div>;
}
export default App;