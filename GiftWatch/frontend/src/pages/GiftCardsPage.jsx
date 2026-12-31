import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Pencil, Trash2, CheckCircle2, Gift } from 'lucide-react';
import { deleteGiftCard, getGiftCards, markGiftCardAsUsed } from '../services/giftCardService';
import { formatCurrency, formatDate } from '../utils/expiry';
import StatusBadge from '../components/common/StatusBadge';
import Toast from '../components/common/Toast';

const categories = ['All', 'Shopping', 'Food', 'Entertainment', 'Travel', 'Fashion', 'Electronics', 'Other'];
const statuses = ['All', 'Active', 'Expiring Soon', 'Urgent', 'Expires Today', 'Expired', 'Used'];

export default function GiftCardsPage() {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('All');
  const [sort, setSort] = useState('expiryAsc');
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();

  const loadCards = async () => {
    setLoading(true);
    try {
      const response = await getGiftCards();
      setCards(response.data.data);
    } catch (error) {
      setToast({ message: error.message, type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadCards(); }, []);

  const filtered = useMemo(() => {
    const result = cards.filter((card) => {
      const matchesSearch = `${card.cardName} ${card.brand}`.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === 'All' || card.category === category;
      const matchesStatus = status === 'All' || card.expiryStatus === status;
      return matchesSearch && matchesCategory && matchesStatus;
    });
    return [...result].sort((a, b) => {
      if (sort === 'expiryDesc') return new Date(b.expiryDate) - new Date(a.expiryDate);
      if (sort === 'amountAsc') return a.amount - b.amount;
      if (sort === 'amountDesc') return b.amount - a.amount;
      return new Date(a.expiryDate) - new Date(b.expiryDate);
    });
  }, [cards, search, category, status, sort]);

  const remove = async (card) => {
    if (!window.confirm(`Delete "${card.cardName}"?`)) return;
    try {
      await deleteGiftCard(card._id);
      setCards((current) => current.filter((item) => item._id !== card._id));
      setToast({ message: 'Gift card deleted successfully', type: 'success' });
    } catch (error) {
      setToast({ message: error.message, type: 'error' });
    }
  };

  const markUsed = async (card) => {
    try {
      const response = await markGiftCardAsUsed(card._id);
      setCards((current) => current.map((item) => item._id === card._id ? response.data.data : item));
      setToast({ message: 'Gift card marked as used', type: 'success' });
    } catch (error) {
      setToast({ message: error.message, type: 'error' });
    }
  };

  const clearFilters = () => { setSearch(''); setCategory('All'); setStatus('All'); setSort('expiryAsc'); };

  return (
    <div className="space-y-5">
      <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />
      <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-2 xl:grid-cols-5">
        <label className="relative xl:col-span-2">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search card name or brand" className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-indigo-500" />
        </label>
        <select value={category} onChange={(event) => setCategory(event.target.value)} className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none">
          {categories.map((item) => <option key={item}>{item}</option>)}
        </select>
        <select value={status} onChange={(event) => setStatus(event.target.value)} className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none">
          {statuses.map((item) => <option key={item}>{item}</option>)}
        </select>
        <select value={sort} onChange={(event) => setSort(event.target.value)} className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none">
          <option value="expiryAsc">Expiry: earliest</option>
          <option value="expiryDesc">Expiry: latest</option>
          <option value="amountAsc">Amount: low to high</option>
          <option value="amountDesc">Amount: high to low</option>
        </select>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-slate-500">{filtered.length} gift card(s)</span>
        <button onClick={clearFilters} className="font-semibold text-indigo-600 hover:text-indigo-800">Clear filters</button>
      </div>

      {loading ? <div className="py-16 text-center text-sm text-slate-500">Loading gift cards...</div> :
        filtered.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white py-16 text-center shadow-sm">
            <Gift className="mx-auto text-slate-300" size={42} />
            <h2 className="mt-3 font-bold text-slate-800">No gift cards found</h2>
            <p className="mt-1 text-sm text-slate-500">Try clearing your filters or add a new gift card.</p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
                  <tr><th className="px-5 py-4">Card</th><th className="px-5 py-4">Amount</th><th className="px-5 py-4">Category</th><th className="px-5 py-4">Received</th><th className="px-5 py-4">Expiry</th><th className="px-5 py-4">Status</th><th className="px-5 py-4 text-right">Actions</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filtered.map((card) => (
                    <tr key={card._id} className="hover:bg-slate-50">
                      <td className="px-5 py-4"><p className="font-semibold text-slate-900">{card.cardName}</p><p className="text-xs text-slate-500">{card.brand}</p></td>
                      <td className="px-5 py-4 font-bold text-slate-900">{formatCurrency(card.amount)}</td>
                      <td className="px-5 py-4 text-slate-600">{card.category}</td>
                      <td className="px-5 py-4 text-slate-600">{formatDate(card.receivedDate)}</td>
                      <td className="px-5 py-4 text-slate-600">{formatDate(card.expiryDate)}</td>
                      <td className="px-5 py-4"><StatusBadge status={card.expiryStatus} /></td>
                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-1">
                          {!card.isUsed && <button title="Mark as used" onClick={() => markUsed(card)} className="rounded-lg p-2 text-emerald-600 hover:bg-emerald-50"><CheckCircle2 size={18} /></button>}
                          <button title="Edit" onClick={() => navigate(`/gifts/edit/${card._id}`)} className="rounded-lg p-2 text-indigo-600 hover:bg-indigo-50"><Pencil size={18} /></button>
                          <button title="Delete" onClick={() => remove(card)} className="rounded-lg p-2 text-red-600 hover:bg-red-50"><Trash2 size={18} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
    </div>
  );
}
