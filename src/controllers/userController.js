import UserService from "../services/userService.js";

class UserController {
  static async getUsers(req, res) {
    try {
      const users = await UserService.getUsers();

      res.status(200).json({
        success: true,
        message: "Semua data pengguna berhasil diambil",
        data: users,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Gagal mengambil semua data pengguna",
      });
    }
  }

  static async getUserById(req, res) {
    try {
      const { id } = req.params;
      const user = await UserService.getUserById(id);

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "Data pengguna tidak ditemukan",
        });
      }

      res.status(200).json({
        success: true,
        message: "Data pengguna berhasil diambil",
        data: user,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Gagal mengambil data pengguna",
      });
    }
  }

  static async createUser(req, res) {
    try {
      const userData = req.body;

      // Add file path if file uploaded
      if (req.file) {
        userData.foto = `/uploads/${req.file.filename}`;
      }

      const newUserId = await UserService.createUser(userData);

      res.status(201).json({
        success: true,
        message: "Pengguna (Seller) berhasil dibuat",
        data: { id: newUserId },
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Gagal membuat pengguna (Seller)",
      });
    }
  }

  static async updateUser(req, res) {
    try {
      const { id } = req.params;
      const userData = req.body;

      // Add file path if file uploaded
      if (req.file) {
        userData.foto = `/uploads/${req.file.filename}`;
      }

      const result = await UserService.updateUser(id, userData);

      res.status(200).json({
        success: true,
        message: "Pengguna berhasil diubah",
        data: result,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Gagal mengubah pengguna",
      });
    }
  }

  static async deleteUser(req, res) {
    try {
      const { id } = req.params;
      await UserService.deleteUser(id);

      res.status(200).json({
        success: true,
        message: "Pengguna berhasil dihapus",
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Gagal menghapus pengguna",
      });
    }
  }
}

export default UserController;
