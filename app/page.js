// "use client";
// // page.jsx - Composant Next.js pour NIRD
// import React, { useState } from 'react';
// import { Menu, X, ChevronDown, Leaf, Shield, Users, Laptop, Book, ArrowRight } from 'lucide-react';
// import './styles/nird_css.css'; // Importer le fichier CSS

// export default function NirdApp() {
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

//   const scrollToSection = (id) => {
//     document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
//     setMobileMenuOpen(false);
//   };

//   const navItems = [
//     { id: 'nird', label: 'Qu\'est-ce que NIRD ?' },
//     { id: 'why', label: 'Pourquoi ?' },
//     { id: 'pillars', label: 'Les 3 Piliers' },
//     { id: 'actions', label: 'Actions' },
//     { id: 'actors', label: 'Acteurs' },
//     { id: 'ressources', label: 'Ressources' }
//   ];

//   const problems = [
//     'Ordinateurs déclarés « obsolètes » alors qu\'ils fonctionnent encore',
//     'Coûts très élevés en licences',
//     'Dépendance aux mises à jour',
//     'Stockage des données hors UE',
//     'Écosystèmes fermés'
//   ];

//   const pillars = [
//     {
//       icon: <Users className="w-8 h-8" />,
//       title: 'Inclusion',
//       desc: 'Permettre un accès équitable au numérique pour tous les élèves.',
//       iconClass: 'pillar-icon-blue'
//     },
//     {
//       icon: <Shield className="w-8 h-8" />,
//       title: 'Responsabilité',
//       desc: 'Protéger les données et réduire les dépendances aux géants du numérique.',
//       iconClass: 'pillar-icon-teal'
//     },
//     {
//       icon: <Leaf className="w-8 h-8" />,
//       title: 'Durabilité',
//       desc: 'Réemploi du matériel, sobriété numérique, logiciels libres.',
//       iconClass: 'pillar-icon-green'
//     }
//   ];

//   const actions = [
//     'Promouvoir l\'usage de Linux dans les établissements.',
//     'Réparer et reconditionner les anciens ordinateurs.',
//     'Utiliser des outils libres (LibreOffice, Moodle, Nextcloud…).',
//     'Sensibiliser les élèves à la sobriété numérique.',
//     'Accompagner les écoles dans leur autonomie technologique.'
//   ];

//   const actors = [
//     'Élèves et éco-délégués',
//     'Enseignants et enseignantes',
//     'Directions d\'établissements',
//     'Techniciens réseaux',
//     'Collectivités territoriales',
//     'Associations partenaires',
//     'Services académiques'
//   ];

//   const resources = [
//     { label: 'Site officiel NIRD', url: 'https://nird.forge.apps.education.fr/' },
//     { label: 'Reportage France 3 – Logiciels libres', url: 'https://video.echirolles.fr/w/hVykGUtRZqRen6eiutqRvQ' },
//     { label: 'Vidéo : Ordinateur obsolète', url: 'https://www.youtube.com/watch?v=76T8oubek-c' },
//     { label: 'Présentation NIRD par les élèves', url: 'https://tube-numerique-educatif.apps.education.fr/w/pZCnzPKTYX2iF38Qh4ZGmq' }
//   ];

//   return (
//     <div className="app-container">
//       {/* Header */}
//       <header className="header">
//         <div className="header-background">
//           <div className="header-blob-1"></div>
//           <div className="header-blob-2"></div>
//         </div>
        
//         <div className="header-content">
//           <div className="header-badge">
//             Nuit de l&apos;Info 2025
//           </div>
//           <h1 className="header-title">
//             Comprendre la démarche NIRD
//           </h1>
//           <p className="header-subtitle">
//             Numérique Inclusif, Responsable et Durable
//           </p>
//           <div className="header-cta">
//             <button
//               onClick={() => scrollToSection('nird')}
//               className="btn-discover"
//             >
//               Découvrir NIRD
//               <ChevronDown className="w-5 h-5" />
//             </button>
//           </div>
//         </div>
//       </header>

//       {/* Navigation */}
//       <nav className="nav">
//         <div className="nav-container">
//           <div className="nav-wrapper">
//             <div className="nav-logo">NIRD</div>
            
