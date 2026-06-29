import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const siswa = await prisma.student.findMany({
      orderBy: { createdAt: 'desc' },
      include: { result: true },
    })
    return NextResponse.json(siswa)
  } catch {
    return NextResponse.json({ message: 'Gagal mengambil data' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const { nisn, nama, kelas, jurusan } = await req.json()

    if (!nisn || !nama || !kelas || !jurusan) {
      return NextResponse.json({ message: 'Semua field wajib diisi' }, { status: 400 })
    }

    const siswa = await prisma.student.create({
      data: { nisn, nama, kelas, jurusan },
    })

    return NextResponse.json(siswa, { status: 201 })
  } catch {
    return NextResponse.json({ message: 'Gagal menambah siswa' }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { id } = await req.json()

    await prisma.graduationResult.deleteMany({ where: { studentId: id } })
    await prisma.student.delete({ where: { id } })

    return NextResponse.json({ message: 'Siswa berhasil dihapus' })
  } catch {
    return NextResponse.json({ message: 'Gagal menghapus siswa' }, { status: 500 })
  }
}