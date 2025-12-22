import User from "../models/userModel.js";

class UserService {
    static async getUsers() {
        return await User.getUsers();
    }

    static async getUserById(id) {
        return await User.getUserById(id);
    }

    static async createUser(userData) {
        return await User.createSeller(userData);
    }

    static async updateUser(id, userData) {
        return await User.updateUser(id, userData);
    }

    static async deleteUser(id) {
        return await User.deleteUser(id);
    }
}

export default UserService;
