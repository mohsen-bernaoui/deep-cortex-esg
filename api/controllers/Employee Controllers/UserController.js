const Employee = require("../../models/Company/Roles/Employee");
const User = require("../../models/User/User");
const UserInformation = require("../../models/User/User Information");

class UserController {
  async viewPersonalInfo(req, res) {
    try {
      const employeeId = req.params.id;

      const user = await User.findById(employeeId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      const employee = await Employee.findOne({ UserId: employeeId });

      if (!employee) {
        return res.status(404).json({ message: "Employee not found" });
      }

      const userInformation = await UserInformation.findOne({
        UserId: employee.UserId,
      });

      return res.status(200).json({
        User: user,
        Employee: employee,
        UserInformation: userInformation,
      });
    } catch (err) {
      return res
        .status(500)
        .json({ message: "An error occurred", error: err.message });
    }
  }

  async updateProfile(req, res) {
    try {
      const { firstname, lastname, dateofbirth, phonenumber, address, gender } =
        req.body;

      const employee = await Employee.findOne({ UserId: req.params.id });

      if (!employee) {
        return res.status(404).json({ message: "Employee not found" });
      }

      const userInfo = await UserInformation.findOne({
        UserId: employee.UserId,
      });

      if (!userInfo) {
        return res.status(404).json({ message: "User information not found" });
      }

      userInfo.Firstname = firstname || userInfo.Firstname;
      userInfo.Lastname = lastname || userInfo.Lastname;
      userInfo.Dateofbirth = dateofbirth || userInfo.Dateofbirth;
      userInfo.PhoneNumber = phonenumber || userInfo.PhoneNumber;
      userInfo.Address = address || userInfo.Address;
      userInfo.Gender = gender || userInfo.Gender;
      await userInfo.save();

      res.status(200).json({
        message: "User information updated successfully",
        UserInformation: userInfo,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        message: "An error occurred while updating user information",
      });
    }
  }
}

module.exports = new UserController();
