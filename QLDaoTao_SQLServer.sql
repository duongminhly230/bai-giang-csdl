/* ============================================================================
   KỊCH BẢN THỰC HÀNH CƠ SỞ DỮ LIỆU XUYÊN SUỐT (CHƯƠNG 3, 4, 5)
   Học phần: Cơ sở dữ liệu (D101CD4) - Lớp 25TH2 - Phòng máy 12
   Giảng viên: ThS. Dương Minh Lý - Trường ĐH KTCN Long An
   Hệ quản trị: Microsoft SQL Server (T-SQL)
   ============================================================================ */

USE master;
GO
IF DB_ID('QL_DaoTao') IS NOT NULL
BEGIN
    ALTER DATABASE QL_DaoTao SET SINGLE_USER WITH ROLLBACK IMMEDIATE;
    DROP DATABASE QL_DaoTao;
END
GO

CREATE DATABASE QL_DaoTao;
GO
USE QL_DaoTao;
GO

-- ============================================================================
-- PHẦN 1: TẠO BẢNG & RÀNG BUỘC TOÀN VẸN (CHƯƠNG 3 & CHƯƠNG 4)
-- ============================================================================
CREATE TABLE KHOA (
    MaKhoa VARCHAR(10) PRIMARY KEY,
    TenKhoa NVARCHAR(100) NOT NULL UNIQUE,
    DienThoai VARCHAR(15)
);

CREATE TABLE LOP (
    MaLop VARCHAR(10) PRIMARY KEY,
    TenLop NVARCHAR(80) NOT NULL,
    KhoaHoc INT NOT NULL CHECK (KhoaHoc >= 2020),
    MaKhoa VARCHAR(10) NOT NULL FOREIGN KEY REFERENCES KHOA(MaKhoa)
);

CREATE TABLE SINHVIEN (
    MaSV VARCHAR(10) PRIMARY KEY,
    HoTen NVARCHAR(80) NOT NULL,
    NgaySinh DATE NOT NULL,
    GioiTinh NVARCHAR(5) DEFAULT N'Nam' CHECK (GioiTinh IN (N'Nam', N'Nữ')),
    DiaChi NVARCHAR(150),
    Email VARCHAR(100) UNIQUE,
    MaLop VARCHAR(10) FOREIGN KEY REFERENCES LOP(MaLop) ON UPDATE CASCADE
);

CREATE TABLE MONHOC (
    MaMH VARCHAR(10) PRIMARY KEY,
    TenMH NVARCHAR(100) NOT NULL,
    SoTinChi INT NOT NULL CHECK (SoTinChi BETWEEN 1 AND 6)
);

CREATE TABLE DANGKY (
    MaSV VARCHAR(10) NOT NULL FOREIGN KEY REFERENCES SINHVIEN(MaSV) ON DELETE CASCADE,
    MaMH VARCHAR(10) NOT NULL FOREIGN KEY REFERENCES MONHOC(MaMH),
    HocKy VARCHAR(15) NOT NULL,
    DiemQT FLOAT CHECK (DiemQT BETWEEN 0 AND 10),
    DiemThi FLOAT CHECK (DiemThi BETWEEN 0 AND 10),
    DiemTK FLOAT CHECK (DiemTK BETWEEN 0 AND 10),
    PRIMARY KEY (MaSV, MaMH, HocKy)
);
GO

-- ============================================================================
-- PHẦN 2: BỔ SUNG DỮ LIỆU MẪU (INSERT - CHƯƠNG 3)
-- ============================================================================
INSERT INTO KHOA VALUES
('CNTT', N'Khoa Công nghệ Thông tin', '02723888111'),
('KT',   N'Khoa Kinh tế - Quản trị',  '02723888222');

INSERT INTO LOP VALUES
('25TH1', N'Đại học Tin học K25A', 2025, 'CNTT'),
('25TH2', N'Đại học Tin học K25B', 2025, 'CNTT'),
('25KT1', N'Đại học Kế toán K25',  2025, 'KT');

INSERT INTO SINHVIEN VALUES
('25SV001', N'Nguyễn Văn An',   '2007-04-12', N'Nam', N'Tân An, Long An',     'an.nv@dla.edu.vn',   '25TH2'),
('25SV002', N'Trần Thị Bình',   '2007-09-05', N'Nữ',  N'Châu Thành, Long An', 'binh.tt@dla.edu.vn', '25TH2'),
('25SV003', N'Lê Minh Chi',     '2007-11-20', N'Nữ',  N'Bến Lức, Long An',    'chi.lm@dla.edu.vn',  '25TH2'),
('25SV004', N'Phạm Quốc Dũng',  '2007-02-18', N'Nam', N'Đức Hòa, Long An',    'dung.pq@dla.edu.vn', '25TH1'),
('25SV005', N'Võ Hoàng Em',     '2007-07-30', N'Nam', N'Cần Đước, Long An',   NULL,                 NULL);

