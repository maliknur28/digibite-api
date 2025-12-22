import db from "../config/database.js";

class UserModel {
  // Cari users berdasarkan email
  static async findUserByEmail(email) {
    const [rows] = await db.query(
      "SELECT email, password, role FROM users WHERE email = ?",
      [email]
    );
    return rows[0];
  }

  // Buat user baru (User)
  static async createUser(userData) {
    const { email, password } = userData;
    const [result] = await db.query(
      "INSERT INTO users (email, password, role, status) VALUES (?, ?, ?, ?)",
      [email, password, "User", "Active"]
    );
    return result.insertId;
  }

  // Ambil semua users
  static async getUsers() {
    const [rows] = await db.query(
      "SELECT id, foto, nama, email, role, joined, status FROM users"
    );
    return rows;
  }

  // Ambil user berdasarkan id
  static async getUserById(id) {
    const [rows] = await db.query(
      "SELECT id, foto, nama, email, role, joined, status FROM users WHERE id = ?",
      [id]
    );
    return rows[0];
  }

  // Buat user baru (Seller)
  static async createSeller(userData) {
    const { foto, nama, email, password } = userData;
    const [result] = await db.query(
      "INSERT INTO users (foto, nama, email, password, role, status) VALUES (?, ?, ?, ?, ?, ?)",
      [foto || null, nama, email, password, "Seller", "Active"]
    );
    return result.insertId;
  }

  // Edit user berdasarkan id
  static async updateUser(id, userData) {
    const { foto, nama, email, password, role, status } = userData;

    // Jika foto tidak ada di userData, ambil foto lama
    let updateFoto = foto;
    if (!foto) {
      const [rows] = await db.query("SELECT foto FROM users WHERE id = ?", [
        id,
      ]);
      updateFoto = rows[0]?.foto || null;
    }

    await db.query(
      "UPDATE users SET foto = ?, nama = ?, email = ?, password = ?, role = ?, status = ? WHERE id = ?",
      [updateFoto, nama, email, password, role, status, id]
    );
  }

  // Hapus user berdasarkan id
  static async deleteUser(id) {
    await db.query("DELETE FROM users WHERE id = ?", [id]);
  }
}

export default UserModel;
