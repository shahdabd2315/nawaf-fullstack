/**
 * Driver Controller
 * CRUD operations for delivery drivers.
 */

const Driver = require("../models/Driver");

const getAllDrivers = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const search = req.query.search || "";
    const status = req.query.status || "";

    const filter = {};
    if (search) {
      filter.$or = [
        { fullName: { $regex: search, $options: "i" } },
        { licenseNumber: { $regex: search, $options: "i" } },
        { phone: { $regex: search, $options: "i" } },
      ];
    }
    if (status) filter.status = status;

    const [drivers, totalCount] = await Promise.all([
      Driver.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Driver.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: drivers,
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

const getDriverById = async (req, res, next) => {
  try {
    const driver = await Driver.findById(req.params.id);
    if (!driver) { res.status(404); throw new Error("السائق غير موجود."); }
    res.json({ success: true, data: driver });
  } catch (error) { next(error); }
};

const createDriver = async (req, res, next) => {
  try {
    const driver = await Driver.create(req.body);
    res.status(201).json({ success: true, message: "تم إضافة السائق بنجاح", data: driver });
  } catch (error) { next(error); }
};

const updateDriver = async (req, res, next) => {
  try {
    const driver = await Driver.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!driver) { res.status(404); throw new Error("السائق غير موجود."); }
    res.json({ success: true, message: "تم تحديث بيانات السائق بنجاح", data: driver });
  } catch (error) { next(error); }
};

const deleteDriver = async (req, res, next) => {
  try {
    const driver = await Driver.findByIdAndDelete(req.params.id);
    if (!driver) { res.status(404); throw new Error("السائق غير موجود."); }
    res.json({ success: true, message: "تم حذف السائق بنجاح" });
  } catch (error) { next(error); }
};

module.exports = { getAllDrivers, getDriverById, createDriver, updateDriver, deleteDriver };
