-- CreateTable
CREATE TABLE "public"."LoaiND" (
    "LoaiND" INTEGER NOT NULL,
    "TenLoaiND" TEXT NOT NULL,

    CONSTRAINT "LoaiND_pkey" PRIMARY KEY ("LoaiND")
);

-- CreateTable
CREATE TABLE "public"."NguoiDung" (
    "MaND" INTEGER NOT NULL,
    "TenND" TEXT NOT NULL,
    "Mail" TEXT NOT NULL,
    "MatKhau" TEXT NOT NULL,
    "LoaiND" INTEGER NOT NULL,
    "TrangThai" TEXT,
    "Avatar" TEXT,
    "MoTaCaNhan" TEXT,
    "NgayDangKy" TIMESTAMP(3) NOT NULL,
    "OnlineMoiNhat" TIMESTAMP(3),
    "SoDT" TEXT,

    CONSTRAINT "NguoiDung_pkey" PRIMARY KEY ("MaND")
);

-- CreateTable
CREATE TABLE "public"."LichSuTimKiem" (
    "MaTimKiem" INTEGER NOT NULL,
    "MaND" INTEGER NOT NULL,
    "NgayTimKiem" TIMESTAMP(3) NOT NULL,
    "NoiDungTimKiem" TEXT NOT NULL,

    CONSTRAINT "LichSuTimKiem_pkey" PRIMARY KEY ("MaTimKiem")
);

-- CreateTable
CREATE TABLE "public"."ThongBaoND" (
    "MaTinNhan" INTEGER NOT NULL,
    "MaND" INTEGER NOT NULL,
    "MaNguoiGui" INTEGER NOT NULL,
    "NgayGuiTin" TIMESTAMP(3) NOT NULL,
    "NoiDungTinNhan" TEXT NOT NULL,
    "SeenTin" BOOLEAN NOT NULL,

    CONSTRAINT "ThongBaoND_pkey" PRIMARY KEY ("MaTinNhan")
);

-- CreateTable
CREATE TABLE "public"."BaoCaoViPhamMonAn" (
    "MaNguoiBaoCao" INTEGER NOT NULL,
    "MaMonAn" INTEGER NOT NULL,
    "LoaiViPham" TEXT NOT NULL,
    "NgayBaoCao" TIMESTAMP(3) NOT NULL,
    "GhiChu" TEXT,

    CONSTRAINT "BaoCaoViPhamMonAn_pkey" PRIMARY KEY ("MaNguoiBaoCao","MaMonAn")
);

-- CreateTable
CREATE TABLE "public"."ViPhamCongDong" (
    "MaNguoiBaoCao" INTEGER NOT NULL,
    "MaBaiViet" INTEGER NOT NULL,
    "LoaiViPham" TEXT NOT NULL,
    "NgayBaoCao" TIMESTAMP(3) NOT NULL,
    "GhiChu" TEXT,

    CONSTRAINT "ViPhamCongDong_pkey" PRIMARY KEY ("MaNguoiBaoCao","MaBaiViet")
);

-- CreateTable
CREATE TABLE "public"."ViPhamDanhGiaMA" (
    "MaNguoiBaoCao" INTEGER NOT NULL,
    "MaND" INTEGER NOT NULL,
    "MaMonAn" INTEGER NOT NULL,
    "LoaiViPham" TEXT NOT NULL,
    "NgayBaoCao" TIMESTAMP(3) NOT NULL,
    "GhiChu" TEXT,

    CONSTRAINT "ViPhamDanhGiaMA_pkey" PRIMARY KEY ("MaNguoiBaoCao","MaND","MaMonAn")
);

-- CreateTable
CREATE TABLE "public"."Chatbox" (
    "MaChatbox" INTEGER NOT NULL,
    "MaND" INTEGER NOT NULL,
    "NgayTao" TIMESTAMP(3) NOT NULL,
    "TruyCapMoiNhat" TIMESTAMP(3),

    CONSTRAINT "Chatbox_pkey" PRIMARY KEY ("MaChatbox")
);

-- CreateTable
CREATE TABLE "public"."LichSuChat" (
    "MaChatbox" INTEGER NOT NULL,
    "MaND" INTEGER NOT NULL,
    "STTChat" INTEGER NOT NULL,
    "NdungChat" TEXT NOT NULL,

    CONSTRAINT "LichSuChat_pkey" PRIMARY KEY ("MaChatbox","MaND","STTChat")
);

-- CreateTable
CREATE TABLE "public"."LoaiThucAn" (
    "MaLoaiTA" INTEGER NOT NULL,
    "TenLoaiTA" TEXT NOT NULL,

    CONSTRAINT "LoaiThucAn_pkey" PRIMARY KEY ("MaLoaiTA")
);

