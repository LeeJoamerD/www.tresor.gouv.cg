/* global React, Icon, PageHeader, DOSSIERS, NOTIFS */

const { useState, useEffect } = React;

// ============== Stepper component ==================
const Stepper = ({ historique, rejected = false }) => (
  <div style={{display:'flex', flexDirection:'column'}}>
    {historique.map((s, i, arr) => (
      <div key={i} style={{display:'flex', gap:16, position:'relative'}}>
        <div style={{position:'relative', display:'flex', flexDirection:'column', alignItems:'center'}}>
          <div style={{
            width:28, height:28, borderRadius:'50%',
            background: s.error ? 'var(--danger)' : s.current ? 'var(--blue)' : s.done ? 'var(--success)' : 'white',
            border: '2px solid ' + (s.error ? 'var(--danger)' : s.current ? 'var(--blue)' : s.done ? 'var(--success)' : 'var(--border-strong)'),
            color: 'white', display:'flex', alignItems:'center', justifyContent:'center',
            flexShrink:0, zIndex:1, fontSize:12, fontWeight:600,
            boxShadow: s.current ? '0 0 0 5px rgba(24,86,219,0.18)' : s.error ? '0 0 0 5px rgba(206,17,38,0.15)' : 'none',
          }}>
            {s.error ? <Icon name="close" size={14}/> :
             s.current ? <span style={{width:8, height:8, borderRadius:'50%', background:'white', animation:'pulse 1.6s ease-in-out infinite'}}></span> :
             s.done ? <Icon name="check" size={14}/> : (i+1)}
          </div>
          {i < arr.length-1 && (
            <div style={{width:2, flex:1, background: s.done && !s.error ? 'var(--success)' : 'var(--border)', minHeight:36}}/>
          )}
        </div>
        <div style={{paddingBottom: i === arr.length-1 ? 0 : 22, flex:1, paddingTop: 3}}>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', gap:12, flexWrap:'wrap'}}>
            <div style={{fontSize:15, fontWeight: s.current ? 600 : 500, color: s.done || s.error ? 'var(--ink)' : 'var(--text-3)'}}>
              {s.step}
              {s.current && !s.error && <span className="badge badge-info" style={{marginLeft:10, verticalAlign:'middle'}}>En cours</span>}
              {s.error && <span className="badge badge-danger" style={{marginLeft:10, verticalAlign:'middle'}}>Action requise</span>}
            </div>
            <div style={{fontSize:13, color:'var(--text-3)', fontVariantNumeric:'tabular-nums'}}>
              {s.date !== '—' ? new Date(s.date).toLocaleDateString('fr-FR', {day:'numeric', month:'short', year:'numeric'}) : '—'}
            </div>
          </div>
          {s.who !== '—' && (
            <div style={{fontSize:12.5, color:'var(--text-3)', marginTop:4}}>{s.who}</div>
          )}
        </div>
      </div>
    ))}
  </div>
);

