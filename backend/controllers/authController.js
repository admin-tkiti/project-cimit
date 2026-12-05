const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const authService = require('../services/authService');

async function login(req, res) {
  try {
    const { username, password } = req.body;

    if (!username || !password || !username.trim() || !password.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Username dan password wajib diisi.',
      });
    }

    const user = await authService.findUserByUsername(username.trim());
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Username atau password salah.',
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Username atau password salah.',
      });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      return res.status(500).json({
        success: false,
        message: 'Konfigurasi JWT_SECRET belum diatur di server.',
      });
    }

    const payload = {
      id: user.id,
      username: user.username,
      name: user.name,
    };

    const token = jwt.sign(payload, secret, { expiresIn: '1d' });

    return res.status(200).json({
      success: true,
      message: 'Login berhasil.',
      data: {
        token,
        user: payload,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan pada server saat proses login.',
    });
  }
}

async function me(req, res) {
  try {
    const user = await authService.findUserById(req.user.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Pengguna tidak ditemukan.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Data pengguna berhasil diambil.',
      data: user,
    });
  } catch (error) {
    console.error('Get current user error:', error);
    return res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan pada server.',
    });
  }
}

module.exports = {
  login,
  me,
};