-- CreateTable
CREATE TABLE "public"."MonAn" (
    "MaMonAn" INTEGER NOT NULL,
    "TenMonAn" TEXT NOT NULL,
    "TgiaMonAn" INTEGER NOT NULL,
    "MoTaNgan" TEXT,
    "NgayDang" TIMESTAMP(3) NOT NULL,
    "TgianNau" INTEGER NOT NULL,
    "SoSao" INTEGER NOT NULL,
    "TrangThai" TEXT,
    "HinhAnh1" TEXT,
    "HinhAnh2" TEXT,
    "HinhAnh3" TEXT,

    CONSTRAINT "MonAn_pkey" PRIMARY KEY ("MaMonAn")
);

-- CreateTable
CREATE TABLE "public"."MonAn_LoaiMonAn" (
    "MaMonAn" INTEGER NOT NULL,
    "MaLoaiTA" INTEGER NOT NULL,

    CONSTRAINT "MonAn_LoaiMonAn_pkey" PRIMARY KEY ("MaMonAn","MaLoaiTA")
);

-- CreateTable
CREATE TABLE "public"."NguyenLieu" (
    "STTNL" INTEGER NOT NULL,
    "MaMonAn" INTEGER NOT NULL,
    "TenNL" TEXT NOT NULL,
    "SoLuong" DOUBLE PRECISION NOT NULL,
    "DonViTinh" TEXT NOT NULL,

    CONSTRAINT "NguyenLieu_pkey" PRIMARY KEY ("STTNL","MaMonAn")
);

-- CreateTable
CREATE TABLE "public"."HuongDanNauAn" (
    "MaMonAn" INTEGER NOT NULL,
    "MaBuoc" INTEGER NOT NULL,
    "NdungBuoc" TEXT NOT NULL,

    CONSTRAINT "HuongDanNauAn_pkey" PRIMARY KEY ("MaMonAn","MaBuoc")
);

-- CreateTable
CREATE TABLE "public"."LichSuDanhGia" (
    "MaMonAn" INTEGER NOT NULL,
    "MaND" INTEGER NOT NULL,
    "NgayDanhGia" TIMESTAMP(3) NOT NULL,
    "SoSaoDanhGia" INTEGER NOT NULL,
    "NhanXet" TEXT,

    CONSTRAINT "LichSuDanhGia_pkey" PRIMARY KEY ("MaMonAn","MaND")
);

-- CreateTable
CREATE TABLE "public"."MonAnLuu" (
    "MaND" INTEGER NOT NULL,
    "MaMonAn" INTEGER NOT NULL,
    "NgayLuu" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MonAnLuu_pkey" PRIMARY KEY ("MaND","MaMonAn")
);

-- CreateTable
CREATE TABLE "public"."BaiVietForum" (
    "MaBaiViet" INTEGER NOT NULL,
    "MaNguoiViet" INTEGER NOT NULL,
    "NgayViet" TIMESTAMP(3) NOT NULL,
    "MaBaiTraLoi" INTEGER,
    "NoiDungViet" TEXT NOT NULL,
    "TrangThai" TEXT,

    CONSTRAINT "BaiVietForum_pkey" PRIMARY KEY ("MaBaiViet")
);

-- CreateTable
CREATE TABLE "public"."ThichBaiViet" (
    "MaBaiViet" INTEGER NOT NULL,
    "MaND" INTEGER NOT NULL,

    CONSTRAINT "ThichBaiViet_pkey" PRIMARY KEY ("MaBaiViet","MaND")
);

