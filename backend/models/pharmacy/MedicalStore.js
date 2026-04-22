const mongoose = require("mongoose");








const medicalStoreSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    storeName: {
      type: String,
      required: true,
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

    homeDelivery: {
      type: Boolean,
      default: false,
    },

    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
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

medicalStoreSchema.index({ phone: 1 }, { unique: true });
medicalStoreSchema.index({ license: 1 }, { unique: true });
medicalStoreSchema.index({ hospitalId: 1 });
medicalStoreSchema.index({ "address.city": 1 });
medicalStoreSchema.index({ status: 1 });

const MedicalStore = mongoose.model("MedicalStore", medicalStoreSchema);









const batchSchema = new mongoose.Schema(
  {
    batchNumber: { type: String, required: true },
    expiryDate: { type: Date, required: true },
    quantity: { type: Number, required: true, min: 0 },
    mrp: { type: Number, required: true },
    purchasePrice: { type: Number },
    addedAt: { type: Date, default: Date.now },
  },
  { _id: true }
);

const medicineInventorySchema = new mongoose.Schema(
  {
    storeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MedicalStore",
      required: true,
    },

    hospitalId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hospital",
      default: null, 
    },

    
    medicineName: {
      type: String,
      required: true,
      trim: true,
      
    },

    genericName: {
      type: String,
      trim: true,
      
    },

    manufacturer: {
      type: String,
      trim: true,
    },

    category: {
      type: String,
      enum: ["tablet", "capsule", "syrup", "injection", "drops", "cream", "inhaler", "other"],
      required: true,
    },

    requiresPrescription: {
      type: Boolean,
      default: false, 
    },

    
    batches: {
      type: [batchSchema],
      default: [],
    },

    
    totalQuantity: {
      type: Number,
      default: 0,
    },

    unit: {
      type: String,
      enum: ["strip", "bottle", "vial", "tube", "piece", "box"],
      default: "strip",
    },

    sellingPrice: {
      type: Number,
      required: true,
    },

    
    isAvailable: {
      type: Boolean,
      default: true, 
    },

    
    lowStockThreshold: {
      type: Number,
      default: 10, 
    },

    isLowStock: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

medicineInventorySchema.index({ storeId: 1 });
medicineInventorySchema.index({ storeId: 1, isAvailable: 1 });
medicineInventorySchema.index({ isLowStock: 1 });

medicineInventorySchema.index(
  { medicineName: "text", genericName: "text" },
  { name: "medicine_text_search" }
);

medicineInventorySchema.index({ "batches.expiryDate": 1 });

const MedicineInventory = mongoose.model("MedicineInventory", medicineInventorySchema);









const saleItemSchema = new mongoose.Schema(
  {
    medicineId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MedicineInventory",
      required: true,
    },

    medicineName: {
      type: String,
      required: true, 
    },

    quantity: {
      type: Number,
      required: true,
      min: 1,
    },

    unitPrice: {
      type: Number,
      required: true,
    },

    totalPrice: {
      type: Number,
      required: true,
    },

    batchNumber: {
      type: String,
    },
  },
  { _id: false }
);

const medicineSaleSchema = new mongoose.Schema(
  {
    saleId: {
      type: String,
      unique: true,
      
    },

    storeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MedicalStore",
      required: true,
    },

    hospitalId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hospital",
      default: null,
    },

    
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      default: null,
    },

    patientUHID: {
      type: String,
      default: null,
    },

    prescriptionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Prescription",
      default: null,
    },

    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
      default: null,
    },

    
    items: {
      type: [saleItemSchema],
      required: true,
    },

    
    subtotal: {
      type: Number,
      required: true,
    },

    discountAmount: {
      type: Number,
      default: 0,
    },

    gstAmount: {
      type: Number,
      default: 0,
    },

    totalAmount: {
      type: Number,
      required: true,
    },

    
    paymentMethod: {
      type: String,
      enum: ["cash", "upi", "card", "online"],
      required: true,
    },

    paymentStatus: {
      type: String,
      enum: ["paid", "pending", "refunded"],
      default: "paid",
    },

    soldBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "HospitalStaff", 
    },

    soldAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

medicineSaleSchema.index({ saleId: 1 }, { unique: true });
medicineSaleSchema.index({ storeId: 1 });
medicineSaleSchema.index({ patientUHID: 1 });
medicineSaleSchema.index({ prescriptionId: 1 });
medicineSaleSchema.index({ storeId: 1, soldAt: -1 });

const MedicineSale = mongoose.model("MedicineSale", medicineSaleSchema);


module.exports = {
  MedicalStore,
  MedicineInventory,
  MedicineSale,
};
