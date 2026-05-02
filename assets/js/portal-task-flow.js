/* =========================================================================
   Get-to-know-you-better task flow — controls the 3-tab tile rail
   (Service / Financial / Household) with a 3-question wizard per tab.
   ========================================================================= */

(() => {
  const wrap = document.querySelector('[data-task-wrap]');
  if (!wrap) return;

  const tabs = wrap.querySelectorAll('[data-task-tab]');
  const panel = wrap.querySelector('[data-task-panel]');
  const steps = wrap.querySelectorAll('[data-task-step]');

  const TABS = {
    service:   { entry: 'service-q1' },
    financial: { entry: 'financial-q1' },
    household: { entry: 'household-q1' },
  };

  function showStep(stepKey) {
    steps.forEach((el) => {
      el.hidden = el.dataset.taskStep !== stepKey;
    });
  }

  function setActiveTab(tabKey, options = {}) {
    tabs.forEach((t) => {
      const isActive = t.dataset.taskTab === tabKey;
      t.setAttribute('aria-selected', String(isActive));
      t.classList.toggle('portal-tile--active', isActive);
    });
    panel.hidden = false;
    showStep(TABS[tabKey].entry);
    if (options.scroll !== false) {
      panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  function markCompleted(tabKey) {
    const tab = wrap.querySelector(`[data-task-tab="${tabKey}"]`);
    if (tab) {
      tab.classList.add('portal-tile--done');
      tab.classList.remove('portal-tile--active');
    }
  }

  function close() {
    panel.hidden = true;
    tabs.forEach((t) => {
      t.setAttribute('aria-selected', 'false');
      t.classList.remove('portal-tile--active');
    });
  }

  // Initialize: financial is the active tab on page load (per Figma)
  panel.hidden = false;
  showStep('financial-q1');

  tabs.forEach((t) => {
    t.addEventListener('click', () => {
      const tabKey = t.dataset.taskTab;
      const isActive = t.classList.contains('portal-tile--active');
      if (isActive) {
        close();
      } else {
        setActiveTab(tabKey);
      }
    });
  });

  wrap.querySelectorAll('[data-task-close]').forEach((btn) => {
    btn.addEventListener('click', close);
  });

  wrap.addEventListener('click', (e) => {
    const goStep = e.target.closest('[data-go-task-step]');
    if (goStep) {
      showStep(goStep.dataset.goTaskStep);
      return;
    }

    const completeBtn = e.target.closest('[data-task-complete]');
    if (completeBtn) {
      markCompleted(completeBtn.dataset.taskComplete);
      const nextTab = completeBtn.dataset.goTaskTab;
      if (nextTab) {
        setActiveTab(nextTab, { scroll: false });
      } else {
        close();
      }
      return;
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panel.hidden) close();
  });
})();
