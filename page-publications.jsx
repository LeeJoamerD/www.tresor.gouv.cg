/* global React, Icon, PageHeader, PUBLICATIONS */

const { useState, useMemo } = React;

// ============== Data-viz block ==================
const BudgetChart = () => {
  // Stacked monthly execution data
  const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sept', 'Oct', 'Nov', 'Déc'];
  const recettes = [186, 198, 215, 207, 224, 232, 218, 226, 241, 238, 245, 257];
  const depenses = [165, 178, 192, 195, 208, 215, 212, 220, 228, 234, 238, 247];

  const max = 280;
  const W = 720, H = 280, padL = 50, padR = 16, padT = 20, padB = 36;
  const innerW = W - padL - padR, innerH = H - padT - padB;
  const xs = (i) => padL + (i + 0.5) * (innerW / months.length);
  const ys = (v) => padT + innerH - (v / max) * innerH;

  const rLine = recettes.map((v, i) => `${xs(i)},${ys(v)}`).join(' ');
  const dLine = depenses.map((v, i) => `${xs(i)},${ys(v)}`).join(' ');

  return (
    <div className="card" style={{padding:'28px clamp(20px, 3vw, 32px)'}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:24, flexWrap:'wrap', gap:14}}>
        <div>
          <div className="eyebrow">Exécution budgétaire 2025</div>
          <h3 style={{fontSize:18, marginTop:6}}>Recettes vs. dépenses (Mds FCFA)</h3>
        </div>
        <div style={{display:'flex', gap:18, fontSize:13}}>
          <span style={{display:'flex', alignItems:'center', gap:7}}><span style={{width:12, height:3, background:'var(--congo-green)', borderRadius:1}}/> Recettes</span>
          <span style={{display:'flex', alignItems:'center', gap:7}}><span style={{width:12, height:3, background:'var(--blue)', borderRadius:1}}/> Dépenses</span>
        </div>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{width:'100%', height:'auto'}}>
        {/* Grid */}
        {[0, 70, 140, 210, 280].map((v, i) => (
          <g key={i}>
            <line x1={padL} y1={ys(v)} x2={W-padR} y2={ys(v)} stroke="var(--border)" strokeWidth="1"/>
            <text x={padL - 8} y={ys(v) + 4} fontSize="11" textAnchor="end" fill="var(--text-3)">{v}</text>
          </g>
        ))}
        {/* Area under recettes */}
        <defs>
          <linearGradient id="recG" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--congo-green)" stopOpacity="0.18"/>
            <stop offset="100%" stopColor="var(--congo-green)" stopOpacity="0"/>
          </linearGradient>
          <linearGradient id="depG" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--blue)" stopOpacity="0.15"/>
            <stop offset="100%" stopColor="var(--blue)" stopOpacity="0"/>
          </linearGradient>
        </defs>
        <polygon points={`${padL},${ys(0)} ${rLine} ${W-padR},${ys(0)}`} fill="url(#recG)"/>
        <polygon points={`${padL},${ys(0)} ${dLine} ${W-padR},${ys(0)}`} fill="url(#depG)"/>
        {/* Lines */}
        <polyline points={dLine} fill="none" stroke="var(--blue)" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round"/>
        <polyline points={rLine} fill="none" stroke="var(--congo-green)" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round"/>
        {/* Points */}
        {recettes.map((v, i) => <circle key={`r${i}`} cx={xs(i)} cy={ys(v)} r="3" fill="white" stroke="var(--congo-green)" strokeWidth="2"/>)}
        {depenses.map((v, i) => <circle key={`d${i}`} cx={xs(i)} cy={ys(v)} r="3" fill="white" stroke="var(--blue)" strokeWidth="2"/>)}
        {/* X labels */}
        {months.map((m, i) => (
          <text key={m} x={xs(i)} y={H - 12} fontSize="11" textAnchor="middle" fill="var(--text-3)">{m}</text>
        ))}
      </svg>
    </div>
  );
};