INSERT INTO MONHOC VALUES
('D101CD4', N'Cơ sở dữ liệu',           3),
('D102LTC', N'Lập trình C căn bản',      3),
('D103CTDL',N'Cấu trúc dữ liệu & GT',   4),
('D104MMT', N'Mạng máy tính',            3);

INSERT INTO DANGKY VALUES
('25SV001', 'D101CD4', 'HK2_2627', 8.5, 8.5, 8.5),
('25SV001', 'D102LTC', 'HK2_2627', 7.5, 8.0, 7.8),
('25SV002', 'D101CD4', 'HK2_2627', 9.0, 9.0, 9.0),
('25SV002', 'D103CTDL','HK2_2627', 8.0, 8.5, 8.3),
('25SV003', 'D101CD4', 'HK2_2627', 4.5, 4.0, 4.2),
('25SV004', 'D101CD4', 'HK2_2627', 7.0, 7.5, 7.3);
GO

-- ============================================================================
-- PHẦN 3: TRUY VẤN MẪU (CHƯƠNG 3 - TUẦN 3, 4, 5)
-- ============================================================================
-- 1. Lọc sinh viên lớp 25TH2
SELECT MaSV, HoTen, NgaySinh, DiaChi FROM SINHVIEN WHERE MaLop = '25TH2';

-- 2. LEFT JOIN tìm cả sinh viên chưa được phân lớp
SELECT sv.MaSV, sv.HoTen, ISNULL(l.TenLop, N'Chưa phân lớp') AS TenLop
FROM SINHVIEN sv
LEFT JOIN LOP l ON sv.MaLop = l.MaLop;

-- 3. GROUP BY & HAVING: Thống kê điểm trung bình từng sinh viên (chỉ lấy ĐTB >= 8.0)
SELECT sv.MaSV, sv.HoTen, COUNT(dk.MaMH) AS SoMonHoc, ROUND(AVG(dk.DiemTK), 2) AS DiemTB
FROM SINHVIEN sv
JOIN DANGKY dk ON sv.MaSV = dk.MaSV
GROUP BY sv.MaSV, sv.HoTen
HAVING AVG(dk.DiemTK) >= 8.0;

-- 4. SUBQUERY: Tìm môn học chưa có sinh viên nào đăng ký
SELECT * FROM MONHOC mh
WHERE NOT EXISTS (SELECT 1 FROM DANGKY dk WHERE dk.MaMH = mh.MaMH);
GO

-- 5. STORED PROCEDURE (Mục 3.4): Tra cứu bảng điểm theo Mã SV
CREATE OR ALTER PROCEDURE sp_XemBangDiemSV
    @MaSV VARCHAR(10)
AS
BEGIN
    SELECT sv.MaSV, sv.HoTen, mh.TenMH, mh.SoTinChi, dk.DiemQT, dk.DiemThi, dk.DiemTK
    FROM SINHVIEN sv
    JOIN DANGKY dk ON sv.MaSV = dk.MaSV
    JOIN MONHOC mh ON dk.MaMH = mh.MaMH
    WHERE sv.MaSV = @MaSV;
END;
GO
EXEC sp_XemBangDiemSV @MaSV = '25SV001';
GO

-- ============================================================================
-- PHẦN 4: KHUNG NHÌN (VIEW) & TRIGGER (CHƯƠNG 4 - TUẦN 6, 7)
-- ============================================================================
CREATE OR ALTER VIEW vw_SinhVien_25TH2 AS
SELECT MaSV, HoTen, NgaySinh, GioiTinh, Email
FROM SINHVIEN
WHERE MaLop = '25TH2';
GO

-- Trigger tự động tính Điểm Tổng Kết = 40% Điểm QT + 60% Điểm Thi khi INSERT/UPDATE
CREATE OR ALTER TRIGGER trg_TuDongTinhDiemTK
ON DANGKY
AFTER INSERT, UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE dk
    SET dk.DiemTK = ROUND(0.4 * i.DiemQT + 0.6 * i.DiemThi, 1)
    FROM DANGKY dk
    JOIN inserted i ON dk.MaSV = i.MaSV AND dk.MaMH = i.MaMH AND dk.HocKy = i.HocKy
    WHERE i.DiemQT IS NOT NULL AND i.DiemThi IS NOT NULL;
END;
GO

-- ============================================================================
-- PHẦN 5: PHÂN QUYỀN BẢO MẬT (CHƯƠNG 5 - TUẦN 7 CHIỀU)
-- ============================================================================
/*
CREATE ROLE Role_GiangVien;
GRANT SELECT ON SINHVIEN TO Role_GiangVien;
GRANT SELECT, UPDATE (DiemQT, DiemThi) ON DANGKY TO Role_GiangVien;
DENY DELETE ON DANGKY TO Role_GiangVien;
-- REVOKE UPDATE ON DANGKY FROM Role_GiangVien;
*/
