import UserModel from "../models/user.model.js";

export const findAllRecords = async (req, res) => {
  try {
    const records = await UserModel.getAllUsers();
    console.log("findAllRecords --> ", records);

    res.status(200).json(records);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const findRecordById = async (req, res) => {
  try {
    const { id } = req.params;
    console.log("findRecordById --> ", id);

    const record = await UserModel.findById(id);
    if (!record) {
      return res.status(404).json({ message: "Record not found" });
    }
    res.status(200).json(record);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
