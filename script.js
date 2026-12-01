'use strict';

const STORAGE_KEY = 'stokku:v1';
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

const ICONS = {
  'search': '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  'plus': '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  'minus': '<line x1="5" y1="12" x2="19" y2="12"/>',
  'arrow-left': '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
  'arrow-down': '<line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/>',
  'arrow-up': '<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>',
  'trash': '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/>',
  'edit': '<path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>',
  'x': '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  'check': '<polyline points="20 6 9 17 4 12"/>',
  'alert-triangle': '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
  'alert-circle': '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
  'box': '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
  'camera': '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
  'check-circle': '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
  'search-off': '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="8" x2="14" y2="14"/><line x1="14" y1="8" x2="8" y2="14"/>',
  'rice': '<path d="M3 12h18a9 9 0 0 1-18 0z"/><path d="M8 8c0-1.2 1-2 2-2M13 8c0-1.2 1-2 2-2"/>',
  'drop': '<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>',
  'jar': '<rect x="6" y="7" width="12" height="14" rx="2"/><path d="M8 7V3h8v4"/>',
  'egg': '<path d="M12 3c3.5 0 6 5 6 9a6 6 0 0 1-12 0c0-4 2.5-9 6-9z"/>',
  'coffee': '<path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/>'
};

const EMPTY_STATES = {
  search: ['search-off', 'is-neutral', 'Barang tidak ditemukan', 'Coba gunakan kata kunci lain.'],
  none: ['box', 'is-primary', 'Belum ada barang', 'Tekan tombol "Tambah Barang" untuk mulai mencatat stok.'],
  safe: ['check-circle', 'is-ok', 'Semua stok aman 🎉', 'Tidak ada barang di bawah batas minimum.']
};

let currentView = 'list';
let currentId = null;
let photoData = null;
let snackbarTimer;
let stockStepper, minStepper, minDialogStepper;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => root.querySelectorAll(selector);
const on = (selector, event, handler) => $(selector).addEventListener(event, handler);