//             {/* Desktop Navigation */}
//             <div className="nav-desktop">
//               {navItems.map(item => (
//                 <button
//                   key={item.id}
//                   onClick={() => scrollToSection(item.id)}
//                   className="nav-link"
//                 >
//                   {item.label}
//                 </button>
//               ))}
//             </div>

//             {/* Mobile Menu Button */}
//             <button
//               className="nav-mobile-btn"
//               onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//             >
//               {mobileMenuOpen ? <X /> : <Menu />}
//             </button>
//           </div>

//           {/* Mobile Navigation */}
//           {mobileMenuOpen && (
//             <div className="nav-mobile">
//               {navItems.map(item => (
//                 <button
//                   key={item.id}
//                   onClick={() => scrollToSection(item.id)}
//                   className="nav-link"
//                 >
//                   {item.label}
//                 </button>
//               ))}
//             </div>
//           )}
//         </div>
//       </nav>

//       {/* Main Content */}
//       <main className="main-content">
//         {/* Qu'est-ce que NIRD */}
//         <section id="nird" className="section">
//           <div className="section-header">
//             <div className="section-icon">
//               <Laptop className="w-6 h-6 text-teal-600" />
//             </div>
//             <h2 className="section-title">Qu&apos;est-ce que NIRD ?</h2>
//           </div>
//           <p className="section-text">
//             NIRD signifie <span className="text-highlight">Numérique Inclusif, Responsable et Durable</span>.
//             C&apos;est une démarche qui aide les écoles à réduire leur dépendance aux grandes entreprises numériques,
//             tout en adoptant des pratiques plus écologiques, libres et éthiques.
//           </p>
//         </section>

//         {/* Pourquoi NIRD */}
//         <section id="why" className="section section-gradient-orange">
//           <h2 className="section-title section-title-orange mb-6">Pourquoi la démarche NIRD ?</h2>
//           <p className="section-text mb-6">
//             Beaucoup d&apos;établissements scolaires dépendent fortement des Big Tech (Microsoft, Google, Apple…). Résultats :
//           </p>
//           <div className="grid-2">
//             {problems.map((item, i) => (
//               <div key={i} className="card">
//                 <div className="card-dot"></div>
//                 <span className="card-text">{item}</span>
//               </div>
//             ))}
//           </div>
//           <div className="highlight-box">
//             <p className="highlight-text">
//               NIRD propose une transition progressive vers un numérique plus{' '}
//               <span className="highlight-text-bold">libre, durable, respectueux et indépendant</span>.
//             </p>
//           </div>
//         </section>

//         {/* Les 3 Piliers */}
//         <section id="pillars">
//           <h2 className="section-title section-title-center">Les 3 Piliers de NIRD</h2>
//           <div className="grid-3">
//             {pillars.map((pillar, i) => (
//               <div key={i} className="pillar-card">
//                 <div className={`pillar-icon ${pillar.iconClass}`}>
//                   {pillar.icon}
//                 </div>
//                 <h3 className="pillar-title">{pillar.title}</h3>
//                 <p className="pillar-desc">{pillar.desc}</p>
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* Actions */}
//         <section id="actions" className="section">
//           <h2 className="section-title mb-8">Actions menées par NIRD</h2>
//           <div className="action-list">
//             {actions.map((action, i) => (
//               <div key={i} className="action-item">
//                 <div className="action-number">
//                   {i + 1}
//                 </div>
//                 <span className="card-text">{action}</span>
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* Acteurs */}
//         <section id="actors" className="section section-gradient-purple">
//           <h2 className="section-title section-title-purple mb-8">Qui participe au projet NIRD ?</h2>
//           <div className="grid-3 grid-actors">
//             {actors.map((actor, i) => (
//               <div key={i} className="actor-card">
//                 <div className="actor-dot"></div>
//                 <span className="actor-text">{actor}</span>
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* Ressources */}
//         <section id="ressources" className="section">
//           <div className="section-header">
//             <div className="section-icon">
//               <Book className="w-6 h-6 text-teal-600" />
//             </div>
//             <h2 className="section-title">Ressources officielles</h2>
//           </div>
//           <div className="resource-list">
//             {resources.map((resource, i) => (
//               <a
//                 key={i}
//                 href={resource.url}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="resource-link"
//               >
//                 <span className="resource-text">{resource.label}</span>
//                 <ArrowRight className="w-5 h-5 resource-arrow" />
//               </a>
//             ))}
//           </div>
//         </section>
//       </main>

