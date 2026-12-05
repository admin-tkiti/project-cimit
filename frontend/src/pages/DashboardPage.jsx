import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Alert from '../components/Alert';
import { useAuth } from '../context/AuthContext';
import { getAllMahasiswa } from '../services/mahasiswaService';

export default function DashboardPage() {
  const { user } = useAuth();
  const [mahasiswaList, setMahasiswaList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchSummary() {
      try {
        const result = await getAllMahasiswa();
        setMahasiswaList(result.data || []);
      } catch (err) {
        setError(
          err.response?.data?.message || 'Gagal memuat ringkasan data mahasiswa.'
        );
      } finally {
        setLoading(false);
      }
    }

    fetchSummary();
  }, []);

  const totalMahasiswa = mahasiswaList.length;
  const totalProdi = new Set(
    mahasiswaList.map((item) => item.program_studi?.trim()).filter(Boolean)
  ).size;

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="rounded-xl border border-blue-100 bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white shadow-sm">
        <h2 className="text-xl font-bold sm:text-2xl">
          Selamat datang, {user?.name || 'Administrator'}!
        </h2>
        <p className="mt-1 text-sm text-blue-100">
          Kelola data mahasiswa dengan mudah melalui panel administrasi ini.
        </p>
      </div>

      {error && <Alert type="error" message={error} onClose={() => setError('')} />}

      {/* Stat Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Total Data Mahasiswa</p>
              <p className="mt-2 text-3xl font-bold text-slate-900">
                {loading ? '...' : totalMahasiswa}
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Jumlah mahasiswa yang terdaftar di database
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Mahasiswa Terdaftar</p>
              <p className="mt-2 text-3xl font-bold text-slate-900">
                {loading ? '...' : totalMahasiswa}
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Status data aktif tersimpan di MySQL
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Program Studi</p>
              <p className="mt-2 text-3xl font-bold text-slate-900">
                {loading ? '...' : totalProdi}
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 14l9-5-9-5-9 5 9 5z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                />
              </svg>
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Variasi program studi terdaftar
          </p>
        </div>
      </div>

      {/* Quick Navigation Card */}
      <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            Kelola Data Mahasiswa
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Lihat daftar lengkap mahasiswa, tambah data baru, ubah, atau hapus data.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/mahasiswa/tambah"
            className="rounded-lg border border-blue-600 bg-white px-4 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-50"
          >
            + Tambah Mahasiswa
          </Link>
          <Link
            to="/mahasiswa"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            Buka Data Mahasiswa
          </Link>
        </div>
      </div>
    </div>
  );
}