const icon = (name, size = 24) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.box}</svg>`;

const escapeHtml = (text) => {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(text).replace(/[&<>"']/g, (char) => map[char]);
};

function formatDate(date) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const day = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const diff = Math.round((today - day) / 86400000);
  const time = date.toTimeString().slice(0, 5);

  if (diff === 0) return `Hari ini, ${time}`;
  if (diff === 1) return `Kemarin, ${time}`;
  return `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}, ${time}`;
}

function showSnackbar(message) {
  const snackbar = $('#snackbar');
  snackbar.textContent = message;
  snackbar.classList.add('show');
  clearTimeout(snackbarTimer);
  snackbarTimer = setTimeout(() => snackbar.classList.remove('show'), 3000);
}

function createSeedData() {
  const now = new Date();
  const ago = (days, hour, minute) => new Date(now.getFullYear(), now.getMonth(), now.getDate() - days, hour, minute);
  const log = (type, qty, note, date) => ({ type, qty, note, date });
  const item = (id, name, unit, category, stock, minStock, iconName, history) =>
    ({ id, name, unit, category, stock, minStock, icon: iconName, photo: null, history });

  return {
    nextId: 6,
    items: [
      item('1', 'Beras 5 kg', 'kg', 'Sembako', 3, 10, 'rice', [
        log('keluar', 4, 'Penjualan harian', ago(0, 14, 30)),
        log('keluar', 3, 'Penjualan harian', ago(1, 16, 10)),
        log('masuk', 10, 'Dari supplier A', ago(3, 9, 0))
      ]),
      item('2', 'Minyak Goreng 1 L', 'liter', 'Sembako', 25, 10, 'drop', [log('masuk', 30, 'Dari supplier B', ago(2, 10, 15))]),
      item('3', 'Gula Pasir', 'kg', 'Sembako', 4, 8, 'jar', [log('keluar', 6, 'Penjualan harian', ago(1, 13, 5))]),
      item('4', 'Telur', 'kg', 'Sembako', 40, 15, 'egg', [log('masuk', 40, 'Stok awal', ago(4, 8, 0))]),
      item('5', 'Kopi Sachet', 'pcs', 'Minuman', 6, 20, 'coffee', [log('keluar', 14, 'Penjualan mingguan', ago(2, 17, 40))])
    ]
  };
}

const store = {
  items: [],
  nextId: 1,
  filter: 'semua',
  query: '',
  onChange: () => {},

  load() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved) {
        this.items = saved.items.map((item) => ({
          ...item,
          history: item.history.map((entry) => ({ ...entry, date: new Date(entry.date) }))
        }));
        this.nextId = saved.nextId;
        return;
      }
    } catch {
      console.warn('Data tersimpan tidak bisa dibaca, memakai data contoh.');
    }
    Object.assign(this, createSeedData());
  },

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ items: this.items, nextId: this.nextId }));
    } catch {
      console.warn('Data gagal disimpan ke browser.');
    }
  },

  notify(shouldSave = true) {
    if (shouldSave) this.save();
    this.onChange();
  },

  isLow: (item) => item.stock < item.minStock,
  byId(id) { return this.items.find((item) => item.id === id); },
  get lowCount() { return this.items.filter((item) => this.isLow(item)).length; },
  get hasQuery() { return this.query.trim() !== ''; },

  visibleItems() {
    const keyword = this.query.trim().toLowerCase();
    return this.items.filter((item) =>
      (this.filter !== 'menipis' || this.isLow(item)) && item.name.toLowerCase().includes(keyword));
  },

  setFilter(filter) { this.filter = filter; this.notify(false); },
  setQuery(query) { this.query = query; this.notify(false); },

  addItem({ name, unit, initialStock, minStock, photo }) {
    const history = initialStock > 0 ? [{ type: 'masuk', qty: initialStock, note: 'Stok awal', date: new Date() }] : [];
    this.items.push({ id: String(this.nextId++), name: name.trim(), unit, category: 'Umum', stock: initialStock, minStock, icon: 'box', photo, history });
    this.notify();
  },

  updateMinStock(id, value) {
    const item = this.byId(id);
    if (!item) return;
    item.minStock = value;
    this.notify();
  },

  removeItem(id) {
    this.items = this.items.filter((item) => item.id !== id);
    this.notify();
  },

  addMutation(id, type, qty, note) {
    const item = this.byId(id);
    if (!item) return 'Barang tidak ditemukan';
    if (!(qty > 0)) return 'Jumlah harus lebih dari 0';
    if (type === 'keluar' && qty > item.stock) return `Jumlah melebihi stok tersedia (${item.stock} ${item.unit})`;

    item.stock += type === 'masuk' ? qty : -qty;
    item.history.unshift({ type, qty, note: note.trim() || `Barang ${type}`, date: new Date() });
    this.notify();
    return null;
  }
};

function createStepper({ value = 0, min = 0, onChange = () => {} } = {}) {
  const element = document.createElement('div');
  element.className = 'stepper-wrap';
  element.innerHTML = `
    <div class="stepper">
      <button type="button" class="step-btn" aria-label="Kurangi">${icon('minus')}</button>
      <input type="text" inputmode="numeric" value="${value}" aria-label="Jumlah">
      <button type="button" class="step-btn" aria-label="Tambah">${icon('plus')}</button>
    </div>
    <p class="field-error" hidden></p>`;

  const input = $('input', element);
  const errorText = $('.field-error', element);
  const [minusButton, plusButton] = $$('.step-btn', element);
  const current = () => parseInt(input.value, 10) || 0;

  const set = (number) => {
    input.value = Math.max(min, number);
    onChange(Number(input.value));
  };

  minusButton.addEventListener('click', () => set(current() - 1));
  plusButton.addEventListener('click', () => set(current() + 1));
  input.addEventListener('input', () => {
    input.value = input.value.replace(/\D/g, '');
    onChange(current());
  });

  return {
    element,
    set,
    get value() { return current(); },
    setError(message) {
      errorText.hidden = !message;
      errorText.textContent = message || '';
      element.classList.toggle('has-error', Boolean(message));
    }
  };
}

const badgeHtml = (withIcon = false) => `<span class="badge">${withIcon ? icon('alert-triangle', 14) : ''}Stok Menipis</span>`;

function thumbHtml(item, isLow, isLarge = false) {
  const content = item.photo ? `<img src="${item.photo}" alt="">` : icon(item.icon, isLarge ? 30 : 24);
  return `<span class="thumb ${isLow ? 'is-low' : 'is-ok'}${isLarge ? ' lg' : ''}">${content}</span>`;
}

function stockCardHtml(item) {
  const isLow = store.isLow(item);
  const unit = escapeHtml(item.unit);

  return `
    <a class="stock-card${isLow ? ' low' : ''}" href="#/item/${item.id}">
      <span class="bar"></span>
      ${thumbHtml(item, isLow)}
      <span class="info">
        <span class="name-row"><strong class="name">${escapeHtml(item.name)}</strong>${isLow ? badgeHtml() : ''}</span>
        <span class="meta">Satuan: ${unit} • Min. stok: ${item.minStock}</span>
      </span>
      <span class="qty ${isLow ? 'is-low' : 'is-ok'}"><strong>${item.stock}</strong><small>${unit}</small></span>
    </a>`;
}

function emptyStateHtml() {
  const key = store.hasQuery ? 'search' : store.items.length === 0 ? 'none' : 'safe';
  const [iconName, style, title, text] = EMPTY_STATES[key];

  return `
    <div class="empty">
      <div class="empty-icon ${style}">${icon(iconName, 48)}</div>
      <h2>${title}</h2>
      <p>${text}</p>
    </div>`;
}

function renderList() {
  $('#sum-total').textContent = store.items.length;
  $('#sum-low').textContent = $('#chip-low-count').textContent = store.lowCount;
  $('#chip-all').setAttribute('aria-pressed', store.filter === 'semua');
  $('#chip-low').setAttribute('aria-pressed', store.filter === 'menipis');

  const items = store.visibleItems();
  $('#list').innerHTML = items.length ? items.map(stockCardHtml).join('') : emptyStateHtml();
}

function mutationHtml(entry, unit) {
  const isIn = entry.type === 'masuk';

  return `
    <div class="mut ${entry.type}">
      <span class="mut-icon">${icon(isIn ? 'arrow-down' : 'arrow-up')}</span>
      <div class="mut-body">
        <div class="mut-note">${escapeHtml(entry.note)}</div>
        <div class="mut-date">${formatDate(entry.date)}</div>
      </div>
      <strong class="mut-qty">${isIn ? '+' : '-'}${entry.qty} ${escapeHtml(unit)}</strong>
    </div>`;
}

function renderDetail() {
  const item = store.byId(currentId);
  if (!item) return;

  const isLow = store.isLow(item);
  const status = isLow ? 'is-low' : 'is-ok';
  const unit = escapeHtml(item.unit);
  const progress = item.minStock ? Math.min(1, item.stock / item.minStock) : 1;
  const history = item.history.slice(0, 10);
  const historyHtml = history.length
    ? history.map((entry) => mutationHtml(entry, item.unit)).join('')
    : '<p class="history-empty">Belum ada riwayat mutasi</p>';

  $('#detail-body').innerHTML = `
    <div class="detail-layout">
      <div>
        <div class="card detail-card">
          <div class="detail-head">
            ${thumbHtml(item, isLow, true)}
            <div class="detail-title">
              <div class="name-row"><h2>${escapeHtml(item.name)}</h2>${isLow ? badgeHtml(true) : ''}</div>
              <p class="sub">Satuan: ${unit} • ${escapeHtml(item.category)}</p>
            </div>
            <button type="button" class="icon-btn tonal" data-action="edit" aria-label="Ubah batas minimum">${icon('edit')}</button>
          </div>
          <div class="stock-box">
            <div>
              <span class="lbl">Stok Saat Ini</span>
              <div class="big"><span class="num ${status}-text">${item.stock}</span><span class="unit">${unit}</span></div>
            </div>
            <div class="min">Batas minimum stok:<strong>${item.minStock} ${unit}</strong></div>
          </div>
          <div class="progress ${status}"><span style="width: ${progress * 100}%"></span></div>
          <div class="progress-labels">
            <span>0 ${unit}</span>
            <span class="state ${status}-text">${isLow ? 'Perlu segera restok' : 'Stok aman'}</span>
            <span>${item.minStock}+ ${unit}</span>
          </div>
        </div>
        <div class="actions">
          <button type="button" class="btn masuk" data-action="masuk">${icon('plus')}Barang Masuk</button>
          <button type="button" class="btn keluar" data-action="keluar">${icon('minus')}Barang Keluar</button>
        </div>
      </div>
      <div>
        <div class="section-head"><h3>Riwayat Mutasi</h3><span>${history.length} catatan terakhir</span></div>
        <div class="history">${historyHtml}</div>
      </div>
    </div>`;

  if (sheet.isOpen) refreshSheetInfo();
}

const sheet = { isOpen: false, type: 'masuk', stepper: null, lastFocus: null };

function refreshSheetInfo() {
  const item = store.byId(currentId);
  if (!item) return;

  $('#sheet-name').textContent = item.name;
  $('#sheet-avail').textContent = item.stock;
  $('#sheet-unit-1').textContent = $('#sheet-unit-2').textContent = item.unit;
}

function validateSheet() {
  const item = store.byId(currentId);
  if (!item) return;

  const qty = sheet.stepper.value;
  let error = null;

  if (qty <= 0) error = 'Jumlah harus lebih dari 0';
  else if (sheet.type === 'keluar' && qty > item.stock) error = `Jumlah melebihi stok tersedia (${item.stock} ${item.unit})`;

  sheet.stepper.setError(error);
  $('#sheet-save').disabled = Boolean(error);
}

function setSheetType(type) {
  sheet.type = type;
  $$('.toggle button').forEach((button) => button.setAttribute('aria-pressed', button.dataset.type === type));
  validateSheet();
}

function openSheet(type) {
  sheet.lastFocus = document.activeElement;
  sheet.isOpen = true;
  sheet.stepper.set(1);
  $('#sheet-note').value = '';
  refreshSheetInfo();
  setSheetType(type);

  $('#overlay').hidden = false;
  $('#sheet').classList.add('open');
  $('#sheet').setAttribute('aria-hidden', 'false');
}

function closeSheet() {
  if (!sheet.isOpen) return;

  sheet.isOpen = false;
  $('#overlay').hidden = true;
  $('#sheet').classList.remove('open');
  $('#sheet').setAttribute('aria-hidden', 'true');
  if (sheet.lastFocus) sheet.lastFocus.focus();
}

function saveMutation() {
  const error = store.addMutation(currentId, sheet.type, sheet.stepper.value, $('#sheet-note').value);

  if (error) {
    sheet.stepper.setError(error);
    $('#sheet-save').disabled = true;
    return;
  }

  closeSheet();
  showSnackbar('Stok berhasil diperbarui');
}

function openMinDialog() {
  const item = store.byId(currentId);
  if (!item) return;
  minDialogStepper.set(item.minStock);
  $('#dlg-min').showModal();
}

function openDeleteDialog() {
  const item = store.byId(currentId);
  if (!item) return;
  $('#dlg-delete-text').textContent = `"${item.name}" beserta riwayat mutasinya akan dihapus.`;
  $('#dlg-delete').showModal();
}

function confirmDelete() {
  const item = store.byId(currentId);
  $('#dlg-delete').close();
  if (!item) return;

  location.hash = '#/';
  store.removeItem(item.id);
  showSnackbar(`${item.name} dihapus`);
}

function renderPhotoArea() {
  $('#photo-area').innerHTML = photoData
    ? `<img src="${photoData}" alt="Pratinjau foto barang">
       <span class="cta">Ketuk untuk ganti foto</span>
       <span class="photo-remove" data-remove-photo role="button" tabindex="0">Hapus foto</span>`
    : `<span class="photo-icon">${icon('camera')}</span>
       <span class="cta">Ketuk untuk unggah foto</span>
       <span class="hint">JPG atau PNG, maks. 5 MB</span>`;
}

function shrinkImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const image = new Image();
      image.onerror = reject;
      image.onload = () => {
        const scale = Math.min(1, 160 / Math.max(image.width, image.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);
        canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function setNameError(message) {
  const error = $('#name-error');
  $('#name-wrap').classList.toggle('has-error', Boolean(message));
  error.hidden = !message;
  if (message) error.textContent = message;
}

function resetAddForm() {
  $('#f-name').value = '';
  $('#f-unit').value = 'pcs';
  $('#f-photo').value = '';
  stockStepper.set(0);
  minStepper.set(5);
  photoData = null;
  setNameError(null);
  renderPhotoArea();
}

function submitAddForm(event) {
  event.preventDefault();

  const name = $('#f-name').value;
  if (!name.trim()) {
    setNameError('Nama barang wajib diisi');
    $('#f-name').focus();
    return;
  }

  store.addItem({ name, unit: $('#f-unit').value, initialStock: stockStepper.value, minStock: minStepper.value, photo: photoData });
  location.hash = '#/';
  showSnackbar('Barang berhasil ditambahkan');
}

async function handlePhotoChange(event) {
  const file = event.target.files[0];
  if (!file) return;

  let error = '';
  if (!['image/jpeg', 'image/png'].includes(file.type)) error = 'Format foto harus JPG atau PNG';
  else if (file.size > 5 * 1024 * 1024) error = 'Ukuran foto maksimal 5 MB';

  if (error) {
    showSnackbar(error);
    event.target.value = '';
    return;
  }

  try {
    photoData = await shrinkImage(file);
    renderPhotoArea();
  } catch {
    showSnackbar('Foto tidak dapat dibaca');
  }
}

function showView(name) {
  currentView = name;
  ['list', 'detail', 'add'].forEach((view) => { $(`#view-${view}`).hidden = view !== name; });
}

