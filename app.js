/**
 * Amit Kumar — Industrial Designer Portfolio
 * Pure Static Web Application (No Node.js or React runtime required)
 */

(function () {
  const {
    INITIAL_SITE_SETTINGS,
    PROJECTS_DATA,
    WORK_EXPERIENCE_DATA,
    EDUCATION_DATA,
    SKILLS_DATA,
    AWARDS_DATA,
  } = window.portfolioData;

  // --- STATE ---
  let currentTab = 'home';
  let selectedProject = null;
  let redDotModalOpen = false;
  let customizerOpen = false;
  let selectedImageModal = null;
  let copiedLink = false;
  let mobileMenuOpen = false;

  let siteSettings = (() => {
    try {
      const saved = localStorage.getItem('portfolio_site_settings');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Error loading settings', e);
    }
    return JSON.parse(JSON.stringify(INITIAL_SITE_SETTINGS));
  })();

  // --- SVG ICON HELPER ---
  function getIconSvg(name, classNames = 'w-4 h-4') {
    const icons = {
      'arrow-right': `<path d="M5 12h14M12 5l7 7-7 7"/>`,
      'arrow-left': `<path d="M19 12H5M12 19l-7-7 7-7"/>`,
      'arrow-down': `<path d="M12 5v14M19 12l-7 7-7-7"/>`,
      'award': `<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>`,
      'sparkles': `<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3z"/><path d="M5 3v4M3 5h4M19 17v4M17 19h4"/>`,
      'file-text': `<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>`,
      'check': `<path d="M20 6 9 17l-5-5"/>`,
      'check-circle-2': `<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>`,
      'x': `<path d="M18 6 6 18M6 6l12 12"/>`,
      'share-2': `<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98"/>`,
      'copy': `<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>`,
      'sliders': `<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>`,
      'maximize-2': `<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>`,
      'chevron-right': `<path d="m9 18 6-6-6-6"/>`,
      'chevron-left': `<path d="m15 18-6-6 6-6"/>`,
      'wrench': `<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>`,
      'layers': `<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 12.5-8.58 3.91a2 2 0 0 1-1.66 0L3.17 12.5"/><path d="m22 17.5-8.58 3.91a2 2 0 0 1-1.66 0L3.17 17.5"/>`,
      'eye': `<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>`,
      'calendar': `<rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="19" y1="10" y2="10"/>`,
      'user': `<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>`,
      'briefcase': `<rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>`,
      'graduation-cap': `<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>`,
      'mail': `<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>`,
      'phone': `<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>`,
      'map-pin': `<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>`,
      'linkedin': `<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>`,
      'rotate-ccw': `<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>`,
      'menu': `<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>`
    };

    const path = icons[name] || icons['sparkles'];
    return `<svg xmlns="http://www.w3.org/2000/svg" class="${classNames}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
  }

  // Set Dynamic Accent CSS Variable
  function applyAccentColor() {
    document.documentElement.style.setProperty('--accent-color', siteSettings.accentColorHex || '#CCFF00');
  }

  // Helper for navigating
  function setTab(tab) {
    currentTab = tab;
    selectedProject = null;
    mobileMenuOpen = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderApp();
  }

  function selectProject(proj) {
    selectedProject = proj;
    currentTab = 'case-study';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderApp();
  }

  function openRedDotModal() {
    redDotModalOpen = true;
    renderApp();
  }

  function closeRedDotModal() {
    redDotModalOpen = false;
    renderApp();
  }

  function openCustomizer() {
    customizerOpen = true;
    renderApp();
  }

  function closeCustomizer() {
    customizerOpen = false;
    renderApp();
  }

  function resetSiteSettings() {
    siteSettings = JSON.parse(JSON.stringify(INITIAL_SITE_SETTINGS));
    try {
      localStorage.removeItem('portfolio_site_settings');
    } catch (e) {}
    applyAccentColor();
    renderApp();
  }

  function saveSiteSettings() {
    try {
      localStorage.setItem('portfolio_site_settings', JSON.stringify(siteSettings));
    } catch (e) {}
    applyAccentColor();
    renderApp();
  }

  // --- COMPONENT RENDERERS ---

  function renderHeader() {
    const navItems = [
      { id: 'home', label: 'Selected Works' },
      { id: 'about', label: 'About' },
      { id: 'experience', label: 'Experience' },
      { id: 'resume', label: 'Resume' },
      { id: 'contact', label: 'Contact' },
    ];

    return `
      <header class="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#F4F4F5] transition-colors">
        <div class="max-w-7xl mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between">
          
          <!-- Brand Logo & Name -->
          <div class="flex items-center gap-3">
            <button onclick="window.app.setTab('home')" class="text-left group">
              <span class="font-display font-bold text-lg text-[#18181B] tracking-tight group-hover:text-neutral-600 transition-colors block">
                ${siteSettings.designerName}
              </span>
              <span class="text-[10px] font-bold text-[#A1A1AA] uppercase tracking-widest block -mt-1">
                Industrial Designer
              </span>
            </button>

            <!-- Red Dot Badge -->
            ${
              siteSettings.redDotWinner
                ? `
              <button 
                onclick="window.app.openRedDotModal()"
                class="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#CCFF00] text-[#18181B] text-[10px] font-bold uppercase tracking-wider hover:bg-[#18181B] hover:text-white transition-colors"
                title="View Red Dot 2025 Award Details"
              >
                ${getIconSvg('award', 'w-3 h-3')}
                <span>Red Dot 2025</span>
              </button>
            `
                : ''
            }
          </div>

          <!-- Desktop Navigation -->
          <nav class="hidden md:flex items-center gap-1 bg-[#FAFAFA] border border-[#F4F4F5] p-1">
            ${navItems
              .map(
                (item) => `
              <button
                onclick="window.app.setTab('${item.id}')"
                class="px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                  currentTab === item.id && !selectedProject
                    ? 'bg-[#18181B] text-white shadow-xs'
                    : 'text-[#71717A] hover:text-[#18181B] hover:bg-white'
                }"
              >
                ${item.label}
              </button>
            `
              )
              .join('')}
          </nav>

          <!-- Right Action Buttons -->
          <div class="flex items-center gap-2">
            <button
              onclick="window.app.openCustomizer()"
              class="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F4F4F5] text-[#18181B] text-xs font-bold uppercase tracking-wider hover:bg-[#18181B] hover:text-white transition-colors"
              title="Customize Theme & Layout"
            >
              ${getIconSvg('sliders', 'w-3.5 h-3.5')}
              <span class="hidden sm:inline">Customize UI</span>
            </button>

            <!-- Mobile Menu Toggle -->
            <button
              onclick="window.app.toggleMobileMenu()"
              class="md:hidden p-2 text-[#18181B] hover:bg-[#F4F4F5]"
            >
              ${getIconSvg('menu', 'w-5 h-5')}
            </button>
          </div>
        </div>

        <!-- Mobile Nav Menu -->
        ${
          mobileMenuOpen
            ? `
          <div class="md:hidden bg-white border-b border-[#F4F4F5] px-4 py-3 space-y-2 animate-fade-in">
            ${navItems
              .map(
                (item) => `
              <button
                onclick="window.app.setTab('${item.id}')"
                class="w-full text-left px-4 py-2.5 text-xs font-bold uppercase tracking-wider ${
                  currentTab === item.id
                    ? 'bg-[#18181B] text-white'
                    : 'text-[#71717A] hover:bg-[#F4F4F5]'
                }"
              >
                ${item.label}
              </button>
            `
              )
              .join('')}
          </div>
        `
            : ''
        }
      </header>
    `;
  }

  function renderHero() {
    const flagshipProject = PROJECTS_DATA.find((p) => p.id === 'spunch') || PROJECTS_DATA[0];

    return `
      <section class="bg-white border-b border-[#F4F4F5] overflow-hidden">
        <div class="max-w-7xl mx-auto px-4 sm:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          <!-- Left Column -->
          <div class="lg:col-span-7 flex flex-col justify-between space-y-8 lg:border-r lg:border-[#F4F4F5] lg:pr-12">
            <div class="space-y-6">
              <div class="flex flex-wrap items-center gap-3">
                <div class="inline-block px-3 py-1 bg-[#CCFF00] text-[10px] font-bold uppercase tracking-widest text-[#18181B]">
                  Senior Industrial Designer
                </div>
              </div>

              <h1 class="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[0.92] tracking-tighter uppercase font-display text-[#18181B]">
                Purity <br />
                <span class="text-[#18181B]">In Utility.</span>
              </h1>

              <p class="text-sm sm:text-base text-[#52525B] leading-relaxed max-w-xl">
                ${siteSettings.taglineBio}
              </p>

              <div class="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onclick="document.getElementById('work').scrollIntoView({ behavior: 'smooth' })"
                  class="inline-flex items-center gap-2 px-6 py-3.5 bg-[#18181B] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#CCFF00] hover:text-[#18181B] transition-colors cursor-pointer"
                >
                  <span>View Selected Works</span>
                  ${getIconSvg('arrow-right', 'w-4 h-4')}
                </button>

                <button
                  onclick="window.app.setTab('resume')"
                  class="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-[#18181B] border border-[#E4E4E7] text-xs font-bold uppercase tracking-widest hover:bg-[#F4F4F5] transition-colors cursor-pointer"
                >
                  ${getIconSvg('file-text', 'w-4 h-4')}
                  <span>Resume & Experience</span>
                </button>
              </div>
            </div>

            <div class="pt-8 border-t border-[#F4F4F5]">
              <div>
                <h4 class="text-[10px] font-bold uppercase tracking-widest text-[#A1A1AA] mb-4">
                  Core Expertise
                </h4>
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-medium text-[#18181B]">
                  <div class="flex items-center gap-2">
                    <div class="w-1.5 h-1.5 bg-[#CCFF00]"></div>
                    <span>CAD Modeling</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <div class="w-1.5 h-1.5 bg-[#CCFF00]"></div>
                    <span>CMF Strategy</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <div class="w-1.5 h-1.5 bg-[#CCFF00]"></div>
                    <span>Rapid Prototyping</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <div class="w-1.5 h-1.5 bg-[#CCFF00]"></div>
                    <span>Design Systems</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Right Column -->
          <div class="lg:col-span-5 flex flex-col justify-between bg-[#FAFAFA] p-6 sm:p-8 border border-[#F4F4F5] space-y-6">
            <div class="flex items-center justify-between">
              <span class="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A1A1AA]">
                Flagship Awarded Concept / 2025
              </span>
              <span class="text-[10px] font-bold uppercase tracking-widest text-[#18181B] bg-[#CCFF00] px-2 py-0.5">
                RED DOT WINNER
              </span>
            </div>

            <div
              onclick="window.app.selectProjectById('${flagshipProject.id}')"
              class="group cursor-pointer bg-white border border-[#F4F4F5] p-4 hover:border-[#CCFF00] transition-colors"
            >
              <div class="relative w-full aspect-[4/3] bg-[#F1F1F1] overflow-hidden flex items-center justify-center">
                <img
                  src="${flagshipProject.heroImage}"
                  alt="${flagshipProject.title}"
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div class="mt-5 space-y-1">
                <h3 class="text-xl font-bold uppercase tracking-tight text-[#18181B] font-display">
                  ${flagshipProject.title}
                </h3>
                <p class="text-xs text-[#71717A]">
                  ${flagshipProject.shortDescription}
                </p>
                <div class="pt-3 flex items-center gap-2 text-[#18181B] group-hover:text-[#CCFF00] transition-colors">
                  <span class="text-[10px] font-bold uppercase tracking-widest">
                    Explore Case Study
                  </span>
                  <div class="w-8 h-[2px] bg-current"></div>
                </div>
              </div>
            </div>

            <div class="grid grid-cols-3 gap-4 pt-4 border-t border-[#E4E4E7] text-center">
              <div>
                <div class="font-display font-bold text-xl text-[#18181B]">5.5+</div>
                <div class="text-[10px] uppercase font-bold text-[#A1A1AA] tracking-wider">Years Exp</div>
              </div>
              <div>
                <div class="font-display font-bold text-xl text-[#18181B]">IIT-B</div>
                <div class="text-[10px] uppercase font-bold text-[#A1A1AA] tracking-wider">M.Des Alumni</div>
              </div>
              <div>
                <div class="font-display font-bold text-xl text-[#18181B]">6+</div>
                <div class="text-[10px] uppercase font-bold text-[#A1A1AA] tracking-wider">Products</div>
              </div>
            </div>
          </div>

        </div>
      </section>
    `;
  }

  function renderProjectCard(project) {
    return `
      <div 
        onclick="window.app.selectProjectById('${project.id}')"
        class="group cursor-pointer bg-white border border-[#F4F4F5] hover:border-[#18181B] transition-all flex flex-col justify-between"
      >
        <div>
          <!-- Thumbnail Viewport -->
          <div class="relative w-full aspect-[16/10] bg-[#F4F4F5] overflow-hidden">
            <img 
              src="${project.heroImage}" 
              alt="${project.title}"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            
            <div class="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
              <span class="px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest bg-[#18181B] text-white">
                ${project.category}
              </span>
              ${
                project.awards && project.awards.length > 0
                  ? `<span class="px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest bg-[#CCFF00] text-[#18181B]">
                      ${project.awards[0]}
                    </span>`
                  : ''
              }
            </div>

            <div class="absolute bottom-3 right-3 px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest bg-white/90 backdrop-blur-xs text-[#18181B]">
              ${project.year}
            </div>
          </div>

          <!-- Card Body -->
          <div class="p-6 space-y-3">
            <div class="text-[10px] font-bold uppercase tracking-widest text-[#A1A1AA]">
              ${project.tagline}
            </div>

            <h3 class="font-display font-bold text-xl sm:text-2xl text-[#18181B] uppercase tracking-tight group-hover:text-black transition-colors">
              ${project.title}
            </h3>

            <p class="text-xs text-[#52525B] leading-relaxed line-clamp-3 font-sans">
              ${project.shortDescription}
            </p>
          </div>
        </div>

        <!-- Footer Bar -->
        <div class="p-6 pt-0 flex items-center justify-between border-t border-[#F4F4F5] mt-4">
          <div class="flex flex-wrap gap-1">
            ${project.tools
              .slice(0, 3)
              .map(
                (tool) => `
              <span class="px-2 py-0.5 bg-[#F4F4F5] text-[#71717A] text-[9px] font-medium uppercase tracking-wider">
                ${tool}
              </span>
            `
              )
              .join('')}
          </div>

          <div class="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-[#18181B] group-hover:text-[#CCFF00] group-hover:translate-x-1 transition-all">
            <span>Explore</span>
            ${getIconSvg('arrow-right', 'w-3.5 h-3.5')}
          </div>
        </div>
      </div>
    `;
  }

  function renderProjectGrid() {
    // Sort projects by siteSettings.projectOrder
    const sortedProjects = [...PROJECTS_DATA].sort((a, b) => {
      const indexA = siteSettings.projectOrder.indexOf(a.id);
      const indexB = siteSettings.projectOrder.indexOf(b.id);
      return (indexA === -1 ? 99 : indexA) - (indexB === -1 ? 99 : indexB);
    });

    return `
      <section id="work" class="max-w-7xl mx-auto px-4 sm:px-8 py-16 space-y-10">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#F4F4F5] pb-6">
          <div>
            <div class="text-[10px] font-bold text-[#A1A1AA] uppercase tracking-[0.2em]">
              Selected Portfolio / 2019 – 2025
            </div>
            <h2 class="font-display font-bold text-3xl sm:text-4xl text-[#18181B] uppercase tracking-tight mt-1">
              Industrial Hardware & CMF Works
            </h2>
          </div>
          <div class="text-xs text-[#71717A] max-w-xs font-sans">
            Deep-dive industrial design case studies covering CAD surface modeling, CMF strategies, and physical ergonomics.
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          ${sortedProjects.map((p) => renderProjectCard(p)).join('')}
        </div>
      </section>
    `;
  }

  function renderCmfTeaser() {
    return `
      <section class="bg-[#18181B] text-white py-16 border-y border-black">
        <div class="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-neutral-800 pb-6">
            <div>
              <span class="text-[10px] font-bold text-[#CCFF00] uppercase tracking-[0.2em] font-display">
                Material Philosophy
              </span>
              <h2 class="font-display font-bold text-3xl sm:text-4xl uppercase tracking-tight mt-1">
                CMF & Tactile Architecture
              </h2>
            </div>
            <p class="text-xs text-neutral-400 max-w-md font-sans leading-relaxed">
              Color, Material, and Finish strategies engineered to create emotional resonance, tactile feedback, and durable longevity in mass hardware.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="bg-neutral-900 border border-neutral-800 p-6 space-y-4">
              <div class="w-8 h-8 bg-[#CCFF00] text-[#18181B] font-bold font-display flex items-center justify-center text-xs">
                01
              </div>
              <h3 class="font-display font-bold text-lg uppercase">Architectural Anodizing</h3>
              <p class="text-xs text-neutral-400 leading-relaxed font-sans">
                6061-T6 aluminum surfaces with bead-blasted satin anodizing bath control, delivering fingerprint resistance and tactile cool-touch luxury.
              </p>
            </div>

            <div class="bg-neutral-900 border border-neutral-800 p-6 space-y-4">
              <div class="w-8 h-8 bg-[#CCFF00] text-[#18181B] font-bold font-display flex items-center justify-center text-xs">
                02
              </div>
              <h3 class="font-display font-bold text-lg uppercase">Tactile Control Points</h3>
              <p class="text-xs text-neutral-400 leading-relaxed font-sans">
                Knurled aluminum rotary knobs, spring-damped push buttons, and high-contrast light indicators engineered for fixed-function muscle memory.
              </p>
            </div>

            <div class="bg-neutral-900 border border-neutral-800 p-6 space-y-4">
              <div class="w-8 h-8 bg-[#CCFF00] text-[#18181B] font-bold font-display flex items-center justify-center text-xs">
                03
              </div>
              <h3 class="font-display font-bold text-lg uppercase">Textured Mold Grains</h3>
              <p class="text-xs text-neutral-400 leading-relaxed font-sans">
                Diamond-pyramid micro-grain mold textures for PC thermoforming and ABS injection shells, masking scratches under heavy usage.
              </p>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderAwardsSection() {
    return `
      <section class="max-w-7xl mx-auto px-4 sm:px-8 py-16 space-y-8">
        <div class="border-b border-[#F4F4F5] pb-6">
          <div class="text-[10px] font-bold text-[#A1A1AA] uppercase tracking-[0.2em]">
            Honors & Exhibitions
          </div>
          <h2 class="font-display font-bold text-3xl sm:text-4xl text-[#18181B] uppercase tracking-tight mt-1">
            Awards & Recognitions
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          ${AWARDS_DATA.map(
            (award) => `
            <div class="bg-white border border-[#F4F4F5] p-6 space-y-4 hover:border-[#18181B] transition-colors flex flex-col justify-between">
              <div class="space-y-3">
                <div class="flex items-center justify-between">
                  <span class="px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest bg-[#CCFF00] text-[#18181B]">
                    ${award.badgeText}
                  </span>
                  <span class="text-xs font-bold text-[#A1A1AA]">${award.year}</span>
                </div>

                <h3 class="font-display font-bold text-xl text-[#18181B] uppercase tracking-tight">
                  ${award.title}
                </h3>

                <div class="text-xs font-bold text-[#71717A] uppercase tracking-wider">
                  ${award.organization}
                </div>

                <p class="text-xs text-[#52525B] leading-relaxed font-sans">
                  ${award.description}
                </p>
              </div>

              ${
                award.id === 'award-1'
                  ? `
                <button
                  onclick="window.app.openRedDotModal()"
                  class="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#18181B] hover:text-[#CCFF00] pt-4 border-t border-[#F4F4F5] transition-colors"
                >
                  <span>View Red Dot Showcase</span>
                  ${getIconSvg('arrow-right', 'w-3.5 h-3.5')}
                </button>
              `
                  : ''
              }
            </div>
          `
          ).join('')}
        </div>
      </section>
    `;
  }

  function renderAboutSection() {
    return `
      <section class="max-w-7xl mx-auto px-4 sm:px-8 py-16 space-y-12">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          <!-- Left Column Profile -->
          <div class="lg:col-span-5 space-y-6">
            <div class="relative aspect-[4/5] bg-[#F4F4F5] overflow-hidden border border-[#E4E4E7]">
              <img 
                src="/images/amit_kumar.jpg" 
                alt="Amit Kumar Industrial Designer" 
                class="w-full h-full object-cover object-top"
                onerror="this.src='https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80'"
              />
              <div class="absolute bottom-4 left-4 right-4 p-4 bg-white/95 backdrop-blur-md border border-[#F4F4F5]">
                <div class="font-display font-bold text-base uppercase text-[#18181B]">${siteSettings.designerName}</div>
                <div class="text-xs text-[#71717A] uppercase tracking-wider font-semibold">M.Des Industrial Design (IIT Bombay)</div>
              </div>
            </div>

            <div class="p-6 bg-white border border-[#F4F4F5] space-y-3">
              <div class="text-[10px] font-bold text-[#A1A1AA] uppercase tracking-widest">Academic Pedigree</div>
              <div class="space-y-2 text-xs font-medium text-[#18181B]">
                <div class="flex items-center justify-between py-1 border-b border-[#F4F4F5]">
                  <span>IIT Bombay (IDC)</span>
                  <span class="font-bold text-[#71717A]">M.Des (2020–2023)</span>
                </div>
                <div class="flex items-center justify-between py-1 border-b border-[#F4F4F5]">
                  <span>NIFT Kangra</span>
                  <span class="font-bold text-[#71717A]">B.Des (2014–2018)</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Right Column Bio & Philosophy -->
          <div class="lg:col-span-7 space-y-8">
            <div>
              <span class="text-[10px] font-bold text-[#A1A1AA] uppercase tracking-[0.2em] font-display">
                Biography & Approach
              </span>
              <h2 class="font-display font-bold text-3xl sm:text-5xl text-[#18181B] uppercase tracking-tight mt-1">
                Engineering Tangible Elegance
              </h2>
            </div>

            <p class="text-sm sm:text-base text-[#52525B] leading-relaxed font-sans">
              I am an Industrial Designer with over 5.5 years of industry experience across consumer hardware, wristwatches, travel luggage, mobility solutions, and bespoke lighting. Graduating with a Master's in Industrial Design from the Industrial Design Centre (IDC), IIT Bombay, my practice is grounded in human-centered ergonomics, manufacturing feasibility, and tactile physical interaction.
            </p>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div class="p-5 bg-white border border-[#F4F4F5] space-y-2">
                <h4 class="font-display font-bold text-sm uppercase text-[#18181B]">Design Philosophy</h4>
                <p class="text-xs text-[#52525B] leading-relaxed font-sans">
                  "Purity in Utility" — Products should speak clearly through their form, tactile feedback, and material integrity without relying on unnecessary decorative clutter.
                </p>
              </div>

              <div class="p-5 bg-white border border-[#F4F4F5] space-y-2">
                <h4 class="font-display font-bold text-sm uppercase text-[#18181B]">Manufacturing Feasibility</h4>
                <p class="text-xs text-[#52525B] leading-relaxed font-sans">
                  Extensive expertise collaborating directly with mother factories (Yamagata Casio Japan, VIP mass production plants) to ensure CAD files translate flawlessly to tooling.
                </p>
              </div>
            </div>

            <!-- Education Timeline -->
            <div class="space-y-4 pt-6 border-t border-[#F4F4F5]">
              <h3 class="font-display font-bold text-xl uppercase text-[#18181B]">Education History</h3>
              <div class="space-y-4">
                ${EDUCATION_DATA.map(
                  (edu) => `
                  <div class="p-4 bg-white border border-[#F4F4F5] space-y-1">
                    <div class="flex items-center justify-between">
                      <h4 class="font-display font-bold text-sm text-[#18181B]">${edu.degree}</h4>
                      <span class="text-[10px] font-bold uppercase tracking-wider text-[#A1A1AA]">${edu.period}</span>
                    </div>
                    <div class="text-xs font-semibold text-[#71717A]">${edu.institution}</div>
                    ${
                      edu.highlights
                        ? `<p class="text-xs text-[#52525B] mt-2 font-sans">${edu.highlights}</p>`
                        : ''
                    }
                  </div>
                `
                ).join('')}
              </div>
            </div>

            <div class="pt-4">
              <button
                onclick="window.app.setTab('contact')"
                class="inline-flex items-center gap-2 px-6 py-3 bg-[#18181B] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#CCFF00] hover:text-[#18181B] transition-colors"
              >
                <span>Initiate Contact</span>
                ${getIconSvg('arrow-right', 'w-4 h-4')}
              </button>
            </div>

          </div>
        </div>
      </section>
    `;
  }

  function renderSkillsSection() {
    // Group skills by category
    const categories = ['3D & CAD', 'Rendering & Visuals', 'Adobe Suite', 'Design & Strategy'];

    return `
      <section class="max-w-7xl mx-auto px-4 sm:px-8 py-16 space-y-12">
        <div class="border-b border-[#F4F4F5] pb-6">
          <div class="text-[10px] font-bold text-[#A1A1AA] uppercase tracking-[0.2em]">
            Technical Competencies
          </div>
          <h2 class="font-display font-bold text-3xl sm:text-4xl text-[#18181B] uppercase tracking-tight mt-1">
            Software & Core Expertise
          </h2>
        </div>

        <div class="space-y-10">
          ${categories
            .map((cat) => {
              const catSkills = SKILLS_DATA.filter((s) => s.category === cat);
              if (catSkills.length === 0) return '';

              return `
              <div class="space-y-4">
                <h3 class="font-display font-bold text-lg uppercase text-[#18181B] border-l-2 border-[#CCFF00] pl-3">
                  ${cat}
                </h3>

                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  ${catSkills
                    .map(
                      (skill) => `
                    <div class="p-5 bg-white border border-[#F4F4F5] space-y-2 hover:border-[#18181B] transition-colors">
                      <div class="flex items-center justify-between">
                        <span class="font-display font-bold text-base text-[#18181B] uppercase">${skill.name}</span>
                        <span class="px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest bg-[#CCFF00] text-[#18181B]">
                          ${skill.proficiency}
                        </span>
                      </div>
                      <p class="text-xs text-[#52525B] leading-relaxed font-sans">${skill.description}</p>
                    </div>
                  `
                    )
                    .join('')}
                </div>
              </div>
            `;
            })
            .join('')}
        </div>
      </section>
    `;
  }

  function renderExperienceTimeline() {
    return `
      <section class="max-w-7xl mx-auto px-4 sm:px-8 py-16 space-y-10">
        <div class="border-b border-[#F4F4F5] pb-6">
          <div class="text-[10px] font-bold text-[#A1A1AA] uppercase tracking-[0.2em]">
            Career Chronology
          </div>
          <h2 class="font-display font-bold text-3xl sm:text-4xl text-[#18181B] uppercase tracking-tight mt-1">
            Work Experience
          </h2>
        </div>

        <div class="relative border-l-2 border-[#F4F4F5] ml-4 sm:ml-6 space-y-8 pl-6 sm:pl-8">
          ${WORK_EXPERIENCE_DATA.map(
            (item) => `
            <div class="relative space-y-3 group">
              <!-- Timeline Dot -->
              <div class="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 bg-white border-2 border-[#18181B] group-hover:bg-[#CCFF00] transition-colors"></div>

              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <div>
                  <h3 class="font-display font-bold text-xl text-[#18181B] uppercase tracking-tight">
                    ${item.role}
                  </h3>
                  <div class="text-xs font-bold text-[#71717A] uppercase tracking-wider">
                    ${item.company} &bull; ${item.location}
                  </div>
                </div>

                <div class="inline-block px-3 py-1 bg-[#F4F4F5] text-[10px] font-bold uppercase tracking-widest text-[#18181B] self-start sm:self-auto">
                  ${item.period}
                </div>
              </div>

              <p class="text-xs text-[#52525B] leading-relaxed font-sans max-w-3xl">
                ${item.description}
              </p>

              ${
                item.deliverables && item.deliverables.length > 0
                  ? `
                <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                  ${item.deliverables
                    .map(
                      (d) => `
                    <li class="flex items-start gap-2 text-xs text-[#18181B] font-medium">
                      <span class="w-1.5 h-1.5 bg-[#CCFF00] mt-1.5 flex-shrink-0"></span>
                      <span>${d}</span>
                    </li>
                  `
                    )
                    .join('')}
                </ul>
              `
                  : ''
              }
            </div>
          `
          ).join('')}
        </div>
      </section>
    `;
  }

  function renderResumeView() {
    return `
      <section class="max-w-5xl mx-auto px-4 sm:px-8 py-12 space-y-10">
        <!-- Top Action Bar -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 bg-white border border-[#F4F4F5]">
          <div>
            <h1 class="font-display font-bold text-2xl text-[#18181B] uppercase">${siteSettings.designerName} — Curriculum Vitae</h1>
            <p class="text-xs text-[#71717A]">M.Des Industrial Design (IIT Bombay) &bull; Red Dot Award Winner 2025</p>
          </div>

          <button
            onclick="window.print()"
            class="inline-flex items-center gap-2 px-5 py-2.5 bg-[#18181B] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#CCFF00] hover:text-[#18181B] transition-colors"
          >
            ${getIconSvg('file-text', 'w-4 h-4')}
            <span>Print / Save PDF</span>
          </button>
        </div>

        <!-- Resume Content Sheet -->
        <div class="bg-white border border-[#F4F4F5] p-8 sm:p-12 space-y-10 shadow-xs">
          <!-- Header info -->
          <div class="border-b border-[#F4F4F5] pb-8 space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 class="font-display font-bold text-3xl sm:text-4xl text-[#18181B] uppercase">${siteSettings.designerName}</h2>
                <div class="text-sm font-bold text-[#71717A] uppercase tracking-wider">${siteSettings.headlineTitle}</div>
              </div>

              <div class="text-xs text-[#52525B] space-y-1 font-medium sm:text-right">
                <div>Email: <a href="mailto:${siteSettings.email}" class="underline font-bold text-[#18181B]">${siteSettings.email}</a></div>
                <div>Phone: ${siteSettings.phone}</div>
                <div>Location: ${siteSettings.location}</div>
                <div>LinkedIn: <a href="${siteSettings.linkedin}" target="_blank" class="underline font-bold text-[#18181B]">View Profile</a></div>
              </div>
            </div>

            <p class="text-xs text-[#52525B] leading-relaxed max-w-3xl font-sans pt-2">
              ${siteSettings.taglineBio}
            </p>
          </div>

          <!-- Experience section -->
          <div class="space-y-6">
            <h3 class="font-display font-bold text-xl uppercase text-[#18181B] border-b-2 border-[#18181B] pb-2">
              Work Experience
            </h3>

            <div class="space-y-6">
              ${WORK_EXPERIENCE_DATA.map(
                (exp) => `
                <div class="space-y-2">
                  <div class="flex flex-col sm:flex-row sm:items-center justify-between">
                    <div>
                      <span class="font-display font-bold text-base text-[#18181B] uppercase">${exp.role}</span>
                      <span class="text-xs font-bold text-[#71717A] uppercase"> &bull; ${exp.company} (${exp.location})</span>
                    </div>
                    <span class="text-xs font-bold text-[#A1A1AA] uppercase">${exp.period}</span>
                  </div>
                  <p class="text-xs text-[#52525B] font-sans leading-relaxed">${exp.description}</p>
                </div>
              `
              ).join('')}
            </div>
          </div>

          <!-- Education section -->
          <div class="space-y-6">
            <h3 class="font-display font-bold text-xl uppercase text-[#18181B] border-b-2 border-[#18181B] pb-2">
              Education
            </h3>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              ${EDUCATION_DATA.map(
                (edu) => `
                <div class="p-4 bg-[#FAFAFA] border border-[#F4F4F5] space-y-1">
                  <div class="font-display font-bold text-sm text-[#18181B]">${edu.degree}</div>
                  <div class="text-xs font-bold text-[#71717A]">${edu.institution}</div>
                  <div class="text-[10px] text-[#A1A1AA] font-bold uppercase">${edu.period} &bull; ${edu.location}</div>
                </div>
              `
              ).join('')}
            </div>
          </div>

          <!-- Awards section -->
          <div class="space-y-6">
            <h3 class="font-display font-bold text-xl uppercase text-[#18181B] border-b-2 border-[#18181B] pb-2">
              Key Awards & Honors
            </h3>

            <div class="space-y-3">
              ${AWARDS_DATA.map(
                (a) => `
                <div class="flex items-start justify-between text-xs font-sans">
                  <div>
                    <span class="font-bold text-[#18181B]">${a.title}</span> — <span class="text-[#71717A]">${a.organization}</span> (${a.project})
                  </div>
                  <span class="font-bold text-[#18181B] ml-4">${a.year}</span>
                </div>
              `
              ).join('')}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderContactView() {
    return `
      <section class="max-w-7xl mx-auto px-4 sm:px-8 py-16 space-y-12">
        <div class="border-b border-[#F4F4F5] pb-6">
          <div class="text-[10px] font-bold text-[#A1A1AA] uppercase tracking-[0.2em]">
            Get In Touch
          </div>
          <h2 class="font-display font-bold text-3xl sm:text-5xl text-[#18181B] uppercase tracking-tight mt-1">
            Let's Collaborate
          </h2>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <!-- Left Info Cards -->
          <div class="lg:col-span-5 space-y-6">
            <p class="text-sm text-[#52525B] font-sans leading-relaxed">
              Open for senior industrial design roles, consultancy, bespoke timepiece CMF strategy, and hardware product development globally.
            </p>

            <div class="space-y-4">
              <a 
                href="mailto:${siteSettings.email}" 
                class="flex items-center gap-4 p-5 bg-white border border-[#F4F4F5] hover:border-[#18181B] transition-colors group"
              >
                <div class="p-3 bg-[#CCFF00] text-[#18181B]">
                  ${getIconSvg('mail', 'w-5 h-5')}
                </div>
                <div>
                  <div class="text-[10px] font-bold text-[#A1A1AA] uppercase tracking-widest">Email Address</div>
                  <div class="font-display font-bold text-sm text-[#18181B] group-hover:underline">${siteSettings.email}</div>
                </div>
              </a>

              <a 
                href="tel:${siteSettings.phone.replace(/\s+/g, '')}" 
                class="flex items-center gap-4 p-5 bg-white border border-[#F4F4F5] hover:border-[#18181B] transition-colors group"
              >
                <div class="p-3 bg-[#CCFF00] text-[#18181B]">
                  ${getIconSvg('phone', 'w-5 h-5')}
                </div>
                <div>
                  <div class="text-[10px] font-bold text-[#A1A1AA] uppercase tracking-widest">Phone Number</div>
                  <div class="font-display font-bold text-sm text-[#18181B] group-hover:underline">${siteSettings.phone}</div>
                </div>
              </a>

              <div class="flex items-center gap-4 p-5 bg-white border border-[#F4F4F5]">
                <div class="p-3 bg-[#CCFF00] text-[#18181B]">
                  ${getIconSvg('map-pin', 'w-5 h-5')}
                </div>
                <div>
                  <div class="text-[10px] font-bold text-[#A1A1AA] uppercase tracking-widest">Location</div>
                  <div class="font-display font-bold text-sm text-[#18181B]">${siteSettings.location}</div>
                </div>
              </div>

              <a 
                href="${siteSettings.linkedin}" 
                target="_blank" 
                class="flex items-center gap-4 p-5 bg-white border border-[#F4F4F5] hover:border-[#18181B] transition-colors group"
              >
                <div class="p-3 bg-[#CCFF00] text-[#18181B]">
                  ${getIconSvg('linkedin', 'w-5 h-5')}
                </div>
                <div>
                  <div class="text-[10px] font-bold text-[#A1A1AA] uppercase tracking-widest">LinkedIn Profile</div>
                  <div class="font-display font-bold text-sm text-[#18181B] group-hover:underline">Connect on LinkedIn</div>
                </div>
              </a>
            </div>
          </div>

          <!-- Right Contact Form -->
          <div class="lg:col-span-7 bg-white p-8 border border-[#F4F4F5] space-y-6">
            <h3 class="font-display font-bold text-xl uppercase text-[#18181B]">Send Direct Message</h3>

            <form onsubmit="window.app.handleContactSubmit(event)" class="space-y-4">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="space-y-1">
                  <label class="text-[10px] font-bold uppercase tracking-wider text-[#71717A]">Your Name</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="e.g. Sarah Jenkins" 
                    class="w-full px-4 py-3 border border-[#E4E4E7] text-xs font-medium focus:outline-none focus:border-[#18181B]"
                  />
                </div>
                <div class="space-y-1">
                  <label class="text-[10px] font-bold uppercase tracking-wider text-[#71717A]">Email Address</label>
                  <input 
                    type="email" 
                    required 
                    placeholder="s.jenkins@company.com" 
                    class="w-full px-4 py-3 border border-[#E4E4E7] text-xs font-medium focus:outline-none focus:border-[#18181B]"
                  />
                </div>
              </div>

              <div class="space-y-1">
                <label class="text-[10px] font-bold uppercase tracking-wider text-[#71717A]">Project Subject / Inquiry</label>
                <input 
                  type="text" 
                  required 
                  placeholder="e.g. Consumer Hardware CMF & Prototyping" 
                  class="w-full px-4 py-3 border border-[#E4E4E7] text-xs font-medium focus:outline-none focus:border-[#18181B]"
                />
              </div>

              <div class="space-y-1">
                <label class="text-[10px] font-bold uppercase tracking-wider text-[#71717A]">Message Details</label>
                <textarea 
                  rows="5" 
                  required 
                  placeholder="Describe your design project, timeline, and scope requirements..."
                  class="w-full px-4 py-3 border border-[#E4E4E7] text-xs font-medium focus:outline-none focus:border-[#18181B]"
                ></textarea>
              </div>

              <button
                type="submit"
                class="w-full py-4 bg-[#18181B] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#CCFF00] hover:text-[#18181B] transition-colors cursor-pointer"
              >
                Submit Inquiry
              </button>
            </form>
          </div>
        </div>
      </section>
    `;
  }

  function renderCaseStudyView() {
    if (!selectedProject) return '';
    const proj = selectedProject;

    // Prev / Next Project
    const currentIndex = PROJECTS_DATA.findIndex((p) => p.id === proj.id);
    const prevProj = PROJECTS_DATA[currentIndex > 0 ? currentIndex - 1 : PROJECTS_DATA.length - 1];
    const nextProj = PROJECTS_DATA[currentIndex < PROJECTS_DATA.length - 1 ? currentIndex + 1 : 0];

    return `
      <article class="min-h-screen bg-white text-[#18181B] pb-24 animate-fade-in">
        <!-- Floating Back Bar -->
        <div class="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#F4F4F5] px-4 sm:px-8 py-3 flex items-center justify-between">
          <button
            onclick="window.app.setTab('home')"
            class="inline-flex items-center gap-2 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest bg-[#18181B] text-[#CCFF00] hover:bg-black transition-colors cursor-pointer"
          >
            ${getIconSvg('arrow-left', 'w-3.5 h-3.5 text-[#CCFF00]')}
            <span>Back to All Works</span>
          </button>

          <div class="hidden sm:flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#71717A]">
            <span>${proj.category}</span>
            <span>/</span>
            <span class="text-[#18181B]">${proj.title}</span>
          </div>

          <button
            onclick="window.app.copyCaseStudyLink()"
            class="p-2 bg-[#FAFAFA] border border-[#F4F4F5] hover:border-[#18181B] text-[#18181B] transition-colors"
            title="Share case study link"
          >
            ${copiedLink ? getIconSvg('check', 'w-4 h-4 text-[#18181B]') : getIconSvg('share-2', 'w-4 h-4')}
          </button>
        </div>

        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-12">
          <!-- Hero Header -->
          <header class="space-y-6">
            <div class="space-y-3">
              <div class="flex flex-wrap items-center gap-2">
                <span class="px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest bg-[#18181B] text-[#CCFF00]">
                  ${proj.category}
                </span>
                ${
                  proj.awards && proj.awards.length > 0
                    ? `
                  <button
                    onclick="window.app.openRedDotModal()"
                    class="inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest bg-[#CCFF00] text-[#18181B] hover:bg-[#18181B] hover:text-white transition-colors cursor-pointer"
                  >
                    ${getIconSvg('award', 'w-3.5 h-3.5')}
                    <span>${proj.awards[0]}</span>
                  </button>
                `
                    : ''
                }
              </div>

              <h1 class="font-display font-bold text-3xl sm:text-5xl lg:text-6xl text-[#18181B] tracking-tight leading-[1.1] uppercase">
                ${proj.title}
              </h1>
              <p class="text-base sm:text-lg text-[#52525B] font-sans leading-relaxed max-w-3xl">
                ${proj.shortDescription}
              </p>
            </div>

            <!-- Metadata Cards -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 bg-white border border-[#F4F4F5]">
              <div>
                <span class="text-[9px] font-bold text-[#A1A1AA] uppercase tracking-widest block">Client / Organization</span>
                <span class="text-xs font-bold text-[#18181B] uppercase tracking-wider mt-0.5 block">${proj.client}</span>
                ${
                  proj.project_guide
                    ? `<span class="text-[10px] text-[#71717A] mt-1 block">Guide: ${proj.project_guide}</span>`
                    : ''
                }
              </div>
              <div>
                <span class="text-[9px] font-bold text-[#A1A1AA] uppercase tracking-widest block">Role & Scope</span>
                <span class="text-xs font-bold text-[#18181B] uppercase tracking-wider mt-0.5 block">${proj.role}</span>
              </div>
              <div>
                <span class="text-[9px] font-bold text-[#A1A1AA] uppercase tracking-widest block">Year</span>
                <span class="text-xs font-bold text-[#18181B] uppercase tracking-wider mt-0.5 block">${proj.year}</span>
              </div>
              <div>
                <span class="text-[9px] font-bold text-[#A1A1AA] uppercase tracking-widest block">Tools Used</span>
                <span class="text-xs font-bold text-[#18181B] uppercase tracking-wider mt-0.5 block">${proj.tools.slice(0, 3).join(', ')}</span>
              </div>
            </div>

            <!-- Hero Image -->
            <div class="relative aspect-[16/9] border border-[#E4E4E7] bg-[#18181B]">
              <img
                src="${proj.heroImage}"
                alt="${proj.title}"
                class="w-full h-full object-cover object-center"
              />
              <button
                onclick="window.app.openImageModal('${proj.heroImage}')"
                class="absolute bottom-4 right-4 p-2.5 bg-[#18181B] text-[#CCFF00] border border-[#CCFF00]/40 hover:bg-[#CCFF00] hover:text-[#18181B] transition-colors"
                title="Expand full screen"
              >
                ${getIconSvg('maximize-2', 'w-4 h-4')}
              </button>
            </div>
          </header>

          <!-- Executive Overview -->
          <section class="bg-white p-6 sm:p-8 border border-[#F4F4F5] space-y-6">
            <div class="space-y-2">
              <span class="text-[10px] font-bold text-[#A1A1AA] uppercase tracking-[0.2em] font-display">
                01. Executive Overview & Brief
              </span>
              <h2 class="font-display font-bold text-2xl sm:text-3xl text-[#18181B] uppercase tracking-tight">
                Project Background
              </h2>
            </div>

            <p class="text-sm sm:text-base text-[#52525B] font-sans leading-relaxed">
              ${proj.overview}
            </p>

            <div class="p-5 bg-[#FAFAFA] border-l-4 border-[#18181B] space-y-2">
              <h3 class="font-display font-bold text-sm uppercase text-[#18181B]">The Primary Challenge</h3>
              <p class="text-xs text-[#52525B] leading-relaxed font-sans">${proj.challenge}</p>
            </div>
          </section>

          <!-- Key Insights -->
          ${
            proj.keyInsights && proj.keyInsights.length > 0
              ? `
            <section class="bg-white p-6 sm:p-8 border border-[#F4F4F5] space-y-6">
              <span class="text-[10px] font-bold text-[#A1A1AA] uppercase tracking-[0.2em] font-display">
                02. User Research & Discoveries
              </span>
              <h2 class="font-display font-bold text-2xl sm:text-3xl text-[#18181B] uppercase tracking-tight">
                Contextual Inquiry Insights
              </h2>

              <p class="text-xs text-[#52525B] font-sans">${proj.research}</p>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                ${proj.keyInsights
                  .map(
                    (insight, idx) => `
                  <div class="p-4 bg-[#FAFAFA] border border-[#F4F4F5] flex items-start gap-3">
                    <span class="w-6 h-6 bg-[#CCFF00] text-[#18181B] font-bold font-display flex items-center justify-center text-xs flex-shrink-0">
                      ${idx + 1}
                    </span>
                    <p class="text-xs text-[#18181B] font-medium leading-relaxed">${insight}</p>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </section>
          `
              : ''
          }

          <!-- P2 Air Purifier Special Deep Dive Tables -->
          ${
            proj.id === 'air-purifier-redesign'
              ? `
            <!-- Air Pollution Context -->
            <section class="bg-white p-6 sm:p-8 border border-[#F4F4F5] space-y-6">
              <span class="text-[10px] font-bold text-[#A1A1AA] uppercase tracking-[0.2em] font-display">
                03. Macro Problem Statement
              </span>
              <h2 class="font-display font-bold text-2xl sm:text-3xl text-[#18181B] uppercase tracking-tight">
                Air Pollution & Market Needs
              </h2>

              <div class="p-4 bg-[#FAFAFA] text-xs font-semibold text-[#18181B] border-l-4 border-[#CCFF00]">
                ${proj.pollutionContext.summary}
              </div>

              <!-- PM2.5 Table -->
              <div class="overflow-x-auto border border-[#F4F4F5]">
                <table class="w-full text-left text-xs font-sans">
                  <thead class="bg-[#18181B] text-white font-display uppercase">
                    <tr>
                      <th class="p-3">Country</th>
                      <th class="p-3">PM2.5 Concentration (µg/m³)</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-[#F4F4F5]">
                    ${proj.pollutionContext.pm25Stats
                      .map(
                        (stat) => `
                      <tr class="${stat.country === 'India' ? 'bg-[#CCFF00]/20 font-bold' : ''}">
                        <td class="p-3">${stat.country}</td>
                        <td class="p-3">${stat.value}</td>
                      </tr>
                    `
                      )
                      .join('')}
                  </tbody>
                </table>
              </div>

              <!-- Competitor Analysis Table -->
              <div class="pt-4 space-y-3">
                <h3 class="font-display font-bold text-lg uppercase text-[#18181B]">Competitor Matrix Benchmark</h3>
                <div class="overflow-x-auto border border-[#F4F4F5]">
                  <table class="w-full text-left text-xs font-sans whitespace-nowrap">
                    <thead class="bg-[#18181B] text-white font-display uppercase">
                      <tr>
                        <th class="p-3">Brand & Model</th>
                        <th class="p-3">Area</th>
                        <th class="p-3">Power</th>
                        <th class="p-3">Filters</th>
                        <th class="p-3">Price</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-[#F4F4F5]">
                      ${proj.competitorMatrix
                        .slice(0, 7)
                        .map(
                          (m) => `
                        <tr>
                          <td class="p-3 font-bold">${m.brand} ${m.model}</td>
                          <td class="p-3">${m.area}</td>
                          <td class="p-3">${m.power}</td>
                          <td class="p-3">${m.filters}</td>
                          <td class="p-3 font-bold text-[#18181B]">${m.price}</td>
                        </tr>
                      `
                        )
                        .join('')}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          `
              : ''
          }

          <!-- CMF Exploration -->
          ${
            proj.cmfExploration
              ? `
            <section class="bg-white p-6 sm:p-8 border border-[#F4F4F5] space-y-6">
              <span class="text-[10px] font-bold text-[#A1A1AA] uppercase tracking-[0.2em] font-display">
                04. CMF & Material Architecture
              </span>
              <h2 class="font-display font-bold text-2xl sm:text-3xl text-[#18181B] uppercase tracking-tight">
                ${proj.cmfExploration.title}
              </h2>

              <p class="text-xs text-[#52525B] font-sans leading-relaxed">${proj.cmfExploration.text}</p>

              <!-- Swatches Grid -->
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                ${proj.cmfExploration.swatches
                  .map(
                    (swatch) => `
                  <div class="p-4 bg-[#FAFAFA] border border-[#F4F4F5] space-y-3">
                    <div class="w-full h-12 border border-[#E4E4E7]" style="background-color: ${swatch.hex};"></div>
                    <div>
                      <div class="font-display font-bold text-xs uppercase text-[#18181B]">${swatch.name}</div>
                      <div class="text-[10px] font-mono text-[#71717A]">${swatch.hex} &bull; ${swatch.finish}</div>
                    </div>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </section>
          `
              : ''
          }

          <!-- Manufacturing & Final Outcome -->
          <section class="bg-white p-6 sm:p-8 border border-[#F4F4F5] space-y-6">
            <span class="text-[10px] font-bold text-[#A1A1AA] uppercase tracking-[0.2em] font-display">
              05. Production & Impact
            </span>
            <h2 class="font-display font-bold text-2xl sm:text-3xl text-[#18181B] uppercase tracking-tight">
              Manufacturing & Results
            </h2>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="p-5 bg-[#FAFAFA] border border-[#F4F4F5] space-y-2">
                <h3 class="font-display font-bold text-sm uppercase text-[#18181B]">Manufacturing Feasibility</h3>
                <p class="text-xs text-[#52525B] leading-relaxed font-sans">${proj.manufacturing}</p>
              </div>

              <div class="p-5 bg-[#FAFAFA] border border-[#F4F4F5] space-y-2">
                <h3 class="font-display font-bold text-sm uppercase text-[#18181B]">Final Outcome</h3>
                <p class="text-xs text-[#52525B] leading-relaxed font-sans">${proj.finalOutcome}</p>
              </div>
            </div>
          </section>

          <!-- Prev / Next Navigation -->
          <nav class="flex items-center justify-between pt-8 border-t border-[#F4F4F5]">
            <button
              onclick="window.app.selectProjectById('${prevProj.id}')"
              class="inline-flex items-center gap-2 p-4 bg-white border border-[#F4F4F5] hover:border-[#18181B] transition-colors text-left"
            >
              ${getIconSvg('chevron-left', 'w-5 h-5')}
              <div>
                <div class="text-[9px] font-bold uppercase text-[#A1A1AA]">Previous Case Study</div>
                <div class="font-display font-bold text-xs uppercase text-[#18181B]">${prevProj.title}</div>
              </div>
            </button>

            <button
              onclick="window.app.selectProjectById('${nextProj.id}')"
              class="inline-flex items-center gap-2 p-4 bg-white border border-[#F4F4F5] hover:border-[#18181B] transition-colors text-right"
            >
              <div>
                <div class="text-[9px] font-bold uppercase text-[#A1A1AA]">Next Case Study</div>
                <div class="font-display font-bold text-xs uppercase text-[#18181B]">${nextProj.title}</div>
              </div>
              ${getIconSvg('chevron-right', 'w-5 h-5')}
            </button>
          </nav>
        </div>
      </article>
    `;
  }

  function renderRedDotModal() {
    if (!redDotModalOpen) return '';

    return `
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-fade-in">
        <div class="relative w-full max-w-2xl bg-white border border-[#18181B] p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto">
          <!-- Close Button -->
          <button
            onclick="window.app.closeRedDotModal()"
            class="absolute top-4 right-4 p-2 text-[#18181B] hover:bg-[#F4F4F5] transition-colors"
          >
            ${getIconSvg('x', 'w-5 h-5')}
          </button>

          <!-- Modal Header -->
          <div class="space-y-3 pr-8">
            <div class="inline-flex items-center gap-2 px-3 py-1 bg-[#CCFF00] text-[#18181B] text-[10px] font-bold uppercase tracking-widest">
              ${getIconSvg('award', 'w-3.5 h-3.5')}
              <span>Red Dot Award: Design Concept Winner 2025</span>
            </div>

            <h2 class="font-display font-bold text-2xl sm:text-3xl text-[#18181B] uppercase tracking-tight">
              Spunch — Minimalist Paper Crimper & Punch
            </h2>

            <p class="text-xs text-[#71717A] uppercase font-bold tracking-wider">
              Awarded by Red Dot Design Award, Essen, Germany (2025)
            </p>
          </div>

          <!-- Hero Image -->
          <div class="aspect-[16/9] bg-[#F4F4F5] border border-[#E4E4E7] overflow-hidden">
            <img 
              src="/images/spunch.jpg" 
              alt="Spunch Red Dot Winner"
              class="w-full h-full object-cover" 
            />
          </div>

          <p class="text-xs text-[#52525B] font-sans leading-relaxed">
            Honored with the globally recognized Red Dot Design Concept Winner 2025 for poetic mechanical simplification, staple-free desktop crimping, and satin anodized 6061-T6 aluminum ergonomics.
          </p>

          <div class="grid grid-cols-2 gap-4 p-4 bg-[#FAFAFA] border border-[#F4F4F5] text-xs font-medium">
            <div>
              <span class="text-[9px] font-bold text-[#A1A1AA] uppercase tracking-widest block">Award Status</span>
              <span class="font-bold text-[#18181B] uppercase">Official Winner 2025</span>
            </div>
            <div>
              <span class="text-[9px] font-bold text-[#A1A1AA] uppercase tracking-widest block">Category</span>
              <span class="font-bold text-[#18181B] uppercase">Office & Workspace Tools</span>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-[#F4F4F5]">
            <button
              onclick="window.app.closeRedDotModal()"
              class="px-5 py-2.5 bg-[#F4F4F5] text-[#18181B] text-xs font-bold uppercase tracking-widest hover:bg-[#E4E4E7] transition-colors"
            >
              Close
            </button>

            <button
              onclick="window.app.closeRedDotModal(); window.app.selectProjectById('spunch');"
              class="px-5 py-2.5 bg-[#18181B] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#CCFF00] hover:text-[#18181B] transition-colors"
            >
              View Full Spunch Case Study
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderVisualCustomizerDrawer() {
    if (!customizerOpen) return '';

    const presetColors = [
      { name: 'Neon Lime', hex: '#CCFF00' },
      { name: 'Electric Cyan', hex: '#00F0FF' },
      { name: 'Warm Gold', hex: '#EAB308' },
      { name: 'Crimson Pulse', hex: '#EF4444' },
      { name: 'Violet Glow', hex: '#A855F7' },
    ];

    return `
      <div class="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs animate-fade-in">
        <div class="w-full max-w-md bg-white border-l border-[#18181B] h-full flex flex-col justify-between p-6 overflow-y-auto space-y-6">
          
          <!-- Drawer Header -->
          <div class="flex items-center justify-between border-b border-[#F4F4F5] pb-4">
            <div class="flex items-center gap-2">
              ${getIconSvg('sliders', 'w-4 h-4 text-[#18181B]')}
              <h2 class="font-display font-bold text-lg uppercase text-[#18181B]">Visual Customizer</h2>
            </div>
            <button
              onclick="window.app.closeCustomizer()"
              class="p-2 text-[#18181B] hover:bg-[#F4F4F5]"
            >
              ${getIconSvg('x', 'w-5 h-5')}
            </button>
          </div>

          <!-- Drawer Body Controls -->
          <div class="space-y-6 flex-1">
            <!-- Designer Name -->
            <div class="space-y-1">
              <label class="text-[10px] font-bold uppercase tracking-wider text-[#71717A]">Designer Display Name</label>
              <input
                type="text"
                value="${siteSettings.designerName}"
                onchange="window.app.updateSetting('designerName', this.value)"
                class="w-full px-3 py-2 border border-[#E4E4E7] text-xs font-bold focus:outline-none focus:border-[#18181B]"
              />
            </div>

            <!-- Tagline Bio -->
            <div class="space-y-1">
              <label class="text-[10px] font-bold uppercase tracking-wider text-[#71717A]">Tagline Bio</label>
              <textarea
                rows="3"
                onchange="window.app.updateSetting('taglineBio', this.value)"
                class="w-full px-3 py-2 border border-[#E4E4E7] text-xs font-medium focus:outline-none focus:border-[#18181B]"
              >${siteSettings.taglineBio}</textarea>
            </div>

            <!-- Accent Color Selection -->
            <div class="space-y-2">
              <label class="text-[10px] font-bold uppercase tracking-wider text-[#71717A]">Accent Highlight Color</label>
              <div class="flex items-center gap-2">
                ${presetColors
                  .map(
                    (color) => `
                  <button
                    onclick="window.app.updateSetting('accentColorHex', '${color.hex}')"
                    class="w-8 h-8 rounded-full border-2 transition-transform ${
                      siteSettings.accentColorHex === color.hex ? 'border-[#18181B] scale-110' : 'border-transparent'
                    }"
                    style="background-color: ${color.hex};"
                    title="${color.name}"
                  ></button>
                `
                  )
                  .join('')}
              </div>
            </div>

            <!-- Section Visibility Toggles -->
            <div class="space-y-3 pt-4 border-t border-[#F4F4F5]">
              <label class="text-[10px] font-bold uppercase tracking-wider text-[#71717A] block">Home View Section Visibility</label>
              
              <div class="space-y-2 text-xs font-medium">
                ${Object.keys(siteSettings.sectionVisibility)
                  .map(
                    (key) => `
                  <label class="flex items-center justify-between p-2 bg-[#FAFAFA] border border-[#F4F4F5] cursor-pointer">
                    <span class="capitalize text-[#18181B] font-bold">${key} Section</span>
                    <input 
                      type="checkbox" 
                      ${siteSettings.sectionVisibility[key] ? 'checked' : ''}
                      onchange="window.app.toggleSectionVisibility('${key}', this.checked)"
                      class="w-4 h-4 accent-[#18181B]"
                    />
                  </label>
                `
                  )
                  .join('')}
              </div>
            </div>
          </div>

          <!-- Drawer Footer -->
          <div class="pt-4 border-t border-[#F4F4F5] flex items-center justify-between">
            <button
              onclick="window.app.resetSiteSettings()"
              class="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#EF4444] hover:bg-[#FEF2F2] transition-colors"
            >
              ${getIconSvg('rotate-ccw', 'w-3.5 h-3.5')}
              <span>Reset Defaults</span>
            </button>

            <button
              onclick="window.app.closeCustomizer()"
              class="px-5 py-2.5 bg-[#18181B] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#CCFF00] hover:text-[#18181B] transition-colors"
            >
              Done
            </button>
          </div>

        </div>
      </div>
    `;
  }

  function renderImageModal() {
    if (!selectedImageModal) return '';

    return `
      <div 
        onclick="window.app.closeImageModal()" 
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xs animate-fade-in cursor-pointer"
      >
        <div class="relative max-w-5xl max-h-[90vh] overflow-hidden">
          <img src="${selectedImageModal}" class="w-full h-full object-contain" />
          <button 
            onclick="window.app.closeImageModal()"
            class="absolute top-4 right-4 p-3 bg-black/80 text-white hover:bg-white hover:text-black transition-colors"
          >
            ${getIconSvg('x', 'w-6 h-6')}
          </button>
        </div>
      </div>
    `;
  }

  function renderFooter() {
    return `
      <footer class="bg-white border-t border-[#F4F4F5] py-12 text-[#18181B]">
        <div class="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
          <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-[#F4F4F5]">
            <div>
              <div class="font-display font-bold text-xl uppercase">${siteSettings.designerName}</div>
              <div class="text-xs text-[#71717A] uppercase tracking-wider mt-0.5">${siteSettings.headlineTitle}</div>
            </div>

            <div class="flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-wider">
              <button onclick="window.app.setTab('home')" class="hover:text-[#CCFF00] transition-colors">Work</button>
              <button onclick="window.app.setTab('about')" class="hover:text-[#CCFF00] transition-colors">About</button>
              <button onclick="window.app.setTab('skills')" class="hover:text-[#CCFF00] transition-colors">Skills</button>
              <button onclick="window.app.setTab('experience')" class="hover:text-[#CCFF00] transition-colors">Experience</button>
              <button onclick="window.app.setTab('resume')" class="hover:text-[#CCFF00] transition-colors">Resume</button>
              <button onclick="window.app.setTab('contact')" class="hover:text-[#CCFF00] transition-colors">Contact</button>
            </div>
          </div>

          <div class="flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-bold text-[#A1A1AA] uppercase tracking-widest">
            <div>&copy; ${new Date().getFullYear()} ${siteSettings.designerName}. All rights reserved.</div>
            <div>Built for High Performance & Pure Utility.</div>
          </div>
        </div>
      </footer>
    `;
  }

  // MAIN RENDER APP FUNCTION
  function renderApp() {
    applyAccentColor();
    const appEl = document.getElementById('app');
    if (!appEl) return;

    let mainContent = '';

    if (currentTab === 'case-study' && selectedProject) {
      mainContent = renderCaseStudyView();
    } else if (currentTab === 'about') {
      mainContent = renderAboutSection();
    } else if (currentTab === 'skills') {
      mainContent = renderSkillsSection();
    } else if (currentTab === 'experience') {
      mainContent = renderExperienceTimeline();
    } else if (currentTab === 'resume') {
      mainContent = renderResumeView();
    } else if (currentTab === 'contact') {
      mainContent = renderContactView();
    } else {
      // Default Home View
      mainContent = `
        <div class="space-y-12 sm:space-y-16">
          ${siteSettings.sectionVisibility.hero ? renderHero() : ''}
          ${siteSettings.sectionVisibility.featured ? renderProjectGrid() : ''}
          ${siteSettings.sectionVisibility.cmfTeaser ? renderCmfTeaser() : ''}
          ${siteSettings.sectionVisibility.awards ? renderAwardsSection() : ''}
          ${siteSettings.sectionVisibility.about ? renderAboutSection() : ''}
          ${siteSettings.sectionVisibility.skills ? renderSkillsSection() : ''}
          ${siteSettings.sectionVisibility.experience ? renderExperienceTimeline() : ''}
          ${siteSettings.sectionVisibility.contact ? renderContactView() : ''}
        </div>
      `;
    }

    appEl.innerHTML = `
      <div class="min-h-screen flex flex-col bg-[#FAFAFA] text-[#18181B]">
        ${renderHeader()}
        <main class="flex-1">${mainContent}</main>
        ${renderFooter()}
        ${renderRedDotModal()}
        ${renderVisualCustomizerDrawer()}
        ${renderImageModal()}
      </div>
    `;

    // Re-initialize any Lucide icons if present
    if (window.lucide && window.lucide.createIcons) {
      window.lucide.createIcons();
    }
  }

  // --- PUBLIC CONTROLLER API ---
  window.app = {
    setTab,
    selectProjectById: (id) => {
      const proj = PROJECTS_DATA.find((p) => p.id === id);
      if (proj) selectProject(proj);
    },
    openRedDotModal,
    closeRedDotModal,
    openCustomizer,
    closeCustomizer,
    toggleMobileMenu: () => {
      mobileMenuOpen = !mobileMenuOpen;
      renderApp();
    },
    openImageModal: (url) => {
      selectedImageModal = url;
      renderApp();
    },
    closeImageModal: () => {
      selectedImageModal = null;
      renderApp();
    },
    copyCaseStudyLink: () => {
      try {
        navigator.clipboard.writeText(window.location.href);
        copiedLink = true;
        renderApp();
        setTimeout(() => {
          copiedLink = false;
          renderApp();
        }, 2000);
      } catch (e) {}
    },
    updateSetting: (key, val) => {
      siteSettings[key] = val;
      saveSiteSettings();
    },
    toggleSectionVisibility: (key, val) => {
      siteSettings.sectionVisibility[key] = val;
      saveSiteSettings();
    },
    resetSiteSettings,
    handleContactSubmit: (e) => {
      e.preventDefault();
      alert('Thank you for reaching out! Your inquiry has been sent to Amit Kumar.');
      e.target.reset();
    },
  };

  // Initial Load
  document.addEventListener('DOMContentLoaded', renderApp);
  if (document.readyState === 'interactive' || document.readyState === 'complete') {
    renderApp();
  }
})();
