// ============================================================================
// INTERACTIVE VISUAL SIMULATIONS FOR CHAPTER 1 - DATABASE SYSTEMS (D101CD4)
// 5 Interactive Pedagogical Widgets (zyBooks / Brilliant / ERDPlus style)
// ============================================================================

(function () {
  'use strict';

  // ==========================================================================
  // SIMULATOR 1: FILE-BASED REDUNDANCY vs. DBMS CONSISTENCY (Section 1.1.5)
  // ==========================================================================
  const sim1State = {
    mode: 'file', // 'file' | 'dbms'
    dtLop: 'TIN01', ktLop: 'TIN01', tvLop: 'TIN01',
    dtSdt: '0901.234.567', ktSdt: '0901.234.567', tvSdt: '0901.234.567',
    dbLop: 'TIN01', dbSdt: '0901.234.567',
    lastAction: ''
  };

  window.sim1SetMode = function (mode) {
    sim1State.mode = mode;
    sim1Reset(false);
    renderSim1();
  };

  window.sim1Update = function (field) {
    if (field === 'lop') {
      if (sim1State.mode === 'file') {
        sim1State.dtLop = 'TIN02';
        sim1State.lastAction = 'Đã đổi Lớp của SV001 sang TIN02 tại phần mềm Phòng Đào tạo (2 file phòng ban khác KHÔNG tự cập nhật!).';
      } else {
        sim1State.dbLop = 'TIN02';
        sim1State.lastAction = 'Đã cập nhật MaLop = "TIN02" tại bảng SINHVIEN tập trung → Cả 3 phòng ban tự động thấy dữ liệu mới tức thì!';
      }
    } else if (field === 'sdt') {
      if (sim1State.mode === 'file') {
        sim1State.ktSdt = '0988.999.111';
        sim1State.lastAction = 'Sinh viên báo đổi SĐT mới tại Phòng Kế toán → Phòng Đào tạo và Thư viện vẫn lưu số cũ!';
      } else {
        sim1State.dbSdt = '0988.999.111';
        sim1State.lastAction = 'Đã cập nhật SĐT mới trong CSDL tập trung → Nhất quán 100% trên toàn hệ thống!';
      }
    }
    renderSim1();
  };

  window.sim1Reset = function (rerender = true) {
    sim1State.dtLop = sim1State.ktLop = sim1State.tvLop = 'TIN01';
    sim1State.dtSdt = sim1State.ktSdt = sim1State.tvSdt = '0901.234.567';
    sim1State.dbLop = 'TIN01';
    sim1State.dbSdt = '0901.234.567';
    sim1State.lastAction = '';
    if (rerender) renderSim1();
  };

  function renderSim1() {
    const el = document.getElementById('sim1-root');
    if (!el) return;
    const isFile = sim1State.mode === 'file';
    const hasConflict = isFile && (
      sim1State.dtLop !== sim1State.ktLop || sim1State.dtLop !== sim1State.tvLop ||
      sim1State.dtSdt !== sim1State.ktSdt || sim1State.ktSdt !== sim1State.tvSdt
    );

    const lopDT = isFile ? sim1State.dtLop : sim1State.dbLop;
    const lopKT = isFile ? sim1State.ktLop : sim1State.dbLop;
    const lopTV = isFile ? sim1State.tvLop : sim1State.dbLop;

    const sdtDT = isFile ? sim1State.dtSdt : sim1State.dbSdt;
    const sdtKT = isFile ? sim1State.ktSdt : sim1State.dbSdt;
    const sdtTV = isFile ? sim1State.tvSdt : sim1State.dbSdt;

    const badgeCell = (val, refVal) => {
      if (!isFile && (val !== 'TIN01' && val !== '0901.234.567')) {
        return `<span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold ring-2 ring-emerald-400 transition-all">${val}</span>`;
      }
      if (isFile && val !== refVal) {
        return `<span class="px-2 py-0.5 rounded bg-red-100 text-red-700 font-bold ring-2 ring-red-400 animate-pulse">${val} ≠ ${refVal}</span>`;
      }
      if (isFile && hasConflict) {
        return `<span class="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-bold">${val}</span>`;
      }
      return `<span class="font-mono font-semibold text-slate-800">${val}</span>`;
    };

    const refLop = sim1State.dtLop;
    const refSdt = sim1State.ktSdt !== '0901.234.567' ? sim1State.ktSdt : sim1State.dtSdt;

    el.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
        <div class="inline-flex rounded-xl bg-slate-200 p-1">
          <button onclick="sim1SetMode('file')" class="px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${isFile ? 'bg-red-600 text-white shadow' : 'text-slate-700 hover:bg-slate-300'}">
            A. Hệ tập tin truyền thống (Rời rạc)
          </button>
          <button onclick="sim1SetMode('dbms')" class="px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${!isFile ? 'bg-teal-600 text-white shadow' : 'text-slate-700 hover:bg-slate-300'}">
            B. Hệ quản trị CSDL – SQL Server (Tập trung)
          </button>
        </div>
        <div class="flex flex-wrap gap-1.5 text-xs">
          <button onclick="sim1Update('lop')" class="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-sm transition">
            ✏ Đổi Lớp → TIN02 (tại P. Đào tạo)
          </button>
          <button onclick="sim1Update('sdt')" class="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-sm transition">
            📞 Đổi SĐT mới (tại P. Kế toán)
          </button>
          <button onclick="sim1Reset()" class="px-2.5 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold rounded-lg transition">↺ Đặt lại</button>
        </div>
      </div>

      <div class="grid md:grid-cols-3 gap-3 mt-3 text-xs">
        <div class="p-3.5 rounded-xl border-2 transition-all ${hasConflict ? 'border-amber-400 bg-amber-50/40' : 'border-slate-200 bg-white'}">
          <div class="font-bold text-navy flex justify-between">
            <span>🏢 Phòng Đào tạo</span>
            <span class="text-[11px] font-mono text-slate-500">${isFile ? 'File_DaoTao.dat' : 'SELECT ← SQL Server'}</span>
          </div>
          <div class="mt-2 space-y-1.5 border-t pt-2">
            <div>Mã SV: <strong>SV001</strong> (Nguyễn An)</div>
            <div>Lớp: ${badgeCell(lopDT, refLop)}</div>
            <div>SĐT: ${badgeCell(sdtDT, refSdt)}</div>
            <div class="text-slate-500">Điểm TB: <strong>8.5</strong></div>
          </div>
        </div>

        <div class="p-3.5 rounded-xl border-2 transition-all ${hasConflict ? 'border-red-400 bg-red-50/40' : 'border-slate-200 bg-white'}">
          <div class="font-bold text-navy flex justify-between">
            <span>💰 Phòng Kế toán</span>
            <span class="text-[11px] font-mono text-slate-500">${isFile ? 'File_KeToan.xlsx' : 'SELECT ← SQL Server'}</span>
          </div>
          <div class="mt-2 space-y-1.5 border-t pt-2">
            <div>Mã SV: <strong>SV001</strong> (Nguyễn An)</div>
            <div>Lớp: ${badgeCell(lopKT, refLop)}</div>
            <div>SĐT: ${badgeCell(sdtKT, refSdt)}</div>
            <div class="text-slate-500">Học phí: <strong>Đã đóng</strong></div>
          </div>
        </div>

        <div class="p-3.5 rounded-xl border-2 transition-all ${hasConflict ? 'border-red-400 bg-red-50/40' : 'border-slate-200 bg-white'}">
          <div class="font-bold text-navy flex justify-between">
            <span>📚 Thư viện</span>
            <span class="text-[11px] font-mono text-slate-500">${isFile ? 'File_ThuVien.csv' : 'SELECT ← SQL Server'}</span>
          </div>
          <div class="mt-2 space-y-1.5 border-t pt-2">
            <div>Mã SV: <strong>SV001</strong> (Nguyễn An)</div>
            <div>Lớp: ${badgeCell(lopTV, refLop)}</div>
            <div>SĐT: ${badgeCell(sdtTV, refSdt)}</div>
            <div class="text-slate-500">Sách mượn: <strong>Giáo trình CSDL</strong></div>
          </div>
        </div>
      </div>

      ${!isFile ? `
        <div class="mt-3 p-3 rounded-xl bg-navy text-white text-xs flex flex-wrap items-center justify-between gap-2">
          <div>🗄️ <strong>Kho CSDL Tập trung (SQL Server):</strong> <code>SINHVIEN(MaSV='SV001', HoTen='Nguyễn An', MaLop='${sim1State.dbLop}', SDT='${sim1State.dbSdt}')</code></div>
          <span class="px-2.5 py-0.5 rounded-full bg-teal-500 text-white font-bold">Không dư thừa • Nhất quán 100%</span>
        </div>
      ` : ''}

      <div class="mt-3 p-3 rounded-xl text-xs font-medium ${
        !sim1State.lastAction
          ? 'bg-slate-100 text-slate-600'
          : hasConflict
            ? 'bg-red-50 border border-red-300 text-red-800'
            : 'bg-emerald-50 border border-emerald-300 text-emerald-800'
      }">
        ${!sim1State.lastAction
          ? '💡 <strong>Hãy bấm thử nút "Đổi Lớp → TIN02"</strong> ở góc trên để quan sát sự khác biệt giữa Hệ tập tin truyền thống và Hệ quản trị CSDL!'
          : (hasConflict ? '⚠️ <strong>CẢNH BÁO BẤT NHẤT DỮ LIỆU (Data Inconsistency):</strong> ' : '✅ <strong>ĐỒNG BỘ TỨC THÌ:</strong> ') + sim1State.lastAction + (hasConflict ? ' 👉 <em>Bấm chuyển sang tab "B. Hệ quản trị CSDL" rồi thử lại xem!</em>' : '')}
      </div>
    `;
  }

  // ==========================================================================
  // SIMULATOR 2: INTERACTIVE STORY-TO-ER BUILDER (Section 1.2.3)
  // ==========================================================================
  const erTokens = [
    { id: 'lop', label: 'Lớp học', type: 'entity', desc: 'Thực thể mạnh LOP (biểu diễn bằng hình chữ nhật).' },
    { id: 'malop', label: 'Mã lớp', type: 'key', desc: 'Thuộc tính khóa của LOP (hình oval có gạch chân).' },
    { id: 'tenlop', label: 'Tên lớp', type: 'attr', desc: 'Thuộc tính mô tả của LOP (hình oval).' },
    { id: 'thuoc', label: 'quản lý nhiều', type: 'rel', desc: 'Mối kết hợp THUỘC (1 Lớp có N Sinh viên – hình thoi).' },
    { id: 'sv', label: 'Sinh viên', type: 'entity', desc: 'Thực thể mạnh SINHVIEN (hình chữ nhật).' },
    { id: 'masv', label: 'Mã SV', type: 'key', desc: 'Thuộc tính khóa định danh duy nhất SINHVIEN (gạch chân).' },
    { id: 'hoten', label: 'Họ tên', type: 'attr', desc: 'Thuộc tính đơn của SINHVIEN (hình oval).' },
    { id: 'dangky', label: 'đăng ký học', type: 'rel', desc: 'Mối kết hợp ĐĂNG KÝ bản số N–M (hình thoi).' },
    { id: 'mh', label: 'Môn học', type: 'entity', desc: 'Thực thể mạnh MONHOC (hình chữ nhật).' },
    { id: 'mamh', label: 'Mã MH', type: 'key', desc: 'Thuộc tính khóa của MONHOC (oval gạch chân).' },
    { id: 'diem', label: 'Điểm tổng kết', type: 'relattr', desc: 'Thuộc tính riêng của mối kết hợp ĐĂNG KÝ (vì điểm phụ thuộc cả SV lẫn Môn học!).' }
  ];
  const sim2Revealed = new Set();
  let sim2LastMsg = 'Bấm vào từng cụm từ được gạch chân trong đề bài (hoặc bấm "Hiện từng bước") để xem câu chữ thực tế biến thành Sơ đồ ER chuẩn Chen!';

  window.sim2ToggleToken = function (id) {
    sim2Revealed.add(id);
    const t = erTokens.find(x => x.id === id);
    if (t) sim2LastMsg = `✓ [${t.label}] → ${t.desc}`;
    renderSim2();
  };

  window.sim2NextStep = function () {
    for (const t of erTokens) {
      if (!sim2Revealed.has(t.id)) {
        sim2ToggleToken(t.id);
        return;
      }
    }
    sim2LastMsg = '🎉 Đã dựng hoàn chỉnh toàn bộ Sơ đồ ER từ đề bài thực tế!';
    renderSim2();
  };

  window.sim2ShowAll = function () {
    erTokens.forEach(t => sim2Revealed.add(t.id));
    sim2LastMsg = '🎉 Đã hiển thị đầy đủ 11 thành phần trên Sơ đồ ER chuẩn Chen!';
    renderSim2();
  };

  window.sim2Reset = function () {
    sim2Revealed.clear();
    sim2LastMsg = 'Đã đặt lại. Hãy click vào các từ khóa trong đề bài bên dưới!';
    renderSim2();
  };

  function renderSim2() {
    const el = document.getElementById('sim2-root');
    if (!el) return;

    const chip = (id) => {
      const t = erTokens.find(x => x.id === id);
      const on = sim2Revealed.has(id);
      const styles = {
        entity: on ? 'bg-blue-600 text-white ring-2 ring-blue-300' : 'bg-slate-200 text-slate-800 hover:bg-blue-100 border-b-2 border-dashed border-slate-500',
        key: on ? 'bg-indigo-700 text-white underline ring-2 ring-indigo-300' : 'bg-slate-200 text-slate-800 hover:bg-indigo-100 border-b-2 border-dashed border-slate-500',
        attr: on ? 'bg-teal-600 text-white ring-2 ring-teal-300' : 'bg-slate-200 text-slate-800 hover:bg-teal-100 border-b-2 border-dashed border-slate-500',
        rel: on ? 'bg-amber-500 text-white ring-2 ring-amber-300' : 'bg-slate-200 text-slate-800 hover:bg-amber-100 border-b-2 border-dashed border-slate-500',
        relattr: on ? 'bg-orange-600 text-white ring-2 ring-orange-300' : 'bg-slate-200 text-slate-800 hover:bg-orange-100 border-b-2 border-dashed border-slate-500'
      };
      return `<button onclick="sim2ToggleToken('${id}')" class="px-2 py-0.5 mx-0.5 rounded-md font-bold text-xs transition cursor-pointer ${styles[t.type]}">${t.label}</button>`;
    };

    const show = (id) => sim2Revealed.has(id) ? 'opacity="1"' : 'opacity="0.13"';

    el.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-200">
        <div class="text-xs font-bold text-navy">🎯 Thực hành phân tích đề bài thành Sơ đồ ER (${sim2Revealed.size}/${erTokens.length} thành phần)</div>
        <div class="flex gap-1.5 text-xs">
          <button onclick="sim2NextStep()" class="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-sm">▶ Hiện từng bước</button>
          <button onclick="sim2ShowAll()" class="px-3 py-1 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-lg shadow-sm">Hiện tất cả</button>
          <button onclick="sim2Reset()" class="px-2.5 py-1 bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold rounded-lg">↺ Đặt lại</button>
        </div>
      </div>

      <div class="mt-3 p-3.5 rounded-xl bg-white border border-slate-200 text-sm leading-8">
        <strong>Đề bài khảo sát:</strong> Tại trường đại học, mỗi ${chip('lop')} có ${chip('malop')} (duy nhất) và ${chip('tenlop')}, ${chip('thuoc')} ${chip('sv')}. Mỗi sinh viên có ${chip('masv')} (duy nhất) và ${chip('hoten')}. Sinh viên có thể ${chip('dangky')} nhiều ${chip('mh')} (có ${chip('mamh')}), và mỗi lượt học ghi nhận ${chip('diem')}.
      </div>

      <div class="mt-2 px-3 py-2 rounded-lg bg-blue-50 text-blue-900 text-xs font-medium">${sim2LastMsg}</div>

      <div class="mt-3 bg-white rounded-xl border border-slate-200 p-2 overflow-x-auto">
        <svg viewBox="0 0 820 250" class="w-full min-w-[640px] h-auto select-none">
          <!-- Lines -->
          <g stroke="#64748B" stroke-width="1.8">
            <line x1="95" y1="125" x2="55" y2="52" ${show('malop')} />
            <line x1="95" y1="125" x2="145" y2="52" ${show('tenlop')} />
            <line x1="150" y1="125" x2="210" y2="125" ${show('thuoc')} />
            <line x1="310" y1="125" x2="365" y2="125" ${show('thuoc')} />

            <line x1="425" y1="125" x2="380" y2="52" ${show('masv')} />
            <line x1="425" y1="125" x2="475" y2="52" ${show('hoten')} />

            <line x1="485" y1="125" x2="545" y2="125" ${show('dangky')} />
            <line x1="655" y1="125" x2="705" y2="125" ${show('dangky')} />
            <line x1="600" y1="160" x2="600" y2="205" stroke="#D97706" ${show('diem')} />

            <line x1="755" y1="125" x2="755" y2="52" ${show('mamh')} />
          </g>

          <!-- Entities -->
          <g onclick="sim2ToggleToken('lop')" class="cursor-pointer" ${show('lop')}>
            <rect x="40" y="100" width="110" height="50" rx="5" fill="#DBEAFE" stroke="#1B365D" stroke-width="2.2"/>
            <text x="95" y="130" text-anchor="middle" font-size="14" font-weight="bold" fill="#1B365D">LOP</text>
          </g>
          <g onclick="sim2ToggleToken('sv')" class="cursor-pointer" ${show('sv')}>
            <rect x="365" y="100" width="120" height="50" rx="5" fill="#DBEAFE" stroke="#1B365D" stroke-width="2.2"/>
            <text x="425" y="130" text-anchor="middle" font-size="14" font-weight="bold" fill="#1B365D">SINHVIEN</text>
          </g>
          <g onclick="sim2ToggleToken('mh')" class="cursor-pointer" ${show('mh')}>
            <rect x="705" y="100" width="100" height="50" rx="5" fill="#DBEAFE" stroke="#1B365D" stroke-width="2.2"/>
            <text x="755" y="130" text-anchor="middle" font-size="14" font-weight="bold" fill="#1B365D">MONHOC</text>
          </g>

          <!-- Relationships -->
          <g onclick="sim2ToggleToken('thuoc')" class="cursor-pointer" ${show('thuoc')}>
            <polygon points="260,90 310,125 260,160 210,125" fill="#FEF3C7" stroke="#D97706" stroke-width="2.2"/>
            <text x="260" y="129" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#92400E">THUỘC</text>
            <text x="180" y="116" font-size="13" font-weight="bold" fill="#DC2626">1</text>
            <text x="335" y="116" font-size="13" font-weight="bold" fill="#DC2626">N</text>
          </g>
          <g onclick="sim2ToggleToken('dangky')" class="cursor-pointer" ${show('dangky')}>
            <polygon points="600,90 655,125 600,160 545,125" fill="#FEF3C7" stroke="#D97706" stroke-width="2.2"/>
            <text x="600" y="129" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#92400E">ĐĂNG KÝ</text>
            <text x="512" y="116" font-size="13" font-weight="bold" fill="#DC2626">N</text>
            <text x="675" y="116" font-size="13" font-weight="bold" fill="#DC2626">M</text>
          </g>

          <!-- Attributes -->
          <g onclick="sim2ToggleToken('malop')" class="cursor-pointer" ${show('malop')}>
            <ellipse cx="55" cy="36" rx="45" ry="20" fill="#EEF2FF" stroke="#4338CA" stroke-width="1.8"/>
            <text x="55" y="40" text-anchor="middle" font-size="12" font-weight="bold" text-decoration="underline" fill="#1E1B4B">MaLop</text>
          </g>
          <g onclick="sim2ToggleToken('tenlop')" class="cursor-pointer" ${show('tenlop')}>
            <ellipse cx="148" cy="36" rx="42" ry="20" fill="#FFFFFF" stroke="#0D9488" stroke-width="1.8"/>
            <text x="148" y="40" text-anchor="middle" font-size="12" fill="#1E293B">TenLop</text>
          </g>
          <g onclick="sim2ToggleToken('masv')" class="cursor-pointer" ${show('masv')}>
            <ellipse cx="380" cy="36" rx="42" ry="20" fill="#EEF2FF" stroke="#4338CA" stroke-width="1.8"/>
            <text x="380" y="40" text-anchor="middle" font-size="12" font-weight="bold" text-decoration="underline" fill="#1E1B4B">MaSV</text>
          </g>
          <g onclick="sim2ToggleToken('hoten')" class="cursor-pointer" ${show('hoten')}>
            <ellipse cx="475" cy="36" rx="42" ry="20" fill="#FFFFFF" stroke="#0D9488" stroke-width="1.8"/>
            <text x="475" y="40" text-anchor="middle" font-size="12" fill="#1E293B">HoTen</text>
          </g>
          <g onclick="sim2ToggleToken('mamh')" class="cursor-pointer" ${show('mamh')}>
            <ellipse cx="755" cy="36" rx="42" ry="20" fill="#EEF2FF" stroke="#4338CA" stroke-width="1.8"/>
            <text x="755" y="40" text-anchor="middle" font-size="12" font-weight="bold" text-decoration="underline" fill="#1E1B4B">MaMH</text>
          </g>
          <g onclick="sim2ToggleToken('diem')" class="cursor-pointer" ${show('diem')}>
            <ellipse cx="600" cy="222" rx="52" ry="20" fill="#FFF7ED" stroke="#EA580C" stroke-width="1.8"/>
            <text x="600" y="226" text-anchor="middle" font-size="12" font-weight="bold" fill="#9A3412">DiemTK</text>
          </g>
        </svg>
      </div>
    `;
  }

  // ==========================================================================
  // SIMULATOR 3: STEP-BY-STEP ER -> RELATIONAL & SQL MAPPER (Section 1.2.5)
  // ==========================================================================
  const sim3Scenarios = {
    '1n': {
      title: 'Mối kết hợp 1 – N (Lớp – Sinh viên)',
      ruleBadge: 'Quy tắc 6',
      erSummary: '[ LOP (<u>MaLop</u>, TenLop) ] — (1) — < THUỘC > — (N) — [ SINHVIEN (<u>MaSV</u>, HoTen) ]',
      steps: [
        {
          label: 'Bước 1: Tạo bảng cho Thực thể mạnh',
          desc: 'Áp dụng Quy tắc 1: Mỗi thực thể mạnh tạo thành 1 bảng độc lập với Khóa chính (PK) riêng. Lúc này giữa 2 bảng CHƯA có liên kết!',
          tables: [
            { name: 'LOP', cols: ['MaLop (PK)', 'TenLop'], rows: [['TIN01', 'CNTT K25A'], ['TIN02', 'CNTT K25B']] },
            { name: 'SINHVIEN', cols: ['MaSV (PK)', 'HoTen'], rows: [['SV01', 'Nguyễn An'], ['SV02', 'Trần Bình'], ['SV03', 'Lê Chi']] }
          ],
          sql: 'CREATE TABLE LOP (\n  MaLop VARCHAR(10) PRIMARY KEY,\n  TenLop NVARCHAR(50)\n);'
        },
        {
          label: 'Bước 2: Chuyển Khóa chính từ bên 1 sang bên N (ĐÚNG CHUẨN)',
          desc: 'Áp dụng Quy tắc 6: Đưa khóa chính MaLop của bảng phía 1 (LOP) sang làm Khóa ngoại (FK) trong bảng phía N (SINHVIEN). Mỗi sinh viên chỉ thuộc 1 lớp nên ô MaLop luôn chứa đúng 1 giá trị đơn!',
          highlightCol: 'MaLop (FK)',
          tables: [
            { name: 'LOP (Bên 1)', cols: ['MaLop (PK)', 'TenLop'], rows: [['TIN01', 'CNTT K25A'], ['TIN02', 'CNTT K25B']] },
            { name: 'SINHVIEN (Bên N – Nhận FK)', cols: ['MaSV (PK)', 'HoTen', 'MaLop (FK)'], rows: [['SV01', 'Nguyễn An', 'TIN01'], ['SV02', 'Trần Bình', 'TIN01'], ['SV03', 'Lê Chi', 'TIN02']] }
          ],
          sql: 'CREATE TABLE SINHVIEN (\n  MaSV VARCHAR(10) PRIMARY KEY,\n  HoTen NVARCHAR(60),\n  MaLop VARCHAR(10) FOREIGN KEY REFERENCES LOP(MaLop)\n);'
        },
        {
          label: '⚠ Thử làm SAI: Đưa khóa từ bên N sang bên 1 thì sao?',
          isWrong: true,
          desc: '❌ SAI LẦM KINH ĐIỂN: Nếu đưa MaSV sang bảng LOP, vì 1 lớp có nhiều sinh viên nên bạn buộc phải nhồi nhiều mã SV vào 1 ô (vi phạm chuẩn 1NF!) hoặc lặp lại dòng TIN01 hàng chục lần gây dư thừa dữ liệu!',
          highlightCol: 'MaSV (FK - LỖI!)',
          tables: [
            { name: '❌ Bảng LOP bị hỏng cấu trúc!', cols: ['MaLop', 'TenLop', 'MaSV (FK - LỖI!)'], rows: [['TIN01', 'CNTT K25A', 'SV01, SV02, ... (Vi phạm 1NF!)'], ['TIN02', 'CNTT K25B', 'SV03']] }
          ],
          sql: '-- ❌ KHÔNG BAO GIỜ đưa khóa chính từ phía N sang phía 1!'
        }
      ]
    },
    'nm': {
      title: 'Mối kết hợp N – M (Sinh viên – Đăng ký – Môn học)',
      ruleBadge: 'Quy tắc 7',
      erSummary: '[ SINHVIEN (<u>MaSV</u>, HoTen) ] — (N) — < ĐĂNG KÝ (DiemTK) > — (M) — [ MONHOC (<u>MaMH</u>, TenMH) ]',
      steps: [
        {
          label: 'Bước 1: Tạo 2 bảng Thực thể mạnh',
          desc: 'Tạo bảng SINHVIEN và MONHOC. Vì 1 SV học nhiều môn và 1 môn có nhiều SV học nên KHÔNG THỂ đặt FK trực tiếp vào 1 trong 2 bảng.',
          tables: [
            { name: 'SINHVIEN', cols: ['MaSV (PK)', 'HoTen'], rows: [['SV01', 'Nguyễn An'], ['SV02', 'Trần Bình']] },
            { name: 'MONHOC', cols: ['MaMH (PK)', 'TenMH'], rows: [['CSDL', 'Cơ sở dữ liệu'], ['LTC', 'Lập trình C']] }
          ],
          sql: '-- Bước 1: Tạo 2 bảng độc lập SINHVIEN và MONHOC'
        },
        {
          label: 'Bước 2: Tách Bảng trung gian DANGKY (ĐÚNG CHUẨN)',
          desc: 'Áp dụng Quy tắc 7: Tạo bảng mới DANGKY lấy cặp khóa chính (MaSV, MaMH) vừa làm Khóa chính tổ hợp (PK), vừa làm Khóa ngoại (FK), đồng thời đặt thuộc tính riêng DiemTK vào bảng này!',
          highlightCol: 'DiemTK',
          tables: [
            { name: '✨ Bảng trung gian DANGKY (Tạo mới từ N–M)', cols: ['MaSV (PK,FK)', 'MaMH (PK,FK)', 'DiemTK'], rows: [['SV01', 'CSDL', '8.5'], ['SV01', 'LTC', '7.8'], ['SV02', 'CSDL', '9.0']] }
          ],
          sql: 'CREATE TABLE DANGKY (\n  MaSV VARCHAR(10) FOREIGN KEY REFERENCES SINHVIEN(MaSV),\n  MaMH VARCHAR(10) FOREIGN KEY REFERENCES MONHOC(MaMH),\n  DiemTK FLOAT,\n  PRIMARY KEY (MaSV, MaMH)\n);'
        },
        {
          label: '⚠ Thử làm SAI: Nhét DiemTK vào bảng SINHVIEN thì sao?',
          isWrong: true,
          desc: '❌ SAI LẦM PHỔ BIẾN: Nếu đặt MaMH và DiemTK thẳng vào bảng SINHVIEN, khi SV01 học 10 môn thì thông tin HoTen, NgaySinh, DiaChi của SV01 bị lặp lại 10 lần và MaSV bị trùng khóa chính!',
          highlightCol: 'MaSV (Trùng PK!)',
          tables: [
            { name: '❌ Bảng SINHVIEN bị trùng khóa chính & dư thừa!', cols: ['MaSV (Trùng PK!)', 'HoTen (Lặp lại)', 'MaMH', 'DiemTK'], rows: [['SV01', 'Nguyễn An', 'CSDL', '8.5'], ['SV01 (Lỗi trùng PK!)', 'Nguyễn An', 'LTC', '7.8']] }
          ],
          sql: '-- ❌ LỖI PRIMARY KEY VIOLATION: MaSV = "SV01" xuất hiện 2 lần!'
        }
      ]
    },
    'multival': {
      title: 'Thuộc tính đa trị (Sinh viên có nhiều Số điện thoại)',
      ruleBadge: 'Quy tắc 3',
      erSummary: '[ SINHVIEN (<u>MaSV</u>, HoTen, (( DienThoai )) ) ]  — Oval nét đôi',
      steps: [
        {
          label: 'Bước 1: Vấn đề của thuộc tính đa trị',
          desc: 'Một sinh viên có thể dùng 2–3 số điện thoại. Mô hình quan hệ yêu cầu mỗi ô chỉ chứa 1 giá trị đơn nguyên tố (1NF).',
          tables: [
            { name: '❌ Nếu lưu gộp trong 1 cột (Vi phạm 1NF)', cols: ['MaSV (PK)', 'HoTen', 'DienThoai'], rows: [['SV01', 'Nguyễn An', '0901.111.222, 0988.333.444']] }
          ],
          sql: '-- ❌ Khó tìm kiếm, khó kiểm tra hợp lệ từng số điện thoại!'
        },
        {
          label: 'Bước 2: Tách thành bảng phụ DIENTHOAI_SV (ĐÚNG CHUẨN)',
          desc: 'Áp dụng Quy tắc 3: Tách thuộc tính đa trị ra bảng riêng gồm MaSV (FK) + SoDT, cả hai cột hợp lại làm Khóa chính (PK)!',
          highlightCol: 'SoDT (PK)',
          tables: [
            { name: 'SINHVIEN', cols: ['MaSV (PK)', 'HoTen'], rows: [['SV01', 'Nguyễn An']] },
            { name: '✨ DIENTHOAI_SV (Tách từ thuộc tính đa trị)', cols: ['MaSV (PK,FK)', 'SoDT (PK)'], rows: [['SV01', '0901.111.222'], ['SV01', '0988.333.444']] }
          ],
          sql: 'CREATE TABLE DIENTHOAI_SV (\n  MaSV VARCHAR(10) FOREIGN KEY REFERENCES SINHVIEN(MaSV),\n  SoDT VARCHAR(15),\n  PRIMARY KEY (MaSV, SoDT)\n);'
        }
      ]
    }
  };

  let sim3Key = '1n';
  let sim3Step = 1; // Default directly to the illuminating conversion step!

  window.sim3Select = function (k) {
    sim3Key = k;
    sim3Step = 0;
    renderSim3();
  };

  window.sim3GoStep = function (idx) {
    sim3Step = idx;
    renderSim3();
  };

  function renderSim3() {
    const el = document.getElementById('sim3-root');
    if (!el) return;
    const sc = sim3Scenarios[sim3Key];
    const st = sc.steps[sim3Step];

    el.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
        <div class="flex flex-wrap gap-1.5 text-xs">
          ${Object.entries(sim3Scenarios).map(([k, v]) => `
            <button onclick="sim3Select('${k}')" class="px-3 py-1.5 rounded-lg font-bold transition ${sim3Key === k ? 'bg-navy text-white shadow' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'}">
              ${v.ruleBadge}: ${v.title.split('(')[0]}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="mt-3 px-3.5 py-2 rounded-lg bg-amber-50 border border-amber-200 text-xs font-mono text-amber-950">
        <strong>Sơ đồ ER:</strong> ${sc.erSummary}
      </div>

      <!-- Step selector buttons -->
      <div class="mt-3 flex flex-wrap gap-2">
        ${sc.steps.map((s, idx) => `
          <button onclick="sim3GoStep(${idx})" class="px-3 py-1.5 rounded-lg text-xs font-bold transition ${
            sim3Step === idx
              ? (s.isWrong ? 'bg-red-600 text-white shadow' : 'bg-teal-600 text-white shadow')
              : (s.isWrong ? 'bg-red-50 text-red-700 border border-red-300 hover:bg-red-100' : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100')
          }">${s.label}</button>
        `).join('')}
      </div>

      <div class="mt-3 p-3.5 rounded-xl border text-xs leading-relaxed ${st.isWrong ? 'bg-red-50 border-red-300 text-red-900' : 'bg-emerald-50 border-emerald-300 text-emerald-950'}">
        ${st.desc}
      </div>

      <div class="grid md:grid-cols-2 gap-3 mt-3 items-start">
        <div class="space-y-3">
          ${st.tables.map(t => `
            <div class="rounded-xl overflow-hidden border ${st.isWrong ? 'border-red-400' : 'border-slate-300'} bg-white shadow-sm">
              <div class="px-3 py-1.5 text-xs font-bold text-white ${st.isWrong ? 'bg-red-700' : 'bg-navy'}">${t.name}</div>
              <table class="w-full text-xs">
                <thead>
                  <tr class="bg-slate-100 border-b border-slate-200">
                    ${t.cols.map(c => `<th class="px-2.5 py-1.5 text-left font-bold ${c === st.highlightCol ? (st.isWrong ? 'bg-red-200 text-red-900' : 'bg-amber-200 text-amber-950') : 'text-navy'}">${c}</th>`).join('')}
                  </tr>
                </thead>
                <tbody>
                  ${t.rows.map(r => `
                    <tr class="border-b border-slate-100">
                      ${r.map((cell, ci) => `<td class="px-2.5 py-1.5 font-mono ${t.cols[ci] === st.highlightCol ? (st.isWrong ? 'bg-red-50 font-bold text-red-700' : 'bg-amber-50 font-bold text-amber-900') : ''}">${cell}</td>`).join('')}
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          `).join('')}
        </div>

        <div class="rounded-xl bg-slate-900 text-emerald-300 p-3.5 font-mono text-xs overflow-x-auto shadow-inner">
          <div class="text-slate-400 text-[11px] mb-1.5">// Mã lệnh cài đặt trên Microsoft SQL Server (T-SQL):</div>
          <pre class="whitespace-pre-wrap leading-relaxed">${st.sql}</pre>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // SIMULATOR 4: ANIMATED PACKET FLOW IN MVC & 3-TIER (Section 1.3)
  // ==========================================================================
  let sim4Arch = '3tier'; // '3tier' | 'mvc'
  let sim4ActiveNode = -1;
  let sim4Blocked = false;
  let sim4Log = ['💡 Bấm chọn 1 kịch bản bên trên để xem luồng gói tin di chuyển qua từng tầng kiến trúc!'];
  let sim4Timer = null;

  window.sim4SetArch = function (a) {
    if (sim4Timer) clearInterval(sim4Timer);
    sim4Arch = a;
    sim4ActiveNode = -1;
    sim4Blocked = false;
    sim4Log = ['Đã chuyển kiến trúc. Bấm chạy thử 1 kịch bản!'];
    renderSim4();
  };

  window.sim4Run = function (scenario) {
    if (sim4Timer) clearInterval(sim4Timer);
    sim4Blocked = false;
    sim4Log = [];

    let sequence = [];
    if (sim4Arch === '3tier') {
      if (scenario === 'valid') {
        sequence = [
          { node: 0, msg: '① [Presentation Tier]: Giáo vụ nhập Điểm = 8.5 trên trình duyệt và bấm nút "Lưu điểm".' },
          { node: 1, msg: '② [Business Logic Tier]: Kiểm tra quy tắc nghiệp vụ: 0 ≤ 8.5 ≤ 10 (HỢP LỆ ✓) → Tạo lệnh UPDATE gửi xuống tầng Dữ liệu.' },
          { node: 2, msg: '③ [Data Tier – SQL Server]: Thực thi UPDATE DANGKY SET DiemTK = 8.5 WHERE MaSV="SV01" → Ghi đĩa thành công!' },
          { node: 1, msg: '④ [Business Logic Tier]: Nhận kết quả thành công từ SQL Server, chuẩn bị phản hồi JSON.' },
          { node: 0, msg: '⑤ [Presentation Tier]: Hiển thị thông báo xanh "✓ Đã cập nhật điểm 8.5 thành công!" cho người dùng.' }
        ];
      } else {
        sequence = [
          { node: 0, msg: '① [Presentation Tier]: Giáo vụ gõ nhầm Điểm = 15.0 và bấm "Lưu điểm".' },
          { node: 1, block: true, msg: '🛑 [Business Logic Tier – CHẶN NGAY!]: Phát hiện lỗi nghiệp vụ (15.0 > 10.0)! Từ chối yêu cầu ngay tại Lớp 2 — KHÔNG gọi xuống SQL Server (tiết kiệm tài nguyên & bảo vệ CSDL)!' },
          { node: 0, block: true, msg: '⚠ [Presentation Tier]: Nhận thông báo lỗi từ Lớp 2 → Hiện cảnh báo đỏ "Điểm phải nằm trong khoảng 0 đến 10!".' }
        ];
      }
    } else {
      sequence = [
        { node: 0, msg: '① [Người dùng → Controller]: Người dùng bấm link /SinhVien/BangDiem?maSV=SV01.' },
        { node: 1, msg: '② [Controller → Model]: Controller tiếp nhận yêu cầu, gọi hàm BangDiemModel.getByMaSV("SV01") trên SQL Server.' },
        { node: 2, msg: '③ [Model → View]: Model trả tập dữ liệu điểm để nạp vào khuôn mẫu giao diện BangDiemView.cshtml.' },
        { node: 0, msg: '④ [View → Người dùng]: Trình duyệt hiển thị trang HTML bảng điểm hoàn chỉnh!' }
      ];
    }

    let i = 0;
    const stepFn = () => {
      if (i >= sequence.length) {
        clearInterval(sim4Timer);
        sim4Timer = null;
        return;
      }
      sim4ActiveNode = sequence[i].node;
      sim4Blocked = !!sequence[i].block;
      sim4Log.push(sequence[i].msg);
      renderSim4();
      i++;
    };
    stepFn();
    sim4Timer = setInterval(stepFn, 950);
  };

  function renderSim4() {
    const el = document.getElementById('sim4-root');
    if (!el) return;

    const nodes = sim4Arch === '3tier'
      ? [
          { title: 'Lớp 1: Presentation Tier', sub: 'Trình duyệt Web / App giao diện' },
          { title: 'Lớp 2: Business Logic Tier', sub: 'Kiểm tra quy tắc nghiệp vụ (0 ≤ Điểm ≤ 10)' },
          { title: 'Lớp 3: Data Tier (SQL Server)', sub: 'Lưu trữ & Truy vấn CSDL an toàn' }
        ]
      : [
          { title: 'CONTROLLER (Bộ điều phối)', sub: 'Nhận HTTP Request từ người dùng' },
          { title: 'MODEL + CSDL (SQL Server)', sub: 'Xử lý dữ liệu & quy tắc nghiệp vụ' },
          { title: 'VIEW (Giao diện HTML/UI)', sub: 'Trình bày bảng dữ liệu trực quan' }
        ];

    el.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
        <div class="inline-flex rounded-xl bg-slate-200 p-1 text-xs font-bold">
          <button onclick="sim4SetArch('3tier')" class="px-3 py-1.5 rounded-lg transition ${sim4Arch === '3tier' ? 'bg-navy text-white shadow' : 'text-slate-700'}">Mô hình Ba lớp (3-Tier)</button>
          <button onclick="sim4SetArch('mvc')" class="px-3 py-1.5 rounded-lg transition ${sim4Arch === 'mvc' ? 'bg-navy text-white shadow' : 'text-slate-700'}">Mô hình MVC</button>
        </div>
        <div class="flex flex-wrap gap-1.5 text-xs">
          ${sim4Arch === '3tier' ? `
            <button onclick="sim4Run('valid')" class="px-3 py-1.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-lg shadow-sm">▶ Chạy: Nhập điểm 8.5 (Hợp lệ)</button>
            <button onclick="sim4Run('invalid')" class="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg shadow-sm">⚠ Chạy: Nhập sai điểm 15.0 (Xem Lớp 2 chặn!)</button>
          ` : `
            <button onclick="sim4Run('valid')" class="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-sm">▶ Mô phỏng luồng Request qua MVC</button>
          `}
        </div>
      </div>

      <div class="grid md:grid-cols-3 gap-3 mt-3">
        ${nodes.map((n, idx) => {
          const isActive = sim4ActiveNode === idx;
          let cls = 'border-slate-200 bg-white';
          if (isActive && sim4Blocked) cls = 'border-red-500 bg-red-50 ring-4 ring-red-200 scale-[1.02]';
          else if (isActive) cls = 'border-teal-500 bg-teal-50 ring-4 ring-teal-200 scale-[1.02]';
          else if (sim4Blocked && idx === 2 && sim4Arch === '3tier') cls = 'border-slate-200 bg-slate-100 opacity-55';
          return `
            <div class="p-4 rounded-xl border-2 transition-all duration-300 ${cls}">
              <div class="flex items-center justify-between">
                <span class="text-xs font-extrabold text-navy">${n.title}</span>
                ${isActive ? `<span class="w-3 h-3 rounded-full ${sim4Blocked ? 'bg-red-600' : 'bg-teal-600'} animate-ping"></span>` : ''}
              </div>
              <p class="text-xs text-slate-600 mt-1">${n.sub}</p>
              ${sim4Blocked && idx === 2 && sim4Arch === '3tier' ? '<div class="mt-2 text-[11px] font-bold text-emerald-700">🛡 Được bảo vệ (Không bị gọi thừa)</div>' : ''}
            </div>
          `;
        }).join('')}
      </div>

      <div class="mt-3 p-3.5 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs space-y-1.5 min-h-[96px]">
        ${sim4Log.map(line => `<div class="${line.includes('🛑') || line.includes('⚠') ? 'text-red-300 font-bold' : 'text-emerald-300'}">${line}</div>`).join('')}
      </div>
    `;
  }

  // ==========================================================================
  // SIMULATOR 5: 3-SCHEMA DATA INDEPENDENCE LAB (Section 1.4)
  // ==========================================================================
  const sim5State = {
    action: 'init', // 'init' | 'physical' | 'logical' | 'break'
    internalText: 'Lưu trữ tuần tự Heap File trên HDD • Chưa có Index',
    conceptualCols: ['MaSV (PK)', 'HoTen', 'Lop', 'HocPhi'],
    statusTitle: 'Trạng thái ban đầu: 3 mức lược đồ đang hoạt động ổn định',
    statusDetail: 'Hãy bấm thử 1 trong 3 nút thí nghiệm bên trên để kiểm chứng khi nào ứng dụng được bảo vệ bởi Tính độc lập dữ liệu!'
  };

  window.sim5Test = function (act) {
    sim5State.action = act;
    if (act === 'physical') {
      sim5State.internalText = '⚡ Đã chuyển sang ổ NVMe SSD + Tạo B-Tree Index idx_HoTen + Nén trang dữ liệu';
      sim5State.conceptualCols = ['MaSV (PK)', 'HoTen', 'Lop', 'HocPhi'];
      sim5State.statusTitle = '✅ ĐỘC LẬP DỮ LIỆU VẬT LÝ (Physical Data Independence)';
      sim5State.statusDetail = 'Mức Trong thay đổi hoàn toàn cách lưu trữ trên đĩa cứng, NHƯNG nhờ Ánh xạ Quan niệm ↔ Trong hấp thụ, cả Lược đồ Quan niệm lẫn 3 ứng dụng Mức Ngoài không phải sửa bất kỳ dòng code SQL nào (chỉ chạy nhanh hơn)!';
    } else if (act === 'logical') {
      sim5State.internalText = 'Lưu trữ trên đĩa cập nhật thêm trường Email';
      sim5State.conceptualCols = ['MaSV (PK)', 'HoTen', 'Lop', 'HocPhi', '✨ Email (Mới thêm)'];
      sim5State.statusTitle = '✅ ĐỘC LẬP DỮ LIỆU LOGIC (Logical Data Independence)';
      sim5State.statusDetail = 'Ta mở rộng Lược đồ Quan niệm (ALTER TABLE SINHVIEN ADD Email), NHƯNG nhờ các Khung nhìn (View) ở Mức Ngoài chỉ SELECT đúng các cột cần thiết nên cả 3 phần mềm hiện tại vẫn chạy bình thường, không cần biên dịch lại!';
    } else if (act === 'break') {
      sim5State.internalText = 'Đã xóa vật lý cột HoTen';
      sim5State.conceptualCols = ['MaSV (PK)', '❌ (Đã xóa HoTen)', 'Lop', 'HocPhi'];
      sim5State.statusTitle = '🛑 GIỚI HẠN CỦA ĐỘC LẬP LOGIC: Xóa cột đang được View sử dụng!';
      sim5State.statusDetail = 'Khi xóa mất cột HoTen khỏi Mức Quan niệm: App Sinh viên và App Đào tạo bị LỖI ĐỎ vì đang truy vấn cột HoTen; riêng App Kế toán (chỉ dùng MaSV, HocPhi) vẫn hoạt động bình thường!';
    } else {
      sim5State.internalText = 'Lưu trữ tuần tự Heap File trên HDD • Chưa có Index';
      sim5State.conceptualCols = ['MaSV (PK)', 'HoTen', 'Lop', 'HocPhi'];
      sim5State.statusTitle = 'Trạng thái ban đầu: 3 mức lược đồ đang hoạt động ổn định';
      sim5State.statusDetail = 'Hãy bấm thử 1 trong 3 nút thí nghiệm bên trên để kiểm chứng Tính độc lập dữ liệu!';
    }
    renderSim5();
  };

  function renderSim5() {
    const el = document.getElementById('sim5-root');
    if (!el) return;
    const a = sim5State.action;
    const brokenName = (a === 'break');

    el.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 text-xs">
        <div class="flex flex-wrap gap-1.5">
          <button onclick="sim5Test('physical')" class="px-3 py-1.5 rounded-lg font-bold bg-teal-600 hover:bg-teal-700 text-white shadow-sm transition">
            1. Thử tạo Index &amp; Đổi ổ SSD (Mức Trong)
          </button>
          <button onclick="sim5Test('logical')" class="px-3 py-1.5 rounded-lg font-bold bg-purple-600 hover:bg-purple-700 text-white shadow-sm transition">
            2. Thử thêm cột Email (Mức Quan niệm)
          </button>
          <button onclick="sim5Test('break')" class="px-3 py-1.5 rounded-lg font-bold bg-red-600 hover:bg-red-700 text-white shadow-sm transition">
            3. Thử XÓA cột HoTen (Xem điều gì xảy ra!)
          </button>
          <button onclick="sim5Test('init')" class="px-2.5 py-1.5 rounded-lg font-semibold bg-slate-200 hover:bg-slate-300 text-slate-700">↺ Đặt lại</button>
        </div>
      </div>

      <div class="mt-3 space-y-2 text-xs">
        <!-- External Level -->
        <div class="grid md:grid-cols-3 gap-2.5">
          <div class="p-3 rounded-xl border-2 transition ${brokenName ? 'border-red-500 bg-red-50' : 'border-emerald-400 bg-emerald-50/50'}">
            <div class="font-bold flex justify-between"><span>👁 View 1: Cổng Sinh viên</span><span>${brokenName ? '❌ LỖI SQL' : '✅ Chạy tốt'}</span></div>
            <div class="font-mono text-[11px] text-slate-600 mt-1">SELECT MaSV, <strong>HoTen</strong> FROM SINHVIEN</div>
          </div>
          <div class="p-3 rounded-xl border-2 transition ${brokenName ? 'border-red-500 bg-red-50' : 'border-emerald-400 bg-emerald-50/50'}">
            <div class="font-bold flex justify-between"><span>👁 View 2: PM Đào tạo</span><span>${brokenName ? '❌ LỖI SQL' : '✅ Chạy tốt'}</span></div>
            <div class="font-mono text-[11px] text-slate-600 mt-1">SELECT MaSV, <strong>HoTen</strong>, Lop FROM SINHVIEN</div>
          </div>
          <div class="p-3 rounded-xl border-2 border-emerald-400 bg-emerald-50/50">
            <div class="font-bold flex justify-between"><span>👁 View 3: PM Kế toán</span><span>✅ Chạy tốt</span></div>
            <div class="font-mono text-[11px] text-slate-600 mt-1">SELECT MaSV, HocPhi FROM SINHVIEN</div>
          </div>
        </div>

        <!-- Logical Mapping Badge -->
        <div class="text-center py-1 rounded-lg font-bold ${a === 'logical' ? 'bg-amber-200 text-amber-950 ring-2 ring-amber-400' : 'bg-slate-100 text-slate-500'}">
          ↕ Ánh xạ Ngoài – Quan niệm ${a === 'logical' ? '(Đang hấp thụ thay đổi thêm cột → Bảo vệ 3 View!)' : ''}
        </div>

        <!-- Conceptual Level -->
        <div class="p-3.5 rounded-xl border-2 transition ${a === 'logical' ? 'border-purple-500 bg-purple-50' : brokenName ? 'border-red-500 bg-red-50' : 'border-slate-300 bg-white'}">
          <div class="font-bold text-purple-900 mb-1.5">🧩 MỨC QUAN NIỆM – Bảng logic tổng thể: SINHVIEN</div>
          <div class="flex flex-wrap gap-1.5">
            ${sim5State.conceptualCols.map(c => `
              <span class="px-2.5 py-1 rounded-md font-mono font-semibold ${c.includes('✨') ? 'bg-purple-600 text-white' : c.includes('❌') ? 'bg-red-600 text-white' : 'bg-slate-100 text-slate-800 border border-slate-300'}">${c}</span>
            `).join('')}
          </div>
        </div>

        <!-- Physical Mapping Badge -->
        <div class="text-center py-1 rounded-lg font-bold ${a === 'physical' ? 'bg-teal-200 text-teal-950 ring-2 ring-teal-400' : 'bg-slate-100 text-slate-500'}">
          ↕ Ánh xạ Quan niệm – Trong ${a === 'physical' ? '(Đang hấp thụ thay đổi vật lý → Không ảnh hưởng bảng logic & SQL!)' : ''}
        </div>

        <!-- Internal Level -->
        <div class="p-3.5 rounded-xl border-2 transition ${a === 'physical' ? 'border-teal-500 bg-teal-900 text-teal-100 ring-2 ring-teal-300' : 'border-slate-700 bg-slate-800 text-slate-200'}">
          <div class="font-bold">💿 MỨC TRONG (Vật lý trên đĩa cứng .mdf / .ndf):</div>
          <div class="font-mono mt-1">${sim5State.internalText}</div>
        </div>
      </div>

      <div class="mt-3 p-3.5 rounded-xl border text-xs ${brokenName ? 'bg-red-50 border-red-300 text-red-900' : 'bg-blue-50 border-blue-200 text-navy'}">
        <div class="font-bold">${sim5State.statusTitle}</div>
        <div class="mt-1 leading-relaxed">${sim5State.statusDetail}</div>
      </div>
    `;
  }

  // Initialize all 5 interactive simulations on load
  function bootAll() {
    renderSim1();
    renderSim2();
    renderSim3();
    renderSim4();
    renderSim5();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootAll);
  } else {
    bootAll();
  }
})();
