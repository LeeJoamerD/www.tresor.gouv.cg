/* global React, Icon, Sparkline, NewsletterInline, NEWS, KEY_NUMBERS, PUBLICATIONS, SERVICES */

const { useState } = React;

// ============== Hero ==================
const Hero = () => {
  const [ref, setRef] = useState('');
  const go = (e) => {
    e.preventDefault();
    if (ref.trim()) {
      window.__suiviPrefill = ref.trim();
    }
    window.location.hash = '#/suivi';
  };
  return (
    <section style={{position:'relative', overflow:'hidden', background:'linear-gradient(180deg, #FBFBFC 0%, white 70%)'}}>
      {/* Decorative grid bg */}
      <div aria-hidden="true" style={{
        position:'absolute', inset:0,
        backgroundImage:'radial-gradient(circle at 1px 1px, rgba(10,27,61,0.08) 1px, transparent 0)',
        backgroundSize:'24px 24px',
        maskImage:'linear-gradient(180deg, rgba(0,0,0,0.4), transparent 70%)',
      }}/>
      <div className="container" style={{position:'relative', padding:'72px 0 64px'}}>
        <div style={{display:'grid', gridTemplateColumns:'1.15fr 1fr', gap:'clamp(32px, 5vw, 80px)', alignItems:'center'}} className="hero-grid">
          {/* Left: copy */}
          <div>
            <div style={{display:'inline-flex', alignItems:'center', gap:10, background:'white', border:'1px solid var(--border)', borderRadius:999, padding:'6px 14px 6px 8px', fontSize:13, color:'var(--text-2)', marginBottom:28, boxShadow:'var(--shadow-xs)'}}>
              <span className="badge badge-success" style={{padding:'2px 9px', fontSize:11}}><span className="dot"></span> En ligne</span>
              Nouveau portail officiel · Version 1.0
            </div>
            <h1 style={{maxWidth:680}}>
              Le Trésor Public,<br/>
              <span style={{color:'var(--blue)'}}>plus transparent</span>,<br/>
              plus proche de vous.
            </h1>
            <p className="lede" style={{marginTop:22, maxWidth:560}}>
              Suivez vos dossiers de paiement en temps réel, consultez les publications officielles et accédez à toutes les démarches du Trésor Public de la République du Congo.
            </p>

            {/* Suivi quick form */}
            <div className="card" style={{marginTop:36, padding:18, maxWidth:560, boxShadow:'var(--shadow-md)', borderColor:'var(--border-strong)'}}>
              <div style={{display:'flex', alignItems:'center', gap:8, marginBottom:12}}>
                <Icon name="doc-search" size={16} style={{color:'var(--blue)'}}/>
                <strong style={{fontSize:13.5}}>Suivre un dossier en 10 secondes</strong>
                <span className="badge badge-info" style={{marginLeft:'auto'}}>Sans connexion</span>
              </div>
              <form onSubmit={go} style={{display:'flex', gap:10}}>
                <input className="input" placeholder="N° de référence  ex. TR-2026-005412" value={ref} onChange={e=>setRef(e.target.value)}/>
                <button type="submit" className="btn btn-accent">
                  Suivre <Icon name="arrow-right" size={16}/>
                </button>
              </form>
              <div className="field-help" style={{marginTop:10, display:'flex', gap:14, flexWrap:'wrap'}}>
                <span>Pas de numéro ? <a href="#/services" style={{color:'var(--blue)'}}>Comment obtenir une référence</a></span>
                <span style={{color:'var(--border-strong)'}}>·</span>
                <a href="#/suivi" style={{color:'var(--blue)'}}>Accéder à mon espace personnel</a>
              </div>
            </div>

            <div style={{display:'flex', gap:24, marginTop:36, flexWrap:'wrap', fontSize:13, color:'var(--text-2)'}}>
              <div style={{display:'flex', gap:8, alignItems:'center'}}><Icon name="shield" size={15} style={{color:'var(--success)'}}/> Connexion sécurisée TLS 1.3</div>
              <div style={{display:'flex', gap:8, alignItems:'center'}}><Icon name="check-circle" size={15} style={{color:'var(--success)'}}/> Service officiel DGTCP</div>
              <div style={{display:'flex', gap:8, alignItems:'center'}}><Icon name="clock" size={15} style={{color:'var(--success)'}}/> Disponible 24/7</div>
            </div>
          </div>

          {/* Right: photo + accent */}
          <div style={{position:'relative'}}>
            <HeroVisual/>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};

// ============== Hero visual — institutional photo placeholder ==================
const HeroVisual = () => (
  <div style={{position:'relative', aspectRatio:'4/5', borderRadius:'var(--radius-lg)', overflow:'hidden'}}>
    {/* Placeholder photo */}
    <div style={{
      position:'absolute', inset:0,
      background: 'linear-gradient(135deg, #0A1B3D 0%, #1F3D7A 50%, #2A4A8C 100%)',
    }}/>
    {/* Building silhouette SVG */}
    <svg viewBox="0 0 400 500" style={{position:'absolute', inset:0, width:'100%', height:'100%', opacity:0.95}} preserveAspectRatio="xMidYMax meet">
      <defs>
        <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0A1B3D"/>
          <stop offset="40%" stopColor="#102A5E"/>
          <stop offset="100%" stopColor="#1F3D7A"/>
        </linearGradient>
        <linearGradient id="bldG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F4E8C8" stopOpacity="0.95"/>
          <stop offset="100%" stopColor="#E8D9A8" stopOpacity="0.85"/>
        </linearGradient>
        <pattern id="dots" width="3" height="3" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="0.4" fill="white" opacity="0.06"/>
        </pattern>
      </defs>
      <rect width="400" height="500" fill="url(#skyG)"/>
      <rect width="400" height="500" fill="url(#dots)"/>
      {/* Sun glow */}
      <circle cx="320" cy="120" r="50" fill="#F7C928" opacity="0.18"/>
      <circle cx="320" cy="120" r="22" fill="#F7C928" opacity="0.32"/>
      {/* Distant trees / horizon */}
      <path d="M0 380 Q60 372 120 378 T240 376 T400 380 L400 400 L0 400 Z" fill="#0A1B3D" opacity="0.55"/>
      {/* Main classical building */}
      <g>
        {/* Base */}
        <rect x="40" y="280" width="320" height="180" fill="url(#bldG)"/>
        {/* Pediment */}
        <path d="M40 280 L200 220 L360 280 Z" fill="url(#bldG)"/>
        <path d="M70 280 L200 232 L330 280 Z" fill="#D9C68E" opacity="0.6"/>
        {/* Columns */}
        {[0,1,2,3,4,5,6,7].map(i => (
          <g key={i}>
            <rect x={62 + i*38} y="290" width="22" height="170" fill="#EFE0B0"/>
            <rect x={60 + i*38} y="286" width="26" height="6" fill="#D9C68E"/>
            <rect x={60 + i*38} y="455" width="26" height="6" fill="#D9C68E"/>
            <rect x={68 + i*38} y="296" width="10" height="160" fill="#0A1B3D" opacity="0.12"/>
          </g>
        ))}
        {/* Door */}
        <rect x="180" y="380" width="40" height="80" fill="#0A1B3D" opacity="0.5"/>
        <rect x="184" y="384" width="32" height="72" fill="#0A1B3D" opacity="0.65"/>
        {/* Flag on top */}
        <rect x="198" y="180" width="2" height="42" fill="#15233F" opacity="0.7"/>
        <rect x="200" y="180" width="20" height="5" fill="#00955F"/>
        <rect x="200" y="185" width="20" height="5" fill="#F7C928"/>
        <rect x="200" y="190" width="20" height="5" fill="#CE1126"/>
      </g>
      {/* Foreground gradient */}
      <rect x="0" y="380" width="400" height="120" fill="url(#skyG)" opacity="0.3"/>
    </svg>

    {/* Top-left badge */}
    <div style={{position:'absolute', top:20, left:20, padding:'8px 12px', background:'rgba(10,27,61,0.55)', backdropFilter:'blur(8px)', color:'white', borderRadius:8, fontSize:12, letterSpacing:'0.04em', display:'flex', alignItems:'center', gap:8}}>
      <span style={{display:'inline-block', width:10, height:6, background:'linear-gradient(to bottom, #00955F 33%, #F7C928 33% 66%, #CE1126 66%)', borderRadius:1}}></span>
      Siège DGTCP — Brazzaville
    </div>

    {/* Floating quote card */}
    <div style={{position:'absolute', bottom:-26, left:-20, right:'25%', background:'white', borderRadius:'var(--radius)', padding:18, boxShadow:'var(--shadow-lg)', border:'1px solid var(--border)'}}>
      <div className="eyebrow" style={{fontSize:11, marginBottom:8}}>Mot du Directeur Général</div>
      <p style={{fontSize:14, lineHeight:1.55, color:'var(--text)'}}>
        « Servir avec rigueur, transparence et célérité. C'est l'engagement que nous prenons envers chaque citoyen. »
      </p>
      <div style={{marginTop:14, display:'flex', alignItems:'center', gap:10}}>
        <div style={{width:36, height:36, borderRadius:'50%', background:'linear-gradient(135deg, #1F3D7A, #1856DB)', color:'white', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:600, fontSize:13}}>MO</div>
        <div>
          <div style={{fontSize:13, fontWeight:600}}>M. Modeste Obondo</div>
          <div style={{fontSize:11.5, color:'var(--text-3)'}}>Directeur Général du Trésor et de la Comptabilité Publique</div>
        </div>
      </div>
    </div>
  </div>
);

// ============== Accès directs ==================
const QuickAccess = () => {
  const items = [
    { icon: 'doc-search', title: 'Suivi de dossier', desc: 'Consultez l\'état de votre paiement', href: '#/suivi', accent: 'var(--blue)' },
    { icon: 'chart',      title: 'Publications & statistiques', desc: 'Rapports, bulletins, tableaux de bord', href: '#/publications', accent: 'var(--congo-green)' },
    { icon: 'file',       title: 'Formulaires & démarches', desc: 'Mandats, déclarations, attestations', href: '#/services', accent: 'var(--ink-2)' },
    { icon: 'gavel',      title: 'Réglementation', desc: 'Lois, décrets, circulaires', href: '#/reglementation', accent: 'var(--warning)' },
    { icon: 'briefcase',  title: 'Marchés publics', desc: 'Avis, résultats, paiements', href: '#/marches', accent: 'var(--ink-3)' },
    { icon: 'megaphone',  title: 'Nous rejoindre', desc: 'Concours, recrutements, stages', href: '#/recrutement', accent: 'var(--congo-red)' },
  ];
  return (
    <section style={{padding:'72px 0 24px', background:'white'}}>
      <div className="container">
        <div style={{display:'flex', alignItems:'flex-end', justifyContent:'space-between', marginBottom:32, gap:20, flexWrap:'wrap'}}>
          <div>
            <div className="eyebrow">Accès directs</div>
            <h2 style={{marginTop:8}}>Les services les plus consultés</h2>
          </div>
          <a href="#/services" style={{display:'inline-flex', alignItems:'center', gap:6, color:'var(--blue)', fontWeight:500, fontSize:14}}>
            Tous les services <Icon name="arrow-right" size={14}/>
          </a>
        </div>
        <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(260px, 1fr))', gap:16}}>
          {items.map((it, i) => (
            <a key={i} href={it.href} className="card card-hoverable" style={{padding:24, display:'flex', flexDirection:'column', gap:14, minHeight:160}}>
              <div style={{width:44, height:44, borderRadius:10, background:`${it.accent}10`, color:it.accent, display:'flex', alignItems:'center', justifyContent:'center'}}>
                <Icon name={it.icon} size={22}/>
              </div>
              <div>
                <h3 style={{fontSize:16, marginBottom:4}}>{it.title}</h3>
                <p style={{fontSize:13.5, color:'var(--text-2)', lineHeight:1.5}}>{it.desc}</p>
              </div>
              <div style={{marginTop:'auto', color:it.accent, fontSize:13, fontWeight:500, display:'flex', alignItems:'center', gap:6}}>
                Y accéder <Icon name="arrow-right" size={13}/>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============== Key Numbers band ==================
const KeyNumbersBand = () => (
  <section style={{padding:'56px 0', background:'var(--bg-alt)', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)'}}>
    <div className="container">
      <div style={{display:'flex', alignItems:'flex-end', justifyContent:'space-between', marginBottom:28, gap:16, flexWrap:'wrap'}}>
        <div>
          <div className="eyebrow">Chiffres clés · à jour au 12 mai 2026</div>
          <h2 style={{marginTop:8, fontSize:28}}>Le Trésor en transparence</h2>
        </div>
        <a href="#/publications" style={{display:'inline-flex', alignItems:'center', gap:6, color:'var(--blue)', fontWeight:500, fontSize:14}}>
          Voir le tableau de bord complet <Icon name="arrow-right" size={14}/>
        </a>
      </div>
      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(220px, 1fr))', gap:16}}>
        {KEY_NUMBERS.map((k, i) => {
          const positive = !k.delta.startsWith('−');
          return (
            <div key={i} className="card" style={{padding:22, background:'white'}}>
              <div style={{fontSize:12.5, color:'var(--text-3)', marginBottom:14, lineHeight:1.4, fontWeight:500}}>{k.label}</div>
              <div style={{display:'flex', alignItems:'flex-end', justifyContent:'space-between', gap:8}}>
                <div>
                  <div style={{fontSize:30, fontWeight:600, letterSpacing:'-0.02em', color:'var(--ink)', fontVariantNumeric:'tabular-nums'}}>{k.value}</div>
                  <div style={{fontSize:12, color:'var(--text-3)', marginTop:2}}>{k.unit}</div>
                </div>
                <Sparkline data={k.spark} color={positive ? 'var(--success)' : 'var(--blue)'}/>
              </div>
              <div style={{marginTop:12, paddingTop:12, borderTop:'1px solid var(--border)', display:'flex', justifyContent:'space-between', alignItems:'center', fontSize:12}}>
                <span style={{color:positive ? 'var(--success)' : 'var(--info)', fontWeight:500}}>{k.delta}</span>
                <span style={{color:'var(--text-3)'}}>vs N-1</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

// ============== News block ==================
const NewsBlock = () => {
  const [filter, setFilter] = useState('Tous');
  const cats = ['Tous', 'Communiqué', 'Avis aux fournisseurs', 'Discours', 'Recrutement', 'Réglementation'];
  const items = filter === 'Tous' ? NEWS : NEWS.filter(n => n.cat === filter);
  return (
    <section className="section">
      <div className="container">
        <div style={{display:'flex', alignItems:'flex-end', justifyContent:'space-between', marginBottom:28, gap:16, flexWrap:'wrap'}}>
          <div>
            <div className="eyebrow">Actualités</div>
            <h2 style={{marginTop:8}}>Communiqués officiels et publications</h2>
          </div>
          <a href="#/actualites" style={{display:'inline-flex', alignItems:'center', gap:6, color:'var(--blue)', fontWeight:500, fontSize:14}}>
            Toutes les actualités <Icon name="arrow-right" size={14}/>
          </a>
        </div>

        {/* filter pills */}
        <div style={{display:'flex', gap:8, marginBottom:24, flexWrap:'wrap'}}>
          {cats.map(c => (
            <button key={c} onClick={()=>setFilter(c)}
              style={{
                padding:'7px 14px', borderRadius:999, fontSize:13,
                background: filter===c ? 'var(--ink)' : 'white',
                color: filter===c ? 'white' : 'var(--text-2)',
                border:'1px solid ' + (filter===c ? 'var(--ink)' : 'var(--border)'),
                fontWeight:500,
              }}>
              {c}
            </button>
          ))}
        </div>

        <div style={{display:'grid', gridTemplateColumns:'2fr 1fr', gap:24}} className="news-grid">
          {/* Featured */}
          {items[0] && (
            <a href="#/actualites" className="card card-hoverable" style={{padding:0, overflow:'hidden', display:'flex', flexDirection:'column'}}>
              <div style={{position:'relative', aspectRatio:'16/9', background:`linear-gradient(135deg, ${items[0].color}, #102A5E)`, overflow:'hidden'}}>
                <svg viewBox="0 0 600 340" style={{position:'absolute', inset:0, width:'100%', height:'100%', opacity:0.4}}>
                  <defs>
                    <pattern id="g1" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(15)">
                      <rect width="2" height="40" fill="white" opacity="0.15"/>
                    </pattern>
                  </defs>
                  <rect width="600" height="340" fill="url(#g1)"/>
                  <circle cx="500" cy="80" r="120" fill="white" opacity="0.06"/>
                  <circle cx="120" cy="280" r="80" fill="white" opacity="0.06"/>
                </svg>
                <div style={{position:'absolute', top:20, left:20}}>
                  <span className="badge" style={{background:'rgba(255,255,255,0.15)', color:'white', backdropFilter:'blur(6px)'}}>À la une</span>
                </div>
                <div style={{position:'absolute', bottom:20, left:20, right:20, color:'white'}}>
                  <div style={{fontSize:12, opacity:0.85, marginBottom:8, display:'flex', gap:10, alignItems:'center'}}>
                    <span>{items[0].cat}</span>
                    <span style={{opacity:0.5}}>·</span>
                    <span>{new Date(items[0].date).toLocaleDateString('fr-FR', {day:'numeric', month:'long', year:'numeric'})}</span>
                  </div>
                </div>
              </div>
              <div style={{padding:24}}>
                <h3 style={{fontSize:22, lineHeight:1.25, marginBottom:10}}>{items[0].title}</h3>
                <p style={{fontSize:14.5, color:'var(--text-2)', lineHeight:1.55}}>{items[0].excerpt}</p>
                <div style={{marginTop:16, color:'var(--blue)', fontWeight:500, fontSize:14, display:'flex', alignItems:'center', gap:6}}>
                  Lire le communiqué <Icon name="arrow-right" size={14}/>
                </div>
              </div>
            </a>
          )}
          {/* Other items */}
          <div style={{display:'flex', flexDirection:'column', gap:12}}>
            {items.slice(1, 5).map(n => (
              <a key={n.id} href="#/actualites" className="card card-hoverable" style={{padding:18, display:'flex', flexDirection:'column', gap:8}}>
                <div style={{fontSize:11.5, color:'var(--text-3)', display:'flex', gap:10, alignItems:'center'}}>
                  <span style={{color:n.color, fontWeight:500, textTransform:'uppercase', letterSpacing:'0.06em'}}>{n.cat}</span>
                  <span style={{opacity:0.5}}>·</span>
                  <span>{new Date(n.date).toLocaleDateString('fr-FR', {day:'numeric', month:'short'})}</span>
                </div>
                <h4 style={{fontSize:15, lineHeight:1.35}}>{n.title}</h4>
              </a>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 880px) {
          .news-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};

// ============== Audience sections ==================
const Audiences = () => (
  <section className="section section-alt">
    <div className="container">
      <div style={{display:'flex', alignItems:'flex-end', justifyContent:'space-between', marginBottom:32, gap:16, flexWrap:'wrap'}}>
        <div>
          <div className="eyebrow">Services aux usagers</div>
          <h2 style={{marginTop:8, maxWidth:600}}>Le Trésor à votre service, quel que soit votre profil</h2>
        </div>
      </div>
      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(280px, 1fr))', gap:20}}>
        {SERVICES.map((s, i) => (
          <div key={i} className="card" style={{padding:28, background:'white', display:'flex', flexDirection:'column'}}>
            <div style={{width:44, height:44, borderRadius:10, background:'var(--blue-tint)', color:'var(--blue)', display:'flex', alignItems:'center', justifyContent:'center', marginBottom:18}}>
              <Icon name={s.icon} size={22}/>
            </div>
            <h3 style={{fontSize:17, marginBottom:14}}>{s.audience}</h3>
            <ul style={{listStyle:'none', padding:0, margin:0, display:'flex', flexDirection:'column', gap:9, fontSize:13.5, color:'var(--text-2)'}}>
              {s.items.slice(0,4).map((it, j) => (
                <li key={j} style={{display:'flex', gap:9, alignItems:'flex-start'}}>
                  <Icon name="check" size={14} style={{color:'var(--success)', marginTop:3, flexShrink:0}}/>
                  {it}
                </li>
              ))}
            </ul>
            <a href="#/services" style={{marginTop:'auto', paddingTop:20, color:'var(--blue)', fontWeight:500, fontSize:13.5, display:'inline-flex', alignItems:'center', gap:6}}>
              Voir tous les services <Icon name="arrow-right" size={13}/>
            </a>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ============== Suivi feature spotlight ==================
const SuiviSpotlight = () => (
  <section className="section">
    <div className="container">
      <div style={{display:'grid', gridTemplateColumns:'1fr 1.2fr', gap:'clamp(32px, 5vw, 64px)', alignItems:'center'}} className="spot-grid">
        <div>
          <div className="eyebrow">Fonctionnalité phare</div>
          <h2 style={{marginTop:8, fontSize:'clamp(28px, 3vw, 38px)'}}>Suivez l'état d'avancement de vos dossiers, en temps réel.</h2>
          <p className="lede" style={{marginTop:18}}>
            Plus besoin de se déplacer : consultez à tout moment le statut de votre dossier de paiement, depuis le dépôt jusqu'au virement bancaire. Notifications par SMS et email à chaque étape franchie.
          </p>
          <ul style={{listStyle:'none', padding:0, margin:'28px 0', display:'flex', flexDirection:'column', gap:14}}>
            {[
              { i: 'check-circle', t: 'Consultation 24h/24, 7j/7', d: 'Avec ou sans création de compte.' },
              { i: 'bell', t: 'Notifications automatiques', d: 'SMS et email à chaque changement d\'étape.' },
              { i: 'shield', t: 'Sécurité de niveau bancaire', d: 'Chiffrement TLS 1.3 et authentification OAuth 2.0.' },
            ].map((f, i) => (
              <li key={i} style={{display:'flex', gap:14, alignItems:'flex-start'}}>
                <div style={{width:36, height:36, borderRadius:8, background:'var(--blue-tint)', color:'var(--blue)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0}}>
                  <Icon name={f.i} size={18}/>
                </div>
                <div>
                  <div style={{fontWeight:600, fontSize:15, marginBottom:2}}>{f.t}</div>
                  <div style={{fontSize:13.5, color:'var(--text-2)'}}>{f.d}</div>
                </div>
              </li>
            ))}
          </ul>
          <div style={{display:'flex', gap:12, flexWrap:'wrap'}}>
            <a href="#/suivi" className="btn btn-accent btn-lg">Suivre un dossier <Icon name="arrow-right" size={16}/></a>
            <a href="#/suivi" className="btn btn-outline btn-lg">Créer un espace personnel</a>
          </div>
        </div>

        {/* Right: stepper preview */}
        <div className="card" style={{padding:'28px 28px 24px', boxShadow:'var(--shadow-md)', borderColor:'var(--border-strong)'}}>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20, paddingBottom:18, borderBottom:'1px solid var(--border)'}}>
            <div>
              <div style={{fontSize:12, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:'0.06em', fontWeight:500}}>Dossier</div>
              <div style={{fontFamily:'var(--font-mono)', fontWeight:600, fontSize:15, marginTop:2}}>TR-2026-005412</div>
            </div>
            <span className="badge badge-info"><span className="dot"></span> En cours</span>
          </div>

          <div style={{display:'flex', flexDirection:'column', gap:0}}>
            {[
              { l: 'Dépôt du dossier', d: '22 avril', done: true },
              { l: 'Enregistrement', d: '23 avril', done: true },
              { l: 'Vérification des pièces', d: '28 avril', done: true },
              { l: 'Ordonnancement', d: '8 mai (en cours)', done: true, current: true },
              { l: 'Contrôle et visa', d: 'à venir', done: false },
              { l: 'Mise en paiement', d: 'estimation : 28 mai', done: false },
              { l: 'Paiement effectué', d: '—', done: false },
            ].map((s, i, arr) => (
              <div key={i} style={{display:'flex', gap:14, position:'relative'}}>
                <div style={{position:'relative', display:'flex', flexDirection:'column', alignItems:'center'}}>
                  <div style={{
                    width:22, height:22, borderRadius:'50%',
                    background: s.current ? 'var(--blue)' : s.done ? 'var(--success)' : 'white',
                    border: '2px solid ' + (s.current ? 'var(--blue)' : s.done ? 'var(--success)' : 'var(--border-strong)'),
                    color:'white', display:'flex', alignItems:'center', justifyContent:'center',
                    flexShrink:0, zIndex:1,
                    boxShadow: s.current ? '0 0 0 4px rgba(24,86,219,0.18)' : 'none',
                  }}>
                    {s.done && !s.current && <Icon name="check" size={12}/>}
                    {s.current && <span style={{width:6, height:6, borderRadius:'50%', background:'white', animation:'pulse 1.6s ease-in-out infinite'}}></span>}
                  </div>
                  {i < arr.length-1 && (
                    <div style={{width:2, flex:1, background: s.done ? 'var(--success)' : 'var(--border)', marginTop:-1, marginBottom:-1, minHeight:24}}/>
                  )}
                </div>
                <div style={{paddingBottom: i === arr.length-1 ? 0 : 18, flex:1}}>
                  <div style={{fontSize:14, fontWeight: s.current ? 600 : 500, color: s.done ? 'var(--ink)' : 'var(--text-3)'}}>{s.l}</div>
                  <div style={{fontSize:12.5, color:'var(--text-3)', marginTop:2}}>{s.d}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{marginTop:18, padding:14, background:'var(--blue-tint)', borderRadius:8, fontSize:13, color:'var(--ink)', display:'flex', gap:10, alignItems:'flex-start'}}>
            <Icon name="info" size={16} style={{color:'var(--blue)', flexShrink:0, marginTop:1}}/>
            <span>Vous recevrez une notification dès que votre dossier sera mis en paiement.</span>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.3); }
        }
        @media (max-width: 900px) {
          .spot-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  </section>
);

// ============== Latest publications strip ==================
const PubStrip = () => (
  <section className="section section-tight">
    <div className="container">
      <div style={{display:'flex', alignItems:'flex-end', justifyContent:'space-between', marginBottom:24, gap:16, flexWrap:'wrap'}}>
        <div>
          <div className="eyebrow">Publications récentes</div>
          <h2 style={{marginTop:8, fontSize:28}}>Rapports & statistiques</h2>
        </div>
        <a href="#/publications" style={{display:'inline-flex', alignItems:'center', gap:6, color:'var(--blue)', fontWeight:500, fontSize:14}}>
          Bibliothèque complète <Icon name="arrow-right" size={14}/>
        </a>
      </div>
      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(260px, 1fr))', gap:14}}>
        {PUBLICATIONS.slice(0, 4).map(p => (
          <a key={p.id} href="#/publications" className="card card-hoverable" style={{padding:20, display:'flex', flexDirection:'column', gap:14}}>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
              <span className="badge badge-neutral">{p.type}</span>
              <span style={{fontSize:12, color:'var(--text-3)'}}>{p.period}</span>
            </div>
            <h4 style={{fontSize:15, lineHeight:1.35, color:'var(--ink)'}}>{p.title}</h4>
            <div style={{marginTop:'auto', paddingTop:12, borderTop:'1px solid var(--border)', display:'flex', justifyContent:'space-between', alignItems:'center', fontSize:12, color:'var(--text-3)'}}>
              <span>{p.pages} pages</span>
              <span style={{display:'flex', gap:6}}>
                {p.formats.map(f => <span key={f} style={{padding:'2px 6px', background:'var(--bg-alt)', borderRadius:4, fontFamily:'var(--font-mono)', fontSize:10.5}}>{f}</span>)}
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  </section>
);

// ============== Newsletter wrap ==================
const NewsletterSection = () => (
  <section style={{padding:'24px 0 80px'}}>
    <div className="container">
      <NewsletterInline/>
    </div>
  </section>
);

// ============== HOME PAGE ==================
const HomePage = () => (
  <>
    <Hero/>
    <QuickAccess/>
    <KeyNumbersBand/>
    <NewsBlock/>
    <SuiviSpotlight/>
    <Audiences/>
    <PubStrip/>
    <NewsletterSection/>
  </>
);

window.HomePage = HomePage;
