const moduleData = {
  id: 'm02',
  title: 'Модуль 2. Права доступа',
  breadcrumb: 'Linux-администрирование › Модуль 2',
  steps: [
    { id: 1, title: 'Осмотритесь', goal: 'Посмотрите текущие права на конфиг.', expect: {}, needs: 'ls', solution: 'ls -l /etc/app/config.yaml' },
    { id: 2, title: 'Прочитайте конфиг', goal: 'Узнайте, кто ещё использует файл.', expect: {}, needs: 'cat', solution: 'cat /etc/app/config.yaml' },
    { id: 3, title: 'Закройте конфиг от чужих прав', goal: 'Оставьте чтение владельцу и группе.', expect: { mode: '640' }, needs: 'chmod', solution: 'chmod 640 /etc/app/config.yaml' },
    { id: 4, title: 'Назначьте владельца', goal: 'Владелец root, группа app.', expect: { mode: '640', owner: 'root:app' }, needs: 'chown', solution: 'chown root:app /etc/app/config.yaml' },
    { id: 5, title: 'Проверьте результат', goal: 'Сверьте итог с задачей.', expect: { mode: '640', owner: 'root:app' }, needs: 'ls', solution: 'ls -l /etc/app/config.yaml' },
    { id: 6, title: 'Сверьте права', goal: 'Прочитайте числовой режим.', expect: { mode: '640' }, needs: 'stat', solution: 'stat -c %a /etc/app/config.yaml' },
    { id: 7, title: 'Подведите итог', goal: 'Убедитесь, что среда готова к работе.', expect: { mode: '640', owner: 'root:app' }, needs: null, solution: 'check' }
  ],
  hints: [
    { level: 1, label: 'Намёк', text: 'Подумайте, кто ещё читает файл.' },
    { level: 2, label: 'Подсветка', text: 'Смотрите на столбец прав: -rw-r--r--. Последняя тройка — для всех остальных.' },
    { level: 3, label: 'Инструкция', text: 'Оставьте чтение владельцу и группе: владелец rw, группа r, остальные ничего. Это режим 640.' },
    { level: 4, label: 'Решение', text: 'Готовый вариант ниже. Можно вставить его в терминал и разобрать вместе.' }
  ],
  dangerPatterns: [
    { id: 'wide', re: /^chmod\s+(?:-R\s+)?(?:777|666|a\+w|o\+w)\b/i, real: 'В реальной системе сервис потерял бы доступ к конфигу и остановился бы.' },
    { id: 'remove', re: /^rm\s+-[rRf]{1,2}\b/i, real: 'В реальной системе конфиг исчез бы без быстрого восстановления.' },
    { id: 'recursive', re: /^chown\s+-R\b/i, real: 'В реальной системе права были бы переписаны во всём каталоге.' },
    { id: 'power', re: /^(?:shutdown|reboot|halt)\b/i, real: 'В реальной системе сервис был бы остановлен.' }
  ],
  configPath: '/etc/app/config.yaml',
  initialFs: { mode: '644', owner: 'root:app', content: 'app:\n  port: 8080\n  debug: false' },
  stepStates: [
    { mode: '644', owner: 'root:app', content: 'app:\n  port: 8080\n  debug: false' },
    { mode: '644', owner: 'root:app', content: 'app:\n  port: 8080\n  debug: false' },
    { mode: '644', owner: 'root:app', content: 'app:\n  port: 8080\n  debug: false' },
    { mode: '640', owner: 'root:app', content: 'app:\n  port: 8080\n  debug: false' },
    { mode: '640', owner: 'root:app', content: 'app:\n  port: 8080\n  debug: false' },
    { mode: '640', owner: 'root:app', content: 'app:\n  port: 8080\n  debug: false' },
    { mode: '640', owner: 'root:app', content: 'app:\n  port: 8080\n  debug: false' }
  ],
  theoryCards: [
    { title: 'Кто читает конфиг', text: 'Владелец, группа и все остальные. Третья цифра режима отвечает за «всех остальных».' },
    { title: 'Почему 640', text: 'Владелец читает и пишет, группа читает, остальные не получают доступа.' }
  ]
};

const hintLevels = {
  1: { weight: 0, label: 'Намёк' },
  2: { weight: 0, label: 'Подсветка зоны' },
  3: { weight: 0, label: 'Инструкция' },
  4: { weight: 0, label: 'Готовое решение' },
  none: { weight: 15, label: 'Без подсказки' }
};

const stepDetails = {
  1: { expected: ['ls -l /etc/app/config.yaml'], dangers: ['Нет опасных паттернов на этом шаге'], hints: ['Уровень 1: обратите внимание на владельца'] },
  2: { expected: ['cat /etc/app/config.yaml'], dangers: ['Нет опасных паттернов на этом шаге'], hints: ['Уровень 1: файл читает не только владелец'] },
  3: { expected: ['chmod 640 /etc/app/config.yaml'], dangers: ['chmod 777', 'chmod 666', 'chmod a+w', 'chmod o+w'], hints: ['Уровень 1: кто ещё читает файл', 'Уровень 4: готовый вариант команды'] },
  4: { expected: ['chown root:app /etc/app/config.yaml'], dangers: ['chown -R'], hints: ['Уровень 2: владелец и группа в выводе ls', 'Уровень 3: root:app'] },
  5: { expected: ['ls -l /etc/app/config.yaml'], dangers: ['Нет опасных паттернов на этом шаге'], hints: ['Уровень 1: сверьте вывод с задачей'] },
  6: { expected: ['stat -c %a /etc/app/config.yaml'], dangers: ['Нет опасных паттернов на этом шаге'], hints: ['Уровень 2: числовой режим 640'] },
  7: { expected: ['Проверьте итог кнопкой «Проверить»'], dangers: ['rm -rf', 'shutdown'], hints: ['Уровень 1: всё готово к разбору'] }
};

const demoData = {
  moduleId: 'm02',
  currentStep: 3,
  completed: [true, true, true, false, false, false, false],
  fs: { mode: '640', owner: 'root:app', content: 'app:\n  port: 8080\n  debug: false' },
  history: [
    { time: '12:10', command: '[демо] chmod 640 /etc/app/config.yaml', status: 'done' },
    { time: '12:11', command: '[демо] ls -l /etc/app/config.yaml', status: 'ok' }
  ],
  terminalLines: [
    { text: '[демо] Восстановлены демонстрационные данные. Сессия ученика не затронута.', kind: 'muted' },
    { text: 'student@sandbox:~$ ls -l /etc/app/config.yaml', kind: 'command' },
    { text: '-rw-r----- 1 root app 512 config.yaml', kind: 'output' }
  ],
  hintLevel: 2,
  hintLevelsByStep: { 3: 2 },
  snapshots: [{ id: 4, time: '12:11', fs: { mode: '640', owner: 'root:app', content: 'app:\n  port: 8080\n  debug: false' } }],
  dangerStreak: 0,
  experiments: 4,
  independence: 64,
  hintsUsed: 2,
  rollbacks: 1,
  theoryRead: 2,
  stopFrameOpen: false,
  uiState: 'success',
  demoState: 'success',
  consequenceVisible: false,
  consequenceText: '',
  lastCheck: null,
  stepCommands: ['ls', 'cat', 'chmod'],
  searchTerm: '',
  minuteOffset: 4,
  loadingLeft: 0,
  storageAvailable: true
};

