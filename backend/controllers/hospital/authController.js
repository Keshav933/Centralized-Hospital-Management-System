const User         = require("../../models/auth/User");
const Hospital     = require("../../models/hospital/Hospital");
const HospitalStaff = require("../../models/hospital/HospitalStaff");
const generateToken = require("../../utils/generateToken");








const registerHospital = async (req, res) => {

  try {

    const {
      hospitalName, registrationNumber, type,
      phone, password, email, website, adminName,
      address, totalBeds, emergency, icu,
    } = req.body;

    
    if (!phone || !password || !hospitalName || !registrationNumber) {
      return res.status(400).json({
        success: false,
        message: "Hospital name, registration number, phone and password are required",
      });
    }

    
    const existingUser = await User.findOne({ phone });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "This phone number is already registered.",
      });
    }

    
    const existingHospital = await Hospital.findOne({ registrationNumber });
    if (existingHospital) {
      return res.status(400).json({
        success: false,
        message: "A hospital with this registration number already exists.",
      });
    }

    
    const newUser = await User.create({
      phone,
      password,
      role:         "hospital_admin",
      profileModel: "Hospital",
      isActive:     true,
    });

    
    const newHospital = await Hospital.create({
      adminUserId:        newUser._id,
      hospitalName,
      registrationNumber,
      type:               type      || "private",
      phone,
      email:              email     || "",
      website:            website   || "",
      address: {
        street:  address?.street  || "",
        city:    address?.city    || "",
        state:   address?.state   || "",
        pincode: address?.pincode || "",
        country: address?.country || "India",
      },
      totalBeds:   totalBeds || 0,
      emergency:   emergency || false,
      icu:         icu       || false,
      status:      "pending",
    });

    
    await HospitalStaff.create({
      userId:     newUser._id,
      hospitalId: newHospital._id,
      name:       adminName || hospitalName + " Admin",
      phone,
      email:      email || "",
      role:       "hospital_admin",
      status:     "active",
    });

    
    await User.findByIdAndUpdate(newUser._id, {
      profileId: newHospital._id,
    });

    return res.status(201).json({
      success: true,
      message: "Hospital registered successfully. Waiting for admin approval.",
      hospitalId: newHospital._id,
    });

  } catch (error) {

    console.log("Register Hospital error:", error.message);

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Validation failed: " + Object.keys(error.errors).join(", "),
      });
    }

    if (error.code === 11000) {
      const field = Object.keys(error.keyValue)[0];
      return res.status(400).json({
        success: false,
        message: field + " is already registered.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Something went wrong: " + error.message,
    });

  }

};


const loginHospital = async (req, res) => {

  try {

    const { phone, password } = req.body;

    if (!phone || !password) {
      return res.status(400).json({
        success: false,
        message: "Phone and password are required",
      });
    }

    const user = await User.findOne({ phone });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "No account found. Please register first.",
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Wrong password. Please try again.",
      });
    }

    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: "Account deactivated. Contact support.",
      });
    }

    
    let profile = null;

    if (user.role === "hospital_admin") {

      
      profile = await Hospital.findOne({ adminUserId: user._id });

      if (profile?.status === "pending") {
        return res.status(403).json({
          success: false,
          message: "Your hospital is under review. Please wait for admin approval.",
        });
      }

      if (profile?.status === "suspended") {
        return res.status(403).json({
          success: false,
          message: "Your hospital account is suspended. Contact support.",
        });
      }

    } else {

      
      profile = await HospitalStaff
        .findOne({ userId: user._id })
        .populate("hospitalId", "hospitalName status");

      if (profile?.status === "inactive") {
        return res.status(403).json({
          success: false,
          message: "Your account is inactive. Contact your hospital admin.",
        });
      }

    }

    user.lastLogin = new Date();
    await user.save();

    const token = generateToken(user._id, user.role);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id:    user._id,
        phone: user.phone,
        role:  user.role,
      },
      profile,
    });

  } catch (error) {
    console.log("Login Hospital error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Something went wrong: " + error.message,
    });
  }

};

module.exports = { registerHospital, loginHospital };