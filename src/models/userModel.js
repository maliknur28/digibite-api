import db from "../config/database.js";

class UserModel {
  static async findAdminByEmail(email_admin) {
    const [rows] = await db.query("SELECT * FROM admin where email_admin = ?", [
      email_admin,
    ]);
    return rows[0];
  }

  static async findCustomerByEmail(email_pembeli) {
    const [rows] = await db.query(
      "SELECT * FROM pembeli where email_pembeli = ?",
      [email_pembeli]
    );
    return rows[0];
  }

  static async createCustomer(customerData) {
    const { nama_pembeli, email_pembeli, password_pembeli, no_hp } = customerData;
    const [result] = await db.query(
      "INSERT INTO pembeli (nama_pembeli, email_pembeli, password_pembeli, no_hp) VALUES (?, ?, ?, ?)",
      [nama_pembeli, email_pembeli, password_pembeli, no_hp]
    );
    return result.insertId;
  }
}

export default UserModel;