function route() {
  closeSheet();
  $$('dialog[open]').forEach((dialog) => dialog.close());

  const hash = location.hash || '#/';
  const match = hash.match(/^#\/item\/(.+)$/);

  if (match) {
    const item = store.byId(decodeURIComponent(match[1]));
    if (!item) {
      location.hash = '#/';
      return;
    }
    currentId = item.id;
    showView('detail');
    renderDetail();
  } else if (hash === '#/add') {
    showView('add');
    resetAddForm();
  } else {
    showView('list');
    renderList();
  }

  window.scrollTo(0, 0);
}

function init() {
  $$('[data-icon]').forEach((element) => { element.innerHTML = icon(element.dataset.icon); });
  store.load();

  stockStepper = createStepper();
  minStepper = createStepper({ value: 5 });
  minDialogStepper = createStepper();
  sheet.stepper = createStepper({ value: 1, min: 1, onChange: validateSheet });

  $('#mount-stock').appendChild(stockStepper.element);
  $('#mount-min').appendChild(minStepper.element);
  $('#mount-dlg-min').appendChild(minDialogStepper.element);
  $('#mount-qty').appendChild(sheet.stepper.element);

  store.onChange = () => {
    if (currentView === 'list') renderList();
    else if (currentView === 'detail') renderDetail();
  };

  on('#search', 'input', (event) => store.setQuery(event.target.value));
  $$('.chip').forEach((chip) => chip.addEventListener('click', () => store.setFilter(chip.dataset.filter)));
  $$('.toggle button').forEach((button) => button.addEventListener('click', () => setSheetType(button.dataset.type)));

  on('#detail-body', 'click', (event) => {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    if (button.dataset.action === 'edit') openMinDialog();
    else openSheet(button.dataset.action);
  });

  on('#btn-delete', 'click', openDeleteDialog);
  on('#sheet-close', 'click', closeSheet);
  on('#overlay', 'click', closeSheet);
  on('#sheet-save', 'click', saveMutation);
  on('#dlg-min-cancel', 'click', () => $('#dlg-min').close());
  on('#dlg-min-save', 'click', () => {
    store.updateMinStock(currentId, minDialogStepper.value);
    $('#dlg-min').close();
  });
  on('#dlg-delete-cancel', 'click', () => $('#dlg-delete').close());
  on('#dlg-delete-ok', 'click', confirmDelete);

  on('#form-add', 'submit', submitAddForm);
  on('#f-name', 'input', () => setNameError(null));
  on('#f-photo', 'change', handlePhotoChange);
  on('#photo-area', 'click', (event) => {
    if (event.target.closest('[data-remove-photo]')) {
      photoData = null;
      $('#f-photo').value = '';
      renderPhotoArea();
    } else {
      $('#f-photo').click();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeSheet();
  });
  window.addEventListener('hashchange', route);
  route();
}

document.addEventListener('DOMContentLoaded', init);