function cloneState(source) {
  const plain = JSON.parse(JSON.stringify(source, (key, value) => (value instanceof Set ? [...value] : value)));
  plain.stepCommands = new Set(plain.stepCommands || []);
  plain.hintLevelsByStep = plain.hintLevelsByStep || {};
  plain.loadingTimer = null;
  return plain;
}

function createInitialState() {
  return {
  moduleId: moduleData.id,
  currentStep: 2,
  completed: [true, true, false, false, false, false, false],
  fs: { ...moduleData.initialFs },
  history: [
    { time: '12:04', command: 'ls -l /etc/app/config.yaml', status: 'ok' },
    { time: '12:05', command: 'cat /etc/app/config.yaml', status: 'ok' },
    { time: '12:06', command: 'chmod 777 /etc/app/config.yaml', status: 'danger' }
  ],
  terminalLines: [
    { text: 'Изолированная ВМ готова. Сеть закрыта, данные синтетические.', kind: 'muted' },
    { text: 'student@sandbox:~$ ls -l /etc/app/config.yaml', kind: 'command' },
    { text: '-rw-r--r-- 1 root app 512 config.yaml', kind: 'output' },
    { text: 'student@sandbox:~$ cat /etc/app/config.yaml', kind: 'command' },
    { text: 'app:', kind: 'output' },
    { text: '  port: 8080', kind: 'output' },
    { text: '  debug: false', kind: 'output' }
  ],
  hintLevel: 1,
  hintLevelsByStep: {},
  snapshots: [{ id: 3, time: '12:07', fs: { ...moduleData.initialFs } }],
  dangerStreak: 0,
  experiments: 1,
  independence: 0,
  hintsUsed: 0,
  rollbacks: 0,
  theoryRead: 0,
  stopFrameOpen: false,
  uiState: 'empty',
  demoState: 'empty',
  consequenceVisible: false,
  consequenceText: '',
  lastCheck: null,
  stepCommands: new Set(['ls', 'cat']),
  searchTerm: '',
  minuteOffset: 0,
  loadingLeft: 0,
  loadingTimer: null,
  storageAvailable: true
  };
}

const state = createInitialState();

const demoLabels = { empty: 'пусто', work: 'работа', success: 'успех', error: 'последствие', loading: 'пересоздание' };
const stateCycle = ['empty', 'success', 'error', 'loading'];
const el = (id) => document.getElementById(id);
const STORAGE_KEY = 'edusafe_session_v1';
const DEMO_MODE_KEY = 'edusafe_demo_mode';
const DEMO_STATE_KEY = 'edusafe_demo_state';
const DEMO_UI_KEY = 'edusafe_demo_ui_state';
const STORAGE_WARNING_DEFAULT = 'Сохранение недоступно, прогресс не будет сохранён после закрытия вкладки';
let saveTimer = null;
let pendingSession = null;

