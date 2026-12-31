import { useEffect, useState } from 'react';
import { getGiftCards } from '../services/giftCardService';
import { formatCurrency, formatDate } from '../utils/expiry';
import { CheckCircle2 } from 'lucide-react';
import Toast from '../components/common/Toast';

export default function UsedCardsPage() {
  const [cards, setCards] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    getGiftCards().then((response) => setCards(response.data.data.filter((card) => card.isUsed))).catch((reason) => setError(reason.message));
  }, []);

  return (
    <div className="space-y-5">
      <Toast message={error} type="error" onClose={() => setError('')} />
      {cards.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white py-16 text-center shadow-sm">
          <CheckCircle2 className="mx-auto text-slate-300" size={40} />
          <h2 className="mt-3 font-bold text-slate-800">No used gift cards</h2>
          <p className="mt-1 text-sm text-slate-500">Cards marked as used will appear here.</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {cards.map((card) => (
            <div key={card._id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between"><div><h3 className="font-bold text-slate-900">{card.cardName}</h3><p className="text-sm text-slate-500">{card.brand}</p></div><CheckCircle2 className="text-indigo-500" size={20} /></div>
              <div className="mt-5 flex justify-between text-sm"><span className="text-slate-500">Amount</span><span className="font-bold">{formatCurrency(card.amount)}</span></div>
              <div className="mt-2 flex justify-between text-sm"><span className="text-slate-500">Expiry</span><span>{formatDate(card.expiryDate)}</span></div>
              <div className="mt-2 flex justify-between text-sm"><span className="text-slate-500">Used date</span><span>{formatDate(card.usedAt)}</span></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
