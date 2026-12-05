import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Alert from '../components/Alert';
import MahasiswaForm from '../components/MahasiswaForm';
import { getMahasiswaById, updateMahasiswa } from '../services/mahasiswaService';

export default function MahasiswaEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [initialData, setInitialData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    async function fetchDetail() {
      setLoading(true);
      setLoadError('');
      try {
        const result = await getMahasiswaById(id);
        setInitialData(result.data);
      } catch (err) {
        setLoadError(
          err.response?.data?.message || 'Gagal mengambil detail data mahasiswa.'
        );
      } finally {
        setLoading(false);
      }
    }

    fetchDetail();
  }, [id]);

  async function handleUpdate(payload) {
    setSubmitting(true);
    setServerError('');
    try {
      const result = await updateMahasiswa(id, payload);
      navigate('/mahasiswa', {
        replace: true,
        state: { success: result.message || 'Data mahasiswa berhasil diperbarui.' },
      });
    } catch (err) {
      setServerError(
        err.response?.data?.message || 'Gagal memperbarui data mahasiswa.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Edit Data Mahasiswa</h2>
          <p className="text-sm text-slate-500">
            Perbarui informasi mahasiswa pada formulir di bawah ini
          </p>
        </div>
        <Link
          to="/mahasiswa"
          className="text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          &larr; Kembali
        </Link>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        {loading ? (
          <div className="flex items-center justify-center py-10 text-slate-500">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-blue-600 border-t-transparent mr-2" />
            <span>Memuat data mahasiswa...</span>
          </div>
        ) : loadError ? (
          <Alert type="error" message={loadError} />
        ) : (
          <MahasiswaForm
            initialData={initialData}
            onSubmit={handleUpdate}
            submitting={submitting}
            serverError={serverError}
            submitLabel="Simpan Perubahan"
          />
        )}
      </div>
    </div>
  );
}
