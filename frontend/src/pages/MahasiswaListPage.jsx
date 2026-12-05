import { useCallback, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Alert from '../components/Alert';
import ConfirmModal from '../components/ConfirmModal';
import { deleteMahasiswa, getAllMahasiswa } from '../services/mahasiswaService';

export default function MahasiswaListPage() {
  const location = useLocation();
  const [mahasiswa, setMahasiswa] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(location.state?.success || '');

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchData = useCallback(async (keyword = '') => {
    setLoading(true);
    setError('');
    try {
      const result = await getAllMahasiswa(keyword);
      setMahasiswa(result.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal memuat data mahasiswa.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData('');
  }, [fetchData]);

  function handleSearchSubmit(e) {
    e.preventDefault();
    fetchData(search);
  }

  function handleResetSearch() {
    setSearch('');
    fetchData('');
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;

    setDeleting(true);
    setError('');
    try {
      const result = await deleteMahasiswa(deleteTarget.id);
      setSuccess(result.message || 'Data mahasiswa berhasil dihapus.');
      setDeleteTarget(null);
      await fetchData(search);
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal menghapus data mahasiswa.');
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Data Mahasiswa</h2>
          <p className="text-sm text-slate-500">
            Daftar seluruh mahasiswa yang terdaftar dalam sistem
          </p>
        </div>

        <Link
          to="/mahasiswa/tambah"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
          Tambah Mahasiswa
        </Link>
      </div>

      {success && (
        <Alert type="success" message={success} onClose={() => setSuccess('')} />
      )}
      {error && <Alert type="error" message={error} onClose={() => setError('')} />}

      {/* Search Bar */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <form onSubmit={handleSearchSubmit} className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari berdasarkan NIM atau nama mahasiswa..."
              className="w-full rounded-lg border border-slate-300 py-2 pl-3.5 pr-10 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              Cari
            </button>
            {search && (
              <button
                type="button"
                onClick={handleResetSearch}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
              >
                Reset
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-600">
              <tr>
                <th className="px-4 py-3.5">No</th>
                <th className="px-4 py-3.5">NIM</th>
                <th className="px-4 py-3.5">Nama Lengkap</th>
                <th className="px-4 py-3.5">Email</th>
                <th className="px-4 py-3.5">Program Studi</th>
                <th className="px-4 py-3.5">Angkatan</th>
                <th className="px-4 py-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {loading ? (
                <tr>
                  <td colSpan="7" className="px-4 py-10 text-center text-slate-500">
                    <div className="inline-flex items-center gap-2">
                      <div className="h-5 w-5 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
                      <span>Memuat data mahasiswa...</span>
                    </div>
                  </td>
                </tr>
              ) : mahasiswa.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-4 py-10 text-center text-slate-500">
                    {search
                      ? `Tidak ada data mahasiswa yang cocok dengan "${search}".`
                      : 'Belum ada data mahasiswa. Klik "Tambah Mahasiswa" untuk menambahkan.'}
                  </td>
                </tr>
              ) : (
                mahasiswa.map((item, index) => (
                  <tr key={item.id} className="hover:bg-slate-50/80 transition">
                    <td className="px-4 py-3.5 text-slate-500">{index + 1}</td>
                    <td className="px-4 py-3.5 font-medium text-slate-900">{item.nim}</td>
                    <td className="px-4 py-3.5 text-slate-800">{item.nama}</td>
                    <td className="px-4 py-3.5 text-slate-600">{item.email}</td>
                    <td className="px-4 py-3.5 text-slate-700">{item.program_studi}</td>
                    <td className="px-4 py-3.5 text-slate-700">{item.angkatan}</td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <Link
                          to={`/mahasiswa/edit/${item.id}`}
                          className="rounded-md bg-amber-500 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-amber-600"
                        >
                          Edit
                        </Link>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(item)}
                          className="rounded-md bg-red-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-red-700"
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="Hapus Data Mahasiswa"
        message={
          deleteTarget
            ? `Apakah Anda yakin ingin menghapus data mahasiswa "${deleteTarget.nama}" (${deleteTarget.nim})?`
            : ''
        }
        confirmText="Ya, Hapus"
        cancelText="Batal"
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
