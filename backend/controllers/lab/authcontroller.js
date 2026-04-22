const User     = require("../../models/auth/User");
const Lab      = require("../../models/lab/Lab").Lab;
const LabStaff = require("../../models/lab/Lab").LabStaff;
const generateToken = require("../../utils/generateToken");






const registerLab = async (req, res) => {

  try {

    const {
      phone,
      password,
      labName,
      ownerName,
      license,
      email,
      address,
      city,
      state,
      pincode,
      testTypes,
      homeCollection,
      openingTime,
      closingTime,
    } = req.body;

    
    if (!phone || !password || !labName || !ownerName || !license || !city || !state || !pincode) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields",
      });
    }

    
    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters",
      });
    }

    
    const existingUser = await User.findOne({ phone });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "This phone number is already registered. Please login.",
      });
    }

    
    const existingLab = await Lab.findOne({ license });
    if (existingLab) {
      return res.status(400).json({
        success: false,
        message: "A lab with this license already exists.",
      });
    }

    
    const newUser = await User.create({
      phone,
      password,
      role: "lab_admin",
      profileModel: "Lab",
      isActive: true,
    });
   
    
    const newLab = await Lab.create({
      userId:    newUser._id,
      labName,
      ownerName,
      license,
      phone,
      email:     email || "",
      hospitalId: null,
      address: {
        street:  address || "",
        city,
        state,
        pincode,
      },
      testTypes:          testTypes     || [],
      homeCollection:     homeCollection || false,
      openingTime:        openingTime   || "",
      closingTime:        closingTime   || "",
      reportDeliveryTime: "24 hours",
      status: "pending",
    });
    console.log("newLab"+newLab);
    
    await User.findByIdAndUpdate(newUser._id, {
      profileId: newLab._id,
    });

    return res.status(201).json({
      success: true,
      message: "Lab registered successfully. Waiting for admin approval.",
      lab: {
        id:      newLab._id,
        labName: newLab.labName,
        status:  newLab.status,
      },
    });

  } catch (error) {

    console.log("Register Lab error:", error.message);

    
    if (error.name === "ValidationError") {
      const fields = Object.keys(error.errors).join(", ");
      return res.status(400).json({
        success: false,
        message: "Validation failed: " + fields,
        details: error.message,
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






const loginLab = async (req, res) => {

  try {

    const { phone, password } = req.body;

    if (!phone || !password) {
      return res.status(400).json({
        success: false,
        message: "Phone number and password are required",
      });
    }

    
    const user = await User.findOne({ phone });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "No account found with this phone number.",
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
        message: "Your account is deactivated. Contact support.",
      });
    }

    
    let profile = null;

    if (user.role === "lab_admin") {
      profile = await Lab.findOne({ userId: user._id });
    } else if (user.role === "lab_technician") {
      profile = await LabStaff.findOne({ userId: user._id });
    }

    
    if (profile) {
      if (profile.status === "pending") {
        return res.status(403).json({
          success: false,
          message: "Your lab is under review. Please wait for admin approval.",
        });
      }
      if (profile.status === "suspended") {
        return res.status(403).json({
          success: false,
          message: "Your account is suspended. Contact support.",
        });
      }
      if (profile.status === "rejected") {
        return res.status(403).json({
          success: false,
          message: "Your registration was rejected. Contact support.",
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
    console.log("Login Lab error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Something went wrong: " + error.message,
    });
  }

};






const loginLabStaff = async (req, res) => {

  try {

    const { phone, password } = req.body;

    if (!phone || !password) {
      return res.status(400).json({
        success: false,
        message: "Phone number and password are required",
      });
    }

    const user = await User.findOne({ phone });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Staff account not found. Contact your lab admin.",
      });
    }

    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Wrong password. Please try again.",
      });
    }

    const staffProfile = await LabStaff
      .findOne({ userId: user._id })
      .populate("labId", "labName status");

    if (!staffProfile) {
      return res.status(404).json({
        success: false,
        message: "Staff profile not found. Contact your lab admin.",
      });
    }

    if (staffProfile.status === "inactive") {
      return res.status(403).json({
        success: false,
        message: "Your account is inactive. Contact your lab admin.",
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
      profile: staffProfile,
    });

  } catch (error) {
    console.log("Staff login error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Something went wrong: " + error.message,
    });
  }

};

module.exports = {
  registerLab,
  loginLab,
  loginLabStaff,
};