










const User            = require("./auth/User");
const OTP             = require("./auth/OTP");


const Patient         = require("./patient/Patient");
const Appointment     = require("./patient/Appointment");
const Prescription    = require("./patient/Prescription");


const Doctor          = require("./doctor/Doctor");


const Hospital        = require("./hospital/Hospital");
const HospitalStaff   = require("./hospital/HospitalStaff");
const {
  Bed,
  Bill,
  Notification,
  SuperAdmin,
  SupportTicket,
}                     = require("./hospital/Others");


const OPDQueue        = require("./queue/OPDQueue");


const {
  Lab,
  LabStaff,
  LabTest,
  LabPricing,
  LabSlot,
  LabTestOrder,
  LabReport,
}                     = require("./lab/Lab");


const {
  MedicalStore,
  MedicineInventory,
  MedicineSale,
}                     = require("./pharmacy/MedicalStore");















































module.exports = {
  
  User,
  OTP,

  
  Patient,
  Appointment,
  Prescription,

  
  Doctor,

  
  Hospital,
  HospitalStaff,
  Bed,
  Bill,
  Notification,
  SuperAdmin,
  SupportTicket,

  
  OPDQueue,

  
  Lab,
  LabStaff,
  LabTest,
  LabPricing,
  LabSlot,
  LabTestOrder,
  LabReport,

  
  MedicalStore,
  MedicineInventory,
  MedicineSale,
};
