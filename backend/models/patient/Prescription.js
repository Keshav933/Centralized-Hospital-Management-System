const mongoose = require("mongoose");







const prescriptionSchema = new mongoose.Schema(
  {
    
    prescriptionId: {
      type: String,
      unique: true,
      
    },

    
    appointmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Appointment",
      required: true,
    },

    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      required: true,
    },

    patientUHID: {
      type: String,
      required: true, 
    },

    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
      required: true,
    },

    hospitalId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hospital",
      required: true,
    },

    
    fileUrl: {
      type: String,
      required: true, 
    },

    fileType: {
      type: String,
      enum: ["image", "pdf"],
      required: true,
    },

    thumbnailUrl: {
      type: String,
      default: null, 
    },

    
    notes: {
      type: String,
      default: null, 
    },

    
    followUpDate: {
      type: Date,
      default: null,
    },

    
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
      required: true,
    },

    uploadedAt: {
      type: Date,
      required: true,
      default: Date.now,
    },

    
    
    sentToPharmacy: {
      type: Boolean,
      default: false,
    },

    pharmacyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MedicalStore",
      default: null,
    },

    dispensed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);


prescriptionSchema.index({ prescriptionId: 1 }, { unique: true });
prescriptionSchema.index({ patientUHID: 1 });
prescriptionSchema.index({ appointmentId: 1 });
prescriptionSchema.index({ doctorId: 1 });
prescriptionSchema.index({ hospitalId: 1 });
prescriptionSchema.index({ uploadedAt: -1 }); 

const Prescription = mongoose.model("Prescription", prescriptionSchema);
module.exports = Prescription;
