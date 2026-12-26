/**
 * Aman Bhatt Portfolio — Animations, Interactive Demos & Recruiter Conversion Tools
 */
(function () {
  'use strict';

  const root = document.documentElement;
  root.classList.add('js-ready');

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const THEME_STORAGE_KEY = 'aman-portfolio-theme';
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2700);
  }

  /* ------------------------------------------------------------------------
     1. Theme Switcher (Dark / Light)
     ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById('theme-toggle');
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', theme === 'light' ? '#f4f7fb' : '#060913');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (err) {
      // Ignore storage errors in restricted contexts
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      const next = current === 'light' ? 'dark' : 'light';
      applyTheme(next);
      showToast(`Switched to ${next} mode`);
    });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function setDrawerOpen(isOpen) {
    if (!mobileMenuBtn || !mobileDrawer) return;
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    mobileDrawer.hidden = !isOpen;
  }

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const expanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!expanded);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    });

    document.addEventListener('click', (event) => {
      const expanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      if (expanded && !mobileDrawer.contains(event.target) && !mobileMenuBtn.contains(event.target)) {
        setDrawerOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Print / Save PDF CV Triggers
     ------------------------------------------------------------------------ */
  ['print-cv-btn', 'mobile-print-btn', 'hero-print-btn', 'dock-print-btn'].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener('click', () => {
        setDrawerOpen(false);
        window.print();
      });
    }
  });

  /* ------------------------------------------------------------------------
     4. Scroll Progress, Active Nav & Floating Quick-Hire Dock
     ------------------------------------------------------------------------ */
  const scrollProgress = document.getElementById('scroll-progress');
  const floatingDock = document.getElementById('floating-hire-dock');
  const contactSection = document.getElementById('contact');
  const navLinks = Array.from(document.querySelectorAll('.primary-nav .nav-link, .mobile-nav .mobile-nav-link'));
  const observedSections = Array.from(document.querySelectorAll('.primary-nav .nav-link'))
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);
  let contactInView = false;

  function updateScrollEffects() {
    const scrollTop = window.scrollY;
    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      scrollProgress.style.width = `${progress.toFixed(1)}%`;
    }
    if (floatingDock) {
      floatingDock.classList.toggle('is-visible', scrollTop > 420 && !contactInView);
    }
  }

  window.addEventListener('scroll', updateScrollEffects, { passive: true });
  updateScrollEffects();

  if ('IntersectionObserver' in window && contactSection && floatingDock) {
    const contactObserver = new IntersectionObserver(
      (entries) => {
        contactInView = entries[0].isIntersecting;
        updateScrollEffects();
      },
      { threshold: 0.15 }
    );
    contactObserver.observe(contactSection);
  }

  if ('IntersectionObserver' in window && observedSections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === id);
            });
          }
        });
      },
      { rootMargin: '-32% 0px -56% 0px' }
    );
    observedSections.forEach((sec) => navObserver.observe(sec));
  }

  /* ------------------------------------------------------------------------
     5. Progressive Staggered Scroll Reveals & Animated Counters
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealItems.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    revealItems.forEach((el) => revealObserver.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  const counterEls = document.querySelectorAll('.count-up');
  function animateCounter(el) {
    const target = parseFloat(el.getAttribute('data-target') || '0');
    const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    if (prefersReducedMotion || Number.isNaN(target)) {
      el.textContent = target.toFixed(decimals);
      return;
    }

    const duration = 1000;
    const startTime = performance.now();

    function frame(now) {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      el.textContent = current.toFixed(decimals);
      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        el.textContent = target.toFixed(decimals);
      }
    }

    requestAnimationFrame(frame);
  }

  if ('IntersectionObserver' in window && counterEls.length > 0) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counterEls.forEach((el) => counterObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     6. Hero Role Typewriter Effect
     ------------------------------------------------------------------------ */
  const typedRoleEl = document.getElementById('typed-role');
  const roles = [
    'Java Developer',
    'Backend & JDBC Engineer',
    'Full-Stack Software Engineer',
    'Frontend React Developer',
    'Android & SQLite Builder'
  ];

  if (typedRoleEl && !prefersReducedMotion) {
    let roleIndex = 0;
    let charIndex = roles[0].length;
    let deleting = true;

    function tickRole() {
      const currentWord = roles[roleIndex];
      if (deleting) {
        charIndex -= 1;
        typedRoleEl.textContent = currentWord.slice(0, charIndex);
        if (charIndex <= 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(tickRole, 260);
          return;
        }
        setTimeout(tickRole, 38);
      } else {
        charIndex += 1;
        typedRoleEl.textContent = currentWord.slice(0, charIndex);
        if (charIndex >= currentWord.length) {
          deleting = true;
          setTimeout(tickRole, 1800);
          return;
        }
        setTimeout(tickRole, 68);
      }
    }

    setTimeout(tickRole, 1700);
  }

  /* ------------------------------------------------------------------------
     7. Card Spotlight Cursor Glow & Hero IDE 3D Tilt
     ------------------------------------------------------------------------ */
  if (!prefersReducedMotion && window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.card').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mx', `${x.toFixed(1)}%`);
        card.style.setProperty('--my', `${y.toFixed(1)}%`);
      });
    });

    const tiltWrapper = document.querySelector('[data-tilt-card]');
    const ideCard = tiltWrapper ? tiltWrapper.querySelector('.ide-card') : null;
    if (tiltWrapper && ideCard) {
      tiltWrapper.addEventListener('pointermove', (event) => {
        const rect = tiltWrapper.getBoundingClientRect();
        const rx = ((event.clientY - rect.top) / rect.height - 0.5) * -6;
        const ry = ((event.clientX - rect.left) / rect.width - 0.5) * 7;
        ideCard.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      });
      tiltWrapper.addEventListener('pointerleave', () => {
        ideCard.style.transform = 'rotateX(0deg) rotateY(0deg)';
      });
    }
  }

  /* ------------------------------------------------------------------------
     8. Hero IDE Tabs & Executable Candidate Check Console
     ------------------------------------------------------------------------ */
  const ideTabs = document.querySelectorAll('[data-ide-tab]');
  const idePanels = {
    java: document.getElementById('ide-panel-java'),
    json: document.getElementById('ide-panel-json')
  };

  ideTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-ide-tab');
      ideTabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', String(active));
      });
      Object.entries(idePanels).forEach(([key, panel]) => {
        if (!panel) return;
        const active = key === target;
        panel.hidden = !active;
        panel.classList.toggle('active', active);
      });
    });
  });

  const ideRunBtn = document.getElementById('ide-run-btn');
  const ideConsoleLines = document.getElementById('ide-console-lines');
  const consoleStatus = document.getElementById('console-status');
  let consoleTimeouts = [];

  function runProfileConsole() {
    if (!ideConsoleLines || !consoleStatus) return;
    consoleTimeouts.forEach(clearTimeout);
    consoleTimeouts = [];
    ideConsoleLines.innerHTML = '';
    consoleStatus.textContent = 'Running...';

    const steps = [
      { cls: 'cmd', text: '$ javac AmanBhatt.java && java AmanBhatt', delay: 60 },
      { cls: 'ok', text: '[OK] Education: M.C.A. (8.1 CGPA) | B.C.A. (74%)', delay: 320 },
      { cls: 'ok', text: '[OK] Internships: Java @ MSINTERFACE + Frontend @ Webloon', delay: 600 },
      { cls: 'ok', text: '[OK] Stack: Java, Spring Boot, JDBC, SQL, React, SQLite', delay: 880 },
      { cls: 'ready', text: '[READY] Immediate Joiner — Let’s schedule an interview!', delay: 1160 }
    ];

    steps.forEach((step, idx) => {
      const timer = setTimeout(() => {
        const line = document.createElement('div');
        line.className = `console-line ${step.cls}`;
        line.textContent = step.text;
        ideConsoleLines.appendChild(line);
        if (idx === steps.length - 1) {
          consoleStatus.textContent = 'Passed';
        }
      }, prefersReducedMotion ? 0 : step.delay);
      consoleTimeouts.push(timer);
    });
  }

  if (ideRunBtn) {
    ideRunBtn.addEventListener('click', runProfileConsole);
    setTimeout(runProfileConsole, 750);
  }

  /* ------------------------------------------------------------------------
     9. Copy-to-Clipboard & One-Click Recruiter Summary
     ------------------------------------------------------------------------ */
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.select();
    document.execCommand('copy');
    document.body.removeChild(helper);
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      if (!value) return;
      try {
        await copyText(value);
        showToast(`Copied: ${value}`);
      } catch (err) {
        showToast('Could not access clipboard');
      }
    });
  });

  const copyRecruiterPitchBtn = document.getElementById('copy-recruiter-pitch');
  if (copyRecruiterPitchBtn) {
    copyRecruiterPitchBtn.addEventListener('click', async () => {
      const pitch = [
        'CANDIDATE SUMMARY — AMAN BHATT',
        'Target Roles: Java Developer / Backend Developer / Full-Stack Software Engineer',
        'Education: M.C.A. (8.1 CGPA, Graphic Era Hill University) | B.C.A. (74%, Doon Institute of Management and Research)',
        'Experience: Java Developer Intern @ MSINTERFACE TECHNOLOGIES Pvt. Ltd. (07/2024–10/2024) & Frontend Web Intern @ Webloon Studio Pvt. Ltd. (03/2024–06/2024)',
        'Featured Project: Android To-Do & Notes App with User Authentication (Java, Android Studio, SQLite, XML)',
        'Core Stack: Java, Spring Boot, JDBC, SQL (MySQL, SQLite, Oracle), React, JavaScript, HTML5, CSS3, Git',
        'Availability: Immediate Joiner | Location: Haripur Kalan, Dehradun (Open to Relocation & Remote)',
        'Contact: Amanbhatt2626@gmail.com | +91 80772 99404 | linkedin.com/in/amanbhatt2626 | github.com/Amanbhatt2626'
      ].join('\n');

      try {
        await copyText(pitch);
        showToast('HR Recruiter Summary copied!');
      } catch (err) {
        showToast('Could not copy summary');
      }
    });
  }

  /* ------------------------------------------------------------------------
     10. Interactive Android To-Do & Notes App Preview
     ------------------------------------------------------------------------ */
  const appTabs = document.querySelectorAll('[data-app-view]');
  const appViews = {
    tasks: document.getElementById('app-view-tasks'),
    notes: document.getElementById('app-view-notes'),
    auth: document.getElementById('app-view-auth')
  };

  appTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-app-view');
      appTabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', String(active));
      });
      Object.entries(appViews).forEach(([key, view]) => {
        if (!view) return;
        const active = key === target;
        view.hidden = !active;
        view.classList.toggle('active', active);
      });
    });
  });

  const demoTaskForm = document.getElementById('demo-task-form');
  const demoTaskInput = document.getElementById('demo-task-input');
  const demoTaskPriority = document.getElementById('demo-task-priority');
  const demoTaskList = document.getElementById('demo-task-list');

  if (demoTaskForm && demoTaskInput && demoTaskPriority && demoTaskList) {
    demoTaskForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const text = demoTaskInput.value.trim();
      if (!text) return;

      const prio = demoTaskPriority.value;
      const prioLabels = { high: 'High', med: 'Med', low: 'Low' };

      const li = document.createElement('li');
      li.className = 'app-task-item';

      const label = document.createElement('label');
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      const span = document.createElement('span');
      span.textContent = text;
      label.appendChild(checkbox);
      label.appendChild(span);

      const badge = document.createElement('span');
      badge.className = `prio-badge ${prio}`;
      badge.textContent = prioLabels[prio] || 'Med';

      li.appendChild(label);
      li.appendChild(badge);
      demoTaskList.prepend(li);

      if (demoTaskList.children.length > 5) {
        demoTaskList.removeChild(demoTaskList.lastElementChild);
      }

      demoTaskInput.value = '';
      showToast('Added sample task to SQLite preview');
    });
  }

  const demoAuthToggle = document.getElementById('demo-auth-toggle');
  const appUserChip = document.getElementById('app-user-chip');
  let isAuthenticated = true;

  if (demoAuthToggle && appUserChip) {
    demoAuthToggle.addEventListener('click', () => {
      isAuthenticated = !isAuthenticated;
      if (isAuthenticated) {
        demoAuthToggle.textContent = 'Authenticated • Sign Out';
        demoAuthToggle.style.background = '#10b981';
        demoAuthToggle.style.color = '#052e16';
        appUserChip.textContent = 'aman_bhatt';
      } else {
        demoAuthToggle.textContent = 'Signed Out • Sign In';
        demoAuthToggle.style.background = '#38bdf8';
        demoAuthToggle.style.color = '#082f49';
        appUserChip.textContent = 'guest';
      }
    });
  }

  /* ------------------------------------------------------------------------
     11. Technical Skills Category Filter
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skill-category-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterBtns.forEach((item) => {
        const active = item === btn;
        item.classList.toggle('active', active);
        item.setAttribute('aria-selected', String(active));
      });

      skillCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        const visible = filter === 'all' || category === filter;
        card.classList.toggle('is-hidden', !visible);
      });
    });
  });

  /* ------------------------------------------------------------------------
     12. Recruiter Role Presets & Contact Composer (Email / WhatsApp / Copy)
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contact-form');
  const copyMessageBtn = document.getElementById('copy-message-btn');
  const sendWhatsappBtn = document.getElementById('send-whatsapp-btn');
  const formStatus = document.getElementById('form-status');
  const subjectInput = document.getElementById('message-subject');
  const bodyInput = document.getElementById('message-body');

  const presetTemplates = {
    java: {
      subject: 'Java / Backend Developer Opportunity',
      body: 'Hi Aman,\n\nWe reviewed your portfolio and Java/JDBC/SQL internship background. We have an opening for a Java / Backend Developer role and would love to schedule an introductory call.\n\nPlease share your availability.'
    },
    fullstack: {
      subject: 'Full-Stack / Frontend Developer Role Inquiry',
      body: 'Hi Aman,\n\nYour experience across Java backend and frontend web development (HTML, CSS, JavaScript, React) aligns well with our engineering team. Let us know when you are available to connect.'
    },
    interview: {
      subject: 'Interview Invitation — Software Developer Role',
      body: 'Hi Aman,\n\nWe would like to invite you for an interview round for our Software Developer opening. Please reply with your preferred time slots for this week.'
    }
  };

  const presetBtns = document.querySelectorAll('.preset-btn');
  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-preset');
      const template = presetTemplates[key];
      if (!template) return;

      presetBtns.forEach((item) => item.classList.toggle('active', item === btn));
      if (subjectInput) subjectInput.value = template.subject;
      if (bodyInput) bodyInput.value = template.body;
      setFormStatus('Role template filled — customize or send right away!');
    });
  });

  function getFormPayload() {
    const name = document.getElementById('sender-name')?.value.trim() || '';
    const email = document.getElementById('sender-email')?.value.trim() || '';
    const subject = subjectInput?.value.trim() || '';
    const body = bodyInput?.value.trim() || '';
    return { name, email, subject, body };
  }

  function validatePayload({ name, email, subject, body }) {
    if (!name || !email || !subject || !body) {
      return 'Please complete all fields before sending.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return 'Please enter a valid email address.';
    }
    return '';
  }

  function setFormStatus(message, isError = false) {
    if (!formStatus) return;
    formStatus.textContent = message;
    formStatus.classList.toggle('error', isError);
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const payload = getFormPayload();
      const error = validatePayload(payload);
      if (error) {
        setFormStatus(error, true);
        return;
      }

      const fullBody = `Hi Aman,\n\n${payload.body}\n\nBest regards,\n${payload.name} (${payload.email})`;
      const mailtoUrl = `mailto:Amanbhatt2626@gmail.com?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(fullBody)}`;
      setFormStatus('Opening your email client with the prepared message...');
      window.location.href = mailtoUrl;
    });
  }

  if (sendWhatsappBtn) {
    sendWhatsappBtn.addEventListener('click', () => {
      const payload = getFormPayload();
      const text =
        payload.body ||
        'Hi Aman, I reviewed your portfolio and would like to connect regarding a software developer opportunity.';
      const senderLine = payload.name ? `\n\n— ${payload.name}${payload.email ? ` (${payload.email})` : ''}` : '';
      const subjectLine = payload.subject ? `*${payload.subject}*\n\n` : '';
      const waUrl = `https://wa.me/918077299404?text=${encodeURIComponent(subjectLine + text + senderLine)}`;
      setFormStatus('Opening WhatsApp chat...');
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  if (copyMessageBtn) {
    copyMessageBtn.addEventListener('click', async () => {
      const payload = getFormPayload();
      const error = validatePayload(payload);
      if (error) {
        setFormStatus(error, true);
        return;
      }

      const formatted = `To: Amanbhatt2626@gmail.com\nSubject: ${payload.subject}\nFrom: ${payload.name} <${payload.email}>\n\n${payload.body}`;
      try {
        await copyText(formatted);
        setFormStatus('Message copied to clipboard!');
        showToast('Message copied to clipboard');
      } catch (err) {
        setFormStatus('Unable to copy automatically. Please copy manually.', true);
      }
    });
  }

  /* ------------------------------------------------------------------------
     13. Dynamic Footer Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
