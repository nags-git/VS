/* =========================================================================
   Profile verification flow — controls the 3-tab tile rail and the
   expandable panel beneath it (Account Verification → Military ID
   Validation → Meet your Concierge).
   ========================================================================= */

(() => {
  const wrap = document.querySelector('[data-verify-wrap]');
  if (!wrap) return;

  const tabs = wrap.querySelectorAll('[data-verify-tab]');
  const panel = wrap.querySelector('[data-verify-panel]');
  const steps = wrap.querySelectorAll('[data-verify-step]');

  // Map each tab to the step shown when the tab is selected and the
  // sequence of steps that completes the tab. The last step in each
  // sequence marks the tab "done".
  const TABS = {
    account:   { entry: 'review',          done: ['account-success'] },
    military:  { entry: 'military-upload', done: ['military-success'] },
    concierge: { entry: 'concierge',       done: ['concierge-done'] },
  };

  const completed = { account: false, military: false, concierge: false };
  let activeTab = null;

  function showStep(stepKey) {
    steps.forEach((el) => {
      el.hidden = el.dataset.verifyStep !== stepKey;
    });
    panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function setActiveTab(tabKey) {
    activeTab = tabKey;
    tabs.forEach((t) => {
      const isActive = t.dataset.verifyTab === tabKey;
      t.setAttribute('aria-selected', String(isActive));
      t.classList.toggle('portal-tile--active', isActive);
    });
    panel.hidden = false;
    panel.dataset.activeTab = tabKey;
    showStep(TABS[tabKey].entry);
  }

  function markCompleted(tabKey) {
    completed[tabKey] = true;
    const tab = wrap.querySelector(`[data-verify-tab="${tabKey}"]`);
    if (tab) tab.classList.add('portal-tile--done');
  }

  function close() {
    activeTab = null;
    panel.hidden = true;
    delete panel.dataset.activeTab;
    tabs.forEach((t) => {
      t.setAttribute('aria-selected', 'false');
      t.classList.remove('portal-tile--active');
    });
  }

  // Tab clicks open / switch the panel
  tabs.forEach((t) => {
    t.addEventListener('click', () => {
      const tabKey = t.dataset.verifyTab;
      if (activeTab === tabKey) {
        close();
      } else {
        setActiveTab(tabKey);
      }
    });
  });

  // Close button
  wrap.querySelectorAll('[data-verify-close]').forEach((btn) => {
    btn.addEventListener('click', close);
  });

  // Per-step navigation buttons
  wrap.addEventListener('click', (e) => {
    const goStep = e.target.closest('[data-go-step]');
    if (goStep) {
      const next = goStep.dataset.goStep;

      // Mark tab as done if the destination is a completion step
      Object.entries(TABS).forEach(([tabKey, def]) => {
        if (def.done.includes(next)) markCompleted(tabKey);
      });

      // The "verifying" loader auto-advances to "sms" after a short delay
      if (next === 'verifying') {
        showStep('verifying');
        setTimeout(() => {
          if (panel.hidden) return;
          const current = wrap.querySelector('[data-verify-step]:not([hidden])');
          if (current && current.dataset.verifyStep === 'verifying') {
            showStep('sms');
          }
        }, 1800);
        return;
      }

      // After all 3 stages are complete, navigate to the scheduled-meeting state
      if (next === 'concierge-done') {
        showStep('concierge-done');
        setTimeout(() => {
          window.location.href = 'portal-scheduled.html';
        }, 1500);
        return;
      }

      showStep(next);
      return;
    }

    const goTab = e.target.closest('[data-go-tab]');
    if (goTab) {
      setActiveTab(goTab.dataset.goTab);
    }
  });

  // Keyboard: Escape closes the panel
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panel.hidden) close();
  });

  // Show selected file name in the dropzone (visual only)
  const fileInput = wrap.querySelector('#va-file');
  const dropzone = wrap.querySelector('.portal-verify__dropzone');
  if (fileInput && dropzone) {
    fileInput.addEventListener('change', () => {
      const f = fileInput.files && fileInput.files[0];
      if (!f) return;
      const text = dropzone.querySelector('.portal-verify__dropzone-text');
      if (text) text.textContent = f.name;
      dropzone.classList.add('portal-verify__dropzone--filled');
    });
  }
})();
