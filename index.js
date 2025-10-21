// Toggle menu for mobile
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});






// Work card plus button navigation
document.querySelectorAll('.work-more').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const link = btn.getAttribute('data-link') || '#';
    // If you want to open in same tab:
    if (link && link !== '#') {
      window.location.href = link;
    } else {
      // placeholder behavior: smooth scroll to top of page or show toast
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
});







/* WHAT WE DO - dynamic build + interactions
   Insert into script.js and ensure it runs after DOMContentLoaded.
*/

document.addEventListener('DOMContentLoaded', () => {
  const services = [
    {
      id: 'brand-identity',
      title: 'Brand Identity Design',
      short: 'Codifying who and what your brand can be across every interaction to drive growth, and designing for delivery at scale.',
      subcats: [
        { title: 'Naming & Tone', desc: 'Crafting names, voice and messaging frameworks.' },
        { title: 'Visual Systems', desc: 'Logos, palettes, typography & iconography.' },
        { title: 'Design Systems', desc: 'Reusable UI patterns for scale & speed.' },
        { title: 'Brand Guidelines', desc: 'Clear playbooks for consistent execution.' },
        { title: 'Packaging & Collateral', desc: 'Physical & digital touchpoint design.' },
        { title: 'Employer Brand', desc: 'Expressing culture to attract talent.' }
      ],
      samples: [
        'https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1493244040629-496f6d136cc3?auto=format&fit=crop&w=800&q=60'
      ]
    },

    {
      id: 'website-design',
      title: 'Website Design',
      short: 'Designing purposeful web experiences that convert and scale, balancing aesthetics with performance.',
      subcats: [
        { title: 'UX Research', desc: 'User testing, flows & conversion heuristics.' },
        { title: 'Information Architecture', desc: 'Content structure for clarity & findability.' },
        { title: 'Visual Design', desc: 'Layouts, interactions and microcopy.' },
        { title: 'Accessibility Audit', desc: 'Inclusive design for wider reach.' },
        { title: 'Prototyping', desc: 'Clickable prototypes for fast validation.' },
        { title: 'Performance Tuning', desc: 'Optimized assets and fast load times.' }
      ],
      samples: [
        'https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1482192505345-5655af888cc4?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1470770903676-69b98201ea1c?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=800&q=60'
      ]
    },

    {
      id: 'social-management',
      title: 'Social Media Management',
      short: 'End-to-end social presence — content planning, community, and identity execution that builds real relationships.',
      subcats: [
        { title: 'Content Calendars', desc: 'Planned campaigns & daily posts.' },
        { title: 'Community Management', desc: 'Moderation, engagement & growth.' },
        { title: 'Creative Production', desc: 'Short-form video & motion assets.' },
        { title: 'Channel Strategy', desc: 'Which platforms and why.' },
        { title: 'Influencer Partnerships', desc: 'Curated collaborations.' },
        { title: 'Performance Reporting', desc: 'Monthly insights and next steps.' }
      ],
      samples: [
        'https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=60'
      ]
    },

    {
      id: 'social-ads',
      title: 'Social Media Advertising',
      short: 'Targeted, measurable ad campaigns that bring attention, trial and sustained ROI across paid channels.',
      subcats: [
        { title: 'Audience Strategy', desc: 'Segmenting for relevance & scale.' },
        { title: 'Creative Testing', desc: 'Variants to learn what converts.' },
        { title: 'Bid & Budgeting', desc: 'Optimized spend for outcomes.' },
        { title: 'Landing Page Design', desc: 'Conversion-first pages.' },
        { title: 'Measurement', desc: 'Attribution & ROAS reporting.' },
        { title: 'Programmatic', desc: 'Broader reach with audience targeting.' }
      ],
      samples: [
        'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1493244040629-496f6d136cc3?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=60'
      ]
    },

    {
      id: 'email',
      title: 'Email Marketing',
      short: 'Thoughtful lifecycle email programs that increase retention, LTV and meaningful customer relationships.',
      subcats: [
        { title: 'Lifecycle Flows', desc: 'Onboarding, retention & win-back flows.' },
        { title: 'Segmentation', desc: 'Data-driven personalization.' },
        { title: 'Creative Templates', desc: 'Responsive, brand-safe emails.' },
        { title: 'Deliverability', desc: 'Inbox placement & domain health.' },
        { title: 'A/B Testing', desc: 'Subject lines, content & timing.' },
        { title: 'Reporting', desc: 'Open, CTR & revenue attribution.' }
      ],
      samples: [
        'https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1470770903676-69b98201ea1c?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=60'
      ]
    },

    {
      id: 'content-strategy',
      title: 'Content Strategy',
      short: 'Planning and producing content that creates meaningful brand narratives and sustained discovery.',
      subcats: [
        { title: 'Editorial Strategy', desc: 'Content pillars and cadence.' },
        { title: 'Content Ops', desc: 'Systems for repeatable production.' },
        { title: 'Long-form & Short', desc: 'Articles, video and short-form snippets.' },
        { title: 'Repurposing', desc: 'Maximizing value across channels.' },
        { title: 'SEO Alignment', desc: 'Organic discoverability & intent focus.' },
        { title: 'Content Governance', desc: 'Workflows & approvals.' }
      ],
      samples: [
        'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=800&q=60'
      ]
    },

    {
      id: 'product-launch',
      title: 'Product Launch & Go-to-Market',
      short: 'Launching products with strategy, comms and channels aligned to create momentum and measurable demand.',
      subcats: [
        { title: 'Launch Strategy', desc: 'Timing, positioning & KPIs.' },
        { title: 'Channel Plan', desc: 'Paid, owned & earned mix.' },
        { title: 'Sales Enablement', desc: 'Collateral & training for teams.' },
        { title: 'Beta Programs', desc: 'Testing with early adopters.' },
        { title: 'PR & Outreach', desc: 'Earned stories and coverage.' },
        { title: 'Post-launch Ops', desc: 'Iterate with early metrics.' }
      ],
      samples: [
        'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1493244040629-496f6d136cc3?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?auto=format&fit=crop&w=800&q=60'
      ]
    },

    {
      id: 'analytics-growth',
      title: 'Performance Analytics & Growth',
      short: 'Data-informed experimentation and optimization that drives growth across marketing and product touchpoints.',
      subcats: [
        { title: 'Experiment Design', desc: 'Test hypotheses to find real levers.' },
        { title: 'Dashboards', desc: 'Live metrics for decision makers.' },
        { title: 'Attribution', desc: 'Understand what actually drives value.' },
        { title: 'Funnel Optimization', desc: 'Reduce drop-off and increase conversion.' },
        { title: 'Cohort Analysis', desc: 'Retention and LTV insights.' },
        { title: 'Growth Ops', desc: 'Process & automation for experiments.' }
      ],
      samples: [
        'https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=60',
        'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=60'
      ]
    }
  ];

  const servicesList = document.getElementById('servicesList');

  // Build DOM
  services.forEach((svc, idx) => {
    const card = document.createElement('div');
    card.className = 'service-card';
    card.id = svc.id;
    card.setAttribute('tabindex', 0);

    // Row (title + toggle)
    const row = document.createElement('div');
    row.className = 'service-row';
    row.innerHTML = `
      <div class="service-title">${svc.title}</div>
      <button class="service-toggle" aria-expanded="false" aria-controls="${svc.id}-dropdown" aria-label="Open ${svc.title} details">⌄</button>
    `;

    // Dropdown skeleton
    const dropdown = document.createElement('div');
    dropdown.className = 'service-dropdown';
    dropdown.id = `${svc.id}-dropdown`;

    // section 1 - description
    const desc = document.createElement('div');
    desc.className = 'dropdown-section';
    desc.innerHTML = `<div class="service-desc">${svc.short}</div>`;

    // section 2 - subcategories in two columns (each 3)
    const subcatsWrap = document.createElement('div');
    subcatsWrap.className = 'dropdown-section';
    const subcatsHtml = document.createElement('div');
    subcatsHtml.className = 'subcats';

    // split into two columns (first 3 and last 3)
    const left = document.createElement('div');
    const right = document.createElement('div');

    left.innerHTML = svc.subcats.slice(0,3).map(sc => `
      <div class="subcat">
        <div class="subcat-title">${sc.title}</div>
        <div class="subcat-desc">${sc.desc}</div>
      </div>
    `).join('');

    right.innerHTML = svc.subcats.slice(3,6).map(sc => `
      <div class="subcat">
        <div class="subcat-title">${sc.title}</div>
        <div class="subcat-desc">${sc.desc}</div>
      </div>
    `).join('');

    subcatsHtml.appendChild(left);
    subcatsHtml.appendChild(right);
    subcatsWrap.appendChild(subcatsHtml);

    // section 3 - work samples grid
    const samplesWrap = document.createElement('div');
    samplesWrap.className = 'dropdown-section work-samples';
    const sampleGrid = document.createElement('div');
    sampleGrid.className = 'sample-grid';

    svc.samples.forEach(src => {
      const s = document.createElement('div');
      s.className = 'sample';
      s.innerHTML = `<img src="${src}" loading="lazy" alt="${svc.title} sample">`;
      sampleGrid.appendChild(s);
    });

    samplesWrap.appendChild(sampleGrid);

    // Append sections to dropdown
    dropdown.appendChild(desc);
    dropdown.appendChild(subcatsWrap);
    dropdown.appendChild(samplesWrap);

    // assemble card
    card.appendChild(row);
    card.appendChild(dropdown);

    servicesList.appendChild(card);
  });

  // Interaction: accordion behavior
  function closeAllExcept(exceptId) {
    document.querySelectorAll('.service-card.open').forEach(el => {
      if (el.id !== exceptId) {
        el.classList.remove('open');
        const btn = el.querySelector('.service-toggle');
        if (btn) btn.setAttribute('aria-expanded', 'false');
        // set max-height zero
        const dd = el.querySelector('.service-dropdown');
        if (dd) dd.style.maxHeight = null;
      }
    });
  }

  servicesList.addEventListener('click', (e) => {
    const card = e.target.closest('.service-card');
    if (!card) return;

    // toggle target only when clicking the row or button (not inside dropdown)
    const toggleBtn = card.querySelector('.service-toggle');
    const dropdown = card.querySelector('.service-dropdown');
    const isOpen = card.classList.contains('open');

    if (!isOpen) {
      closeAllExcept(card.id);
      card.classList.add('open');
      if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');

      // compute height to allow transition
      dropdown.style.maxHeight = dropdown.scrollHeight + 'px';
    } else {
      card.classList.remove('open');
      if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
      dropdown.style.maxHeight = null;
    }
  });

  // keyboard support: Enter/Space to toggle when focused on card
  servicesList.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const card = e.target.closest('.service-card');
      if (!card) return;
      e.preventDefault();
      card.click();
    }
    if (e.key === 'Escape') {
      closeAllExcept(null);
    }
  });

  // close all on click outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.service-card')) {
      closeAllExcept(null);
    }
  });
});







// Footer JS: dynamic year and basic subscribe handler
document.addEventListener('DOMContentLoaded', () => {
  // dynamic year
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Subscribe form handling
  const form = document.getElementById('footer-subscribe');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('footer-email');
      const email = (emailInput && emailInput.value || '').trim();

      const valid = /\S+@\S+\.\S+/.test(email);
      if (!valid) {
        // Lightweight inline feedback
        emailInput.focus();
        emailInput.setAttribute('aria-invalid', 'true');
        alert('Please enter a valid email address.');
        return;
      }

      // Clear invalid state
      emailInput.removeAttribute('aria-invalid');

      // TODO: Replace with real submission (fetch to your endpoint / mailing provider)
      // temporary UX:
      alert('Thanks — we received your email. We will be in touch.');
      form.reset();
    });
  }
});


