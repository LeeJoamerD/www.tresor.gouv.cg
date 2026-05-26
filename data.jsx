/* Mock data for Trésor Public — République du Congo */

// ============== Actualités ==================
window.NEWS = [
  {
    id: 'n1',
    cat: 'Communiqué',
    date: '2026-05-14',
    title: "Publication du rapport d'exécution budgétaire du 1er trimestre 2026",
    excerpt: "Le rapport détaillé sur l'exécution des recettes et dépenses publiques du premier trimestre est désormais disponible en téléchargement.",
    color: 'var(--blue)',
  },
  {
    id: 'n2',
    cat: 'Avis aux fournisseurs',
    date: '2026-05-09',
    title: "Mise en paiement de 1 248 mandats au titre du mois d'avril 2026",
    excerpt: "Le Trésor Public annonce l'ordonnancement et la mise en paiement des mandats relatifs aux marchés exécutés au mois d'avril.",
    color: 'var(--success)',
  },
  {
    id: 'n3',
    cat: 'Discours',
    date: '2026-05-03',
    title: "Allocution du Directeur Général à la 12e Conférence CEMAC des Trésors",
    excerpt: "Le Directeur Général a présenté la feuille de route nationale pour la digitalisation complète des opérations de trésorerie d'ici 2028.",
    color: 'var(--ink)',
  },
  {
    id: 'n4',
    cat: 'Recrutement',
    date: '2026-04-28',
    title: "Concours de recrutement de 80 inspecteurs et contrôleurs du Trésor",
    excerpt: "Ouverture des inscriptions du concours national jusqu'au 30 juin 2026. Conditions, programme et formulaires disponibles en ligne.",
    color: 'var(--congo-green)',
  },
  {
    id: 'n5',
    cat: 'Réglementation',
    date: '2026-04-20',
    title: "Circulaire n°042/MFB/DGTCP relative à la liquidation des factures fournisseurs",
    excerpt: "Mise à jour des procédures de liquidation et précisions sur les pièces justificatives exigées pour le règlement des factures.",
    color: 'var(--warning)',
  },
];

// ============== Chiffres clés ==================
window.KEY_NUMBERS = [
  { label: 'Recettes budgétaires 2025', value: '2 487', unit: 'Mds FCFA', delta: '+8,4 %', spark: [120, 132, 128, 146, 138, 152, 161, 168] },
  { label: 'Dépenses exécutées', value: '2 152', unit: 'Mds FCFA', delta: '+5,2 %', spark: [110, 118, 124, 120, 132, 130, 142, 148] },
  { label: 'Dossiers traités (T1 2026)', value: '18 421', unit: 'dossiers', delta: '+12,1 %', spark: [80, 92, 88, 110, 124, 132, 148, 162] },
  { label: 'Délai moyen de paiement', value: '23', unit: 'jours', delta: '−4 j', spark: [42, 38, 36, 32, 30, 28, 26, 23] },
];

// ============== Publications ==================
window.PUBLICATIONS = [
  { id: 'p1', type: 'Rapport', period: 'T1 2026', date: '2026-05-12', title: "Rapport d'exécution budgétaire — 1er trimestre 2026", pages: 84, formats: ['PDF', 'XLSX'], theme: 'Exécution' },
  { id: 'p2', type: 'Bulletin', period: 'Mensuel', date: '2026-05-05', title: "Bulletin statistique des finances publiques — avril 2026", pages: 32, formats: ['PDF', 'CSV'], theme: 'Statistiques' },
  { id: 'p3', type: 'Étude', period: '2026', date: '2026-04-22', title: "Note de conjoncture sur la trésorerie de l'État", pages: 24, formats: ['PDF'], theme: 'Conjoncture' },
  { id: 'p4', type: 'Tableau de bord', period: 'Mensuel', date: '2026-04-15', title: "Tableau de bord de la dette publique — mars 2026", pages: 18, formats: ['PDF', 'XLSX', 'CSV'], theme: 'Dette' },
  { id: 'p5', type: 'Rapport', period: 'Annuel', date: '2026-03-28', title: "Compte de gestion de l'exercice 2024", pages: 312, formats: ['PDF'], theme: 'Comptes' },
  { id: 'p6', type: 'Bulletin', period: 'Mensuel', date: '2026-03-12', title: "Bulletin statistique des finances publiques — février 2026", pages: 30, formats: ['PDF', 'CSV'], theme: 'Statistiques' },
  { id: 'p7', type: 'Étude', period: '2025', date: '2026-02-18', title: "Évolution des recettes non pétrolières 2020-2025", pages: 56, formats: ['PDF', 'XLSX'], theme: 'Recettes' },
  { id: 'p8', type: 'Rapport', period: 'T4 2025', date: '2026-02-04', title: "Rapport d'exécution budgétaire — 4e trimestre 2025", pages: 92, formats: ['PDF', 'XLSX'], theme: 'Exécution' },
  { id: 'p9', type: 'Note', period: '2025', date: '2026-01-28', title: "Note méthodologique sur le compte unique du Trésor", pages: 14, formats: ['PDF'], theme: 'Méthodologie' },
  { id: 'p10', type: 'Tableau de bord', period: 'Mensuel', date: '2026-01-15', title: "Tableau de bord de trésorerie — décembre 2025", pages: 16, formats: ['PDF', 'XLSX'], theme: 'Trésorerie' },
];

