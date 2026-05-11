export class Task {
  #id;
  #title;
  #description;
  #createdAt;
  #done;

  // ── Static validators 
  static #validateTitle(title) {
    if (typeof title !== 'string') return 'Название должно быть строкой';
    if (title !== title.trim())    return 'Нет пробелов в начале и конце';
    if (/  /.test(title))          return 'Между словами только 1 пробел';

    const wordRe = /^(?:[A-Za-z]{1,16}|[А-Яа-яЁё]{1,16}|[0-9]{1,16})$/;
    const words  = title.split(' ');

    if (words.length < 2) return 'Минимум 2 слова';
    for (const w of words) {
      if (!wordRe.test(w)) return `Слово "${w}": только лат., рус. или цифры, 1–16 символов`;
    }
    if (words.every(w => /^[0-9]+$/.test(w))) return 'Название не может состоять только из чисел';
    return null;
  }

  static #validateDescription(desc, title) {
    if (typeof desc !== 'string') return 'Описание должно быть строкой';

    const wordRe = /^(?:[A-Za-z]{1,16}|[А-Яа-яЁё]{1,16}|[0-9]{1,16})$/;
    const words  = desc.trim().split(/\s+/).filter(Boolean);

    if (words.length < 1) return 'Минимум 1 слово';
    for (const w of words) {
      if (!wordRe.test(w)) return `Слово "${w}": только лат., рус. или цифры, 1–16 символов`;
    }
    if (desc.trim() === (title ?? '').trim()) return 'Описание не может совпадать с названием';
    return null;
  }

  static #validateDate(date) {
    if (!date) return 'Дата обязательна';
    const re = /^(\d{2})[./](\d{2})[./](\d{4}) ([01]\d|2[0-3]):([0-5]\d):([0-5]\d)$/;
    if (!re.test(date)) return 'Формат: дд.мм.гггг ЧЧ:мм:сс или дд/мм/гггг ЧЧ:мм:сс';
    return null;
  }

  // ── Helpers
  static #generateId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  static #now() {
    const d   = new Date();
    const pad = n => String(n).padStart(2, '0');
    return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  }

  // ── Constructor 
  constructor({ id, title, description, createdAt, done = false }) {
    const titleErr = Task.#validateTitle(title);
    if (titleErr) throw new Error('Название: ' + titleErr);

    const descErr = Task.#validateDescription(description, title);
    if (descErr) throw new Error('Описание: ' + descErr);

    const dateErr = Task.#validateDate(createdAt);
    if (dateErr) throw new Error('Дата: ' + dateErr);

    this.#id          = id || Task.#generateId();
    this.#title       = title;
    this.#description = description;
    this.#createdAt   = createdAt;
    this.#done        = !!done;
  }

  // ── Factory 
  static createNew(title, description) {
    return new Task({ title, description, createdAt: Task.#now(), done: false });
  }

  // ── Public validators (for forms) 
  static validateTitle(title)             { return Task.#validateTitle(title); }
  static validateDescription(desc, title) { return Task.#validateDescription(desc, title); }

  // ── Getters 
  get id()          { return this.#id; }
  get title()       { return this.#title; }
  get description() { return this.#description; }
  get createdAt()   { return this.#createdAt; }
  get done()        { return this.#done; }

  // ── Methods 
  //статус задачи
  toggleDone() { this.#done = !this.#done; }

  update(title, description) {
    const titleErr = Task.#validateTitle(title);
    if (titleErr) throw new Error('Название: ' + titleErr);

    const descErr = Task.#validateDescription(description, title);
    if (descErr) throw new Error('Описание: ' + descErr);

    this.#title       = title;
    this.#description = description;
  }

  destroy() {
    TaskManager.getInstance().remove(this.#id);
  }

  toJSON() {
    return {
      id:          this.#id,
      title:       this.#title,
      description: this.#description,
      createdAt:   this.#createdAt,
      done:        this.#done,
    };
  }
}

// ── TaskManager
// Сохранено в том же файле, чтобы избежать циклического импорта с помощью destroy()
const STORAGE_KEY = 'taskflow_tasks';

export class TaskManager {
  #tasks = [];
  static #instance = null;


  //Гарантирует, что в приложении будет только один менеджер. 
  // Если в десяти разных файлах вызвать этот метод, всегда можно получить доступ к одной и той же базе задач
  static getInstance() {
    if (!TaskManager.#instance) TaskManager.#instance = new TaskManager();
    return TaskManager.#instance;
  }

  constructor() { this.#load(); }

  //Срабатывает один раз при запуске приложения и загружает задачи из localStorage.
  // Если данных нет или они повреждены, начинается с пустого массива.
  #load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) this.#tasks = JSON.parse(raw).map(d => new Task(d));
    } catch { this.#tasks = []; }
  }

  //Срабатывает при каждом изменении задач (добавление, удаление, обновление) и 
  // сохраняет текущий массив задач в localStorage в виде JSON-строки.
  #persist() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.#tasks.map(t => t.toJSON())));
  }

  // CRUD
  add(title, description) {
    const task = Task.createNew(title, description);
    this.#tasks.push(task);
    this.#persist();
    return task;
  }

  remove(id) {
    this.#tasks = this.#tasks.filter(t => t.id !== id);
    this.#persist();
  }

  updateTask(id, title, description) {
    const task = this.getById(id);
    if (!task) throw new Error('Задача не найдена');
    task.update(title, description);
    this.#persist();
    return task;
  }

  toggleDone(id) {
    const task = this.getById(id);
    if (!task) return;
    task.toggleDone();
    this.#persist();
  }

  // Queries
  getById(id) { return this.#tasks.find(t => t.id === id) ?? null; }
  getAll()    { return [...this.#tasks]; }

  // Filters
  filterAll()       { return this.getAll(); }
  filterDone()      { return this.#tasks.filter(t => t.done); }
  filterRemaining() { return this.#tasks.filter(t => !t.done); }

  // Sorting
  sortByDate(arr) {
    return [...arr].sort((a, b) => this.#parseDate(b.createdAt) - this.#parseDate(a.createdAt));
  }

  // Сортирует задачи в алфавитном порядке по названию, учитывая русские буквы.
  sortByName(arr) {
    return [...arr].sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  }

  #parseDate(str) {
    const m = str.match(/(\d{2})[./](\d{2})[./](\d{4}) (\d{2}):(\d{2}):(\d{2})/);
    return m ? new Date(m[3], m[2] - 1, m[1], m[4], m[5], m[6]).getTime() : 0;
  }
}
