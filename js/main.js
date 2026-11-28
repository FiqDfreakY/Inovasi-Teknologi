(function () {
  const { SERVICES, PROJECTS, EST_BASE, EST_PAGES, EST_ADDONS } = window.SITE_DATA || {};

  function formatIDR(num) {
    return 'Rp ' + Math.round(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('toast');
    const msgEl = document.getElementById('toast-message');
    if (!toast || !msgEl) return;
    msgEl.textContent = message;
    toast.classList.remove('opacity-0', 'translate-y-4', 'pointer-events-none');
    toast.classList.add('opacity-100', 'translate-y-0');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none');
      toast.classList.remove('opacity-100', 'translate-y-0');
    }, 3000);
  }

  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('icon-menu-open');
  const iconClose = document.getElementById('icon-menu-close');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenu.classList.toggle('hidden', isOpen);
      if (iconOpen) iconOpen.classList.toggle('hidden', !isOpen);
      if (iconClose) iconClose.classList.toggle('hidden', isOpen);
      mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
    });
  }

  // Page: Layanan
  const servicePanel = document.getElementById('service-detail-panel');
  if (servicePanel && SERVICES) {
    let activeServiceKey = 'company';

    function renderServiceDetail() {
      const s = SERVICES[activeServiceKey];
      if (!s) return;
      servicePanel.innerHTML = `
        <div class="flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-neutral-200">
          <h2 class="font-display font-semibold text-2xl text-neutral-900">${s.title}</h2>
          <span class="text-xs text-neutral-500">${s.timeline}</span>
        </div>
        <p class="text-sm sm:text-base text-neutral-600 leading-relaxed text-justify">${s.description}</p>
        <div class="space-y-3">
          <div class="text-xs font-medium text-neutral-500">Cakupan pengerjaan</div>
          <ul class="space-y-2.5 text-sm text-neutral-800">
            ${s.deliverables.map((item) => `
              <li class="flex items-start gap-3">
                <span class="w-1.5 h-1.5 rounded-full bg-neutral-900 mt-2 shrink-0"></span>
                <span>${item}</span>
              </li>
            `).join('')}
          </ul>
        </div>
        <div class="pt-5 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div class="text-xs text-neutral-500">Kisaran investasi</div>
            <div class="font-display font-semibold text-xl text-neutral-900 mt-0.5">${s.price}</div>
          </div>
          <a href="estimasi.html?layanan=${encodeURIComponent(s.estType)}" class="inline-flex items-center justify-center h-10 px-5 bg-neutral-900 text-white text-sm font-medium rounded-md hover:bg-neutral-800 transition-colors">
            Simulasikan di Kalkulator
          </a>
        </div>
        <div class="text-xs text-neutral-500 pt-1">${s.stack}</div>
      `;
    }

    document.querySelectorAll('[data-service-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeServiceKey = btn.getAttribute('data-service-tab');
        document.querySelectorAll('[data-service-tab]').forEach((b) => {
          b.setAttribute('aria-selected', String(b === btn));
        });
        renderServiceDetail();
      });
    });

    renderServiceDetail();
  }

  // Page: Portofolio
  const portfolioGrid = document.getElementById('portfolio-grid');
  if (portfolioGrid && PROJECTS) {
    let activePortfolioFilter = 'Company Profile';
    let currentModalProject = null;
    const caseModal = document.getElementById('case-modal');

    function openCaseModal(project) {
      currentModalProject = project;
      document.getElementById('modal-category').textContent = `${project.category} — ${project.location} (${project.year})`;
      document.getElementById('modal-image').src = project.image;
      document.getElementById('modal-image').alt = project.title;
      document.getElementById('modal-title').textContent = project.title;
      document.getElementById('modal-subtitle').textContent = project.summary;
      document.getElementById('modal-challenge').textContent = project.challenge;
      document.getElementById('modal-solution').textContent = project.solution;
      document.getElementById('modal-result').textContent = project.result;
      document.getElementById('modal-stack').textContent = project.stack;
      caseModal.classList.remove('hidden');
      caseModal.classList.add('flex');
    }

    function closeCaseModal() {
      if (!caseModal) return;
      caseModal.classList.add('hidden');
      caseModal.classList.remove('flex');
    }

    function renderPortfolio() {
      const filtered = PROJECTS.filter((p) => p.category === activePortfolioFilter);
      portfolioGrid.innerHTML = filtered.map((p) => `
        <article class="group flex flex-col justify-between space-y-4">
          <div class="space-y-4">
            <div class="overflow-hidden rounded-lg bg-neutral-100">
              <img src="${p.image}" alt="${p.title}" class="w-full aspect-video object-cover max-w-full h-auto transition-transform duration-500 group-hover:scale-[1.03]" />
            </div>
            <div class="space-y-2">
              <div class="flex items-center justify-between text-xs text-neutral-500">
                <span class="font-medium text-neutral-900">${p.category}</span>
                <span>${p.location}, ${p.year}</span>
              </div>
              <h2 class="font-display font-semibold text-xl text-neutral-900">${p.title}</h2>
              <p class="text-sm text-neutral-600 leading-relaxed text-justify">${p.summary}</p>
            </div>
          </div>
          <div class="pt-3 border-t border-neutral-200 flex items-center justify-between">
            <span class="text-xs text-neutral-500">${p.stack.split(' · ').slice(0, 2).join(' · ')}</span>
            <button type="button" data-project-id="${p.id}" class="open-case-btn text-sm font-medium text-neutral-900 hover:text-neutral-600 transition-colors underline underline-offset-4">
              Baca detail
            </button>
          </div>
        </article>
      `).join('');

      portfolioGrid.querySelectorAll('.open-case-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const project = PROJECTS.find((item) => item.id === btn.getAttribute('data-project-id'));
          if (project) openCaseModal(project);
        });
      });
    }

    document.querySelectorAll('.portfolio-filter').forEach((btn) => {
      btn.addEventListener('click', () => {
        activePortfolioFilter = btn.getAttribute('data-filter');
        document.querySelectorAll('.portfolio-filter').forEach((b) => {
          b.setAttribute('aria-selected', String(b === btn));
        });
        renderPortfolio();
      });
    });

    const closeBtn = document.getElementById('modal-close-btn');
    if (closeBtn) closeBtn.addEventListener('click', closeCaseModal);
    if (caseModal) {
      caseModal.addEventListener('click', (e) => {
        if (e.target === caseModal) closeCaseModal();
      });
    }

    const inquireBtn = document.getElementById('modal-inquire-btn');
    if (inquireBtn) {
      inquireBtn.addEventListener('click', () => {
        if (!currentModalProject) return;
        const layananVal = currentModalProject.category === 'Toko Online'
          ? 'Toko Online'
          : currentModalProject.category === 'Sistem Web'
            ? 'Aplikasi Web'
            : 'Company Profile';
        const noteText = `Tertarik membuat proyek serupa "${currentModalProject.title}" (${currentModalProject.category}). `;
        try {
          sessionStorage.setItem('idt_prefill_layanan', layananVal);
          sessionStorage.setItem('idt_prefill_catatan', noteText);
        } catch (err) {}
        window.location.href = 'kontak.html';
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeCaseModal();
    });

    renderPortfolio();
  }

  // Page: Estimasi
  const estPriceEl = document.getElementById('est-price-display');
  if (estPriceEl && EST_BASE) {
    const params = new URLSearchParams(window.location.search);
    const initialType = params.get('layanan');
    const estimatorState = {
      type: EST_BASE[initialType] ? initialType : 'company',
      pages: 'medium',
      addons: new Set(['cms', 'seo']),
      speed: 'normal'
    };

    function calculateEstimate() {
      const base = EST_BASE[estimatorState.type];
      const pages = EST_PAGES[estimatorState.pages];
      let addonTotal = 0;
      let addonDays = 0;

      estimatorState.addons.forEach((key) => {
        if (EST_ADDONS[key]) {
          addonTotal += EST_ADDONS[key].price;
          addonDays += EST_ADDONS[key].days;
        }
      });

      const multiplier = estimatorState.speed === 'express' ? 1.25 : 1;
      const daysFactor = estimatorState.speed === 'express' ? 0.7 : 1;

      const minPrice = (base.min + pages.add + addonTotal) * multiplier;
      const maxPrice = (base.max + pages.add + addonTotal) * multiplier;
      const minDays = Math.max(5, Math.round((base.daysMin + pages.days + addonDays) * daysFactor));
      const maxDays = Math.max(minDays + 3, Math.round((base.daysMax + pages.days + addonDays) * daysFactor));

      return { base, pages, minPrice, maxPrice, minDays, maxDays };
    }

    function renderEstimator() {
      document.querySelectorAll('.est-type-btn').forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.getAttribute('data-est-type') === estimatorState.type));
      });
      document.querySelectorAll('.est-pages-btn').forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.getAttribute('data-est-pages') === estimatorState.pages));
      });
      document.querySelectorAll('.est-addon-check').forEach((input) => {
        input.checked = estimatorState.addons.has(input.getAttribute('data-addon'));
      });
      document.querySelectorAll('.est-speed-btn').forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.getAttribute('data-speed') === estimatorState.speed));
      });

      const est = calculateEstimate();
      estPriceEl.textContent = `${formatIDR(est.minPrice)} – ${formatIDR(est.maxPrice)}`;
      document.getElementById('est-duration-display').textContent = `Estimasi pengerjaan: ${est.minDays}–${est.maxDays} hari kerja`;
      document.getElementById('est-summary-type').textContent = est.base.label;
      document.getElementById('est-summary-pages').textContent = est.pages.label;
      document.getElementById('est-summary-speed').textContent = estimatorState.speed === 'express' ? 'Prioritas (+25%)' : 'Standar';

      const addonsEl = document.getElementById('est-summary-addons');
      addonsEl.textContent = estimatorState.addons.size === 0
        ? 'Tidak ada fitur tambahan'
        : Array.from(estimatorState.addons).map((k) => EST_ADDONS[k].label).join(', ');
    }

    document.querySelectorAll('.est-type-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        estimatorState.type = btn.getAttribute('data-est-type');
        renderEstimator();
      });
    });
    document.querySelectorAll('.est-pages-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        estimatorState.pages = btn.getAttribute('data-est-pages');
        renderEstimator();
      });
    });
    document.querySelectorAll('.est-addon-check').forEach((input) => {
      input.addEventListener('change', () => {
        const key = input.getAttribute('data-addon');
        if (input.checked) estimatorState.addons.add(key);
        else estimatorState.addons.delete(key);
        renderEstimator();
      });
    });
    document.querySelectorAll('.est-speed-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        estimatorState.speed = btn.getAttribute('data-speed');
        renderEstimator();
      });
    });

    const resetBtn = document.getElementById('est-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        estimatorState.type = 'company';
        estimatorState.pages = 'medium';
        estimatorState.addons = new Set(['cms', 'seo']);
        estimatorState.speed = 'normal';
        renderEstimator();
        showToast('Kalkulator estimasi dikembalikan ke pengaturan awal.');
      });
    }

    const applyBtn = document.getElementById('est-apply-btn');
    if (applyBtn) {
      applyBtn.addEventListener('click', () => {
        const est = calculateEstimate();
        const addonLabels = Array.from(estimatorState.addons).map((k) => EST_ADDONS[k].label).join(', ') || 'Standar';
        const summary = `Ringkasan Estimasi:\n- Jenis: ${est.base.label} (${est.pages.label})\n- Fitur: ${addonLabels}\n- Jadwal: ${estimatorState.speed === 'express' ? 'Prioritas' : 'Standar'} (${est.minDays}–${est.maxDays} hari kerja)\n- Kisaran: ${formatIDR(est.minPrice)} – ${formatIDR(est.maxPrice)}\n\nCatatan tambahan saya: `;
        try {
          sessionStorage.setItem('idt_prefill_layanan', est.base.label);
          sessionStorage.setItem('idt_prefill_catatan', summary);
        } catch (err) {}
        window.location.href = 'kontak.html';
      });
    }

    renderEstimator();
  }

  // Page: FAQ
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      const isOpen = item.getAttribute('data-open') === 'true';
      item.setAttribute('data-open', String(!isOpen));
      trigger.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  // Page: Kontak
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      const email = 'halo@inovasidanteknologi.id';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(() => {
          showToast('Alamat email halo@inovasidanteknologi.id berhasil disalin.');
        }).catch(() => fallbackCopy(email));
      } else {
        fallbackCopy(email);
      }
    });
  }

  function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      showToast('Alamat email halo@inovasidanteknologi.id berhasil disalin.');
    } catch (err) {
      showToast('Silakan salin manual: halo@inovasidanteknologi.id');
    }
    document.body.removeChild(textarea);
  }

  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    try {
      const preLayanan = sessionStorage.getItem('idt_prefill_layanan');
      const preCatatan = sessionStorage.getItem('idt_prefill_catatan');
      if (preLayanan) {
        document.getElementById('input-layanan').value = preLayanan;
        sessionStorage.removeItem('idt_prefill_layanan');
      }
      if (preCatatan) {
        document.getElementById('input-catatan').value = preCatatan;
        sessionStorage.removeItem('idt_prefill_catatan');
      }
    } catch (err) {}

    const formError = document.getElementById('form-error');
    const confirmModal = document.getElementById('confirm-modal');

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nama = document.getElementById('input-nama').value.trim();
      const bisnis = document.getElementById('input-bisnis').value.trim();
      const kontak = document.getElementById('input-kontak').value.trim();
      const layanan = document.getElementById('input-layanan').value;
      const catatan = document.getElementById('input-catatan').value.trim();

      if (!nama || !kontak || !catatan) {
        formError.textContent = 'Mohon lengkapi nama, kontak (WhatsApp/email), dan ringkasan proyek Anda terlebih dahulu.';
        formError.classList.remove('hidden');
        return;
      }
      formError.classList.add('hidden');

      document.getElementById('confirm-body').textContent = `Terima kasih, ${nama}. Permintaan brief Anda telah tercatat. Tim Inovasi dan Teknologi akan menghubungi Anda maksimal dalam 1 hari kerja.`;
      document.getElementById('confirm-summary').innerHTML = `
        <div>Nama: ${nama}${bisnis ? ' (' + bisnis + ')' : ''}</div>
        <div>Kontak: ${kontak}</div>
        <div>Layanan: ${layanan}</div>
      `;
      confirmModal.classList.remove('hidden');
      confirmModal.classList.add('flex');
      contactForm.reset();
    });

    function closeConfirmModal() {
      confirmModal.classList.add('hidden');
      confirmModal.classList.remove('flex');
    }

    document.getElementById('confirm-close-btn').addEventListener('click', closeConfirmModal);
    confirmModal.addEventListener('click', (e) => {
      if (e.target === confirmModal) closeConfirmModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeConfirmModal();
    });
  }
})();
