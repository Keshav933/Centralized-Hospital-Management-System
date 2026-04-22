const mongoose = require("mongoose");









const emergencyContactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    relation: { type: String, trim: true }, 
  },
  { _id: false }
);


const familyMemberSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    relation: { type: String, required: true },
    dob: { type: Date },
    gender: { type: String, enum: ["male", "female", "other"] },
    bloodGroup: { type: String },
    aadhar: { type: String },
  },
  { _id: true, timestamps: true }
);



const accessControlSchema = new mongoose.Schema(
  {
    hospitalId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hospital",
      required: true,
    },
    allowedDoctorIds: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Doctor",
      },
    ],
    
    canSeeOPDVisits: { type: Boolean, default: true },
    canSeeLabReports: { type: Boolean, default: true },
    canSeePrescriptions: { type: Boolean, default: true },
    canSeeBilling: { type: Boolean, default: false },
    grantedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);


const patientSchema = new mongoose.Schema(
  {
    
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    
    uhid: {
      type: String,
      unique: true,
      
      
      
    },

    
    name: {
      type: String,
      required: [true, "Patient name is required"],
      trim: true,
    },

    gender: {
      type: String,
      required: true,
      enum: ["male", "female", "other"],
    },

    dob: {
      type: Date,
      required: true,
    },

    phone: {
      type: String,
      required: true,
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

    
    fatherName: {
      type: String,
      trim: true,
    },

    motherName: {
      type: String,
      trim: true,
    },

    aadhar: {
      type: String,
      trim: true,
      
    },

    address: {
      street: { type: String, trim: true },
      city: { type: String, trim: true },
      state: { type: String, trim: true },
      pincode: { type: String, trim: true },
    },

    
    bloodGroup: {
      type: String,
      enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-", "unknown"],
      default: "unknown",
    },

    allergies: {
      type: [String], 
      default: [],
    },

    chronicConditions: {
      type: [String], 
      default: [],
    },

    
    emergencyContact: {
      type: emergencyContactSchema,
      required: true,
    },

    
    familyMembers: {
      type: [familyMemberSchema],
      default: [],
    },

    
    
    accessControl: {
      type: [accessControlSchema],
      default: [],
    },

    
    isActive: {
      type: Boolean,
      default: true,
    },

    
    abhaId: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);


patientSchema.index({ uhid: 1 }, { unique: true });
patientSchema.index({ phone: 1 });
patientSchema.index({ aadhar: 1 });
patientSchema.index({ "address.city": 1 });
patientSchema.index({ userId: 1 }, { unique: true });


patientSchema.virtual("age").get(function () {
  if (!this.dob) return null;
  const today = new Date();
  const birth = new Date(this.dob);
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  return age;
});

const Patient = mongoose.model("Patient", patientSchema);
module.exports = Patient;
