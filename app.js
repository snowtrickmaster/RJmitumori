let rows = [];
let rowId = 0;

// ── 行追加 ──
function addRow() {
  const id = rowId++;
  rows.push({ id, name: '', role: '', price: '' });
  renderEditor();
  renderPreview();
}

// ── 行削除 ──
function removeRow(id) {
  rows = rows.filter(r => r.id !== id);
  renderEditor();
  renderPreview();
}

// ── 行更新 ──
function updateRow(id, field, val) {
  const r = rows.find(r => r.id === id);
  if (r) r[field] = val;
  renderPreview();
}

function esc(s) {
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function inp(label, field, id, placeholder, type='text') {
  const val = rows.find(r => r.id === id)?.[field] || '';
  return `<div class="field-group">
    <label>${label}</label>
    <input type="${type}" value="${esc(val)}" placeholder="${placeholder}"
      oninput="updateRow(${id},'${field}',this.value)" />
  </div>`;
}

// ── 明細エディタ ──
function renderEditor() {
  const c = document.getElementById('rows-container');
  c.innerHTML = rows.map(r => `
    <div class="row-editor">
      <button class="del" onclick="removeRow(${r.id})">×</button>
      <div class="row-grid">
        <div class="wide">${inp('名前','name',r.id,'名越 佳代')}</div>
        <div class="wide">${inp('役柄','role',r.id,'7/12 女性')}</div>
        <div class="wide">${inp('単価','price',r.id,'30000','number')}</div>
      </div>
    </div>
  `).join('');
}

// ── 日付 ──
function fmtDate() {
  const d = new Date();
  const reiwa = d.getFullYear() - 2018;
  return `令和　${reiwa}　年　　${d.getMonth()+1}　月　${d.getDate()}　日`;
}

// ── プレビュー描画 ──
function renderPreview() {
  const g = id => document.getElementById(id)?.value || '';
  document.getElementById('p-to').textContent = g('to') || '宛先';
  document.getElementById('p-project').textContent = g('project') || '案件名';
  document.getElementById('p-date').textContent = fmtDate();

  const taxrate = parseFloat(document.getElementById('taxrate')?.value) || 10;
  let subtotal = 0;

  let html = '';
  rows.forEach(r => {
    const price = parseFloat(r.price) || 0;
    subtotal += price;
    html += `<tr>
      <td class="left">${esc(r.name)}</td>
      <td class="left">${esc(r.role)}</td>
      <td class="right">${price ? price.toLocaleString() : ''}</td>
      <td class="right">${price ? price.toLocaleString() : ''}</td>
    </tr>`;
  });

  if (rows.length > 0) {
    html += `<tr><td class="left" colspan="4">以下余白</td></tr>`;
  }

  const filled = rows.length + (rows.length > 0 ? 1 : 0);
  const minRows = 12;
  for (let i = filled; i < minRows; i++) {
    html += `<tr><td></td><td></td><td></td><td></td></tr>`;
  }

  document.getElementById('p-rows').innerHTML = html;

  const tax = Math.round(subtotal * taxrate / 100);
  const grand = subtotal + tax;

  document.getElementById('p-foot').innerHTML = `
    <tr>
      <td colspan="2" class="nb"></td>
      <td class="ft-label">出演料</td>
      <td class="ft-val">${subtotal.toLocaleString()}</td>
    </tr>
    <tr>
      <td colspan="2" class="nb"></td>
      <td class="ft-label">消費税　${taxrate} %</td>
      <td class="ft-val">${tax.toLocaleString()}</td>
    </tr>
    <tr>
      <td colspan="2" class="nb"></td>
      <td class="ft-label ft-grand">総計</td>
      <td class="ft-val ft-grand">${grand.toLocaleString()}</td>
    </tr>
  `;

  document.getElementById('p-total').textContent = `¥${grand.toLocaleString()}`;
}

// ── クリア ──
function clearAll() {
  if (!confirm('宛先・案件名・明細行をすべてリセットしますか？')) return;
  document.getElementById('to').value = '';
  document.getElementById('project').value = '';
  rows = [];
  rowId = 0;
  renderEditor();
  renderPreview();
}

// ── PDF ──
async function downloadPDF() {
  const btn = document.getElementById('dl-btn');
  btn.disabled = true;
  btn.textContent = '生成中...';

  try {
    const el = document.getElementById('quote-paper');
    const canvas = await html2canvas(el, { scale: 0.9, useCORS: true, backgroundColor: '#ffffff' });
    const imgData = canvas.toDataURL('image/jpeg', 0.95);
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

    const pageW = pdf.internal.pageSize.getWidth();
    const pageH = pdf.internal.pageSize.getHeight();
    const ratio = canvas.width / canvas.height;
    let w = pageW - 10;
    let h = w / ratio;
    if (h > pageH - 10) { h = pageH - 10; w = h * ratio; }

    pdf.addImage(imgData, 'JPEG', (pageW - w) / 2, 5, w, h);

    const project = document.getElementById('project')?.value || '見積書';
    pdf.save(`${project}_見積書.pdf`);
  } catch (e) {
    alert('PDF生成に失敗しました: ' + e.message);
  }

  btn.disabled = false;
  btn.textContent = '↓ PDFをダウンロード';
}

// ── イベント ──
['to', 'project', 'taxrate'].forEach(id => {
  document.getElementById(id)?.addEventListener('input', renderPreview);
});

// ── 初期化 ──
addRow();
renderPreview();
