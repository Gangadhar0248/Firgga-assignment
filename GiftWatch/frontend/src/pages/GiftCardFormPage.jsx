import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import GiftCardForm from '../components/gifts/GiftCardForm';
import { createGiftCard, getGiftCard, updateGiftCard } from '../services/giftCardService';
import Toast from '../components/common/Toast';

export default function GiftCardFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initialData, setInitialData] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (!id) return;
    getGiftCard(id).then((response) => setInitialData(response.data.data)).catch((reason) => setError(reason.message));
  }, [id]);

  const submit = async (data) => {
    setError('');
    setSuccess('');
    const response = id ? await updateGiftCard(id, data) : await createGiftCard(data);
    setSuccess(response.data.message);
    setTimeout(() => navigate('/gifts'), 400);
  };

  if (id && !initialData && !error) return <div className="h-64 text-center text-sm text-slate-500">Loading gift card...</div>;

  return (
    <div className="mx-auto max-w-4xl">
      <Toast message={error} type="error" onClose={() => setError('')} />
      <Toast message={success} onClose={() => setSuccess('')} />
      <GiftCardForm initialData={initialData} onSubmit={submit} />
    </div>
  );
}
