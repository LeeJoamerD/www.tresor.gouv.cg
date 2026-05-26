/* global React, ReactDOM, Header, Footer, HomePage, SuiviPage, PublicationsPage, QuiPage, ActualitesPage, ServicesPage, ReglementationPage, ContactPage */

const { useState, useEffect } = React;

const App = () => {
  const [route, setRoute] = useState(window.location.hash || '#/accueil');
  const [lang, setLang] = useState('fr');
  const [authIntent, setAuthIntent] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onHash = () => {
      setRoute(window.location.hash || '#/accueil');
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', onHash);
    if (!window.location.hash) window.location.hash = '#/accueil';
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const goSuiviAuth = () => {
    setAuthIntent(true);
    window.location.hash = '#/suivi';
    setTimeout(() => setAuthIntent(false), 100);
  };

  let page;
  switch (route) {
    case '#/suivi':         page = <SuiviPage initialAuth={authIntent}/>; break;
    case '#/publications':  page = <PublicationsPage/>; break;
    case '#/qui':           page = <QuiPage/>; break;
    case '#/actualites':    page = <ActualitesPage/>; break;
    case '#/services':      page = <ServicesPage/>; break;
    case '#/reglementation':page = <ReglementationPage/>; break;
    case '#/contact':       page = <ContactPage/>; break;
    case '#/marches':       page = <MarchesPage/>; break;
    case '#/recrutement':   page = <RecrutementPage/>; break;
    case '#/presse':        page = <PressePage/>; break;
    case '#/accueil':
    default:                page = <HomePage/>;
  }

  return (
    <>
      <Header
        route={route}
        lang={lang} setLang={setLang}
        onSearch={()=>setSearchOpen(true)}
        onLogin={goSuiviAuth}
      />
      <main id="main-content">{page}</main>
      <Footer/>
      {searchOpen && <SearchOverlay onClose={()=>setSearchOpen(false)}/>}
    </>
  );
};

// ============== Global search overlay ==================
const SearchOverlay = ({ onClose }) => {
  const [q, setQ] = useState('');
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const quick = [
    { l: 'Suivre un dossier', h: '#/suivi', i: 'doc-search' },
    { l: 'Publications récentes', h: '#/publications', i: 'chart' },
    { l: 'Formulaire de mandat de paiement', h: '#/services', i: 'file' },
    { l: 'Loi de finances 2025', h: '#/reglementation', i: 'gavel' },
    { l: 'Contacter le service usagers', h: '#/contact', i: 'phone' },
  ];

  return (
    <div onClick={onClose} style={{position:'fixed', inset:0, background:'rgba(10,27,61,0.55)', backdropFilter:'blur(6px)', zIndex:200, display:'flex', alignItems:'flex-start', justifyContent:'center', paddingTop:'10vh'}}>
      <div onClick={(e)=>e.stopPropagation()} className="card" style={{width:'min(640px, 92vw)', boxShadow:'var(--shadow-lg)', overflow:'hidden'}}>
        <div style={{display:'flex', alignItems:'center', gap:12, padding:'18px 20px', borderBottom:'1px solid var(--border)'}}>
          <Icon name="search" size={20} style={{color:'var(--text-3)'}}/>
          <input autoFocus value={q} onChange={e=>setQ(e.target.value)} placeholder="Rechercher sur le site du Trésor Public…" style={{flex:1, border:'none', outline:'none', fontSize:17, background:'transparent'}}/>
          <span className="kbd">Esc</span>
        </div>
        <div style={{padding:14}}>
          <div style={{fontSize:11, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:'0.08em', fontWeight:600, padding:'8px 10px'}}>Accès rapides</div>
          {quick.map((qq, i) => (
            <a key={i} href={qq.h} onClick={onClose} style={{display:'flex', alignItems:'center', gap:12, padding:'12px 10px', borderRadius:8, color:'var(--text)', fontSize:14, textDecoration:'none'}}
              onMouseEnter={(e)=>{e.currentTarget.style.background='var(--bg-alt)';}}
              onMouseLeave={(e)=>{e.currentTarget.style.background='transparent';}}
            >
              <div style={{width:32, height:32, borderRadius:6, background:'var(--blue-tint)', color:'var(--blue)', display:'flex', alignItems:'center', justifyContent:'center'}}>
                <Icon name={qq.i} size={16}/>
              </div>
              <span style={{flex:1}}>{qq.l}</span>
              <Icon name="arrow-right" size={14} style={{color:'var(--text-3)'}}/>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
