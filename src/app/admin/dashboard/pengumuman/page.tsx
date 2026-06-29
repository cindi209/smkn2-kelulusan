'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

type Pengumuman = {
  id: string
  judul: string
  pesan: string
  jadwal: string
  isPublished: boolean
}

export default function PengumumanPage() {
  const [list, setList] = useState<Pengumuman[]>([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({ judul: '', pesan: '', jadwal: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  async function fetchPengumuman() {
    const res = await fetch('/api/pengumuman')
    const data = await res.json()
    setList(data)
    setLoading(false)
  }

  useEffect(() => {
    fetchPengumuman()
  }, [])

  async function handleTambah() {
    setError('')
    setSuccess('')

    const res = await fetch('/api/pengumuman', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })

    const data = await res.json()

    if (res.ok) {
      setSuccess('Pengumuman berhasil ditambahkan')
      setForm({ judul: '', pesan: '', jadwal: '' })
      fetchPengumuman()
    } else {
      setError(data.message)
    }
  }

  async function handleTogglePublish(id: string, current: boolean) {
    const res = await fetch('/api/pengumuman', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, isPublished: !current }),
    })

    if (res.ok) fetchPengumuman()
  }

  async function handleHapus(id: string) {
    if (!confirm('Yakin ingin menghapus pengumuman ini?')) return

    const res = await fetch('/api/pengumuman', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    })

    if (res.ok) fetchPengumuman()
  }

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <nav className="bg-white shadow px-8 py-4 flex justify-between items-center">
        <div>
          <h1 className="text-lg font-bold text-gray-800">SMK Negeri 2 Tambusai Utara</h1>
          <p className="text-sm text-gray-500">Kelola Pengumuman</p>
        </div>
        <Link href="/admin/dashboard" className="text-sm text-blue-500 hover:underline">
          ← Kembali
        </Link>
      </nav>

      <div className="p-8 space-y-8">

        {/* Form Tambah Pengumuman */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Buat Pengumuman</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Judul</label>
              <input
                type="text"
                value={form.judul}
                onChange={(e) => setForm({ ...form, judul: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Contoh: Pengumuman Kelulusan Tahun 2026"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Pesan</label>
              <textarea
                value={form.pesan}
                onChange={(e) => setForm({ ...form, pesan: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={4}
                placeholder="Isi pesan pengumuman..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Jadwal Pengumuman</label>
              <input
                type="datetime-local"
                value={form.jadwal}
                onChange={(e) => setForm({ ...form, jadwal: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {error && <p className="text-red-500 text-sm mt-3">{error}</p>}
          {success && <p className="text-green-500 text-sm mt-3">{success}</p>}

          <button
            onClick={handleTambah}
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg transition"
          >
            Simpan Pengumuman
          </button>
        </div>

        {/* Daftar Pengumuman */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Daftar Pengumuman</h2>

          {loading ? (
            <p className="text-gray-500">Memuat data...</p>
          ) : list.length === 0 ? (
            <p className="text-gray-500">Belum ada pengumuman.</p>
          ) : (
            <div className="space-y-4">
              {list.map((item) => (
                <div key={item.id} className="border rounded-xl p-4 flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-800">{item.judul}</h3>
                    <p className="text-sm text-gray-500 mt-1">{item.pesan}</p>
                    <p className="text-xs text-gray-400 mt-2">
                      Jadwal: {new Date(item.jadwal).toLocaleString('id-ID')}
                    </p>
                    <span className={`mt-2 inline-block px-2 py-1 rounded-full text-xs font-semibold ${
                      item.isPublished
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {item.isPublished ? 'Dipublikasikan' : 'Draft'}
                    </span>
                  </div>
                  <div className="flex flex-col gap-2 ml-4">
                    <button
                      onClick={() => handleTogglePublish(item.id, item.isPublished)}
                      className={`text-xs font-semibold px-3 py-1 rounded-lg transition ${
                        item.isPublished
                          ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                          : 'bg-green-100 text-green-700 hover:bg-green-200'
                      }`}
                    >
                      {item.isPublished ? 'Sembunyikan' : 'Publikasikan'}
                    </button>
                    <button
                      onClick={() => handleHapus(item.id)}
                      className="text-xs font-semibold px-3 py-1 rounded-lg bg-red-100 text-red-700 hover:bg-red-200 transition"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  )
}