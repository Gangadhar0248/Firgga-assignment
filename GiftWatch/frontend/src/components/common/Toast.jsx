export default function Toast({ message, type = 'success', onClose }) {
  if (!message) return null;
  return (
    <div className={`fixed right-5 top-24 z-[60] max-w-sm rounded-xl border px-4 py-3 shadow-xl ${type === 'error' ? 'border-red-200 bg-red-50 text-red-800' : 'border-emerald-200 bg-emerald-50 text-emerald-800'}`}>
      <div className="flex items-center gap-4"><span className="text-sm font-medium">{message}</span><button onClick={onClose} className="text-lg leading-none">×</button></div>
    </div>
  );
}
