'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

type Siswa = {
  id: string
  nisn: string
  nama: string
  kelas: string
  jurusan: string
  result?: { status: string; nilaiRata: number | null; keterangan: string | null } | null
}

export default function KelulusanPage() {
  const [siswaList, setSiswaList] = useState<Siswa[]>([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<Siswa | null>(null)
  const [form, setForm] = useState({ status: 'LULUS', nilaiRata: '', keterangan: '' })
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  async function fetchSiswa() {
    const res = await fetch('/api/siswa')
    const data = await res.json()
    setSiswaList(data)
    setLoading(false)
  }

  useEffect(() => {
    fetchSiswa()
  }, [])

  function handlePilih(siswa: Siswa) {
    setSelected(siswa)
    setSuccess('')
    setError('')
    setForm({
      status: siswa.result?.status || 'LULUS',
      nilaiRata: siswa.result?.nilaiRata?.toString() || '',
      keterangan: siswa.result?.keterangan || '',
    })
  }

  async function handleSimpan() {
    if (!selected) return
    setSuccess('')
    setError('')

    const res = await fetch('/api/kelulusan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        studentId: selected.id,
        status: form.status,
        nilaiRata: form.nilaiRata,
        keterangan: form.keterangan,
      }),
    })

    const data = await res.json()

    if (res.ok) {
      setSuccess('Hasil kelulusan berhasil disimpan')
      setSelected(null)
      fetchSiswa()
    } else {
      setError(data.message)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <nav className="bg-white shadow px-8 py-4 flex justify-between items-center">
        <div>
          <h1 className="text-lg font-bold text-gray-800">SMK Negeri 2 Tambusai Utara</h1>
          <p className="text-sm text-gray-500">Input Hasil Kelulusan</p>
        </div>
        <Link href="/admin/dashboard" className="text-sm text-blue-500 hover:underline">
          ← Kembali
        </Link>
      </nav>

      <div className="p-8 space-y-8">

        {/* Form Input Kelulusan */}
        {selected && (
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-lg font-semibold text-gray-700 mb-1">Input Kelulusan</h2>
            <p className="text-sm text-gray-500 mb-4">
              {selected.nama} — {selected.nisn}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="LULUS">LULUS</option>
                  <option value="TIDAK_LULUS">TIDAK LULUS</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nilai Rata-rata</label>
                <input
                  type="number"
                  value={form.nilaiRata}
                  onChange={(e) => setForm({ ...form, nilaiRata: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Contoh: 85.5"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Keterangan</label>
                <input
                  type="text"
                  value={form.keterangan}
                  onChange={(e) => setForm({ ...form, keterangan: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Opsional"
                />
              </div>
            </div>

            {error && <p className="text-red-500 text-sm mt-3">{error}</p>}
            {success && <p className="text-green-500 text-sm mt-3">{success}</p>}

            <div className="flex gap-3 mt-4">
              <button
                onClick={handleSimpan}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg transition"
              >
                Simpan
              </button>
              <button
                onClick={() => setSelected(null)}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold px-6 py-2 rounded-lg transition"
              >
                Batal
              </button>
            </div>
          </div>
        )}

        {success && !selected && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
            {success}
          </div>
        )}

        {/* Tabel Siswa */}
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
                          onClick={() => handlePilih(siswa)}
                          className="text-blue-500 hover:underline text-xs"
                        >
                          {siswa.result ? 'Edit' : 'Input'}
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