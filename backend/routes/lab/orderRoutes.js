const express = require("express");
const router  = express.Router();

const protect = require("../../middleware/auth");
const role    = require("../../middleware/role");

const {
  getLabOrders,
  getOrderById,
  updateOrderStatus,
  cancelOrder,
  getOrderStats,
} = require("../../controllers/lab/orderController");







router.get(
  "/",
  protect,
  role("lab_admin", "lab_technician"),
  getLabOrders
);



router.get(
  "/stats",
  protect,
  role("lab_admin", "lab_technician"),
  getOrderStats
);



router.get(
  "/:id",
  protect,
  role("lab_admin", "lab_technician"),
  getOrderById
);



router.put(
  "/:id/status",
  protect,
  role("lab_admin", "lab_technician"),
  updateOrderStatus
);



router.put(
  "/:id/cancel",
  protect,
  role("lab_admin", "lab_technician"),
  cancelOrder
);

module.exports = router;