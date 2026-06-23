/**
 * Customer Controller
 * Handles all CRUD operations for customers.
 * Supports search filtering and pagination for the management table.
 */

const Customer = require("../models/Customer");

/**
 * getAllCustomers
 * GET /api/customers
 * Returns a paginated list of customers with optional name/phone search.
 */
const getAllCustomers = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const search = req.query.search || "";
    const status = req.query.status || "";

    // Build a dynamic filter object based on query params
    const filter = {};
    if (search) {
      filter.$or = [
        { fullName: { $regex: search, $options: "i" } },
        { phone: { $regex: search, $options: "i" } },
        { city: { $regex: search, $options: "i" } },
      ];
    }
    if (status) {
      filter.status = status;
    }

    const [customers, totalCount] = await Promise.all([
      Customer.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Customer.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: customers,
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
 * getCustomerById
 * GET /api/customers/:id
 */
const getCustomerById = async (req, res, next) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) {
      res.status(404);
      throw new Error("العميل غير موجود.");
    }
    res.json({ success: true, data: customer });
  } catch (error) {
    next(error);
  }
};

/**
 * createCustomer
 * POST /api/customers
 */
const createCustomer = async (req, res, next) => {
  try {
    const customer = await Customer.create(req.body);
    res.status(201).json({
      success: true,
      message: "تم إضافة العميل بنجاح",
      data: customer,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * updateCustomer
 * PUT /api/customers/:id
 */
const updateCustomer = async (req, res, next) => {
  try {
    const customer = await Customer.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!customer) {
      res.status(404);
      throw new Error("العميل غير موجود.");
    }
    res.json({
      success: true,
      message: "تم تحديث بيانات العميل بنجاح",
      data: customer,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * deleteCustomer
 * DELETE /api/customers/:id
 */
const deleteCustomer = async (req, res, next) => {
  try {
    const customer = await Customer.findByIdAndDelete(req.params.id);
    if (!customer) {
      res.status(404);
      throw new Error("العميل غير موجود.");
    }
    res.json({ success: true, message: "تم حذف العميل بنجاح" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllCustomers,
  getCustomerById,
  createCustomer,
  updateCustomer,
  deleteCustomer,
};
