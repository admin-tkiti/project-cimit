const mahasiswaService = require('../services/mahasiswaService');

function validateMahasiswaInput(body) {
  const nim = typeof body.nim === 'string' ? body.nim.trim() : '';
  const nama = typeof body.nama === 'string' ? body.nama.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const program_studi =
    typeof body.program_studi === 'string' ? body.program_studi.trim() : '';
  const angkatanNum = Number(body.angkatan);

  if (!nim || !nama || !email || !program_studi || !body.angkatan) {
    return {
      valid: false,
      message: 'Semua field (NIM, nama, email, program studi, dan angkatan) wajib diisi.',
    };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return {
      valid: false,
      message: 'Format email tidak valid.',
    };
  }

  if (!Number.isInteger(angkatanNum) || angkatanNum < 1900 || angkatanNum > 2100) {
    return {
      valid: false,
      message: 'Angkatan harus berupa tahun yang valid (contoh: 2023).',
    };
  }

  return {
    valid: true,
    data: {
      nim,
      nama,
      email,
      program_studi,
      angkatan: angkatanNum,
    },
  };
}

async function getAll(req, res) {
  try {
    const search = req.query.search || '';
    const data = await mahasiswaService.getAllMahasiswa(search);
    return res.status(200).json({
      success: true,
      message: 'Data mahasiswa berhasil diambil.',
      data,
    });
  } catch (error) {
    console.error('Get all mahasiswa error:', error);
    return res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat mengambil data mahasiswa.',
    });
  }
}

async function getById(req, res) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: 'ID mahasiswa tidak valid.',
      });
    }

    const mahasiswa = await mahasiswaService.getMahasiswaById(id);
    if (!mahasiswa) {
      return res.status(404).json({
        success: false,
        message: 'Data mahasiswa tidak ditemukan.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Detail mahasiswa berhasil diambil.',
      data: mahasiswa,
    });
  } catch (error) {
    console.error('Get mahasiswa by id error:', error);
    return res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat mengambil detail mahasiswa.',
    });
  }
}

async function create(req, res) {
  try {
    const validation = validateMahasiswaInput(req.body);
    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        message: validation.message,
      });
    }

    const { nim, email } = validation.data;
    const duplicate = await mahasiswaService.findDuplicateNimOrEmail(nim, email);
    if (duplicate) {
      const field = duplicate.nim === nim ? 'NIM' : 'Email';
      return res.status(409).json({
        success: false,
        message: `${field} sudah terdaftar. Gunakan ${field} lain.`,
      });
    }

    const created = await mahasiswaService.createMahasiswa(validation.data);
    return res.status(201).json({
      success: true,
      message: 'Data mahasiswa berhasil ditambahkan.',
      data: created,
    });
  } catch (error) {
    console.error('Create mahasiswa error:', error);
    return res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat menambahkan data mahasiswa.',
    });
  }
}

async function update(req, res) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: 'ID mahasiswa tidak valid.',
      });
    }

    const existing = await mahasiswaService.getMahasiswaById(id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Data mahasiswa tidak ditemukan.',
      });
    }

    const validation = validateMahasiswaInput(req.body);
    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        message: validation.message,
      });
    }

    const { nim, email } = validation.data;
    const duplicate = await mahasiswaService.findDuplicateNimOrEmail(nim, email, id);
    if (duplicate) {
      const field = duplicate.nim === nim ? 'NIM' : 'Email';
      return res.status(409).json({
        success: false,
        message: `${field} sudah digunakan oleh mahasiswa lain.`,
      });
    }

    const updated = await mahasiswaService.updateMahasiswa(id, validation.data);
    return res.status(200).json({
      success: true,
      message: 'Data mahasiswa berhasil diperbarui.',
      data: updated,
    });
  } catch (error) {
    console.error('Update mahasiswa error:', error);
    return res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat memperbarui data mahasiswa.',
    });
  }
}

async function remove(req, res) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: 'ID mahasiswa tidak valid.',
      });
    }

    const existing = await mahasiswaService.getMahasiswaById(id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Data mahasiswa tidak ditemukan.',
      });
    }

    await mahasiswaService.deleteMahasiswa(id);
    return res.status(200).json({
      success: true,
      message: 'Data mahasiswa berhasil dihapus.',
    });
  } catch (error) {
    console.error('Delete mahasiswa error:', error);
    return res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat menghapus data mahasiswa.',
    });
  }
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};