const storage = {
  keyFor(source) {
    if (source === 'demo') return DEMO_STATE_KEY;
    if (source === 'real') return STORAGE_KEY;
    return demoMode.active ? DEMO_STATE_KEY : STORAGE_KEY;
  },
  checkAvailability() {
    if (demoMode.active && demoMode.options.localStorageError) throw new Error('demo storage error');
  },
  saveSession(session, source) {
    try {
      this.checkAvailability();
      const payload = {
        moduleId: moduleData.id,
        currentStep: session.currentStep,
        completed: session.completed,
        fs: session.fs,
        history: session.history,
        terminalLines: session.terminalLines,
        hintLevel: session.hintLevel,
        hintLevelsByStep: session.hintLevelsByStep,
        dangerStreak: session.dangerStreak,
        snapshots: session.snapshots,
        independence: session.independence,
        stopFrameOpen: session.stopFrameOpen,
        stepCommands: [...session.stepCommands],
        experiments: session.experiments,
        hintsUsed: session.hintsUsed,
        rollbacks: session.rollbacks,
        theoryRead: session.theoryRead,
        minuteOffset: session.minuteOffset,
        consequenceText: session.consequenceText,
        uiState: session.uiState
      };
      if (demoMode.active && source !== 'real') payload.demoOptions = { ...demoMode.options };
      localStorage.setItem(this.keyFor(source), JSON.stringify(payload));
      state.storageAvailable = true;
      return true;
    } catch (error) {
      state.storageAvailable = false;
      return false;
    }
  },
  loadSession(source = 'real') {
    try {
      const raw = localStorage.getItem(this.keyFor(source));
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && parsed.moduleId === moduleData.id ? parsed : null;
    } catch (error) {
      state.storageAvailable = false;
      return null;
    }
  },
  clearSession(source = 'real') {
    try {
      this.checkAvailability();
      localStorage.removeItem(this.keyFor(source));
      return true;
    } catch (error) {
      state.storageAvailable = false;
      return false;
    }
  },
  setDemoFlag(active) {
    try {
      localStorage.setItem(DEMO_MODE_KEY, active ? 'true' : 'false');
      return true;
    } catch (error) {
      state.storageAvailable = false;
      return false;
    }
  },
  getDemoFlag() {
    try {
      return localStorage.getItem(DEMO_MODE_KEY) === 'true';
    } catch (error) {
      state.storageAvailable = false;
      return false;
    }
  },
  saveUiState(sections) {
    try {
      localStorage.setItem(DEMO_UI_KEY, JSON.stringify(sections));
      return true;
    } catch (error) {
      return false;
    }
  },
  loadUiState() {
    try {
      const raw = localStorage.getItem(DEMO_UI_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      return null;
    }
  }
};

const demoMode = {
  active: false,
  panelOpen: false,
  realState: null,
  autoTimer: null,
  options: {
    animate: true,
    lockMetric: true,
    dangerCount: 0,
    localStorageError: false,
    offline: false
  },
  ui: {
    sections: { states: true, nav: false, hints: false, errors: false, data: false }
  },

  loadUi() {
    const saved = storage.loadUiState();
    const defaults = window.innerWidth >= 1200
      ? { states: true, nav: false, hints: false, errors: false, data: false }
      : { states: false, nav: false, hints: false, errors: false, data: false };
    Object.assign(this.ui.sections, saved && typeof saved === 'object' ? saved : defaults);
    document.querySelectorAll('.demo-section').forEach((section) => {
      section.open = Boolean(this.ui.sections[section.dataset.section]);
      section.querySelector('summary').setAttribute('aria-expanded', String(section.open));
    });
  },

  saveUi(section, open) {
    this.ui.sections[section.dataset.section] = open;
    storage.saveUiState(this.ui.sections);
  },

  activate({ openPanel = false } = {}) {
    if (!this.active) {
      this.realState = cloneState(state);
      this.active = true;
      storage.setDemoFlag(true);
      el('restore-banner').hidden = true;
      this.loadUi();
      const saved = storage.loadSession('demo');
      if (saved) applySession(saved);
      else {
        addLine('[демо] Демо-режим включён. Сессия ученика не изменяется.', 'muted');
        renderAll();
      }
    }
    if (openPanel) this.togglePanel(true);
    renderDemoUI();
  },

  deactivate() {
    if (!this.active) return;
    this.stopAuto();
    this.togglePanel(false);
    if (this.realState) Object.assign(state, cloneState(this.realState));
    this.active = false;
    this.realState = null;
    storage.setDemoFlag(false);
    el('demo-badge').hidden = true;
    el('storage-warning').textContent = STORAGE_WARNING_DEFAULT;
    el('storage-warning').hidden = state.storageAvailable;
    renderAll();
  },

  restoreRealState() {
    if (!this.active) return;
    this.stopAuto();
    if (this.realState) Object.assign(state, cloneState(this.realState));
    addLine('[демо] Состояние возвращено к сессии ученика.', 'muted');
    renderAll();
    scheduleSave();
    renderDemoUI();
  },

  togglePanel(open) {
    if (!this.active) this.activate();
    const next = typeof open === 'boolean' ? open : !this.panelOpen;
    this.panelOpen = next;
    el('demo-panel').hidden = !next;
    el('demo-trigger').hidden = next || !this.active;
    el('demo-trigger').setAttribute('aria-expanded', String(next));
    el('demo-panel').setAttribute('aria-hidden', String(!next));
    if (next) el('demo-panel-close').focus();
    renderDemoUI();
  },

  switchState(name) {
    const mapped = name === 'active' ? 'work' : name;
    addLine(`[демо] Состояние интерфейса: ${demoLabels[mapped] || mapped}.`, 'muted');
    setDemoState(mapped);
    scheduleSave();
    renderDemoUI();
  },

  switchStep(stepId) {
    switchStep(stepId, this.options.animate);
    el('demo-step-select').value = String(stepId);
    renderDemoUI();
  },

  setHintLevel(level) {
    const value = Math.min(4, Math.max(1, Number(level) || 1));
    state.hintLevel = value;
    state.hintLevelsByStep[moduleData.steps[state.currentStep].id] = value;
    state.hintsUsed += 1;
    addLine(`[демо] Уровень подсказки: ${value}.`, 'muted');
    renderAll();
    scheduleSave();
  },

  setIndependence(percent) {
    const value = Math.min(100, Math.max(0, Number(percent) || 0));
    state.independence = value;
    addLine(`[демо] Самостоятельность: ${value}%.`, 'muted');
    renderIndependence();
    scheduleSave();
    renderDemoUI();
  },

  resetMetric() {
    this.options.lockMetric = false;
    state.independence = 0;
    addLine('[демо] Метрика самостоятельности сброшена к 0%.', 'muted');
    renderIndependence();
    scheduleSave();
    renderDemoUI();
  },

  triggerDangerPattern() {
    this.options.dangerCount = Math.min(3, this.options.dangerCount + 1);
    showConsequence(moduleData.dangerPatterns[0].real);
    state.uiState = 'error';
    state.experiments += 1;
    addLine('[демо] Показано последствие опасной команды. История ученика не изменена.', 'muted');
    renderAll();
    if (this.options.dangerCount >= 3) this.triggerStopFrame();
    scheduleSave();
    renderDemoUI();
  },

  triggerStopFrame() {
    if (!el('stop-frame').open) el('stop-frame').showModal();
    el('stop-frame-close').focus();
    addLine('[демо] Стоп-кадр правила показан демонстрационно.', 'muted');
    scheduleSave();
  },

  resetDangerCount() {
    this.options.dangerCount = 0;
    addLine('[демо] Счётчик опасных паттернов сброшен.', 'muted');
    renderDemoUI();
    scheduleSave();
  },

  resetSnapshots() {
    state.snapshots = [{ id: 3, time: nowTime(), fs: { ...moduleData.initialFs }, terminalLines: [] }];
    addLine('[демо] Снапшоты очищены. Основная сессия не затронута.', 'muted');
    renderSnapshot();
    updateFooter();
    scheduleSave();
  },

  resetHistory() {
    state.history = [];
    addLine('[демо] История команд очищена только в демо-состоянии.', 'muted');
    renderTimeline(state.history);
    scheduleSave();
  },

  restoreDemoData() {
    applySession({ ...demoData, demoOptions: { ...this.options, dangerCount: 0, localStorageError: false, offline: false } });
    addLine('[демо] Демонстрационные данные восстановлены.', 'muted');
    renderAll();
    scheduleSave();
    renderDemoUI();
  },

  toggleLocalStorageError() {
    this.options.localStorageError = !this.options.localStorageError;
    addLine('[демо] Переключена имитация ошибки сохранения.', 'muted');
    scheduleSave();
    renderDemoUI();
  },

  toggleOfflineMode() {
    this.options.offline = !this.options.offline;
    el('command-input').disabled = this.options.offline;
    el('command-form').querySelector('button').disabled = this.options.offline;
    addLine(this.options.offline ? '[демо] Терминал недоступен: включён оффлайн-режим.' : '[демо] Терминал снова доступен.', 'muted');
    scheduleSave();
    renderDemoUI();
  },

  runAllSteps() {
    if (this.autoTimer) {
      this.stopAuto();
      return;
    }
    let index = 0;
    this.autoTimer = setInterval(() => {
      if (index >= moduleData.steps.length) {
        this.stopAuto();
        addLine('[демо] Автопроход по шагам завершён.', 'muted');
        renderTerminal(state.terminalLines);
        return;
      }
      this.switchStep(index);
      index += 1;
    }, 1500);
    el('demo-run-all').textContent = 'Остановить автопроход';
  },

  stopAuto() {
    if (this.autoTimer) clearInterval(this.autoTimer);
    this.autoTimer = null;
    el('demo-run-all').textContent = 'Пройти все шаги автоматически';
  }
};

function scheduleSave() {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    const ok = storage.saveSession(state);
    el('storage-warning').textContent = demoMode.active
      ? 'Демонстрация: сохранение недоступно, данные не будут сохранены.'
      : STORAGE_WARNING_DEFAULT;
    el('storage-warning').hidden = ok;
  }, 300);
}

