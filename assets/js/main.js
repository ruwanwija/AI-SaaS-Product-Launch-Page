/**
 * ============================================================================
 * SynthFlow AI — Main Interactive Script (Vanilla JS, Zero Dependencies)
 * ============================================================================
 * Modules included:
 *  1. Theme Manager (Dark/Light toggle + localStorage persistence)
 *  2. Dismissible Announcement Bar
 *  3. Sticky Navbar, Scroll-Spy & Accessible Mobile Drawer
 *  4. Hero Interactive AI Workflow Simulator (3 Templates + Live Execution)
 *  5. Bento Human-in-the-Loop Interactive Approval Widget
 *  6. Scroll Reveal & Animated Stat Counters (IntersectionObserver)
 *  7. Department Playbook Tabs & Code Copy-to-Clipboard
 *  8. Filterable & Searchable Integrations Grid
 *  9. Pricing Monthly/Annual Toggle & Interactive ROI Savings Calculator
 * 10. Accessible FAQ Accordion
 * 11. Modals (Auth/Trial & Demo Walkthrough), CTA Form, & Toast Notifications
 * ============================================================================
 */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
   * UTILITY: Toast Notification System
   * ------------------------------------------------------------------------ */
  const toastContainer = document.getElementById('toast-container');

  function showToast(message, variant = 'success') {
    if (!toastContainer) return;

    const accentClass =
      variant === 'error'
        ? 'border-rose-500/40 bg-rose-950/95 text-rose-100'
        : 'border-emerald-500/35 bg-surface-900/95 text-white';

    const dotClass = variant === 'error' ? 'bg-rose-400' : 'bg-emerald-400';

    const toast = document.createElement('div');
    toast.className = `pointer-events-auto flex items-center gap-2.5 rounded-xl border px-4 py-3 text-xs font-medium shadow-2xl backdrop-blur transition-all duration-300 translate-y-2 opacity-0 ${accentClass}`;
    toast.innerHTML = `<span class="h-2 w-2 shrink-0 rounded-full ${dotClass}"></span><span>${message}</span>`;

    toastContainer.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.remove('translate-y-2', 'opacity-0');
    });

    window.setTimeout(() => {
      toast.classList.add('translate-y-2', 'opacity-0');
      window.setTimeout(() => toast.remove(), 300);
    }, 3400);
  }

  /* --------------------------------------------------------------------------
   * 1. THEME MANAGER (Dark / Light Mode)
   * ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const root = document.documentElement;
      const isDark = root.classList.toggle('dark');
      try {
        localStorage.setItem('synthflow-theme', isDark ? 'dark' : 'light');
      } catch (_) {}
    });
  }

  /* --------------------------------------------------------------------------
   * 2. DISMISSIBLE ANNOUNCEMENT BAR
   * ------------------------------------------------------------------------ */
  const announcementBar = document.getElementById('announcement-bar');
  const dismissAnnouncementBtn = document.getElementById('dismiss-announcement');

  try {
    if (announcementBar && sessionStorage.getItem('synthflow-bar-dismissed') === '1') {
      announcementBar.remove();
    }
  } catch (_) {}

  if (dismissAnnouncementBtn && announcementBar) {
    dismissAnnouncementBtn.addEventListener('click', () => {
      announcementBar.remove();
      try {
        sessionStorage.setItem('synthflow-bar-dismissed', '1');
      } catch (_) {}
    });
  }

  /* --------------------------------------------------------------------------
   * 3. STICKY HEADER, SCROLL-SPY & MOBILE MENU DRAWER
   * ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('site-header');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconMenuOpen = document.getElementById('icon-menu-open');
  const iconMenuClose = document.getElementById('icon-menu-close');

  function setMobileMenuOpen(isOpen) {
    if (!mobileMenu || !mobileMenuBtn) return;
    mobileMenu.classList.toggle('hidden', !isOpen);
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    if (iconMenuOpen && iconMenuClose) {
      iconMenuOpen.classList.toggle('hidden', isOpen);
      iconMenuClose.classList.toggle('hidden', !isOpen);
    }
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      const isCurrentlyOpen = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      setMobileMenuOpen(!isCurrentlyOpen);
    });
  }

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => setMobileMenuOpen(false));
  });

  // Add subtle border elevation to sticky header on scroll
  window.addEventListener(
    'scroll',
    () => {
      if (!siteHeader) return;
      const scrolled = window.scrollY > 12;
      siteHeader.classList.toggle('border-surface-200/80', scrolled);
      siteHeader.classList.toggle('dark:border-white/[0.08]', scrolled);
      siteHeader.classList.toggle('shadow-sm', scrolled);
    },
    { passive: true }
  );

  // Scroll-spy for desktop nav links
  const navLinks = document.querySelectorAll('[data-nav-link]');
  const spySections = ['features', 'workflows', 'integrations', 'pricing', 'faq']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window && spySections.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.dataset.navLink === activeId);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    spySections.forEach((sec) => spyObserver.observe(sec));
  }

  /* --------------------------------------------------------------------------
   * 4. HERO INTERACTIVE WORKFLOW SIMULATOR
   * ------------------------------------------------------------------------ */
  const WORKFLOW_TEMPLATES = {
    sales: {
      filename: 'lead-enrichment-agent.flow',
      latency: '148ms',
      tokens: '1,240',
      cost: '$0.0042',
      nodes: [
        { type: 'Trigger', title: 'HubSpot Webhook', desc: 'Captures new inbound demo signup payload in real time.', meta: 'POST /v2/hooks', ms: '14ms', log: 'Webhook received: inbound lead acme-cloud.io (200 OK)' },
        { type: 'AI Agent', title: 'Account Researcher', desc: 'Enriches firmographics, funding stage, and tech stack via RAG.', meta: 'claude-3.7-sonnet', ms: '68ms', log: 'Enriched Series B SaaS • 240 employees • AWS + Snowflake stack' },
        { type: 'Guardrail', title: 'ICP Fit & Policy', desc: 'Validates JSON schema & scores intent >= 85/100 threshold.', meta: 'schema: strict', ms: '29ms', log: 'Schema validated • ICP score 94/100 • PII filter passed' },
        { type: 'Action', title: 'Slack & CRM Sync', desc: 'Posts executive brief in #sales-vip and queues tailored email.', meta: '2 connectors', ms: '37ms', log: 'Workflow completed — brief dispatched to #sales-vip & HubSpot' },
      ],
    },
    support: {
      filename: 'support-triage-agent.flow',
      latency: '112ms',
      tokens: '890',
      cost: '$0.0028',
      nodes: [
        { type: 'Trigger', title: 'Zendesk Ticket', desc: 'Ingests incoming priority ticket and account metadata.', meta: 'ticket.created', ms: '11ms', log: 'Ticket #48291 ingested: "SSO SAML assertion mismatch"' },
        { type: 'AI Agent', title: 'Docs & Log Solver', desc: 'Searches indexed docs and recent tenant auth error traces.', meta: 'gpt-4o + pgvector', ms: '54ms', log: 'Matched KB-304 + identified expired IdP certificate' },
        { type: 'Guardrail', title: 'Citation Verifier', desc: 'Confirms every troubleshooting step cites verified docs.', meta: 'grounded: 99.6%', ms: '22ms', log: 'Hallucination check passed • confidence 0.97' },
        { type: 'Action', title: 'Draft & Escalate', desc: 'Posts cited reply draft and notifies CSM in Slack.', meta: 'zendesk + slack', ms: '25ms', log: 'Workflow completed — resolution draft ready in Zendesk' },
      ],
    },
    devops: {
      filename: 'pr-architecture-review.flow',
      latency: '184ms',
      tokens: '2,150',
      cost: '$0.0069',
      nodes: [
        { type: 'Trigger', title: 'GitHub PR Opened', desc: 'Fetches commit diff, SQL migrations, and test coverage.', meta: 'pull_request.sync', ms: '19ms', log: 'PR #1208 opened on main (14 files changed)' },
        { type: 'AI Agent', title: 'Security Auditor', desc: 'Inspects auth boundaries, N+1 queries, and secret leaks.', meta: 'claude-3.7-sonnet', ms: '96ms', log: 'Detected 1 unindexed migration & 0 security regressions' },
        { type: 'Guardrail', title: 'Severity Gate', desc: 'Checks risk score against production release policy.', meta: 'policy: soc2-v3', ms: '31ms', log: 'Policy evaluated: Medium risk -> inline advisory comment' },
        { type: 'Action', title: 'Inline PR Review', desc: 'Submits suggested diff patch and updates Linear issue.', meta: 'github + linear', ms: '38ms', log: 'Workflow completed — 2 inline patch suggestions posted' },
      ],
    },
  };

  let activeTemplateKey = 'sales';
  let simRunning = false;
  let simTimers = [];

  const simFilename = document.getElementById('sim-filename');
  const simRunBtn = document.getElementById('sim-run-btn');
  const simLog = document.getElementById('sim-log');
  const simLatency = document.getElementById('sim-latency');
  const simTokens = document.getElementById('sim-tokens');
  const simCost = document.getElementById('sim-cost');
  const simStatusDot = document.getElementById('sim-status-dot');
  const simTabs = document.querySelectorAll('.sim-tab');
  const simNodeEls = document.querySelectorAll('#sim-nodes .workflow-node');

  function clearSimTimers() {
    simTimers.forEach((id) => window.clearTimeout(id));
    simTimers = [];
    simRunning = false;
  }

  function resetNodeStates() {
    simNodeEls.forEach((node) => {
      node.classList.remove('is-running', 'is-complete');
      const dot = node.querySelector('.node-indicator');
      const time = node.querySelector('.node-time');
      if (dot) dot.className = 'node-indicator h-2 w-2 rounded-full bg-surface-300 dark:bg-surface-600';
      if (time) {
        time.textContent = '--';
        time.className = 'node-time font-semibold text-surface-400';
      }
    });
  }

  function renderWorkflowTemplate(key) {
    const tpl = WORKFLOW_TEMPLATES[key];
    if (!tpl) return;
    clearSimTimers();
    activeTemplateKey = key;

    if (simFilename) simFilename.textContent = tpl.filename;
    if (simLatency) simLatency.textContent = tpl.latency;
    if (simTokens) simTokens.textContent = tpl.tokens;
    if (simCost) simCost.textContent = tpl.cost;
    if (simLog) simLog.textContent = `Loaded ${tpl.filename} — click "Run Simulation" to trace execution.`;
    if (simStatusDot) simStatusDot.className = 'h-2 w-2 shrink-0 rounded-full bg-emerald-400';

    simTabs.forEach((tab) => {
      const isActive = tab.dataset.simTemplate === key;
      tab.setAttribute('aria-selected', String(isActive));
      tab.className = isActive
        ? 'sim-tab rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-surface-900 shadow-sm transition-all dark:bg-brand-500 dark:text-white'
        : 'sim-tab rounded-md px-2.5 py-1 text-xs font-medium text-surface-600 transition-all hover:text-surface-900 dark:text-surface-400 dark:hover:text-white';
    });

    simNodeEls.forEach((nodeEl, idx) => {
      const data = tpl.nodes[idx];
      if (!data) return;
      const typeEl = nodeEl.querySelector('[data-node-type]');
      const titleEl = nodeEl.querySelector('[data-node-title]');
      const descEl = nodeEl.querySelector('[data-node-desc]');
      const metaEl = nodeEl.querySelector('[data-node-meta]');
      if (typeEl) typeEl.textContent = data.type;
      if (titleEl) titleEl.textContent = data.title;
      if (descEl) descEl.textContent = data.desc;
      if (metaEl) metaEl.textContent = data.meta;
    });

    resetNodeStates();
  }

  function runWorkflowSimulation() {
    if (simRunning) return;
    const tpl = WORKFLOW_TEMPLATES[activeTemplateKey];
    if (!tpl) return;

    simRunning = true;
    resetNodeStates();

    if (simRunBtn) {
      simRunBtn.disabled = true;
      simRunBtn.classList.add('opacity-70', 'cursor-wait');
    }
    if (simStatusDot) simStatusDot.className = 'h-2 w-2 shrink-0 rounded-full bg-amber-400 animate-pulse';

    tpl.nodes.forEach((step, idx) => {
      const startTimer = window.setTimeout(() => {
        const node = simNodeEls[idx];
        if (!node) return;
        node.classList.add('is-running');
        const dot = node.querySelector('.node-indicator');
        if (dot) dot.className = 'node-indicator h-2 w-2 rounded-full bg-brand-500 animate-ping';
        if (simLog) simLog.textContent = `[Step ${idx + 1}/4] Running ${step.title}...`;
      }, idx * 620);

      const finishTimer = window.setTimeout(() => {
        const node = simNodeEls[idx];
        if (!node) return;
        node.classList.remove('is-running');
        node.classList.add('is-complete');
        const dot = node.querySelector('.node-indicator');
        const time = node.querySelector('.node-time');
        if (dot) dot.className = 'node-indicator h-2 w-2 rounded-full bg-emerald-500';
        if (time) {
          time.textContent = step.ms;
          time.className = 'node-time font-semibold text-emerald-500';
        }
        if (simLog) simLog.textContent = step.log;

        if (idx === tpl.nodes.length - 1) {
          simRunning = false;
          if (simRunBtn) {
            simRunBtn.disabled = false;
            simRunBtn.classList.remove('opacity-70', 'cursor-wait');
          }
          if (simStatusDot) simStatusDot.className = 'h-2 w-2 shrink-0 rounded-full bg-emerald-400';
          showToast(`Simulated ${tpl.filename} in ${tpl.latency}`);
        }
      }, idx * 620 + 480);

      simTimers.push(startTimer, finishTimer);
    });
  }

  simTabs.forEach((tab) => {
    tab.addEventListener('click', () => renderWorkflowTemplate(tab.dataset.simTemplate));
  });

  if (simRunBtn) {
    simRunBtn.addEventListener('click', runWorkflowSimulation);
  }

  /* --------------------------------------------------------------------------
   * 5. BENTO HUMAN-IN-THE-LOOP INTERACTIVE DEMO BUTTONS
   * ------------------------------------------------------------------------ */
  const hitlApproveBtn = document.getElementById('hitl-approve-btn');
  const hitlResetBtn = document.getElementById('hitl-reset-btn');
  const hitlBadge = document.getElementById('hitl-badge');

  if (hitlApproveBtn && hitlBadge) {
    hitlApproveBtn.addEventListener('click', () => {
      hitlBadge.textContent = 'Approved & Executed';
      hitlBadge.className = 'rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400';
      hitlApproveBtn.textContent = 'Credit Issued ✓';
      showToast('Approval recorded — Stripe credit workflow resumed.');
    });
  }

  if (hitlResetBtn && hitlBadge && hitlApproveBtn) {
    hitlResetBtn.addEventListener('click', () => {
      hitlBadge.textContent = 'Awaiting review';
      hitlBadge.className = 'rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-600 dark:text-amber-300';
      hitlApproveBtn.textContent = 'Approve Action';
      showToast('Approval payload reopened for editing.');
    });
  }

  /* --------------------------------------------------------------------------
   * 6. SCROLL REVEAL & ANIMATED COUNTERS
   * ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Animated Metric Counters
  const counterEls = document.querySelectorAll('[data-counter]');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function animateCounter(el) {
    const target = parseFloat(el.dataset.counter || '0');
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';

    if (prefersReducedMotion) {
      el.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
      return;
    }

    const duration = 1200;
    const startTime = performance.now();

    function frame(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      el.textContent = `${prefix}${current.toFixed(decimals)}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(frame);
      }
    }
    requestAnimationFrame(frame);
  }

  if ('IntersectionObserver' in window && counterEls.length) {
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

  /* --------------------------------------------------------------------------
   * 7. DEPARTMENT PLAYBOOK TABS & COPY CODE
   * ------------------------------------------------------------------------ */
  const PLAYBOOKS = {
    engineering: {
      metric: 'Avg. 14 hrs/week reclaimed per squad',
      title: 'Autonomous PR Security & Architecture Review',
      desc: 'Trigger an agent on every GitHub pull request to audit breaking API changes, check migration safety, and post inline code fixes automatically.',
      bullets: [
        'Diff-aware RAG over your internal RFCs & style guides',
        'Blocks merge automatically on high-severity CVE detections',
        'Syncs release notes directly to Linear & Slack #releases',
      ],
      filename: 'pr-guardian.ts',
      code: `import { workflow, agent, connectors } from '@synthflow/sdk';

export const prGuardian = workflow('pr-security-review', {
  trigger: connectors.github.onPullRequest({ branches: ['main'] }),
  guardrails: { piiRedaction: true, maxCostUsd: 0.15 },
})
  .step('analyzeDiff', agent({
    model: 'claude-3.7-sonnet',
    fallback: 'gpt-4o',
    knowledgeBase: ['engineering-rfcs', 'security-checklist'],
  }))
  .branch(
    (ctx) => ctx.analyzeDiff.riskScore >= 8,
    connectors.slack.requestApproval({ channel: '#sec-ops' })
  )
  .step('postReview', connectors.github.createReviewComments());`,
    },
    revops: {
      metric: '3.4x faster speed-to-lead conversion',
      title: 'Real-Time Lead Enrichment & Account Briefs',
      desc: 'Research every inbound signup across public filings, hiring signals, and CRM history — then route qualified accounts with personalized outreach drafts.',
      bullets: [
        'Instant firmographic enrichment with zero manual SDR research',
        'Automatic HubSpot & Salesforce bi-directional field hydration',
        'Routes enterprise intent scores directly to Slack deal rooms',
      ],
      filename: 'revops-enricher.ts',
      code: `import { workflow, agent, connectors } from '@synthflow/sdk';

export const leadEnricher = workflow('inbound-icp-router', {
  trigger: connectors.hubspot.onContactCreated(),
  guardrails: { schema: 'LeadScoreV2', piiRedaction: true },
})
  .step('research', agent({
    model: 'gemini-2.5-pro',
    tools: ['web-search', 'clearbit-lookup', 'crm-history'],
  }))
  .branch(
    (ctx) => ctx.research.icpScore >= 85,
    connectors.slack.postDealBrief({ channel: '#enterprise-vip' })
  )
  .step('updateCrm', connectors.hubspot.upsertLeadScore());`,
    },
    support: {
      metric: '74% Tier-1 tickets resolved autonomously',
      title: 'Grounded Support Triage & Instant Resolution',
      desc: 'Classify tickets, inspect live tenant telemetry, and draft citation-backed responses — escalating edge cases with complete diagnostic summaries.',
      bullets: [
        'Strict citation checks prevent off-policy promises',
        'Human-in-the-loop Slack approval for billing refunds over $100',
        'Multilingual support across 42 languages out of the box',
      ],
      filename: 'support-resolver.ts',
      code: `import { workflow, agent, connectors } from '@synthflow/sdk';

export const supportResolver = workflow('zendesk-tier1-agent', {
  trigger: connectors.zendesk.onTicketCreated(),
  guardrails: { requireCitations: true, minConfidence: 0.92 },
})
  .step('diagnose', agent({
    model: 'gpt-4o',
    knowledgeBase: ['help-center-docs', 'status-incidents'],
  }))
  .branch(
    (ctx) => ctx.diagnose.requiresRefund,
    connectors.slack.requestApproval({ channel: '#billing-ops' })
  )
  .step('respond', connectors.zendesk.postDraftReply());`,
    },
    finance: {
      metric: '99.8% invoice & contract extraction accuracy',
      title: 'Automated Invoice Reconciliation & Contract Redlines',
      desc: 'Extract line items from PDFs, verify vendor POs against ERP records, and flag non-standard legal clauses before approval.',
      bullets: [
        'Deterministic schema extraction with side-by-side audit trail',
        'Zero-data-retention processing for sensitive financial PDFs',
        'Direct sync with Stripe, NetSuite, and Notion legal trackers',
      ],
      filename: 'finance-reconcile.ts',
      code: `import { workflow, agent, connectors } from '@synthflow/sdk';

export const invoiceAudit = workflow('ap-invoice-reconcile', {
  trigger: connectors.webhooks.onDocumentUpload({ mime: 'application/pdf' }),
  guardrails: { zeroRetention: true, schema: 'InvoiceLineItems' },
})
  .step('extract', agent({
    model: 'claude-3.7-sonnet',
    knowledgeBase: ['approved-vendors', 'procurement-policy'],
  }))
  .branch(
    (ctx) => ctx.extract.varianceUsd > 250,
    connectors.slack.requestApproval({ channel: '#finance-review' })
  )
  .step('sync', connectors.stripe.schedulePayout());`,
    },
  };

  const playbookTabs = document.querySelectorAll('[data-playbook]');
  const playbookMetric = document.getElementById('playbook-metric');
  const playbookTitle = document.getElementById('playbook-title');
  const playbookDesc = document.getElementById('playbook-desc');
  const playbookBullets = document.getElementById('playbook-bullets');
  const playbookFilename = document.getElementById('playbook-filename');
  const playbookCode = document.getElementById('playbook-code');
  const copyCodeBtn = document.getElementById('copy-code-btn');

  playbookTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.playbook;
      const data = PLAYBOOKS[key];
      if (!data) return;

      playbookTabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      if (playbookMetric) playbookMetric.textContent = data.metric;
      if (playbookTitle) playbookTitle.textContent = data.title;
      if (playbookDesc) playbookDesc.textContent = data.desc;
      if (playbookFilename) playbookFilename.textContent = data.filename;
      if (playbookCode) playbookCode.textContent = data.code;

      if (playbookBullets) {
        playbookBullets.innerHTML = data.bullets
          .map(
            (item) => `
            <li class="flex items-start gap-2.5">
              <svg class="mt-0.5 h-5 w-5 shrink-0 text-brand-500" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clip-rule="evenodd" />
              </svg>
              <span>${item}</span>
            </li>`
          )
          .join('');
      }
    });
  });

  if (copyCodeBtn && playbookCode) {
    copyCodeBtn.addEventListener('click', async () => {
      const text = playbookCode.textContent || '';
      try {
        await navigator.clipboard.writeText(text);
        showToast('Workflow snippet copied to clipboard.');
      } catch (_) {
        showToast('Select the snippet to copy manually.', 'error');
      }
    });
  }

  /* --------------------------------------------------------------------------
   * 8. FILTERABLE & SEARCHABLE INTEGRATIONS
   * ------------------------------------------------------------------------ */
  const intFilterBtns = document.querySelectorAll('[data-int-filter]');
  const intSearchInput = document.getElementById('integration-search');
  const intCards = document.querySelectorAll('.integration-card');
  const intEmpty = document.getElementById('integrations-empty');

  let activeCategory = 'all';

  function filterIntegrations() {
    const query = (intSearchInput ? intSearchInput.value : '').trim().toLowerCase();
    let visibleCount = 0;

    intCards.forEach((card) => {
      const matchesCat = activeCategory === 'all' || card.dataset.category === activeCategory;
      const matchesQuery = !query || (card.dataset.name || '').includes(query) || card.textContent.toLowerCase().includes(query);
      const show = matchesCat && matchesQuery;
      card.classList.toggle('hidden', !show);
      if (show) visibleCount += 1;
    });

    if (intEmpty) {
      intEmpty.classList.toggle('hidden', visibleCount > 0);
    }
  }

  intFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.intFilter || 'all';
      intFilterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      filterIntegrations();
    });
  });

  if (intSearchInput) {
    intSearchInput.addEventListener('input', filterIntegrations);
  }

  /* --------------------------------------------------------------------------
   * 9. PRICING TOGGLE (MONTHLY / ANNUAL) & ROI CALCULATOR
   * ------------------------------------------------------------------------ */
  const billingToggle = document.getElementById('billing-toggle');
  const billingKnob = document.getElementById('billing-knob');
  const labelMonthly = document.getElementById('label-monthly');
  const labelAnnual = document.getElementById('label-annual');
  const priceEls = document.querySelectorAll('[data-price-monthly]');
  const proNote = document.querySelector('[data-billing-note-dynamic="pro"]');
  const entNote = document.querySelector('[data-billing-note-dynamic="enterprise"]');

  let isAnnual = true;

  function updateBillingUI() {
    if (billingToggle) billingToggle.setAttribute('aria-checked', String(isAnnual));
    if (billingKnob) {
      billingKnob.classList.toggle('translate-x-6', isAnnual);
      billingKnob.classList.toggle('translate-x-0', !isAnnual);
    }
    if (labelMonthly && labelAnnual) {
      labelAnnual.classList.toggle('font-semibold', isAnnual);
      labelAnnual.classList.toggle('text-surface-950', isAnnual);
      labelAnnual.classList.toggle('dark:text-white', isAnnual);
      labelAnnual.classList.toggle('text-surface-500', !isAnnual);

      labelMonthly.classList.toggle('font-semibold', !isAnnual);
      labelMonthly.classList.toggle('text-surface-950', !isAnnual);
      labelMonthly.classList.toggle('dark:text-white', !isAnnual);
      labelMonthly.classList.toggle('text-surface-500', isAnnual);
    }

    priceEls.forEach((el) => {
      el.textContent = isAnnual ? el.dataset.priceAnnual : el.dataset.priceMonthly;
    });

    if (proNote) {
      proNote.textContent = isAnnual
        ? 'Billed annually ($468/yr) — save $120'
        : 'Billed monthly — switch to annual to save 20%';
    }
    if (entNote) {
      entNote.textContent = isAnnual
        ? 'Billed annually — custom volume SLA available'
        : 'Billed monthly — custom volume SLA available';
    }
  }

  if (billingToggle) {
    billingToggle.addEventListener('click', () => {
      isAnnual = !isAnnual;
      updateBillingUI();
    });
  }

  // Interactive ROI Calculator
  const roiTeam = document.getElementById('roi-team');
  const roiHours = document.getElementById('roi-hours');
  const roiTeamVal = document.getElementById('roi-team-val');
  const roiHoursVal = document.getElementById('roi-hours-val');
  const roiHoursSaved = document.getElementById('roi-hours-saved');
  const roiMoneySaved = document.getElementById('roi-money-saved');

  function updateROI() {
    if (!roiTeam || !roiHours) return;
    const team = parseInt(roiTeam.value, 10);
    const weeklyHours = parseInt(roiHours.value, 10);

    const monthlyReclaimed = Math.round(team * weeklyHours * 4.33 * 0.82);
    const annualSavings = monthlyReclaimed * 12 * 65;

    if (roiTeamVal) roiTeamVal.textContent = `${team} ${team === 1 ? 'person' : 'people'}`;
    if (roiHoursVal) roiHoursVal.textContent = `${weeklyHours} ${weeklyHours === 1 ? 'hr' : 'hrs'}`;
    if (roiHoursSaved) roiHoursSaved.textContent = `${monthlyReclaimed.toLocaleString()} hrs`;
    if (roiMoneySaved) roiMoneySaved.textContent = `$${annualSavings.toLocaleString()}`;
  }

  if (roiTeam && roiHours) {
    roiTeam.addEventListener('input', updateROI);
    roiHours.addEventListener('input', updateROI);
    updateROI();
  }

  /* --------------------------------------------------------------------------
   * 10. ACCESSIBLE FAQ ACCORDION
   * ------------------------------------------------------------------------ */
  document.querySelectorAll('.faq-item').forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    const chevron = item.querySelector('.faq-chevron');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.getAttribute('data-open') === 'true';
      const nextState = !isOpen;
      item.setAttribute('data-open', String(nextState));
      trigger.setAttribute('aria-expanded', String(nextState));
      if (chevron) chevron.classList.toggle('rotate-180', nextState);
    });
  });

  /* --------------------------------------------------------------------------
   * 11. MODALS, DEMO CHAPTERS, FORMS & FOOTER YEAR
   * ------------------------------------------------------------------------ */
  const authModal = document.getElementById('auth-modal');
  const demoModal = document.getElementById('demo-modal');
  const authModalTitle = document.getElementById('auth-modal-title');
  const authPlanBadge = document.getElementById('auth-plan-badge');
  const authNameWrap = document.getElementById('auth-name-wrap');
  const authSubmitBtn = document.getElementById('auth-submit-btn');
  const authTabs = document.querySelectorAll('.auth-tab');
  const authForm = document.getElementById('auth-form');

  function setAuthMode(mode) {
    const isSignup = mode !== 'signin';
    authTabs.forEach((tab) => {
      const active = (tab.dataset.authSwitch === 'signup') === isSignup;
      tab.className = active
        ? 'auth-tab flex-1 rounded-lg bg-white py-2 text-xs font-bold text-surface-900 shadow-sm dark:bg-brand-600 dark:text-white'
        : 'auth-tab flex-1 rounded-lg py-2 text-xs font-semibold text-surface-500 dark:text-surface-400';
    });
    if (authModalTitle) {
      authModalTitle.textContent = isSignup ? 'Start building with SynthFlow AI' : 'Welcome back to SynthFlow AI';
    }
    if (authNameWrap) authNameWrap.classList.toggle('hidden', !isSignup);
    if (authPlanBadge) authPlanBadge.classList.toggle('hidden', !isSignup);
    if (authSubmitBtn) authSubmitBtn.textContent = isSignup ? 'Create Free Workspace' : 'Sign In to Workspace';
  }

  function openModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.remove('hidden');
    modalEl.classList.add('flex');
    document.body.classList.add('overflow-hidden');
  }

  function closeAllModals() {
    [authModal, demoModal].forEach((m) => {
      if (!m) return;
      m.classList.add('hidden');
      m.classList.remove('flex');
    });
    document.body.classList.remove('overflow-hidden');
  }

  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setMobileMenuOpen(false);
      const target = btn.dataset.openModal;
      if (target === 'auth') {
        setAuthMode(btn.dataset.authTab || 'signup');
        if (authPlanBadge && btn.dataset.plan) {
          authPlanBadge.textContent = `Selected: ${btn.dataset.plan}`;
        }
        openModal(authModal);
      } else if (target === 'demo') {
        openModal(demoModal);
      }
    });
  });

  authTabs.forEach((tab) => {
    tab.addEventListener('click', () => setAuthMode(tab.dataset.authSwitch));
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  [authModal, demoModal].forEach((modal) => {
    if (!modal) return;
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeAllModals();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
      setMobileMenuOpen(false);
    }
  });

  if (authForm) {
    authForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('auth-email')?.value?.trim();
      if (!email) return;
      closeAllModals();
      authForm.reset();
      showToast(`Workspace confirmation sent to ${email}`);
    });
  }

  // Interactive Demo Modal Chapters
  const DEMO_CHAPTERS = [
    {
      pill: 'Chapter 01 / 03',
      title: '1. Connect triggers & knowledge bases',
      desc: 'Bind webhooks from HubSpot, GitHub, or Zendesk and attach live vector collections with automatic incremental syncing.',
    },
    {
      pill: 'Chapter 02 / 03',
      title: '2. Enforce guardrails & Slack approvals',
      desc: 'Validate structured JSON outputs, redact PII automatically, and route high-impact actions to teammates for one-click approval.',
    },
    {
      pill: 'Chapter 03 / 03',
      title: '3. Ship to production with trace replay',
      desc: 'Monitor p95 latency, token spend, and eval scores in real time — and replay any historical run with a single click.',
    },
  ];

  const demoChapterBtns = document.querySelectorAll('.demo-chapter-btn');
  const demoStepPill = document.getElementById('demo-step-pill');
  const demoStepTitle = document.getElementById('demo-step-title');
  const demoStepDesc = document.getElementById('demo-step-desc');

  demoChapterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.demoChapter || '0', 10);
      const chapter = DEMO_CHAPTERS[idx];
      if (!chapter) return;

      if (demoStepPill) demoStepPill.textContent = chapter.pill;
      if (demoStepTitle) demoStepTitle.textContent = chapter.title;
      if (demoStepDesc) demoStepDesc.textContent = chapter.desc;

      demoChapterBtns.forEach((b) => {
        const active = b === btn;
        b.className = active
          ? 'demo-chapter-btn rounded-xl border border-brand-500 bg-brand-500/15 px-3 py-2.5 text-left text-xs font-semibold text-white'
          : 'demo-chapter-btn rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-left text-xs font-medium text-surface-300 hover:bg-white/10';
      });
    });
  });

  // Final CTA Inline Email Form
  const ctaForm = document.getElementById('cta-form');
  const ctaEmail = document.getElementById('cta-email');
  const ctaFeedback = document.getElementById('cta-feedback');

  if (ctaForm && ctaEmail && ctaFeedback) {
    ctaForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = ctaEmail.value.trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

      if (!valid) {
        ctaFeedback.textContent = 'Please enter a valid work email address.';
        ctaFeedback.className = 'mt-3 min-h-[1.25rem] text-xs font-medium text-rose-400';
        ctaEmail.focus();
        return;
      }

      ctaFeedback.textContent = `Welcome aboard! Check ${val} for your instant workspace invite.`;
      ctaFeedback.className = 'mt-3 min-h-[1.25rem] text-xs font-medium text-emerald-400';
      ctaForm.reset();
      showToast('Magic workspace link dispatched!');
    });
  }

  // Dynamic Footer Year
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
