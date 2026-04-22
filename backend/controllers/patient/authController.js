const User    = require("../../models/auth/User");
const Patient = require("../../models/patient/Patient");
const generateToken = require("../../utils/generateToken");








const registerPatient = async (req, res) => {

  try {

    const {
      name, fatherName, motherName, gender, dob,
      phone, password, email, aadhar, bloodGroup,
      address, city, state, pincode,
      emergencyContact,
    } = req.body;

    
    if (!phone || !password || !name) {
      return res.status(400).json({
        success: false,
        message: "Name, phone and password are required",
      });
    }

    
    const existingUser = await User.findOne({ phone });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "This phone number is already registered. Please login.",
      });
    }

    
    const newUser = await User.create({
      phone,
      password,
      role:         "patient",
      profileModel: "Patient",
      isActive:     true,
    });

    
    const year   = new Date().getFullYear();
    const cityCode = (city || "GEN").slice(0, 3).toUpperCase();
    const count  = await Patient.countDocuments();
    const serial = String(count + 1).padStart(6, "0");
    const uhid   = `CHMS-${cityCode}-${year}-${serial}`;

    
    const newPatient = await Patient.create({
      userId: newUser._id,
      uhid,
      name,
      fatherName:  fatherName  || "",
      motherName:  motherName  || "",
      gender:      gender      || "other",
      dob:         dob         || null,
      phone,
      email:       email       || "",
      aadhar:      aadhar      || "",
      bloodGroup:  bloodGroup  || "unknown",
      address: {
        street:  address  || "",
        city:    city     || "",
        state:   state    || "",
        pincode: pincode  || "",
      },
      emergencyContact: {
        name:  emergencyContact?.name  || "",
        phone: emergencyContact?.phone || "",
      },
    });

    // Link patient to user
    await User.findByIdAndUpdate(newUser._id, {
      profileId: newPatient._id,
    });

    return res.status(201).json({
      success: true,
      message: "Patient registered successfully.",
      uhid:    newPatient.uhid,
    });

  } catch (error) {

    console.log("Register Patient error:", error.message);

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Validation failed: " + Object.keys(error.errors).join(", "),
      });
    }

    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Phone number already registered.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Something went wrong: " + error.message,
    });

  }

};


const loginPatient = async (req, res) => {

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

    
    const profile = await Patient.findOne({ userId: user._id });

    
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
    console.log("Login Patient error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Something went wrong: " + error.message,
    });
  }

};

module.exports = { registerPatient, loginPatient };