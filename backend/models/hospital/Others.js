const mongoose = require("mongoose");






const bedSchema = new mongoose.Schema(
  {
    hospitalId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hospital",
      required: true,
    },

    bedNumber: {
      type: String,
      required: true,
      trim: true,
      
    },

    ward: {
      type: String,
      required: true,
      trim: true,
      
    },

    type: {
      type: String,
      required: true,
      enum: ["general", "semi_private", "private", "icu", "nicu", "emergency"],
    },

    pricePerDay: {
      type: Number,
      default: 0,
    },

    status: {
      type: String,
      enum: ["available", "occupied", "under_cleaning", "reserved", "maintenance"],
      default: "available",
    },

    
    currentPatientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      default: null,
    },

    currentPatientUHID: {
      type: String,
      default: null,
    },

    admittedAt: {
      type: Date,
      default: null,
    },

    expectedDischargeDate: {
      type: Date,
      default: null,
    },

    
    lastUpdatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "HospitalStaff",
    },

    lastUpdatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

bedSchema.index({ hospitalId: 1 });
bedSchema.index({ hospitalId: 1, status: 1 });
bedSchema.index({ hospitalId: 1, type: 1, status: 1 });
bedSchema.index({ currentPatientUHID: 1 });

const Bed = mongoose.model("Bed", bedSchema);








const billItemSchema = new mongoose.Schema(
  {
    description: { type: String, required: true },
    
    category: {
      type: String,
      enum: ["consultation", "lab", "pharmacy", "room", "procedure", "other"],
    },
    quantity: { type: Number, default: 1 },
    unitPrice: { type: Number, required: true },
    totalPrice: { type: Number, required: true },
  },
  { _id: false }
);

const billSchema = new mongoose.Schema(
  {
    billId: {
      type: String,
      unique: true,
      
    },

    hospitalId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hospital",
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

    appointmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Appointment",
      default: null,
    },

    items: {
      type: [billItemSchema],
      required: true,
    },

    subtotal: { type: Number, required: true },
    discountAmount: { type: Number, default: 0 },
    discountReason: { type: String, default: null },
    gstPercent: { type: Number, default: 18 },
    gstAmount: { type: Number, default: 0 },
    totalAmount: { type: Number, required: true },

    paymentStatus: {
      type: String,
      enum: ["pending", "partial", "paid", "refunded"],
      default: "pending",
    },

    paymentMethod: {
      type: String,
      enum: ["cash", "upi", "card", "net_banking", "insurance", "mixed"],
      default: null,
    },

    paymentId: {
      type: String,
      default: null,
    },

    paidAt: {
      type: Date,
      default: null,
    },

    generatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "HospitalStaff",
    },

    notes: {
      type: String,
      default: null,
    },
  },
  { timestamps: true }
);

billSchema.index({ billId: 1 }, { unique: true });
billSchema.index({ hospitalId: 1 });
billSchema.index({ patientUHID: 1 });
billSchema.index({ appointmentId: 1 });
billSchema.index({ hospitalId: 1, paymentStatus: 1 });

const Bill = mongoose.model("Bill", billSchema);








const notificationSchema = new mongoose.Schema(
  {
    recipientId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      
    },

    recipientRole: {
      type: String,
      required: true,
    },

    type: {
      type: String,
      required: true,
      enum: [
        "appointment_confirmed",
        "appointment_reminder",
        "appointment_cancelled",
        "queue_update",
        "queue_your_turn",
        "report_ready",
        "prescription_uploaded",
        "order_placed",
        "sample_collected",
        "lab_verification",
        "hospital_verification",
        "doctor_verification",
        "payment_confirmed",
        "general",
      ],
    },

    channel: {
      type: String,
      required: true,
      enum: ["sms", "whatsapp", "push", "email", "in_app"],
    },

    title: {
      type: String,
      trim: true,
    },

    message: {
      type: String,
      required: true,
    },

    
    referenceId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null,
    },

    referenceModel: {
      type: String,
      default: null,
    },

    status: {
      type: String,
      enum: ["sent", "delivered", "failed", "read"],
      default: "sent",
    },

    isRead: {
      type: Boolean,
      default: false,
    },

    readAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

notificationSchema.index({ recipientId: 1, isRead: 1 });
notificationSchema.index({ recipientId: 1, createdAt: -1 });

notificationSchema.index(
  { createdAt: 1 },
  { expireAfterSeconds: 60 * 60 * 24 * 90 }
);

const Notification = mongoose.model("Notification", notificationSchema);







const superAdminSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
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

    
    level: {
      type: String,
      enum: ["owner", "platform_admin", "support_admin"],
      default: "platform_admin",
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

superAdminSchema.index({ phone: 1 }, { unique: true });

const SuperAdmin = mongoose.model("SuperAdmin", superAdminSchema);






const supportTicketSchema = new mongoose.Schema(
  {
    ticketId: {
      type: String,
      unique: true,
      
    },

    raisedBy: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },

    raisedByRole: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      enum: ["payment", "account", "data", "technical", "general"],
      required: true,
    },

    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "medium",
    },

    subject: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["open", "in_progress", "resolved", "closed"],
      default: "open",
    },

    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SuperAdmin",
      default: null,
    },

    replies: [
      {
        message: { type: String, required: true },
        sentBy: { type: mongoose.Schema.Types.ObjectId },
        sentByRole: { type: String },
        sentAt: { type: Date, default: Date.now },
      },
    ],

    closedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

supportTicketSchema.index({ ticketId: 1 }, { unique: true });
supportTicketSchema.index({ status: 1, priority: 1 });
supportTicketSchema.index({ raisedBy: 1 });
supportTicketSchema.index({ assignedTo: 1 });

const SupportTicket = mongoose.model("SupportTicket", supportTicketSchema);


module.exports = {
  Bed,
  Bill,
  Notification,
  SuperAdmin,
  SupportTicket,
};
