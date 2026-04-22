const mongoose = require("mongoose");








const hospitalStaffSchema = new mongoose.Schema(
  {
    
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    
    hospitalId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hospital",
      required: true,
    },

    
    name: {
      type: String,
      required: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    email: {
      type: String,
      trim: true,
      lowercase: true,
    },

    profilePhoto: {
      type: String,
      default: null,
    },

    
    role: {
      type: String,
      required: true,
      enum: [
        "hospital_admin",
        "hospital_receptionist",
        "hospital_billing",
        "hospital_lab_tech",
        "hospital_pharmacist",
      ],
    },

    
    
    department: {
      type: String,
      default: null,
    },

    
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },

    addedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "HospitalStaff", 
    },
  },
  {
    timestamps: true,
  }
);


hospitalStaffSchema.index({ hospitalId: 1 });
hospitalStaffSchema.index({ phone: 1 }, { unique: true });
hospitalStaffSchema.index({ role: 1 });
hospitalStaffSchema.index({ status: 1 });
hospitalStaffSchema.index({ hospitalId: 1, role: 1 }); 

const HospitalStaff = mongoose.model("HospitalStaff", hospitalStaffSchema);
module.exports = HospitalStaff;