//       {/* Footer */}
//       <footer className="footer">
//         <div className="footer-content">
//           <div className="mb-4">
//             <div className="footer-title">NIRD</div>
//             <p className="footer-subtitle">Numérique Inclusif, Responsable et Durable</p>
//           </div>
//           <div className="footer-divider">
//             <p className="footer-text">Nuit de l&apos;Info 2025 – Projet NIRD</p>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }
// page.jsx - Composant Next.js NIRD avec nouveau design
"use client";
import React, { useState } from 'react';
import { Menu, X, ChevronDown, Leaf, Shield, Users, Laptop, Book, ArrowRight } from 'lucide-react';
import './styles/style.css';

export default function NirdApp() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const navItems = [
    { id: 'nird', label: 'Qu\'est-ce que NIRD ?' },
    { id: 'why', label: 'Pourquoi ?' },
    { id: 'pillars', label: 'Les 3 Piliers' },
    { id: 'actions', label: 'Actions' },
    { id: 'actors', label: 'Acteurs' },
    { id: 'ressources', label: 'Ressources' }
  ];

  const problems = [
    'Ordinateurs déclarés « obsolètes » alors qu\'ils fonctionnent encore',
    'Coûts très élevés en licences logicielles',
    'Dépendance totale aux mises à jour imposées',
    'Stockage des données personnelles hors Union Européenne',
    'Écosystèmes fermés limitant la liberté des utilisateurs'
  ];

  const pillars = [
    {
      icon: <Users className="w-10 h-10" />,
      title: 'Inclusion',
      desc: 'Garantir un accès équitable au numérique pour tous les élèves, sans distinction de moyens ou de compétences.',
      iconClass: 'pillar-icon-blue'
    },
    {
      icon: <Shield className="w-10 h-10" />,
      title: 'Responsabilité',
      desc: 'Protéger les données personnelles et réduire la dépendance aux géants technologiques mondiaux.',
      iconClass: 'pillar-icon-teal'
    },
    {
      icon: <Leaf className="w-10 h-10" />,
      title: 'Durabilité',
      desc: 'Favoriser le réemploi du matériel, la sobriété numérique et l\'utilisation de logiciels libres.',
      iconClass: 'pillar-icon-green'
    }
  ];

  const actions = [
    'Promouvoir l\'usage de Linux et des systèmes libres dans les établissements scolaires',
    'Réparer et reconditionner les anciens ordinateurs pour prolonger leur durée de vie',
    'Utiliser des outils libres et open-source (LibreOffice, Moodle, Nextcloud, etc.)',
    'Sensibiliser les élèves aux enjeux de la sobriété numérique et de l\'empreinte carbone',
    'Accompagner les écoles vers une autonomie technologique et une souveraineté numérique'
  ];

  const actors = [
    'Élèves et éco-délégués',
    'Enseignants et enseignantes',
    'Directions d\'établissements',
    'Techniciens réseaux',
    'Collectivités territoriales',
    'Associations partenaires',
    'Services académiques'
  ];

  const resources = [
    { 
      label: 'Site officiel NIRD - Documentation complète', 
      url: 'https://nird.forge.apps.education.fr/' 
    },
    { 
      label: 'Reportage France 3 - L\'école passe aux logiciels libres', 
      url: 'https://video.echirolles.fr/w/hVykGUtRZqRen6eiutqRvQ' 
    },
    { 
      label: 'Vidéo pédagogique - Comprendre l\'obsolescence programmée', 
      url: 'https://www.youtube.com/watch?v=76T8oubek-c' 
    },
    { 
      label: 'Présentation NIRD par les élèves - Témoignages et retours d\'expérience', 
      url: 'https://tube-numerique-educatif.apps.education.fr/w/pZCnzPKTYX2iF38Qh4ZGmq' 
    }
  ];

  return (
    <div className="app-container">
      {/* Header Hero */}
      <header className="header">
        <div className="header-content">
          <div className="header-badge">
            🚀 Nuit de l&apos;Info 2025
          </div>
          <h1 className="header-title">
            {/* Comprendre la démarche NIRD */}
          </h1>
          <p className="header-subtitle">
            {/* Numérique Inclusif, Responsable et Durable */}
          </p>
          <div className="header-cta">
            <button
              onClick={() => scrollToSection('nird')}
              className="btn-discover"
            >
              Découvrir le projet
              <ChevronDown className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="nav">
        <div className="nav-container">
          <div className="nav-wrapper">
            <div className="nav-logo">NIRD</div>
            
            <div className="nav-desktop">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="nav-link"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              className="nav-mobile-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="nav-mobile">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="nav-link"
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        
        {/* Section: Qu'est-ce que NIRD */}
        <section id="nird" className="section">
          <div className="section-card">
            <div className="section-header">
              <div className="section-icon">
                <Laptop />
              </div>
              <h2 className="section-title">Qu&apos;est-ce que NIRD ?</h2>
            </div>
            <p className="section-text">
              NIRD signifie <span className="text-highlight">Numérique Inclusif, Responsable et Durable</span>. 
              C&apos;est une démarche innovante qui accompagne les établissements scolaires dans leur transition 
              vers un numérique plus éthique et souverain. Notre objectif est de réduire la dépendance aux 
              grandes entreprises technologiques tout en adoptant des pratiques plus écologiques, libres et 
              respectueuses de la vie privée des élèves et des enseignants.
            </p>
          </div>
        </section>

        {/* Section: Pourquoi NIRD */}
        <section id="why" className="section">
          <div className="section-card problem-section">
            <h2 className="section-title mb-6">Pourquoi la démarche NIRD ?</h2>
            <p className="section-text mb-6">
              Aujourd&apos;hui, de nombreux établissements scolaires dépendent fortement des Big Tech 
              (Microsoft, Google, Apple…). Cette dépendance entraîne de nombreux problèmes :
            </p>
            <div className="problem-grid">
              {problems.map((item, i) => (
                <div key={i} className="problem-card">
                  <div className="problem-icon"></div>
                  <span className="section-text">{item}</span>
                </div>
              ))}
            </div>
            <div className="highlight-box">
              <p className="section-text">
                NIRD propose une transition progressive et accompagnée vers un numérique plus{' '}
                <span className="highlight-text-bold">libre, durable, respectueux et indépendant</span>.
              </p>
            </div>
          </div>
        </section>

        {/* Section: Les 3 Piliers */}
        <section id="pillars" className="section">
          <h2 className="section-title section-title-center">
            Les 3 Piliers de NIRD
          </h2>
          <div className="pillars-grid">
            {pillars.map((pillar, i) => (
              <div key={i} className="pillar-card">
                <div className={`pillar-icon ${pillar.iconClass}`}>
                  {pillar.icon}
                </div>
                <h3 className="pillar-title">{pillar.title}</h3>
                <p className="pillar-desc">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section: Actions */}
        <section id="actions" className="section">
          <div className="section-card">
            <h2 className="section-title mb-8">Actions menées par NIRD</h2>
            <div className="action-list">
              {actions.map((action, i) => (
                <div key={i} className="action-item">
                  <div className="action-number">{i + 1}</div>
                  <span className="section-text">{action}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section: Acteurs */}
        <section id="actors" className="section">
          <div className="section-card actors-section">
            <h2 className="section-title mb-8">Qui participe au projet NIRD ?</h2>
            <div className="actors-grid">
              {actors.map((actor, i) => (
                <div key={i} className="actor-card">
                  <div className="actor-dot"></div>
                  <span className="actor-text">{actor}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section: Ressources */}
        <section id="ressources" className="section">
          <div className="section-card">
            <div className="section-header">
              <div className="section-icon">
                <Book />
              </div>
              <h2 className="section-title">Ressources officielles</h2>
            </div>
            <div className="resource-list">
              {resources.map((resource, i) => (
                <a
                  key={i}
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="resource-link"
                >
                  <span className="resource-text">{resource.label}</span>
                  <ArrowRight className="w-5 h-5 resource-arrow" />
                </a>
              ))}
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div>
            <div className="footer-title">NIRD</div>
            <p className="footer-subtitle">Numérique Inclusif, Responsable et Durable</p>
          </div>
          <div className="footer-divider"></div>
          <p className="footer-text">
            © 2025 Nuit de l&apos;Info - Projet NIRD - Tous droits réservés
          </p>
        </div>
      </footer>
    </div>
  );
}