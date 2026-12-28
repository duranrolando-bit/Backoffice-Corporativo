/* Navegación compartida, Backoffice Corporativo */
(() => {
  'use strict';
  const ICONS = {
    home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7H9v7H4a1 1 0 0 1-1-1z"/>',
    users:'<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    link:'<path d="M10 13a5 5 0 0 0 7.07 0l3-3A5 5 0 0 0 13 2.93l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.07 0l-3 3A5 5 0 0 0 11 21.07l1.71-1.71"/>',
    sim:'<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8v4H8zM8 14h2m4 0h2m-8 4h2m4 0h2"/>',
    shield:'<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11"/><path d="m9 12 2 2 4-4"/>',
    receipt:'<path d="M4 2v20l4-2 4 2 4-2 4 2V2l-4 2-4-2-4 2z"/><path d="M8 10h8M8 14h6"/>',
    note:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8m-8 4h8"/>',
    close:'<path d="M9 10h6m-6 4h6m-6 4h6"/><path d="M5 3h14v18l-3-2-4 2-4-2-3 2z"/>',
    globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
    key:'<circle cx="8" cy="15" r="5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/>',
    template:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
    chevron:'<path d="m9 18 6-6-6-6"/>',
    menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
    collapse:'<path d="m15 18-6-6 6-6"/><path d="M4 4v16"/>',
    expand:'<path d="m9 18 6-6-6-6"/><path d="M4 4v16"/>',
    moon:'<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41"/>',
    up:'<path d="m18 15-6-6-6 6"/>',
    grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'
  };
  const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
  const groups = [
    {label:'General',items:[{label:'Inicio',file:'index.html',icon:'home'}]},
    {label:'Operación',submenu:true,items:[{label:'Directorio de Posventas',file:'directorio_posventas.html',icon:'users'},{label:'Enlaces',file:'enlaces.html',icon:'link'}]},
    {label:'Gestión de líneas',submenu:true,items:[{label:'Reemplazo de SIM',file:'reemplazo_sim.html',icon:'sim'},{label:'Códigos de país',file:'codigos_pais.html',icon:'globe'}]},
    {label:'Herramientas',submenu:true,items:[{label:'Firma de reporte de robo',file:'firmador_automatico_robo.html',icon:'shield'},{label:'Facturas',file:'facturas.html',icon:'receipt'},{label:'Cierres QF',file:'cierres.html',icon:'close'},{label:'Plantillas QF',file:'plantillas.html',icon:'template'},{label:'Comentarios OCC',file:'comentarios.html',icon:'receipt'},{label:'Plantillas ND',file:'generador_plantillas_nd.html',icon:'template'},{label:'Bloc de notas',file:'bloc.html',icon:'note'},{label:'Credenciales',file:'credenciales.html',icon:'key'}]}
  ];
  const read = (key, fallback='') => {try{return localStorage.getItem(key) ?? fallback}catch{return fallback}};
  const write = (key,value) => {try{localStorage.setItem(key,value)}catch{}};
  const currentPage = decodeURIComponent(location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const mobileMedia = matchMedia('(max-width: 760px)');
  const sidebar = document.createElement('aside');
  sidebar.id='bo-sidebar';sidebar.setAttribute('aria-label','Navegación principal');
  const markup = groups.map((group,index)=>{
    const active=group.items.some(item=>item.file.toLowerCase()===currentPage);
    const entries=group.items.map(item=>`<a class="${group.submenu?'bo-sub-link':'bo-nav-link'}" href="${item.file}" ${currentPage===item.file.toLowerCase()?'aria-current="page"':''} title="${item.label}">${icon(item.icon)}<span class="bo-nav-text">${item.label}</span></a>`).join('');
    if(!group.submenu)return `<div class="bo-section"><p class="bo-nav-label">${group.label}</p><nav class="bo-nav">${entries}</nav></div>`;
    const subId=`bo-submenu-${index}`;
    return `<div class="bo-section"><button class="bo-group-toggle" type="button" aria-expanded="${active}" aria-controls="${subId}">${icon(group.items[0].icon)}<span class="bo-nav-text">${group.label}</span><span class="bo-chevron">${icon('chevron')}</span></button><nav class="bo-submenu" id="${subId}" ${active?'':'hidden'}>${entries}</nav></div>`;
  }).join('');
  sidebar.innerHTML=`<div class="bo-brand-row"><a class="bo-brand-mark" href="index.html" aria-label="Backoffice, ir al inicio">BC</a><div class="bo-brand-copy"><span class="bo-brand-name">Backoffice</span><span class="bo-brand-caption">Claro Corporativo</span></div><button class="bo-toggle" type="button" aria-label="Contraer menú" title="Contraer menú">${icon('collapse')}</button></div><div class="bo-sidebar-rule"></div><div class="bo-sidebar-scroll">${markup}</div><div class="bo-sidebar-footer">Backoffice Corporativo</div>`;
  const mobileToggle=document.createElement('button');mobileToggle.id='bo-mobile-toggle';mobileToggle.type='button';mobileToggle.innerHTML=icon('menu');
  const backdrop=document.createElement('div');backdrop.id='bo-sidebar-backdrop';backdrop.setAttribute('aria-hidden','true');
  document.body.classList.add('bo-sidebar-page');
  if(read('bo-sidebar-collapsed')==='true'&&!mobileMedia.matches)document.body.classList.add('bo-sidebar-collapsed');
  document.body.prepend(backdrop,sidebar,mobileToggle);
  const actions=document.createElement('div');actions.className='bo-global-actions';
  const theme=document.createElement('button');theme.id='bo-theme-toggle';theme.type='button';
  const top=document.createElement('button');top.id='bo-top-button';top.type='button';top.innerHTML=icon('up');top.setAttribute('aria-label','Volver arriba');top.title='Volver arriba';
  actions.append(theme,top);document.body.append(actions);
  const collapseButton=sidebar.querySelector('.bo-toggle');
  function syncCollapse(){
    const collapsed=document.body.classList.contains('bo-sidebar-collapsed');
    collapseButton.innerHTML=icon(collapsed?'expand':'collapse');
    collapseButton.setAttribute('aria-label',collapsed?'Expandir menú':'Contraer menú');
    collapseButton.title=collapsed?'Expandir menú':'Contraer menú';
    collapseButton.setAttribute('aria-expanded',String(!collapsed));
    // Al contraer, ocultar submenús; al expandir, restaurar el de la página activa.
    sidebar.querySelectorAll('.bo-group-toggle').forEach(button=>{
      const expanded=button.getAttribute('aria-expanded')==='true';
      const submenu=document.getElementById(button.getAttribute('aria-controls'));
      if(submenu)submenu.hidden=collapsed||!expanded;
    });
  }
  collapseButton.addEventListener('click',()=>{
    const collapsed=document.body.classList.toggle('bo-sidebar-collapsed');
    write('bo-sidebar-collapsed',String(collapsed));syncCollapse();
  });
  function closeMobile(){document.body.classList.remove('bo-sidebar-open');mobileToggle.setAttribute('aria-expanded','false');mobileToggle.setAttribute('aria-label','Abrir menú de navegación')}
  function setMobileOpen(open){document.body.classList.toggle('bo-sidebar-open',open);mobileToggle.setAttribute('aria-expanded',String(open));mobileToggle.setAttribute('aria-label',open?'Cerrar menú de navegación':'Abrir menú de navegación')}
  mobileToggle.addEventListener('click',()=>setMobileOpen(!document.body.classList.contains('bo-sidebar-open')));
  backdrop.addEventListener('click',closeMobile);
  sidebar.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMobile));
  sidebar.querySelectorAll('.bo-group-toggle').forEach(button=>button.addEventListener('click',()=>{
    if(document.body.classList.contains('bo-sidebar-collapsed')&&!mobileMedia.matches){document.body.classList.remove('bo-sidebar-collapsed');write('bo-sidebar-collapsed','false')}
    const wasExpanded=button.getAttribute('aria-expanded')==='true';
    button.setAttribute('aria-expanded',String(!wasExpanded));syncCollapse();
  }));
  document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMobile()});
  const viewportChanged=()=>{closeMobile();if(!mobileMedia.matches&&read('bo-sidebar-collapsed')==='true')document.body.classList.add('bo-sidebar-collapsed');else document.body.classList.remove('bo-sidebar-collapsed');syncCollapse()};
  if(mobileMedia.addEventListener)mobileMedia.addEventListener('change',viewportChanged);else mobileMedia.addListener(viewportChanged);
  viewportChanged();
  function applyTheme(dark){
    document.body.classList.toggle('bo-dark-theme',dark);
    theme.innerHTML=icon(dark?'sun':'moon');
    theme.setAttribute('aria-label',dark?'Activar modo claro':'Activar modo oscuro');
    theme.setAttribute('aria-pressed',String(dark));theme.title=dark?'Modo claro':'Modo oscuro';
  }
  applyTheme(read('bo-theme')==='dark');
  theme.addEventListener('click',()=>{
    const dark=!document.body.classList.contains('bo-dark-theme');applyTheme(dark);write('bo-theme',dark?'dark':'light');
  });
  top.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
  function updateTop(){top.classList.toggle('is-visible',scrollY>300)}
  addEventListener('scroll',updateTop,{passive:true});updateTop();
  // Búsqueda: usa la caja existente de directorio/enlaces. Solo añade una en Inicio.
  const isHome=currentPage==='index.html';
  let searchInput=isHome?document.querySelector('.bo-home-search'):document.getElementById('buscador');
  if(isHome&&!searchInput){
    searchInput=document.createElement('input');searchInput.className='bo-home-search';searchInput.type='search';
    searchInput.placeholder='Buscar herramientas...';searchInput.setAttribute('aria-label','Buscar herramientas');
    document.querySelector('.home-header')?.insertAdjacentElement('afterend',searchInput);
  }
  if(searchInput){
    const selector=isHome?'.tool-card':'.card';
    const filter=()=>{const query=searchInput.value.toLocaleLowerCase().trim();document.querySelectorAll(selector).forEach(card=>card.classList.toggle('bo-filtered-out',!card.textContent.toLocaleLowerCase().includes(query)))};
    searchInput.addEventListener('input',filter);filter();
  }
  // Un control por contenedor: Inicio tiene dos secciones independientes.
  const containers=document.querySelectorAll(isHome?'.tools-grid':'#contenedor');
  if(containers.length){
    let mode=read('bo-card-view','grid')==='list'?'list':'grid';
    const sections=[];
    containers.forEach(container=>{
      const controls=document.createElement('div');controls.className='bo-view-controls';
      const buttons={};
      for(const [value,label,iconName] of [['grid','Vista tarjetas','grid'],['list','Vista lista','list']]){
        const button=document.createElement('button');button.type='button';button.className='bo-view-button';button.title=label;button.setAttribute('aria-label',label);button.innerHTML=icon(iconName);
        button.addEventListener('click',()=>applyView(value));controls.append(button);buttons[value]=button;
      }
      container.insertAdjacentElement('beforebegin',controls);sections.push({container,buttons});
    });
    function applyView(value){
      mode=value;write('bo-card-view',mode);
      sections.forEach(({container,buttons})=>{
        container.classList.toggle('bo-list-mode',mode==='list');
        for(const value of ['grid','list']){buttons[value].classList.toggle('active',mode===value);buttons[value].setAttribute('aria-pressed',String(mode===value))}
      });
    }
    applyView(mode);
  }
})();
