require("dotenv").config();
const bcrypt = require("bcrypt");
const User = require("../../models/User/User");
const UserInformation = require("../../models/User/User Information");
const Superadmin = require("../../models/User/Super Admin");

const seedSuperadmin = async () => {
  try {
    // Check if superadmin already exists
    const existingSuperadmin = await User.findOne({
      Email: process.env.SUPERADMIN_EMAIL,
    });
    if (existingSuperadmin) {
      console.log("Superadmin already exists");
      process.exit(0);
    }

    // Create user information
    const userInfo = new UserInformation({
      Firstname: "Super",
      Lastname: "Admin",
      Dateofbirth: new Date("1990-01-01"),
      PhoneNumber: "11111111",
      Address: {
        Country: "Tunisia",
        State: "Tunis",
        City: "Tunis",
        ZipCode: "1000",
        Street: "Admin Street",
      },
      Gender: "Male",
      Active: true,
    });
    await userInfo.save();

    // Hash password
    const hashedPassword = await bcrypt.hash(
      process.env.SUPERADMIN_PASSWORD,
      10
    );

    // Create user
    const user = new User({
      Email: process.env.SUPERADMIN_EMAIL,
      Password: hashedPassword,
      UserInformation: userInfo._id,
      Role: "superadmin",
      Active: true,
    });
    await user.save();

    // Create superadmin permissions
    const superadmin = new Superadmin({
      UserId: user._id,
      Users: {
        delete: true,
        archive: true,
        promote: true,
        demote: true,
        verify: false,
      },
      Companies: {
        delete: true,
        archive: true,
        promote: true,
        demote: true,
        verify: false,
      },
      Documents: {
        delete: true,
        archive: true,
        promote: false,
        demote: false,
        verify: true,
      },
      Employees: {
        delete: true,
        archive: true,
        promote: true,
        demote: true,
        verify: false,
      },
      Owners: {
        delete: true,
        archive: true,
        promote: true,
        demote: true,
        verify: false,
      },
      Superadmins: { delete: true, archive: true },
    });
    await superadmin.save();
    process.exit(0);
  } catch (error) {
    console.error("Error seeding superadmin:", error);
    process.exit(1);
  }
};

module.exports = seedSuperadmin;
