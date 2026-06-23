/**
 * ShipmentsPage
 * Full CRUD interface for managing shipments.
 * Includes search, status filter, pagination, and add/edit/delete modals.
 */

import React, { useState, useEffect, useCallback } from "react";
import { AppLayout } from "../components/layout/AppLayout";
import { shipmentService, customerService, driverService, vehicleService } from "../services/entityServices";
import { SHIPMENT_STATUS, formatCurrency, formatDate } from "../utils/helpers";
import { useDebounce, useToast } from "../hooks/useData";
import {
  Badge, Button, Modal, ConfirmDialog, FormField, inputStyle,
  SearchBar, SectionCard, DataTable, Pagination, Toast, PageLoader, EmptyState,
} from "../components/ui";

/* ── STATUS BADGE helper ─────────────────────────────────────────────────── */
const ShipmentBadge = ({ status }) => {
  const s = SHIPMENT_STATUS[status] || { label: status, badge: "gray" };
  return <Badge type={s.badge}>{s.label}</Badge>;
};

/* ── SHIPMENT FORM ─────────────────────────────────────────────────────────── */
const EMPTY_FORM = { customerId: "", driverId: "", vehicleId: "", origin: "", destination: "", cargoType: "بضائع عامة", weight: "", price: "", shipmentStatus: "pending", deliveryDate: "", notes: "" };

const ShipmentForm = ({ form, onChange, customers, drivers, vehicles }) => {
  const inp = (name, type = "text", placeholder = "") => (
    <input
      type={type}
      name={name}
      value={form[name]}
      onChange={onChange}
      placeholder={placeholder}
      style={inputStyle}
    />
  );

  const sel = (name, options) => (
    <select name={name} value={form[name]} onChange={onChange} style={inputStyle}>
      {options}
    </select>
  );

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 1rem" }}>
      <FormField label="العميل" required>
        {sel("customerId", [
          <option value="" key="">— اختر عميلاً —</option>,
          ...customers.map((c) => <option key={c._id} value={c._id}>{c.fullName}</option>),
        ])}
      </FormField>
      <FormField label="نوع البضاعة">
        {sel("cargoType", ["بضائع عامة","مواد غذائية","أجهزة إلكترونية","مواد بناء","ملابس","مواد طبية","أخرى"].map((t) => <option key={t}>{t}</option>))}
      </FormField>
      <FormField label="مدينة الإرسال" required>{inp("origin", "text", "مثال: الرياض")}</FormField>
      <FormField label="مدينة الوجهة" required>{inp("destination", "text", "مثال: جدة")}</FormField>
      <FormField label="الوزن (كغ)" required>{inp("weight", "number", "0")}</FormField>
      <FormField label="السعر (ر.س)">{inp("price", "number", "0")}</FormField>
      <FormField label="السائق">
        {sel("driverId", [
          <option value="" key="">— اختياري —</option>,
          ...drivers.map((d) => <option key={d._id} value={d._id}>{d.fullName}</option>),
        ])}
      </FormField>
      <FormField label="المركبة">
        {sel("vehicleId", [
          <option value="" key="">— اختياري —</option>,
          ...vehicles.map((v) => <option key={v._id} value={v._id}>{v.plateNumber}</option>),
        ])}
      </FormField>
      <FormField label="الحالة">
        {sel("shipmentStatus", Object.entries(SHIPMENT_STATUS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>))}
      </FormField>
      <FormField label="تاريخ التسليم">{inp("deliveryDate", "date")}</FormField>
      <div style={{ gridColumn: "1 / -1" }}>
        <FormField label="ملاحظات">
          <textarea name="notes" value={form.notes} onChange={onChange} placeholder="ملاحظات إضافية..." rows={2} style={{ ...inputStyle, resize: "vertical" }} />
        </FormField>
      </div>
    </div>
  );
};