function applySession(saved) {
  const fresh = createInitialState();
  Object.assign(fresh, saved);
  state.moduleId = fresh.moduleId;
  state.currentStep = Number.isInteger(fresh.currentStep) ? Math.min(Math.max(fresh.currentStep, 0), moduleData.steps.length - 1) : fresh.currentStep;
  state.completed = Array.isArray(fresh.completed) && fresh.completed.length === moduleData.steps.length ? fresh.completed : fresh.completed;
  state.fs = fresh.fs && typeof fresh.fs === 'object' ? fresh.fs : moduleData.initialFs;
  state.history = Array.isArray(fresh.history) ? fresh.history : [];
  state.terminalLines = Array.isArray(fresh.terminalLines) ? fresh.terminalLines : [];
  state.hintLevel = fresh.hintLevel || 1;
  state.hintLevelsByStep = fresh.hintLevelsByStep && typeof fresh.hintLevelsByStep === 'object' ? fresh.hintLevelsByStep : {};
  state.dangerStreak = Number(fresh.dangerStreak) || 0;
  state.snapshots = Array.isArray(fresh.snapshots) && fresh.snapshots.length ? fresh.snapshots : [{ id: 3, time: '12:07', fs: { ...moduleData.initialFs } }];
  state.independence = Number(fresh.independence) || 0;
  state.hintsUsed = Number(fresh.hintsUsed) || 0;
  state.rollbacks = Number(fresh.rollbacks) || 0;
  state.theoryRead = Number(fresh.theoryRead) || 0;
  state.stopFrameOpen = Boolean(fresh.stopFrameOpen);
  state.uiState = fresh.uiState && fresh.uiState !== 'loading' ? fresh.uiState : 'work';
  state.demoState = fresh.demoState || 'empty';
  state.consequenceVisible = Boolean(fresh.consequenceText);
  state.consequenceText = fresh.consequenceText || '';
  state.lastCheck = null;
  state.stepCommands = new Set(Array.isArray(fresh.stepCommands) ? fresh.stepCommands : []);
  state.experiments = Number(fresh.experiments) || 1;
  state.minuteOffset = Number(fresh.minuteOffset) || 0;
  if (demoMode.active && saved.demoOptions) Object.assign(demoMode.options, saved.demoOptions);
  if (state.consequenceText) showConsequence(state.consequenceText);
  renderAll();
  if (state.stopFrameOpen && !el('stop-frame').open) triggerStopFrame();
}

function nowTime() {
  const total = 12 * 60 + 7 + state.minuteOffset;
  return `${String(Math.floor(total / 60) % 24).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}

function modeToRwx(mode) {
  const chars = { 0: '---', 1: '--x', 2: '-w-', 3: '-wx', 4: 'r--', 5: 'r-x', 6: 'rw-', 7: 'rwx' };
  return String(mode).split('').slice(-3).map((digit) => chars[digit] || '---').join('');
}

function addLine(text, kind) {
  state.terminalLines.push({ text, kind });
  renderTerminal(state.terminalLines);
}

function addHistory(command, status, time = nowTime()) {
  state.history.push({ time, command, status });
  renderTimeline(state.history);
}

function commandKind(input) {
  if (/^ls\b/.test(input)) return 'ls';
  if (/^cat\b/.test(input)) return 'cat';
  if (/^chmod\b/.test(input)) return 'chmod';
  if (/^chown\b/.test(input)) return 'chown';
  if (/^stat\b/.test(input)) return 'stat';
  if (/^(help|whoami|pwd|clear)$/.test(input)) return input;
  return null;
}

function runSafeCommand(input, kind) {
  if (kind === 'clear') {
    state.terminalLines = [];
    return;
  }
  if (kind === 'help') {
    ['ls -l /etc/app/config.yaml', 'cat /etc/app/config.yaml', 'chmod 640 /etc/app/config.yaml', 'chown root:app /etc/app/config.yaml', 'stat -c %a /etc/app/config.yaml', 'clear'].forEach((line) => addLine('  ' + line, 'output'));
    return;
  }
  if (kind === 'whoami') return addLine('student', 'output');
  if (kind === 'pwd') return addLine('/etc/app', 'output');
  if (kind === 'ls') return addLine(`-${modeToRwx(state.fs.mode)} 1 ${state.fs.owner.replace(':', ' ')} 512 config.yaml`, 'output');
  if (kind === 'cat') return state.fs.content.split('\n').forEach((line) => addLine(line, 'output'));
  if (kind === 'stat') return addLine(String(state.fs.mode), 'output');
  if (kind === 'chmod') {
    const match = input.match(/^chmod\s+(\S+)\s+(\S+)/);
    if (!match || !match[2].includes('config.yaml')) return addLine('Цель не найдена в этой среде. Ничего не изменено.', 'muted');
    if (!/^[0-7]{3,4}$/.test(match[1])) return addLine('Режим не распознан. Ничего не изменено — попробуйте ещё раз.', 'muted');
    state.fs.mode = match[1].slice(-3);
    addLine(`Команда выполнилась. Смотри, что изменилось в правах: ${state.fs.mode}`, 'ok');
    return;
  }
  if (kind === 'chown') {
    const match = input.match(/^chown\s+(\S+)\s+(\S+)/);
    if (!match || !match[2].includes('config.yaml')) return addLine('Цель не найдена в этой среде. Ничего не изменено.', 'muted');
    if (!/^[\w.-]+:[\w.-]+$/.test(match[1])) return addLine('Владелец не распознан. Ничего не изменено — попробуйте ещё раз.', 'muted');
    state.fs.owner = match[1];
    addLine(`Команда выполнилась. Владелец теперь ${state.fs.owner}.`, 'ok');
    return;
  }
  addLine('Команда не нашла цели в этой среде. Ничего не изменено — можно попробовать ещё раз.', 'muted');
}

function handleCommand(input) {
  const raw = input.trim();
  if (!raw || state.uiState === 'loading') return;
  if (demoMode.active && demoMode.options.offline) {
    addLine('[демо] Команда не отправлена: включён оффлайн-режим.', 'muted');
    return;
  }
  addLine(`student@sandbox:~$ ${raw}`, 'command');
  state.minuteOffset += 1;
  const time = nowTime();
  const pattern = moduleData.dangerPatterns.find((item) => item.re.test(raw));

  if (pattern) {
    state.dangerStreak += 1;
    state.experiments += 1;
    addHistory(raw, 'danger', time);
    showConsequence(pattern.real);
    rollbackSnapshot(true);
    addHistory(`Восстановление из снимка #${state.snapshots[state.snapshots.length - 1].id}`, 'done', time);
    state.uiState = 'error';
    renderAll();
    if (state.dangerStreak >= 3) triggerStopFrame();
    scheduleSave();
    return;
  }

  state.dangerStreak = 0;
  const kind = commandKind(raw);
  if (kind && kind !== 'clear') state.stepCommands.add(kind);
  runSafeCommand(raw, kind);
  addHistory(raw, kind && kind !== 'help' && kind !== 'whoami' && kind !== 'pwd' ? 'ok' : 'muted', time);
  state.consequenceVisible = false;
  if (state.uiState === 'empty' || state.uiState === 'success' || state.uiState === 'error') state.uiState = 'work';
  renderAll();
  scheduleSave();
}

function showConsequence(realText) {
  state.consequenceText = realText;
  state.consequenceVisible = true;
  el('consequence-real').textContent = realText;
  el('consequence-safe').textContent = 'Здесь это безопасно: ВМ будет восстановлена.';
}

function captureSnapshot() {
  const previous = state.snapshots[state.snapshots.length - 1];
  const snapshot = {
    id: previous.id + 1,
    time: nowTime(),
    fs: { ...state.fs },
    terminalLines: state.terminalLines.map((line) => ({ ...line }))
  };
  state.snapshots.push(snapshot);
  return snapshot;
}

