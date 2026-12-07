// ============================================================================
// INTERACTIVE VISUAL SIMULATIONS FOR CHAPTERS 2, 3, 4, 5 (10 NEW MODULES)
// Class 25TH2 - Room Lab 12 - Lecturer: ThS. Duong Minh Ly
// ============================================================================

(function () {
  'use strict';

  // ==========================================================================
  // CH2 - SIM 2.1: SUPERKEY / CANDIDATE KEY / PRIMARY KEY TESTER
  // ==========================================================================
  const c2Rows = [
    { MaSV: '25SV01', CCCD: '0802070011', HoTen: 'Nguyễn Văn An', NgaySinh: '12/04/2007', MaLop: '25TH2' },
    { MaSV: '25SV02', CCCD: '0802070022', HoTen: 'Nguyễn Văn An', NgaySinh: '05/09/2007', MaLop: '25TH2' },
    { MaSV: '25SV03', CCCD: '0802070033', HoTen: 'Trần Thị Bình', NgaySinh: '12/04/2007', MaLop: '25TH2' },
    { MaSV: '25SV04', CCCD: '0802070044', HoTen: 'Lê Minh Chi',   NgaySinh: '20/11/2007', MaLop: '25TH1' }
  ];
  const c2Cols = ['MaSV', 'CCCD', 'HoTen', 'NgaySinh', 'MaLop'];
  const c2Selected = new Set(['MaSV']);

  window.c2ToggleCol = function (col) {
    if (c2Selected.has(col)) c2Selected.delete(col);
    else c2Selected.add(col);
    renderC2Sim1();
  };

  function isUniqueOn(cols) {
    if (!cols.length) return { unique: false, dupPair: null };
    const seen = new Map();
    for (let i = 0; i < c2Rows.length; i++) {
      const key = cols.map(c => c2Rows[i][c]).join('|');
      if (seen.has(key)) return { unique: false, dupPair: [seen.get(key), i] };
      seen.set(key, i);
    }
    return { unique: true, dupPair: null };
  }

  function renderC2Sim1() {
    const el = document.getElementById('c2-sim1');
    if (!el) return;
    const cols = c2Cols.filter(c => c2Selected.has(c));
    const check = isUniqueOn(cols);

    // Check minimality (note: conceptually MaSV and CCCD are the true universal candidate keys)
    const hasUniversalKey = cols.includes('MaSV') || cols.includes('CCCD');
    let verdict = '';
    let boxCls = 'bg-slate-100 border-slate-300 text-slate-800';
    let dupRows = check.dupPair || [];

    if (!cols.length) {
      verdict = '👆 Hãy tích chọn ít nhất 1 cột thuộc tính ở trên để kiểm tra tính chất Khóa!';
    } else if (!check.unique) {
      boxCls = 'bg-red-50 border-red-300 text-red-900';
      verdict = `❌ <strong>KHÔNG PHẢI SIÊU KHÓA:</strong> Tập <code>{${cols.join(', ')}}</code> bị trùng giá trị ở <strong>Dòng ${dupRows[0] + 1}</strong> và <strong>Dòng ${dupRows[1] + 1}</strong> (tô đỏ trên bảng)!`;
    } else if (!hasUniversalKey) {
      boxCls = 'bg-amber-50 border-amber-300 text-amber-900';
      verdict = `⚠️ <strong>CẢNH BÁO NGẪU NHIÊN TRÊN THỂ HIỆN:</strong> Tập <code>{${cols.join(', ')}}</code> tình cờ chưa trùng trên 4 dòng hiện tại, nhưng về mặt ngữ nghĩa thực tế (Lược đồ), 2 sinh viên khác nhau vẫn có thể trùng Họ tên + Ngày sinh + Lớp → <strong>Không được chọn làm Khóa!</strong>`;
    } else if (cols.length === 1) {
      boxCls = 'bg-emerald-50 border-emerald-400 text-emerald-950';
      verdict = `🏆 <strong>KHÓA CHỈ ĐỊNH (Candidate Key) &amp; SIÊU KHÓA TỐI TIỂU:</strong> Tập <code>{${cols[0]}}</code> xác định duy nhất mọi sinh viên và không thể rút gọn thêm! (${cols[0] === 'MaSV' ? 'Thường được chọn làm <strong>KHÓA CHÍNH – PK</strong>' : 'Là Khóa dự tuyển / Ràng buộc <strong>UNIQUE</strong>'}).`;
    } else {
      const removable = cols.filter(c => c !== 'MaSV' && c !== 'CCCD');
      const hint = removable.length ? removable.join(', ') : cols[1];
      boxCls = 'bg-blue-50 border-blue-300 text-blue-950';
      verdict = `ℹ️ <strong>SIÊU KHÓA (Superkey) NHƯNG CHƯA TỐI TIỂU:</strong> Tập <code>{${cols.join(', ')}}</code> định danh duy nhất được các bộ, nhưng bị dư thuộc tính (có thể bỏ bớt <code>${hint}</code> mà vẫn duy nhất) → Không phải Khóa chỉ định!`;
    }

    el.innerHTML = `
      <div class="flex flex-wrap items-center gap-2 pb-3 border-b border-slate-200 text-xs">
        <span class="font-bold text-navy">Tích chọn tập thuộc tính K:</span>
        ${c2Cols.map(c => `
          <button onclick="c2ToggleCol('${c}')" class="px-3 py-1.5 rounded-lg font-mono font-bold transition ${
            c2Selected.has(c) ? 'bg-navy text-white shadow ring-2 ring-blue-300' : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
          }">${c2Selected.has(c) ? '☑ ' : '☐ '}${c}</button>
        `).join('')}
      </div>

      <div class="mt-3 overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table class="w-full text-xs">
          <thead>
            <tr class="bg-slate-100 border-b border-slate-200">
              <th class="px-2.5 py-2 text-left text-slate-500">#</th>
              ${c2Cols.map(c => `<th class="px-3 py-2 text-left font-mono ${c2Selected.has(c) ? 'bg-blue-100 text-navy font-extrabold' : 'text-slate-600'}">${c}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            ${c2Rows.map((r, ri) => {
              const isDup = dupRows.includes(ri);
              return `
                <tr class="border-b border-slate-100 ${isDup ? 'bg-red-100 font-bold text-red-900' : ''}">
                  <td class="px-2.5 py-1.5 text-slate-400">${ri + 1}</td>
                  ${c2Cols.map(c => `<td class="px-3 py-1.5 font-mono ${c2Selected.has(c) && !isDup ? 'bg-blue-50/60 font-semibold text-navy' : ''}">${r[c]}</td>`).join('')}
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>

      <div class="mt-3 p-3.5 rounded-xl border text-xs leading-relaxed ${boxCls}">${verdict}</div>
    `;
  }

  // ==========================================================================
  // CH2 - SIM 2.2: STEP-BY-STEP ATTRIBUTE CLOSURE (X+) & KEY CALCULATOR
  // ==========================================================================
  const c2Presets = [
    { name: 'Ví dụ 1 (Cơ bản)', u: 'A,B,C,D,E', f: 'AB->C, C->D, D->E', x: 'AB' },
    { name: 'Mẫu 2 (Nâng cao – 6 thuộc tính)', u: 'A,B,C,D,E,G', f: 'AB->C, C->A, BC->D, ACD->B, D->EG, BE->C', x: 'BD' },
    { name: 'Quản lý Đào tạo', u: 'M,H,L,K,P,D', f: 'M->HL, L->K, MP->D', x: 'MP' }
  ];

  window.c2LoadPreset = function (idx) {
    const p = c2Presets[idx];
    document.getElementById('c2U').value = p.u;
    document.getElementById('c2F').value = p.f;
    document.getElementById('c2X').value = p.x;
    c2RunClosure();
  };

  window.c2RunClosure = function () {
    const uRaw = (document.getElementById('c2U')?.value || '').toUpperCase();
    const fRaw = (document.getElementById('c2F')?.value || '').toUpperCase();
    const xRaw = (document.getElementById('c2X')?.value || '').toUpperCase();
    const out = document.getElementById('c2ClosureOut');
    if (!out) return;

    const U = Array.from(new Set(uRaw.replace(/[^A-Z0-9]/g, '').split('').filter(Boolean)));
    const fds = fRaw.split(/[,;\n]+/).map(s => s.trim()).filter(Boolean).map(rule => {
      const parts = rule.split(/->|→/);
      if (parts.length !== 2) return null;
      return {
        lhs: parts[0].replace(/[^A-Z0-9]/g, '').split('').filter(Boolean),
        rhs: parts[1].replace(/[^A-Z0-9]/g, '').split('').filter(Boolean),
        raw: `${parts[0].trim()} → ${parts[1].trim()}`
      };
    }).filter(Boolean);

    const cur = new Set(xRaw.replace(/[^A-Z0-9]/g, '').split('').filter(Boolean));
    const steps = [`Khởi tạo: X⁽⁰⁾ = { ${Array.from(cur).join(', ')} }`];
    let changed = true;
    let stepIdx = 1;
    while (changed) {
      changed = false;
      for (const fd of fds) {
        if (fd.lhs.every(a => cur.has(a))) {
          const added = fd.rhs.filter(b => !cur.has(b));
          if (added.length) {
            added.forEach(b => cur.add(b));
            steps.push(`Bước ${stepIdx++}: Áp dụng [${fd.raw}] (vì {${fd.lhs.join(',')}} ⊆ X)  ⇒  Thêm {${added.join(', ')}}  ⇒  X = { ${Array.from(cur).join(', ')} }`);
            changed = true;
          }
        }
      }
    }

    const isSuperKey = U.length > 0 && U.every(a => cur.has(a));
    // Source attributes (never on RHS)
    const allRhs = new Set(fds.flatMap(fd => fd.rhs));
    const sourceAttrs = U.filter(a => !allRhs.has(a));

    out.innerHTML = `
      <div class="p-3.5 rounded-xl bg-slate-900 text-emerald-300 font-mono text-xs space-y-1.5">
        ${steps.map(s => `<div>• ${s}</div>`).join('')}
        <div class="pt-2 border-t border-slate-700 text-amber-300 font-bold">
          ⇒ Kết quả Bao đóng (${xRaw})⁺ = { ${Array.from(cur).join(', ')} }
        </div>
      </div>
      <div class="mt-2.5 p-3 rounded-xl border text-xs font-semibold ${isSuperKey ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-amber-50 border-amber-300 text-amber-900'}">
        ${isSuperKey
          ? `✅ Vì (${xRaw})⁺ chứa đủ toàn bộ U = {${U.join(', ')}} nên <strong>${xRaw} LÀ MỘT SIÊU KHÓA</strong> của lược đồ!`
          : `ℹ️ (${xRaw})⁺ chưa phủ hết U (còn thiếu: <strong>${U.filter(a => !cur.has(a)).join(', ')}</strong>) nên <strong>${xRaw} KHÔNG PHẢI là siêu khóa</strong>.`}
        <div class="mt-1 text-slate-600 font-normal">💡 Gợi ý tìm Khóa: Tập thuộc tính nguồn (không xuất hiện ở vế phải) là <code>N = { ${sourceAttrs.join(', ') || '∅'} }</code>.</div>
      </div>
    `;
  };

  // ==========================================================================
  // CH2 - SIM 2.3: NORMALIZATION SURGERY (UNF -> 1NF -> 2NF -> 3NF)
  // ==========================================================================
  let c2NormStep = 0;
  const c2NormStages = [
    {
      badge: 'UNF (Chưa chuẩn)',
      title: 'Bảng gốc gộp chung: Ô chứa nhiều sản phẩm (đa trị)',
      issue: '⚠️ Vi phạm 1NF: Cột SanPham nhồi nhiều mặt hàng trong cùng 1 ô → Không thể tính tổng tiền hay thống kê theo mã sản phẩm!',
      tables: [
        { name: 'DONHANG_UNF', cols: ['SoHD', 'MaKH', 'TenKH', 'SanPham_SoLuong'], rows: [['HD01', 'KH01', 'Lê An', 'Chuột (2), Bàn phím (1)'], ['HD02', 'KH01', 'Lê An', 'Màn hình (1)']] }
      ]
    },
    {
      badge: '1NF (Dạng chuẩn 1)',
      title: 'Tách mỗi mặt hàng 1 dòng → Mọi ô đều chứa giá trị đơn!',
      issue: '⚠️ Đã đạt 1NF (Khóa chính tổ hợp: SoHD + MaSP), NHƯNG vi phạm 2NF: TenSP chỉ phụ thuộc vào MaSP (1 phần khóa), còn MaKH & TenKH chỉ phụ thuộc vào SoHD!',
      tables: [
        { name: 'DONHANG_1NF  (PK: SoHD, MaSP)', cols: ['SoHD (PK)', 'MaSP (PK)', 'MaKH', 'TenKH', 'TenSP', 'SoLuong'],
          rows: [['HD01', 'SP01', 'KH01', 'Lê An', 'Chuột quang', '2'], ['HD01', 'SP02', 'KH01', 'Lê An', 'Bàn phím cơ', '1'], ['HD02', 'SP03', 'KH01', 'Lê An', 'Màn hình 24"', '1']] }
      ]
    },
    {
      badge: '2NF (Dạng chuẩn 2)',
      title: 'Khử phụ thuộc bộ phận → Tách riêng SANPHAM và HOADON',
      issue: '⚠️ Đã đạt 2NF, NHƯNG bảng HOADON vẫn vi phạm 3NF do phụ thuộc bắc cầu: SoHD → MaKH → TenKH (Lê An vẫn bị lưu lặp lại ở mọi hóa đơn của KH01!).',
      tables: [
        { name: 'HOADON (PK: SoHD) – Còn bắc cầu!', cols: ['SoHD (PK)', 'MaKH', 'TenKH (Bắc cầu!)'], rows: [['HD01', 'KH01', 'Lê An'], ['HD02', 'KH01', 'Lê An']] },
        { name: 'SANPHAM (PK: MaSP)', cols: ['MaSP (PK)', 'TenSP'], rows: [['SP01', 'Chuột quang'], ['SP02', 'Bàn phím cơ'], ['SP03', 'Màn hình 24"']] },
        { name: 'CHITIET_HD (PK: SoHD, MaSP)', cols: ['SoHD (PK,FK)', 'MaSP (PK,FK)', 'SoLuong'], rows: [['HD01', 'SP01', '2'], ['HD01', 'SP02', '1'], ['HD02', 'SP03', '1']] }
      ]
    },
    {
      badge: '3NF (Dạng chuẩn 3 – Chuẩn thiết kế!)',
      title: 'Khử phụ thuộc bắc cầu → Tách bảng KHACHHANG độc lập!',
      isClean: true,
      issue: '✅ ĐẠT CHUẨN 3NF HOÀN HẢO: Không còn dư thừa dữ liệu! Đổi tên KH01 chỉ sửa đúng 1 dòng trong KHACHHANG; xóa hóa đơn không làm mất danh mục Khách hàng hay Sản phẩm.',
      tables: [
        { name: 'KHACHHANG (3NF)', cols: ['MaKH (PK)', 'TenKH'], rows: [['KH01', 'Lê An']] },
        { name: 'HOADON (3NF)', cols: ['SoHD (PK)', 'MaKH (FK)'], rows: [['HD01', 'KH01'], ['HD02', 'KH01']] },
        { name: 'SANPHAM (3NF)', cols: ['MaSP (PK)', 'TenSP'], rows: [['SP01', 'Chuột quang'], ['SP02', 'Bàn phím cơ'], ['SP03', 'Màn hình 24"']] },
        { name: 'CHITIET_HD (3NF)', cols: ['SoHD (PK,FK)', 'MaSP (PK,FK)', 'SoLuong'], rows: [['HD01', 'SP01', '2'], ['HD01', 'SP02', '1'], ['HD02', 'SP03', '1']] }
      ]
    }
  ];

  window.c2SetNorm = function (idx) {
    c2NormStep = idx;
    renderC2Sim3();
  };

  function renderC2Sim3() {
    const el = document.getElementById('c2-sim3');
    if (!el) return;
    const st = c2NormStages[c2NormStep];
    el.innerHTML = `
      <div class="flex flex-wrap gap-2 pb-3 border-b border-slate-200">
        ${c2NormStages.map((s, idx) => `
          <button onclick="c2SetNorm(${idx})" class="px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
            c2NormStep === idx ? 'bg-navy text-white shadow' : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
          }">${idx + 1}. ${s.badge}</button>
        `).join('')}
      </div>
      <div class="mt-3 font-bold text-navy text-xs">${st.title}</div>
      <div class="mt-1.5 p-3 rounded-xl border text-xs ${st.isClean ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-amber-50 border-amber-300 text-amber-900'}">${st.issue}</div>
      <div class="grid md:grid-cols-2 gap-3 mt-3">
        ${st.tables.map(t => `
          <div class="rounded-xl overflow-hidden border border-slate-300 bg-white">
            <div class="px-3 py-1.5 text-xs font-bold text-white ${st.isClean ? 'bg-teal-700' : 'bg-navy'}">${t.name}</div>
            <table class="w-full text-xs">
              <thead><tr class="bg-slate-100 border-b">${t.cols.map(c => `<th class="px-2.5 py-1 text-left text-navy">${c}</th>`).join('')}</tr></thead>
              <tbody>${t.rows.map(r => `<tr class="border-b border-slate-100">${r.map(v => `<td class="px-2.5 py-1 font-mono">${v}</td>`).join('')}</tr>`).join('')}</tbody>
            </table>
          </div>
        `).join('')}
      </div>
    `;
  }

  // ==========================================================================
  // CH3 - SIM 3.1: SQL SELECT EXECUTION PIPELINE ANIMATOR
  // ==========================================================================
  let c3PipeStep = 0;
  const c3PipeData = [
    {
      clause: '1. FROM DANGKY',
      desc: 'SQL Server nạp toàn bộ 5 dòng thô từ bảng DANGKY vào bộ nhớ làm việc.',
      headers: ['MaSV', 'MaMH', 'HocKy', 'DiemTK'],
      rows: [
        { v: ['25SV01', 'CSDL', 'HK2', '8.5'], state: 'keep' },
        { v: ['25SV01', 'LTC',  'HK2', '7.5'], state: 'keep' },
        { v: ['25SV02', 'CSDL', 'HK2', '9.0'], state: 'keep' },
        { v: ['25SV03', 'CSDL', 'HK1', '4.0'], state: 'keep' },
        { v: ['25SV03', 'LTC',  'HK2', '6.0'], state: 'keep' }
      ]
    },
    {
      clause: '2. WHERE HocKy = \'HK2\'',
      desc: 'Lọc từng dòng thô: Dòng của 25SV03 ở HK1 không thỏa điều kiện nên bị loại bỏ ngay trước khi gom nhóm!',
      headers: ['MaSV', 'MaMH', 'HocKy', 'DiemTK'],
      rows: [
        { v: ['25SV01', 'CSDL', 'HK2', '8.5'], state: 'keep' },
        { v: ['25SV01', 'LTC',  'HK2', '7.5'], state: 'keep' },
        { v: ['25SV02', 'CSDL', 'HK2', '9.0'], state: 'keep' },
        { v: ['25SV03', 'CSDL', 'HK1', '4.0'], state: 'drop' },
        { v: ['25SV03', 'LTC',  'HK2', '6.0'], state: 'keep' }
      ]
    },
    {
      clause: '3. GROUP BY MaSV',
      desc: 'Gom các dòng còn lại có cùng MaSV lại thành từng nhóm và tính AVG(DiemTK) cho mỗi nhóm.',
      headers: ['Nhóm MaSV', 'Các điểm thành phần', 'AVG(DiemTK)'],
      rows: [
        { v: ['25SV01', '[8.5, 7.5]', '8.0'], state: 'keep' },
        { v: ['25SV02', '[9.0]',      '9.0'], state: 'keep' },
        { v: ['25SV03', '[6.0]',      '6.0'], state: 'keep' }
      ]
    },
    {
      clause: '4. HAVING AVG(DiemTK) >= 8.0',
      desc: 'Lọc trên kết quả nhóm gộp: Nhóm 25SV03 có ĐTB = 6.0 < 8.0 nên bị loại ở bước HAVING!',
      headers: ['Nhóm MaSV', 'Các điểm thành phần', 'AVG(DiemTK)'],
      rows: [
        { v: ['25SV01', '[8.5, 7.5]', '8.0'], state: 'keep' },
        { v: ['25SV02', '[9.0]',      '9.0'], state: 'keep' },
        { v: ['25SV03', '[6.0]',      '6.0'], state: 'drop' }
      ]
    },
    {
      clause: '5. SELECT MaSV, AVG(DiemTK) AS DiemTB  →  6. ORDER BY DiemTB DESC',
      desc: 'Trích xuất đúng các cột yêu cầu, gắn bí danh DiemTB và sắp xếp giảm dần (9.0 đứng trước 8.0)!',
      headers: ['MaSV', 'DiemTB (Sắp xếp DESC ↓)'],
      rows: [
        { v: ['25SV02', '9.0'], state: 'win' },
        { v: ['25SV01', '8.0'], state: 'win' }
      ]
    }
  ];

  window.c3SetPipe = function (idx) {
    c3PipeStep = idx;
    renderC3Sim1();
  };

  function renderC3Sim1() {
    const el = document.getElementById('c3-sim1');
    if (!el) return;
    const st = c3PipeData[c3PipeStep];
    el.innerHTML = `
      <div class="p-3 rounded-xl bg-slate-900 text-emerald-300 font-mono text-xs mb-3">
        SELECT MaSV, AVG(DiemTK) AS DiemTB FROM DANGKY WHERE HocKy = 'HK2' GROUP BY MaSV HAVING AVG(DiemTK) &gt;= 8.0 ORDER BY DiemTB DESC;
      </div>
      <div class="flex flex-wrap gap-1.5 pb-3 border-b border-slate-200">
        ${c3PipeData.map((s, i) => `
          <button onclick="c3SetPipe(${i})" class="px-3 py-1.5 rounded-lg text-xs font-bold transition ${
            c3PipeStep === i ? 'bg-blue-600 text-white shadow' : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
          }">${s.clause.split(' ').slice(0, 2).join(' ')}</button>
        `).join('')}
      </div>
      <div class="mt-2.5 p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs text-navy">
        <strong>Đang chạy [${st.clause}]:</strong> ${st.desc}
      </div>
      <div class="mt-3 rounded-xl overflow-hidden border border-slate-200 bg-white">
        <table class="w-full text-xs">
          <thead><tr class="bg-navy text-white">${st.headers.map(h => `<th class="px-3 py-2 text-left">${h}</th>`).join('')}</tr></thead>
          <tbody>
            ${st.rows.map(r => `
              <tr class="border-b transition ${r.state === 'drop' ? 'bg-red-50 text-red-400 line-through opacity-60' : r.state === 'win' ? 'bg-emerald-50 font-bold text-emerald-900' : ''}">
                ${r.v.map(c => `<td class="px-3 py-1.5 font-mono">${c}</td>`).join('')}
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  // ==========================================================================
  // CH3 - SIM 3.2: INTERACTIVE VISUAL JOIN WORKBENCH
  // ==========================================================================
  let c3JoinType = 'INNER';
  const joinSV = [
    { MaSV: '25SV01', HoTen: 'Nguyễn An', MaLop: '25TH2' },
    { MaSV: '25SV04', HoTen: 'Phạm Dũng', MaLop: '25TH1' },
    { MaSV: '25SV05', HoTen: 'Võ Hoàng Em', MaLop: null }
  ];
  const joinLop = [
    { MaLop: '25TH1', TenLop: 'ĐH Tin học K25A' },
    { MaLop: '25TH2', TenLop: 'ĐH Tin học K25B' },
    { MaLop: '25KT1', TenLop: 'ĐH Kế toán K25 (Chưa có SV)' }
  ];

  window.c3SetJoin = function (t) {
    c3JoinType = t;
    renderC3Sim2();
  };

  function renderC3Sim2() {
    const el = document.getElementById('c3-sim2');
    if (!el) return;

    let res = [];
    if (c3JoinType === 'INNER' || c3JoinType === 'LEFT' || c3JoinType === 'FULL') {
      for (const s of joinSV) {
        const l = joinLop.find(x => x.MaLop === s.MaLop);
        if (l) res.push({ MaSV: s.MaSV, HoTen: s.HoTen, svLop: s.MaLop, lLop: l.MaLop, TenLop: l.TenLop, tag: 'match' });
        else if (c3JoinType !== 'INNER') res.push({ MaSV: s.MaSV, HoTen: s.HoTen, svLop: 'NULL', lLop: 'NULL', TenLop: 'NULL', tag: 'leftnull' });
      }
    }
    if (c3JoinType === 'RIGHT') {
      for (const l of joinLop) {
        const s = joinSV.find(x => x.MaLop === l.MaLop);
        if (s) res.push({ MaSV: s.MaSV, HoTen: s.HoTen, svLop: s.MaLop, lLop: l.MaLop, TenLop: l.TenLop, tag: 'match' });
        else res.push({ MaSV: 'NULL', HoTen: 'NULL', svLop: 'NULL', lLop: l.MaLop, TenLop: l.TenLop, tag: 'rightnull' });
      }
    }
    if (c3JoinType === 'FULL') {
      for (const l of joinLop) {
        if (!joinSV.some(s => s.MaLop === l.MaLop)) {
          res.push({ MaSV: 'NULL', HoTen: 'NULL', svLop: 'NULL', lLop: l.MaLop, TenLop: l.TenLop, tag: 'rightnull' });
        }
      }
    }

    el.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
        <div class="flex flex-wrap gap-1.5 text-xs font-bold">
          ${['INNER', 'LEFT', 'RIGHT', 'FULL'].map(t => `
            <button onclick="c3SetJoin('${t}')" class="px-3.5 py-1.5 rounded-lg transition ${c3JoinType === t ? 'bg-teal-600 text-white shadow' : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'}">
              ${t} JOIN
            </button>
          `).join('')}
        </div>
        <span class="text-xs font-mono text-slate-600">FROM SINHVIEN sv <strong>${c3JoinType} JOIN</strong> LOP l ON sv.MaLop = l.MaLop</span>
      </div>

      <div class="grid md:grid-cols-2 gap-3 mt-3 text-xs">
        <div class="p-2.5 rounded-xl bg-white border border-slate-200">
          <div class="font-bold text-blue-800 mb-1">Bảng trái: SINHVIEN (chú ý 25SV05 chưa có lớp!)</div>
          <div class="font-mono space-y-0.5 text-[11px]">
            <div>25SV01 | Nguyễn An   | 25TH2</div>
            <div>25SV04 | Phạm Dũng   | 25TH1</div>
            <div class="text-amber-700 font-bold">25SV05 | Võ Hoàng Em | NULL</div>
          </div>
        </div>
        <div class="p-2.5 rounded-xl bg-white border border-slate-200">
          <div class="font-bold text-teal-800 mb-1">Bảng phải: LOP (chú ý 25KT1 chưa có sinh viên!)</div>
          <div class="font-mono space-y-0.5 text-[11px]">
            <div>25TH1 | ĐH Tin học K25A</div>
            <div>25TH2 | ĐH Tin học K25B</div>
            <div class="text-purple-700 font-bold">25KT1 | ĐH Kế toán K25</div>
          </div>
        </div>
      </div>

      <div class="mt-3 rounded-xl overflow-hidden border border-slate-300 bg-white">
        <div class="px-3 py-1.5 bg-navy text-white text-xs font-bold">Kết quả trả về của ${c3JoinType} JOIN (${res.length} dòng)</div>
        <table class="w-full text-xs">
          <thead><tr class="bg-slate-100 border-b"><th class="px-2.5 py-1.5 text-left">sv.MaSV</th><th class="px-2.5 py-1.5 text-left">sv.HoTen</th><th class="px-2.5 py-1.5 text-left">l.MaLop</th><th class="px-2.5 py-1.5 text-left">l.TenLop</th></tr></thead>
          <tbody>
            ${res.map(r => `
              <tr class="border-b ${r.tag === 'match' ? 'bg-emerald-50/60' : 'bg-amber-50 font-semibold'}">
                <td class="px-2.5 py-1.5 font-mono ${r.MaSV === 'NULL' ? 'text-red-600 font-bold' : ''}">${r.MaSV}</td>
                <td class="px-2.5 py-1.5 ${r.HoTen === 'NULL' ? 'text-red-600 font-mono font-bold' : ''}">${r.HoTen}</td>
                <td class="px-2.5 py-1.5 font-mono ${r.lLop === 'NULL' ? 'text-red-600 font-bold' : ''}">${r.lLop}</td>
                <td class="px-2.5 py-1.5 ${r.TenLop === 'NULL' ? 'text-red-600 font-mono font-bold' : ''}">${r.TenLop}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  // ==========================================================================
  // CH4 - SIM 4.1: INTEGRITY CONSTRAINTS SHIELD & CASCADE SIMULATOR
  // ==========================================================================
  const c4State = {
    cascade: false,
    lops: ['25TH1', '25TH2'],
    svs: [
      { MaSV: '25SV01', HoTen: 'Nguyễn An', MaLop: '25TH2', Diem: 8.5 },
      { MaSV: '25SV02', HoTen: 'Trần Bình', MaLop: '25TH2', Diem: 9.0 }
    ],
    msg: '💡 Bấm thử các thao tác Thêm / Xóa bên dưới để xem SQL Server bảo vệ toàn vẹn dữ liệu như thế nào!',
    ok: true
  };

  window.c4ToggleCascade = function () {
    c4State.cascade = !c4State.cascade;
    c4State.msg = c4State.cascade
      ? '⚙️ Đã bật chế độ ON DELETE CASCADE trên khóa ngoại MaLop!'
      : '⚙️ Đã chuyển về chế độ mặc định ON DELETE NO ACTION (chặn xóa lớp đang có SV).';
    c4State.ok = true;
    renderC4Sim1();
  };

  window.c4Action = function (type) {
    if (type === 'reset') {
      c4State.lops = ['25TH1', '25TH2'];
      c4State.svs = [
        { MaSV: '25SV01', HoTen: 'Nguyễn An', MaLop: '25TH2', Diem: 8.5 },
        { MaSV: '25SV02', HoTen: 'Trần Bình', MaLop: '25TH2', Diem: 9.0 }
      ];
      c4State.msg = 'Đã khôi phục dữ liệu mẫu ban đầu.';
      c4State.ok = true;
    } else if (type === 'dup_pk') {
      c4State.ok = false;
      c4State.msg = '🛑 CHẶN BỞI PRIMARY KEY: Violation of PRIMARY KEY constraint! Mã SV "25SV01" đã tồn tại trong bảng SINHVIEN!';
    } else if (type === 'bad_fk') {
      c4State.ok = false;
      c4State.msg = '🛑 CHẶN BỞI FOREIGN KEY: The INSERT statement conflicted with the FOREIGN KEY constraint! Mã lớp "99XYZ" không tồn tại trong bảng cha LOP!';
    } else if (type === 'bad_check') {
      c4State.ok = false;
      c4State.msg = '🛑 CHẶN BỞI CHECK CONSTRAINT: Điểm = 12.5 vi phạm điều kiện CHECK (Diem BETWEEN 0 AND 10)!';
    } else if (type === 'del_lop') {
      if (!c4State.lops.includes('25TH2')) {
        c4State.msg = 'Lớp 25TH2 đã bị xóa trước đó. Bấm "Đặt lại" để thử tiếp!';
        c4State.ok = false;
      } else if (!c4State.cascade) {
        c4State.ok = false;
        c4State.msg = '🛑 CHẶN XÓA (ON DELETE NO ACTION): Không thể xóa lớp "25TH2" vì đang có 2 sinh viên tham chiếu tới! 👉 Hãy thử bật nút "ON DELETE CASCADE" rồi bấm xóa lại xem!';
      } else {
        c4State.lops = c4State.lops.filter(l => l !== '25TH2');
        c4State.svs = c4State.svs.filter(s => s.MaLop !== '25TH2');
        c4State.ok = true;
        c4State.msg = '⚡ ON DELETE CASCADE ĐÃ KÍCH HOẠT: Xóa lớp "25TH2" ở bảng cha LOP → SQL Server tự động xóa dây chuyền cả 2 sinh viên thuộc lớp 25TH2!';
      }
    }
    renderC4Sim1();
  };

  function renderC4Sim1() {
    const el = document.getElementById('c4-sim1');
    if (!el) return;
    el.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 text-xs">
        <div class="flex flex-wrap gap-1.5">
          <button onclick="c4Action('dup_pk')" class="px-2.5 py-1.5 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg">Thử INSERT trùng MaSV='25SV01'</button>
          <button onclick="c4Action('bad_fk')" class="px-2.5 py-1.5 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-lg">Thử INSERT MaLop='99XYZ' (Sai FK)</button>
          <button onclick="c4Action('bad_check')" class="px-2.5 py-1.5 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-lg">Thử INSERT Điểm = 12.5 (Sai CHECK)</button>
          <button onclick="c4Action('del_lop')" class="px-2.5 py-1.5 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg">Thử DELETE Lớp '25TH2'</button>
          <button onclick="c4Action('reset')" class="px-2.5 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold rounded-lg">↺ Đặt lại</button>
        </div>
        <button onclick="c4ToggleCascade()" class="px-3 py-1.5 rounded-lg font-bold border transition ${c4State.cascade ? 'bg-teal-600 text-white border-teal-700' : 'bg-white text-slate-700 border-slate-300'}">
          FK Mode: ${c4State.cascade ? 'ON DELETE CASCADE' : 'NO ACTION (Mặc định)'}
        </button>
      </div>

      <div class="grid md:grid-cols-2 gap-3 mt-3 text-xs">
        <div class="p-3 rounded-xl bg-white border border-slate-200">
          <div class="font-bold text-navy mb-1">Bảng cha: LOP (MaLop PK)</div>
          <div class="flex gap-2">${c4State.lops.map(l => `<span class="px-3 py-1 rounded bg-blue-100 text-navy font-mono font-bold">${l}</span>`).join('')}</div>
        </div>
        <div class="p-3 rounded-xl bg-white border border-slate-200">
          <div class="font-bold text-navy mb-1">Bảng con: SINHVIEN (${c4State.svs.length} dòng)</div>
          ${c4State.svs.length ? c4State.svs.map(s => `<div class="font-mono">${s.MaSV} | ${s.HoTen} | FK:${s.MaLop} | Điểm:${s.Diem}</div>`).join('') : '<div class="text-red-600 italic">Đã bị xóa dây chuyền (0 dòng)!</div>'}
        </div>
      </div>

      <div class="mt-3 p-3.5 rounded-xl border text-xs font-medium ${c4State.ok ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : 'bg-red-50 border-red-300 text-red-900'}">${c4State.msg}</div>
    `;
  }

  // ==========================================================================
  // CH4 - SIM 4.2: TRIGGER VIRTUAL TABLES (inserted & deleted) INSPECTOR
  // ==========================================================================
  let c4TrigMode = 'update';
  window.c4SetTrig = function (m) {
    c4TrigMode = m;
    renderC4Sim2();
  };

  function renderC4Sim2() {
    const el = document.getElementById('c4-sim2');
    if (!el) return;
    const map = {
      insert: {
        sql: "INSERT INTO DANGKY(MaSV, MaMH, DiemTK) VALUES ('25SV01', 'D101CD4', 8.5);",
        ins: "[ { MaSV: '25SV01', MaMH: 'D101CD4', DiemTK: 8.5 } ]",
        del: "∅ (Rỗng – vì là dòng mới tinh, chưa có dữ liệu cũ)",
        note: "Trigger đọc bảng [inserted] để kiểm tra điều kiện hoặc tự động cộng tổng số tín chỉ đăng ký."
      },
      update: {
        sql: "UPDATE DANGKY SET DiemTK = 9.2 WHERE MaSV = '25SV01' AND MaMH = 'D101CD4'; -- (Điểm cũ đang là 8.5)",
        ins: "[ { MaSV: '25SV01', MaMH: 'D101CD4', DiemTK: 9.2 } ]  ← Giá trị MỚI sau khi sửa",
        del: "[ { MaSV: '25SV01', MaMH: 'D101CD4', DiemTK: 8.5 } ]  ← Giá trị CŨ trước khi sửa",
        note: "Lệnh UPDATE thực chất là Xóa cũ + Chèn mới: Cả 2 bảng [deleted] và [inserted] đều có dữ liệu để so sánh chênh lệch!"
      },
      delete: {
        sql: "DELETE FROM DANGKY WHERE MaSV = '25SV01' AND MaMH = 'D101CD4';",
        ins: "∅ (Rỗng – không có dòng mới nào được thêm)",
        del: "[ { MaSV: '25SV01', MaMH: 'D101CD4', DiemTK: 8.5 } ]  ← Dòng vừa bị xóa",
        note: "Trigger đọc bảng [deleted] để ghi nhật ký Audit Log xem ai vừa xóa điểm của sinh viên!"
      }
    };
    const cur = map[c4TrigMode];
    el.innerHTML = `
      <div class="flex flex-wrap gap-2 pb-3 border-b border-slate-200 text-xs font-bold">
        <button onclick="c4SetTrig('insert')" class="px-3.5 py-1.5 rounded-lg ${c4TrigMode === 'insert' ? 'bg-emerald-600 text-white shadow' : 'bg-white border text-slate-700'}">1. Khi chạy INSERT</button>
        <button onclick="c4SetTrig('update')" class="px-3.5 py-1.5 rounded-lg ${c4TrigMode === 'update' ? 'bg-blue-600 text-white shadow' : 'bg-white border text-slate-700'}">2. Khi chạy UPDATE</button>
        <button onclick="c4SetTrig('delete')" class="px-3.5 py-1.5 rounded-lg ${c4TrigMode === 'delete' ? 'bg-red-600 text-white shadow' : 'bg-white border text-slate-700'}">3. Khi chạy DELETE</button>
      </div>
      <div class="mt-3 p-2.5 rounded-xl bg-slate-900 text-amber-300 font-mono text-xs">${cur.sql}</div>
      <div class="grid md:grid-cols-2 gap-3 mt-3 text-xs">
        <div class="p-3.5 rounded-xl border-2 border-emerald-400 bg-emerald-50/50">
          <div class="font-extrabold text-emerald-900">📥 Bảng ảo [inserted] trong RAM</div>
          <div class="font-mono mt-1.5 text-slate-800">${cur.ins}</div>
        </div>
        <div class="p-3.5 rounded-xl border-2 border-rose-400 bg-rose-50/50">
          <div class="font-extrabold text-rose-900">📤 Bảng ảo [deleted] trong RAM</div>
          <div class="font-mono mt-1.5 text-slate-800">${cur.del}</div>
        </div>
      </div>
      <div class="mt-2.5 p-3 rounded-xl bg-blue-50 text-navy text-xs font-medium">💡 ${cur.note}</div>
    `;
  }

  // ==========================================================================
  // CH5 - SIM 5.1: SQL SERVER PERMISSIONS MATRIX (GRANT / DENY / REVOKE)
  // ==========================================================================
  // Role perm + explicit user perm demonstrating DENY overrides GRANT!
  const c5Perms = {
    SELECT: { role: 'GRANT', user: 'NONE' },
    UPDATE: { role: 'GRANT', user: 'NONE' },
    DELETE: { role: 'GRANT', user: 'DENY' }
  };
  let c5TestOut = '💡 Thử bấm chạy các lệnh SQL dưới quyền tài khoản [gv_minh] (thuộc nhóm Role_GiangVien) để kiểm chứng quy tắc DENY thắng GRANT!';

  window.c5Cycle = function (op, target) {
    const order = ['NONE', 'GRANT', 'DENY'];
    const cur = c5Perms[op][target];
    c5Perms[op][target] = order[(order.indexOf(cur) + 1) % order.length];
    renderC5Sim1();
  };

  window.c5TryOp = function (op) {
    const p = c5Perms[op];
    if (p.role === 'DENY' || p.user === 'DENY') {
      c5TestOut = `🛑 LỆNH ${op} BỊ TỪ CHỐI (Msg 229): Dù có được GRANT ở nơi khác nhưng vì có lệnh <strong>DENY</strong> tường minh nên SQL Server chặn ngay lập tức!`;
    } else if (p.role === 'GRANT' || p.user === 'GRANT') {
      c5TestOut = `✅ LỆNH ${op} THÀNH CÔNG: Tài khoản [gv_minh] có quyền hợp lệ (từ ${p.user === 'GRANT' ? 'User trực tiếp' : 'Role_GiangVien'}) và không bị DENY!`;
    } else {
      c5TestOut = `⚠️ LỆNH ${op} BỊ TỪ CHỐI (Mặc định chưa cấp quyền): Chưa có lệnh GRANT nào cho thao tác ${op} (hoặc đã bị REVOKE)!`;
    }
    renderC5Sim1();
  };

  function renderC5Sim1() {
    const el = document.getElementById('c5-sim1');
    if (!el) return;
    const btnCls = (st) => st === 'GRANT' ? 'bg-emerald-600 text-white' : st === 'DENY' ? 'bg-red-600 text-white' : 'bg-slate-200 text-slate-700';
    const label = (st) => st === 'NONE' ? 'Chưa cấp (REVOKE)' : st;

    el.innerHTML = `
      <div class="text-xs text-slate-600 mb-2">Bấm vào các nút trạng thái để chuyển đổi vòng tròn: <code>GRANT</code> → <code>DENY</code> → <code>REVOKE (Chưa cấp)</code>:</div>
      <div class="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table class="w-full text-xs">
          <thead>
            <tr class="bg-navy text-white">
              <th class="px-3 py-2 text-left">Quyền trên bảng DANGKY</th>
              <th class="px-3 py-2 text-center">Quyền của nhóm [Role_GiangVien]</th>
              <th class="px-3 py-2 text-center">Quyền riêng của [gv_minh]</th>
              <th class="px-3 py-2 text-center">Hiệu lực thực tế</th>
              <th class="px-3 py-2 text-center">Kiểm thử</th>
            </tr>
          </thead>
          <tbody>
            ${['SELECT', 'UPDATE', 'DELETE'].map(op => {
              const p = c5Perms[op];
              const eff = (p.role === 'DENY' || p.user === 'DENY') ? '❌ BỊ CẤM (DENY)' : (p.role === 'GRANT' || p.user === 'GRANT') ? '✅ CHO PHÉP' : '🔒 CHẶN (Mặc định)';
              return `
                <tr class="border-b">
                  <td class="px-3 py-2 font-mono font-bold text-navy">${op}</td>
                  <td class="px-3 py-2 text-center"><button onclick="c5Cycle('${op}','role')" class="px-3 py-1 rounded-lg font-bold ${btnCls(p.role)}">${label(p.role)}</button></td>
                  <td class="px-3 py-2 text-center"><button onclick="c5Cycle('${op}','user')" class="px-3 py-1 rounded-lg font-bold ${btnCls(p.user)}">${label(p.user)}</button></td>
                  <td class="px-3 py-2 text-center font-bold">${eff}</td>
                  <td class="px-3 py-2 text-center"><button onclick="c5TryOp('${op}')" class="px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold">▶ Chạy thử ${op}</button></td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
      <div class="mt-3 p-3 rounded-xl bg-slate-900 text-amber-200 text-xs">${c5TestOut}</div>
    `;
  }

  // ==========================================================================
  // CH5 - SIM 5.2: INTERACTIVE RUBRIC 5 PROJECT CHECKLIST & ESTIMATOR
  // ==========================================================================
  const rubricItems = [
    { id: 'r1', pts: 1.0, text: 'I.1. Xây dựng & hoàn chỉnh đề cương Đồ án đúng thời hạn (Tuần 1–2)' },
    { id: 'r2', pts: 1.0, text: 'I.2. Báo cáo tiến độ Giữa kỳ & thực hiện yêu cầu GVHD đúng hạn (Tuần 6–7)' },
    { id: 'r3', pts: 1.0, text: 'I.3. Tinh thần hợp tác nhóm tốt, tiếp thu góp ý chỉnh sửa chuẩn hóa CSDL' },
    { id: 'r4', pts: 1.5, text: 'II.1. Báo cáo Word + Slide trình bày đúng quy định (bìa, mục lục, tài liệu tham khảo)' },
    { id: 'r5', pts: 1.5, text: 'II.2. Phân tích đúng nghiệp vụ thực tế, vẽ chuẩn Sơ đồ ER & Lược đồ quan hệ 3NF' },
    { id: 'r6', pts: 2.0, text: 'II.3. Demo chạy tốt trên SQL Server: Bảng, PK/FK/CHECK, Truy vấn JOIN/GROUP BY, Stored Procedure, View, Trigger & Phân quyền' },
    { id: 'r7', pts: 2.0, text: 'II.4. Trả lời tốt câu hỏi vấn đáp cá nhân, nêu rõ ưu/nhược điểm và hướng phát triển' }
  ];
  const rubricChecked = new Set(['r1']);

  window.c5ToggleRubric = function (id) {
    if (rubricChecked.has(id)) rubricChecked.delete(id);
    else rubricChecked.add(id);
    renderC5Sim2();
  };

  function renderC5Sim2() {
    const el = document.getElementById('c5-sim2');
    if (!el) return;
    const total = rubricItems.reduce((s, it) => s + (rubricChecked.has(it.id) ? it.pts : 0), 0);
    const pct = Math.round(total * 10);
    el.innerHTML = `
      <div class="flex items-center justify-between gap-3 mb-2">
        <span class="text-xs font-bold text-navy">Tích chọn các hạng mục nhóm bạn đã hoàn thành:</span>
        <span class="px-3 py-1 rounded-full bg-navy text-amber-300 text-xs font-extrabold">Điểm Đồ án ước tính: ${total.toFixed(1)} / 10.0 đ</span>
      </div>
      <div class="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden mb-3">
        <div class="h-full bg-teal-600 transition-all duration-300" style="width:${pct}%"></div>
      </div>
      <div class="space-y-1.5 text-xs">
        ${rubricItems.map(it => `
          <label class="flex items-center justify-between gap-3 p-2.5 rounded-xl border cursor-pointer transition ${rubricChecked.has(it.id) ? 'bg-emerald-50 border-emerald-300 font-semibold text-navy' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'}">
            <span class="flex items-center gap-2">
              <input type="checkbox" ${rubricChecked.has(it.id) ? 'checked' : ''} onchange="c5ToggleRubric('${it.id}')" class="accent-teal-600 w-4 h-4" />
              <span>${it.text}</span>
            </span>
            <span class="px-2 py-0.5 rounded bg-slate-100 font-mono text-navy font-bold shrink-0">+${it.pts.toFixed(1)}đ</span>
          </label>
        `).join('')}
      </div>
    `;
  }

  // Helper to jump straight into SQL Playground with a preloaded query
  window.tryInPlayground = function (sqlCode) {
    if (typeof window.switchTab === 'function') {
      window.switchTab('sql');
      const inp = document.getElementById('sqlInput');
      if (inp) {
        inp.value = sqlCode;
        if (typeof window.runSqlQuery === 'function') window.runSqlQuery();
      }
    }
  };

  function bootCh2To5() {
    renderC2Sim1();
    c2LoadPreset(0);
    renderC2Sim3();
    renderC3Sim1();
    renderC3Sim2();
    renderC4Sim1();
    renderC4Sim2();
    renderC5Sim1();
    renderC5Sim2();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootCh2To5);
  } else {
    bootCh2To5();
  }
})();
