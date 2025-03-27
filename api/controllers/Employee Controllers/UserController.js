const Employee = require("../../models/Company/Roles/Employee");
const UserInformation = require("../../models/User/User Information");

class EmployeeController {
  async viewPersonalInfo(req, res) {
    try {
      const employee = await Employee.findById(req.params.id)
        .populate("UserId")
        .populate("CompanyId")
        .populate({
          path: "UserId",
          select: "Email Role LastLogin Active",
        });

      if (!employee) {
        return res.status(404).json({ message: "Employee not found" });
      }

      const userInformation = await UserInformation.findOne({
        UserId: employee.UserId,
      });

      return res.status(200).json({
        employee: {
          ...employee.toObject(),
          personalInfo: userInformation,
        },
      });
    } catch (err) {
      return res
        .status(500)
        .json({ message: "An error occurred", error: err.message });
    }
  }

  async viewEmployeeDetails(req, res) {
    try {
      const employeeId = req.params.employeeId;
      const employee = await Employee.findById(employeeId)
        .populate("UserId")
        .populate("CompanyId");

      if (!employee) {
        return res.status(404).json({ message: "Employee not found" });
      }

      res.status(200).json({
        email: employee.UserId.Email,
        occupation: employee.Occupation,
        description: employee.UserDescription,
        linkedin: employee.LinkedInProfile,
        companyEmail: employee.CompanyEmail,
        dateOfEmployment: employee.DateOfEmployment,
        status: employee.Active,
      });
    } catch (error) {
      console.error(error);
      res
        .status(500)
        .json({ message: "An error occurred while fetching employee details" });
    }
  }

  async updateProfile(req, res) {
    try {
      const employeeId = req.params.employeeId;
      const {
        firstname,
        lastname,
        dateofbirth,
        occupation,
        phonenumber,
        address,
        gender,
      } = req.body;

      const employee = await Employee.findById(employeeId);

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
      userInfo.Occupation = occupation || userInfo.Occupation;
      userInfo.PhoneNumber = phonenumber || userInfo.PhoneNumber;
      userInfo.Address = address || userInfo.Address;
      userInfo.Gender = gender || userInfo.Gender;
      await userInfo.save();

      res.status(200).json({
        message: "User information updated successfully",
        updatedUserInformation: userInfo,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        message: "An error occurred while updating user information",
      });
    }
  }
}

module.exports = new EmployeeController();