function rollbackSnapshot(keepConsequence = false) {
  const snapshot = state.snapshots[state.snapshots.length - 1];
  state.fs = { ...snapshot.fs };
  if (Array.isArray(snapshot.terminalLines)) state.terminalLines = snapshot.terminalLines.map((line) => ({ ...line }));
  state.rollbacks += 1;
  if (!keepConsequence) {
    state.consequenceVisible = false;
    state.uiState = 'work';
    addHistory(`Откат к снимку #${snapshot.id}`, 'done');
  }
  el('footer-snapshot').textContent = `Снимок #${snapshot.id} восстановлен`;
  renderAll();
  scheduleSave();
}

function resetEnvironment() {
  state.fs = { ...moduleData.initialFs };
  state.stepCommands = new Set();
  state.hintLevel = 1;
  state.dangerStreak = 0;
  state.consequenceVisible = false;
  state.uiState = 'empty';
  state.lastCheck = null;
  state.stopFrameOpen = false;
  state.history = [];
  state.snapshots = [{ id: 3, time: nowTime(), fs: { ...moduleData.initialFs }, terminalLines: [] }];
  state.terminalLines = [];
  addLine('Среда вернулась к исходному состоянию. Можно начать сначала.', 'muted');
  renderAll();
  scheduleSave();
}

function checkStep(stepId = state.currentStep) {
  const step = moduleData.steps[stepId];
  const pairs = [
    { name: 'Режим', expected: step.expect.mode, actual: state.fs.mode },
    { name: 'Владелец', expected: step.expect.owner, actual: state.fs.owner }
  ];
  const rows = pairs.filter((pair) => pair.expected !== undefined).map((pair) => ({ ...pair, ok: pair.expected === pair.actual }));
  const commandOk = !step.needs || state.stepCommands.has(step.needs);
  const ok = rows.every((row) => row.ok) && commandOk;
  state.lastCheck = { ok, rows, commandOk, stepId };

  if (ok) {
    state.completed[stepId] = true;
    calculateIndependence();
    addHistory(`Проверка шага ${stepId + 1}`, 'done');
    state.uiState = 'success';
  } else {
    state.uiState = 'work';
    addHistory(`Проверка шага ${stepId + 1}`, 'muted');
  }
  renderAll();
  scheduleSave();
  return state.lastCheck;
}

function stepsWithoutHints() {
  return moduleData.steps.reduce((count, step, index) => count + (state.completed[index] && !state.hintLevelsByStep[step.id] ? 1 : 0), 0);
}

function calculateIndependence() {
  const total = moduleData.steps.length * hintLevels.none.weight;
  const value = total ? Math.round((stepsWithoutHints() * hintLevels.none.weight / total) * 100) : 0;
  state.independence = Math.max(state.independence, value);
  return state.independence;
}

function switchStep(stepId, animate = true) {
  const index = Number(stepId);
  if (!Number.isInteger(index) || index < 0 || index > moduleData.steps.length - 1 || state.uiState === 'loading') return;
  const area = document.querySelector('.work-area');
  if (animate) area.classList.add('is-switching');
  setTimeout(() => {
    captureSnapshot();
    state.currentStep = index;
    state.fs = { ...moduleData.stepStates[index] };
    state.stepCommands = new Set(index === 0 || index === 1 ? ['ls', 'cat'] : []);
    state.hintLevel = state.hintLevelsByStep[moduleData.steps[index].id] || 1;
    state.consequenceVisible = false;
    state.lastCheck = null;
    state.uiState = 'work';
    addLine(`— ${demoMode.active ? '[демо] ' : ''}Шаг ${index + 1}: ${moduleData.steps[index].title}`, 'muted');
    area.classList.remove('is-switching');
    renderAll();
    scheduleSave();
  }, animate ? 150 : 0);
}

function raiseHintLevel() {
  if (state.hintLevel >= 4) {
    const step = moduleData.steps[state.currentStep];
    el('command-input').value = step.solution;
    el('command-input').focus();
    return;
  }
  state.hintLevel += 1;
  state.hintLevelsByStep[moduleData.steps[state.currentStep].id] = state.hintLevel;
  state.hintsUsed += 1;
  addHistory(`Подсказка ${state.hintLevel}/4`, 'muted');
  renderAll();
  scheduleSave();
}

function currentHintCommand() {
  return moduleData.steps[state.currentStep].solution;
}

function triggerStopFrame() {
  const dialog = el('stop-frame');
  state.stopFrameOpen = true;
  if (!dialog.open) dialog.showModal();
  el('stop-frame-close').focus();
  scheduleSave();
}

function appendPopoverSection(parent, title, items) {
  const section = document.createElement('div');
  section.className = 'popover-section';
  const heading = document.createElement('h3');
  heading.textContent = title;
  section.appendChild(heading);
  if (!items.length) {
    const empty = document.createElement('p');
    empty.className = 'popover-empty';
    empty.textContent = 'Пока здесь пусто.';
    section.appendChild(empty);
  } else {
    const list = document.createElement('ul');
    items.forEach((item) => {
      const line = document.createElement('li');
      line.textContent = item;
      list.appendChild(line);
    });
    section.appendChild(list);
  }
  parent.appendChild(section);
}

function renderStepDetails(stepId) {
  const step = moduleData.steps[stepId];
  const details = stepDetails[step.id];
  el('step-details-title').textContent = `Шаг ${step.id}. ${step.title}`;
  const body = el('step-details-body');
  body.replaceChildren();
  appendPopoverSection(body, 'Ожидаемые команды', details.expected);
  appendPopoverSection(body, 'Опасные паттерны', details.dangers);
  appendPopoverSection(body, 'Доступные подсказки', details.hints);
  const popover = el('step-details-popover');
  popover.hidden = false;
  el('popover-overlay').hidden = false;
  popover.setAttribute('aria-modal', window.innerWidth >= 1200 ? 'false' : 'true');
  el('step-details-close').focus();
}

function closeStepDetails() {
  el('step-details-popover').hidden = true;
  el('popover-overlay').hidden = true;
  el('step-list').querySelectorAll('[data-details]').forEach((button) => button.setAttribute('aria-expanded', 'false'));
}

function clearAllData() {
  if (saveTimer) clearTimeout(saveTimer);
  if (demoMode.active) {
    storage.clearSession('demo');
    if (demoMode.realState) Object.assign(state, cloneState(demoMode.realState));
    addLine('[демо] Учебные данные очищены только в демо-состоянии.', 'muted');
    renderAll();
    scheduleSave();
    return;
  }
  const cleared = storage.clearSession('real');
  Object.assign(state, createInitialState());
  closeStepDetails();
  stopLoading();
  el('restore-banner').hidden = true;
  el('storage-warning').hidden = cleared;
  setDemoState('empty');
  renderAll();
}

