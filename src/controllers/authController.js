import AuthService from "../services/authService.js";

class AuthController {
  static async loginAdmin(req, res) {
    try {
      const { email_admin, password_admin } = req.body;

      // Validasi input
      if (!email_admin || !password_admin) {
        return res.status(400).json({
          success: false,
          message: "Email dan password harus diisi",
        });
      }

      // Proses login
      const result = await AuthService.loginAdmin(email_admin, password_admin);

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

  static async registCustomer(req, res) {
    try {
      const { nama_pembeli, email_pembeli, password_pembeli, no_hp } = req.body;

      // Validasi input
      if (!nama_pembeli || !email_pembeli || !password_pembeli) {
        return res.status(400).json({
          success: false,
          message: "Nama, email, dan password harus diisi",
        });
      }

      // Proses registrasi
      const result = await AuthService.registCustomer(
        nama_pembeli,
        email_pembeli,
        password_pembeli,
        no_hp
      );

      res.status(200).json({
        success: true,
        message: "Registrasi berhasil",
        data: result,
      });
    } catch (error) {
      res.status(401).json({
        success: false,
        message: error.message,
      });
    }
  }

  static async loginCustomer(req, res) {
    try {
      const { email_pembeli, password_pembeli } = req.body;

      // Validasi input
      if (!email_pembeli || !password_pembeli) {
        return res.status(400).json({
          success: false,
          message: "Email dan password harus diisi",
        });
      }

      // Proses login
      const result = await AuthService.loginCustomer(email_pembeli, password_pembeli);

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
}

export default AuthController;
