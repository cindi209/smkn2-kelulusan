import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const query = searchParams.get('q')?.trim()

    if (!query) {
      return NextResponse.json({ message: 'Query tidak boleh kosong' }, { status: 400 })
    }

    const siswa = await prisma.student.findFirst({
      where: {
        OR: [
          { nisn: query },
          { nama: { contains: query, mode: 'insensitive' } },
        ],
      },
      include: { result: true },
    })

    if (!siswa) {
      return NextResponse.json({ message: 'Data siswa tidak ditemukan' }, { status: 404 })
    }

    // Cek apakah pengumuman sudah dipublikasikan
    const pengumuman = await prisma.announcement.findFirst({
      where: { isPublished: true },
      orderBy: { createdAt: 'desc' },
    })

    if (!pengumuman) {
      return NextResponse.json(
        { message: 'Pengumuman kelulusan belum dipublikasikan' },
        { status: 403 }
      )
    }

    return NextResponse.json({
      nama: siswa.nama,
      nisn: siswa.nisn,
      kelas: siswa.kelas,
      jurusan: siswa.jurusan,
      status: siswa.result?.status ?? null,
      nilaiRata: siswa.result?.nilaiRata ?? null,
      keterangan: siswa.result?.keterangan ?? null,
    })
  } catch {
    return NextResponse.json({ message: 'Terjadi kesalahan server' }, { status: 500 })
  }
}