import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import MahasiswaForm from '../components/MahasiswaForm';
import { createMahasiswa } from '../services/mahasiswaService';

export default function MahasiswaCreatePage() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  async function handleCreate(payload) {
    setSubmitting(true);
    setServerError('');
    try {
      const result = await createMahasiswa(payload);
      navigate('/mahasiswa', {
        replace: true,
        state: { success: result.message || 'Data mahasiswa berhasil ditambahkan.' },
      });
    } catch (err) {
      setServerError(
        err.response?.data?.message || 'Gagal menambahkan data mahasiswa.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Tambah Data Mahasiswa</h2>
          <p className="text-sm text-slate-500">
            Lengkapi formulir di bawah ini untuk menambahkan mahasiswa baru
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
        <MahasiswaForm
          onSubmit={handleCreate}
          submitting={submitting}
          serverError={serverError}
          submitLabel="Tambah Mahasiswa"
        />
      </div>
    </div>
  );
}
