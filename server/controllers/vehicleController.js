/**
 * Vehicle Controller
 * CRUD operations for fleet vehicles.
 */

const Vehicle = require("../models/Vehicle");

const getAllVehicles = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const search = req.query.search || "";
    const status = req.query.status || "";

    const filter = {};
    if (search) {
      filter.$or = [
        { plateNumber: { $regex: search, $options: "i" } },
        { type: { $regex: search, $options: "i" } },
      ];
    }
    if (status) filter.status = status;

    const [vehicles, totalCount] = await Promise.all([
      Vehicle.find(filter)
        .populate("assignedDriver", "fullName phone")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Vehicle.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: vehicles,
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

const getVehicleById = async (req, res, next) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id).populate("assignedDriver", "fullName phone");
    if (!vehicle) { res.status(404); throw new Error("المركبة غير موجودة."); }
    res.json({ success: true, data: vehicle });
  } catch (error) { next(error); }
};

const createVehicle = async (req, res, next) => {
  try {
    const vehicle = await Vehicle.create(req.body);
    res.status(201).json({ success: true, message: "تم إضافة المركبة بنجاح", data: vehicle });
  } catch (error) { next(error); }
};

const updateVehicle = async (req, res, next) => {
  try {
    const vehicle = await Vehicle.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!vehicle) { res.status(404); throw new Error("المركبة غير موجودة."); }
    res.json({ success: true, message: "تم تحديث بيانات المركبة بنجاح", data: vehicle });
  } catch (error) { next(error); }
};

const deleteVehicle = async (req, res, next) => {
  try {
    const vehicle = await Vehicle.findByIdAndDelete(req.params.id);
    if (!vehicle) { res.status(404); throw new Error("المركبة غير موجودة."); }
    res.json({ success: true, message: "تم حذف المركبة بنجاح" });
  } catch (error) { next(error); }
};

module.exports = { getAllVehicles, getVehicleById, createVehicle, updateVehicle, deleteVehicle };
