/* global React, Icon, PageHeader, NEWS, SERVICES, TEXTES */

const { useState, useMemo } = React;

// ============== ACTUALITÉS PAGE ==================
const ActualitesPage = () => {
  const [cat, setCat] = useState('Toutes');
  const [q, setQ] = useState('');
  const cats = ['Toutes', ...new Set(NEWS.map(n => n.cat))];
  const items = useMemo(() => NEWS.filter(n => {
    if (cat !== 'Toutes' && n.cat !== cat) return false;
    if (q && !n.title.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  }), [cat, q]);

  return (
    <>
      <PageHeader
        eyebrow="Actualités"
        title="Communiqués officiels et publications"
        lede="L'ensemble des annonces, discours, notes d'information et avis officiels de la Direction Générale du Trésor."
        breadcrumb={['Actualités']}
      />
      <section className="section">
        <div className="container">
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', gap:16, flexWrap:'wrap', marginBottom:24}}>
            <div style={{display:'flex', gap:8, flexWrap:'wrap'}}>
              {cats.map(c => (
                <button key={c} onClick={()=>setCat(c)} style={{
                  padding:'7px 14px', borderRadius:999, fontSize:13,
                  background: cat===c ? 'var(--ink)' : 'white',
                  color: cat===c ? 'white' : 'var(--text-2)',
                  border:'1px solid ' + (cat===c ? 'var(--ink)' : 'var(--border)'),
                  fontWeight:500,
                }}>{c}</button>
              ))}
            </div>
            <div style={{position:'relative', minWidth:240}}>
              <Icon name="search" size={15} style={{position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', color:'var(--text-3)'}}/>
              <input className="input" placeholder="Rechercher…" value={q} onChange={e=>setQ(e.target.value)} style={{paddingLeft:36}}/>
            </div>
          </div>

          <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(280px, 1fr))', gap:18}}>
            {items.map(n => (
              <article key={n.id} className="card card-hoverable" style={{padding:0, overflow:'hidden', display:'flex', flexDirection:'column'}}>
                <div style={{aspectRatio:'16/9', background:`linear-gradient(135deg, ${n.color} 0%, var(--ink) 100%)`, position:'relative'}}>
                  <svg viewBox="0 0 320 180" style={{position:'absolute', inset:0, width:'100%', height:'100%', opacity:0.35}}>
                    <pattern id={`p${n.id}`} x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(20)">
                      <line x1="0" y1="0" x2="0" y2="20" stroke="white" strokeWidth="1" opacity="0.4"/>
                    </pattern>
                    <rect width="320" height="180" fill={`url(#p${n.id})`}/>
                  </svg>
                  <span className="badge" style={{position:'absolute', top:14, left:14, background:'rgba(255,255,255,0.15)', color:'white', backdropFilter:'blur(6px)'}}>{n.cat}</span>
                </div>
                <div style={{padding:22, display:'flex', flexDirection:'column', flex:1}}>
                  <div style={{fontSize:12, color:'var(--text-3)', marginBottom:8}}>{new Date(n.date).toLocaleDateString('fr-FR', {day:'numeric', month:'long', year:'numeric'})}</div>
                  <h3 style={{fontSize:17, lineHeight:1.3, marginBottom:8}}>{n.title}</h3>
                  <p style={{fontSize:14, color:'var(--text-2)', lineHeight:1.55, flex:1}}>{n.excerpt}</p>
                  <div style={{marginTop:16, display:'flex', justifyContent:'space-between', alignItems:'center', gap:8}}>
                    <a href="#" style={{color:'var(--blue)', fontSize:13.5, fontWeight:500, display:'inline-flex', alignItems:'center', gap:6}}>
                      Lire la suite <Icon name="arrow-right" size={13}/>
                    </a>
                    <div style={{display:'flex', gap:4}} onClick={(e)=>e.stopPropagation()}>
                      {[
                        {i:'facebook', l:'Partager sur Facebook'},
                        {i:'twitter',  l:'Partager sur X'},
                        {i:'linkedin', l:'Partager sur LinkedIn'},
                        {i:'mail',     l:'Partager par email'},
                      ].map((s, k) => (
                        <button key={k} aria-label={s.l} title={s.l}
                          style={{width:28, height:28, borderRadius:6, border:'1px solid var(--border)', background:'white', color:'var(--text-3)', display:'inline-flex', alignItems:'center', justifyContent:'center', cursor:'pointer'}}
                          onMouseEnter={(e)=>{e.currentTarget.style.color='var(--blue)'; e.currentTarget.style.borderColor='var(--blue)';}}
                          onMouseLeave={(e)=>{e.currentTarget.style.color='var(--text-3)'; e.currentTarget.style.borderColor='var(--border)';}}>
                          <Icon name={s.i} size={13}/>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
window.ActualitesPage = ActualitesPage;

// ============== SERVICES PAGE ==================
const ServicesPage = () => {
  const [active, setActive] = useState(0);
  return (
    <>
      <PageHeader
        eyebrow="Services aux usagers"
        title="Démarches, formulaires et guides"
        lede="Tout ce dont vous avez besoin pour interagir efficacement avec le Trésor Public, organisé par profil d'usager."
        breadcrumb={['Services aux usagers']}
      />

      <section className="section">
        <div className="container">
          <div style={{display:'grid', gridTemplateColumns:'280px 1fr', gap:32}} className="srv-grid">
            {/* Sidebar */}
            <aside>
              <div style={{position:'sticky', top:130}}>
                <div className="eyebrow" style={{marginBottom:12}}>Choisir un profil</div>
                <div style={{display:'flex', flexDirection:'column', gap:6}}>
                  {SERVICES.map((s, i) => (
                    <button key={i} onClick={()=>setActive(i)} style={{
                      padding:'14px 16px', borderRadius:10, textAlign:'left',
                      background: active===i ? 'var(--ink)' : 'white',
                      color: active===i ? 'white' : 'var(--text)',
                      border: '1px solid ' + (active===i ? 'var(--ink)' : 'var(--border)'),
                      cursor:'pointer', display:'flex', alignItems:'center', gap:12, fontSize:14, fontWeight:500,
                    }}>
                      <Icon name={s.icon} size={18}/>
                      <span style={{flex:1}}>{s.audience}</span>
                      {active===i && <Icon name="chevron-right" size={14}/>}
                    </button>
                  ))}
                </div>

                <div style={{marginTop:32, padding:18, background:'var(--blue-tint)', borderRadius:10}}>
                  <Icon name="phone" size={18} style={{color:'var(--blue)', marginBottom:10}}/>
                  <div style={{fontWeight:600, fontSize:14, marginBottom:6}}>Besoin d'aide ?</div>
                  <div style={{fontSize:13, color:'var(--text-2)', marginBottom:10}}>Le service usagers vous accompagne du lundi au vendredi.</div>
                  <a href="#/contact" className="btn btn-outline btn-sm" style={{background:'white'}}>Nous contacter</a>
                </div>
              </div>
            </aside>

            {/* Content */}
            <div>
              <div style={{paddingBottom:24, borderBottom:'1px solid var(--border)', marginBottom:32}}>
                <div className="eyebrow">{SERVICES[active].audience}</div>
                <h2 style={{marginTop:8, fontSize:30}}>Démarches et services disponibles</h2>
                <p style={{color:'var(--text-2)', marginTop:10, fontSize:15, maxWidth:600}}>
                  Retrouvez toutes les procédures et formulaires applicables à votre situation, mis à jour selon la réglementation en vigueur.
                </p>
              </div>

              <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(280px, 1fr))', gap:14}}>
                {SERVICES[active].items.map((item, i) => (
                  <a key={i} href="#" className="card card-hoverable" style={{padding:22, display:'flex', flexDirection:'column', gap:12}}>
                    <div style={{display:'flex', alignItems:'center', justifyContent:'space-between'}}>
                      <span style={{padding:'3px 9px', background:'var(--blue-tint)', color:'var(--blue)', fontSize:11, fontWeight:600, borderRadius:4, textTransform:'uppercase', letterSpacing:'0.06em'}}>
                        {i % 3 === 0 ? 'Guide' : i % 3 === 1 ? 'Formulaire' : 'Procédure'}
                      </span>
                      <Icon name="arrow-up-right" size={16} style={{color:'var(--text-3)'}}/>
                    </div>
                    <h4 style={{fontSize:15, lineHeight:1.4}}>{item}</h4>
                    <div style={{marginTop:'auto', paddingTop:8, fontSize:12, color:'var(--text-3)', display:'flex', gap:10, alignItems:'center'}}>
                      <Icon name="clock" size={12}/>
                      Mis à jour le {['12 mai', '4 mai', '28 avril', '15 avril'][i % 4]} 2026
                    </div>
                  </a>
                ))}
              </div>

              <div style={{marginTop:40, padding:24, background:'var(--bg-alt)', borderRadius:'var(--radius-lg)', display:'flex', gap:18, alignItems:'center', flexWrap:'wrap'}}>
                <Icon name="info" size={28} style={{color:'var(--blue)', flexShrink:0}}/>
                <div style={{flex:1, minWidth:240}}>
                  <div style={{fontWeight:600, marginBottom:4}}>Suivre un dossier déjà déposé</div>
                  <div style={{fontSize:13.5, color:'var(--text-2)'}}>Si vous avez déjà déposé un dossier, consultez son état d'avancement en temps réel.</div>
                </div>
                <a href="#/suivi" className="btn btn-accent">Suivre mon dossier <Icon name="arrow-right" size={15}/></a>
              </div>
            </div>
          </div>
          <style>{`
            @media (max-width: 880px) {
              .srv-grid { grid-template-columns: 1fr !important; }
              .srv-grid aside > div { position: static !important; }
            }
          `}</style>
        </div>
      </section>
    </>
  );
};
window.ServicesPage = ServicesPage;

// ============== RÉGLEMENTATION PAGE ==================
const ReglementationPage = () => {
  const [q, setQ] = useState('');
  const [type, setType] = useState('Tous');
  const [theme, setTheme] = useState('Tous');

  const types = ['Tous', ...new Set(TEXTES.map(t => t.type))];
  const themes = ['Tous', ...new Set(TEXTES.map(t => t.theme))];

  const filtered = useMemo(() => TEXTES.filter(t => {
    if (q && !t.title.toLowerCase().includes(q.toLowerCase()) && !t.num.toLowerCase().includes(q.toLowerCase())) return false;
    if (type !== 'Tous' && t.type !== type) return false;
    if (theme !== 'Tous' && t.theme !== theme) return false;
    return true;
  }), [q, type, theme]);

  return (
    <>
      <PageHeader
        eyebrow="Cadre légal"
        title="Réglementation et textes officiels"
        lede="Bibliothèque juridique complète : lois de finances, décrets, arrêtés, circulaires et instructions comptables applicables au Trésor Public."
        breadcrumb={['Réglementation']}
      />

      <section className="section">
        <div className="container">
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr 1fr', gap:14, marginBottom:32}} className="rgmt-stats">
            {[
              { l: 'Textes en vigueur', v: TEXTES.length, i: 'gavel' },
              { l: 'Mises à jour 2026', v: 3, i: 'sparkles' },
              { l: 'Thématiques', v: themes.length-1, i: 'filter' },
              { l: 'Conventions internationales', v: 1, i: 'globe' },
            ].map((s, i) => (
              <div key={i} className="card" style={{padding:18, display:'flex', alignItems:'center', gap:14}}>
                <div style={{width:38, height:38, borderRadius:8, background:'var(--blue-tint)', color:'var(--blue)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0}}>
                  <Icon name={s.i} size={18}/>
                </div>
                <div>
                  <div style={{fontSize:22, fontWeight:600, color:'var(--ink)', lineHeight:1, fontVariantNumeric:'tabular-nums'}}>{s.v}</div>
                  <div style={{fontSize:12, color:'var(--text-3)', marginTop:4}}>{s.l}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="card" style={{padding:'14px 18px', marginBottom:14, display:'flex', alignItems:'center', gap:12}}>
            <Icon name="search" size={18} style={{color:'var(--text-3)'}}/>
            <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Rechercher un texte (titre, numéro, mot-clé)" style={{flex:1, border:'none', outline:'none', fontSize:15, background:'transparent'}}/>
            {q && <button className="icon-btn" onClick={()=>setQ('')} style={{width:30, height:30}}><Icon name="close" size={14}/></button>}
          </div>

          <div style={{display:'flex', gap:8, marginBottom:24, flexWrap:'wrap'}}>
            <div style={{display:'flex', gap:6, padding:4, background:'white', border:'1px solid var(--border)', borderRadius:8}}>
              {types.map(t => (
                <button key={t} onClick={()=>setType(t)} style={{padding:'6px 12px', fontSize:13, borderRadius:5, border:'none', background: type===t ? 'var(--blue)' : 'transparent', color: type===t ? 'white' : 'var(--text-2)', fontWeight:500, cursor:'pointer'}}>{t}</button>
              ))}
            </div>
            <div style={{display:'flex', gap:6, padding:4, background:'white', border:'1px solid var(--border)', borderRadius:8}}>
              {themes.map(t => (
                <button key={t} onClick={()=>setTheme(t)} style={{padding:'6px 12px', fontSize:13, borderRadius:5, border:'none', background: theme===t ? 'var(--ink)' : 'transparent', color: theme===t ? 'white' : 'var(--text-2)', fontWeight:500, cursor:'pointer'}}>{t}</button>
              ))}
            </div>
          </div>

          <div className="card" style={{overflow:'hidden'}}>
            <table style={{width:'100%', borderCollapse:'collapse', fontSize:14}} className="reg-table">
              <thead style={{background:'var(--bg-soft)'}}>
                <tr>
                  <th style={{textAlign:'left', padding:'14px 16px', fontSize:12, fontWeight:500, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:'0.06em', width:120}}>Type</th>
                  <th style={{textAlign:'left', padding:'14px 16px', fontSize:12, fontWeight:500, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:'0.06em'}}>Référence et titre</th>
                  <th style={{textAlign:'left', padding:'14px 16px', fontSize:12, fontWeight:500, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:'0.06em', width:140}}>Thème</th>
                  <th style={{textAlign:'left', padding:'14px 16px', fontSize:12, fontWeight:500, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:'0.06em', width:140}}>Date</th>
                  <th style={{width:60}}></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((t, i) => (
                  <tr key={i} style={{borderTop:'1px solid var(--border)'}}>
                    <td style={{padding:'16px', verticalAlign:'middle'}}><span className="badge badge-info" style={{fontVariantNumeric:'tabular-nums'}}>{t.type}</span></td>
                    <td style={{padding:'16px', verticalAlign:'middle'}}>
                      <div style={{fontSize:13, color:'var(--text-3)', fontFamily:'var(--font-mono)', marginBottom:3}}>{t.num}</div>
                      <div style={{fontWeight:500, color:'var(--ink)'}}>{t.title}</div>
                    </td>
                    <td style={{padding:'16px', verticalAlign:'middle', color:'var(--text-2)'}}>{t.theme}</td>
                    <td style={{padding:'16px', verticalAlign:'middle', color:'var(--text-2)', fontVariantNumeric:'tabular-nums'}}>{new Date(t.date).toLocaleDateString('fr-FR')}</td>
                    <td style={{padding:'16px', verticalAlign:'middle'}}>
                      <button className="icon-btn" style={{width:32, height:32}}><Icon name="download" size={14}/></button>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan="5" style={{padding:60, textAlign:'center', color:'var(--text-3)'}}>Aucun texte trouvé.</td></tr>
                )}
              </tbody>
            </table>
          </div>
          <style>{`
            @media (max-width: 900px) {
              .rgmt-stats { grid-template-columns: 1fr 1fr !important; }
              .reg-table th:nth-child(3), .reg-table td:nth-child(3) { display: none; }
            }
            @media (max-width: 640px) {
              .reg-table th:nth-child(4), .reg-table td:nth-child(4) { display: none; }
            }
          `}</style>
        </div>
      </section>
    </>
  );
};
window.ReglementationPage = ReglementationPage;

// ============== CONTACT PAGE ==================
const ContactPage = () => {
  const [done, setDone] = useState(false);
  return (
    <>
      <PageHeader
        eyebrow="Nous joindre"
        title="Contacts et coordonnées"
        lede="Une question, une demande, un signalement ? L'équipe du Trésor Public est à votre écoute."
        breadcrumb={['Contact']}
      />

      <section className="section">
        <div className="container">
          <div style={{display:'grid', gridTemplateColumns:'1.4fr 1fr', gap:48}} className="contact-grid">
            {/* Form */}
            <div>
              <h2 style={{fontSize:24, marginBottom:8}}>Formulaire de contact</h2>
              <p style={{color:'var(--text-2)', fontSize:14.5, marginBottom:24}}>Nous accusons réception sous 2 jours ouvrés et répondons sous 7 jours maximum.</p>

              {done ? (
                <div className="card" style={{padding:'40px 32px', textAlign:'center', background:'var(--success-bg)', border:'1px solid #B8DCC6'}}>
                  <Icon name="check-circle" size={40} style={{color:'var(--success)', margin:'0 auto 16px'}}/>
                  <h3 style={{fontSize:20, color:'var(--success)', marginBottom:8}}>Message envoyé</h3>
                  <p style={{fontSize:14, color:'var(--text-2)', maxWidth:380, margin:'0 auto'}}>Vous recevrez un accusé de réception par email dans quelques instants. Référence : <strong style={{fontFamily:'var(--font-mono)'}}>CT-2026-008412</strong></p>
                  <button className="btn btn-outline" style={{marginTop:20}} onClick={()=>setDone(false)}>Envoyer un autre message</button>
                </div>
              ) : (
                <form onSubmit={(e)=>{e.preventDefault(); setDone(true);}} className="card" style={{padding:28, display:'flex', flexDirection:'column', gap:16}}>
                  <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:14}}>
                    <div><label className="field-label">Prénom</label><input className="input" required/></div>
                    <div><label className="field-label">Nom</label><input className="input" required/></div>
                  </div>
                  <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:14}}>
                    <div><label className="field-label">Email</label><input className="input" type="email" required/></div>
                    <div><label className="field-label">Téléphone</label><input className="input"/></div>
                  </div>
                  <div>
                    <label className="field-label">Vous êtes</label>
                    <select className="select">
                      <option>Un particulier</option>
                      <option>Un fournisseur / prestataire</option>
                      <option>Un fonctionnaire / agent de l'État</option>
                      <option>Une collectivité locale</option>
                      <option>Une institution financière</option>
                      <option>Un journaliste</option>
                    </select>
                  </div>
                  <div>
                    <label className="field-label">Objet</label>
                    <select className="select">
                      <option>Renseignement général</option>
                      <option>Suivi d'un dossier de paiement</option>
                      <option>Demande documentaire</option>
                      <option>Réclamation</option>
                      <option>Demande de presse</option>
                      <option>Recrutement</option>
                    </select>
                  </div>
                  <div>
                    <label className="field-label">Votre message</label>
                    <textarea className="textarea" rows="5" required placeholder="Décrivez votre demande avec précision…"/>
                  </div>
                  <label style={{display:'flex', gap:8, fontSize:13, color:'var(--text-2)', marginTop:4}}>
                    <input type="checkbox" required style={{marginTop:3}}/>
                    <span>J'accepte que mes données soient utilisées pour traiter ma demande, conformément à la <a href="#" style={{color:'var(--blue)'}}>politique de confidentialité</a>.</span>
                  </label>
                  <button type="submit" className="btn btn-accent btn-lg" style={{marginTop:8}}>
                    Envoyer le message <Icon name="arrow-right" size={15}/>
                  </button>
                </form>
              )}
            </div>

            {/* Contact info sidebar */}
            <aside style={{display:'flex', flexDirection:'column', gap:14}}>
              <div className="card" style={{padding:24}}>
                <div className="eyebrow" style={{marginBottom:12}}>Siège central</div>
                <h3 style={{fontSize:17, marginBottom:14}}>Direction Générale du Trésor</h3>
                <div style={{display:'flex', flexDirection:'column', gap:14, fontSize:13.5, color:'var(--text-2)'}}>
                  <div style={{display:'flex', gap:10, alignItems:'flex-start'}}>
                    <Icon name="pin" size={16} style={{color:'var(--blue)', marginTop:2, flexShrink:0}}/>
                    <span>Avenue Foch, Centre-ville<br/>BP 2083, Brazzaville<br/>République du Congo</span>
                  </div>
                  <div style={{display:'flex', gap:10, alignItems:'center'}}>
                    <Icon name="phone" size={16} style={{color:'var(--blue)', flexShrink:0}}/>
                    <span>+242 22 281 23 00</span>
                  </div>
                  <div style={{display:'flex', gap:10, alignItems:'center'}}>
                    <Icon name="mail" size={16} style={{color:'var(--blue)', flexShrink:0}}/>
                    <span>contact@tresor.gouv.cg</span>
                  </div>
                  <div style={{display:'flex', gap:10, alignItems:'center'}}>
                    <Icon name="clock" size={16} style={{color:'var(--blue)', flexShrink:0}}/>
                    <span>Lun–Ven, 7h30 – 15h30</span>
                  </div>
                </div>
              </div>

              <div className="card" style={{padding:24}}>
                <div className="eyebrow" style={{marginBottom:12}}>Lignes dédiées</div>
                <div style={{display:'flex', flexDirection:'column', gap:14}}>
                  {[
                    { l: 'Service usagers', n: '+242 22 281 23 14' },
                    { l: 'Service fournisseurs', n: '+242 22 281 23 28' },
                    { l: 'Service presse', n: '+242 22 281 23 42' },
                    { l: 'Recrutements', n: '+242 22 281 23 56' },
                  ].map((l, i) => (
                    <div key={i} style={{display:'flex', justifyContent:'space-between', alignItems:'center', fontSize:13.5}}>
                      <span style={{color:'var(--text-2)'}}>{l.l}</span>
                      <strong style={{fontFamily:'var(--font-mono)', color:'var(--ink)'}}>{l.n}</strong>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card" style={{padding:24, background:'var(--ink)', color:'rgba(255,255,255,0.85)', border:'none'}}>
                <Icon name="alert" size={20} style={{color:'var(--congo-yellow)', marginBottom:12}}/>
                <h4 style={{color:'white', fontSize:15, marginBottom:8}}>Signalement de fraude</h4>
                <p style={{fontSize:13, marginBottom:14, lineHeight:1.5}}>Vous suspectez une demande frauduleuse au nom du Trésor ? Signalez-la de manière confidentielle.</p>
                <a href="#" style={{color:'var(--congo-yellow)', fontWeight:500, fontSize:13.5, display:'inline-flex', alignItems:'center', gap:6}}>
                  Accéder au signalement <Icon name="arrow-right" size={13}/>
                </a>
              </div>
            </aside>
          </div>
          <style>{`@media (max-width: 880px){ .contact-grid { grid-template-columns: 1fr !important; } }`}</style>
        </div>
      </section>
      <ContactFAQ/>
    </>
  );
};
window.ContactPage = ContactPage;

// ============== FAQ Section (rendered after Contact) ==================
const FAQ_DATA = [
  { q: "Comment obtenir mon numéro de référence de dossier ?", a: "Chaque dossier déposé au guichet du Trésor reçoit immédiatement un numéro de référence unique, inscrit sur votre récépissé de dépôt. Pour les dossiers déposés en ligne via votre espace personnel, le numéro est généré automatiquement et envoyé par SMS et email." },
  { q: "Quels sont les délais moyens de paiement d'un mandat ?", a: "Le délai moyen actuel est de 23 jours entre le dépôt complet du dossier et le virement bancaire effectif, sous réserve que toutes les pièces justificatives soient conformes. Vous pouvez suivre l'avancement étape par étape via la fonctionnalité Suivi de dossier." },
  { q: "Que faire si mon dossier est rejeté ?", a: "En cas de rejet, vous recevez une notification détaillant les pièces manquantes ou non conformes. Vous disposez de 15 jours pour compléter votre dossier directement depuis votre espace personnel ou en vous rendant au guichet de dépôt." },
  { q: "Qui peut créer un espace personnel ?", a: "Tout usager régulier du Trésor peut créer un espace : fournisseurs (avec RCCM/NIU), agents de l'État (avec matricule), collectivités locales et institutions financières. La création est gratuite et prend moins de 5 minutes." },
  { q: "Les données transmises sont-elles sécurisées ?", a: "Toutes les communications sont chiffrées en TLS 1.3, l'authentification utilise OAuth 2.0 et nos serveurs respectent les exigences de protection des données personnelles en vigueur au Congo. Aucune donnée sensible n'est exposée en consultation publique." },
  { q: "Comment déclarer une créance non encore prise en charge ?", a: "Adressez-vous à la Direction des Dépenses du Trésor avec votre facture, le procès-verbal de service fait, l'attestation fiscale en cours de validité et le bon de commande. Le formulaire de déclaration de créance est téléchargeable depuis la section Services aux usagers." },
  { q: "Puis-je consulter le site en anglais ?", a: "Une version anglaise du portail est en cours de finalisation et sera disponible courant 2026. En attendant, certains documents officiels destinés aux partenaires internationaux sont publiés en version bilingue dans la section Publications." },
];

const ContactFAQ = () => {
  const [open, setOpen] = useState(0);
  const [q, setQ] = useState('');
  const items = q ? FAQ_DATA.filter(f => f.q.toLowerCase().includes(q.toLowerCase()) || f.a.toLowerCase().includes(q.toLowerCase())) : FAQ_DATA;
  return (
    <section className="section section-alt section-tight">
      <div className="container" style={{maxWidth:880}}>
        <div style={{textAlign:'center', marginBottom:32}}>
          <div className="eyebrow">Questions fréquentes</div>
          <h2 style={{marginTop:8}}>Une question avant de nous contacter ?</h2>
          <p style={{color:'var(--text-2)', fontSize:15, marginTop:10, maxWidth:560, marginLeft:'auto', marginRight:'auto'}}>
            Consultez les réponses aux questions les plus fréquemment posées par nos usagers.
          </p>
        </div>

        <div className="card" style={{padding:'12px 16px', marginBottom:16, display:'flex', alignItems:'center', gap:10}}>
          <Icon name="search" size={16} style={{color:'var(--text-3)'}}/>
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Rechercher une question…" style={{flex:1, border:'none', outline:'none', fontSize:14.5, background:'transparent'}}/>
        </div>

        <div style={{display:'flex', flexDirection:'column', gap:8}}>
          {items.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="card" style={{padding:0, overflow:'hidden'}}>
                <button onClick={()=>setOpen(isOpen ? -1 : i)} style={{
                  width:'100%', display:'flex', alignItems:'center', justifyContent:'space-between',
                  padding:'18px 22px', background:'white', border:'none', textAlign:'left', cursor:'pointer',
                  fontSize:15, fontWeight:600, color:'var(--ink)', gap:14,
                }}>
                  <span style={{flex:1}}>{f.q}</span>
                  <Icon name="chevron-down" size={16} style={{color:'var(--text-3)', transform: isOpen ? 'rotate(180deg)':'rotate(0)', transition:'transform .2s'}}/>
                </button>
                {isOpen && (
                  <div style={{padding:'0 22px 20px', fontSize:14, lineHeight:1.65, color:'var(--text-2)'}}>
                    {f.a}
                  </div>
                )}
              </div>
            );
          })}
          {items.length === 0 && (
            <div style={{textAlign:'center', padding:32, color:'var(--text-3)'}}>Aucune question ne correspond à votre recherche.</div>
          )}
        </div>

        <div style={{marginTop:32, textAlign:'center', fontSize:14, color:'var(--text-2)'}}>
          Vous ne trouvez pas de réponse ? <a href="#/contact" onClick={()=>window.scrollTo({top:0, behavior:'smooth'})} style={{color:'var(--blue)', fontWeight:500}}>Posez votre question via le formulaire ↑</a>
        </div>
      </div>
    </section>
  );
};
window.ContactFAQ = ContactFAQ;

// ============== Generic ComingSoon stub page ==================
const ComingSoonPage = ({ eyebrow, title, lede, breadcrumb, icon, highlights, contact }) => (
  <>
    <PageHeader eyebrow={eyebrow} title={title} lede={lede} breadcrumb={breadcrumb}/>
    <section className="section">
      <div className="container" style={{maxWidth: 880}}>
        <div className="card" style={{padding:'40px clamp(28px, 5vw, 56px)', textAlign:'center', background:'linear-gradient(180deg, white 0%, var(--bg-alt) 100%)'}}>
          <div style={{width:64, height:64, borderRadius:16, background:'var(--blue-tint)', color:'var(--blue)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 20px'}}>
            <Icon name={icon} size={28}/>
          </div>
          <span className="badge badge-warning" style={{marginBottom:14}}>
            <Icon name="clock" size={12}/> Bientôt disponible
          </span>
          <h2 style={{fontSize:'clamp(24px, 3vw, 32px)', marginTop:8, marginBottom:14}}>Cette rubrique est en cours de finalisation</h2>
          <p style={{color:'var(--text-2)', fontSize:15, lineHeight:1.65, maxWidth:560, margin:'0 auto 28px'}}>
            Le Trésor Public déploie progressivement ses services en ligne. La rubrique <strong>{title}</strong> sera ouverte au public dans les prochaines semaines.
          </p>

          {highlights && (
            <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(220px, 1fr))', gap:14, margin:'0 auto 28px', maxWidth:680, textAlign:'left'}}>
              {highlights.map((h, i) => (
                <div key={i} className="card" style={{padding:18, background:'white'}}>
                  <Icon name={h.i} size={18} style={{color:'var(--blue)', marginBottom:10}}/>
                  <div style={{fontWeight:600, fontSize:14, marginBottom:4}}>{h.t}</div>
                  <div style={{fontSize:13, color:'var(--text-2)', lineHeight:1.5}}>{h.d}</div>
                </div>
              ))}
            </div>
          )}

          <div style={{display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap'}}>
            <a href="#/contact" className="btn btn-accent">
              <Icon name="mail" size={15}/> {contact || 'Nous contacter'}
            </a>
            <a href="#/accueil" className="btn btn-outline">Retour à l'accueil</a>
          </div>
        </div>
      </div>
    </section>
  </>
);

window.MarchesPage = () => (
  <ComingSoonPage
    eyebrow="Marchés publics"
    title="Marchés publics et avis de paiement"
    lede="Publication des marchés en cours d'exécution, avis de mise en paiement et résultats des contrôles de régularité."
    breadcrumb={["Transparence", "Marchés publics"]}
    icon="briefcase"
    highlights={[
      {i:'file',  t:"Marchés en cours", d:"Liste des prestataires et montants contractuels par ministère."},
      {i:'check-circle', t:"Paiements soldés", d:"Avis de mise en paiement publiés mensuellement."},
      {i:'shield', t:"Régularité", d:"Résultats des contrôles financiers et de conformité."},
    ]}
  />
);

window.RecrutementPage = () => (
  <ComingSoonPage
    eyebrow="Carrières"
    title="Nous rejoindre"
    lede="Recrutements, concours, stages et alternances au sein de la Direction Générale du Trésor et de la Comptabilité Publique."
    breadcrumb={["Carrières", "Nous rejoindre"]}
    icon="megaphone"
    highlights={[
      {i:'briefcase', t:"Concours 2026", d:"80 postes ouverts d'inspecteurs et contrôleurs du Trésor."},
      {i:'user', t:"Stages & alternance", d:"Programme d'intégration pour jeunes diplômés."},
      {i:'sparkles', t:"Nos métiers", d:"Découvrez les parcours et métiers du Trésor."},
    ]}
    contact="S'inscrire à la lettre carrières"
  />
);

window.PressePage = () => (
  <ComingSoonPage
    eyebrow="Communication"
    title="Espace presse"
    lede="Dossiers de presse, photothèque officielle, accréditations journalistes et coordonnées du service communication de la DGTCP."
    breadcrumb={["Communication", "Espace presse"]}
    icon="megaphone"
    highlights={[
      {i:'file', t:"Dossiers de presse", d:"Documents officiels pour la couverture médiatique."},
      {i:'play', t:"Photothèque et vidéos", d:"Galerie des événements et cérémonies officielles."},
      {i:'user', t:"Accréditation", d:"Formulaire d'accréditation pour journalistes."},
    ]}
    contact="Contacter le service presse"
  />
);