// ============== Dossier detail view ==================
const DossierDetail = ({ dossier, onBack }) => {
  const statusMap = {
    info: { badge: 'badge-info', label: 'En cours de traitement' },
    success: { badge: 'badge-success', label: 'Payé' },
    danger: { badge: 'badge-danger', label: 'Rejeté' },
  };
  const st = statusMap[dossier.statutType];

  return (
    <div>
      {onBack && (
        <button className="btn btn-ghost btn-sm" onClick={onBack} style={{marginBottom:16}}>
          <Icon name="chevron-right" size={14} style={{transform:'rotate(180deg)'}}/> Retour à la liste
        </button>
      )}

      <div className="card" style={{padding:'28px clamp(24px, 4vw, 36px)', marginBottom:20}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', gap:20, flexWrap:'wrap', paddingBottom:24, borderBottom:'1px solid var(--border)'}}>
          <div>
            <div style={{fontSize:12, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:'0.08em', fontWeight:500, marginBottom:6}}>Numéro de référence</div>
            <div style={{fontFamily:'var(--font-mono)', fontWeight:600, fontSize:22, color:'var(--ink)'}}>{dossier.ref}</div>
            <div style={{fontSize:15, color:'var(--text-2)', marginTop:6}}>{dossier.nature}</div>
          </div>
          <span className={`badge ${st.badge}`} style={{fontSize:13, padding:'6px 14px'}}>
            <span className="dot"></span> {st.label}
          </span>
        </div>

        <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(180px, 1fr))', gap:24, padding:'24px 0', borderBottom:'1px solid var(--border)'}}>
          {[
            { l: 'Bénéficiaire', v: dossier.fournisseur },
            { l: 'Montant', v: dossier.montant },
            { l: 'Date de réception', v: new Date(dossier.depot).toLocaleDateString('fr-FR', {day:'numeric', month:'long', year:'numeric'}) },
            { l: 'Direction responsable', v: dossier.direction },
            { l: 'Paiement prévisionnel', v: dossier.estimation === '—' ? '—' : new Date(dossier.estimation).toLocaleDateString('fr-FR', {day:'numeric', month:'long', year:'numeric'}) },
          ].map((f, i) => (
            <div key={i}>
              <div style={{fontSize:12, color:'var(--text-3)', marginBottom:6, fontWeight:500}}>{f.l}</div>
              <div style={{fontSize:14.5, color:'var(--ink)', fontWeight:500}}>{f.v}</div>
            </div>
          ))}
        </div>

        {dossier.motifRejet && (
          <div style={{margin:'24px 0 0', padding:16, background:'var(--danger-bg)', border:'1px solid #F4C8C8', borderRadius:8, display:'flex', gap:12, alignItems:'flex-start'}}>
            <Icon name="alert" size={20} style={{color:'var(--danger)', flexShrink:0, marginTop:1}}/>
            <div>
              <div style={{fontWeight:600, color:'var(--danger)', marginBottom:4}}>Motif de rejet</div>
              <div style={{fontSize:14, color:'var(--text)'}}>{dossier.motifRejet}</div>
              <button className="btn btn-outline btn-sm" style={{marginTop:12, borderColor:'var(--danger)', color:'var(--danger)'}}>
                Compléter le dossier <Icon name="arrow-right" size={13}/>
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="card" style={{padding:'28px clamp(24px, 4vw, 36px)'}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:24, flexWrap:'wrap', gap:12}}>
          <h3 style={{fontSize:17}}>Circuit de traitement</h3>
          <div style={{display:'flex', gap:14, fontSize:12.5, color:'var(--text-3)'}}>
            <span style={{display:'flex', alignItems:'center', gap:5}}><span style={{width:8, height:8, borderRadius:'50%', background:'var(--success)'}}></span> Terminé</span>
            <span style={{display:'flex', alignItems:'center', gap:5}}><span style={{width:8, height:8, borderRadius:'50%', background:'var(--blue)'}}></span> En cours</span>
            <span style={{display:'flex', alignItems:'center', gap:5}}><span style={{width:8, height:8, borderRadius:'50%', border:'2px solid var(--border-strong)'}}></span> À venir</span>
          </div>
        </div>
        <Stepper historique={dossier.historique}/>

        <div style={{marginTop:32, padding:18, background:'var(--bg-alt)', borderRadius:8, display:'flex', gap:14, alignItems:'flex-start'}}>
          <Icon name="bell" size={18} style={{color:'var(--blue)', flexShrink:0, marginTop:2}}/>
          <div style={{flex:1}}>
            <div style={{fontWeight:600, fontSize:14, marginBottom:4}}>Activer les notifications</div>
            <div style={{fontSize:13, color:'var(--text-2)'}}>Recevez un SMS et un email à chaque changement d'étape de votre dossier.</div>
          </div>
          <button className="btn btn-outline btn-sm">Activer</button>
        </div>
      </div>
    </div>
  );
};

// ============== Public lookup form ==================
const PublicLookup = ({ onResult }) => {
  const [ref, setRef] = useState(window.__suiviPrefill || '');
  const [captcha, setCaptcha] = useState('');
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (window.__suiviPrefill) {
      delete window.__suiviPrefill;
      // Auto-submit if prefilled
      setTimeout(() => submitAuto(), 100);
    }
  }, []);

  const submitAuto = () => {
    const found = DOSSIERS.find(d => d.ref.toUpperCase() === ref.toUpperCase().trim());
    if (found) onResult(found);
  };

  const submit = (e) => {
    e.preventDefault();
    setErr('');
    if (!ref.trim()) { setErr('Veuillez saisir un numéro de référence.'); return; }
    if (captcha !== '7') { setErr('Code de sécurité incorrect.'); return; }
    setLoading(true);
    setTimeout(() => {
      const found = DOSSIERS.find(d => d.ref.toUpperCase() === ref.toUpperCase().trim());
      setLoading(false);
      if (found) {
        onResult(found);
      } else {
        setErr('Aucun dossier trouvé avec cette référence. Vérifiez votre saisie.');
      }
    }, 700);
  };

  return (
    <div className="card" style={{padding:'clamp(28px, 4vw, 40px)', maxWidth:560, margin:'0 auto', boxShadow:'var(--shadow-md)'}}>
      <div style={{display:'flex', alignItems:'center', gap:12, marginBottom:24}}>
        <div style={{width:44, height:44, borderRadius:10, background:'var(--blue-tint)', color:'var(--blue)', display:'flex', alignItems:'center', justifyContent:'center'}}>
          <Icon name="doc-search" size={22}/>
        </div>
        <div>
          <h3 style={{fontSize:18}}>Consultation rapide</h3>
          <p style={{fontSize:13, color:'var(--text-3)', marginTop:2}}>Sans création de compte</p>
        </div>
      </div>

      <form onSubmit={submit} style={{display:'flex', flexDirection:'column', gap:16}}>
        <div>
          <label className="field-label">Numéro de référence du dossier</label>
          <input className="input" placeholder="ex. TR-2026-005412" value={ref} onChange={e=>setRef(e.target.value)} style={{fontFamily:'var(--font-mono)'}}/>
          <div className="field-help">Indiqué sur votre récépissé de dépôt ou votre notification SMS.</div>
        </div>
        <div>
          <label className="field-label">Code de sécurité</label>
          <div style={{display:'flex', gap:12, alignItems:'center'}}>
            <div style={{
              padding:'10px 18px', background:'var(--bg-alt)', borderRadius:8, border:'1px solid var(--border)',
              fontFamily:'var(--font-mono)', fontSize:18, letterSpacing:'0.4em', fontWeight:600,
              textDecoration:'line-through', textDecorationColor:'var(--text-3)',
              userSelect:'none',
              background:'repeating-linear-gradient(45deg, var(--bg-alt) 0 8px, white 8px 9px)',
            }}>
              <span style={{textDecoration:'line-through wavy var(--text-3)'}}>4 + 3</span>
            </div>
            <input className="input" placeholder="Résultat" value={captcha} onChange={e=>setCaptcha(e.target.value)} style={{maxWidth:130}}/>
          </div>
        </div>

        {err && (
          <div style={{padding:12, background:'var(--danger-bg)', color:'var(--danger)', borderRadius:8, fontSize:13.5, display:'flex', gap:10, alignItems:'flex-start'}}>
            <Icon name="alert" size={16}/> {err}
          </div>
        )}

        <button type="submit" className="btn btn-accent btn-lg" disabled={loading}>
          {loading ? 'Recherche en cours…' : <>Consulter mon dossier <Icon name="arrow-right" size={16}/></>}
        </button>

        <div style={{marginTop:8, padding:14, background:'var(--blue-tint)', borderRadius:8, fontSize:13, color:'var(--ink)', display:'flex', gap:10, alignItems:'flex-start'}}>
          <Icon name="info" size={16} style={{color:'var(--blue)', flexShrink:0, marginTop:1}}/>
          <span>
            <strong>Astuce :</strong> Essayez avec une référence de démonstration : <code style={{fontFamily:'var(--font-mono)', background:'white', padding:'1px 6px', borderRadius:4}}>TR-2026-005412</code>, <code style={{fontFamily:'var(--font-mono)', background:'white', padding:'1px 6px', borderRadius:4}}>TR-2026-004981</code>, ou <code style={{fontFamily:'var(--font-mono)', background:'white', padding:'1px 6px', borderRadius:4}}>TR-2026-005108</code>. Code : <strong>7</strong>.
          </span>
        </div>
      </form>
    </div>
  );
};