// ============== Directions / Organigramme ==================
window.DIRECTIONS = [
  { name: 'Direction des Recettes', code: 'DR', staff: 142, mission: 'Recouvrement des recettes fiscales et non fiscales.' },
  { name: 'Direction des Dépenses', code: 'DD', staff: 168, mission: 'Liquidation, ordonnancement et paiement des dépenses.' },
  { name: 'Direction de la Solde et des Pensions', code: 'DSP', staff: 96, mission: "Gestion de la paie des agents de l'État et des pensions." },
  { name: 'Direction de la Dette Publique', code: 'DDP', staff: 54, mission: 'Suivi et gestion de la dette intérieure et extérieure.' },
  { name: 'Direction de la Comptabilité', code: 'DCP', staff: 112, mission: "Tenue de la comptabilité de l'État et reddition des comptes." },
  { name: 'Direction des Systèmes d\'Information', code: 'DSI', staff: 38, mission: 'Modernisation et sécurisation des systèmes du Trésor.' },
];

// ============== Trésoreries régionales ==================
window.PROVINCES = [
  { name: 'Brazzaville', x: 64, y: 76, type: 'siège' },
  { name: 'Pointe-Noire', x: 32, y: 86, type: 'régionale' },
  { name: 'Dolisie', x: 40, y: 76, type: 'régionale' },
  { name: 'Owando', x: 56, y: 48, type: 'régionale' },
  { name: 'Ouesso', x: 64, y: 22, type: 'régionale' },
  { name: 'Impfondo', x: 80, y: 28, type: 'régionale' },
  { name: 'Sibiti', x: 46, y: 70, type: 'régionale' },
  { name: 'Madingou', x: 50, y: 78, type: 'régionale' },
  { name: 'Djambala', x: 56, y: 60, type: 'régionale' },
  { name: 'Kinkala', x: 58, y: 80, type: 'régionale' },
  { name: 'Ewo', x: 50, y: 44, type: 'régionale' },
];

// ============== Dossiers simulés (suivi) ==================
window.DOSSIERS = [
  {
    ref: 'TR-2026-005412',
    nature: 'Mandat de paiement — Marché de fournitures',
    fournisseur: 'SARL Lumière du Fleuve',
    montant: '24 850 000 FCFA',
    depot: '2026-04-22',
    direction: 'Direction des Dépenses',
    statut: 'En cours',
    statutType: 'info',
    etape: 4,
    estimation: '2026-05-28',
    historique: [
      { date: '2026-04-22', step: 'Dépôt du dossier', who: 'Guichet Brazzaville', done: true },
      { date: '2026-04-23', step: 'Enregistrement', who: 'Bureau d\'ordre', done: true },
      { date: '2026-04-28', step: 'Vérification des pièces', who: 'Direction des Dépenses', done: true },
      { date: '2026-05-08', step: 'Ordonnancement', who: 'Direction des Dépenses', done: true, current: true },
      { date: '—', step: 'Contrôle et visa', who: 'Contrôle financier', done: false },
      { date: '—', step: 'Mise en paiement', who: 'Service de la caisse', done: false },
      { date: '—', step: 'Paiement effectué', who: '—', done: false },
    ],
  },
  {
    ref: 'TR-2026-004981',
    nature: 'Remboursement de frais professionnels',
    fournisseur: 'M. Kibangou Jean-Pierre',
    montant: '485 000 FCFA',
    depot: '2026-03-30',
    direction: 'Direction de la Solde',
    statut: 'Payé',
    statutType: 'success',
    etape: 7,
    estimation: '2026-04-25',
    historique: [
      { date: '2026-03-30', step: 'Dépôt du dossier', who: 'Guichet Brazzaville', done: true },
      { date: '2026-03-31', step: 'Enregistrement', who: 'Bureau d\'ordre', done: true },
      { date: '2026-04-04', step: 'Vérification des pièces', who: 'Direction de la Solde', done: true },
      { date: '2026-04-10', step: 'Ordonnancement', who: 'Direction de la Solde', done: true },
      { date: '2026-04-18', step: 'Contrôle et visa', who: 'Contrôle financier', done: true },
      { date: '2026-04-22', step: 'Mise en paiement', who: 'Service de la caisse', done: true },
      { date: '2026-04-25', step: 'Paiement effectué', who: 'Virement bancaire — BCBP', done: true, current: true },
    ],
  },
  {
    ref: 'TR-2026-005108',
    nature: 'Mandat de paiement — Prestation de services',
    fournisseur: 'BTP Congo SA',
    montant: '67 200 000 FCFA',
    depot: '2026-04-08',
    direction: 'Direction des Dépenses',
    statut: 'Rejeté',
    statutType: 'danger',
    etape: 3,
    estimation: '—',
    motifRejet: 'Pièces manquantes : attestation fiscale 2025 et procès-verbal de réception définitive.',
    historique: [
      { date: '2026-04-08', step: 'Dépôt du dossier', who: 'Guichet Brazzaville', done: true },
      { date: '2026-04-09', step: 'Enregistrement', who: 'Bureau d\'ordre', done: true },
      { date: '2026-04-17', step: 'Vérification des pièces', who: 'Direction des Dépenses', done: true, current: true, error: true },
      { date: '—', step: 'Ordonnancement', who: '—', done: false },
      { date: '—', step: 'Contrôle et visa', who: '—', done: false },
      { date: '—', step: 'Mise en paiement', who: '—', done: false },
      { date: '—', step: 'Paiement effectué', who: '—', done: false },
    ],
  },
];

