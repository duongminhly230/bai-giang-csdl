// ============================================================================
// INLINE LIVE SQL RUNNERS & AUTO-GRADED EXERCISES (#1 -> #6) FOR ALL 8 WEEKS
// Runs 100% in-browser via sql.js (SQLite WebAssembly with FK, Views, Triggers)
// ============================================================================

(function () {
  'use strict';

  let SQL_ENGINE = null;

  const SEED_SQL = `
    PRAGMA foreign_keys = ON;
    CREATE TABLE KHOA (
      MaKhoa TEXT PRIMARY KEY,
      TenKhoa TEXT NOT NULL UNIQUE
    );
    CREATE TABLE LOP (
      MaLop TEXT PRIMARY KEY,
      TenLop TEXT NOT NULL,
      KhoaHoc INT NOT NULL CHECK (KhoaHoc >= 2020),
      MaKhoa TEXT NOT NULL REFERENCES KHOA(MaKhoa)
    );
    CREATE TABLE SINHVIEN (
      MaSV TEXT PRIMARY KEY,
      HoTen TEXT NOT NULL,
      NgaySinh TEXT NOT NULL,
      GioiTinh TEXT DEFAULT 'Nam' CHECK (GioiTinh IN ('Nam', 'Nữ')),
      MaLop TEXT REFERENCES LOP(MaLop) ON UPDATE CASCADE
    );
    CREATE TABLE MONHOC (
      MaMH TEXT PRIMARY KEY,
      TenMH TEXT NOT NULL,
      SoTinChi INT NOT NULL CHECK (SoTinChi BETWEEN 1 AND 6)
    );
    CREATE TABLE DANGKY (
      MaSV TEXT NOT NULL REFERENCES SINHVIEN(MaSV) ON DELETE CASCADE,
      MaMH TEXT NOT NULL REFERENCES MONHOC(MaMH),
      HocKy TEXT NOT NULL,
      DiemQT REAL CHECK (DiemQT BETWEEN 0 AND 10),
      DiemThi REAL CHECK (DiemThi BETWEEN 0 AND 10),
      DiemTK REAL CHECK (DiemTK BETWEEN 0 AND 10),
      PRIMARY KEY (MaSV, MaMH, HocKy)
    );

    INSERT INTO KHOA VALUES ('CNTT','Khoa Công nghệ Thông tin'),('KT','Khoa Kinh tế');
    INSERT INTO LOP VALUES
      ('25TH1','ĐH Tin học K25A',2025,'CNTT'),
      ('25TH2','ĐH Tin học K25B',2025,'CNTT'),
      ('25KT1','ĐH Kế toán K25',2025,'KT');
    INSERT INTO SINHVIEN VALUES
      ('25SV001','Nguyễn Văn An','2007-04-12','Nam','25TH2'),
      ('25SV002','Trần Thị Bình','2007-09-05','Nữ','25TH2'),
      ('25SV003','Lê Minh Chi','2007-11-20','Nữ','25TH2'),
      ('25SV004','Phạm Quốc Dũng','2007-02-18','Nam','25TH1'),
      ('25SV005','Nguyễn Hoàng Em','2007-07-30','Nam',NULL);
    INSERT INTO MONHOC VALUES
      ('D101CD4','Cơ sở dữ liệu',3),
      ('D102LTC','Lập trình C căn bản',3),
      ('D103CTDL','Cấu trúc dữ liệu & GT',4),
      ('D104MMT','Mạng máy tính',3);
    INSERT INTO DANGKY VALUES
      ('25SV001','D101CD4','HK2_2627',8.5,8.5,8.5),
      ('25SV001','D102LTC','HK2_2627',7.5,8.0,7.8),
      ('25SV002','D101CD4','HK2_2627',9.0,9.0,9.0),
      ('25SV002','D103CTDL','HK2_2627',8.0,8.5,8.3),
      ('25SV003','D101CD4','HK2_2627',4.5,4.0,4.2),
      ('25SV004','D101CD4','HK2_2627',7.0,7.5,7.3);
  `;

  async function getEngine() {
    if (!SQL_ENGINE) {
      SQL_ENGINE = await initSqlJs({ locateFile: f => 'https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/' + f });
    }
    return SQL_ENGINE;
  }

  async function freshDb() {
    const SQL = await getEngine();
    const db = new SQL.Database();
    db.run(SEED_SQL);
    return db;
  }

  function renderResultTable(resArr) {
    if (!resArr || !resArr.length) {
      return '<div class="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">✓ Đã thực thi câu lệnh thành công!</div>';
    }
    return resArr.map(t => `
      <div class="overflow-x-auto rounded-lg border border-slate-200 bg-white mt-2">
        <table class="w-full text-xs">
          <thead><tr class="bg-navy text-white">${t.columns.map(c => `<th class="px-2.5 py-1.5 text-left font-mono">${c}</th>`).join('')}</tr></thead>
          <tbody>${t.values.map((r, ri) => `<tr class="border-b border-slate-100 ${ri % 2 ? 'bg-slate-50' : ''}">${r.map(v => `<td class="px-2.5 py-1.5 font-mono">${v === null ? '<span class="text-red-500 font-bold">NULL</span>' : v}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
      </div>
    `).join('');
  }

  // ==========================================================================
  // 1. INLINE LIVE SQL BOXES INSIDE LECTURES (CHAPTERS 3 & 4)
  // ==========================================================================
  const inlineLessons = [
    {
      id: 'in-ch3-where',
      target: 'live-ch3-where',
      title: 'Thực hành ngay tại bài giảng 3.2: Lọc dữ liệu với WHERE, LIKE, BETWEEN & IS NULL',
      presets: [
        { label: '1. Tìm SV họ Nguyễn (LIKE)', sql: "SELECT MaSV, HoTen, NgaySinh, MaLop\nFROM SINHVIEN\nWHERE HoTen LIKE 'Nguyễn%';" },
        { label: '2. Bẫy IS NULL (SV chưa phân lớp)', sql: "-- Hãy thử sửa IS NULL thành = NULL để thấy lỗi sai kinh điển!\nSELECT MaSV, HoTen, MaLop\nFROM SINHVIEN\nWHERE MaLop IS NULL;" },
        { label: '3. Lọc điểm từ 7.5 đến 9.0', sql: "SELECT MaSV, MaMH, DiemTK\nFROM DANGKY\nWHERE DiemTK BETWEEN 7.5 AND 9.0\nORDER BY DiemTK DESC;" }
      ]
    },
    {
      id: 'in-ch3-group',
      target: 'live-ch3-group',
      title: 'Thực hành ngay tại bài giảng 3.2.6 – 3.3: JOIN, GROUP BY/HAVING & Cập nhật dữ liệu',
      presets: [
        { label: '1. Thống kê sĩ số từng lớp (LEFT JOIN)', sql: "SELECT l.MaLop, l.TenLop, COUNT(sv.MaSV) AS SiSo\nFROM LOP l\nLEFT JOIN SINHVIEN sv ON l.MaLop = sv.MaLop\nGROUP BY l.MaLop, l.TenLop;" },
        { label: '2. Lọc SV có ĐTB >= 8.0 (HAVING)', sql: "SELECT sv.MaSV, sv.HoTen, COUNT(dk.MaMH) AS SoMon, ROUND(AVG(dk.DiemTK), 2) AS DiemTB\nFROM SINHVIEN sv\nJOIN DANGKY dk ON sv.MaSV = dk.MaSV\nGROUP BY sv.MaSV, sv.HoTen\nHAVING AVG(dk.DiemTK) >= 8.0;" },
        { label: '3. Thêm mới & Xem kết quả (INSERT)', sql: "INSERT INTO MONHOC(MaMH, TenMH, SoTinChi) VALUES ('D105AI', 'Trí tuệ nhân tạo', 3);\nSELECT * FROM MONHOC;" }
      ]
    },
    {
      id: 'in-ch4-trig',
      target: 'live-ch4-trig',
      title: 'Thực hành ngay tại bài giảng Chương 4: Thử chạy thật Ràng buộc CHECK, VIEW & TRIGGER!',
      presets: [
        { label: '1. Tạo VIEW danh sách lớp 25TH2', sql: "CREATE VIEW vw_Lop25TH2 AS\nSELECT MaSV, HoTen, NgaySinh, GioiTinh FROM SINHVIEN WHERE MaLop = '25TH2';\n\nSELECT * FROM vw_Lop25TH2;" },
        { label: '2. Tạo TRIGGER tự tính Điểm TK', sql: "CREATE TRIGGER trg_AutoDiemTK AFTER INSERT ON DANGKY\nBEGIN\n  UPDATE DANGKY\n  SET DiemTK = ROUND(0.4 * NEW.DiemQT + 0.6 * NEW.DiemThi, 1)\n  WHERE MaSV = NEW.MaSV AND MaMH = NEW.MaMH AND HocKy = NEW.HocKy;\nEND;\n\n-- Chèn thử không cần nhập DiemTK, xem Trigger tự tính ra 8.6!\nINSERT INTO DANGKY(MaSV, MaMH, HocKy, DiemQT, DiemThi) VALUES ('25SV003', 'D102LTC', 'HK2_2627', 8.0, 9.0);\nSELECT * FROM DANGKY WHERE MaSV = '25SV003';" },
        { label: '3. Thử vi phạm CHECK (Điểm = 15)', sql: "-- Chạy thử để xem HQTCSDL chặn lỗi vi phạm CHECK (0..10) ngay lập tức!\nINSERT INTO DANGKY VALUES ('25SV001', 'D104MMT', 'HK2_2627', 15.0, 9.0, 11.4);" }
      ]
    }
  ];

  window.loadInlinePreset = function (boxId, pIdx) {
    const lesson = inlineLessons.find(x => x.id === boxId);
    if (!lesson) return;
    document.getElementById(boxId + '-sql').value = lesson.presets[pIdx].sql;
    runInlineBox(boxId);
  };

  window.runInlineBox = async function (boxId) {
    const sqlText = document.getElementById(boxId + '-sql').value;
    const outEl = document.getElementById(boxId + '-out');
    outEl.innerHTML = '<div class="text-xs text-slate-500">Đang thực thi...</div>';
    try {
      const db = await freshDb();
      const res = db.exec(sqlText);
      outEl.innerHTML = renderResultTable(res);
      db.close();
    } catch (err) {
      outEl.innerHTML = `<div class="p-3 rounded-lg bg-red-50 border border-red-300 text-red-800 text-xs font-mono">🛑 HQTCSDL báo lỗi: ${err.message}</div>`;
    }
  };

  function mountInlineLessons() {
    inlineLessons.forEach(ls => {
      const container = document.getElementById(ls.target);
      if (!container) return;
      container.innerHTML = `
        <div class="rounded-2xl border-2 border-emerald-300 bg-gradient-to-br from-emerald-50/70 to-slate-50 p-4 shadow-sm space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[11px] font-extrabold uppercase">Live SQL</span>
              <span class="font-bold text-navy text-xs md:text-sm">${ls.title}</span>
            </div>
            <div class="flex flex-wrap gap-1.5 text-xs">
              ${ls.presets.map((p, idx) => `
                <button onclick="loadInlinePreset('${ls.id}', ${idx})" class="px-2.5 py-1 bg-white hover:bg-emerald-100 border border-emerald-300 text-emerald-900 font-semibold rounded-lg transition">${p.label}</button>
              `).join('')}
            </div>
          </div>
          <textarea id="${ls.id}-sql" rows="4" class="sql-editor w-full p-3 text-xs bg-slate-900 text-emerald-300 rounded-xl border border-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500">${ls.presets[0].sql}</textarea>
          <div>
            <button onclick="runInlineBox('${ls.id}')" class="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow">▶ Chạy thử trực tiếp</button>
            <span class="text-[11px] text-slate-500 ml-2">Bạn có thể tự sửa câu lệnh trên rồi bấm Chạy để quan sát kết quả!</span>
          </div>
          <div id="${ls.id}-out"></div>
        </div>
      `;
      runInlineBox(ls.id);
    });
  }

  // ==========================================================================
  // 2. INTERACTIVE PRACTICE HUB: EXERCISES #1 -> #6 (AUTO-GRADED ON FORM!)
  // ==========================================================================
  const solvedSet = new Set();

  function updateProgressBadge() {
    const b = document.getElementById('labProgressBadge');
    if (b) b.textContent = `Đã hoàn thành: ${solvedSet.size} / 12 thử thách`;
  }

  // --- EXERCISE #1 (CH1): INTERACTIVE ER -> RELATIONAL SCHEMA BUILDER ---
  window.checkEx1 = function () {
    const q1 = document.getElementById('ex1-q1').value; // KHACHHANG - HOADON (1-N)
    const q2 = document.getElementById('ex1-q2').value; // HOADON - SANPHAM (N-M)
    const q3 = document.getElementById('ex1-q3').value; // PK of CHITIET_HD
    const out = document.getElementById('ex1-out');

    const errors = [];
    if (q1 !== 'hoadon_makh') errors.push('• Quan hệ 1–N giữa KHACHHANG (1) và HOADON (N): Phải đưa MaKH từ bên 1 sang làm Khóa ngoại (FK) trong bảng HOADON (bên N).');
    if (q2 !== 'chitiet_table') errors.push('• Quan hệ N–M giữa HOADON và SANPHAM: Phải tách thành bảng trung gian CHITIET_HD chứa SoLuong và DonGiaBan.');
    if (q3 !== 'sohd_masp') errors.push('• Khóa chính của bảng trung gian CHITIET_HD phải là cặp khóa tổ hợp (SoHD, MaSP)!');

    if (!errors.length) {
      solvedSet.add('ex1');
      updateProgressBadge();
      out.innerHTML = `<div class="p-3.5 rounded-xl bg-emerald-50 border border-emerald-400 text-emerald-950 text-xs font-semibold">
        🎉 <strong>CHÍNH XÁC 100%!</strong> Lược đồ chuẩn của Bài toán Quản lý Bán hàng:<br>
        <code>KHACHHANG(<u>MaKH</u>, HoTen, SDT)</code> • <code>NHANVIEN(<u>MaNV</u>, HoTen)</code> • <code>HOADON(<u>SoHD</u>, NgayLap, MaKH [FK], MaNV [FK])</code> • <code>SANPHAM(<u>MaSP</u>, TenSP, DonGia)</code> • <code>CHITIET_HD(<u>SoHD [FK], MaSP [FK]</u>, SoLuong, DonGiaBan)</code>.
      </div>`;
    } else {
      out.innerHTML = `<div class="p-3.5 rounded-xl bg-red-50 border border-red-300 text-red-900 text-xs space-y-1">
        <div class="font-bold">❌ Chưa chính xác, hãy xem gợi ý sửa:</div>
        ${errors.map(e => `<div>${e}</div>`).join('')}
      </div>`;
    }
  };

  // --- EXERCISE #2 (CH2): INTERACTIVE CLOSURE & 3NF CHECKER ---
  window.checkEx2 = function () {
    const bdRaw = (document.getElementById('ex2-bd').value || '').toUpperCase().replace(/[^A-Z]/g, '');
    const keyChoice = document.getElementById('ex2-keys').value;
    const nfChoice = document.getElementById('ex2-3nf').value;
    const out = document.getElementById('ex2-out');

    const bdSet = new Set(bdRaw.split(''));
    const expectedBD = ['A', 'B', 'C', 'D', 'E', 'G'];
    const bdOk = bdSet.size === 6 && expectedBD.every(c => bdSet.has(c));

    const errors = [];
    if (!bdOk) errors.push('• Tính (BD)⁺ chưa đủ: Từ D → EG có {B,D,E,G}; từ BE → C có thêm C; từ C → A có thêm A ⇒ (BD)⁺ = {A, B, C, D, E, G}!');
    if (keyChoice !== '4keys') errors.push('• Các khóa chỉ định tối tiểu của R: Tập nguồn là {B} (vì B không bao giờ xuất hiện ở vế phải). Kết hợp thêm 1 thuộc tính để bao đóng phủ hết R ta được đúng 4 khóa chỉ định: BC, BD, AB, BE!');
    if (nfChoice !== '4tables') errors.push('• Chuẩn hóa 3NF bảng DONHANG: Phải tách thành 4 bảng (KHACHHANG, SANPHAM, HOADON, CHITIET_HD) để khử cả phụ thuộc bộ phận (2NF) lẫn bắc cầu SoHD → MaKH → TenKH (3NF)!');

    if (!errors.length) {
      solvedSet.add('ex2');
      updateProgressBadge();
      out.innerHTML = `<div class="p-3.5 rounded-xl bg-emerald-50 border border-emerald-400 text-emerald-950 text-xs font-semibold">
        🎉 <strong>XUẤT SẮC!</strong> Bạn đã giải đúng trọn vẹn Bài tập #2 (Bao đóng, Tìm tất cả Khóa chỉ định &amp; Chuẩn hóa 3NF)!
      </div>`;
    } else {
      out.innerHTML = `<div class="p-3.5 rounded-xl bg-red-50 border border-red-300 text-red-900 text-xs space-y-1">
        <div class="font-bold">❌ Kiểm tra lại các ý sau:</div>
        ${errors.map(e => `<div>${e}</div>`).join('')}
      </div>`;
    }
  };

  // --- EXERCISES #3, #4, #5: LEETCODE/SQLBOLT AUTO-GRADED SQL CHALLENGES ---
  const sqlChallenges = [
    {
      id: 'sql1',
      week: 'Bài tập #3 (Tuần 4 – SQL Cơ bản)',
      title: 'Thử thách 1: Liệt kê danh sách sinh viên lớp 25TH2',
      prompt: 'Viết câu lệnh lấy các cột <code>MaSV, HoTen, NgaySinh</code> của các sinh viên thuộc lớp <code>\'25TH2\'</code>, sắp xếp theo <code>MaSV</code> tăng dần.',
      starter: "SELECT MaSV, HoTen, NgaySinh\nFROM SINHVIEN\nWHERE ... ;",
      solution: "SELECT MaSV, HoTen, NgaySinh FROM SINHVIEN WHERE MaLop = '25TH2' ORDER BY MaSV ASC;",
      hint: "Dùng mệnh đề WHERE MaLop = '25TH2' ORDER BY MaSV ASC"
    },
    {
      id: 'sql2',
      week: 'Bài tập #3 (Tuần 4 – SQL Cơ bản)',
      title: 'Thử thách 2: Tìm sinh viên chưa được phân lớp (Xử lý NULL)',
      prompt: 'Viết câu lệnh lấy <code>MaSV, HoTen</code> của những sinh viên hiện chưa có mã lớp (<code>MaLop</code> mang giá trị <code>NULL</code>).',
      starter: "SELECT MaSV, HoTen\nFROM SINHVIEN\nWHERE ... ;",
      solution: "SELECT MaSV, HoTen FROM SINHVIEN WHERE MaLop IS NULL;",
      hint: "Nhớ dùng MaLop IS NULL (tuyệt đối không dùng = NULL!)"
    },
    {
      id: 'sql3',
      week: 'Bài tập #3 (Tuần 4 – SQL Cơ bản)',
      title: 'Thử thách 3: Tìm các môn học có từ 3 tín chỉ trở lên và tên bắt đầu bằng chữ "C"',
      prompt: 'Lấy <code>MaMH, TenMH, SoTinChi</code> từ bảng <code>MONHOC</code> thỏa mãn <code>SoTinChi &gt;= 3</code> và <code>TenMH</code> bắt đầu bằng chữ <code>\'C\'</code>.',
      starter: "SELECT MaMH, TenMH, SoTinChi\nFROM MONHOC\nWHERE ... ;",
      solution: "SELECT MaMH, TenMH, SoTinChi FROM MONHOC WHERE SoTinChi >= 3 AND TenMH LIKE 'C%';",
      hint: "Kết hợp điều kiện: SoTinChi >= 3 AND TenMH LIKE 'C%'"
    },
    {
      id: 'sql4',
      week: 'Bài tập #4 (Tuần 5 – JOIN & GROUP BY)',
      title: 'Thử thách 4: Thống kê sĩ số TẤT CẢ các lớp (kể cả lớp 0 sinh viên)',
      prompt: 'Liệt kê <code>MaLop, TenLop</code> và số lượng sinh viên (đặt tên cột là <code>SiSo</code>) của tất cả các lớp trong bảng <code>LOP</code> (lớp <code>25KT1</code> chưa có SV phải hiện <code>0</code>), sắp xếp theo <code>MaLop</code> tăng dần.',
      starter: "SELECT l.MaLop, l.TenLop, COUNT(sv.MaSV) AS SiSo\nFROM LOP l\n-- Chọn phép JOIN và GROUP BY phù hợp:\n",
      solution: "SELECT l.MaLop, l.TenLop, COUNT(sv.MaSV) AS SiSo FROM LOP l LEFT JOIN SINHVIEN sv ON l.MaLop = sv.MaLop GROUP BY l.MaLop, l.TenLop ORDER BY l.MaLop ASC;",
      hint: "Dùng LEFT JOIN SINHVIEN sv ON l.MaLop = sv.MaLop và COUNT(sv.MaSV) (không dùng COUNT(*) vì dòng NULL sẽ đếm thành 1!)."
    },
    {
      id: 'sql5',
      week: 'Bài tập #4 (Tuần 5 – GROUP BY & HAVING)',
      title: 'Thử thách 5: Lọc sinh viên Giỏi có Điểm trung bình >= 8.0',
      prompt: 'Liệt kê <code>MaSV, HoTen</code> và điểm trung bình <code>ROUND(AVG(DiemTK), 2) AS DiemTB</code> của những sinh viên có điểm trung bình các môn đã học từ <code>8.0</code> trở lên, sắp xếp <code>DiemTB</code> giảm dần.',
      starter: "SELECT sv.MaSV, sv.HoTen, ROUND(AVG(dk.DiemTK), 2) AS DiemTB\nFROM SINHVIEN sv\nJOIN DANGKY dk ON sv.MaSV = dk.MaSV\n-- Viết tiếp GROUP BY, HAVING, ORDER BY:\n",
      solution: "SELECT sv.MaSV, sv.HoTen, ROUND(AVG(dk.DiemTK), 2) AS DiemTB FROM SINHVIEN sv JOIN DANGKY dk ON sv.MaSV = dk.MaSV GROUP BY sv.MaSV, sv.HoTen HAVING AVG(dk.DiemTK) >= 8.0 ORDER BY DiemTB DESC;",
      hint: "GROUP BY sv.MaSV, sv.HoTen HAVING AVG(dk.DiemTK) >= 8.0 ORDER BY DiemTB DESC"
    },
    {
      id: 'sql6',
      week: 'Bài tập #4 (Tuần 5 – Truy vấn con Subquery)',
      title: 'Thử thách 6: Tìm môn học CHƯA CÓ sinh viên nào đăng ký',
      prompt: 'Liệt kê <code>MaMH, TenMH</code> từ bảng <code>MONHOC</code> mà chưa xuất hiện trong bảng <code>DANGKY</code> (sử dụng <code>NOT EXISTS</code> hoặc <code>NOT IN</code>).',
      starter: "SELECT MaMH, TenMH\nFROM MONHOC mh\nWHERE ... ;",
      solution: "SELECT MaMH, TenMH FROM MONHOC mh WHERE NOT EXISTS (SELECT 1 FROM DANGKY dk WHERE dk.MaMH = mh.MaMH);",
      hint: "WHERE NOT EXISTS (SELECT 1 FROM DANGKY dk WHERE dk.MaMH = mh.MaMH)"
    },
    {
      id: 'sql7',
      week: 'Bài tập #5 (Tuần 7 Sáng – Chương 4: Tạo VIEW)',
      title: 'Thử thách 7: Tạo Khung nhìn (VIEW) kết quả học tập',
      prompt: 'Hãy viết câu lệnh tạo khung nhìn tên <code>vw_BangDiem</code> gồm 3 cột <code>MaSV, MaMH, DiemTK</code> lấy từ bảng <code>DANGKY</code> cho các môn có <code>DiemTK &gt;= 5.0</code>.',
      starter: "CREATE VIEW vw_BangDiem AS\nSELECT ... ;",
      verifyQuery: "SELECT * FROM vw_BangDiem ORDER BY MaSV, MaMH;",
      solution: "CREATE VIEW vw_BangDiem AS SELECT MaSV, MaMH, DiemTK FROM DANGKY WHERE DiemTK >= 5.0;",
      hint: "CREATE VIEW vw_BangDiem AS SELECT MaSV, MaMH, DiemTK FROM DANGKY WHERE DiemTK >= 5.0;"
    },
    {
      id: 'sql8',
      week: 'Bài tập #5 (Tuần 7 Sáng – Chương 4: Viết TRIGGER)',
      title: 'Thử thách 8: Viết TRIGGER tự động tính Điểm Tổng Kết khi thêm mới',
      prompt: 'Hoàn thiện Trigger <code>trg_TinhDiem</code> kích hoạt <code>AFTER INSERT ON DANGKY</code> để tự động cập nhật <code>DiemTK = ROUND(0.4 * NEW.DiemQT + 0.6 * NEW.DiemThi, 1)</code> cho dòng vừa chèn.',
      starter: "CREATE TRIGGER trg_TinhDiem AFTER INSERT ON DANGKY\nBEGIN\n  UPDATE DANGKY\n  SET DiemTK = ROUND(0.4 * NEW.DiemQT + 0.6 * NEW.DiemThi, 1)\n  WHERE MaSV = NEW.MaSV AND MaMH = NEW.MaMH AND HocKy = NEW.HocKy;\nEND;",
      verifySetup: "INSERT INTO DANGKY(MaSV, MaMH, HocKy, DiemQT, DiemThi) VALUES ('25SV004', 'D102LTC', 'HK2_2627', 7.0, 8.0);",
      verifyQuery: "SELECT MaSV, MaMH, DiemQT, DiemThi, DiemTK FROM DANGKY WHERE MaSV = '25SV004' AND MaMH = 'D102LTC';",
      solution: "CREATE TRIGGER trg_TinhDiem AFTER INSERT ON DANGKY BEGIN UPDATE DANGKY SET DiemTK = ROUND(0.4 * NEW.DiemQT + 0.6 * NEW.DiemThi, 1) WHERE MaSV = NEW.MaSV AND MaMH = NEW.MaMH AND HocKy = NEW.HocKy; END;",
      hint: "Giữ đúng điều kiện WHERE MaSV = NEW.MaSV AND MaMH = NEW.MaMH AND HocKy = NEW.HocKy để chỉ cập nhật đúng dòng mới chèn!"
    }
  ];

  let curSqlChalIdx = 0;

  window.selectSqlChallenge = function (idx) {
    curSqlChalIdx = idx;
    renderSqlChallengeArea();
  };

  window.showChallengeHint = function () {
    const ch = sqlChallenges[curSqlChalIdx];
    const h = document.getElementById('chal-hint');
    h.classList.remove('hidden');
    h.innerHTML = `💡 <strong>Gợi ý:</strong> <code>${ch.hint}</code>`;
  };

  window.loadChallengeSolution = function () {
    const ch = sqlChallenges[curSqlChalIdx];
    document.getElementById('chal-editor').value = ch.solution;
  };

  window.gradeCurrentChallenge = async function () {
    const ch = sqlChallenges[curSqlChalIdx];
    const userSql = document.getElementById('chal-editor').value.trim();
    const out = document.getElementById('chal-out');
    out.innerHTML = '<div class="text-xs text-slate-500">Đang chấm tự động trên bộ kiểm thử...</div>';

    try {
      const dbUser = await freshDb();
      const dbRef = await freshDb();

      let userRes, refRes;
      if (ch.verifyQuery) {
        dbUser.run(userSql);
        dbRef.run(ch.solution);
        if (ch.verifySetup) {
          dbUser.run(ch.verifySetup);
          dbRef.run(ch.verifySetup);
        }
        userRes = dbUser.exec(ch.verifyQuery);
        refRes = dbRef.exec(ch.verifyQuery);
      } else {
        userRes = dbUser.exec(userSql);
        refRes = dbRef.exec(ch.solution);
      }

      dbUser.close();
      dbRef.close();

      const uJson = JSON.stringify(userRes.map(x => x.values));
      const rJson = JSON.stringify(refRes.map(x => x.values));

      if (uJson === rJson && refRes.length > 0) {
        solvedSet.add(ch.id);
        updateProgressBadge();
        out.innerHTML = `
          <div class="p-3.5 rounded-xl bg-emerald-50 border-2 border-emerald-400 text-emerald-950 text-xs font-bold">
            🎉 CHÍNH XÁC 100%! Kết quả truy vấn của bạn khớp hoàn toàn với đáp án chuẩn của Giảng viên!
          </div>
          ${renderResultTable(userRes)}
        `;
      } else {
        out.innerHTML = `
          <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-400 text-amber-950 text-xs">
            ⚠️ <strong>Câu lệnh chạy không lỗi cú pháp nhưng kết quả chưa khớp đáp án chuẩn!</strong> Hãy kiểm tra lại số cột, điều kiện lọc hoặc thứ tự sắp xếp.
          </div>
          <div class="grid md:grid-cols-2 gap-3 mt-2">
            <div><div class="text-xs font-bold text-slate-700">Kết quả của bạn:</div>${renderResultTable(userRes)}</div>
            <div><div class="text-xs font-bold text-emerald-800">Kết quả mong đợi:</div>${renderResultTable(refRes)}</div>
          </div>
        `;
      }
    } catch (err) {
      out.innerHTML = `<div class="p-3.5 rounded-xl bg-red-50 border border-red-300 text-red-900 text-xs font-mono">🛑 Lỗi cú pháp SQL: ${err.message}</div>`;
    }
  };

  function renderSqlChallengeArea() {
    const el = document.getElementById('sql-challenges-root');
    if (!el) return;
    const ch = sqlChallenges[curSqlChalIdx];

    el.innerHTML = `
      <div class="flex flex-wrap gap-1.5 pb-3 border-b border-slate-200">
        ${sqlChallenges.map((c, i) => {
          const done = solvedSet.has(c.id);
          return `<button onclick="selectSqlChallenge(${i})" class="px-3 py-1.5 rounded-lg text-xs font-bold transition ${
            curSqlChalIdx === i
              ? 'bg-navy text-white shadow'
              : done
                ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
          }">${done ? '✓ ' : ''}Câu ${i + 1}</button>`;
        }).join('')}
      </div>

      <div class="mt-3 space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="px-2.5 py-0.5 rounded-md bg-blue-100 text-blue-900 text-xs font-bold">${ch.week}</span>
          <span class="text-xs text-slate-500">Bảng có sẵn: <code>KHOA, LOP, SINHVIEN, MONHOC, DANGKY</code></span>
        </div>
        <h4 class="font-bold text-navy text-base">${ch.title}</h4>
        <p class="text-xs md:text-sm text-slate-700 leading-relaxed">${ch.prompt}</p>

        <textarea id="chal-editor" rows="5" class="sql-editor w-full p-3.5 text-xs md:text-sm bg-slate-900 text-emerald-300 rounded-xl border border-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500">${ch.starter}</textarea>

        <div class="flex flex-wrap items-center gap-2">
          <button onclick="gradeCurrentChallenge()" class="px-5 py-2 bg-teal-600 hover:bg-teal-700 text-white text-xs md:text-sm font-bold rounded-xl shadow transition">▶ Chạy &amp; Chấm tự động</button>
          <button onclick="showChallengeHint()" class="px-3.5 py-2 bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold rounded-xl transition">💡 Xem gợi ý</button>
          <button onclick="loadChallengeSolution()" class="px-3.5 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-semibold rounded-xl transition">Xem đáp án mẫu</button>
        </div>
        <div id="chal-hint" class="hidden p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950"></div>
        <div id="chal-out"></div>
      </div>
    `;
  }

  // --- EXERCISE #6 (CH5): INTERACTIVE RBAC SECURITY SCENARIO GRADER ---
  window.checkEx6 = function () {
    const g1 = document.getElementById('ex6-q1').value;
    const g2 = document.getElementById('ex6-q2').value;
    const g3 = document.getElementById('ex6-q3').value;
    const out = document.getElementById('ex6-out');

    const errs = [];
    if (g1 !== 'grant_col') errs.push('• Yêu cầu 1: Để Giảng viên chỉ sửa được cột DiemQT và DiemThi (không sửa được MaSV/MaMH), phải dùng GRANT UPDATE(DiemQT, DiemThi) ON DANGKY TO Role_GiangVien.');
    if (g2 !== 'deny_del') errs.push('• Yêu cầu 2: Để cấm tuyệt đối xóa điểm kể cả khi kế thừa quyền từ nhóm khác, phải dùng DENY DELETE ON DANGKY TO Role_GiangVien.');
    if (g3 !== 'revoke_opt') errs.push('• Yêu cầu 3: Để thu hồi quyền SELECT đã cấp kèm thu hồi dây chuyền người được cấp lại, phải dùng REVOKE SELECT ON SINHVIEN FROM gv_minh CASCADE.');

    if (!errs.length) {
      solvedSet.add('ex6');
      updateProgressBadge();
      out.innerHTML = `<div class="p-3.5 rounded-xl bg-emerald-50 border border-emerald-400 text-emerald-950 text-xs font-bold">
        🎉 CHÍNH XÁC 100%! Kịch bản phân quyền RBAC của bạn đảm bảo chặt chẽ nguyên tắc Tối thiểu đặc quyền (Least Privilege) trên SQL Server!
      </div>`;
    } else {
      out.innerHTML = `<div class="p-3.5 rounded-xl bg-red-50 border border-red-300 text-red-900 text-xs space-y-1">
        <div class="font-bold">❌ Chưa đạt yêu cầu an toàn bảo mật:</div>
        ${errs.map(e => `<div>${e}</div>`).join('')}
      </div>`;
    }
  };

  function bootLabModule() {
    mountInlineLessons();
    renderSqlChallengeArea();
    updateProgressBadge();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootLabModule);
  } else {
    bootLabModule();
  }
})();
