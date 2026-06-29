import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const pengumuman = await prisma.announcement.findMany({
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json(pengumuman)
  } catch {
    return NextResponse.json({ message: 'Gagal mengambil data' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const { judul, pesan, jadwal } = await req.json()

    if (!judul || !pesan || !jadwal) {
      return NextResponse.json({ message: 'Semua field wajib diisi' }, { status: 400 })
    }

    const pengumuman = await prisma.announcement.create({
      data: {
        judul,
        pesan,
        jadwal: new Date(jadwal),
        isPublished: false,
      },
    })

    return NextResponse.json(pengumuman, { status: 201 })
  } catch {
    return NextResponse.json({ message: 'Gagal membuat pengumuman' }, { status: 500 })
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const { id, isPublished } = await req.json()

    const pengumuman = await prisma.announcement.update({
      where: { id },
      data: { isPublished },
    })

    return NextResponse.json(pengumuman)
  } catch {
    return NextResponse.json({ message: 'Gagal mengupdate pengumuman' }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { id } = await req.json()

    await prisma.announcement.delete({ where: { id } })

    return NextResponse.json({ message: 'Pengumuman berhasil dihapus' })
  } catch {
    return NextResponse.json({ message: 'Gagal menghapus pengumuman' }, { status: 500 })
  }
}