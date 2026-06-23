import React, { useState, useEffect, useCallback } from "react";
import { AppLayout } from "../components/layout/AppLayout";
import { vehicleService } from "../services/entityServices";
import { VEHICLE_STATUS, VEHICLE_TYPE } from "../utils/helpers";
import { useDebounce, useToast } from "../hooks/useData";
import { Badge, Button, Modal, ConfirmDialog, FormField, inputStyle, SearchBar, SectionCard, DataTable, Pagination, Toast } from "../components/ui";

const EMPTY_FORM = { plateNumber: "", type: "medium_truck", capacity: "", status: "available", year: new Date().getFullYear() };

const VehiclesPage = () => {
  const [vehicles, setVehicles] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [isSaving, setIsSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const { toast, showToast } = useToast();
  const debouncedSearch = useDebounce(search, 400);

  const loadVehicles = useCallback(async () => {
    setIsLoading(true);
    try {
      const { data } = await vehicleService.getAll({ page, limit: 10, search: debouncedSearch, status: statusFilter });
      setVehicles(data.data || []); setPagination(data.pagination);
    } catch { showToast("خطأ في التحميل", "error"); }
    finally { setIsLoading(false); }
  }, [page, debouncedSearch, statusFilter]); // eslint-disable-line

  useEffect(() => { loadVehicles(); }, [loadVehicles]);
  useEffect(() => { setPage(1); }, [debouncedSearch, statusFilter]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const openAdd = () => { setEditTarget(null); setForm(EMPTY_FORM); setModalOpen(true); };
  const openEdit = (v) => { setEditTarget(v); setForm({ plateNumber: v.plateNumber, type: v.type, capacity: v.capacity, status: v.status, year: v.year }); setModalOpen(true); };

  const handleSave = async () => {
    if (!form.plateNumber || !form.capacity) { showToast("رقم اللوحة والحمولة مطلوبان", "error"); return; }
    setIsSaving(true);
    try {
      if (editTarget) { await vehicleService.update(editTarget._id, form); showToast("تم تحديث بيانات المركبة ✅"); }
      else { await vehicleService.create(form); showToast("تم إضافة المركبة بنجاح 🎉"); }
      setModalOpen(false); loadVehicles();
    } catch (err) { showToast(err.response?.data?.message || "حدث خطأ", "error"); }
    finally { setIsSaving(false); }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try { await vehicleService.remove(deleteTarget._id); showToast("تم حذف المركبة"); setDeleteTarget(null); loadVehicles(); }
    catch { showToast("فشل الحذف", "error"); }
    finally { setIsDeleting(false); }
  };

  const VEHICLE_ICONS = { large_truck: "🚛", medium_truck: "🚚", small_truck: "🚐", van: "🚌" };

  const columns = [
    { key: "plateNumber", label: "رقم اللوحة", render: (v, row) => (
      <div style={{ display:"flex",alignItems:"center",gap:"0.75rem" }}>
        <div style={{ width:40,height:40,background:"rgba(11,31,58,0.08)",borderRadius:"var(--radius-md)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.2rem" }}>{VEHICLE_ICONS[row.type]||"🚚"}</div>
        <span style={{ fontFamily:"var(--font-en)",fontWeight:700,color:"var(--navy)" }}>{v}</span>
      </div>
    )},
    { key: "type", label: "النوع", render: (v) => VEHICLE_TYPE[v] || v },
    { key: "capacity", label: "الحمولة (كغ)", render: (v) => <span style={{ fontFamily:"var(--font-en)",fontWeight:600 }}>{Number(v).toLocaleString()}</span> },
    { key: "year", label: "سنة الصنع", render: (v) => <span style={{ fontFamily:"var(--font-en)" }}>{v}</span> },
    { key: "assignedDriver", label: "السائق المكلّف", render: (v) => v?.fullName || <span style={{ color:"var(--gray-400)" }}>غير مكلّف</span> },
    { key: "status", label: "الحالة", render: (v) => { const s=VEHICLE_STATUS[v]||{label:v,badge:"gray"}; return <Badge type={s.badge}>{s.label}</Badge>; } },
    { key: "_id", label: "الإجراءات", render: (_, row) => (
      <div style={{ display:"flex",gap:"0.4rem" }}>
        <button onClick={() => openEdit(row)} style={{ width:30,height:30,borderRadius:"var(--radius-sm)",border:"1.5px solid var(--border)",background:"var(--surface)",cursor:"pointer",fontSize:"0.85rem",display:"flex",alignItems:"center",justifyContent:"center" }}>✏️</button>
        <button onClick={() => setDeleteTarget(row)} style={{ width:30,height:30,borderRadius:"var(--radius-sm)",border:"1.5px solid var(--border)",background:"var(--surface)",cursor:"pointer",fontSize:"0.85rem",display:"flex",alignItems:"center",justifyContent:"center" }}>🗑️</button>
      </div>
    )},
  ];

  return (
    <AppLayout pageTitle="إدارة المركبات" breadcrumb="المركبات">
      <Toast toast={toast} />
      <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"1.5rem" }}>
        <div><h2 style={{ fontSize:"1.35rem",fontWeight:800,color:"var(--navy)" }}>إدارة المركبات</h2><p style={{ fontSize:"0.88rem",color:"var(--gray-500)",marginTop:"0.2rem" }}>أسطول مركبات شركة النواف</p></div>
        <Button onClick={openAdd}>+ إضافة مركبة</Button>
      </div>
      <div style={{ background:"var(--surface)",border:"1px solid var(--border)",borderRadius:"var(--radius-lg)",padding:"1rem 1.25rem",display:"flex",gap:"0.75rem",flexWrap:"wrap",marginBottom:"1.25rem",alignItems:"center" }}>
        <SearchBar value={search} onChange={setSearch} placeholder="رقم اللوحة، النوع..." />
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={{ ...inputStyle,width:"auto",padding:"0.65rem 0.9rem" }}>
          <option value="">جميع الحالات</option>
          {Object.entries(VEHICLE_STATUS).map(([k,v]) => <option key={k} value={k}>{v.label}</option>)}
        </select>
      </div>
      <SectionCard>
        <DataTable columns={columns} data={vehicles} isLoading={isLoading} emptyIcon="🚚" emptyTitle="لا توجد مركبات" emptySubtitle="أضف أول مركبة بالضغط على الزر أعلاه" />
        <Pagination pagination={pagination} onPageChange={setPage} />
      </SectionCard>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editTarget ? "تعديل بيانات المركبة" : "إضافة مركبة جديدة"} footer={<><Button onClick={handleSave} isLoading={isSaving}>💾 حفظ</Button><Button variant="outline" onClick={() => setModalOpen(false)}>إلغاء</Button></>}>
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 1rem" }}>
          <FormField label="رقم اللوحة" required><input name="plateNumber" value={form.plateNumber} onChange={handleChange} placeholder="ABC-1234" dir="ltr" style={inputStyle} /></FormField>
          <FormField label="نوع المركبة">
            <select name="type" value={form.type} onChange={handleChange} style={inputStyle}>
              {Object.entries(VEHICLE_TYPE).map(([k,v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </FormField>
          <FormField label="الحمولة القصوى (كغ)" required><input name="capacity" type="number" value={form.capacity} onChange={handleChange} placeholder="10000" style={inputStyle} /></FormField>
          <FormField label="سنة الصنع"><input name="year" type="number" value={form.year} onChange={handleChange} placeholder="2024" style={inputStyle} /></FormField>
          <FormField label="الحالة">
            <select name="status" value={form.status} onChange={handleChange} style={inputStyle}>
              {Object.entries(VEHICLE_STATUS).map(([k,v]) => <option key={k} value={k}>{v.label}</option>)}
            </select>
          </FormField>
        </div>
      </Modal>

      <ConfirmDialog isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={handleDelete} isLoading={isDeleting} message={<>هل تريد حذف المركبة <strong>{deleteTarget?.plateNumber}</strong>؟</>} />
    </AppLayout>
  );
};

export default VehiclesPage;