// ============== Auth login ==================
const LoginForm = ({ onLogin }) => {
  const [tab, setTab] = useState('login');
  const [loading, setLoading] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin(); }, 800);
  };
  return (
    <div className="card" style={{padding:'clamp(28px, 4vw, 40px)', maxWidth:480, margin:'0 auto', boxShadow:'var(--shadow-md)'}}>
      <div style={{display:'flex', gap:4, padding:4, background:'var(--bg-alt)', borderRadius:8, marginBottom:24}}>
        {[{k:'login', l:'Connexion'},{k:'signup', l:'Créer un compte'}].map(t => (
          <button key={t.k} onClick={()=>setTab(t.k)} style={{
            flex:1, padding:'8px 12px', borderRadius:6, border:'none',
            background: tab===t.k ? 'white' : 'transparent',
            fontWeight:500, fontSize:13.5,
            color: tab===t.k ? 'var(--ink)' : 'var(--text-2)',
            boxShadow: tab===t.k ? 'var(--shadow-xs)' : 'none',
          }}>{t.l}</button>
        ))}
      </div>

      {tab === 'login' ? (
        <form onSubmit={submit} style={{display:'flex', flexDirection:'column', gap:16}}>
          <div>
            <label className="field-label">Identifiant (NIF, RCCM ou email)</label>
            <input className="input" placeholder="ex. 1793802018 ou nom@exemple.cg" defaultValue="P2017110014743173"/>
          </div>
          <div>
            <label className="field-label">Mot de passe</label>
            <input className="input" type="password" placeholder="••••••••" defaultValue="motdepasse"/>
            <div style={{display:'flex', justifyContent:'space-between', marginTop:8}}>
              <label style={{display:'flex', gap:6, fontSize:13, color:'var(--text-2)'}}>
                <input type="checkbox" defaultChecked/> Se souvenir de moi
              </label>
              <a href="#" style={{fontSize:13, color:'var(--blue)'}}>Mot de passe oublié ?</a>
            </div>
          </div>
          <button type="submit" className="btn btn-accent btn-lg" disabled={loading}>
            {loading ? 'Connexion en cours…' : <><Icon name="lock" size={15}/> Se connecter</>}
          </button>
          <div style={{textAlign:'center', fontSize:13, color:'var(--text-3)'}}>
            Pas encore de compte ? <a href="#" onClick={(e)=>{e.preventDefault(); setTab('signup');}} style={{color:'var(--blue)', fontWeight:500}}>Créer un espace personnel</a>
          </div>
        </form>
      ) : (
        <form onSubmit={submit} style={{display:'flex', flexDirection:'column', gap:14}}>
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:12}}>
            <div>
              <label className="field-label">Prénom</label>
              <input className="input"/>
            </div>
            <div>
              <label className="field-label">Nom</label>
              <input className="input"/>
            </div>
          </div>
          <div>
            <label className="field-label">Type d'usager</label>
            <select className="select">
              <option>Fournisseur / Prestataire</option>
              <option>Fonctionnaire / Agent</option>
              <option>Collectivité locale</option>
              <option>Institution financière</option>
            </select>
          </div>
          <div>
            <label className="field-label">NIF ou RCCM</label>
            <input className="input" placeholder="ex. RCCM 1793802018"/>
          </div>
          <div>
            <label className="field-label">Email</label>
            <input className="input" type="email"/>
          </div>
          <div>
            <label className="field-label">Téléphone</label>
            <input className="input" placeholder="+242 …"/>
          </div>
          <label style={{display:'flex', gap:8, fontSize:13, color:'var(--text-2)', marginTop:4}}>
            <input type="checkbox" style={{marginTop:3}}/>
            <span>J'accepte les <a href="#" style={{color:'var(--blue)'}}>conditions générales</a> et la <a href="#" style={{color:'var(--blue)'}}>politique de confidentialité</a>.</span>
          </label>
          <button type="submit" className="btn btn-accent btn-lg" disabled={loading}>
            {loading ? 'Création en cours…' : 'Créer mon compte'}
          </button>
        </form>
      )}
    </div>
  );
};

