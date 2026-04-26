import { useState } from 'react';
import { X } from 'lucide-react';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: 'create' | 'edit';
  accountId?: string;
}

export default function AccountModal({
  isOpen,
  onClose,
  mode,
  accountId
}: AccountModalProps) {
  const [accountName, setAccountName] = useState('');
  const [currency, setCurrency] = useState('BOB');
  const [initialBalance, setInitialBalance] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const accountData = {
      name: accountName,
      currency,
      initialBalance: parseFloat(initialBalance) || 0
    };

    console.log('Saving account:', accountData);

    // Reset form
    setAccountName('');
    setCurrency('BOB');
    setInitialBalance('');
    onClose();
  };

  const handleDelete = () => {
    if (confirm('¿Estás seguro de que deseas eliminar esta cuenta?')) {
      console.log('Deleting account:', accountId);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Bottom Sheet */}
      <div className="fixed inset-x-0 bottom-0 z-50 animate-slide-up">
        <div className="bg-white rounded-t-3xl shadow-2xl max-w-md mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
            <h2 className="text-[#292B8E]">
              {mode === 'create' ? 'Nueva Cuenta' : 'Editar Cuenta'}
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-[#292B8E]" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="px-6 py-6">
            {/* Account Name */}
            <div className="mb-6">
              <label htmlFor="accountName" className="block text-[#292B8E] mb-2">
                Nombre de la cuenta
              </label>
              <input
                id="accountName"
                type="text"
                value={accountName}
                onChange={(e) => setAccountName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#292B8E] focus:border-transparent"
                placeholder="Ej. Personal, Negocio, Ahorros"
                required
              />
            </div>

            {/* Initial Balance (only for create mode) */}
            {mode === 'create' && (
              <div className="mb-6">
                <label htmlFor="initialBalance" className="block text-[#292B8E] mb-2">
                  Saldo inicial
                </label>
                <input
                  id="initialBalance"
                  type="number"
                  value={initialBalance}
                  onChange={(e) => setInitialBalance(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#292B8E] focus:border-transparent"
                  placeholder="0.00"
                  step="0.01"
                  required
                />
              </div>
            )}

            {/* Currency */}
            <div className="mb-6">
              <label htmlFor="currency" className="block text-[#292B8E] mb-2">
                Tipo de moneda
              </label>
              <select
                id="currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#292B8E] focus:border-transparent"
              >
                <option value="BOB">BOB - Boliviano</option>
                <option value="USD">USD - Dólar</option>
                <option value="EUR">EUR - Euro</option>
                <option value="ARS">ARS - Peso Argentino</option>
              </select>
            </div>

            {/* Save Button */}
            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-[#44BB74] text-white transition-opacity hover:opacity-90 mb-3"
            >
              {mode === 'create' ? 'Guardar Cuenta' : 'Actualizar Cuenta'}
            </button>

            {/* Delete Button (only in edit mode) */}
            {mode === 'edit' && (
              <button
                type="button"
                onClick={handleDelete}
                className="w-full text-[#FF6F00] py-3 transition-opacity hover:opacity-70"
              >
                Eliminar Cuenta
              </button>
            )}
          </form>
        </div>
      </div>
    </>
  );
}