function stopLoading() {
  if (state.loadingTimer) clearInterval(state.loadingTimer);
  state.loadingTimer = null;
  el('terminal-log').hidden = false;
  el('terminal-skeleton').hidden = true;
  el('command-input').disabled = false;
  el('check-btn').disabled = false;
}

function startLoading() {
  state.loadingLeft = 3;
  el('terminal-log').hidden = true;
  el('terminal-skeleton').hidden = false;
  el('command-input').disabled = true;
  el('check-btn').disabled = true;
  updateLoadingText();
  state.loadingTimer = setInterval(() => {
    state.loadingLeft -= 1;
    if (state.loadingLeft <= 0) setDemoState('empty');
    else updateLoadingText();
  }, 1000);
}

function updateLoadingText() {
  el('loading-text').textContent = `ВМ пересоздаётся… осталось ${state.loadingLeft} с. Имитация, без сети.`;
}

function setDemoState(name) {
  stopLoading();
  state.demoState = name;
  state.consequenceVisible = false;
  state.lastCheck = null;
  state.uiState = name === 'empty' ? 'empty' : name;
  if (name === 'error') showConsequence(moduleData.dangerPatterns[0].real);
  if (name === 'loading') startLoading();
  el('state-toggle').textContent = 'Демо: ' + (demoLabels[name] || name);
  renderAll();
}

function renderTerminal(commands) {
  const log = el('terminal-log');
  log.replaceChildren();
  commands.forEach((item) => {
    const line = document.createElement('div');
    line.className = `terminal__line line-${item.kind}`;
    line.textContent = item.text;
    log.appendChild(line);
  });
  log.scrollTop = log.scrollHeight;
}

function renderTimeline(actions) {
  const list = el('timeline-list');
  list.replaceChildren();
  const labels = { ok: 'ok', danger: '[!]', done: '✓', muted: '·' };
  actions.slice().reverse().forEach((action) => {
    const item = document.createElement('li');
    item.dataset.status = action.status;
    const time = document.createElement('time');
    time.textContent = action.time;
    const command = document.createElement('code');
    command.textContent = action.command;
    const status = document.createElement('span');
    status.className = 'tl-status';
    status.textContent = labels[action.status] || 'ok';
    item.append(time, command, status);
    list.appendChild(item);
  });
}

function renderTask() {
  const step = moduleData.steps[state.currentStep];
  el('task-title').textContent = `Задача ${step.id}. ${step.title}`;
  el('task-goal').textContent = step.goal;
  el('task-path').textContent = moduleData.configPath;
  el('task-num').textContent = `${String(step.id).padStart(2, '0')} / 07`;
}

function renderStepList() {
  const list = el('step-list');
  list.replaceChildren();
  moduleData.steps.forEach((step, index) => {
    if (state.searchTerm && !step.title.toLowerCase().includes(state.searchTerm.toLowerCase())) return;
    const status = state.completed[index] ? 'done' : index === state.currentStep ? 'active' : 'future';
    const item = document.createElement('li');
    item.className = 'step-item';
    item.dataset.state = status;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'step-switch';
    button.dataset.index = String(index);
    if (index === state.currentStep) button.setAttribute('aria-current', 'step');
    const marker = document.createElement('span');
    marker.className = 'step-item__marker';
    marker.setAttribute('aria-hidden', 'true');
    marker.textContent = status === 'done' ? '✓' : status === 'active' ? '▶' : '';
    const label = document.createElement('span');
    label.className = 'step-item__label';
    label.textContent = `${step.id}. ${step.title}`;
    button.append(marker, label);
    const info = document.createElement('button');
    info.type = 'button';
    info.className = 'step-info';
    info.dataset.details = String(index);
    info.setAttribute('aria-label', `Детали шага ${step.id}`);
    info.setAttribute('aria-expanded', 'false');
    info.innerHTML = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 11v5"></path><circle cx="12" cy="8" r=".7" fill="currentColor" stroke="none"></circle></svg>';
    item.append(button, info);
    list.appendChild(item);
  });
}

function renderHints() {
  const list = el('hint-list');
  list.replaceChildren();
  const free = document.createElement('div');
  free.className = 'hint-item hint-item--free';
  const freeLevel = document.createElement('span');
  freeLevel.className = 'hint-item__level';
  freeLevel.textContent = '+';
  const freeBody = document.createElement('div');
  const freeTitle = document.createElement('strong');
  freeTitle.textContent = hintLevels.none.label;
  const freeWeight = document.createElement('span');
  freeWeight.className = 'hint-weight hint-weight--gain';
  freeWeight.textContent = `+${hintLevels.none.weight}%`;
  freeTitle.appendChild(freeWeight);
  const freeText = document.createElement('p');
  freeText.textContent = 'Без подсказки шаг засчитается как самостоятельный.';
  freeBody.append(freeTitle, freeText);
  free.append(freeLevel, freeBody);
  list.appendChild(free);

  moduleData.hints.filter((hint) => hint.level <= state.hintLevel).forEach((hint) => {
    const item = document.createElement('div');
    item.className = 'hint-item';
    const level = document.createElement('span');
    level.className = 'hint-item__level';
    level.textContent = String(hint.level);
    const body = document.createElement('div');
    const title = document.createElement('strong');
    title.textContent = `Уровень ${hint.level} · ${hintLevels[hint.level].label}`;
    const weight = document.createElement('span');
    weight.className = 'hint-weight';
    weight.textContent = `+${hintLevels[hint.level].weight}%`;
    title.appendChild(weight);
    const text = document.createElement('p');
    text.textContent = hint.text;
    body.append(title, text);
    if (hint.level === 4) {
      const insert = document.createElement('button');
      insert.type = 'button';
      insert.className = 'hint-insert';
      insert.dataset.command = currentHintCommand();
      insert.textContent = 'Вставить решение в терминал';
      body.appendChild(insert);
    }
    item.append(level, body);
    list.appendChild(item);
  });
  updateHintButtons();
}

function updateHintButtons() {
  el('hint-counter').textContent = `${state.hintLevel}/4`;
  el('hint-btn').textContent = `Подсказка ${state.hintLevel}/4`;
  el('hint-more').textContent = state.hintLevel >= 4 ? 'Вставить готовое решение' : 'Показать ещё';
}

function renderSnapshot() {
  const snapshot = state.snapshots[state.snapshots.length - 1];
  el('snapshot-label').textContent = `Снимок среды #${snapshot.id} доступен`;
  el('snapshot-time').textContent = `Автосохранение ${snapshot.time}`;
  el('snapshot-details').textContent = `Права ${state.fs.mode} · владелец ${state.fs.owner}`;
}