// ============== Authenticated dashboard ==================
const Dashboard = ({ onLogout, onPickDossier }) => {
  const [tab, setTab] = useState('dossiers');
  const stats = [
    { l: 'En cours', v: 1, c: 'var(--blue)' },
    { l: 'Payés', v: 1, c: 'var(--success)' },
    { l: 'Rejetés', v: 1, c: 'var(--danger)' },
    { l: 'Total 2026', v: 3, c: 'var(--ink)' },
  ];
  return (
    <div>
      {/* Account header */}
      <div className="card" style={{padding:'24px 28px', marginBottom:24, background:'linear-gradient(135deg, var(--ink) 0%, var(--ink-2) 100%)', color:'white', border:'none'}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', gap:16, flexWrap:'wrap'}}>
          <div style={{display:'flex', alignItems:'center', gap:16}}>
            <div style={{width:54, height:54, borderRadius:'50%', background:'rgba(255,255,255,0.1)', border:'2px solid rgba(255,255,255,0.2)', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:600, fontSize:18}}>DJ</div>
            <div>
              <div style={{fontSize:12, opacity:0.7, textTransform:'uppercase', letterSpacing:'0.08em', fontWeight:500}}>Espace personnel · Fournisseur</div>
              <div style={{fontSize:18, fontWeight:600, marginTop:2}}>DJL — Computer Sciences</div>
              <div style={{fontSize:13, opacity:0.7, marginTop:2}}>RCCM : 1793802018 · NIU : P2017110014743173</div>
            </div>
          </div>
          <button className="btn btn-sm" onClick={onLogout} style={{background:'rgba(255,255,255,0.08)', color:'white', border:'1px solid rgba(255,255,255,0.18)'}}>
            <Icon name="logout" size={14}/> Déconnexion
          </button>
        </div>
        <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(140px, 1fr))', gap:16, marginTop:24, paddingTop:24, borderTop:'1px solid rgba(255,255,255,0.12)'}}>
          {stats.map((s, i) => (
            <div key={i}>
              <div style={{fontSize:30, fontWeight:600, letterSpacing:'-0.02em'}}>{s.v}</div>
              <div style={{fontSize:13, opacity:0.7, marginTop:2, display:'flex', alignItems:'center', gap:6}}>
                <span style={{width:6, height:6, borderRadius:'50%', background:s.c}}></span>
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div style={{display:'flex', gap:0, borderBottom:'1px solid var(--border)', marginBottom:24, overflowX:'auto'}} className="scroll-hide">
        {[
          { k:'dossiers', l:'Mes dossiers', i:'file', c: DOSSIERS.length },
          { k:'notifs', l:'Notifications', i:'bell', c: NOTIFS.length },
          { k:'profile', l:'Mon profil', i:'user' },
        ].map(t => (
          <button key={t.k} onClick={()=>setTab(t.k)} style={{
            padding:'14px 18px', background:'transparent', border:'none', cursor:'pointer',
            fontWeight:500, fontSize:14, color: tab===t.k ? 'var(--blue)' : 'var(--text-2)',
            borderBottom: '2px solid ' + (tab===t.k ? 'var(--blue)' : 'transparent'),
            display:'flex', alignItems:'center', gap:8, whiteSpace:'nowrap',
          }}>
            <Icon name={t.i} size={15}/> {t.l}
            {t.c && <span style={{padding:'1px 7px', background: tab===t.k ? 'var(--blue-tint)' : 'var(--bg-alt)', borderRadius:999, fontSize:11.5, fontWeight:600}}>{t.c}</span>}
          </button>
        ))}
      </div>

      {tab === 'dossiers' && (
        <div className="card" style={{overflow:'hidden'}}>
          <div style={{padding:'18px 24px', borderBottom:'1px solid var(--border)', display:'flex', justifyContent:'space-between', alignItems:'center', gap:16, flexWrap:'wrap'}}>
            <div style={{display:'flex', gap:10, alignItems:'center'}}>
              <Icon name="search" size={16} style={{color:'var(--text-3)'}}/>
              <input placeholder="Rechercher par référence, nature, montant…" style={{border:'none', outline:'none', fontSize:14, width:280, background:'transparent'}}/>
            </div>
            <div style={{display:'flex', gap:8}}>
              <button className="btn btn-outline btn-sm"><Icon name="filter" size={14}/> Filtrer</button>
              <button className="btn btn-outline btn-sm"><Icon name="download" size={14}/> Exporter</button>
            </div>
          </div>
          <table style={{width:'100%', borderCollapse:'collapse', fontSize:14}} className="dossier-table">
            <thead style={{background:'var(--bg-soft)'}}>
              <tr>
                <th style={th}>Référence</th>
                <th style={th}>Nature</th>
                <th style={th}>Montant</th>
                <th style={th}>Reçu le</th>
                <th style={th}>Étape</th>
                <th style={th}>Statut</th>
                <th style={th}></th>
              </tr>
            </thead>
            <tbody>
              {DOSSIERS.map(d => {
                const stMap = { info: {b:'badge-info', l:'En cours'}, success: {b:'badge-success', l:'Payé'}, danger: {b:'badge-danger', l:'Rejeté'} };
                const st = stMap[d.statutType];
                const currentStep = d.historique.find(h => h.current) || d.historique[d.etape-1];
                return (
                  <tr key={d.ref} style={{borderTop:'1px solid var(--border)', cursor:'pointer'}} onClick={()=>onPickDossier(d)}>
                    <td style={td}><strong style={{fontFamily:'var(--font-mono)', color:'var(--ink)'}}>{d.ref}</strong></td>
                    <td style={{...td, color:'var(--text-2)'}}>{d.nature}</td>
                    <td style={{...td, fontVariantNumeric:'tabular-nums', fontWeight:500}}>{d.montant}</td>
                    <td style={{...td, color:'var(--text-2)', fontVariantNumeric:'tabular-nums'}}>{new Date(d.depot).toLocaleDateString('fr-FR')}</td>
                    <td style={{...td, color:'var(--text-2)'}}>
                      <div style={{display:'flex', alignItems:'center', gap:8}}>
                        <div style={{display:'flex', gap:2}}>
                          {[1,2,3,4,5,6,7].map(n => (
                            <div key={n} style={{
                              width:14, height:4, borderRadius:1,
                              background: n <= d.etape ? (d.statutType==='danger' && n===d.etape ? 'var(--danger)' : d.statutType==='success' ? 'var(--success)' : 'var(--blue)') : 'var(--border)',
                            }}/>
                          ))}
                        </div>
                        <span style={{fontSize:12}}>{d.etape}/7</span>
                      </div>
                    </td>
                    <td style={td}><span className={`badge ${st.b}`}><span className="dot"></span> {st.l}</span></td>
                    <td style={td}><Icon name="chevron-right" size={14} style={{color:'var(--text-3)'}}/></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <style>{`
            .dossier-table tbody tr:hover { background: var(--bg-soft); }
            @media (max-width: 820px) {
              .dossier-table th:nth-child(2), .dossier-table td:nth-child(2),
              .dossier-table th:nth-child(4), .dossier-table td:nth-child(4) { display: none; }
            }
          `}</style>
        </div>
      )}

      {tab === 'notifs' && (
        <div className="card">
          <div style={{padding:'18px 24px', borderBottom:'1px solid var(--border)', display:'flex', justifyContent:'space-between', alignItems:'center'}}>
            <strong style={{fontSize:14}}>Notifications récentes</strong>
            <button className="btn btn-ghost btn-sm">Tout marquer comme lu</button>
          </div>
          <div>
            {NOTIFS.map((n, i) => {
              const icon = n.type === 'success' ? 'check-circle' : n.type === 'danger' ? 'alert' : 'info';
              const color = n.type === 'success' ? 'var(--success)' : n.type === 'danger' ? 'var(--danger)' : 'var(--blue)';
              return (
                <div key={n.id} style={{padding:'18px 24px', display:'flex', gap:14, borderTop: i === 0 ? 'none' : '1px solid var(--border)', alignItems:'flex-start'}}>
                  <div style={{width:36, height:36, borderRadius:'50%', background:`${color}15`, color, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0}}>
                    <Icon name={icon} size={18}/>
                  </div>
                  <div style={{flex:1}}>
                    <div style={{display:'flex', justifyContent:'space-between', gap:12, alignItems:'flex-start', flexWrap:'wrap'}}>
                      <div style={{fontWeight:600, fontSize:14.5}}>{n.title}</div>
                      <div style={{fontSize:12.5, color:'var(--text-3)', fontVariantNumeric:'tabular-nums'}}>{new Date(n.date).toLocaleDateString('fr-FR', {day:'numeric', month:'short', year:'numeric'})}</div>
                    </div>
                    <div style={{fontSize:13.5, color:'var(--text-2)', marginTop:4}}>{n.detail}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'profile' && (
        <div className="card" style={{padding:'32px clamp(24px, 4vw, 36px)'}}>
          <h3 style={{fontSize:17, marginBottom:20}}>Informations du compte</h3>
          <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(240px, 1fr))', gap:20}}>
            {[
              ['Raison sociale', 'DJL — Computer Sciences'],
              ['Type d\'usager', 'Fournisseur / Prestataire'],
              ['RCCM', '1793802018'],
              ['NIU', 'P2017110014743173'],
              ['Email', 'contact@djl-cs.cg'],
              ['Téléphone', '+242 06 628 23 07'],
              ['Adresse', '59 rue Ibaliko, Djiri, Brazzaville'],
              ['Compte créé le', '14 mars 2026'],
            ].map(([l, v], i) => (
              <div key={i}>
                <div style={{fontSize:12, color:'var(--text-3)', marginBottom:6, fontWeight:500}}>{l}</div>
                <div style={{fontSize:14.5, color:'var(--ink)'}}>{v}</div>
              </div>
            ))}
          </div>
          <div className="divider"/>
          <h3 style={{fontSize:17, marginBottom:16}}>Préférences de notification</h3>
          <div style={{display:'flex', flexDirection:'column', gap:12}}>
            {[
              ['Notification SMS à chaque changement d\'étape', true],
              ['Email à chaque changement d\'étape', true],
              ['Alerte en cas de rejet d\'un dossier', true],
              ['Newsletter mensuelle du Trésor Public', false],
            ].map(([l, on], i) => (
              <label key={i} style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'12px 14px', background:'var(--bg-soft)', borderRadius:8, fontSize:14}}>
                <span>{l}</span>
                <div style={{width:36, height:20, borderRadius:999, background: on ? 'var(--success)' : 'var(--border-strong)', position:'relative', transition:'background .2s'}}>
                  <div style={{position:'absolute', top:2, left: on ? 18 : 2, width:16, height:16, borderRadius:'50%', background:'white', transition:'left .2s'}}/>
                </div>
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const th = { textAlign:'left', padding:'14px 16px', fontSize:12, fontWeight:500, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:'0.06em' };
const td = { padding:'16px', verticalAlign:'middle' };

// ============== Mode tabs (public / auth) ==================
const ModeSwitcher = ({ mode, setMode }) => (
  <div style={{display:'flex', gap:12, marginBottom:32, justifyContent:'center', flexWrap:'wrap'}}>
    {[
      { k:'public', i:'doc-search', l:'Consultation rapide', d:'Avec un numéro de référence' },
      { k:'auth',   i:'user',       l:'Mon espace personnel', d:'Historique, notifications, alertes' },
    ].map(o => (
      <button key={o.k} onClick={()=>setMode(o.k)} style={{
        padding:'16px 22px', borderRadius:12, textAlign:'left',
        background: mode===o.k ? 'white' : 'transparent',
        border: '1px solid ' + (mode===o.k ? 'var(--blue)' : 'var(--border)'),
        boxShadow: mode===o.k ? '0 0 0 4px rgba(24,86,219,0.1)' : 'none',
        cursor:'pointer', display:'flex', gap:14, alignItems:'center', maxWidth:320,
        transition:'all .15s',
      }}>
        <div style={{width:40, height:40, borderRadius:8, background: mode===o.k ? 'var(--blue-tint)' : 'var(--bg-alt)', color: mode===o.k ? 'var(--blue)' : 'var(--text-2)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0}}>
          <Icon name={o.i} size={20}/>
        </div>
        <div>
          <div style={{fontWeight:600, fontSize:14.5, color:'var(--ink)'}}>{o.l}</div>
          <div style={{fontSize:12.5, color:'var(--text-2)', marginTop:2}}>{o.d}</div>
        </div>
      </button>
    ))}
  </div>
);

// ============== SUIVI PAGE ==================
const SuiviPage = ({ initialAuth }) => {
  const [mode, setMode] = useState(initialAuth ? 'auth' : 'public');
  const [authed, setAuthed] = useState(false);
  const [dossier, setDossier] = useState(null);

  useEffect(() => {
    if (initialAuth) { setMode('auth'); setAuthed(false); window.__loginRequest = false; }
  }, [initialAuth]);

  return (
    <>
      <PageHeader
        eyebrow="Service en ligne"
        title="Suivi de dossier en ligne"
        lede="Consultez en temps réel l'état d'avancement de vos dossiers de paiement auprès du Trésor Public, sans déplacement."
        breadcrumb={['Services en ligne', 'Suivi de dossier']}
      />
      <section className="section">
        <div className="container" style={{maxWidth: 980}}>
          {!dossier && <ModeSwitcher mode={mode} setMode={(m)=>{setMode(m); setAuthed(false);}}/>}

          {mode === 'public' && !dossier && (
            <PublicLookup onResult={setDossier}/>
          )}

          {mode === 'public' && dossier && (
            <DossierDetail dossier={dossier} onBack={()=>setDossier(null)}/>
          )}

          {mode === 'auth' && !authed && (
            <LoginForm onLogin={()=>setAuthed(true)}/>
          )}

          {mode === 'auth' && authed && !dossier && (
            <Dashboard onLogout={()=>setAuthed(false)} onPickDossier={setDossier}/>
          )}

          {mode === 'auth' && authed && dossier && (
            <DossierDetail dossier={dossier} onBack={()=>setDossier(null)}/>
          )}

          {/* Help cards under */}
          {!dossier && (
            <div style={{marginTop:64, display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(240px, 1fr))', gap:16}}>
              {[
                { i:'info', t:'Comment obtenir un numéro de référence ?', d:'Chaque dossier déposé reçoit une référence unique inscrite sur votre récépissé.' },
                { i:'shield', t:'Vos données sont protégées', d:'Toutes les consultations sont chiffrées (TLS 1.3). Aucune information sensible n\'est exposée.' },
                { i:'phone', t:'Besoin d\'aide ?', d:'Service usagers du Trésor : +242 22 281 23 00, du lundi au vendredi de 7h30 à 15h30.' },
              ].map((c, i) => (
                <div key={i} className="card" style={{padding:24}}>
                  <Icon name={c.i} size={22} style={{color:'var(--blue)', marginBottom:14}}/>
                  <div style={{fontWeight:600, fontSize:14.5, marginBottom:6}}>{c.t}</div>
                  <div style={{fontSize:13.5, color:'var(--text-2)', lineHeight:1.5}}>{c.d}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

window.SuiviPage = SuiviPage;
