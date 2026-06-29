import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const hasil = await prisma.graduationResult.findMany({
      include: { student: true },
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json(hasil)
  } catch {
    return NextResponse.json({ message: 'Gagal mengambil data' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const { studentId, status, nilaiRata, keterangan } = await req.json()

    if (!studentId || !status) {
      return NextResponse.json({ message: 'StudentId dan status wajib diisi' }, { status: 400 })
    }

    // Cek apakah sudah ada hasil untuk siswa ini
    const existing = await prisma.graduationResult.findUnique({
      where: { studentId },
    })

    if (existing) {
      // Update jika sudah ada
      const updated = await prisma.graduationResult.update({
        where: { studentId },
        data: { status, nilaiRata: nilaiRata ? parseFloat(nilaiRata) : null, keterangan },
      })
      return NextResponse.json(updated)
    }

    // Buat baru jika belum ada
    const hasil = await prisma.graduationResult.create({
      data: {
        studentId,
        status,
        nilaiRata: nilaiRata ? parseFloat(nilaiRata) : null,
        keterangan,
      },
    })

    return NextResponse.json(hasil, { status: 201 })
  } catch {
    return NextResponse.json({ message: 'Gagal menyimpan hasil kelulusan' }, { status: 500 })
  }
}