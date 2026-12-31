export default function StatusBadge({ status }) {
  const classes = {
    Active: 'bg-emerald-50 text-emerald-700',
    'Expiring Soon': 'bg-amber-50 text-amber-700',
    Urgent: 'bg-orange-50 text-orange-700',
    'Expires Today': 'bg-red-50 text-red-700',
    Expired: 'bg-slate-100 text-slate-600',
    Used: 'bg-indigo-50 text-indigo-700'
  };
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${classes[status] || classes.Active}`}>{status}</span>;
}
