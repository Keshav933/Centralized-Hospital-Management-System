const mongoose = require("mongoose");
const bcrypt   = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      unique: true,
      trim: true,
      match: [/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"],
    },

    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
    },

    role: {
      type: String,
      required: true,
      enum: [
        "patient",
        "doctor",
        "hospital_admin",
        "hospital_receptionist",
        "hospital_billing",
        "hospital_lab_tech",
        "hospital_pharmacist",
        "lab_admin",
        "lab_technician",
        "store_admin",
        "superadmin",
      ],
    },

    profileId: {
      type: mongoose.Schema.Types.ObjectId,
      refPath: "profileModel",
    },

    profileModel: {
      type: String,
      enum: [
        "Patient",
        "Doctor",
        "Hospital",
        "HospitalStaff",
        "Lab",
        "LabStaff",
        "MedicalStore",
        "SuperAdmin",
      ],
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    lastLogin: {
      type: Date,
    },

    fcmToken: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);




userSchema.pre("save", async function () {

  
  if (!this.isModified("password")) return;

  
  this.password = await bcrypt.hash(this.password, 10);

});


userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};




userSchema.index({ role: 1 });
userSchema.index({ profileId: 1 });

const User = mongoose.model("User", userSchema);
module.exports = User;