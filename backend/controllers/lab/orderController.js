const {
  LabTestOrder,
  LabTest,
  Lab,
} = require("../../models/lab/Lab");
const Patient = require("../../models/patient/Patient");














const getLabOrders = async (req, res) => {

  try {

    
    
    const lab = await Lab.findOne({ userId: req.user.id });

    if (!lab) {
      return res.status(404).json({
        success: false,
        message: "Lab profile not found",
      });
    }

    
    const filter = { labId: lab._id };

    
    
    if (req.query.status) {
      filter.status = req.query.status;
    }

    
    
    if (req.query.date) {
      filter.scheduledDate = req.query.date;
    }

    
    const orders = await LabTestOrder
      .find(filter)
      .populate("testId", "testName category sampleType")
      .sort({ createdAt: -1 }); 

    return res.status(200).json({
      success: true,
      count:   orders.length,
      orders,
    });

  } catch (error) {
    console.log("Get lab orders error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Something went wrong: " + error.message,
    });
  }

};



const getOrderById = async (req, res) => {

  try {

    const order = await LabTestOrder
      .findById(req.params.id)
      .populate("testId",    "testName category sampleType fastingRequired")
      .populate("labId",     "labName address phone")
      .populate("patientId", "name phone address");

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    
    const lab = await Lab.findOne({ userId: req.user.id });

    if (!lab || order.labId._id.toString() !== lab._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Access denied. This order does not belong to your lab.",
      });
    }

    return res.status(200).json({
      success: true,
      order,
    });

  } catch (error) {
    console.log("Get order by id error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Something went wrong: " + error.message,
    });
  }

};




const updateOrderStatus = async (req, res) => {

  try {

    const { status, note } = req.body;

    
    const allowedStatuses = [
      "sample_collected",
      "processing",
      "report_ready",
      "rejected",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status. Allowed: " + allowedStatuses.join(", "),
      });
    }

    
    const order = await LabTestOrder.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    
    const lab = await Lab.findOne({ userId: req.user.id });

    if (!lab || order.labId.toString() !== lab._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Access denied. This order does not belong to your lab.",
      });
    }

    
    if (["cancelled", "rejected"].includes(order.status)) {
      return res.status(400).json({
        success: false,
        message: "Cannot update a cancelled or rejected order.",
      });
    }

    
    order.status = status;

    
    order.statusHistory.push({
      status,
      changedAt: new Date(),
      changedBy: req.user.id,
      note:      note || "",
    });

    await order.save();

    return res.status(200).json({
      success: true,
      message: "Order status updated to " + status,
      order,
    });

  } catch (error) {
    console.log("Update order status error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Something went wrong: " + error.message,
    });
  }

};


// ── CANCEL ORDER ──────────────────────────────────────────────
// Lab can reject an order, patient can cancel their own order
const cancelOrder = async (req, res) => {

  try {

    const { reason } = req.body;

    const order = await LabTestOrder.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    
    if (["sample_collected", "processing", "report_ready"].includes(order.status)) {
      return res.status(400).json({
        success: false,
        message: "Cannot cancel order after sample has been collected.",
      });
    }

    order.status       = "cancelled";
    order.cancelReason = reason || "Cancelled by lab";
    order.cancelledBy  = "lab";

    order.statusHistory.push({
      status:    "cancelled",
      changedAt: new Date(),
      changedBy: req.user.id,
      note:      reason || "",
    });

    await order.save();

    return res.status(200).json({
      success: true,
      message: "Order cancelled successfully",
      order,
    });

  } catch (error) {
    console.log("Cancel order error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Something went wrong: " + error.message,
    });
  }

};




const getOrderStats = async (req, res) => {

  try {

    const lab = await Lab.findOne({ userId: req.user.id });

    if (!lab) {
      return res.status(404).json({
        success: false,
        message: "Lab profile not found",
      });
    }

    
    const today = new Date().toISOString().split("T")[0];

    
    const [
      totalToday,
      pending,
      processing,
      completed,
    ] = await Promise.all([
      LabTestOrder.countDocuments({ labId: lab._id, scheduledDate: today }),
      LabTestOrder.countDocuments({ labId: lab._id, status: "ordered" }),
      LabTestOrder.countDocuments({ labId: lab._id, status: "processing" }),
      LabTestOrder.countDocuments({ labId: lab._id, status: "report_ready" }),
    ]);

    return res.status(200).json({
      success: true,
      stats: {
        totalToday,
        pending,
        processing,
        completed,
      },
    });

  } catch (error) {
    console.log("Get stats error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Something went wrong: " + error.message,
    });
  }

};


module.exports = {
  getLabOrders,
  getOrderById,
  updateOrderStatus,
  cancelOrder,
  getOrderStats,
};