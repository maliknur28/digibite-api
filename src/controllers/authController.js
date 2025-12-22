import AuthService from "../services/authService.js";

class AuthController {
  // Multi-user login
  static async login(req, res) {
    try {
      const { email, password } = req.body;

      // Validasi input
      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: "Email dan password harus diisi",
        });
      }

      // Proses login
      const result = await AuthService.login(email, password);

      res.status(200).json({
        success: true,
        message: "Login berhasil",
        data: result,
      });
    } catch (error) {
      res.status(401).json({
        success: false,
        message: error.message,
      });
    }
  }

  // Register user baru
  static async register(req, res) {
    try {
      const { email, password } = req.body;

      // Validasi input
      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: "Email dan password harus diisi",
        });
      }

      // Proses registrasi
      const result = await AuthService.register(email, password);

      res.status(201).json({
        success: true,
        message: "Registrasi berhasil",
        data: result,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }

  // Logout user
  static async logout(req, res) {
    try {
      const userId = req.user.id;

      // Proses logout
      const result = await AuthService.logout(userId);

      res.status(200).json({
        success: true,
        message: result.message,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

export default AuthController;
