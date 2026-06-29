'use client'

import { useState } from 'react'

type Hasil = {
  nama: string
  nisn: string
  kelas: string
  jurusan: string
  status: string | null
  nilaiRata: number | null
  keterangan: string | null
}

export default function HomePage() {
  const [query, setQuery] = useState('')
  const [hasil, setHasil] = useState<Hasil | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [sudahCari, setSudahCari] = useState(false)

  async function handleCek() {
    if (!query.trim()) return
    setLoading(true)
    setError('')
    setHasil(null)
    setSudahCari(true)

    const res = await fetch(`/api/cek?q=${encodeURIComponent(query)}`)
    const data = await res.json()

    if (res.ok) {
      setHasil(data)
    } else {
      setError(data.message)
    }

    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex flex-col">

      {/* Header */}
      <header className="bg-white shadow px-8 py-5 flex items-center gap-4">
        <div>
          <h1 className="text-xl font-bold text-blue-800">
            SMK Negeri 2 Tambusai Utara
          </h1>
          <p className="text-sm text-gray-500">
            Sistem Pengumuman Kelulusan {new Date().getFullYear()}
          </p>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12">

        <div className="w-full max-w-lg">

          {/* Title */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-blue-900">
              Cek Status Kelulusan
            </h2>
            <p className="text-gray-500 mt-2">
              Masukkan NISN atau nama lengkap untuk melihat hasil kelulusan
            </p>
          </div>

          {/* Search Box */}
          <div className="bg-white rounded-2xl shadow-md p-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              NISN atau Nama Lengkap
            </label>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleCek()}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
              placeholder="Contoh: 0012345678 atau Nurainun Cindi"
            />
            <button
              onClick={handleCek}
              disabled={loading}
              className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition disabled:opacity-50"
            >
              {loading ? 'Mencari...' : 'Cek Kelulusan'}
            </button>
          </div>

          {/* Error */}
          {sudahCari && error && (
            <div className="mt-6 bg-white rounded-2xl shadow-md p-6 text-center">
              <div className="text-4xl mb-3">⚠️</div>
              <p className="text-gray-600">{error}</p>
            </div>
          )}

          {/* Hasil */}
          {hasil && (
            <div className="mt-6 bg-white rounded-2xl shadow-md p-6">

              {/* Status Banner */}
              <div className={`rounded-xl py-4 px-6 text-center mb-6 ${
                hasil.status === 'LULUS'
                  ? 'bg-green-50 border border-green-200'
                  : hasil.status === 'TIDAK_LULUS'
                  ? 'bg-red-50 border border-red-200'
                  : 'bg-gray-50 border border-gray-200'
              }`}>
                <p className="text-sm text-gray-500 mb-1">Status Kelulusan</p>
                <p className={`text-3xl font-bold ${
                  hasil.status === 'LULUS'
                    ? 'text-green-600'
                    : hasil.status === 'TIDAK_LULUS'
                    ? 'text-red-600'
                    : 'text-gray-500'
                }`}>
                  {hasil.status === 'LULUS'
                    ? '🎉 LULUS'
                    : hasil.status === 'TIDAK_LULUS'
                    ? '❌ TIDAK LULUS'
                    : 'Belum Diinput'}
                </p>
              </div>

              {/* Detail Siswa */}
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Nama</span>
                  <span className="font-semibold text-gray-800">{hasil.nama}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">NISN</span>
                  <span className="font-semibold text-gray-800">{hasil.nisn}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Kelas</span>
                  <span className="font-semibold text-gray-800">{hasil.kelas}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Jurusan</span>
                  <span className="font-semibold text-gray-800">{hasil.jurusan}</span>
                </div>
                {hasil.nilaiRata && (
                  <div className="flex justify-between">
                    <span className="text-gray-500">Nilai Rata-rata</span>
                    <span className="font-semibold text-gray-800">{hasil.nilaiRata}</span>
                  </div>
                )}
                {hasil.keterangan && (
                  <div className="flex justify-between">
                    <span className="text-gray-500">Keterangan</span>
                    <span className="font-semibold text-gray-800">{hasil.keterangan}</span>
                  </div>
                )}
              </div>

            </div>
          )}

        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-4 text-sm text-gray-400">
        © {new Date().getFullYear()} SMK Negeri 2 Tambusai Utara
      </footer>

    </div>
  )
}