const mongoose = require("mongoose");

















const labSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    labName: {
      type: String,
      required: [true, "Lab name is required"],
      trim: true,
    },

    ownerName: {
      type: String,
      required: true,
      trim: true,
    },

    license: {
      type: String,
      required: true,
      unique: true,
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

    logo: {
      type: String, 
      default: null,
    },

    images: {
      type: [String],
      default: [],
    },

    
    hospitalId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hospital",
      default: null,
    },

    address: {
      street: { type: String, trim: true },
      city: { type: String, required: true, trim: true },
      state: { type: String, required: true, trim: true },
      pincode: { type: String, required: true, trim: true },
    },

    testTypes: {
      type: [String],
      
      default: [],
    },

    homeCollection: {
      type: Boolean,
      default: false,
    },

    openingTime: {
      type: String, 
    },

    closingTime: {
      type: String, 
    },

    reportDeliveryTime: {
      type: String, 
      default: "24 hours",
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
  { timestamps: true }
);

labSchema.index({ phone: 1 }, { unique: true });
labSchema.index({ license: 1 }, { unique: true });
labSchema.index({ "address.city": 1 });
labSchema.index({ hospitalId: 1 });
labSchema.index({ testTypes: 1 });
labSchema.index({ status: 1 });
labSchema.index({ homeCollection: 1 });
labSchema.index(
  { labName: "text", "address.city": "text" },
  { name: "lab_text_search" }
);

const Lab = mongoose.model("Lab", labSchema);






const labStaffSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    labId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lab",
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

    role: {
      type: String,
      required: true,
      enum: ["lab_admin", "lab_technician", "lab_receptionist"],
    },

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
  },
  { timestamps: true }
);

labStaffSchema.index({ labId: 1 });
labStaffSchema.index({ phone: 1 }, { unique: true });

const LabStaff = mongoose.model("LabStaff", labStaffSchema);






const labTestSchema = new mongoose.Schema(
  {
    testName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      
    },

    category: {
      type: String,
      required: true,
      enum: ["Blood", "Radiology", "Urine", "Cardiac", "Hormone", "Stool", "Culture", "Biopsy", "Other"],
    },

    description: {
      type: String,
      trim: true,
    },

    sampleType: {
      type: String,
      required: true,
      
    },

    fastingRequired: {
      type: Boolean,
      default: false,
    },

    fastingHours: {
      type: Number,
      default: 0, 
    },

    duration: {
      type: String,
      default: null,
      
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

labTestSchema.index({ category: 1 });
labTestSchema.index({ isActive: 1 });
labTestSchema.index(
  { testName: "text", description: "text" },
  { name: "labtest_text_search" }
);

const LabTest = mongoose.model("LabTest", labTestSchema);






const labPricingSchema = new mongoose.Schema(
  {
    labId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lab",
      required: true,
    },

    testId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "LabTest",
      required: true,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    discountPercent: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    
    finalPrice: {
      type: Number,
      default: 0,
    },

    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);


labPricingSchema.index({ labId: 1, testId: 1 }, { unique: true });
labPricingSchema.index({ testId: 1 }); 
labPricingSchema.index({ labId: 1, isAvailable: 1 });


labPricingSchema.pre("save", function (next) {
  this.finalPrice = this.price - (this.price * this.discountPercent) / 100;
  next();
});

const LabPricing = mongoose.model("LabPricing", labPricingSchema);






const labSlotSchema = new mongoose.Schema(
  {
    labId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lab",
      required: true,
    },

    date: {
      type: String,
      required: true,
      
    },

    slotTime: {
      type: String,
      required: true,
      
    },

    collectionType: {
      type: String,
      required: true,
      enum: ["walk_in", "home"],
    },

    capacity: {
      type: Number,
      required: true,
      default: 5, 
    },

    booked: {
      type: Number,
      default: 0, 
    },

    isAvailable: {
      type: Boolean,
      default: true,
      
    },
  },
  { timestamps: true }
);

labSlotSchema.index({ labId: 1, date: 1, collectionType: 1 });
labSlotSchema.index({ labId: 1, isAvailable: 1 });

labSlotSchema.index(
  { createdAt: 1 },
  { expireAfterSeconds: 60 * 60 * 24 * 90 }
);

const LabSlot = mongoose.model("LabSlot", labSlotSchema);






const labTestOrderSchema = new mongoose.Schema(
  {
    orderId: {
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

    
    labId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lab",
      required: true,
    },

    testId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "LabTest",
      required: true,
    },

    
    initiatedBy: {
      type: String,
      required: true,
      enum: ["doctor", "patient"],
    },

    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
      default: null, 
    },

    appointmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Appointment",
      default: null, 
    },

    
    collectionType: {
      type: String,
      required: true,
      enum: ["walk_in", "home"],
    },

    slotId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "LabSlot",
      default: null,
    },

    scheduledDate: {
      type: String,
      required: true,
      
    },

    scheduledTime: {
      type: String,
      required: true,
      
    },

    homeAddress: {
      type: String,
      default: null, 
    },

    
    priority: {
      type: String,
      enum: ["normal", "urgent"],
      default: "normal",
    },

    instructions: {
      type: String,
      default: null, 
    },

    
    status: {
      type: String,
      enum: [
        "ordered",
        "sample_collected",
        "processing",
        "report_ready",
        "viewed",
        "cancelled",
        "rejected",
      ],
      default: "ordered",
    },

    statusHistory: [
      {
        status: String,
        changedAt: { type: Date, default: Date.now },
        changedBy: { type: mongoose.Schema.Types.ObjectId }, 
        note: String,
      },
    ],

    
    amount: {
      type: Number,
      required: true,
    },

    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "refunded"],
      default: "pending",
    },

    paymentId: {
      type: String,
      default: null, 
    },

    
    reportId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "LabReport",
      default: null, 
    },

    
    cancelReason: {
      type: String,
      default: null,
    },

    cancelledBy: {
      type: String,
      enum: ["patient", "doctor", "lab", null],
      default: null,
    },
  },
  { timestamps: true }
);

