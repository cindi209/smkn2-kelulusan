'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

type Siswa = {
  id: string
  nisn: string
  nama: string
  kelas: string
  jurusan: string
  result?: { status: string } | null
}

export default function SiswaPage() {
  const [siswaList, setSiswaList] = useState<Siswa[]>([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({ nisn: '', nama: '', kelas: '', jurusan: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  async function fetchSiswa() {
    const res = await fetch('/api/siswa')
    const data = await res.json()
    setSiswaList(data)
    setLoading(false)
  }

  useEffect(() => {
    fetchSiswa()
  }, [])

  async function handleTambah() {
    setError('')
    setSuccess('')

    const res = await fetch('/api/siswa', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })

    const data = await res.json()

    if (res.ok) {
      setSuccess('Siswa berhasil ditambahkan')
      setForm({ nisn: '', nama: '', kelas: '', jurusan: '' })
      fetchSiswa()
    } else {
      setError(data.message)
    }
  }

  async function handleHapus(id: string) {
    if (!confirm('Yakin ingin menghapus siswa ini?')) return

    const res = await fetch('/api/siswa', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    })

    if (res.ok) {
      fetchSiswa()
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <nav className="bg-white shadow px-8 py-4 flex justify-between items-center">
        <div>
          <h1 className="text-lg font-bold text-gray-800">SMK Negeri 2 Tambusai Utara</h1>
          <p className="text-sm text-gray-500">Manajemen Data Siswa</p>
        </div>
        <Link href="/admin/dashboard" className="text-sm text-blue-500 hover:underline">
          ← Kembali
        </Link>
      </nav>

      <div className="p-8 space-y-8">

        {/* Form Tambah Siswa */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Tambah Siswa</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">NISN</label>
              <input
                type="text"
                value={form.nisn}
                onChange={(e) => setForm({ ...form, nisn: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Contoh: 0012345678"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
              <input
                type="text"
                value={form.nama}
                onChange={(e) => setForm({ ...form, nama: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Nama lengkap siswa"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Kelas</label>
              <input
                type="text"
                value={form.kelas}
                onChange={(e) => setForm({ ...form, kelas: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Contoh: XII TKJ 1"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Jurusan</label>
              <input
                type="text"
                value={form.jurusan}
                onChange={(e) => setForm({ ...form, jurusan: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Contoh: Teknik Komputer Jaringan"
              />
            </div>
          </div>

          {error && <p className="text-red-500 text-sm mt-3">{error}</p>}
          {success && <p className="text-green-500 text-sm mt-3">{success}</p>}

          <button
            onClick={handleTambah}
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg transition"
          >
            Tambah Siswa
          </button>
        </div>

        {/* Tabel Data Siswa */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Daftar Siswa</h2>

          {loading ? (
            <p className="text-gray-500">Memuat data...</p>
          ) : siswaList.length === 0 ? (
            <p className="text-gray-500">Belum ada data siswa.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-50 text-gray-600">
                  <tr>
                    <th className="px-4 py-3">NISN</th>
                    <th className="px-4 py-3">Nama</th>
                    <th className="px-4 py-3">Kelas</th>
                    <th className="px-4 py-3">Jurusan</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {siswaList.map((siswa) => (
                    <tr key={siswa.id} className="border-t">
                      <td className="px-4 py-3">{siswa.nisn}</td>
                      <td className="px-4 py-3">{siswa.nama}</td>
                      <td className="px-4 py-3">{siswa.kelas}</td>
                      <td className="px-4 py-3">{siswa.jurusan}</td>
                      <td className="px-4 py-3">
                        {siswa.result ? (
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            siswa.result.status === 'LULUS'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-red-100 text-red-700'
                          }`}>
                            {siswa.result.status}
                          </span>
                        ) : (
                          <span className="px-2 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-500">
                            Belum diinput
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => handleHapus(siswa.id)}
                          className="text-red-500 hover:underline text-xs"
                        >
                          Hapus
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}