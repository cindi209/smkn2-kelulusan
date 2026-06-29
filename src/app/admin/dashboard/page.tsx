'use client'

import Link from 'next/link'

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <nav className="bg-white shadow px-8 py-4 flex justify-between items-center">
        <div>
          <h1 className="text-lg font-bold text-gray-800">SMK Negeri 2 Tambusai Utara</h1>
          <p className="text-sm text-gray-500">Panel Admin Kelulusan</p>
        </div>
        <button
          onClick={async () => {
            await fetch('/api/auth/logout', { method: 'POST' })
            window.location.href = '/admin/login'
          }}
          className="text-sm text-red-500 hover:underline"
        >
          Logout
        </button>
      </nav>

      {/* Konten */}
      <div className="p-8">
        <h2 className="text-xl font-semibold text-gray-700 mb-6">Menu Utama</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <Link href="/admin/dashboard/siswa">
            <div className="bg-white rounded-2xl shadow p-6 hover:shadow-md transition cursor-pointer">
              <div className="text-3xl mb-3">🎓</div>
              <h3 className="text-lg font-semibold text-gray-800">Data Siswa</h3>
              <p className="text-sm text-gray-500 mt-1">Tambah dan kelola data siswa</p>
            </div>
          </Link>

          <Link href="/admin/dashboard/kelulusan">
            <div className="bg-white rounded-2xl shadow p-6 hover:shadow-md transition cursor-pointer">
              <div className="text-3xl mb-3">📋</div>
              <h3 className="text-lg font-semibold text-gray-800">Hasil Kelulusan</h3>
              <p className="text-sm text-gray-500 mt-1">Input dan kelola hasil kelulusan</p>
            </div>
          </Link>

          <Link href="/admin/dashboard/pengumuman">
            <div className="bg-white rounded-2xl shadow p-6 hover:shadow-md transition cursor-pointer">
              <div className="text-3xl mb-3">📢</div>
              <h3 className="text-lg font-semibold text-gray-800">Pengumuman</h3>
              <p className="text-sm text-gray-500 mt-1">Kelola jadwal pengumuman kelulusan</p>
            </div>
          </Link>

        </div>
      </div>
    </div>
  )
}