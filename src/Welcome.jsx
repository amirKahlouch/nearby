import React, { useEffect, useState } from 'react';

const TRIAL_KEY = 'nearby-welcome-trial-v1';
const params = new URLSearchParams(window.location.search);
const shop = params.get('shop') || 'nearby-partner';
const shopName = params.get('name') || 'المحل القريب منك';

export default function Welcome() {
  const [status, setStatus] = useState('');
  const [locationOk, setLocationOk] = useState(false);
  const [notificationsOk, setNotificationsOk] = useState(false);
  const [trial, setTrial] = useState(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(TRIAL_KEY) || 'null');
      if (saved && saved.expiresAt > Date.now()) setTrial(saved);
    } catch {}
  }, []);

  const startTrial = () => {
    const value = { shop, code: 'NEARBY3', startedAt: Date.now(), expiresAt: Date.now() + 3 * 24 * 60 * 60 * 1000 };
    localStorage.setItem(TRIAL_KEY, JSON.stringify(value));
    setTrial(value);
    setStatus('تفعّلت تجربة العروض الترحيبية على هذا الهاتف.');
  };

  const allowLocation = () => {
    if (!navigator.geolocation) return setStatus('هذا المتصفح لا يدعم تحديد الموقع.');
    navigator.geolocation.getCurrentPosition(
      () => { setLocationOk(true); setStatus('تم السماح بالموقع. نستخدمه لإظهار العروض القريبة أثناء استعمال Nearby.'); },
      () => setStatus('لم يتم السماح بالموقع. تقدر تكمل وتشوف العروض العامة.'),
      { enableHighAccuracy: true, timeout: 12000 }
    );
  };

  const allowNotifications = async () => {
    if (!('Notification' in window)) return setStatus('الإشعارات غير مدعومة في هذا المتصفح.');
    const permission = await Notification.requestPermission();
    setNotificationsOk(permission === 'granted');
    setStatus(permission === 'granted'
      ? 'تم السماح بالإشعارات. يلزم ربط خدمة Push حتى نرسل عروضاً حتى عندما تكون الصفحة مغلقة.'
      : 'ما تمش السماح بالإشعارات. تقدر تغيّر الاختيار لاحقاً من إعدادات المتصفح.');
  };

  const qrUrl = window.location.origin + '/?welcome=1&shop=' + encodeURIComponent(shop) + '&name=' + encodeURIComponent(shopName);

  return <main className="welcome-page" dir="rtl">
    <header className="welcome-header"><a href="/" className="welcome-brand"><b>N</b><span>Nearby<small>RIGHT PLACE · RIGHT TIME</small></span></a><span className="welcome-pill">تجربة ترحيبية · 3 أيام</span></header>
    <section className="welcome-hero">
      <div className="welcome-copy">
        <span className="welcome-kicker">🎁 مكافأة الزبون الجديد</span>
        <h1>العروض القريبة منك،<br/><em>في وقتها المناسب.</em></h1>
        <p>أهلاً بيك! {shopName} يدعوك تكتشف العروض والتخفيضات القريبة منك عبر Nearby.</p>
        <div className="welcome-perks"><span>✓ عروض محلية</span><span>✓ كوبونات ترحيبية</span><span>✓ تختار واش يوصلك</span></div>
      </div>
      <div className="welcome-card">
        <div className="gift-icon">🎁</div>
        <span className="welcome-kicker">WELCOME REWARD</span>
        <h2>خصم ترحيبي</h2>
        <strong>NEARBY3</strong>
        <p>كود تجريبي صالح لمدة 3 أيام من التفعيل. التخفيض الفعلي يحدده المحل المشارك.</p>
        {trial ? <div className="trial-active">✓ التجربة مفعّلة حتى {new Date(trial.expiresAt).toLocaleDateString('ar-DZ')}</div> : <button className="welcome-primary" onClick={startTrial}>فعّل مكافأتي المجانية</button>}
      </div>
    </section>
    <section className="welcome-steps">
      <div><b>01</b><span>📍</span><h3>اسمح بالموقع</h3><p>باش نعرضولك المحلات والعروض القريبة. الموقع اختياري.</p><button onClick={allowLocation}>{locationOk ? 'تم السماح ✓' : 'السماح بالموقع'}</button></div>
      <div><b>02</b><span>🔔</span><h3>اختار الإشعارات</h3><p>فعّلها إذا حبيت توصلك التنبيهات والعروض، وتقدر توقفها في أي وقت.</p><button onClick={allowNotifications}>{notificationsOk ? 'مفعّلة ✓' : 'السماح بالإشعارات'}</button></div>
      <div><b>03</b><span>🏷️</span><h3>استعمل الكوبون</h3><p>قدّم كود NEARBY3 للمحل واستفد من العرض حسب شروطه.</p><button onClick={() => { navigator.clipboard?.writeText('NEARBY3'); setStatus('نسخنا الكود NEARBY3.'); }}>نسخ الكود</button></div>
    </section>
    {status && <p className="welcome-status" role="status">{status}</p>}
    <section className="welcome-privacy"><b>خصوصيتك أولاً</b><p>ما نطلبوش إذن الموقع أو الإشعارات إلا باختيارك. تفعيل التجربة لمدة 3 أيام ما يعنيش أننا نقدروا نرسلوا إشعارات تلقائياً؛ الإرسال في الخلفية يحتاج خدمة Push وربطاً تقنياً إضافياً.</p></section>
    <footer className="welcome-footer"><a href="/">Nearby</a><span>اكتشف محلات منطقتك · العلمة و سطيف</span></footer>
  </main>;
}
