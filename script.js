(() => {
  const EMAIL = 'abdallahbengriche@gmail.com';
  const root = document.documentElement;

  // Theme Toggle (Dark / Light with localStorage persistence)
  const themeBtn = document.getElementById('theme-toggle');
  const themeLabel = document.getElementById('theme-label');
  const metaTheme = document.querySelector('meta[name="theme-color"]');

  const syncThemeUI = () => {
    const mode = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    if (themeLabel) themeLabel.textContent = mode === 'dark' ? 'Dark' : 'Light';
    if (themeBtn) themeBtn.setAttribute('aria-label', `Switch to ${mode === 'dark' ? 'light' : 'dark'} theme`);
    if (metaTheme) metaTheme.setAttribute('content', mode === 'dark' ? '#070B14' : '#F3F6FF');
  };
  syncThemeUI();

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('portfolio-theme', next); } catch {}
      syncThemeUI();
    });
  }

  // Subtle Role Rotator in Hero
  const roles = ['Backend Microservices', 'Applied ML Pipelines', 'REST APIs & Docker', 'Computer Vision (PyTorch)'];
  const rotator = document.getElementById('role-rotator');
  if (rotator && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let idx = 0;
    setInterval(() => {
      rotator.style.opacity = '0';
      setTimeout(() => {
        idx = (idx + 1) % roles.length;
        rotator.textContent = roles[idx];
        rotator.style.opacity = '1';
      }, 220);
    }, 2800);
  }

  // Active Nav Indicator
  const navLinks = Array.from(document.querySelectorAll('.nav a'));
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const onScroll = () => {
    const offset = window.scrollY + 150;
    let activeId = '';
    for (const sec of sections) {
      if (sec.offsetTop <= offset) activeId = sec.id;
    }
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${activeId}`);
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('primary-nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Hero snapshot tabs
  const dossierTabs = Array.from(document.querySelectorAll('.dossier-tab'));
  dossierTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      dossierTabs.forEach((t) => {
        const selected = t === tab;
        t.classList.toggle('is-active', selected);
        t.setAttribute('aria-selected', String(selected));
        const panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !selected;
      });
    });
  });

  // Project Filter Pills
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const filterItems = Array.from(document.querySelectorAll('[data-category]'));
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      filterItems.forEach((el) => {
        const cats = (el.dataset.category || '').split(' ');
        el.hidden = !(filter === 'all' || cats.includes(filter));
      });
    });
  });

  // Anicar Interactive Topology Inspector
  const nodeDetails = {
    traefik: '<strong>Traefik API Gateway (:8000)</strong> — Single reverse-proxy entry point using Consul Catalog provider to discover healthy service instances dynamically. Dashboard exposed on <code>:8081</code>.',
    accounts: '<strong>Accounts Microservice</strong> — Manages roles (<code>ADMIN</code>, <code>VET</code>, <code>FARMER</code>), approval lifecycle (<code>pending → active → suspended</code>), and signed bearer tokens.',
    vet: '<strong>Vet Microservice</strong> — Admin Portal, Veterinarian Workspace, and Farmer Digital Booklet using Django + HTMX, plus the immutable batch ledger and printable A4 FP6 report.',
    worker: '<strong>Async Worker Microservice</strong> — Persistent AMQP consumer reading domain events from RabbitMQ queue <code>anicare.events</code> for notifications and audit logs (<code>/health</code>, <code>/whoami</code>, <code>/events</code>).',
    postgres: '<strong>Isolated PostgreSQL 16 Databases</strong> — Separate <code>db_accounts</code> and <code>db_vet</code> containers with health checks and named volumes so each service owns its schema.',
    rabbitmq: '<strong>RabbitMQ (:5672 / :15672)</strong> — AMQP 0-9-1 broker decoupling event publishing from synchronous requests across <code>anicare.events</code>.',
    consul: '<strong>HashiCorp Consul (:8500)</strong> — Service registry with active health checks supporting multi-instance scaling (<code>--scale accounts=2 --scale vet=2</code>).'
  };

  const archNodes = Array.from(document.querySelectorAll('.arch-node'));
  const archInspector = document.getElementById('arch-inspector');
  archNodes.forEach((btn) => {
    btn.addEventListener('click', () => {
      archNodes.forEach((n) => n.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      const key = btn.dataset.node;
      if (archInspector && nodeDetails[key]) {
        archInspector.innerHTML = nodeDetails[key];
      }
    });
  });

  // Benchmarks (verified numbers from committed repo artifacts)
  const benchmarks = {
    'loan-roc': {
      title: 'Loan Approval Prediction — Held-out Test ROC-AUC',
      source: 'Source: loan-approval-prediction/results/model_comparison.csv',
      accent: 'linear-gradient(90deg, #10B981, #22D3EE)',
      barClass: '',
      takeaway: 'Tree ensembles outperformed the baseline and feedforward neural net on structured credit data (45,000 rows). Top predictors — <code>loan_percent_income</code>, <code>loan_int_rate</code>, and <code>previous_loan_defaults_on_file</code> — match real lending risk intuition.',
      gaps: [
        'Tune decision thresholds and class weights for imbalanced approvals.',
        'Add SHAP explanations and serve XGBoost behind a small FastAPI/Flask API.'
      ],
      rows: [
        { label: 'XGBoost', note: 'Acc 0.9257 · F1 0.8242', val: 0.9734, display: '0.9734', top: true },
        { label: 'Random Forest', note: 'Acc 0.9211 · F1 0.8107', val: 0.9690, display: '0.9690' },
        { label: 'Neural Network', note: 'PyTorch · Acc 0.9153', val: 0.9656, display: '0.9656' },
        { label: 'Logistic Regression', note: 'Baseline · Acc 0.8980', val: 0.9527, display: '0.9527' }
      ],
      min: 0.90,
      max: 1.00
    },
    'loan-f1': {
      title: 'Loan Approval Prediction — Held-out Test F1 Score',
      source: 'Source: loan-approval-prediction/results/model_comparison.csv',
      accent: 'linear-gradient(90deg, #4F8CFF, #06B6D4)',
      barClass: '',
      takeaway: 'F1 separates models more clearly than ROC-AUC on imbalanced approvals. XGBoost lifts recall to <code>0.7840</code> while matching Random Forest precision (<code>0.8687</code> vs <code>0.8686</code>).',
      gaps: [
        'Run systematic hyperparameter tuning (Optuna / random search) across all four models.',
        'Calibrate thresholds directly against business false-positive cost.'
      ],
      rows: [
        { label: 'XGBoost', note: 'Prec 0.8687 · Rec 0.7840', val: 0.8242, display: '0.8242', top: true },
        { label: 'Random Forest', note: 'Prec 0.8686 · Rec 0.7600', val: 0.8107, display: '0.8107' },
        { label: 'Neural Network', note: 'Prec 0.8505 · Rec 0.7510', val: 0.7977, display: '0.7977' },
        { label: 'Logistic Regression', note: 'Prec 0.7812 · Rec 0.7515', val: 0.7661, display: '0.7661' }
      ],
      min: 0.65,
      max: 0.90
    },
    vision: {
      title: 'Fraud Detection Vision Agent — Test F1 Breakdown',
      source: 'Source: decentralized-insurance-fraud-detection/report/figures/vision_metrics.json',
      accent: 'linear-gradient(90deg, #8B5CF6, #22D3EE)',
      barClass: 'is-violet',
      takeaway: 'On 172 untouched test photos, <strong>ResNet50</strong> reached <code>71.51%</code> accuracy (<code>0.7115</code> macro F1) and edged out the 4-fold EfficientNet-V2-S ensemble (<code>0.6885</code>). Both plateau near 0.56–0.57 on ambiguous <code>moderate</code> dents, but ResNet50 made <strong>0 / 56</strong> extreme minor→severe errors.',
      gaps: [
        'Single exterior photos miss hidden structural or mechanical damage.',
        'Real multi-angle insurer photos would sharpen the minor vs. moderate boundary.'
      ],
      rows: [
        { label: 'Minor class F1', note: 'ResNet50 · 56 support', val: 0.7899, display: '0.7899', top: true },
        { label: 'Severe class F1', note: 'ResNet50 · 59 support', val: 0.7759, display: '0.7759' },
        { label: 'Macro avg F1', note: 'ResNet50 · 172 test imgs', val: 0.7115, display: '0.7115' },
        { label: 'EfficientNet-V2-S', note: '4-fold + TTA test F1', val: 0.6885, display: '0.6885' },
        { label: 'Moderate class F1', note: 'ResNet50 · 57 support', val: 0.5688, display: '0.5688' }
      ],
      min: 0.40,
      max: 0.90
    }
  };

  const chartEl = document.getElementById('bar-chart');
  const titleEl = document.getElementById('bench-title');
  const sourceEl = document.getElementById('bench-source');
  const accentEl = document.getElementById('note-accent-bar');
  const takeawayEl = document.getElementById('bench-takeaway');
  const gapsEl = document.getElementById('bench-gaps');
  const benchBtns = Array.from(document.querySelectorAll('.toggle-btn'));

  const renderBenchmark = (key) => {
    const data = benchmarks[key];
    if (!data || !chartEl) return;
    titleEl.textContent = data.title;
    sourceEl.textContent = data.source;
    if (accentEl) accentEl.style.background = data.accent;
    takeawayEl.innerHTML = data.takeaway;
    gapsEl.innerHTML = data.gaps.map((g) => `<li>${g}</li>`).join('');
    chartEl.innerHTML = data.rows
      .map((r) => {
        const pct = Math.max(10, Math.min(100, ((r.val - data.min) / (data.max - data.min)) * 100));
        const fillClass = r.top ? 'is-top' : data.barClass;
        return `
          <div class="bar-row">
            <div class="bar-label">${r.label}<small>${r.note}</small></div>
            <div class="bar-track" role="img" aria-label="${r.label}: ${r.display}">
              <div class="bar-fill ${fillClass}" style="width: ${pct.toFixed(1)}%"></div>
            </div>
            <div class="bar-val">${r.display}</div>
          </div>`;
      })
      .join('');
  };

  benchBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      benchBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderBenchmark(btn.dataset.bench);
    });
  });
  renderBenchmark('loan-roc');

  // Case Study Slide-Over Drawer
  const projects = {
    anicar: {
      context: 'University team project · Team leader (6 members) · Supervisor: Dr. YAHIATENE',
      title: 'Anicar — Livestock Health & Vaccination Platform',
      repo: 'https://github.com/abdo0412/Anicare',
      body: `
        <p>A containerized microservices platform built for Algerian veterinary clinics, administrators, and livestock farmers to track animal tagging (<code>Bovin</code>, <code>Ovin</code>, <code>Caprin</code>, <code>Camelin</code>), vaccination campaigns, vaccine batch stock, and printable A4 FP6 reports.</p>
        <div class="drawer-section">
          <h3>Architecture &amp; services</h3>
          <ul>
            <li><strong>Traefik API Gateway (:8000)</strong> routes <code>/accounts/*</code>, <code>/vet/*</code>, and <code>/worker/*</code> via Consul Catalog discovery.</li>
            <li><strong>Accounts Service</strong> owns user registration, role lifecycle (<code>ADMIN</code>, <code>VET</code>, <code>FARMER</code>), approval workflow, and signed bearer tokens.</li>
            <li><strong>Vet Service</strong> delivers the Admin Portal, Veterinarian Workspace, Farmer Digital Booklet (EN LTR / AR RTL), and idempotent stock ledger backed by <code>db_vet</code>.</li>
            <li><strong>Async Worker</strong> consumes RabbitMQ domain events from queue <code>anicare.events</code> for notifications and audit logs.</li>
          </ul>
        </div>
        <div class="drawer-section">
          <h3>Deliverables &amp; verification</h3>
          <ul>
            <li>Single-host <code>docker-compose.yml</code> plus a 4-server deployment kit (<code>infra/multi-server/</code>) with PowerShell/shell launchers and <code>verify_cluster.py</code>.</li>
            <li>Automated test suites for <code>vet</code>, <code>accounts</code>, <code>worker</code>, and the multi-server deployment kit.</li>
            <li>Technical report deliverable compiled in Markdown, HTML, and A4 PDF under <code>docs/</code>.</li>
          </ul>
        </div>
        <div class="drawer-honest">
          <strong>Honest scope &amp; next steps:</strong> Built as a university project using demo signing keys and an insecure Traefik dashboard for live defense. Production deployment would add TLS termination, secrets management, automated CI, and strict RBAC hardening.
        </div>
      `
    },
    fraud: {
      context: 'University team project (3 members) · My ownership: Part A — Vision Agent',
      title: 'Decentralized Insurance Fraud Detection',
      repo: 'https://github.com/abdo0412/decentralized-insurance-fraud-detection',
      body: `
        <p>A multi-agent system auditing automobile insurance claims across three modalities before fusing specialist signals inside a cost-sensitive Decision Agent (<code>validate</code> vs. <code>audit</code>). Teammates built Part B (DistilBERT Text Agent) and Part C (Tabular &amp; Decision Agents); I built <strong>Part A — the Vision Agent</strong>.</p>
        <div class="drawer-section">
          <h3>Vision Agent test results (172 untouched images)</h3>
          <div class="drawer-table-wrap">
            <table class="drawer-table">
              <thead>
                <tr><th>Model</th><th>Input</th><th>Test Acc</th><th>Macro F1</th><th>Minor→Severe</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>ResNet50 (Champion)</strong></td><td class="num">224×224</td><td class="num">71.51%</td><td class="num">0.7115</td><td class="num">0 / 56 (0.0%)</td></tr>
                <tr><td>EfficientNet-V2-S (4-Fold + TTA)</td><td class="num">288×288</td><td class="num">69.28%</td><td class="num">0.6885</td><td class="num">1 / 54 (1.9%)</td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <figure class="drawer-figure">
          <img src="https://raw.githubusercontent.com/abdo0412/decentralized-insurance-fraud-detection/main/report/figures/vision_gradcam_examples.png" alt="Grad-CAM heatmaps highlighting vehicle damage regions" loading="lazy" />
          <figcaption>Real Grad-CAM outputs from <code>explain/gradcam.py</code>. Notice the top two rows show <code>moderate</code> ground-truth cars predicted as <code>minor</code> — illustrating the exact boundary ambiguity discussed in my error analysis.</figcaption>
        </figure>
        <figure class="drawer-figure">
          <img src="https://raw.githubusercontent.com/abdo0412/decentralized-insurance-fraud-detection/main/report/figures/vision_confusion_matrix.png" alt="ResNet50 confusion matrix on held-out test split" loading="lazy" />
          <figcaption>ResNet50 confusion matrix: 47 of 49 total errors are single-step neighbor confusions involving <code>moderate</code>, with zero <code>minor → severe</code> false alarms.</figcaption>
        </figure>
        <div class="drawer-honest">
          <strong>Limitations documented in the report:</strong> No public dataset joins collision photos, narratives, and fraud labels under one claim ID, so claims were linked synthetically via a label-independent severity protocol. Single exterior photos miss hidden mechanical damage.
        </div>
      `
    },
    loan: {
      context: 'University team mini-project (4 members) · UMBB Boumerdès',
      title: 'Loan Approval Prediction',
      repo: 'https://github.com/abdo0412/loan-approval-prediction',
      body: `
        <p>Binary classification pipeline predicting loan approval on 45,000 Kaggle applications (14 features, stratified 60/20/20 split, IQR outlier capping, one-hot encoding, scaling, and Random Forest feature selection).</p>
        <div class="drawer-section">
          <h3>Held-out test comparison (<code>results/model_comparison.csv</code>)</h3>
          <div class="drawer-table-wrap">
            <table class="drawer-table">
              <thead>
                <tr><th>Model</th><th>Accuracy</th><th>Precision</th><th>Recall</th><th>F1</th><th>ROC-AUC</th></tr>
              </thead>
              <tbody>
                <tr><td>Logistic Regression</td><td class="num">0.8980</td><td class="num">0.7812</td><td class="num">0.7515</td><td class="num">0.7661</td><td class="num">0.9527</td></tr>
                <tr><td>Random Forest</td><td class="num">0.9211</td><td class="num">0.8686</td><td class="num">0.7600</td><td class="num">0.8107</td><td class="num">0.9690</td></tr>
                <tr><td>Neural Network (PyTorch)</td><td class="num">0.9153</td><td class="num">0.8505</td><td class="num">0.7510</td><td class="num">0.7977</td><td class="num">0.9656</td></tr>
                <tr><td><strong>XGBoost</strong></td><td class="num"><strong>0.9257</strong></td><td class="num">0.8687</td><td class="num"><strong>0.7840</strong></td><td class="num"><strong>0.8242</strong></td><td class="num"><strong>0.9734</strong></td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <figure class="drawer-figure">
          <img src="https://raw.githubusercontent.com/abdo0412/loan-approval-prediction/main/results/feature_importance_chart.png" alt="Random Forest feature importances chart" loading="lazy" />
          <figcaption>Random Forest pre-selection feature importances from the repository notebook run.</figcaption>
        </figure>
        <figure class="drawer-figure">
          <img src="https://raw.githubusercontent.com/abdo0412/loan-approval-prediction/main/results/nn_training_curve.png" alt="PyTorch neural network training curve" loading="lazy" />
          <figcaption>Training progression curve for the PyTorch feedforward neural network baseline.</figcaption>
        </figure>
        <div class="drawer-honest">
          <strong>Future work listed in the README:</strong> Class weights / threshold tuning, SHAP explainability, Optuna hyperparameter tuning, and deploying XGBoost behind a scoring API.
        </div>
      `
    },
    chrono: {
      context: '3rd-year Web Programming course · 2025/2026',
      title: 'ChronoVault — Full-Stack Watch Catalog',
      repo: 'https://github.com/abdo0412/chrono-vault',
      body: `
        <p>Single-page watch products catalog connecting a <strong>React 18</strong> frontend to a <strong>Flask 3.1</strong> REST API backed by <strong>MySQL 8+</strong>.</p>
        <div class="drawer-section">
          <h3>API contract</h3>
          <div class="drawer-table-wrap">
            <table class="drawer-table">
              <thead>
                <tr><th>Method</th><th>Endpoint</th><th>Purpose</th></tr>
              </thead>
              <tbody>
                <tr><td><code>GET</code></td><td><code>/api/products</code></td><td>List all watches</td></tr>
                <tr><td><code>GET</code></td><td><code>/api/products?search=</code></td><td>Prefix-first live search</td></tr>
                <tr><td><code>POST</code></td><td><code>/api/products</code></td><td>Create watch with server-side validation</td></tr>
                <tr><td><code>GET</code></td><td><code>/api/products/&lt;id&gt;</code></td><td>Fetch single watch by ID</td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="drawer-section">
          <h3>Key implementation details</h3>
          <ul>
            <li>Dual client &amp; server validation: required fields, length bounds, URL format, and positive price.</li>
            <li>Structured JSON payloads and explicit 404/405/500 error handlers.</li>
            <li>Real-time jQuery <code>$.ajax()</code> search prioritizing names starting with the query string, plus broken-image fallbacks.</li>
          </ul>
        </div>
        <div class="drawer-honest">
          <strong>Honest note:</strong> Built as a 3rd-year course project focused on REST + SQL fundamentals; it intentionally omits authentication, pagination, and edit/delete endpoints.
        </div>
      `
    },
    calc: {
      context: '3rd-year Software Design (Conception de Logiciel) · MIT License',
      title: 'MVC Calculator in Java',
      repo: 'https://github.com/abdo0412/mvc-calculator-java',
      body: `
        <p>Desktop Java Swing application demonstrating strict <strong>Model-View-Controller</strong> architecture where one shared Model powers Simple, Binary, and Scientific views.</p>
        <div class="drawer-section">
          <h3>Application screenshots</h3>
          <div class="drawer-shots">
            <figure class="drawer-figure">
              <img src="https://raw.githubusercontent.com/abdo0412/mvc-calculator-java/main/screenshots/simple_calculator.png" alt="Simple Java MVC calculator screenshot" loading="lazy" />
              <figcaption>Simple view</figcaption>
            </figure>
            <figure class="drawer-figure">
              <img src="https://raw.githubusercontent.com/abdo0412/mvc-calculator-java/main/screenshots/binary_calculator.png" alt="Binary Java MVC calculator screenshot" loading="lazy" />
              <figcaption>Binary view</figcaption>
            </figure>
            <figure class="drawer-figure">
              <img src="https://raw.githubusercontent.com/abdo0412/mvc-calculator-java/main/screenshots/scientific_calculator.png" alt="Scientific Java MVC calculator screenshot" loading="lazy" />
              <figcaption>Scientific view</figcaption>
            </figure>
          </div>
        </div>
        <div class="drawer-honest">
          <strong>What this reinforced:</strong> Keeping business logic and validation out of UI classes made adding a second and third view straightforward without duplicating arithmetic code.
        </div>
      `
    }
  };

  const drawer = document.getElementById('project-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  const drawerContext = document.getElementById('drawer-context');
  const drawerTitle = document.getElementById('drawer-title');
  const drawerBody = document.getElementById('drawer-body');
  const drawerClose = document.getElementById('drawer-close');
  let lastTrigger = null;

  const closeDrawer = () => {
    drawer.hidden = true;
    backdrop.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger) { lastTrigger.focus(); lastTrigger = null; }
  };

  const openDrawer = (key, triggerEl) => {
    const item = projects[key];
    if (!item) return;
    lastTrigger = triggerEl || document.activeElement;
    drawerContext.textContent = item.context;
    drawerTitle.textContent = item.title;
    drawerBody.innerHTML = `
      ${item.body}
      <div>
        <a class="btn btn-primary btn-sm" href="${item.repo}" target="_blank" rel="noopener noreferrer">Open repository on GitHub</a>
      </div>
    `;
    drawer.hidden = false;
    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    drawerClose.focus();
  };

  document.querySelectorAll('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', () => openDrawer(btn.dataset.openProject, btn));
  });

  drawerClose.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !drawer.hidden) closeDrawer();
  });

  // Toast & Copy Email
  const toast = document.getElementById('toast');
  let toastTimer;
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 2400);
  };

  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(EMAIL);
        showToast('Copied: ' + EMAIL);
      } catch {
        window.location.href = `mailto:${EMAIL}`;
      }
    });
  });

  // Honest mailto draft composer
  const composer = document.getElementById('mail-composer');
  if (composer) {
    composer.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('sender-name').value.trim();
      const topic = document.getElementById('topic').value;
      const msg = document.getElementById('message').value.trim();
      const subject = encodeURIComponent(`${topic} — ${name}`);
      const body = encodeURIComponent(`${msg}\n\n— ${name}`);
      window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
      showToast('Opening your email client with draft ready');
    });
  }
})();