// ============== Notifications espace authentifié ==================
window.NOTIFS = [
  { id: 'no1', date: '2026-05-15', type: 'success', title: 'Dossier TR-2026-004981 — Paiement effectué', detail: 'Virement émis vers votre compte BCBP. Montant : 485 000 FCFA.' },
  { id: 'no2', date: '2026-05-08', type: 'info',    title: 'Dossier TR-2026-005412 — Étape ordonnancement', detail: 'Votre dossier a franchi l\'étape d\'ordonnancement à la Direction des Dépenses.' },
  { id: 'no3', date: '2026-04-17', type: 'danger',  title: 'Dossier TR-2026-005108 — Pièces manquantes', detail: 'Attestation fiscale 2025 et PV de réception requis dans les 15 jours.' },
  { id: 'no4', date: '2026-04-04', type: 'info',    title: 'Lettre n°042/MFB/DGTCP', detail: 'Mise à jour des procédures de liquidation publiée.' },
];

// ============== Services aux usagers ==================
window.SERVICES = [
  { audience: 'Fournisseurs et prestataires', icon: 'briefcase', items: [
    'Guide de soumission des factures',
    'Procédures de liquidation et ordonnancement',
    'Formulaire de mandat de paiement',
    'Déclaration de créance',
    'FAQ — délais et modalités de règlement',
  ]},
  { audience: 'Fonctionnaires et agents de l\'État', icon: 'user', items: [
    'Information sur la solde mensuelle',
    'Gestion des avances et acomptes',
    'Remboursement de frais professionnels',
    'Régime des pensions civiles et militaires',
  ]},
  { audience: 'Collectivités locales', icon: 'building', items: [
    'Mécanismes de dotation et transferts',
    'Reddition de comptes',
    'Conventions de coopération financière',
  ]},
  { audience: 'Institutions financières', icon: 'shield', items: [
    'Ouverture de comptes publics',
    'Opérations bancaires de l\'État',
    'Conventions BEAC et correspondants',
  ]},
];

// ============== Textes réglementaires ==================
window.TEXTES = [
  { type: 'Loi', num: 'n° 2024-32', date: '2024-12-30', title: "Loi de finances pour l'année 2025", theme: 'Budget' },
  { type: 'Loi', num: 'n° 2025-18', date: '2025-07-15', title: "Loi de finances rectificative pour 2025", theme: 'Budget' },
  { type: 'Décret', num: 'n° 2025-104', date: '2025-04-08', title: "Décret portant règlement général sur la comptabilité publique", theme: 'Comptabilité' },
  { type: 'Arrêté', num: 'n° 084/MFB', date: '2025-09-12', title: "Arrêté relatif aux délais de paiement des fournisseurs", theme: 'Dépenses' },
  { type: 'Circulaire', num: 'n° 042/MFB/DGTCP', date: '2026-04-20', title: "Circulaire relative à la liquidation des factures fournisseurs", theme: 'Dépenses' },
  { type: 'Instruction', num: 'n° 011/DGTCP', date: '2025-11-04', title: "Instruction comptable sur le compte unique du Trésor", theme: 'Comptabilité' },
  { type: 'Note', num: 'n° 28/DGTCP', date: '2026-02-10', title: "Note de service — calendrier de production des états financiers", theme: 'Comptabilité' },
  { type: 'Convention', num: 'CEMAC-2025', date: '2025-06-22', title: "Convention de coopération avec la BEAC", theme: 'Partenariats' },
];

console.log('[Trésor] data loaded');
