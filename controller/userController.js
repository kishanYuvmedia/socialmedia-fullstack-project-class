const user = require('../models/user');
const bin = require('../models/bin');
exports.insertUser = async (req, res) => {
     try {
          const data = req.body;
          console.log("Insert User Data", data);
          const userData = new user(data);

          const result = await userData.save();
          res.status(200).json({
               message: "User Inserted Successfully",
               data: result
          })
     }
     catch (err) {
          console.log("Insert User Not Working", err.message);
     }
};
exports.deleteUser = async (req, res) => {
  try {
    const id = new Object(req.params.id);
    const findUser = await user.findOne({ _id: id });

    if (!findUser) {
      return res.status(404).json({
        message: "User Not Found",
        data: null,
      });
    }
    const userData = new bin({
      type: "User",
      dataObject: findUser,
    });
    const resultUser = await userData.save();
    if (resultUser) {
      const result = await user.deleteOne({ _id: id });
      return res.status(200).json({
        message: "User deleted Successfully",
        data: result,
      });
    }
  } catch (err) {
    console.log("Delete User Not Working:", err.message);
    return res.status(500).json({
      message: "Internal Server Error",
      error: err.message,
    });
  }
};
exports.updateUser = async (req, res) => {
  const { id } = req.params;
  const data = req.body;
  try {
    const updatedUser = await user.findByIdAndUpdate(
      id,
      { $set: data },
      { new: true, runValidators: true } // Returns updated doc & enforces schema rules
    );
    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.status(200).json({
      message: "User Updated Successfully",
      data: updatedUser,
    });
  } catch (err) {
    console.error("Update User Error:", err.message);
    return res.status(500).json({ message: "Failed to update user", error: err.message });
  }
};
exports.getAllUsers = async (req, res) => {
  try {
    const users = await user.find();
    res.status(200).json({
      message: "Users retrieved successfully",
      data: users,
    });
  } catch (err) {
    console.error("Get All Users Error:", err.message);
    res.status(500).json({
      message: "Failed to retrieve users",
      error: err.message,
    });
  }
};
exports.getUserById = async (req, res) => {
  const { id } = req.params;
  try {
    const userData = await user.findById(id);
    if (!userData) {
      return res.status(404).json({
        message: "User not found",
        data: null,
      });
    }
    res.status(200).json({
      message: "User retrieved successfully",
      data: userData,
    });
  }
  catch (err) {
    console.error("Get User By ID Error:", err.message);
    res.status(500).json({
      message: "Failed to retrieve user",
      error: err.message,
    });
  } 

}
