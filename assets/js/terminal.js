/**
 * Live Interactive QA Automation Test Runner Console
 * Simulates real Playwright, Selenium, and REST API test execution
 */

(function () {
  'use strict';

  const testSuites = {
    playwright: {
      name: 'Care Impact RPM Suite (Playwright + TypeScript)',
      command: 'npx playwright test tests/e2e/care-impact-rbac.spec.ts --project=chromium',
      logs: [
        { type: 'exec', tag: 'EXEC', msg: 'npx playwright test tests/e2e/care-impact-rbac.spec.ts' },
        { type: 'info', tag: 'INFO', msg: 'Running 6 tests across Chromium & WebKit workers...' },
        { type: 'info', tag: 'INFO', msg: 'Navigating to Care Impact Portal -> Auth Gateway' },
        { type: 'pass', tag: 'PASS', msg: '✓ [Auth] Authenticate role [Practice Admin] & verify JWT claims (142ms)' },
        { type: 'pass', tag: 'PASS', msg: '✓ [RBAC] Verify 5 distinct user roles (Admin, Provider, Practice Admin, HCP, Patient) (380ms)' },
        { type: 'pass', tag: 'PASS', msg: '✓ [RPM] Ingest patient blood pressure telemetry & trigger critical alert (215ms)' },
        { type: 'pass', tag: 'PASS', msg: '✓ [Tasks] Clinician notification dispatched & task escalation verified (190ms)' },
        { type: 'pass', tag: 'PASS', msg: '✓ [Reports] Chronic care monthly patient summary export verified (310ms)' },
        { type: 'pass', tag: 'PASS', msg: '✓ [POM] Teardown browser context clean | Zero leakage detected (45ms)' },
        { type: 'pass', tag: 'SUCCESS', msg: '✨ 6 passed (1.28s) | 0 failures | 100% test coverage achieved' }
      ]
    },
    api: {
      name: 'REST API & SQL CPT Billing (Postman + SQL)',
      command: 'newman run collections/CPT-Billing-Validation.json -e env/Production-Like.json',
      logs: [
        { type: 'exec', tag: 'EXEC', msg: 'newman run collections/CPT-Billing-Validation.json' },
        { type: 'info', tag: 'INFO', msg: 'Loaded 12 test assertions for healthcare billing integrity...' },
        { type: 'pass', tag: 'PASS', msg: '✓ POST /api/v2/cpt-billing/submit - HTTP 201 Created (85ms)' },
        { type: 'pass', tag: 'PASS', msg: '✓ Header verification: Content-Type === application/json (12ms)' },
        { type: 'pass', tag: 'PASS', msg: '✓ Schema check: CPT codes [99453, 99454, 99457] validated (35ms)' },
        { type: 'info', tag: 'INFO', msg: 'Connecting to MS SQL Server for database reconciliation...' },
        { type: 'pass', tag: 'PASS', msg: '✓ SQL Query: SELECT record_status FROM patient_cpt_logs WHERE patient_id = 10892 (42ms)' },
        { type: 'pass', tag: 'PASS', msg: '✓ Data reconciliation: DB records match API payload without discrepancy (28ms)' },
        { type: 'pass', tag: 'SUCCESS', msg: '✨ 12 API & SQL assertions PASSED | Zero billing discrepancy detected' }
      ]
    },
    selenium: {
      name: 'CatalyzeSphere CRM (Selenium + Java + TestNG)',
      command: 'mvn test -DsuiteXmlFile=testng-regression.xml',
      logs: [
        { type: 'exec', tag: 'EXEC', msg: 'mvn clean test -DsuiteXmlFile=testng-regression.xml' },
        { type: 'info', tag: 'INFO', msg: 'Initializing WebDriver Grid: Chrome Headless (POM Framework)...' },
        { type: 'pass', tag: 'PASS', msg: '✓ [LeadMgmt] Create new enterprise sales lead via Data-Driven Excel (410ms)' },
        { type: 'pass', tag: 'PASS', msg: '✓ [Pipeline] Transition stage: Qualified -> Opportunity -> Closed Won (520ms)' },
        { type: 'pass', tag: 'PASS', msg: '✓ [Comms] Validate customer communication webhook dispatch (190ms)' },
        { type: 'pass', tag: 'PASS', msg: '✓ [ExtentReports] HTML execution report generated at /target/reports/ (80ms)' },
        { type: 'pass', tag: 'SUCCESS', msg: '✨ Regression cycle finished: 30% time reduction verified | 0 regression defects' }
      ]
    }
  };

  let currentSuiteKey = 'playwright';
  let isRunning = false;
  let runTimeoutId = null;

  function initTerminal() {
    const terminalBody = document.getElementById('terminalBody');
    const runBtn = document.getElementById('terminalRunBtn');
    const progressFill = document.getElementById('testProgressFill');
    const suiteTabs = document.querySelectorAll('.suite-tab');

    if (!terminalBody || !runBtn) return;

    // Set up tabs
    suiteTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        if (isRunning) return;
        suiteTabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        currentSuiteKey = tab.dataset.suite;
        renderInitialSuiteState();
      });
    });

    runBtn.addEventListener('click', () => {
      if (isRunning) return;
      executeSuite();
    });

    renderInitialSuiteState();
  }

  function renderInitialSuiteState() {
    const terminalBody = document.getElementById('terminalBody');
    const progressFill = document.getElementById('testProgressFill');
    const suite = testSuites[currentSuiteKey];

    if (!terminalBody) return;

    terminalBody.innerHTML = `
      <div class="log-line">
        <span class="log-time">[READY]</span>
        <span class="log-tag log-tag-info">SUITE</span>
        <span class="log-msg">Ready to execute: <strong>${suite.name}</strong></span>
      </div>
      <div class="log-line">
        <span class="log-time">[CMD]</span>
        <span class="log-tag log-tag-exec">SHELL</span>
        <span class="log-msg">$ ${suite.command}</span>
      </div>
      <div class="log-line">
        <span class="log-time">[HINT]</span>
        <span class="log-tag log-tag-warn">IDLE</span>
        <span class="log-msg">Click "Run Test Suite" below to simulate live test execution.</span>
      </div>
    `;

    if (progressFill) progressFill.style.width = '0%';
  }

  function executeSuite() {
    const terminalBody = document.getElementById('terminalBody');
    const runBtn = document.getElementById('terminalRunBtn');
    const progressFill = document.getElementById('testProgressFill');
    const suite = testSuites[currentSuiteKey];

    if (!terminalBody || !runBtn) return;

    isRunning = true;
    runBtn.disabled = true;
    runBtn.innerHTML = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="spin-icon">
        <circle cx="12" cy="12" r="10" stroke-opacity="0.3"></circle>
        <path d="M12 2a10 10 0 0 1 10 10"></path>
      </svg>
      Executing...
    `;

    terminalBody.innerHTML = '';
    const logs = suite.logs;
    let index = 0;

    function step() {
      if (index >= logs.length) {
        isRunning = false;
        runBtn.disabled = false;
        runBtn.innerHTML = `
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="5 3 19 12 5 21 5 3"></polygon>
          </svg>
          Re-run Suite
        `;
        if (progressFill) progressFill.style.width = '100%';
        return;
      }

      const log = logs[index];
      const now = new Date();
      const timeStr = now.toTimeString().split(' ')[0] + '.' + String(now.getMilliseconds()).padStart(3, '0').slice(0, 2);

      const logLine = document.createElement('div');
      logLine.className = 'log-line';

      let tagClass = 'log-tag-info';
      if (log.type === 'pass') tagClass = 'log-tag-pass';
      if (log.type === 'warn') tagClass = 'log-tag-warn';
      if (log.type === 'exec') tagClass = 'log-tag-exec';

      const isSuccess = log.type === 'pass' && log.tag === 'SUCCESS';

      logLine.innerHTML = `
        <span class="log-time">[${timeStr}]</span>
        <span class="log-tag ${tagClass}">${log.tag}</span>
        <span class="log-msg ${isSuccess ? 'log-msg-success' : ''}">${log.msg}</span>
      `;

      terminalBody.appendChild(logLine);
      terminalBody.scrollTop = terminalBody.scrollHeight;

      index++;
      const progressPercent = Math.round((index / logs.length) * 100);
      if (progressFill) progressFill.style.width = `${progressPercent}%`;

      const delay = log.type === 'exec' ? 400 : log.type === 'info' ? 350 : 280;
      runTimeoutId = setTimeout(step, delay);
    }

    step();
  }

  // Initialize once DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTerminal);
  } else {
    initTerminal();
  }
})();
