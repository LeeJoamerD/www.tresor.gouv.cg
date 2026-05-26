/* global React */
// Shared components & icons for Trésor Public Congo

const { useState, useEffect, useRef, useMemo } = React;

// ============== Iconography (line, 1.5 stroke) ==================
const Icon = ({ name, size = 18, ...rest }) => {
  const p = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', ...rest };
  switch (name) {
    case 'search': return <svg {...p}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>;
    case 'user': return <svg {...p}><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 4-6 8-6s8 2 8 6"/></svg>;
    case 'menu': return <svg {...p}><path d="M4 7h16M4 12h16M4 17h16"/></svg>;
    case 'close': return <svg {...p}><path d="M6 6l12 12M18 6L6 18"/></svg>;
    case 'arrow-right': return <svg {...p}><path d="M5 12h14M13 6l6 6-6 6"/></svg>;
    case 'arrow-up-right': return <svg {...p}><path d="M7 17 17 7M9 7h8v8"/></svg>;
    case 'chevron-right': return <svg {...p}><path d="m9 6 6 6-6 6"/></svg>;
    case 'chevron-down': return <svg {...p}><path d="m6 9 6 6 6-6"/></svg>;
    case 'check': return <svg {...p}><path d="m5 12 5 5L20 7"/></svg>;
    case 'file': return <svg {...p}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg>;
    case 'doc-search': return <svg {...p}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6"/><path d="M14 3v5h5"/><circle cx="17" cy="17" r="3"/><path d="m21 21-1.5-1.5"/></svg>;
    case 'chart': return <svg {...p}><path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/></svg>;
    case 'building': return <svg {...p}><path d="M3 21h18M5 21V7l7-4 7 4v14M9 9h.01M9 13h.01M9 17h.01M15 9h.01M15 13h.01M15 17h.01"/></svg>;
    case 'gavel': return <svg {...p}><path d="m14 4 6 6M9 9l6-6 6 6-6 6zM6 12l6 6M3 21l6-6"/></svg>;
    case 'megaphone': return <svg {...p}><path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6l-5 4H4a1 1 0 0 0-1 1zM15 8a4 4 0 0 1 0 8M18 5a8 8 0 0 1 0 14"/></svg>;
    case 'mail': return <svg {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>;
    case 'phone': return <svg {...p}><path d="M5 4h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A18 18 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>;
    case 'pin': return <svg {...p}><path d="M12 22s7-7.5 7-13a7 7 0 0 0-14 0c0 5.5 7 13 7 13z"/><circle cx="12" cy="9" r="2.5"/></svg>;
    case 'globe': return <svg {...p}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>;
    case 'shield': return <svg {...p}><path d="M12 3 4 6v6c0 5 4 8 8 9 4-1 8-4 8-9V6z"/></svg>;
    case 'bell': return <svg {...p}><path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"/></svg>;
    case 'download': return <svg {...p}><path d="M12 3v13M6 12l6 6 6-6M5 21h14"/></svg>;
    case 'external': return <svg {...p}><path d="M14 4h6v6M10 14 20 4M19 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h6"/></svg>;
    case 'filter': return <svg {...p}><path d="M3 5h18l-7 9v6l-4-2v-4z"/></svg>;
    case 'clock': return <svg {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>;
    case 'alert': return <svg {...p}><path d="M12 9v4M12 17h.01M10.3 3.9 2 19a2 2 0 0 0 1.7 3h16.6A2 2 0 0 0 22 19L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg>;
    case 'info': return <svg {...p}><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v.01"/></svg>;
    case 'check-circle': return <svg {...p}><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg>;
    case 'x-circle': return <svg {...p}><circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/></svg>;
    case 'play': return <svg {...p}><path d="M6 4v16l14-8z"/></svg>;
    case 'facebook': return <svg {...p}><path d="M14 7h3V3h-3a4 4 0 0 0-4 4v3H7v4h3v7h4v-7h3l1-4h-4V7a0 0 0 0 1 0 0z"/></svg>;
    case 'twitter': return <svg {...p}><path d="M4 4h4l12 16h-4zM4 20l7-8M20 4l-7 8"/></svg>;
    case 'linkedin': return <svg {...p}><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/></svg>;
    case 'youtube': return <svg {...p}><rect x="2" y="6" width="20" height="12" rx="3"/><path d="m10 9 5 3-5 3z"/></svg>;
    case 'logout': return <svg {...p}><path d="M9 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4M16 17l5-5-5-5M21 12H9"/></svg>;
    case 'plus': return <svg {...p}><path d="M12 5v14M5 12h14"/></svg>;
    case 'lock': return <svg {...p}><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>;
    case 'briefcase': return <svg {...p}><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/></svg>;
    case 'sparkles': return <svg {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/></svg>;
    default: return null;
  }
};
window.Icon = Icon;

// ============== Flag stripe ==================
const FlagStripe = () => (
  <div className="flag-stripe" aria-hidden="true">
    <div className="s s-g"></div>
    <div className="s s-y"></div>
    <div className="s s-r"></div>
  </div>
);
window.FlagStripe = FlagStripe;

// ============== Utility / Top bar ==================
const UtilityBar = ({ lang, setLang, onLogin }) => (
  <div className="utility-bar">
    <div className="container">
      <div className="ub-left">
        <span className="hide-sm" style={{display:'inline-flex', alignItems:'center', gap:6}}>
          <span style={{display:'inline-block', width:14, height:9, background:'linear-gradient(to bottom, #00955F 33%, #F7C928 33% 66%, #CE1126 66%)', borderRadius:1}}></span>
          République du Congo · Ministère des Finances et du Budget
        </span>
      </div>
      <div className="ub-right">
        <a href="#" className="hide-sm">Accessibilité</a>
        <a href="#" className="hide-sm">Plan du site</a>
        <button onClick={onLogin}>
          <Icon name="user" size={14}/> Espace personnel
        </button>
        <div className="lang-switch" role="group" aria-label="Langue">
          <button className={lang === 'fr' ? 'active' : ''} onClick={()=>setLang('fr')}>FR</button>
          <button className={lang === 'en' ? 'active' : ''} onClick={()=>setLang('en')}>EN</button>
        </div>
      </div>
    </div>
  </div>
);
window.UtilityBar = UtilityBar;

// ============== Brand / Logo block ==================
const Brand = () => (
  <a href="#/accueil" className="brand-block" onClick={(e)=>{e.preventDefault(); window.location.hash='#/accueil';}}>
    <img src="assets/armoiries-congo.png" alt="Armoiries de la République du Congo" className="crest"/>
    <div className="brand-text">
      <div className="brand-eyebrow">République du Congo</div>
      <div className="brand-title">Trésor Public</div>
      <div className="brand-sub">Direction Générale du Trésor et de la Comptabilité Publique</div>
    </div>
  </a>
);
window.Brand = Brand;

// ============== Header & navigation ==================
const NAV = [
  { href: '#/accueil',       label: 'Accueil' },
  { href: '#/qui',           label: 'Qui sommes-nous' },
  { href: '#/actualites',    label: 'Actualités' },
  { href: '#/publications',  label: 'Publications' },
  { href: '#/services',      label: 'Services aux usagers' },
  { href: '#/suivi',         label: 'Suivi de dossier' },
  { href: '#/reglementation',label: 'Réglementation' },
  { href: '#/contact',       label: 'Contact' },
];
window.NAV = NAV;

// ============== Alert banner (urgent info, dismissable) ==================
const AlertBanner = () => {
  const [visible, setVisible] = useState(() => {
    try { return localStorage.getItem('tp-alert-dismissed-2026-05-15') !== '1'; } catch { return true; }
  });
  if (!visible) return null;
  const dismiss = () => {
    setVisible(false);
    try { localStorage.setItem('tp-alert-dismissed-2026-05-15', '1'); } catch {}
  };
  return (
    <div role="region" aria-label="Alerte importante" style={{
      background: 'linear-gradient(90deg, #B8730C 0%, #D89020 100%)',
      color: 'white',
      fontSize: 13.5,
    }}>
      <div className="container" style={{display:'flex', alignItems:'center', gap:14, padding:'10px 0', minHeight:40}}>
        <Icon name="alert" size={16} style={{flexShrink:0}}/>
        <div style={{flex:1, lineHeight:1.4}}>
          <strong style={{fontWeight:600}}>Avis aux fournisseurs.</strong>
          {' '}Campagne de mise en paiement du mois d'avril en cours — 1 248 mandats traités.{' '}
          <a href="#/actualites" style={{color:'white', textDecoration:'underline', fontWeight:500, whiteSpace:'nowrap'}}>Voir le communiqué →</a>
        </div>
        <button onClick={dismiss} aria-label="Fermer l'alerte" style={{background:'transparent', border:'none', color:'white', cursor:'pointer', opacity:0.85, padding:6, display:'flex', alignItems:'center'}}
          onMouseEnter={(e)=>{e.currentTarget.style.opacity='1';}}
          onMouseLeave={(e)=>{e.currentTarget.style.opacity='0.85';}}>
          <Icon name="close" size={16}/>
        </button>
      </div>
    </div>
  );
};
window.AlertBanner = AlertBanner;

// ============== Skip to content ==================
const SkipLink = () => (
  <a href="#main-content" style={{
    position: 'absolute', left: '-9999px', top: 0, zIndex: 999,
    background: 'var(--ink)', color: 'white',
    padding: '12px 18px', borderRadius: '0 0 8px 0',
    fontSize: 14, fontWeight: 600, textDecoration: 'none',
  }} onFocus={(e)=>{ e.currentTarget.style.left = '0'; }} onBlur={(e)=>{ e.currentTarget.style.left = '-9999px'; }}>
    Aller au contenu principal
  </a>
);
window.SkipLink = SkipLink;

const Header = ({ route, lang, setLang, onSearch, onLogin }) => {
  const [drawer, setDrawer] = useState(false);
  return (
    <>
      <SkipLink/>
      <AlertBanner/>
      <FlagStripe/>
      <UtilityBar lang={lang} setLang={setLang} onLogin={onLogin}/>
      <header className="site-header">
        <div className="container">
          <Brand/>
          <nav className="main-nav">
            {NAV.map(n => (
              <a key={n.href} href={n.href} className={route === n.href ? 'active':''}>
                {n.label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <button className="icon-btn" aria-label="Recherche" onClick={onSearch}>
              <Icon name="search"/>
            </button>
            <button className="btn btn-accent btn-sm desk-only" onClick={()=>window.location.hash='#/suivi'}>
              <Icon name="doc-search" size={15}/> Suivre un dossier
            </button>
            <button className="icon-btn btn-mobile-menu" aria-label="Menu" onClick={()=>setDrawer(true)}>
              <Icon name="menu"/>
            </button>
          </div>
        </div>
      </header>
      <div className={`mobile-drawer ${drawer ? 'open':''}`} onClick={()=>setDrawer(false)}>
        <div className="mobile-drawer-panel" onClick={(e)=>e.stopPropagation()}>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', paddingBottom:12, borderBottom:'1px solid var(--border)'}}>
            <strong>Menu</strong>
            <button className="icon-btn" onClick={()=>setDrawer(false)}><Icon name="close"/></button>
          </div>
          {NAV.map(n => (
            <a key={n.href} href={n.href} className={route === n.href ? 'active':''} onClick={()=>setDrawer(false)}>{n.label}</a>
          ))}
          <button className="btn btn-accent" style={{marginTop:16}} onClick={()=>{setDrawer(false); window.location.hash='#/suivi';}}>
            <Icon name="doc-search" size={15}/> Suivre un dossier
          </button>
        </div>
      </div>
    </>
  );
};
window.Header = Header;

// ============== Footer ==================
const Footer = () => (
  <footer className="site-footer">
    <div className="container">
      <div className="footer-grid">
        <div className="footer-brand">
          <div style={{display:'flex', alignItems:'center', gap:14, marginBottom:18}}>
            <img src="assets/armoiries-congo.png" alt="" style={{width:48, height:48, filter:'brightness(0) invert(1)', opacity:0.95}}/>
            <div style={{lineHeight:1.2}}>
              <div style={{fontSize:11, textTransform:'uppercase', letterSpacing:'0.12em', color:'rgba(255,255,255,0.6)'}}>République du Congo</div>
              <strong style={{color:'white', fontSize:16, fontWeight:600}}>Trésor Public</strong>
            </div>
          </div>
          <p>
            Direction Générale du Trésor et de la Comptabilité Publique. Au service de la transparence budgétaire et de la modernisation des finances publiques.
          </p>
          <div style={{display:'flex', gap:10, marginTop:18}}>
            <a href="#" className="icon-btn" style={{background:'rgba(255,255,255,0.06)', borderColor:'rgba(255,255,255,0.12)', color:'rgba(255,255,255,0.8)'}}><Icon name="facebook" size={16}/></a>
            <a href="#" className="icon-btn" style={{background:'rgba(255,255,255,0.06)', borderColor:'rgba(255,255,255,0.12)', color:'rgba(255,255,255,0.8)'}}><Icon name="twitter" size={16}/></a>
            <a href="#" className="icon-btn" style={{background:'rgba(255,255,255,0.06)', borderColor:'rgba(255,255,255,0.12)', color:'rgba(255,255,255,0.8)'}}><Icon name="linkedin" size={16}/></a>
            <a href="#" className="icon-btn" style={{background:'rgba(255,255,255,0.06)', borderColor:'rgba(255,255,255,0.12)', color:'rgba(255,255,255,0.8)'}}><Icon name="youtube" size={16}/></a>
          </div>
        </div>
        <div>
          <h4>Le Trésor</h4>
          <ul>
            <li><a href="#/qui">Missions et organisation</a></li>
            <li><a href="#/qui">Mot du Directeur Général</a></li>
            <li><a href="#/qui">Organigramme</a></li>
            <li><a href="#/qui">Trésoreries provinciales</a></li>
            <li><a href="#">Partenaires institutionnels</a></li>
          </ul>
        </div>
        <div>
          <h4>Services</h4>
          <ul>
            <li><a href="#/suivi">Suivi de dossier</a></li>
            <li><a href="#/publications">Publications & statistiques</a></li>
            <li><a href="#/services">Démarches et formulaires</a></li>
            <li><a href="#/reglementation">Textes officiels</a></li>
            <li><a href="#/marches">Marchés publics</a></li>
            <li><a href="#/recrutement">Nous rejoindre</a></li>
            <li><a href="#/presse">Espace presse</a></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li style={{display:'flex', gap:8, alignItems:'flex-start'}}><Icon name="pin" size={15}/>Avenue Foch, Centre-ville,<br/>Brazzaville, Congo</li>
            <li style={{display:'flex', gap:8, alignItems:'center'}}><Icon name="phone" size={15}/>+242 22 281 23 00</li>
            <li style={{display:'flex', gap:8, alignItems:'center'}}><Icon name="mail" size={15}/>contact@tresor.gouv.cg</li>
            <li style={{display:'flex', gap:8, alignItems:'center'}}><Icon name="clock" size={15}/>Lun-Ven, 7h30 – 15h30</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Direction Générale du Trésor et de la Comptabilité Publique — République du Congo</span>
        <div className="legal">
          <a href="#">Mentions légales</a>
          <a href="#">Politique de confidentialité</a>
          <a href="#">Accessibilité (RGAA)</a>
          <a href="#">Plan du site</a>
        </div>
      </div>
    </div>
  </footer>
);
window.Footer = Footer;

// ============== Page header (breadcrumb + title) ==================
const PageHeader = ({ eyebrow, title, lede, breadcrumb = [] }) => (
  <section style={{background: 'linear-gradient(180deg, var(--bg-alt) 0%, white 100%)', padding: '40px 0 28px', borderBottom: '1px solid var(--border)'}}>
    <div className="container">
      <nav aria-label="Fil d'ariane" style={{display:'flex', gap:8, fontSize:13, color:'var(--text-3)', marginBottom:18, flexWrap:'wrap'}}>
        <a href="#/accueil" style={{color:'var(--text-3)'}}>Accueil</a>
        {breadcrumb.map((b, i) => (
          <React.Fragment key={i}>
            <Icon name="chevron-right" size={12}/>
            <span style={{color: i === breadcrumb.length-1 ? 'var(--text)' : 'var(--text-3)'}}>{b}</span>
          </React.Fragment>
        ))}
      </nav>
      {eyebrow && <div className="eyebrow" style={{marginBottom: 12}}>{eyebrow}</div>}
      <h1 style={{fontSize: 'clamp(30px, 3.6vw, 44px)', maxWidth: 820}}>{title}</h1>
      {lede && <p className="lede" style={{marginTop: 14, maxWidth: 720}}>{lede}</p>}
    </div>
  </section>
);
window.PageHeader = PageHeader;

// ============== Tiny sparkline ==================
const Sparkline = ({ data, color = 'var(--blue)', width = 120, height = 36 }) => {
  const max = Math.max(...data), min = Math.min(...data);
  const range = max - min || 1;
  const step = width / (data.length - 1);
  const points = data.map((v, i) => `${i*step},${height - ((v-min)/range)*height}`).join(' ');
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      <defs>
        <linearGradient id={`spg-${color.replace(/[^a-z]/gi,'')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25"/>
          <stop offset="100%" stopColor={color} stopOpacity="0"/>
        </linearGradient>
      </defs>
      <polygon points={`0,${height} ${points} ${width},${height}`} fill={`url(#spg-${color.replace(/[^a-z]/gi,'')})`}/>
      <polyline points={points} fill="none" stroke={color} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"/>
    </svg>
  );
};
window.Sparkline = Sparkline;

// ============== Newsletter inline ==================
const NewsletterInline = () => {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  return (
    <div style={{background:'var(--ink)', color:'white', borderRadius:'var(--radius-lg)', padding:'40px clamp(24px, 4vw, 48px)', display:'grid', gridTemplateColumns:'1.2fr 1fr', gap:32, alignItems:'center'}}>
      <div>
        <div className="eyebrow" style={{color:'var(--congo-yellow)'}}>Lettre d'information</div>
        <h3 style={{color:'white', fontSize:24, marginTop:8, marginBottom:8}}>Recevez les communiqués officiels du Trésor</h3>
        <p style={{color:'rgba(255,255,255,0.7)', fontSize:14.5, maxWidth:480}}>Actualités, publications, avis de paiement et lettres aux fournisseurs — directement dans votre messagerie, deux fois par mois.</p>
      </div>
      {done ? (
        <div style={{display:'flex', alignItems:'center', gap:12, color:'var(--congo-yellow)'}}>
          <Icon name="check-circle" size={22}/> Inscription confirmée. Merci !
        </div>
      ) : (
        <form onSubmit={(e)=>{e.preventDefault(); setDone(true);}} style={{display:'flex', gap:10}}>
          <input className="input" type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="votre.email@exemple.cg" style={{background:'rgba(255,255,255,0.08)', borderColor:'rgba(255,255,255,0.2)', color:'white'}}/>
          <button className="btn btn-accent" type="submit" style={{background:'var(--congo-yellow)', color:'var(--ink)'}}>S'abonner</button>
        </form>
      )}
    </div>
  );
};
window.NewsletterInline = NewsletterInline;

// ============== Spread to globals ==================
Object.assign(window, { Icon, FlagStripe, UtilityBar, Brand, Header, Footer, PageHeader, Sparkline, NewsletterInline, NAV, AlertBanner, SkipLink });
