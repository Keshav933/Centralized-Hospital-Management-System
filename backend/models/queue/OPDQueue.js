const mongoose = require("mongoose");










const queueEntrySchema = new mongoose.Schema(
  {
    tokenNumber: {
      type: Number,
      required: true,
      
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

    patientName: {
      type: String,
      required: true, 
    },

    
    priority: {
      type: String,
      enum: ["normal", "emergency", "elderly", "differently_abled"],
      default: "normal",
      
    },

    status: {
      type: String,
      enum: [
        "waiting",    
        "consulting", 
        "completed",  
        "no_show",    
        "hold",       
      ],
      default: "waiting",
    },

    checkedInAt: {
      type: Date,
      required: true, 
    },

    calledAt: {
      type: Date,
      default: null, 
    },

    completedAt: {
      type: Date,
      default: null,
    },

    estimatedWaitMinutes: {
      type: Number,
      default: null, 
    },

    
    isWalkIn: {
      type: Boolean,
      default: false,
    },
  },
  { _id: false } 
);


const opdQueueSchema = new mongoose.Schema(
  {
    
    hospitalId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hospital",
      required: true,
    },

    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
      required: true,
    },

    department: {
      type: String,
      required: true,
    },

    date: {
      type: String,
      required: true,
      
      
    },

    
    status: {
      type: String,
      enum: ["active", "paused", "closed"],
      default: "active",
      
      
      
    },

    currentToken: {
      type: Number,
      default: 0,
      
    },

    lastTokenAssigned: {
      type: Number,
      default: 0,
      
    },

    
    entries: {
      type: [queueEntrySchema],
      default: [],
    },

    
    avgConsultationMinutes: {
      type: Number,
      default: 15, 
    },

    totalCompleted: {
      type: Number,
      default: 0,
    },

    totalNoShow: {
      type: Number,
      default: 0,
    },

    
    pausedAt: {
      type: Date,
      default: null,
    },

    closedAt: {
      type: Date,
      default: null,
    },

    openedAt: {
      type: Date,
      default: null, 
    },
  },
  {
    timestamps: true,
  }
);


opdQueueSchema.index({ doctorId: 1, date: 1, department: 1 }, { unique: true });
opdQueueSchema.index({ hospitalId: 1, date: 1 });
opdQueueSchema.index({ status: 1 });

opdQueueSchema.index(
  { createdAt: 1 },
  { expireAfterSeconds: 60 * 60 * 24 * 90 }
);

const OPDQueue = mongoose.model("OPDQueue", opdQueueSchema);
module.exports = OPDQueue;