labTestOrderSchema.index({ orderId: 1 }, { unique: true });
labTestOrderSchema.index({ patientUHID: 1 });
labTestOrderSchema.index({ labId: 1 });
labTestOrderSchema.index({ doctorId: 1 });
labTestOrderSchema.index({ appointmentId: 1 });
labTestOrderSchema.index({ labId: 1, status: 1 });
labTestOrderSchema.index({ patientUHID: 1, status: 1 });
labTestOrderSchema.index({ scheduledDate: 1 });
labTestOrderSchema.index({ priority: 1 });

const LabTestOrder = mongoose.model("LabTestOrder", labTestOrderSchema);







const parameterSchema = new mongoose.Schema(
  {
    name: { type: String, required: true }, 
    value: { type: String, required: true }, 
    unit: { type: String },                 
    normalRange: { type: String },          
    isAbnormal: { type: Boolean, default: false },
  },
  { _id: false }
);

const labReportSchema = new mongoose.Schema(
  {
    orderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "LabTestOrder",
      required: true,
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

    labId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lab",
      required: true,
    },

    testId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "LabTest",
      required: true,
    },

    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
      default: null, 
    },

    
    fileUrl: {
      type: String,
      required: true, 
    },

    fileType: {
      type: String,
      enum: ["pdf", "image"],
      required: true,
    },

    
    parameters: {
      type: [parameterSchema],
      default: [],
      
    },

    hasAbnormal: {
      type: Boolean,
      default: false, 
    },

    
    technicianNote: {
      type: String,
      default: null,
    },

    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "LabStaff",
      required: true,
    },

    uploadedAt: {
      type: Date,
      required: true,
      default: Date.now,
    },

    
    viewedByPatient: {
      type: Boolean,
      default: false,
    },

    viewedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

labReportSchema.index({ orderId: 1 }, { unique: true });
labReportSchema.index({ patientUHID: 1 });
labReportSchema.index({ labId: 1, uploadedAt: -1 });
labReportSchema.index({ testId: 1, patientUHID: 1 }); 
labReportSchema.index({ hasAbnormal: 1 });

const LabReport = mongoose.model("LabReport", labReportSchema);



module.exports = {
  Lab,
  LabStaff,
  LabTest,
  LabPricing,
  LabSlot,
  LabTestOrder,
  LabReport,
};
