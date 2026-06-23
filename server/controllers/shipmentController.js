/**
 * Shipment Controller
 * Core business logic for managing shipments.
 * Includes full CRUD, tracking by number, and dashboard statistics.
 */

const Shipment = require("../models/Shipment");

/**
 * getAllShipments
 * GET /api/shipments
 * Supports pagination, search by tracking number/customer, and status filtering.
 * Populates related documents (customer name, driver name, vehicle plate).
 */
const getAllShipments = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const search = req.query.search || "";
    const status = req.query.status || "";

    const filter = {};
    if (search) {
      filter.$or = [
        { trackingNumber: { $regex: search, $options: "i" } },
        { origin: { $regex: search, $options: "i" } },
        { destination: { $regex: search, $options: "i" } },
      ];
    }
    if (status) filter.shipmentStatus = status;

    const [shipments, totalCount] = await Promise.all([
      Shipment.find(filter)
        .populate("customerId", "fullName phone")
        .populate("driverId", "fullName phone")
        .populate("vehicleId", "plateNumber type")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Shipment.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: shipments,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(totalCount / limit),
        totalCount,
        hasNextPage: page < Math.ceil(totalCount / limit),
        hasPrevPage: page > 1,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * getShipmentById
 * GET /api/shipments/:id
 */
const getShipmentById = async (req, res, next) => {
  try {
    const shipment = await Shipment.findById(req.params.id)
      .populate("customerId", "fullName phone email")
      .populate("driverId", "fullName phone licenseNumber")
      .populate("vehicleId", "plateNumber type capacity");

    if (!shipment) {
      res.status(404);
      throw new Error("الشحنة غير موجودة.");
    }
    res.json({ success: true, data: shipment });
  } catch (error) {
    next(error);
  }
};

/**
 * trackShipmentByNumber
 * GET /api/shipments/track/:trackingNumber
 * Public-facing endpoint for customers to check their shipment status.
 */
const trackShipmentByNumber = async (req, res, next) => {
  try {
    const shipment = await Shipment.findOne({
      trackingNumber: req.params.trackingNumber,
    })
      .populate("customerId", "fullName")
      .populate("driverId", "fullName phone")
      .populate("vehicleId", "plateNumber type");

    if (!shipment) {
      res.status(404);
      throw new Error("لم يتم العثور على شحنة بهذا الرقم. يرجى التحقق من رقم التتبع.");
    }

    res.json({ success: true, data: shipment });
  } catch (error) {
    next(error);
  }
};

/**
 * createShipment
 * POST /api/shipments
 */
const createShipment = async (req, res, next) => {
  try {
    const shipment = await Shipment.create(req.body);
    const populated = await shipment.populate([
      { path: "customerId", select: "fullName phone" },
      { path: "driverId", select: "fullName" },
      { path: "vehicleId", select: "plateNumber type" },
    ]);

    res.status(201).json({
      success: true,
      message: `تم إنشاء الشحنة بنجاح. رقم التتبع: ${populated.trackingNumber}`,
      data: populated,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * updateShipment
 * PUT /api/shipments/:id
 */
const updateShipment = async (req, res, next) => {
  try {
    const shipment = await Shipment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate("customerId", "fullName").populate("driverId", "fullName").populate("vehicleId", "plateNumber");

    if (!shipment) {
      res.status(404);
      throw new Error("الشحنة غير موجودة.");
    }

    res.json({
      success: true,
      message: "تم تحديث بيانات الشحنة بنجاح",
      data: shipment,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * deleteShipment
 * DELETE /api/shipments/:id
 */
const deleteShipment = async (req, res, next) => {
  try {
    const shipment = await Shipment.findByIdAndDelete(req.params.id);
    if (!shipment) {
      res.status(404);
      throw new Error("الشحنة غير موجودة.");
    }
    res.json({ success: true, message: "تم حذف الشحنة بنجاح" });
  } catch (error) {
    next(error);
  }
};

/**
 * getDashboardStats
 * GET /api/shipments/stats
 * Aggregates key metrics for the dashboard: totals, revenue, status breakdown.
 * Uses MongoDB aggregation pipeline for efficiency — avoids loading all documents.
 */
const getDashboardStats = async (req, res, next) => {
  try {
    const Customer = require("../models/Customer");
    const Driver = require("../models/Driver");
    const Vehicle = require("../models/Vehicle");

    // Run all count queries in parallel for speed
    const [
      totalShipments,
      statusBreakdown,
      totalCustomers,
      totalDrivers,
      totalVehicles,
      revenueResult,
    ] = await Promise.all([
      Shipment.countDocuments(),
      Shipment.aggregate([
        { $group: { _id: "$shipmentStatus", count: { $sum: 1 } } },
      ]),
      Customer.countDocuments(),
      Driver.countDocuments(),
      Vehicle.countDocuments(),
      Shipment.aggregate([
        { $group: { _id: null, total: { $sum: "$price" } } },
      ]),
    ]);

    // Convert the status array to a more convenient map
    const statusMap = {};
    statusBreakdown.forEach((item) => {
      statusMap[item._id] = item.count;
    });

    res.json({
      success: true,
      data: {
        totalShipments,
        pendingShipments: statusMap.pending || 0,
        inTransitShipments: statusMap.in_transit || 0,
        deliveredShipments: statusMap.delivered || 0,
        delayedShipments: statusMap.delayed || 0,
        totalCustomers,
        totalDrivers,
        totalVehicles,
        totalRevenue: revenueResult[0]?.total || 0,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllShipments,
  getShipmentById,
  trackShipmentByNumber,
  createShipment,
  updateShipment,
  deleteShipment,
  getDashboardStats,
};
