import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import UserModel from "../models/userModel.js";

class AuthService {
  static async loginAdmin(email_admin, password_admin) {
    // Cari admin berdasarkan email
    const admin = await UserModel.findAdminByEmail(email_admin);

    if (!admin) {
      throw new Error("Email yang Anda masukkan salah");
    }

    // Verifikasi password
    const isValidPassword = await bcrypt.compare(
      password_admin,
      admin.password_admin
    );

    if (!isValidPassword) {
      throw new Error("Password yang Anda masukkan salah");
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        id: admin.id,
        email: admin.email_admin,
        name: admin.nama_admin,
      },
      process.env.JWT_SECRET,
      { expiresIn: "24h" }
    );

    return {
      token,
      user: {
        id: admin.id,
        email: admin.email_admin,
        name: admin.nama_admin,
      },
    };
  }

  static async registCustomer(
    nama_pembeli,
    email_pembeli,
    password_pembeli,
    no_hp
  ) {
    // Validasi input
    if (!nama_pembeli || !email_pembeli || !password_pembeli) {
      throw new Error("Nama, email, dan password harus diisi");
    }

    // Cek apakah email sudah terdaftar
    const existingCustomer = await UserModel.findCustomerByEmail(email_pembeli);

    if (existingCustomer) {
      throw new Error("Email sudah terdaftar");
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password_pembeli, salt);

    // Simpan pembeli baru
    const customerId = await UserModel.createCustomer({
      nama_pembeli,
      email_pembeli,
      password_pembeli: hashedPassword,
      no_hp,
    });

    return {
      user: {
        id: customerId,
        email: email_pembeli,
        name: nama_pembeli,
      },
    };
  }

  static async loginCustomer(email_pembeli, password_pembeli) {
    // Cari pembeli berdasarkan email
    const customer = await UserModel.findCustomerByEmail(email_pembeli);

    if (!customer) {
      throw new Error("Email yang Anda masukkan salah");
    }

    // Verifikasi password
    const isValidatedPassword = await bcrypt.compare(
      password_pembeli,
      customer.password_pembeli
    );

    if (!isValidatedPassword) {
      throw new Error("Password yang Anda masukkan salah");
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        id: customer.id,
        email: customer.email_pembeli,
        name: customer.nama_pembeli,
      },
      process.env.JWT_SECRET,
      { expiresIn: "24h" }
    );

    return {
      token,
      user: {
        id: customer.id,
        email: customer.email_pembeli,
        name: customer.nama_pembeli,
      },
    };
  }
}

export default AuthService;
