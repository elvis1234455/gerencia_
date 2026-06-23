// ==================== SCRIPT PARA PÁGINA PRINCIPAL ====================
document.addEventListener('DOMContentLoaded', () => {

  // ==================== DATOS DE LAS UNIDADES ====================
  const unidadesData = [
    {
      id: 1,
      nombre: "UNIDAD I",
      titulo: "Administración en la Nube",
      capacidad: "Conoce la administración y la empresa en la nube, infraestructura de TI y tecnologías emergentes, para gestionar adecuadamente.",
      semanas: ["Semana 1: La Información en la Empresa", "Semana 2: Computación en la Nube", "Semana 3: Administración en la Nube", "Semana 4: Infraestructura de TI"],
      icono: "fa-solid fa-cloud"
    },
    {
      id: 2,
      nombre: "UNIDAD II",
      titulo: "Aplicaciones Empresariales de Sistemas de Información",
      capacidad: "Genera la obtención de la excelencia operacional e intimidad con el cliente: aplicaciones empresariales, para mejorar la relación y satisfacción con el cliente.",
      semanas: ["Semana 5: SI en los Negocios", "Semana 6: Estructura Informática Integral (EPS)", "Semana 7: Aplicaciones Empresariales y EAS", "Semana 8: Gestión de Aplicaciones y Nube Híbrida"],
      icono: "fa-solid fa-building"
    },
    {
      id: 3,
      nombre: "UNIDAD III",
      titulo: "Infraestructura de Tecnologías de Información",
      capacidad: "Identifica la infraestructura de la Tecnología de la Información para ser aplicada en la organización.",
      semanas: ["Semana 9: Gobierno de TI y Alineamiento Estratégico", "Semana 10: Gestión de Servicios TI", "Semana 11: Diseño y Transición del Servicio", "Semana 12: Gestión de Eventos, Incidencias y Centro de Servicio"],
      icono: "fa-solid fa-server"
    },
    {
      id: 4,
      nombre: "UNIDAD IV",
      titulo: "Desarrollo de Sistemas de Información en la Empresa",
      capacidad: "Propone la creación de sistemas de información, para mejorar los sistemas de información.",
      semanas: ["Semana 13: Ciclo de Vida y Metodologías de Desarrollo", "Semana 14: Implementación de SI", "Semana 15: Proyecto Práctico: SI en la Empresa", "Semana 16: Evaluación Final"],
      icono: "fa-solid fa-code"
    }
  ];

  // ==================== GENERAR RESUMEN DE UNIDADES ====================
  function generarResumenUnidades() {
    const container = document.getElementById('unidadesResumen');
    if (!container) return;

    container.innerHTML = '';

    unidadesData.forEach(unidad => {
      const card = document.createElement('div');
      card.className = 'unidad-resumen-card reveal';
      card.innerHTML = `
        <div class="icono-unidad">
          <i class="${unidad.icono}"></i>
        </div>
        <div class="info-unidad">
          <h3>${unidad.nombre}: ${unidad.titulo}</h3>
          <p>${unidad.capacidad}</p>
        </div>
        <div class="badge-semanas">
          ${unidad.semanas.map(sem => `<span class="badge-semana">${sem}</span>`).join('')}
        </div>
      `;
      container.appendChild(card);
    });

    // Re-aplicar reveal observer
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  }

  // ==================== NAVBAR ====================
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  const sections = document.querySelectorAll('section, header');
  const navLinks = document.querySelectorAll('.nav-link');
  
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 100 && rect.bottom >= 100) {
        current = sec.getAttribute('id') || '';
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });

  // Hamburger
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navMenu.classList.toggle('active');
    });
  }
  
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navMenu.classList.remove('active');
    });
  });

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Partículas
  function createParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    particlesContainer.innerHTML = '';
    for (let i = 0; i < 50; i++) {
      const particle = document.createElement('div');
      particle.classList.add('particle');
      const size = Math.random() * 4 + 2;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.animationDuration = `${Math.random() * 10 + 5}s`;
      particle.style.animationDelay = `${Math.random() * 5}s`;
      particlesContainer.appendChild(particle);
    }
  }
  createParticles();

  // Modo Oscuro
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('theme');
  
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
  }
  
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
      } else {
        localStorage.setItem('theme', 'light');
      }
    });
  }

  // ==================== PROGRESO ====================
  const semanasNombres = [
    "Semana 1: La Información en la Empresa",
    "Semana 2: Computación en la Nube",
    "Semana 3: Administración en la Nube",
    "Semana 4: Infraestructura de TI",
    "Semana 5: SI en los Negocios",
    "Semana 6: Estructura Informática Integral (EPS)",
    "Semana 7: Aplicaciones Empresariales y EAS",
    "Semana 8: Gestión de Aplicaciones y Nube Híbrida",
    "Semana 9: Gobierno de TI y Alineamiento Estratégico",
    "Semana 10: Gestión de Servicios TI",
    "Semana 11: Diseño y Transición del Servicio",
    "Semana 12: Gestión de Eventos, Incidencias y Centro de Servicio",
    "Semana 13: Ciclo de Vida y Metodologías de Desarrollo",
    "Semana 14: Implementación de SI",
    "Semana 15: Proyecto Práctico: SI en la Empresa",
    "Semana 16: Evaluación Final"
  ];

  const weeksData = semanasNombres.map((name, index) => ({
    name: name,
    percent: 100 / semanasNombres.length,
    checked: false,
    week: index + 1
  }));
  
  const totalPercent = 100;
  
  function loadProgress() {
    const saved = localStorage.getItem('gsi_progress_v6');
    if (saved) {
      const checkedStates = JSON.parse(saved);
      weeksData.forEach((week, idx) => {
        if (checkedStates[idx]) week.checked = true;
      });
    }
    renderProgressList();
    updateOverallProgress();
  }
  
  function saveProgress() {
    const states = weeksData.map(w => w.checked);
    localStorage.setItem('gsi_progress_v6', JSON.stringify(states));
  }
  
  function renderProgressList() {
    const container = document.getElementById('weeksProgressList');
    if (!container) return;
    container.innerHTML = '';
    
    weeksData.forEach((week, idx) => {
      const item = document.createElement('div');
      item.className = 'week-progress-item';
      const checkedClass = week.checked ? 'checked' : '';
      item.innerHTML = `
        <div class="check ${checkedClass}" data-index="${idx}">
          <i class="fa-regular ${week.checked ? 'fa-circle-check' : 'fa-square'}"></i>
        </div>
        <div class="week-name">${week.name}</div>
        <div class="week-bar"><div class="week-fill" style="width: ${week.checked ? '100%' : '0%'}"></div></div>
        <div class="week-percent">${week.checked ? '100%' : '0%'}</div>
      `;
      const checkDiv = item.querySelector('.check');
      checkDiv.addEventListener('click', (e) => {
        e.stopPropagation();
        weeksData[idx].checked = !weeksData[idx].checked;
        saveProgress();
        renderProgressList();
        updateOverallProgress();
      });
      container.appendChild(item);
    });
  }
  
  function updateOverallProgress() {
    let completedPercent = 0;
    weeksData.forEach(week => {
      if (week.checked) completedPercent += week.percent;
    });
    const finalPercent = (completedPercent / totalPercent) * 100;
    const fillElem = document.getElementById('overallFill');
    const percentElem = document.getElementById('overallPercent');
    if (fillElem) fillElem.style.width = `${finalPercent}%`;
    if (percentElem) percentElem.innerText = `${Math.round(finalPercent)}%`;
  }

  // ==================== CALENDARIO ====================
  let currentDate = new Date();
  const events = [
    { date: new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 15), title: "Examen Parcial", type: "examen" },
    { date: new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 22), title: "Entrega Trabajo Grupal", type: "entrega" },
    { date: new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 30), title: "Webinar: Tendencias Cloud", type: "webinar" },
    { date: new Date(currentDate.getFullYear(), currentDate.getMonth() + 2, 10), title: "Entrega Avance Proyecto", type: "entrega" },
    { date: new Date(currentDate.getFullYear(), currentDate.getMonth() + 2, 20), title: "Examen Final", type: "examen" },
    { date: new Date(currentDate.getFullYear(), currentDate.getMonth() + 3, 1), title: "Feedback Final", type: "entrega" }
  ];
  
  function renderCalendar() {
    const monthYear = document.getElementById('monthYear');
    const calendarDays = document.getElementById('calendarDays');
    const upcomingEvents = document.getElementById('upcomingEvents');
    
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startingDayIndex = firstDay.getDay();
    const daysInMonth = lastDay.getDate();
    
    const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    monthYear.textContent = `${monthNames[month]} ${year}`;
    
    calendarDays.innerHTML = '';
    
    for (let i = 0; i < startingDayIndex; i++) {
      const emptyDay = document.createElement('div');
      emptyDay.className = 'calendar-day other-month';
      calendarDays.appendChild(emptyDay);
    }
    
    for (let day = 1; day <= daysInMonth; day++) {
      const dayElement = document.createElement('div');
      dayElement.className = 'calendar-day';
      dayElement.textContent = day;
      
      const currentDayDate = new Date(year, month, day);
      const today = new Date();
      if (currentDayDate.toDateString() === today.toDateString()) {
        dayElement.classList.add('today');
      }
      
      const hasEvent = events.some(event => 
        event.date.getFullYear() === year && 
        event.date.getMonth() === month && 
        event.date.getDate() === day
      );
      if (hasEvent) {
        dayElement.classList.add('event');
      }
      
      calendarDays.appendChild(dayElement);
    }
    
    const now = new Date();
    const upcoming = events
      .filter(event => event.date > now)
      .sort((a, b) => a.date - b.date)
      .slice(0, 5);
    
    upcomingEvents.innerHTML = upcoming.map(event => `
      <div class="event-item">
        <div class="event-date">${event.date.toLocaleDateString()}</div>
        <div class="event-title">${event.title}</div>
        <div class="event-type ${event.type}">${event.type === 'examen' ? 'Examen' : event.type === 'entrega' ? 'Entrega' : 'Webinar'}</div>
      </div>
    `).join('');
    
    if (upcoming.length === 0) {
      upcomingEvents.innerHTML = '<p style="color: var(--gray-600);">No hay eventos próximos</p>';
    }
  }
  
  const prevMonthBtn = document.getElementById('prevMonth');
  const nextMonthBtn = document.getElementById('nextMonth');
  
  if (prevMonthBtn) {
    prevMonthBtn.addEventListener('click', () => {
      currentDate.setMonth(currentDate.getMonth() - 1);
      renderCalendar();
    });
  }
  
  if (nextMonthBtn) {
    nextMonthBtn.addEventListener('click', () => {
      currentDate.setMonth(currentDate.getMonth() + 1);
      renderCalendar();
    });
  }

  // ==================== NAVEGACIÓN POR SEMANA DESDE MENÚ ====================
  document.querySelectorAll('.week-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const weekNum = link.dataset.week;
      window.open(`semana.html?week=${weekNum}`, '_blank');
    });
  });

  // ==================== DROPDOWN RESPONSIVE ====================
  const dropdownToggle = document.querySelector('.dropdown-toggle');
  const dropdownMenu = document.getElementById('dropdownMenu');
  
  if (dropdownToggle && dropdownMenu) {
    dropdownToggle.addEventListener('click', (e) => {
      e.preventDefault();
      dropdownMenu.classList.toggle('active');
    });
  }
  
  document.querySelectorAll('.dropdown-submenu > .dropdown-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const submenu = item.parentElement.querySelector('.submenu');
      if (submenu) {
        submenu.classList.toggle('active');
      }
    });
  });

  // ==================== INICIALIZAR ====================
  generarResumenUnidades();
  loadProgress();
  renderCalendar();

});