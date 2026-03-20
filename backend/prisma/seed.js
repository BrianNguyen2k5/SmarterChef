import { PrismaClient } from '@prisma/client'
import { faker } from '@faker-js/faker'

const prisma = new PrismaClient()

async function main() {
  // =====================
  // 1. LoaiND
  // =====================
  const adminLoai = await prisma.loaiND.create({
    data: { LoaiND: 1, TenLoaiND: 'Admin' }
  })
  const userLoai = await prisma.loaiND.create({
    data: { LoaiND: 2, TenLoaiND: 'User' }
  })

  // =====================
  // 2. NguoiDung
  // =====================
  const admin = await prisma.nguoiDung.create({
    data: {
      MaND: 1,
      TenND: "Admin System",
      Mail: "admin@smarterchef.com",
      MatKhau: "hashed_password",
      LoaiND: adminLoai.LoaiND,
      TrangThai: "active",
      NgayDangKy: new Date(),
    }
  })

  const users = await Promise.all(
    Array.from({ length: 20 }).map((_, i) =>
      prisma.nguoiDung.create({
        data: {
          MaND: i + 2,
          TenND: faker.person.fullName(),
          Mail: faker.internet.email(),
          MatKhau: faker.internet.password(),
          LoaiND: userLoai.LoaiND,
          TrangThai: faker.helpers.arrayElement(["active", "banned", "inactive"]),
          Avatar: faker.image.avatar(),
          MoTaCaNhan: faker.lorem.sentence(),
          NgayDangKy: faker.date.past(),
          OnlineMoiNhat: faker.date.recent(),
          SoDT: "0" + faker.string.numeric(9),
        }
      })
    )
  )

  // =====================
  // 3. LichSuTimKiem
  // =====================
  for (const u of users) {
    for (let i = 0; i < 3; i++) {
      await prisma.lichSuTimKiem.create({
        data: {
          MaTimKiem: faker.number.int({ min: 1000, max: 9999 }),
          MaND: u.MaND,
          NgayTimKiem: faker.date.recent(),
          NoiDungTimKiem: faker.commerce.productName()
        }
      })
    }
  }

  // =====================
  // 4. Chatbox + LichSuChat
  // =====================
  for (let i = 0; i < 5; i++) {
    const randomUser = faker.helpers.arrayElement(users)
    const chatbox = await prisma.chatbox.create({
      data: {
        MaChatbox: faker.number.int({ min: 500, max: 999 }),
        MaND: randomUser.MaND,
        NgayTao: faker.date.past(),
        TruyCapMoiNhat: faker.date.recent(),
      }
    })

    for (let j = 0; j < 10; j++) {
      const chatter = faker.helpers.arrayElement(users)
      await prisma.lichSuChat.create({
        data: {
          MaChatbox: chatbox.MaChatbox,
          MaND: chatter.MaND,
          STTChat: j + 1,
          NdungChat: faker.lorem.sentence()
        }
      })
    }
  }

  // =====================
  // 5. LoaiThucAn
  // =====================
  const loaiList = await Promise.all(
    ["Món chính", "Ăn vặt", "Tráng miệng", "Chay", "Nướng"].map((ten, i) =>
      prisma.loaiThucAn.create({
        data: { MaLoaiTA: i + 1, TenLoaiTA: ten }
      })
    )
  )

  // =====================
  // 6. MonAn + MonAn_LoaiMonAn + NguyenLieu + HuongDanNauAn
  // =====================
  const allMonAn = []
  for (const u of users) {
    for (let j = 0; j < 2; j++) {
      const monAn = await prisma.monAn.create({
        data: {
          MaMonAn: faker.number.int({ min: 10000, max: 99999 }),
          TenMonAn: faker.food.dish(),
          TgiaMonAn: u.MaND,
          MoTaNgan: faker.lorem.sentence(),
          NgayDang: faker.date.recent(),
          TgianNau: faker.number.int({ min: 10, max: 120 }),
          SoSao: faker.number.int({ min: 1, max: 5 }),
          TrangThai: "hien",
          HinhAnh1: faker.image.url()
        }
      })
      allMonAn.push(monAn)

      // gắn loại món
      await prisma.monAn_LoaiMonAn.create({
        data: {
          MaMonAn: monAn.MaMonAn,
          MaLoaiTA: faker.helpers.arrayElement(loaiList).MaLoaiTA
        }
      })

      // nguyên liệu
      for (let k = 0; k < 3; k++) {
        await prisma.nguyenLieu.create({
          data: {
            STTNL: k + 1,
            MaMonAn: monAn.MaMonAn,
            TenNL: faker.commerce.product(),
            SoLuong: faker.number.float({ min: 1, max: 500, precision: 0.1 }),
            DonViTinh: "g"
          }
        })
      }

      // hướng dẫn
      for (let k = 0; k < 3; k++) {
        await prisma.huongDanNauAn.create({
          data: {
            MaMonAn: monAn.MaMonAn,
            MaBuoc: k + 1,
            NdungBuoc: faker.lorem.sentence()
          }
        })
      }
    }
  }

  // =====================
  // 7. LichSuDanhGia + MonAnLuu
  // =====================
  for (const u of users) {
    const randomMonAn = faker.helpers.arrayElements(allMonAn, 3)
    for (const m of randomMonAn) {
      await prisma.lichSuDanhGia.create({
        data: {
          MaMonAn: m.MaMonAn,
          MaND: u.MaND,
          NgayDanhGia: faker.date.recent(),
          SoSaoDanhGia: faker.number.int({ min: 1, max: 5 }),
          NhanXet: faker.lorem.sentence()
        }
      })

      await prisma.monAnLuu.create({
        data: {
          MaND: u.MaND,
          MaMonAn: m.MaMonAn,
          NgayLuu: faker.date.recent()
        }
      })
    }
  }

  // =====================
  // 8. BaiVietForum + ThichBaiViet
  // =====================
  const allBaiViet = []
  for (const u of users) {
    const bv = await prisma.baiVietForum.create({
      data: {
        MaBaiViet: faker.number.int({ min: 10000, max: 99999 }),
        MaNguoiViet: u.MaND,
        NgayViet: faker.date.recent(),
        NoiDungViet: faker.lorem.paragraph(),
        TrangThai: "hien",
      }
    })
    allBaiViet.push(bv)

    // reply
    await prisma.baiVietForum.create({
      data: {
        MaBaiViet: faker.number.int({ min: 10000, max: 99999 }),
        MaNguoiViet: u.MaND,
        NgayViet: faker.date.recent(),
        NoiDungViet: faker.lorem.sentence(),
        TrangThai: "hien",
        MaBaiTraLoi: bv.MaBaiViet,
      }
    })
  }

  // thích bài
  for (const bv of allBaiViet) {
    const liker = faker.helpers.arrayElement(users)
    await prisma.thichBaiViet.create({
      data: {
        MaBaiViet: bv.MaBaiViet,
        MaND: liker.MaND
      }
    })
  }

  // =====================
  // 9. ViPham (MonAn, CongDong, DanhGiaMA)
  // =====================
  for (let i = 0; i < 5; i++) {
    const user = faker.helpers.arrayElement(users)
    const mon = faker.helpers.arrayElement(allMonAn)
    await prisma.baoCaoViPhamMonAn.create({
      data: {
        MaNguoiBaoCao: user.MaND,
        MaMonAn: mon.MaMonAn,
        LoaiViPham: "Spam",
        NgayBaoCao: faker.date.recent(),
        GhiChu: faker.lorem.sentence()
      }
    })
  }

  for (let i = 0; i < 5; i++) {
    const user = faker.helpers.arrayElement(users)
    const bv = faker.helpers.arrayElement(allBaiViet)
    await prisma.viPhamCongDong.create({
      data: {
        MaNguoiBaoCao: user.MaND,
        MaBaiViet: bv.MaBaiViet,
        LoaiViPham: "Ngôn từ không phù hợp",
        NgayBaoCao: faker.date.recent(),
        GhiChu: faker.lorem.sentence()
      }
    })
  }

  for (let i = 0; i < 5; i++) {
    const nguoiBaoCao = faker.helpers.arrayElement(users)
    const nguoiBi = faker.helpers.arrayElement(users)
    const mon = faker.helpers.arrayElement(allMonAn)
    await prisma.viPhamDanhGiaMA.create({
      data: {
        MaNguoiBaoCao: nguoiBaoCao.MaND,
        MaND: nguoiBi.MaND,
        MaMonAn: mon.MaMonAn,
        LoaiViPham: "Đánh giá giả mạo",
        NgayBaoCao: faker.date.recent(),
        GhiChu: faker.lorem.sentence()
      }
    })
  }

  console.log("✅ Seed dữ liệu đủ 18 bảng hoàn tất")
}

main()
  .catch((e) => console.error(e))
  .finally(() => prisma.$disconnect())