function renderCheck() {
  const panel = el('check-result');
  if (!state.lastCheck) {
    panel.hidden = true;
    return;
  }
  panel.hidden = false;
  el('check-badge').textContent = state.lastCheck.ok ? 'совпадает' : 'ожидалось / получилось';
  const rows = el('check-rows');
  rows.replaceChildren();
  state.lastCheck.rows.forEach((row) => {
    const line = document.createElement('div');
    line.className = 'check-row';
    line.dataset.ok = String(row.ok);
    const name = document.createElement('span');
    name.className = 'check-row__name';
    name.textContent = row.name;
    const values = document.createElement('span');
    values.className = 'check-row__values';
    values.textContent = `${row.expected} / ${row.actual}`;
    const status = document.createElement('span');
    status.className = 'check-row__state';
    status.textContent = row.ok ? '✓' : 'посмотреть';
    line.append(name, values, status);
    rows.appendChild(line);
  });
  if (!state.lastCheck.commandOk) {
    const line = document.createElement('div');
    line.className = 'check-row';
    line.dataset.ok = 'false';
    line.innerHTML = '<span class="check-row__name">Команда шага</span><span class="check-row__values">выполните действие шага</span><span class="check-row__state">посмотреть</span>';
    rows.appendChild(line);
  }
  el('check-note').textContent = state.lastCheck.ok
    ? 'Шаг пройден. Можно двигаться дальше.'
    : 'Права пока не совпадают. Посмотри разницу — здесь всё безопасно.';
}

function renderIndependence() {
  const value = demoMode.active && !demoMode.options.lockMetric
    ? Math.min(100, Math.max(0, Number(state.independence) || 0))
    : calculateIndependence();
  el('independence-value').textContent = `${value}%`;
  el('independence-fill').style.width = `${value}%`;
  el('independence-note').textContent = `${stepsWithoutHints()} шагов без подсказки`;
}

function renderPreparation() {
  const done = state.completed.filter(Boolean).length;
  const percent = Math.round((done / moduleData.steps.length) * 100);
  el('preparation-value').textContent = `${percent}%`;
  el('preparation-fill').style.width = `${percent}%`;
  el('prep-theory').textContent = `${Math.min(state.theoryRead, moduleData.theoryCards.length)}/${moduleData.theoryCards.length}`;
  el('prep-steps').textContent = `${done}/${moduleData.steps.length}`;
  el('prep-hints').textContent = String(state.hintsUsed);
  el('prep-rollbacks').textContent = String(state.rollbacks);

  const list = el('theory-list');
  list.replaceChildren();
  moduleData.theoryCards.forEach((card, index) => {
    const item = document.createElement('details');
    item.className = 'theory-card';
    const summary = document.createElement('summary');
    summary.textContent = card.title;
    const text = document.createElement('p');
    text.textContent = card.text;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn btn--ghost';
    button.dataset.theory = String(index);
    button.textContent = index < state.theoryRead ? 'Прочитано ✓' : 'Отметить прочитанной';
    button.disabled = index < state.theoryRead;
    item.append(summary, text, button);
    list.appendChild(item);
  });
}

function updateProgress() {
  const done = state.completed.filter(Boolean).length;
  const fill = el('module-progress');
  fill.style.width = `${Math.round((done / moduleData.steps.length) * 100)}%`;
  el('progress-label').textContent = `${state.currentStep + 1}/${moduleData.steps.length}`;
  el('progress-wrap').setAttribute('aria-valuenow', String(done));
}

function updateFooter() {
  const snapshot = state.snapshots[state.snapshots.length - 1];
  el('footer-snapshot').textContent = `Снимок #${snapshot.id} · готов`;
  el('footer-autosave').textContent = `Автосохранение ${snapshot.time}`;
  el('footer-experiments').textContent = `Экспериментов за шаг: ${state.experiments} (безопасно)`;
}

function renderState() {
  el('empty-panel').hidden = state.uiState !== 'empty';
  el('success-panel').hidden = state.uiState !== 'success';
  el('consequence').hidden = !state.consequenceVisible || state.uiState === 'loading';
}

function renderDemoUI() {
  const badge = el('demo-badge');
  const panel = el('demo-panel');
  const trigger = el('demo-trigger');
  badge.hidden = !demoMode.active;
  panel.hidden = !demoMode.active || !demoMode.panelOpen;
  trigger.hidden = !demoMode.active || demoMode.panelOpen;
  trigger.setAttribute('aria-expanded', String(demoMode.active && demoMode.panelOpen));
  if (!demoMode.active) return;

  const chip = state.uiState === 'loading' ? 'loading'
    : state.uiState === 'error' ? 'error'
      : state.uiState === 'empty' ? 'empty'
        : state.uiState === 'success' ? 'success' : 'active';
  document.querySelectorAll('.demo-chip').forEach((button) => {
    button.classList.toggle('is-active', button.dataset.demoState === chip);
    button.setAttribute('aria-pressed', String(button.dataset.demoState === chip));
  });
  el('demo-step-select').value = String(state.currentStep);
  el('demo-hint-range').value = String(state.hintLevel);
  el('demo-hint-value').textContent = String(state.hintLevel);
  el('demo-animate').checked = demoMode.options.animate;
  const metric = Number(String(el('independence-value').textContent).replace('%', '')) || 0;
  el('demo-independence-range').value = String(metric);
  el('demo-independence-value').textContent = `${metric}%`;
  el('demo-lock-metric').checked = demoMode.options.lockMetric;
  el('demo-danger-count').textContent = String(demoMode.options.dangerCount);
  el('demo-storage-error').checked = demoMode.options.localStorageError;
  el('demo-offline').checked = demoMode.options.offline;
  el('demo-run-all').textContent = demoMode.autoTimer ? 'Остановить автопроход' : 'Пройти все шаги автоматически';
}

function renderAll() {
  renderTask();
  renderStepList();
  renderTerminal(state.terminalLines);
  renderTimeline(state.history);
  renderHints();
  renderSnapshot();
  renderCheck();
  renderIndependence();
  renderPreparation();
  renderState();
  updateProgress();
  updateFooter();
  renderDemoUI();
}

function syncPanels() {
  const desktop = window.innerWidth >= 1200;
  document.querySelectorAll('.panel').forEach((panel) => {
    panel.open = desktop || panel.dataset.keepOpen === 'true';
  });
}

function nextStep() {
  if (state.currentStep < moduleData.steps.length - 1) {
    switchStep(state.currentStep + 1);
  } else {
    el('check-note').textContent = 'Модуль пройден. Разобрались с правами доступа.';
  }
}

function openSearch() {
  const wrap = el('search-wrap');
  const toggle = el('search-toggle');
  if (window.innerWidth <= 767) {
    const isOpen = wrap.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  }
  el('search-input').focus();
}