// ============== Donut budget repartition ==================
const Donut = () => {
  const data = [
    { l: 'Salaires & pensions', v: 38, c: '#1F3D7A' },
    { l: 'Fonctionnement', v: 22, c: '#1856DB' },
    { l: 'Investissement', v: 19, c: '#00955F' },
    { l: 'Dette publique', v: 14, c: '#F7C928' },
    { l: 'Transferts', v: 7,  c: '#CE1126' },
  ];
  const r = 70, sr = 50, cx = 100, cy = 100;
  let offset = -90;
  const arcs = data.map((d, i) => {
    const ang = (d.v / 100) * 360;
    const start = offset, end = offset + ang;
    offset = end;
    const sa = start * Math.PI / 180, ea = end * Math.PI / 180;
    const x1 = cx + r * Math.cos(sa), y1 = cy + r * Math.sin(sa);
    const x2 = cx + r * Math.cos(ea), y2 = cy + r * Math.sin(ea);
    const xi1 = cx + sr * Math.cos(sa), yi1 = cy + sr * Math.sin(sa);
    const xi2 = cx + sr * Math.cos(ea), yi2 = cy + sr * Math.sin(ea);
    const large = ang > 180 ? 1 : 0;
    const path = `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} L ${xi2} ${yi2} A ${sr} ${sr} 0 ${large} 0 ${xi1} ${yi1} Z`;
    return { path, c: d.c };
  });
  return (
    <div className="card" style={{padding:'28px clamp(20px, 3vw, 32px)'}}>
      <div className="eyebrow">Répartition</div>
      <h3 style={{fontSize:18, marginTop:6, marginBottom:24}}>Dépenses 2025 par poste</h3>
      <div style={{display:'flex', alignItems:'center', gap:24, flexWrap:'wrap'}}>
        <svg viewBox="0 0 200 200" width="180" height="180" style={{flexShrink:0}}>
          {arcs.map((a, i) => <path key={i} d={a.path} fill={a.c}/>)}
          <text x="100" y="96" textAnchor="middle" fontSize="11" fill="var(--text-3)" fontWeight="500">Total 2025</text>
          <text x="100" y="116" textAnchor="middle" fontSize="20" fill="var(--ink)" fontWeight="600">2 152 Mds</text>
        </svg>
        <ul style={{listStyle:'none', padding:0, margin:0, display:'flex', flexDirection:'column', gap:11, flex:1, minWidth:180}}>
          {data.map((d, i) => (
            <li key={i} style={{display:'flex', alignItems:'center', gap:10, fontSize:13.5}}>
              <span style={{width:10, height:10, background:d.c, borderRadius:2, flexShrink:0}}/>
              <span style={{flex:1, color:'var(--text)'}}>{d.l}</span>
              <strong style={{color:'var(--ink)', fontVariantNumeric:'tabular-nums'}}>{d.v}%</strong>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

// ============== Trend cards ==================
const TrendCards = () => {
  const data = [
    { l: 'Solde budgétaire', v: '+335', u: 'Mds FCFA', delta: 'Excédent', c: 'var(--success)', dir: 'up' },
    { l: 'Dette publique / PIB', v: '46,2', u: '%', delta: '−2,4 pts', c: 'var(--success)', dir: 'down' },
    { l: 'Recettes pétrolières', v: '1 142', u: 'Mds FCFA', delta: '+11,2 %', c: 'var(--blue)', dir: 'up' },
    { l: 'Recettes non-pétrolières', v: '1 345', u: 'Mds FCFA', delta: '+6,8 %', c: 'var(--blue)', dir: 'up' },
  ];
  return (
    <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(180px, 1fr))', gap:14}}>
      {data.map((d, i) => (
        <div key={i} className="card" style={{padding:20}}>
          <div style={{fontSize:12.5, color:'var(--text-3)', marginBottom:12, fontWeight:500}}>{d.l}</div>
          <div style={{display:'flex', alignItems:'baseline', gap:6, marginBottom:8}}>
            <span style={{fontSize:24, fontWeight:600, letterSpacing:'-0.02em', color:'var(--ink)', fontVariantNumeric:'tabular-nums'}}>{d.v}</span>
            <span style={{fontSize:12, color:'var(--text-3)'}}>{d.u}</span>
          </div>
          <div style={{fontSize:12.5, color:d.c, fontWeight:500, display:'flex', alignItems:'center', gap:6}}>
            <svg width="10" height="10" viewBox="0 0 10 10"><path d={d.dir==='up' ? "M2 7l3-3 3 3" : "M2 3l3 3 3-3"} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
            {d.delta}
          </div>
        </div>
      ))}
    </div>
  );
};

// ============== PUBLICATIONS PAGE ==================
const PublicationsPage = () => {
  const [q, setQ] = useState('');
  const [type, setType] = useState('Tous');
  const [theme, setTheme] = useState('Tous');
  const [year, setYear] = useState('Toutes');

  const types = ['Tous', ...new Set(PUBLICATIONS.map(p => p.type))];
  const themes = ['Tous', ...new Set(PUBLICATIONS.map(p => p.theme))];
  const years = ['Toutes', '2026', '2025', '2024'];

  const filtered = useMemo(() => {
    return PUBLICATIONS.filter(p => {
      if (q && !p.title.toLowerCase().includes(q.toLowerCase()) && !p.theme.toLowerCase().includes(q.toLowerCase())) return false;
      if (type !== 'Tous' && p.type !== type) return false;
      if (theme !== 'Tous' && p.theme !== theme) return false;
      if (year !== 'Toutes' && !p.date.startsWith(year)) return false;
      return true;
    });
  }, [q, type, theme, year]);

  return (
    <>
      <PageHeader
        eyebrow="Bibliothèque officielle"
        title="Publications et statistiques"
        lede="Rapports d'exécution budgétaire, bulletins statistiques, études économiques, tableaux de bord et comptes de gestion. Tout est librement téléchargeable en formats ouverts."
        breadcrumb={['Publications']}
      />

      {/* Data viz block */}
      <section style={{padding:'48px 0 24px'}}>
        <div className="container">
          <div style={{display:'grid', gridTemplateColumns:'1.5fr 1fr', gap:20, marginBottom:20}} className="dv-grid">
            <BudgetChart/>
            <Donut/>
          </div>
          <TrendCards/>
        </div>
      </section>

      {/* Search + filters + table */}
      <section className="section section-tight section-alt" style={{paddingTop:24}}>
        <div className="container">
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:24, gap:16, flexWrap:'wrap'}}>
            <div>
              <h2 style={{fontSize:28}}>Bibliothèque documentaire</h2>
              <p style={{color:'var(--text-2)', marginTop:6, fontSize:14.5}}>{filtered.length} document{filtered.length>1?'s':''} disponible{filtered.length>1?'s':''}</p>
            </div>
            <div style={{display:'flex', gap:8}}>
              <button className="btn btn-outline btn-sm"><Icon name="download" size={14}/> Exporter la liste</button>
              <button className="btn btn-outline btn-sm"><Icon name="external" size={14}/> Données ouvertes</button>
            </div>
          </div>

          {/* Search */}
          <div className="card" style={{padding:'14px 18px', marginBottom:14, display:'flex', alignItems:'center', gap:12}}>
            <Icon name="search" size={18} style={{color:'var(--text-3)'}}/>
            <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Rechercher dans les publications (ex. recettes, dette, conjoncture…)" style={{flex:1, border:'none', outline:'none', fontSize:15, background:'transparent'}}/>
            {q && <button className="icon-btn" onClick={()=>setQ('')} style={{width:30, height:30}}><Icon name="close" size={14}/></button>}
          </div>

          {/* Filters */}
          <div style={{display:'flex', gap:10, marginBottom:24, flexWrap:'wrap'}}>
            <FilterPill label="Type" value={type} options={types} onChange={setType}/>
            <FilterPill label="Thème" value={theme} options={themes} onChange={setTheme}/>
            <FilterPill label="Année" value={year} options={years} onChange={setYear}/>
            {(type !== 'Tous' || theme !== 'Tous' || year !== 'Toutes' || q) && (
              <button className="btn btn-ghost btn-sm" onClick={()=>{setType('Tous'); setTheme('Tous'); setYear('Toutes'); setQ('');}}>
                <Icon name="close" size={13}/> Réinitialiser
              </button>
            )}
          </div>

          {/* Results */}
          <div style={{display:'flex', flexDirection:'column', gap:10}}>
            {filtered.map(p => (
              <div key={p.id} className="card card-hoverable" style={{padding:'18px 22px', display:'grid', gridTemplateColumns:'auto 1fr auto auto', gap:20, alignItems:'center'}} >
                <div style={{width:46, height:54, borderRadius:6, background:'linear-gradient(135deg, var(--ink-2), var(--ink))', color:'white', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', flexShrink:0, position:'relative', overflow:'hidden'}}>
                  <Icon name="file" size={18}/>
                  <span style={{fontSize:9, marginTop:2, fontWeight:600, letterSpacing:'0.06em'}}>{p.formats[0]}</span>
                  <span style={{position:'absolute', top:0, right:0, width:10, height:10, background:'var(--ink-3)', clipPath:'polygon(0 0, 100% 100%, 100% 0)'}}/>
                </div>
                <div style={{minWidth:0}}>
                  <div style={{display:'flex', gap:8, alignItems:'center', marginBottom:4, flexWrap:'wrap'}}>
                    <span className="badge badge-info">{p.type}</span>
                    <span style={{fontSize:12, color:'var(--text-3)'}}>{p.theme} · {p.period}</span>
                  </div>
                  <div style={{fontSize:15, fontWeight:500, color:'var(--ink)', lineHeight:1.4}}>{p.title}</div>
                  <div style={{fontSize:12.5, color:'var(--text-3)', marginTop:4}}>
                    Publié le {new Date(p.date).toLocaleDateString('fr-FR', {day:'numeric', month:'long', year:'numeric'})} · {p.pages} pages
                  </div>
                </div>
                <div style={{display:'flex', gap:4}} className="pub-formats">
                  {p.formats.map(f => (
                    <span key={f} style={{padding:'3px 8px', background:'var(--bg-alt)', border:'1px solid var(--border)', borderRadius:4, fontFamily:'var(--font-mono)', fontSize:10.5, fontWeight:600, color:'var(--text-2)'}}>{f}</span>
                  ))}
                </div>
                <button className="btn btn-outline btn-sm pub-dl">
                  <Icon name="download" size={14}/> Télécharger
                </button>
              </div>
            ))}
            {filtered.length === 0 && (
              <div className="card" style={{padding:48, textAlign:'center'}}>
                <Icon name="doc-search" size={32} style={{color:'var(--text-3)', margin:'0 auto 14px'}}/>
                <div style={{fontWeight:600, marginBottom:6}}>Aucune publication ne correspond à votre recherche</div>
                <div style={{fontSize:13.5, color:'var(--text-2)'}}>Essayez avec d'autres mots-clés ou réinitialisez les filtres.</div>
              </div>
            )}
          </div>
        </div>
        <style>{`
          @media (max-width: 980px) {
            .dv-grid { grid-template-columns: 1fr !important; }
          }
          @media (max-width: 720px) {
            .pub-formats { display: none; }
          }
          @media (max-width: 520px) {
            .pub-dl span { display: none; }
          }
        `}</style>
      </section>
    </>
  );
};

// ============== Filter pill component ==================
const FilterPill = ({ label, value, options, onChange }) => {
  const [open, setOpen] = useState(false);
  return (
    <div style={{position:'relative'}}>
      <button onClick={()=>setOpen(o=>!o)} className="btn btn-outline btn-sm" style={{background: value !== options[0] ? 'var(--blue-tint)' : 'white', borderColor: value !== options[0] ? 'var(--blue)' : 'var(--border-strong)', color: value !== options[0] ? 'var(--blue)' : 'var(--ink)'}}>
        <span style={{color:'var(--text-3)'}}>{label}:</span> <strong>{value}</strong> <Icon name="chevron-down" size={13}/>
      </button>
      {open && (
        <>
          <div onClick={()=>setOpen(false)} style={{position:'fixed', inset:0, zIndex:10}}/>
          <div className="card" style={{position:'absolute', top:'calc(100% + 6px)', left:0, padding:6, minWidth:200, zIndex:11, boxShadow:'var(--shadow-lg)'}}>
            {options.map(o => (
              <button key={o} onClick={()=>{onChange(o); setOpen(false);}}
                style={{
                  width:'100%', textAlign:'left', padding:'8px 12px', borderRadius:6,
                  background: value===o ? 'var(--blue-tint)' : 'transparent',
                  color: value===o ? 'var(--blue)' : 'var(--text)',
                  fontWeight: value===o ? 600 : 400, fontSize:13.5,
                  border:'none', cursor:'pointer',
                }}
                onMouseEnter={(e)=>{if(value!==o)e.currentTarget.style.background='var(--bg-alt)';}}
                onMouseLeave={(e)=>{if(value!==o)e.currentTarget.style.background='transparent';}}
              >
                {o}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

window.PublicationsPage = PublicationsPage;
