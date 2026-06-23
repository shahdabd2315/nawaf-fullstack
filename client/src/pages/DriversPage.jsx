import React, { useState, useEffect, useCallback } from "react";
import { AppLayout } from "../components/layout/AppLayout";
import { driverService } from "../services/entityServices";
import { DRIVER_STATUS, getInitials } from "../utils/helpers";
import { useDebounce, useToast } from "../hooks/useData";
import { Badge, Button, Modal, ConfirmDialog, FormField, inputStyle, SearchBar, SectionCard, DataTable, Pagination, Toast } from "../components/ui";

const EMPTY_FORM = { fullName: "", phone: "", licenseNumber: "", status: "available" };

const DriversPage = () => {
  const [drivers, setDrivers] = useState([]);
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

  const loadDrivers = useCallback(async () => {
    setIsLoading(true);
    try {
      const { data } = await driverService.getAll({ page, limit: 10, search: debouncedSearch, status: statusFilter });
      setDrivers(data.data || []); setPagination(data.pagination);
    } catch { showToast("خطأ في التحميل", "error"); }
    finally { setIsLoading(false); }
  }, [page, debouncedSearch, statusFilter]); // eslint-disable-line

  useEffect(() => { loadDrivers(); }, [loadDrivers]);
  useEffect(() => { setPage(1); }, [debouncedSearch, statusFilter]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const openAdd = () => { setEditTarget(null); setForm(EMPTY_FORM); setModalOpen(true); };
  const openEdit = (d) => { setEditTarget(d); setForm({ fullName: d.fullName, phone: d.phone, licenseNumber: d.licenseNumber, status: d.status }); setModalOpen(true); };

  const handleSave = async () => {
    if (!form.fullName || !form.phone || !form.licenseNumber) { showToast("جميع الحقول مطلوبة", "error"); return; }
    setIsSaving(true);
    try {
      if (editTarget) { await driverService.update(editTarget._id, form); showToast("تم تحديث بيانات السائق ✅"); }
      else { await driverService.create(form); showToast("تم إضافة السائق بنجاح 🎉"); }
      setModalOpen(false); loadDrivers();
    } catch (err) { showToast(err.response?.data?.message || "حدث خطأ", "error"); }
    finally { setIsSaving(false); }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try { await driverService.remove(deleteTarget._id); showToast("تم حذف السائق"); setDeleteTarget(null); loadDrivers(); }
    catch { showToast("فشل الحذف", "error"); }
    finally { setIsDeleting(false); }
  };

  const columns = [
    { key: "fullName", label: "السائق", render: (v, row) => (
      <div style={{ display:"flex",alignItems:"center",gap:"0.75rem" }}>
        <div style={{ width:40,height:40,background:"linear-gradient(135deg,var(--amber),var(--amber-dark))",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",color:"var(--navy)",fontWeight:800,fontSize:"1rem",flexShrink:0,boxShadow:"0 4px 10px rgba(245,158,11,0.25)" }}>{getInitials(v)}</div>
        <div><div style={{ fontWeight:700,color:"var(--navy)",fontSize:"0.9rem" }}>{v}</div><div style={{ fontSize:"0.75rem",color:"var(--gray-400)" }}>{row._id?.slice(-6)}</div></div>
      </div>
    )},
    { key: "phone", label: "الهاتف", render: (v) => <span dir="ltr" style={{ fontFamily:"var(--font-en)" }}>{v}</span> },
    { key: "licenseNumber", label: "رقم الرخصة", render: (v) => <span dir="ltr" style={{ fontFamily:"var(--font-en)",fontWeight:600 }}>{v}</span> },
    { key: "totalTrips", label: "الرحلات", render: (v) => <span style={{ fontFamily:"var(--font-en)",fontWeight:700 }}>{v || 0}</span> },
    { key: "rating", label: "التقييم", render: (v) => <span style={{ color:"var(--amber)",fontWeight:700 }}>{"★".repeat(Math.round(v||0))} {v}</span> },
    { key: "status", label: "الحالة", render: (v) => { const s=DRIVER_STATUS[v]||{label:v,badge:"gray"}; return <Badge type={s.badge}>{s.label}</Badge>; } },
    { key: "_id", label: "الإجراءات", render: (_, row) => (
      <div style={{ display:"flex",gap:"0.4rem" }}>
        <button onClick={() => openEdit(row)} style={{ width:30,height:30,borderRadius:"var(--radius-sm)",border:"1.5px solid var(--border)",background:"var(--surface)",cursor:"pointer",fontSize:"0.85rem",display:"flex",alignItems:"center",justifyContent:"center" }}>✏️</button>
        <button onClick={() => setDeleteTarget(row)} style={{ width:30,height:30,borderRadius:"var(--radius-sm)",border:"1.5px solid var(--border)",background:"var(--surface)",cursor:"pointer",fontSize:"0.85rem",display:"flex",alignItems:"center",justifyContent:"center" }}>🗑️</button>
      </div>
    )},
  ];

  return (
    <AppLayout pageTitle="إدارة السائقين" breadcrumb="السائقون">
      <Toast toast={toast} />
      <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"1.5rem" }}>
        <div><h2 style={{ fontSize:"1.35rem",fontWeight:800,color:"var(--navy)" }}>إدارة السائقين</h2><p style={{ fontSize:"0.88rem",color:"var(--gray-500)",marginTop:"0.2rem" }}>قائمة السائقين المسجلين في النظام</p></div>
        <Button onClick={openAdd}>+ إضافة سائق</Button>
      </div>
      <div style={{ background:"var(--surface)",border:"1px solid var(--border)",borderRadius:"var(--radius-lg)",padding:"1rem 1.25rem",display:"flex",gap:"0.75rem",flexWrap:"wrap",marginBottom:"1.25rem",alignItems:"center" }}>
        <SearchBar value={search} onChange={setSearch} placeholder="الاسم، رقم الرخصة..." />
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={{ ...inputStyle,width:"auto",padding:"0.65rem 0.9rem" }}>
          <option value="">جميع الحالات</option>
          {Object.entries(DRIVER_STATUS).map(([k,v]) => <option key={k} value={k}>{v.label}</option>)}
        </select>
      </div>
      <SectionCard>
        <DataTable columns={columns} data={drivers} isLoading={isLoading} emptyIcon="🧑‍✈️" emptyTitle="لا يوجد سائقون" emptySubtitle="أضف أول سائق بالضغط على الزر أعلاه" />
        <Pagination pagination={pagination} onPageChange={setPage} />
      </SectionCard>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editTarget ? "تعديل بيانات السائق" : "إضافة سائق جديد"} footer={<><Button onClick={handleSave} isLoading={isSaving}>💾 حفظ</Button><Button variant="outline" onClick={() => setModalOpen(false)}>إلغاء</Button></>}>
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 1rem" }}>
          <FormField label="الاسم الكامل" required><input name="fullName" value={form.fullName} onChange={handleChange} placeholder="الاسم الكامل" style={inputStyle} /></FormField>
          <FormField label="رقم الهاتف" required><input name="phone" value={form.phone} onChange={handleChange} placeholder="05xxxxxxxx" dir="ltr" style={inputStyle} /></FormField>
          <FormField label="رقم رخصة القيادة" required><input name="licenseNumber" value={form.licenseNumber} onChange={handleChange} placeholder="L-xxxxxxxx" dir="ltr" style={inputStyle} /></FormField>
          <FormField label="الحالة">
            <select name="status" value={form.status} onChange={handleChange} style={inputStyle}>
              {Object.entries(DRIVER_STATUS).map(([k,v]) => <option key={k} value={k}>{v.label}</option>)}
            </select>
          </FormField>
        </div>
      </Modal>

      <ConfirmDialog isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={handleDelete} isLoading={isDeleting} message={<>هل تريد حذف السائق <strong>{deleteTarget?.fullName}</strong>؟</>} />
    </AppLayout>
  );
};

export default DriversPage;
