import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Toast from '../common/Toast';

const categories = ['Shopping', 'Food', 'Entertainment', 'Travel', 'Fashion', 'Electronics', 'Other'];
const empty = { cardName: '', brand: '', amount: '', receivedDate: '', expiryDate: '', category: 'Shopping', description: '' };

export default function GiftCardForm({ initialData, onSubmit }) {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (initialData) setValues({
      cardName: initialData.cardName || '',
      brand: initialData.brand || '',
      amount: initialData.amount ?? '',
      receivedDate: initialData.receivedDate?.slice(0, 10) || '',
      expiryDate: initialData.expiryDate?.slice(0, 10) || '',
      category: initialData.category || 'Shopping',
      description: initialData.description || ''
    });
  }, [initialData]);

  const setField = (event) => setValues({ ...values, [event.target.name]: event.target.value });

  const validate = () => {
    const next = {};
    if (!values.cardName.trim()) next.cardName = 'Gift card name is required.';
    if (!values.brand.trim()) next.brand = 'Brand is required.';
    if (!values.amount || Number(values.amount) <= 0) next.amount = 'Amount must be greater than zero.';
    if (!values.receivedDate) next.receivedDate = 'Received date is required.';
    if (!values.expiryDate) next.expiryDate = 'Expiry date is required.';
    if (values.receivedDate && values.expiryDate && values.expiryDate < values.receivedDate)
      next.expiryDate = 'Expiry date cannot be earlier than received date.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!validate() || saving) return;
    setSaving(true);
    try {
      await onSubmit({ ...values, amount: Number(values.amount) });
    } catch (error) {
      setToast({ message: error.message, type: 'error' });
      setSaving(false);
    }
  };

  const inputClass = 'mt-2 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100';

  return (
    <form onSubmit={submit} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:p-7">
      <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />
      <div className="grid gap-5 md:grid-cols-2">
        {[
          ['cardName', 'Gift card name', 'text', 'e.g. Birthday Gift Card'],
          ['brand', 'Brand / Platform', 'text', 'e.g. Amazon'],
          ['amount', 'Amount (INR)', 'number', '0']
        ].map(([name, label, type, placeholder]) => (
          <label key={name} className="text-sm font-semibold text-slate-700">
            {label}<input name={name} type={type} placeholder={placeholder} value={values[name]} onChange={setField} className={inputClass} />
            {errors[name] && <span className="mt-1 block text-xs font-normal text-red-600">{errors[name]}</span>}
          </label>
        ))}
        {[
          ['receivedDate', 'Received date'],
          ['expiryDate', 'Expiry date']
        ].map(([name, label]) => (
          <label key={name} className="text-sm font-semibold text-slate-700">
            {label}<input name={name} type="date" value={values[name]} onChange={setField} className={inputClass} />
            {errors[name] && <span className="mt-1 block text-xs font-normal text-red-600">{errors[name]}</span>}
          </label>
        ))}
        <label className="text-sm font-semibold text-slate-700">
          Category
          <select name="category" value={values.category} onChange={setField} className={inputClass}>
            {categories.map((category) => <option key={category}>{category}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold text-slate-700 md:col-span-2">
          Description
          <textarea name="description" rows="4" value={values.description} onChange={setField} placeholder="Optional notes about this gift card" className={inputClass} />
        </label>
      </div>
      <div className="mt-6 flex justify-end gap-3">
        <button type="button" onClick={() => navigate('/gifts')} className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">Cancel</button>
        <button type="submit" disabled={saving} className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60">
          {saving ? 'Saving...' : initialData ? 'Save Changes' : 'Add Gift Card'}
        </button>
      </div>
    </form>
  );
}
