const User   = require("../../models/auth/User");
const Doctor = require("../../models/doctor/Doctor");
const generateToken = require("../../utils/generateToken");








const registerDoctor = async (req, res) => {

  try {

    const {
      name, gender, dob, phone, password, email,
      qualification, specialization, registrationNumber,
      medicalCouncil, experienceYears, bio,
      hospitalId, department, consultationFee,
    } = req.body;

    
    if (!phone || !password || !name || !registrationNumber) {
      return res.status(400).json({
        success: false,
        message: "Name, phone, password and registration number are required",
      });
    }

    
    const existingUser = await User.findOne({ phone });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "This phone number is already registered.",
      });
    }

    
    const existingDoctor = await Doctor.findOne({ registrationNumber });
    if (existingDoctor) {
      return res.status(400).json({
        success: false,
        message: "A doctor with this registration number already exists.",
      });
    }

    
    const newUser = await User.create({
      phone,
      password,
      role:         "doctor",
      profileModel: "Doctor",
      isActive:     true,
    });

    
    const hospitalAssociations = [];
    if (hospitalId) {
      hospitalAssociations.push({
        hospitalId,
        department:      department      || "",
        consultationFee: consultationFee || 0,
        status:          "active",
      });
    }

    
    const newDoctor = await Doctor.create({
      userId:             newUser._id,
      name,
      gender:             gender             || "other",
      dob:                dob                || null,
      phone,
      email:              email              || "",
      qualification:      qualification      || "",
      specialization:     specialization     || "",
      registrationNumber,
      medicalCouncil:     medicalCouncil     || "",
      experienceYears:    experienceYears    || 0,
      bio:                bio                || "",
      hospitalAssociations,
      status: "pending",
    });

    
    await User.findByIdAndUpdate(newUser._id, {
      profileId: newDoctor._id,
    });

    return res.status(201).json({
      success: true,
      message: "Doctor registered successfully. Waiting for admin approval.",
    });

  } catch (error) {

    console.log("Register Doctor error:", error.message);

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


const loginDoctor = async (req, res) => {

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

    
    const profile = await Doctor.findOne({ userId: user._id });

    if (profile?.status === "pending") {
      return res.status(403).json({
        success: false,
        message: "Your account is under review. Please wait for admin approval.",
      });
    }

    if (profile?.status === "suspended") {
      return res.status(403).json({
        success: false,
        message: "Your account is suspended. Contact support.",
      });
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
    console.log("Login Doctor error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Something went wrong: " + error.message,
    });
  }

};

module.exports = { registerDoctor, loginDoctor };