/* ── MAIN PAGE ────────────────────────────────────────────────────────────── */
const ShipmentsPage = () => {
  const [shipments, setShipments] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const [customers, setCustomers] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [vehicles, setVehicles] = useState([]);

  const [modalOpen, setModalOpen] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [isSaving, setIsSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const { toast, showToast } = useToast();
  const debouncedSearch = useDebounce(search, 400);

  /* Load dropdown data once */
  useEffect(() => {
    Promise.all([
      customerService.getAll({ limit: 100 }),
      driverService.getAll({ limit: 100 }),
      vehicleService.getAll({ limit: 100 }),
    ]).then(([c, d, v]) => {
      setCustomers(c.data.data || []);
      setDrivers(d.data.data || []);
      setVehicles(v.data.data || []);
    });
  }, []);

  const loadShipments = useCallback(async () => {
    setIsLoading(true);
    try {
      const { data } = await shipmentService.getAll({ page, limit: 10, search: debouncedSearch, status: statusFilter });
      setShipments(data.data || []);
      setPagination(data.pagination);
    } catch {
      showToast("خطأ في تحميل الشحنات", "error");
    } finally {
      setIsLoading(false);
    }
  }, [page, debouncedSearch, statusFilter]); // eslint-disable-line

  useEffect(() => { loadShipments(); }, [loadShipments]);
  useEffect(() => { setPage(1); }, [debouncedSearch, statusFilter]);

  const handleFormChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const openAdd = () => { setEditTarget(null); setForm(EMPTY_FORM); setModalOpen(true); };
  const openEdit = (s) => {
    setEditTarget(s);
    setForm({
      customerId: s.customerId?._id || s.customerId || "",
      driverId: s.driverId?._id || s.driverId || "",
      vehicleId: s.vehicleId?._id || s.vehicleId || "",
      origin: s.origin || "", destination: s.destination || "",
      cargoType: s.cargoType || "بضائع عامة",
      weight: s.weight || "", price: s.price || "",
      shipmentStatus: s.shipmentStatus || "pending",
      deliveryDate: s.deliveryDate ? s.deliveryDate.slice(0, 10) : "",
      notes: s.notes || "",
    });
    setModalOpen(true);
  };

  const handleSave = async () => {
    if (!form.customerId || !form.origin || !form.destination || !form.weight) {
      showToast("يرجى ملء الحقول الإلزامية", "error"); return;
    }
    setIsSaving(true);
    try {
      if (editTarget) {
        await shipmentService.update(editTarget._id, form);
        showToast("تم تحديث الشحنة بنجاح ✅");
      } else {
        const { data } = await shipmentService.create(form);
        showToast(data.message || "تم إنشاء الشحنة بنجاح 🎉");
      }
      setModalOpen(false);
      loadShipments();
    } catch (err) {
      showToast(err.response?.data?.message || "حدث خطأ", "error");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      await shipmentService.remove(deleteTarget._id);
      showToast("تم حذف الشحنة");
      setDeleteTarget(null);
      loadShipments();
    } catch {
      showToast("فشل الحذف", "error");
    } finally {
      setIsDeleting(false);
    }
  };

  const columns = [
    { key: "trackingNumber", label: "رقم التتبع", render: (v) => <span style={{ fontFamily: "var(--font-en)", fontWeight: 700, color: "var(--navy)", fontSize: "0.82rem" }}>{v}</span> },
    { key: "customerId", label: "العميل", render: (v) => v?.fullName || "—" },
    { key: "origin", label: "من" },
    { key: "destination", label: "إلى" },
    { key: "weight", label: "الوزن (كغ)", render: (v) => <span style={{ fontFamily: "var(--font-en)" }}>{Number(v).toLocaleString()}</span> },
    { key: "price", label: "السعر", render: (v) => <span style={{ color: "var(--amber-dark)", fontWeight: 700 }}>{formatCurrency(v)}</span> },
    { key: "shipmentStatus", label: "الحالة", render: (v) => <ShipmentBadge status={v} /> },
    { key: "createdAt", label: "التاريخ", render: (v) => <span style={{ fontSize: "0.8rem", color: "var(--gray-400)" }}>{formatDate(v)}</span> },
    {
      key: "_id", label: "الإجراءات",
      render: (_, row) => (
        <div style={{ display: "flex", gap: "0.4rem" }}>
          <button onClick={() => openEdit(row)} title="تعديل" style={{ width: 30, height: 30, borderRadius: "var(--radius-sm)", border: "1.5px solid var(--border)", background: "var(--surface)", cursor: "pointer", fontSize: "0.85rem", display: "flex", alignItems: "center", justifyContent: "center", transition: "all var(--transition)" }}>✏️</button>
          <button onClick={() => setDeleteTarget(row)} title="حذف" style={{ width: 30, height: 30, borderRadius: "var(--radius-sm)", border: "1.5px solid var(--border)", background: "var(--surface)", cursor: "pointer", fontSize: "0.85rem", display: "flex", alignItems: "center", justifyContent: "center", transition: "all var(--transition)" }}>🗑️</button>
        </div>
      ),
    },
  ];

  return (
    <AppLayout pageTitle="إدارة الشحنات" breadcrumb="الشحنات">
      <Toast toast={toast} />

      {/* Page header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
        <div>
          <h2 style={{ fontSize: "1.35rem", fontWeight: 800, color: "var(--navy)" }}>إدارة الشحنات</h2>
          <p style={{ fontSize: "0.88rem", color: "var(--gray-500)", marginTop: "0.2rem" }}>إنشاء وتعديل وحذف ومتابعة الشحنات</p>
        </div>
        <Button onClick={openAdd}>+ إنشاء شحنة جديدة</Button>
      </div>

      {/* Filter bar */}
      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: "1rem 1.25rem", display: "flex", gap: "0.75rem", flexWrap: "wrap", marginBottom: "1.25rem", alignItems: "center" }}>
        <SearchBar value={search} onChange={setSearch} placeholder="رقم التتبع، العميل، المدينة..." />
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={{ ...inputStyle, width: "auto", padding: "0.65rem 0.9rem" }}>
          <option value="">جميع الحالات</option>
          {Object.entries(SHIPMENT_STATUS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
        </select>
      </div>

      {/* Table */}
      <SectionCard>
        <DataTable columns={columns} data={shipments} isLoading={isLoading} emptyIcon="📦" emptyTitle="لا توجد شحنات" emptySubtitle="أضف أول شحنة بالضغط على الزر أعلاه" />
        <Pagination pagination={pagination} onPageChange={setPage} />
      </SectionCard>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editTarget ? "تعديل الشحنة" : "إنشاء شحنة جديدة"}
        maxWidth={620}
        footer={<><Button onClick={handleSave} isLoading={isSaving}>💾 حفظ</Button><Button variant="outline" onClick={() => setModalOpen(false)}>إلغاء</Button></>}
      >
        <ShipmentForm form={form} onChange={handleFormChange} customers={customers} drivers={drivers} vehicles={vehicles} />
      </Modal>

      {/* Delete confirm */}
      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        isLoading={isDeleting}
        message={<>هل أنت متأكد من حذف الشحنة <strong>{deleteTarget?.trackingNumber}</strong>؟ لا يمكن التراجع عن هذا الإجراء.</>}
      />
    </AppLayout>
  );
};

export default ShipmentsPage;
