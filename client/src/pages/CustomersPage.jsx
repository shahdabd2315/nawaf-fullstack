import React, { useState, useEffect, useCallback } from "react";
import { AppLayout } from "../components/layout/AppLayout";
import { customerService } from "../services/entityServices";
import { useDebounce, useToast } from "../hooks/useData";
import { getInitials } from "../utils/helpers";
import { Badge, Button, Modal, ConfirmDialog, FormField, inputStyle, SearchBar, SectionCard, DataTable, Pagination, Toast } from "../components/ui";

const EMPTY_FORM = { fullName: "", phone: "", email: "", address: "", city: "", status: "active" };

const CustomersPage = () => {
  const [customers, setCustomers] = useState([]);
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

  const loadCustomers = useCallback(async () => {
    setIsLoading(true);
    try {
      const { data } = await customerService.getAll({ page, limit: 10, search: debouncedSearch, status: statusFilter });
      setCustomers(data.data || []);
      setPagination(data.pagination);
    } catch { showToast("خطأ في التحميل", "error"); }
    finally { setIsLoading(false); }
  }, [page, debouncedSearch, statusFilter]); // eslint-disable-line

  useEffect(() => { loadCustomers(); }, [loadCustomers]);
  useEffect(() => { setPage(1); }, [debouncedSearch, statusFilter]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const openAdd = () => { setEditTarget(null); setForm(EMPTY_FORM); setModalOpen(true); };
  const openEdit = (c) => { setEditTarget(c); setForm({ fullName: c.fullName, phone: c.phone, email: c.email || "", address: c.address || "", city: c.city || "", status: c.status }); setModalOpen(true); };

  const handleSave = async () => {
    if (!form.fullName || !form.phone) { showToast("الاسم والهاتف مطلوبان", "error"); return; }
    setIsSaving(true);
    try {
      if (editTarget) { await customerService.update(editTarget._id, form); showToast("تم تحديث بيانات العميل ✅"); }
      else { await customerService.create(form); showToast("تم إضافة العميل بنجاح 🎉"); }
      setModalOpen(false); loadCustomers();
    } catch (err) { showToast(err.response?.data?.message || "حدث خطأ", "error"); }
    finally { setIsSaving(false); }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try { await customerService.remove(deleteTarget._id); showToast("تم حذف العميل"); setDeleteTarget(null); loadCustomers(); }
    catch { showToast("فشل الحذف", "error"); }
    finally { setIsDeleting(false); }
  };

  const columns = [
    { key: "fullName", label: "العميل", render: (v, row) => (
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        <div style={{ width: 36, height: 36, background: "linear-gradient(135deg,var(--navy),var(--navy-mid))", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--amber)", fontWeight: 800, fontSize: "0.9rem", flexShrink: 0 }}>{getInitials(v)}</div>
        <div><div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9rem" }}>{v}</div><div style={{ fontSize: "0.75rem", color: "var(--gray-400)", fontFamily: "var(--font-en)" }}>{row._id?.slice(-6)}</div></div>
      </div>
    )},
    { key: "phone", label: "الهاتف", render: (v) => <span dir="ltr" style={{ fontFamily: "var(--font-en)" }}>{v}</span> },
    { key: "email", label: "البريد الإلكتروني", render: (v) => v || "—" },
    { key: "city", label: "المدينة" },
    { key: "status", label: "الحالة", render: (v) => <Badge type={v === "active" ? "success" : "danger"}>{v === "active" ? "نشط" : "غير نشط"}</Badge> },
    { key: "createdAt", label: "تاريخ التسجيل", render: (v) => <span style={{ fontSize: "0.8rem", color: "var(--gray-400)" }}>{new Date(v).toLocaleDateString("ar-SA")}</span> },
    { key: "_id", label: "الإجراءات", render: (_, row) => (
      <div style={{ display: "flex", gap: "0.4rem" }}>
        <button onClick={() => openEdit(row)} style={{ width:30,height:30,borderRadius:"var(--radius-sm)",border:"1.5px solid var(--border)",background:"var(--surface)",cursor:"pointer",fontSize:"0.85rem",display:"flex",alignItems:"center",justifyContent:"center" }}>✏️</button>
        <button onClick={() => setDeleteTarget(row)} style={{ width:30,height:30,borderRadius:"var(--radius-sm)",border:"1.5px solid var(--border)",background:"var(--surface)",cursor:"pointer",fontSize:"0.85rem",display:"flex",alignItems:"center",justifyContent:"center" }}>🗑️</button>
      </div>
    )},
  ];

  return (
    <AppLayout pageTitle="إدارة العملاء" breadcrumb="العملاء">
      <Toast toast={toast} />
      <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"1.5rem" }}>
        <div><h2 style={{ fontSize:"1.35rem",fontWeight:800,color:"var(--navy)" }}>إدارة العملاء</h2><p style={{ fontSize:"0.88rem",color:"var(--gray-500)",marginTop:"0.2rem" }}>قائمة العملاء المسجلين في النظام</p></div>
        <Button onClick={openAdd}>+ إضافة عميل</Button>
      </div>
      <div style={{ background:"var(--surface)",border:"1px solid var(--border)",borderRadius:"var(--radius-lg)",padding:"1rem 1.25rem",display:"flex",gap:"0.75rem",flexWrap:"wrap",marginBottom:"1.25rem",alignItems:"center" }}>
        <SearchBar value={search} onChange={setSearch} placeholder="الاسم، الهاتف، المدينة..." />
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={{ ...inputStyle, width:"auto", padding:"0.65rem 0.9rem" }}>
          <option value="">جميع الحالات</option><option value="active">نشط</option><option value="inactive">غير نشط</option>
        </select>
      </div>
      <SectionCard>
        <DataTable columns={columns} data={customers} isLoading={isLoading} emptyIcon="👥" emptyTitle="لا يوجد عملاء" emptySubtitle="أضف أول عميل بالضغط على الزر أعلاه" />
        <Pagination pagination={pagination} onPageChange={setPage} />
      </SectionCard>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editTarget ? "تعديل بيانات العميل" : "إضافة عميل جديد"} footer={<><Button onClick={handleSave} isLoading={isSaving}>💾 حفظ</Button><Button variant="outline" onClick={() => setModalOpen(false)}>إلغاء</Button></>}>
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 1rem" }}>
          <FormField label="الاسم الكامل" required><input name="fullName" value={form.fullName} onChange={handleChange} placeholder="الاسم الكامل" style={inputStyle} /></FormField>
          <FormField label="رقم الهاتف" required><input name="phone" value={form.phone} onChange={handleChange} placeholder="05xxxxxxxx" dir="ltr" style={inputStyle} /></FormField>
          <FormField label="البريد الإلكتروني"><input name="email" type="email" value={form.email} onChange={handleChange} placeholder="example@email.com" dir="ltr" style={inputStyle} /></FormField>
          <FormField label="المدينة"><input name="city" value={form.city} onChange={handleChange} placeholder="مثال: الرياض" style={inputStyle} /></FormField>
          <div style={{ gridColumn:"1/-1" }}><FormField label="العنوان"><input name="address" value={form.address} onChange={handleChange} placeholder="العنوان التفصيلي" style={inputStyle} /></FormField></div>
          <FormField label="الحالة"><select name="status" value={form.status} onChange={handleChange} style={inputStyle}><option value="active">نشط</option><option value="inactive">غير نشط</option></select></FormField>
        </div>
      </Modal>

      <ConfirmDialog isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={handleDelete} isLoading={isDeleting} message={<>هل تريد حذف العميل <strong>{deleteTarget?.fullName}</strong>؟</>} />
    </AppLayout>
  );
};

export default CustomersPage;
