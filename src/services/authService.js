import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import UserModel from "../models/userModel.js";

class AuthService {
  // Multi-user login dengan role
  static async login(email, password) {
    // Cari user berdasarkan email
    const user = await UserModel.findUserByEmail(email);

    if (!user) {
      throw new Error("Email yang Anda masukkan salah");
    }

    // Cek status user
    if (user.status === "Inactive") {
      throw new Error("Akun Anda telah dinonaktifkan");
    }

    // Verifikasi password
    const isValidPassword = await bcrypt.compare(password, user.password);

    if (!isValidPassword) {
      throw new Error("Password yang Anda masukkan salah");
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    return {
      token,
      user: {
        email: user.email,
        role: user.role,
      },
    };
  }

  // Register user baru (default role: user)
  static async register(email, password) {
    // Validasi input
    if (!email || !password) {
      throw new Error("Email dan password harus diisi");
    }

    // Validasi format email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new Error("Format email tidak valid");
    }

    // Validasi panjang password
    if (password.length < 6) {
      throw new Error("Password minimal 6 karakter");
    }

    // Cek apakah email sudah terdaftar
    const existingUser = await UserModel.findUserByEmail(email);

    if (existingUser) {
      throw new Error("Email sudah terdaftar");
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Simpan user baru dengan role "user"
    const userId = await UserModel.createUser({
      email,
      password: hashedPassword,
    });

    return {
      user: {
        id: userId,
        email,
        role: "User",
      },
    };
  }

  // Logout user
  static async logout(userId) {
    // Logout hanya mengembalikan response success
    // Token invalidasi dilakukan di sisi client dengan menghapus token dari storage
    return {
      message: "Logout berhasil",
    };
  }
}

export default AuthService;