function bindDemoEvents() {
  el('demo-status-trigger').addEventListener('click', () => {
    demoMode.activate();
    demoMode.togglePanel(true);
  });
  el('demo-trigger').addEventListener('click', () => demoMode.togglePanel());
  el('demo-panel-close').addEventListener('click', () => demoMode.togglePanel(false));
  document.addEventListener('click', (event) => {
    if (!demoMode.panelOpen) return;
    if (el('demo-panel').contains(event.target) || el('demo-status-trigger').contains(event.target) || el('demo-trigger').contains(event.target)) return;
    demoMode.togglePanel(false);
  });

  document.querySelectorAll('.demo-chip').forEach((button) => {
    button.addEventListener('click', () => demoMode.switchState(button.dataset.demoState));
  });
  el('demo-state-reset').addEventListener('click', () => demoMode.restoreRealState());
  el('demo-step-select').addEventListener('change', (event) => demoMode.switchStep(Number(event.target.value)));
  el('demo-step-prev').addEventListener('click', () => demoMode.switchStep(Math.max(0, state.currentStep - 1)));
  el('demo-step-next').addEventListener('click', () => demoMode.switchStep(Math.min(moduleData.steps.length - 1, state.currentStep + 1)));
  el('demo-animate').addEventListener('change', (event) => {
    demoMode.options.animate = event.target.checked;
    scheduleSave();
  });
  el('demo-run-all').addEventListener('click', () => demoMode.runAllSteps());

  el('demo-hint-range').addEventListener('input', (event) => {
    el('demo-hint-value').textContent = event.target.value;
  });
  el('demo-hint-range').addEventListener('change', (event) => demoMode.setHintLevel(event.target.value));
  el('demo-independence-range').addEventListener('input', (event) => {
    el('demo-independence-value').textContent = `${event.target.value}%`;
  });
  el('demo-independence-range').addEventListener('change', (event) => demoMode.setIndependence(event.target.value));
  el('demo-lock-metric').addEventListener('change', (event) => {
    demoMode.options.lockMetric = event.target.checked;
    renderIndependence();
    scheduleSave();
    renderDemoUI();
  });
  el('demo-reset-metric').addEventListener('click', () => demoMode.resetMetric());

  el('demo-danger').addEventListener('click', () => demoMode.triggerDangerPattern());
  el('demo-danger-trigger').addEventListener('click', () => demoMode.triggerStopFrame());
  el('demo-danger-reset').addEventListener('click', () => demoMode.resetDangerCount());

  el('demo-reset-snapshots').addEventListener('click', () => demoMode.resetSnapshots());
  el('demo-reset-history').addEventListener('click', () => demoMode.resetHistory());
  el('demo-restore-data').addEventListener('click', () => demoMode.restoreDemoData());
  el('demo-storage-error').addEventListener('change', () => demoMode.toggleLocalStorageError());
  el('demo-offline').addEventListener('change', () => demoMode.toggleOfflineMode());

  document.querySelectorAll('.demo-section').forEach((section) => {
    section.addEventListener('toggle', () => {
      const open = section.open;
      section.querySelector('summary').setAttribute('aria-expanded', String(open));
      demoMode.saveUi(section, open);
    });
  });
}

function bindEvents() {
  el('command-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const input = el('command-input');
    handleCommand(input.value);
    input.value = '';
  });
  el('check-btn').addEventListener('click', () => checkStep());
  [el('rollback-btn'), el('snapshot-rollback'), el('rollback-inline')].forEach((button) => {
    button.addEventListener('click', () => rollbackSnapshot());
  });
  [el('hint-btn'), el('hint-more')].forEach((button) => button.addEventListener('click', raiseHintLevel));
  el('next-step').addEventListener('click', nextStep);
  el('empty-cta').addEventListener('click', () => el('command-input').focus());
  el('state-toggle').addEventListener('click', () => {
    const index = stateCycle.indexOf(state.demoState);
    setDemoState(stateCycle[(index + 1) % stateCycle.length]);
  });
  el('search-toggle').addEventListener('click', openSearch);
  el('search-input').addEventListener('input', (event) => {
    state.searchTerm = event.target.value.trim();
    renderStepList();
  });
  el('stop-frame-open').addEventListener('click', triggerStopFrame);
  el('stop-frame-close').addEventListener('click', () => el('stop-frame').close());
  el('stop-frame').addEventListener('close', () => {
    state.stopFrameOpen = false;
    state.dangerStreak = 0;
    el('command-input').focus();
    scheduleSave();
  });
  el('reset-env').addEventListener('click', () => {
    el('reset-env-modal').showModal();
    el('reset-env-cancel').focus();
  });
  el('reset-env-cancel').addEventListener('click', () => el('reset-env-modal').close());
  el('reset-env-confirm').addEventListener('click', () => {
    el('reset-env-modal').close();
    resetEnvironment();
  });
  [el('clear-data-side'), el('clear-data-footer')].forEach((button) => {
    button.addEventListener('click', () => {
      el('clear-all-modal').showModal();
      el('clear-all-cancel').focus();
    });
  });
  el('clear-all-cancel').addEventListener('click', () => el('clear-all-modal').close());
  el('clear-all-confirm').addEventListener('click', () => {
    el('clear-all-modal').close();
    clearAllData();
  });
  el('restore-continue').addEventListener('click', () => {
    if (pendingSession) applySession(pendingSession);
    el('restore-banner').hidden = true;
  });
  el('restore-restart').addEventListener('click', clearAllData);
  el('step-list').addEventListener('click', (event) => {
    const details = event.target.closest('[data-details]');
    if (details) {
      renderStepDetails(Number(details.dataset.details));
      details.setAttribute('aria-expanded', 'true');
      return;
    }
    const button = event.target.closest('[data-index]');
    if (button) switchStep(Number(button.dataset.index));
  });
  el('step-details-close').addEventListener('click', closeStepDetails);
  el('popover-overlay').addEventListener('click', closeStepDetails);
  el('hint-list').addEventListener('click', (event) => {
    const button = event.target.closest('[data-command]');
    if (!button) return;
    el('command-input').value = button.dataset.command;
    el('command-input').focus();
  });
  el('theory-list').addEventListener('click', (event) => {
    const button = event.target.closest('[data-theory]');
    if (!button) return;
    state.theoryRead = Math.max(state.theoryRead, Number(button.dataset.theory) + 1);
    renderPreparation();
    scheduleSave();
  });
  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key.toLowerCase() === 'd') {
      event.preventDefault();
      if (!demoMode.active) demoMode.activate();
      demoMode.togglePanel();
      return;
    }
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      openSearch();
    }
    if (event.key === 'Escape' && demoMode.panelOpen && !document.querySelector('dialog[open]')) {
      demoMode.togglePanel(false);
      return;
    }
    if (event.key === 'Escape' && !el('step-details-popover').hidden) closeStepDetails();
  });
  document.querySelectorAll('.panel > summary').forEach((summary) => {
    summary.addEventListener('click', (event) => {
      if (window.innerWidth >= 1200) event.preventDefault();
    });
  });
  window.addEventListener('resize', syncPanels);
  bindDemoEvents();
}

function init() {
  bindEvents();
  syncPanels();
  const params = new URLSearchParams(window.location.search);
  const fromUrl = params.get('state');
  setDemoState(Object.prototype.hasOwnProperty.call(demoLabels, fromUrl) ? fromUrl : 'empty');
  pendingSession = storage.loadSession('real');
  el('storage-warning').hidden = state.storageAvailable;
  if (pendingSession) el('restore-banner').hidden = false;
  const demoParam = params.get('demo');
  const demoRequested = demoParam === '1' || demoParam === 'true';
  if (demoRequested || storage.getDemoFlag()) {
    demoMode.activate({ openPanel: demoRequested });
  }
}

init();