-- AddForeignKey
ALTER TABLE "public"."NguoiDung" ADD CONSTRAINT "NguoiDung_LoaiND_fkey" FOREIGN KEY ("LoaiND") REFERENCES "public"."LoaiND"("LoaiND") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."LichSuTimKiem" ADD CONSTRAINT "LichSuTimKiem_MaND_fkey" FOREIGN KEY ("MaND") REFERENCES "public"."NguoiDung"("MaND") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ThongBaoND" ADD CONSTRAINT "ThongBaoND_MaND_fkey" FOREIGN KEY ("MaND") REFERENCES "public"."NguoiDung"("MaND") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ThongBaoND" ADD CONSTRAINT "ThongBaoND_MaNguoiGui_fkey" FOREIGN KEY ("MaNguoiGui") REFERENCES "public"."NguoiDung"("MaND") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."BaoCaoViPhamMonAn" ADD CONSTRAINT "BaoCaoViPhamMonAn_MaNguoiBaoCao_fkey" FOREIGN KEY ("MaNguoiBaoCao") REFERENCES "public"."NguoiDung"("MaND") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."BaoCaoViPhamMonAn" ADD CONSTRAINT "BaoCaoViPhamMonAn_MaMonAn_fkey" FOREIGN KEY ("MaMonAn") REFERENCES "public"."MonAn"("MaMonAn") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ViPhamCongDong" ADD CONSTRAINT "ViPhamCongDong_MaNguoiBaoCao_fkey" FOREIGN KEY ("MaNguoiBaoCao") REFERENCES "public"."NguoiDung"("MaND") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ViPhamCongDong" ADD CONSTRAINT "ViPhamCongDong_MaBaiViet_fkey" FOREIGN KEY ("MaBaiViet") REFERENCES "public"."BaiVietForum"("MaBaiViet") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ViPhamDanhGiaMA" ADD CONSTRAINT "ViPhamDanhGiaMA_MaNguoiBaoCao_fkey" FOREIGN KEY ("MaNguoiBaoCao") REFERENCES "public"."NguoiDung"("MaND") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ViPhamDanhGiaMA" ADD CONSTRAINT "ViPhamDanhGiaMA_MaND_fkey" FOREIGN KEY ("MaND") REFERENCES "public"."NguoiDung"("MaND") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ViPhamDanhGiaMA" ADD CONSTRAINT "ViPhamDanhGiaMA_MaMonAn_fkey" FOREIGN KEY ("MaMonAn") REFERENCES "public"."MonAn"("MaMonAn") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Chatbox" ADD CONSTRAINT "Chatbox_MaND_fkey" FOREIGN KEY ("MaND") REFERENCES "public"."NguoiDung"("MaND") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."LichSuChat" ADD CONSTRAINT "LichSuChat_MaChatbox_fkey" FOREIGN KEY ("MaChatbox") REFERENCES "public"."Chatbox"("MaChatbox") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."LichSuChat" ADD CONSTRAINT "LichSuChat_MaND_fkey" FOREIGN KEY ("MaND") REFERENCES "public"."NguoiDung"("MaND") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."MonAn" ADD CONSTRAINT "MonAn_TgiaMonAn_fkey" FOREIGN KEY ("TgiaMonAn") REFERENCES "public"."NguoiDung"("MaND") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."MonAn_LoaiMonAn" ADD CONSTRAINT "MonAn_LoaiMonAn_MaMonAn_fkey" FOREIGN KEY ("MaMonAn") REFERENCES "public"."MonAn"("MaMonAn") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."MonAn_LoaiMonAn" ADD CONSTRAINT "MonAn_LoaiMonAn_MaLoaiTA_fkey" FOREIGN KEY ("MaLoaiTA") REFERENCES "public"."LoaiThucAn"("MaLoaiTA") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."NguyenLieu" ADD CONSTRAINT "NguyenLieu_MaMonAn_fkey" FOREIGN KEY ("MaMonAn") REFERENCES "public"."MonAn"("MaMonAn") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."HuongDanNauAn" ADD CONSTRAINT "HuongDanNauAn_MaMonAn_fkey" FOREIGN KEY ("MaMonAn") REFERENCES "public"."MonAn"("MaMonAn") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."LichSuDanhGia" ADD CONSTRAINT "LichSuDanhGia_MaMonAn_fkey" FOREIGN KEY ("MaMonAn") REFERENCES "public"."MonAn"("MaMonAn") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."LichSuDanhGia" ADD CONSTRAINT "LichSuDanhGia_MaND_fkey" FOREIGN KEY ("MaND") REFERENCES "public"."NguoiDung"("MaND") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."MonAnLuu" ADD CONSTRAINT "MonAnLuu_MaND_fkey" FOREIGN KEY ("MaND") REFERENCES "public"."NguoiDung"("MaND") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."MonAnLuu" ADD CONSTRAINT "MonAnLuu_MaMonAn_fkey" FOREIGN KEY ("MaMonAn") REFERENCES "public"."MonAn"("MaMonAn") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."BaiVietForum" ADD CONSTRAINT "BaiVietForum_MaNguoiViet_fkey" FOREIGN KEY ("MaNguoiViet") REFERENCES "public"."NguoiDung"("MaND") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."BaiVietForum" ADD CONSTRAINT "BaiVietForum_MaBaiTraLoi_fkey" FOREIGN KEY ("MaBaiTraLoi") REFERENCES "public"."BaiVietForum"("MaBaiViet") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ThichBaiViet" ADD CONSTRAINT "ThichBaiViet_MaBaiViet_fkey" FOREIGN KEY ("MaBaiViet") REFERENCES "public"."BaiVietForum"("MaBaiViet") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ThichBaiViet" ADD CONSTRAINT "ThichBaiViet_MaND_fkey" FOREIGN KEY ("MaND") REFERENCES "public"."NguoiDung"("MaND") ON DELETE RESTRICT ON UPDATE CASCADE;
