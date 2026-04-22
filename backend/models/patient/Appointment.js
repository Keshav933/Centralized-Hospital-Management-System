const mongoose = require("mongoose");








const appointmentSchema = new mongoose.Schema(
  {
    
    appointmentId: {
      type: String,
      unique: true,
      
      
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

    department: {
      type: String,
      required: true,
      trim: true,
    },

    
    type: {
      type: String,
      enum: ["in_person", "teleconsultation"],
      default: "in_person",
    },

    
    appointmentDate: {
      type: String,
      required: true,
      
    },

    slotTime: {
      type: String,
      required: true,
      
    },

    
    
    
    preQueueToken: {
      type: Number,
      default: null,
      
    },

    queueTokenActivated: {
      type: Boolean,
      default: false,
      
      
    },

    checkedInAt: {
      type: Date,
      default: null,
    },

    
    lateCheckIn: {
      type: Boolean,
      default: false,
    },

    
    consultationFee: {
      type: Number,
      required: true,
    },

    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "refunded", "waived"],
      default: "pending",
    },

    paymentId: {
      type: String, 
      default: null,
    },

    paymentMethod: {
      type: String,
      enum: ["online", "cash", "upi", "card"],
      default: "online",
    },

    
    teleconsult: {
      mode: {
        type: String,
        enum: ["video", "audio", "chat"],
        default: null,
      },
      sessionId: {
        type: String,
        default: null, 
      },
      symptoms: {
        type: String,
        default: null, 
      },
      reportUrls: {
        type: [String], 
        default: [],
      },
      startedAt: { type: Date, default: null },
      endedAt: { type: Date, default: null },
      duration: { type: Number, default: null }, 
    },

    
    status: {
      type: String,
      enum: [
        "booked",       
        "confirmed",    
        "checked_in",   
        "consulting",   
        "completed",    
        "no_show",      
        "cancelled",    
        "rescheduled",  
      ],
      default: "booked",
    },

    cancelReason: {
      type: String,
      default: null,
    },

    cancelledBy: {
      type: String,
      enum: ["patient", "doctor", "hospital", null],
      default: null,
    },

    
    
    prescriptionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Prescription",
      default: null,
    },

    labOrderIds: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: "LabTestOrder",
      default: [],
    },

    billId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Bill",
      default: null,
    },

    
    doctorNotes: {
      type: String, 
      default: null,
    },

    followUpDate: {
      type: Date,
      default: null,
    },

    referredToDepartment: {
      type: String,
      default: null,
    },

    
    bookedBy: {
      type: String,
      enum: ["patient", "receptionist", "walkin"],
      default: "patient",
    },
  },
  {
    timestamps: true,
  }
);


appointmentSchema.index({ appointmentId: 1 }, { unique: true });
appointmentSchema.index({ patientUHID: 1 });
appointmentSchema.index({ patientId: 1 });
appointmentSchema.index({ doctorId: 1 });
appointmentSchema.index({ hospitalId: 1 });
appointmentSchema.index({ appointmentDate: 1 });
appointmentSchema.index({ status: 1 });
appointmentSchema.index({ doctorId: 1, appointmentDate: 1 }); 
appointmentSchema.index({ hospitalId: 1, appointmentDate: 1 }); 
appointmentSchema.index({ patientUHID: 1, status: 1 }); 

const Appointment = mongoose.model("Appointment", appointmentSchema);
module.exports = Appointment;
