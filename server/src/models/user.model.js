//user.model.js
import db from "../config/db.js";

console.log("User model loaded");

const UserModel = {
  async createUser(name, email, password) {
    console.log("Model: Creating user in database");
    const [result] = await db.execute(
      "INSERT INTO records (name, email, password, created_at) VALUES (?, ?, ?, NOW())",
      [name, email, password],
    );
    return result;
  },

  async findByEmail(email) {
    console.log(" Model: Finding user by email");

    const [rows] = await db.execute("SELECT * FROM records WHERE email = ?", [
      email,
    ]);

    return rows[0];
  },

  async getAllUsers() {
    console.log("Model: Fetching all users");
    const [rows] = await db.execute("SELECT id, name, created_At FROM records");
    return rows;
  },

  async findById(id) {
    console.log("Model: Finding user by ID");
    const [rows] = await db.execute(
      "SELECT id, name, email, created_At FROM records WHERE id = ?",
      [id],
    );
    return rows[0];
  },
};

export default UserModel;
