const mongoose = require("mongoose");









const departmentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    
    headDoctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
      default: null,
    },
    isActive: { type: Boolean, default: true },
  },
  { _id: true }
);


const bedTypeSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["general", "semi_private", "private", "icu", "nicu", "emergency"],
      required: true,
    },
    total: { type: Number, default: 0 },
    available: { type: Number, default: 0 },
    pricePerDay: { type: Number, default: 0 },
  },
  { _id: false }
);


const hospitalSchema = new mongoose.Schema(
  {
    
    
    adminUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    
    hospitalName: {
      type: String,
      required: [true, "Hospital name is required"],
      trim: true,
    },

    registrationNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true, 
    },

    type: {
      type: String,
      required: true,
      enum: ["private", "government", "trust", "clinic", "nursing_home"],
    },

    accreditation: {
      type: String,
      enum: ["NABH", "JCI", "ISO", "none"],
      default: "none",
    },

    specializations: {
      type: [String], 
      default: [],
    },

    logo: {
      type: String, 
      default: null,
    },

    images: {
      type: [String], 
      default: [],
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

    website: {
      type: String,
      trim: true,
      default: null,
    },

    
    address: {
      street: { type: String, required: true, trim: true },
      city: { type: String, required: true, trim: true },
      state: { type: String, required: true, trim: true },
      pincode: { type: String, required: true, trim: true },
      country: { type: String, default: "India" },
    },

    
    departments: {
      type: [departmentSchema],
      default: [],
    },

    totalBeds: {
      type: Number,
      default: 0,
    },

    bedTypes: {
      type: [bedTypeSchema],
      default: [],
    },

    emergency: {
      type: Boolean,
      default: false,
    },

    icu: {
      type: Boolean,
      default: false,
    },

    ambulance: {
      type: Boolean,
      default: false,
    },

    openingTime: {
      type: String, 
    },

    closingTime: {
      type: String, 
    },

    is24x7: {
      type: Boolean,
      default: false,
    },

    
    transparency: {
      showBedStatus: { type: Boolean, default: true },
      showOpdCrowd: { type: Boolean, default: true },
      showDoctorAvailability: { type: Boolean, default: true },
      showDeptWaitTime: { type: Boolean, default: true },
    },

    
    subscriptionPlan: {
      type: String,
      enum: ["starter", "growth", "enterprise"],
      default: "starter",
    },

    subscriptionExpiry: {
      type: Date,
      default: null,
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
      enum: ["pending", "verified", "rejected", "suspended"],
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


hospitalSchema.index({ registrationNumber: 1 }, { unique: true });
hospitalSchema.index({ phone: 1 }, { unique: true });
hospitalSchema.index({ "address.city": 1 });
hospitalSchema.index({ "address.state": 1 });
hospitalSchema.index({ status: 1 });
hospitalSchema.index({ subscriptionPlan: 1 });
hospitalSchema.index({ rating: -1 });


hospitalSchema.index(
  { hospitalName: "text", "address.city": "text", specializations: "text" },
  { name: "hospital_text_search" }
);

const Hospital = mongoose.model("Hospital", hospitalSchema);
module.exports = Hospital;
