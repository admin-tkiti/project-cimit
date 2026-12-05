import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Alert from './Alert';

const INITIAL_FORM = {
  nim: '',
  nama: '',
  email: '',
  program_studi: '',
  angkatan: '',
};

export default function MahasiswaForm({
  initialData = null,
  onSubmit,
  submitting = false,
  serverError = '',
  submitLabel = 'Simpan',
}) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    if (initialData) {
      setForm({
        nim: initialData.nim || '',
        nama: initialData.nama || '',
        email: initialData.email || '',
        program_studi: initialData.program_studi || '',
        angkatan: initialData.angkatan ? String(initialData.angkatan) : '',
      });
    }
  }, [initialData]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (validationError) setValidationError('');
  }

  function handleSubmit(e) {
    e.preventDefault();

    const nim = form.nim.trim();
    const nama = form.nama.trim();
    const email = form.email.trim();
    const program_studi = form.program_studi.trim();
    const angkatanNum = Number(form.angkatan);

    if (!nim || !nama || !email || !program_studi || !form.angkatan) {
      setValidationError('Semua kolom wajib diisi.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setValidationError('Format email tidak valid.');
      return;
    }

    if (!Number.isInteger(angkatanNum) || angkatanNum < 1900 || angkatanNum > 2100) {
      setValidationError('Angkatan harus berupa tahun yang valid (contoh: 2023).');
      return;
    }

    onSubmit({
      nim,
      nama,
      email,
      program_studi,
      angkatan: angkatanNum,
    });
  }

  const displayError = validationError || serverError;

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {displayError && (
        <Alert
          type="error"
          message={displayError}
          onClose={() => setValidationError('')}
        />
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="nim" className="block text-sm font-medium text-slate-700">
            NIM <span className="text-red-500">*</span>
          </label>
          <input
            id="nim"
            name="nim"
            type="text"
            value={form.nim}
            onChange={handleChange}
            placeholder="Contoh: 230101001"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <div>
          <label htmlFor="nama" className="block text-sm font-medium text-slate-700">
            Nama Lengkap <span className="text-red-500">*</span>
          </label>
          <input
            id="nama"
            name="nama"
            type="text"
            value={form.nama}
            onChange={handleChange}
            placeholder="Contoh: Budi Santoso"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-700">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Contoh: budi@kampus.ac.id"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <div>
          <label
            htmlFor="program_studi"
            className="block text-sm font-medium text-slate-700"
          >
            Program Studi <span className="text-red-500">*</span>
          </label>
          <input
            id="program_studi"
            name="program_studi"
            type="text"
            value={form.program_studi}
            onChange={handleChange}
            placeholder="Contoh: Teknik Informatika"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <div>
          <label htmlFor="angkatan" className="block text-sm font-medium text-slate-700">
            Angkatan <span className="text-red-500">*</span>
          </label>
          <input
            id="angkatan"
            name="angkatan"
            type="number"
            min="1900"
            max="2100"
            value={form.angkatan}
            onChange={handleChange}
            placeholder="Contoh: 2023"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 border-t border-slate-200 pt-5">
        <Link
          to="/mahasiswa"
          className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          Batal
        </Link>
        <button
          type="submit"
          disabled={submitting}
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:opacity-50"
        >
          {submitting ? 'Menyimpan...' : submitLabel}
        </button>
      </div>
    </form>
  );
}
