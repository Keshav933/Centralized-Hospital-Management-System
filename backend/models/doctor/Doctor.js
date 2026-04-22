const mongoose = require("mongoose");








const dayScheduleSchema = new mongoose.Schema(
  {
    day: {
      type: String,
      enum: ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"],
    },
    isAvailable: { type: Boolean, default: true },
    startTime: { type: String }, 
    endTime: { type: String },   
    slotDuration: { type: Number, default: 15 }, 
  },
  { _id: false }
);


const hospitalAssociationSchema = new mongoose.Schema(
  {
    hospitalId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hospital",
      required: true,
    },

    department: {
      type: String,
      required: true,
      trim: true, 
    },

    consultationFee: {
      type: Number,
      required: true,
      min: 0,
    },

    
    schedule: {
      type: [dayScheduleSchema],
      default: [],
    },

    
    status: {
      type: String,
      enum: ["active", "on_leave", "inactive"],
      default: "active",
    },

    
    leaveDates: {
      type: [Date],
      default: [],
    },

    joinedAt: { type: Date, default: Date.now },
  },
  { _id: true }
);


const doctorSchema = new mongoose.Schema(
  {
    
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    
    name: {
      type: String,
      required: [true, "Doctor name is required"],
      trim: true,
    },

    gender: {
      type: String,
      required: true,
      enum: ["male", "female", "other"],
    },

    dob: {
      type: Date,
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

    
    qualification: {
      type: String,
      required: true,
      trim: true, 
    },

    specialization: {
      type: String,
      required: true,
      trim: true, 
    },

    registrationNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true, 
    },

    medicalCouncil: {
      type: String,
      required: true,
      trim: true, 
    },

    experienceYears: {
      type: Number,
      required: true,
      min: 0,
    },

    bio: {
      type: String,
      trim: true,
      maxlength: 1000,
    },

    languagesSpoken: {
      type: [String], 
      default: ["Hindi", "English"],
    },

    
    hospitalAssociations: {
      type: [hospitalAssociationSchema],
      default: [],
    },

    
    onlineConsultation: {
      isAvailable: { type: Boolean, default: false },
      fee: { type: Number, default: 0 },
      modes: {
        type: [String],
        enum: ["video", "audio", "chat"],
        default: ["video"],
      },
    },

    
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },

    totalRatings: {
      type: Number,
      default: 0,
    },

    
    status: {
      type: String,
      enum: ["pending", "verified", "suspended", "rejected"],
      default: "pending",
      
      
      
    },

    rejectionReason: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);


doctorSchema.index({ phone: 1 }, { unique: true });
doctorSchema.index({ registrationNumber: 1 }, { unique: true });
doctorSchema.index({ specialization: 1 });
doctorSchema.index({ status: 1 });
doctorSchema.index({ "hospitalAssociations.hospitalId": 1 });
doctorSchema.index({ "hospitalAssociations.department": 1 });
doctorSchema.index({ rating: -1 });


doctorSchema.index(
  { name: "text", specialization: "text", qualification: "text" },
  { name: "doctor_text_search" }
);

const Doctor = mongoose.model("Doctor", doctorSchema);
module.exports = Doctor;
