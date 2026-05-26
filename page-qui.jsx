/* global React, Icon, PageHeader, DIRECTIONS, PROVINCES */

const { useState } = React;

// ============== Map of Congo ==================
const CongoMap = () => {
  const [hover, setHover] = useState(null);
  return (
    <div className="card" style={{padding:'28px clamp(20px, 3vw, 32px)', position:'relative'}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:20, gap:12, flexWrap:'wrap'}}>
        <div>
          <div className="eyebrow">Présence territoriale</div>
          <h3 style={{fontSize:18, marginTop:6}}>Trésoreries provinciales</h3>
        </div>
        <div style={{display:'flex', gap:14, fontSize:12.5, color:'var(--text-2)'}}>
          <span style={{display:'flex', alignItems:'center', gap:5}}><span style={{width:10, height:10, borderRadius:'50%', background:'var(--congo-red)'}}/> Siège</span>
          <span style={{display:'flex', alignItems:'center', gap:5}}><span style={{width:8, height:8, borderRadius:'50%', background:'var(--blue)'}}/> Régionales</span>
        </div>
      </div>
      <div style={{display:'grid', gridTemplateColumns:'1.4fr 1fr', gap:24, alignItems:'flex-start'}} className="map-grid">
        <svg viewBox="0 0 100 110" style={{width:'100%', height:'auto', background:'var(--bg-alt)', borderRadius:8}}>
          {/* Congo silhouette (approximate) */}
          <path d="M 58 8 L 70 10 L 76 14 L 82 22 L 86 32 L 84 42 L 78 48 L 72 52 L 70 58 L 72 64 L 70 70 L 66 74 L 62 80 L 60 84 L 56 86 L 50 88 L 46 86 L 44 82 L 42 78 L 38 76 L 36 78 L 32 82 L 30 86 L 28 90 L 26 88 L 28 84 L 32 78 L 36 72 L 40 66 L 44 60 L 46 54 L 44 50 L 46 44 L 50 38 L 48 30 L 50 22 L 54 14 Z"
            fill="white" stroke="var(--border-strong)" strokeWidth="0.4"/>
          {/* Cities */}
          {PROVINCES.map((p, i) => (
            <g key={p.name} onMouseEnter={()=>setHover(p.name)} onMouseLeave={()=>setHover(null)} style={{cursor:'pointer'}}>
              <circle cx={p.x} cy={p.y} r={hover===p.name ? 2.4 : 1.8} fill={p.type==='siège' ? 'var(--congo-red)' : 'var(--blue)'} opacity="0.25"/>
              <circle cx={p.x} cy={p.y} r={p.type==='siège' ? 1.4 : 1.0} fill={p.type==='siège' ? 'var(--congo-red)' : 'var(--blue)'}/>
              {(hover === p.name || p.type === 'siège') && (
                <text x={p.x + 2.4} y={p.y + 1.2} fontSize="2.5" fill="var(--ink)" fontWeight={p.type==='siège' ? 600 : 500}>{p.name}</text>
              )}
            </g>
          ))}
          {/* Flag corner */}
          <rect x="2" y="2" width="6" height="3" fill="var(--congo-green)"/>
          <rect x="2" y="5" width="6" height="3" fill="var(--congo-yellow)"/>
          <rect x="2" y="8" width="6" height="3" fill="var(--congo-red)"/>
        </svg>
        <div>
          <div style={{fontSize:13, color:'var(--text-2)', lineHeight:1.6, marginBottom:14}}>
            La DGTCP dispose d'une <strong>trésorerie principale à Brazzaville</strong> et de <strong>{PROVINCES.length - 1} trésoreries régionales</strong> couvrant l'ensemble des départements de la République du Congo.
          </div>
          <div style={{maxHeight:220, overflowY:'auto', paddingRight:6}}>
            {PROVINCES.map((p, i) => (
              <div key={i}
                onMouseEnter={()=>setHover(p.name)} onMouseLeave={()=>setHover(null)}
                style={{padding:'9px 10px', borderRadius:6, fontSize:13, display:'flex', justifyContent:'space-between', alignItems:'center', cursor:'pointer', background: hover === p.name ? 'var(--blue-tint)' : 'transparent'}}>
                <span style={{display:'flex', alignItems:'center', gap:8}}>
                  <span style={{width:6, height:6, borderRadius:'50%', background: p.type==='siège' ? 'var(--congo-red)' : 'var(--blue)'}}/>
                  <strong>{p.name}</strong>
                </span>
                <span style={{fontSize:11, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:'0.06em'}}>{p.type === 'siège' ? 'Siège' : 'Régionale'}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media (max-width: 760px) { .map-grid { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
};

// ============== Org chart ==================
const Orgchart = () => (
  <div className="card" style={{padding:'32px clamp(20px, 3vw, 36px)'}}>
    <div className="eyebrow">Organigramme</div>
    <h3 style={{fontSize:18, marginTop:6, marginBottom:28}}>Les directions du Trésor Public</h3>

    {/* DG node */}
    <div style={{display:'flex', flexDirection:'column', alignItems:'center'}}>
      <div style={{padding:'14px 22px', background:'var(--ink)', color:'white', borderRadius:10, textAlign:'center'}}>
        <div style={{fontSize:11, opacity:0.7, textTransform:'uppercase', letterSpacing:'0.08em', fontWeight:500}}>Direction Générale</div>
        <div style={{fontSize:15, fontWeight:600, marginTop:2}}>Directeur Général du Trésor</div>
      </div>
      <div style={{width:2, height:24, background:'var(--border-strong)'}}/>
      <div style={{width:'100%', height:2, background:'var(--border-strong)', maxWidth: '90%'}}/>
    </div>

    {/* Directions grid */}
    <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(220px, 1fr))', gap:14, marginTop:-1}}>
      {DIRECTIONS.map((d, i) => (
        <div key={i} style={{display:'flex', flexDirection:'column', alignItems:'center'}}>
          <div style={{width:2, height:24, background:'var(--border-strong)'}}/>
          <div className="card card-hoverable" style={{padding:18, width:'100%', textAlign:'left'}}>
            <div style={{display:'flex', alignItems:'center', gap:10, marginBottom:8}}>
              <span style={{padding:'2px 8px', background:'var(--blue-tint)', color:'var(--blue)', fontSize:10.5, fontWeight:600, borderRadius:4, fontFamily:'var(--font-mono)', letterSpacing:'0.06em'}}>{d.code}</span>
              <span style={{fontSize:11, color:'var(--text-3)'}}>{d.staff} agents</span>
            </div>
            <div style={{fontSize:14.5, fontWeight:600, color:'var(--ink)', marginBottom:6, lineHeight:1.3}}>{d.name}</div>
            <div style={{fontSize:12.5, color:'var(--text-2)', lineHeight:1.5}}>{d.mission}</div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// ============== DG message ==================
const DGMessage = () => (
  <section className="section section-tight">
    <div className="container">
      <div style={{display:'grid', gridTemplateColumns:'1fr 1.6fr', gap:'clamp(32px, 5vw, 64px)', alignItems:'center'}} className="dg-grid">
        <div style={{position:'relative', aspectRatio:'4/5', borderRadius:'var(--radius-lg)', overflow:'hidden', background:'linear-gradient(135deg, var(--ink), var(--ink-3))'}}>
          {/* Portrait placeholder */}
          <svg viewBox="0 0 200 250" style={{width:'100%', height:'100%'}}>
            <defs>
              <linearGradient id="pg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1F3D7A"/><stop offset="100%" stopColor="#0A1B3D"/>
              </linearGradient>
            </defs>
            <rect width="200" height="250" fill="url(#pg)"/>
            <circle cx="100" cy="90" r="42" fill="#E5C9A0" opacity="0.9"/>
            <path d="M 40 250 Q 40 165 100 165 Q 160 165 160 250 Z" fill="#2A4A8C"/>
            <path d="M 75 145 Q 100 158 125 145 L 125 175 Q 100 185 75 175 Z" fill="#F4D8B0"/>
            <path d="M 60 175 L 140 175 L 140 250 L 60 250 Z" fill="#1F3D7A"/>
            <path d="M 90 188 L 110 188 L 100 250 Z" fill="white"/>
            <rect x="96" y="188" width="8" height="62" fill="#0A1B3D"/>
            {/* tricolor pin */}
            <rect x="78" y="195" width="12" height="3" fill="#00955F"/>
            <rect x="78" y="198" width="12" height="3" fill="#F7C928"/>
            <rect x="78" y="201" width="12" height="3" fill="#CE1126"/>
          </svg>
          <div style={{position:'absolute', bottom:16, left:16, right:16, color:'white'}}>
            <div style={{fontSize:11, opacity:0.75, textTransform:'uppercase', letterSpacing:'0.08em'}}>Directeur Général</div>
            <div style={{fontSize:18, fontWeight:600, marginTop:2}}>M. Modeste Obondo</div>
          </div>
        </div>
        <div>
          <div className="eyebrow">Mot du Directeur Général</div>
          <h2 style={{marginTop:10, marginBottom:24, fontSize:'clamp(24px, 2.8vw, 32px)'}}>« Servir avec rigueur, transparence et célérité. »</h2>
          <div style={{fontSize:15.5, lineHeight:1.7, color:'var(--text-2)', display:'flex', flexDirection:'column', gap:14}}>
            <p>Le Trésor Public est au cœur du contrat de confiance qui lie l'État à ses citoyens, à ses agents et à ses partenaires économiques. À ce titre, nous portons une exigence quotidienne d'efficacité et de transparence dans la gestion des deniers publics.</p>
            <p>Ce nouveau portail s'inscrit dans la <strong style={{color:'var(--ink)'}}>stratégie nationale de modernisation</strong> de l'administration financière. Il vise à mettre fin aux files d'attente et aux déplacements inutiles, en plaçant l'information à portée de clic.</p>
            <p>Suivre un dossier de paiement, consulter une circulaire ou télécharger un rapport doit pouvoir se faire en quelques secondes, depuis Brazzaville, Pointe-Noire ou Ouesso. C'est l'engagement que nous prenons.</p>
          </div>
          <button className="btn btn-outline" style={{marginTop:24}}>
            <Icon name="file" size={15}/> Lire la lettre complète
          </button>
        </div>
      </div>
      <style>{`@media (max-width: 800px){ .dg-grid { grid-template-columns: 1fr !important; max-width: 480px; margin: 0 auto; } }`}</style>
    </div>
  </section>
);

// ============== QUI SOMMES-NOUS PAGE ==================
const QuiPage = () => (
  <>
    <PageHeader
      eyebrow="L'institution"
      title="Qui sommes-nous ?"
      lede="La Direction Générale du Trésor et de la Comptabilité Publique (DGTCP) est l'institution centrale de la gestion des finances publiques de la République du Congo. Sa mission : recouvrer, payer, comptabiliser, sécuriser."
      breadcrumb={['L\'institution', 'Qui sommes-nous']}
    />

    {/* Mission stats */}
    <section style={{padding:'48px 0 24px'}}>
      <div className="container">
        <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(220px, 1fr))', gap:14}}>
          {[
            { n: '610', l: 'Agents sur tout le territoire', i: 'user' },
            { n: '11', l: 'Trésoreries provinciales', i: 'pin' },
            { n: '6', l: 'Directions techniques', i: 'building' },
            { n: '1948', l: 'Année de création', i: 'shield' },
          ].map((s, i) => (
            <div key={i} className="card" style={{padding:24}}>
              <div style={{display:'flex', alignItems:'center', gap:12, marginBottom:12}}>
                <Icon name={s.i} size={18} style={{color:'var(--blue)'}}/>
                <div style={{fontSize:12.5, color:'var(--text-3)', fontWeight:500}}>Chiffre clé</div>
              </div>
              <div style={{fontSize:32, fontWeight:600, letterSpacing:'-0.025em', color:'var(--ink)', fontVariantNumeric:'tabular-nums'}}>{s.n}</div>
              <div style={{fontSize:13.5, color:'var(--text-2)', marginTop:4}}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <DGMessage/>

    {/* Missions */}
    <section className="section section-alt section-tight">
      <div className="container">
        <div className="eyebrow">Nos missions</div>
        <h2 style={{marginTop:8, marginBottom:32, maxWidth:680}}>Quatre missions au service de l'État et des citoyens</h2>
        <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(240px, 1fr))', gap:16}}>
          {[
            { i: 'chart',    t: 'Recouvrer', d: 'Collecter les recettes fiscales et non fiscales de l\'État.' },
            { i: 'mail',     t: 'Payer',     d: 'Exécuter les dépenses publiques avec célérité et conformité.' },
            { i: 'file',     t: 'Comptabiliser', d: 'Tenir la comptabilité de l\'État et rendre compte de sa gestion.' },
            { i: 'shield',   t: 'Sécuriser', d: 'Gérer la trésorerie de l\'État et la dette publique.' },
          ].map((m, i) => (
            <div key={i} className="card" style={{padding:24, background:'white'}}>
              <div style={{width:48, height:48, borderRadius:12, background:'var(--blue-tint)', color:'var(--blue)', display:'flex', alignItems:'center', justifyContent:'center', marginBottom:18}}>
                <Icon name={m.i} size={22}/>
              </div>
              <h3 style={{fontSize:18, marginBottom:8}}>{m.t}</h3>
              <p style={{fontSize:13.5, color:'var(--text-2)', lineHeight:1.55}}>{m.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section section-tight">
      <div className="container">
        <Orgchart/>
      </div>
    </section>

    <section className="section section-tight">
      <div className="container">
        <CongoMap/>
      </div>
    </section>

    {/* Partners */}
    <section className="section section-tight section-alt">
      <div className="container">
        <div className="eyebrow">Partenaires institutionnels</div>
        <h2 style={{marginTop:8, marginBottom:28, fontSize:28}}>Coopération financière internationale</h2>
        <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(160px, 1fr))', gap:14}}>
          {[
            { abbr:'BEAC', n:'Banque des États de l\'Afrique Centrale' },
            { abbr:'CEMAC', n:'Communauté Économique et Monétaire de l\'Afrique Centrale' },
            { abbr:'FMI', n:'Fonds Monétaire International' },
            { abbr:'BM', n:'Banque Mondiale' },
            { abbr:'BAD', n:'Banque Africaine de Développement' },
            { abbr:'AFD', n:'Agence Française de Développement' },
          ].map((p, i) => (
            <div key={i} className="card" style={{padding:'20px', textAlign:'center', background:'white'}}>
              <div style={{fontSize:22, fontWeight:700, color:'var(--ink)', letterSpacing:'-0.01em', marginBottom:8, fontFamily:'var(--font-serif)'}}>{p.abbr}</div>
              <div style={{fontSize:11.5, color:'var(--text-3)', lineHeight:1.4}}>{p.n}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </>
);

window.QuiPage = QuiPage;
