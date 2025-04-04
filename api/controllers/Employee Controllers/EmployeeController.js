const Employee = require("../../models/Company/Roles/Employee");
const UserInformation = require("../../models/User/User Information");

class EmployeeController {
  async updateProfile(req, res) {
    try {
      const { occupation, linkedInProfile, userDescription, companyEmail } =
        req.body;
      const id = req.params.id;

      const updatedEmployee = await Employee.findOneAndUpdate(
        { UserId: id },
        {
          $set: {
            Occupation: occupation,
            LinkedInProfile: linkedInProfile,
            UserDescription: userDescription,
            CompanyEmail: companyEmail,
          },
        },
        { new: true }
      );

      if (!updatedEmployee) {
        return res.status(404).json({ message: "Employee not found" });
      }

      return res.status(200).json({
        message: "Employee profile updated successfully",
        Employee: updatedEmployee,
      });
    } catch (err) {
      return res
        .status(500)
        .json({ message: "An error occurred", error: err.message });
    }
  }

  async viewEmployeeList(req, res) {
    try {
      const employees = await Employee.find({
        CompanyId: req.params.companyId,
      }).populate({
        path: "UserId",
        populate: { path: "UserInformation" },
      });

      if (!employees.length) {
        return res.status(200).json({ Employees: [] });
      }
      const employeeDetails = await Promise.all(
        employees.map(async (employee) => {
          const userInformation = await UserInformation.findOne({
            UserId: employee.UserId,
          });
          return {
            Employee: employee,
            UserInformation: userInformation,
          };
        })
      );
      return res.status(200).json({ EmployeesDetail: employeeDetails });
    } catch (err) {
      return res
        .status(500)
        .json({ message: "An error occurred", error: err.message });
    }
  }
}

module.exports = new EmployeeController();
