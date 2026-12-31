import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Gift, CircleDollarSign, Clock3, TriangleAlert, Archive, Plus, CalendarClock } from 'lucide-react';
import { getDashboardStats } from '../services/dashboardService';
import { formatCurrency, formatDate } from '../utils/expiry';
import StatusBadge from '../components/common/StatusBadge';
import Toast from '../components/common/Toast';

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    getDashboardStats().then((response) => setStats(response.data.data)).catch((reason) => setError(reason.message));
  }, []);

  if (error) return <Toast message={error} type="error" />;
  if (!stats) return <div className="grid h-64 place-items-center text-sm text-slate-500">Loading dashboard...</div>;

  const cards = [
    ['Total Gift Cards', stats.totalCards, Gift, 'text-indigo-600', 'bg-indigo-50'],
    ['Active Cards', stats.activeCards, CircleDollarSign, 'text-emerald-600', 'bg-emerald-50'],
    ['Expiring Soon', stats.expiringSoonCards, Clock3, 'text-amber-600', 'bg-amber-50'],
    ['Urgent Cards', stats.urgentCards, TriangleAlert, 'text-orange-600', 'bg-orange-50'],
    ['Expired Cards', stats.expiredCards, CalendarClock, 'text-slate-600', 'bg-slate-100'],
    ['Used Cards', stats.usedCards, Archive, 'text-violet-600', 'bg-violet-50']
  ];

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Welcome back</h2>
          <p className="mt-1 text-sm text-slate-500">Keep track of every gift card and never miss an expiry.</p>
        </div>
        <button onClick={() => navigate('/gifts/add')} className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700">
          <Plus size={18} /> Quick Add Gift Card
        </button>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map(([label, value, Icon, color, background]) => (
          <div key={label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div><p className="text-sm font-medium text-slate-500">{label}</p><p className="mt-2 text-3xl font-bold text-slate-900">{value}</p></div>
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${background} ${color}`}><Icon size={22} /></div>
            </div>
          </div>
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Total Active Value</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">{formatCurrency(stats.totalActiveValue)}</p>
        </div>
        <div className="rounded-2xl border border-red-100 bg-red-50 p-5 shadow-sm xl:col-span-2">
          <div className="flex items-start justify-between">
            <div><p className="text-sm font-semibold text-red-700">Money at Risk</p><p className="mt-2 text-2xl font-bold text-red-900">{formatCurrency(stats.moneyAtRisk)}</p><p className="mt-1 text-xs text-red-600">{stats.atRiskCardCount} cards expire within 7 days</p></div>
            <TriangleAlert className="text-red-500" size={24} />
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <DashboardList title="Upcoming Expirations" items={stats.expiringCards} empty="No cards are expiring soon." />
        <DashboardList title="Recently Added" items={stats.recentlyAdded} empty="No gift cards have been added." />
      </section>
      {stats.atRiskCardCount > 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="font-bold text-slate-900">Affected by Money at Risk</h3>
          <div className="mt-4 divide-y divide-slate-100">
            {stats.atRiskCards?.map((card) => (
              <div key={card._id} className="flex items-center justify-between py-3"><div><p className="text-sm font-semibold">{card.cardName}</p><p className="text-xs text-slate-500">{formatDate(card.expiryDate)}</p></div><p className="font-bold text-slate-900">{formatCurrency(card.amount)}</p></div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function DashboardList({ title, items, empty }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="font-bold text-slate-900">{title}</h3>
      {items.length === 0 ? <p className="mt-6 text-center text-sm text-slate-400">{empty}</p> :
        <div className="mt-4 divide-y divide-slate-100">
          {items.map((card) => (
            <div key={card._id} className="flex items-center justify-between gap-3 py-3">
              <div className="min-w-0"><p className="truncate text-sm font-semibold text-slate-800">{card.cardName}</p><p className="text-xs text-slate-500">{card.brand} · {formatDate(card.expiryDate)}</p></div>
              <div className="text-right"><p className="text-sm font-bold">{formatCurrency(card.amount)}</p><StatusBadge status={card.expiryStatus} /></div>
            </div>
          ))}
        </div>}
    </div>
  );
}
