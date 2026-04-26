import { useState } from 'react';
import { X, ChevronDown, ShoppingCart, Car, Home, Briefcase, Coffee, Heart } from 'lucide-react';

interface NuevoMovimientoScreenProps {
  onClose: () => void;
  onSave: (transaction: TransactionData) => void;
  onInsufficientFunds: () => void;
}

interface TransactionData {
  amount: number;
  type: 'gasto' | 'ingreso';
  account: string;
  category: string;
  note: string;
}

interface Account {
  id: string;
  name: string;
  balance: number;
}

interface Category {
  id: string;
  name: string;
  icon: string;
  type: 'gasto' | 'ingreso';
}

export default function NuevoMovimientoScreen({
  onClose,
  onSave,
  onInsufficientFunds
}: NuevoMovimientoScreenProps) {
  const [activeTab, setActiveTab] = useState<'gasto' | 'ingreso'>('gasto');
  const [amount, setAmount] = useState('');
  const [selectedAccount, setSelectedAccount] = useState('1');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [note, setNote] = useState('');

  const accounts: Account[] = [
    { id: '1', name: 'Personal', balance: 2800.00 },
    { id: '2', name: 'Emprendimiento', balance: 1700.00 },
    { id: '3', name: 'Ahorros', balance: 5200.00 }
  ];

  const categories: Category[] = [
    { id: '1', name: 'Comida', icon: 'coffee', type: 'gasto' },
    { id: '2', name: 'Transporte', icon: 'car', type: 'gasto' },
    { id: '3', name: 'Hogar', icon: 'home', type: 'gasto' },
    { id: '4', name: 'Emprendimiento', icon: 'briefcase', type: 'gasto' },
    { id: '5', name: 'Salario', icon: 'briefcase', type: 'ingreso' },
    { id: '6', name: 'Ventas', icon: 'shoppingCart', type: 'ingreso' }
  ];

  const themeColor = activeTab === 'gasto' ? '#FF6F00' : '#44BB74';

  const filteredCategories = categories.filter(cat => cat.type === activeTab);

  const getCategoryIcon = (iconName: string) => {
    const icons: { [key: string]: JSX.Element } = {
      coffee: <Coffee className="w-5 h-5" />,
      car: <Car className="w-5 h-5" />,
      home: <Home className="w-5 h-5" />,
      briefcase: <Briefcase className="w-5 h-5" />,
      shoppingCart: <ShoppingCart className="w-5 h-5" />,
      heart: <Heart className="w-5 h-5" />
    };
    return icons[iconName] || <Coffee className="w-5 h-5" />;
  };

  const handleSave = () => {
    const numericAmount = parseFloat(amount);

    if (!numericAmount || numericAmount <= 0) {
      alert('Por favor ingresa un monto válido');
      return;
    }

    if (!selectedCategory) {
      alert('Por favor selecciona una categoría');
      return;
    }

    // Check insufficient funds for expenses
    if (activeTab === 'gasto') {
      const account = accounts.find(a => a.id === selectedAccount);
      if (account && numericAmount > account.balance) {
        onInsufficientFunds();
        return;
      }
    }

    const transaction: TransactionData = {
      amount: numericAmount,
      type: activeTab,
      account: selectedAccount,
      category: selectedCategory,
      note
    };

    onSave(transaction);
    onClose();
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="bg-white shadow-sm px-4 py-4 flex items-center justify-between border-b border-gray-200">
        <h2 className="text-[#292B8E]">
          Registrar Movimiento
        </h2>
        <button
          onClick={onClose}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <X className="w-6 h-6 text-[#292B8E]" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab('gasto')}
          className={`flex-1 py-4 relative transition-colors ${
            activeTab === 'gasto' ? 'text-[#FF6F00]' : 'text-gray-500'
          }`}
        >
          Gasto
          {activeTab === 'gasto' && (
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#FF6F00]" />
          )}
        </button>
        <button
          onClick={() => setActiveTab('ingreso')}
          className={`flex-1 py-4 relative transition-colors ${
            activeTab === 'ingreso' ? 'text-[#44BB74]' : 'text-gray-500'
          }`}
        >
          Ingreso
          {activeTab === 'ingreso' && (
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#44BB74]" />
          )}
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 py-8">
        {/* Amount Input */}
        <div className="mb-8 text-center">
          <label className="block text-sm text-gray-500 mb-2">Monto</label>
          <div className="relative">
            <span className="absolute left-0 text-6xl text-[#292B8E]">Bs.</span>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full text-6xl text-center text-[#292B8E] border-none focus:outline-none pl-24"
              placeholder="0.00"
              step="0.01"
              autoFocus
            />
          </div>
        </div>

        {/* Account Selector */}
        <div className="mb-6">
          <label className="block text-[#292B8E] mb-2">
            {activeTab === 'gasto' ? 'Cuenta de origen' : 'Cuenta de destino'}
          </label>
          <div className="relative">
            <select
              value={selectedAccount}
              onChange={(e) => setSelectedAccount(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#292B8E] appearance-none"
            >
              {accounts.map(account => (
                <option key={account.id} value={account.id}>
                  {account.name} - Bs. {account.balance.toFixed(2)}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Category Selector */}
        <div className="mb-6">
          <label className="block text-[#292B8E] mb-3">Categoría</label>
          <div className="grid grid-cols-3 gap-3">
            {filteredCategories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`p-4 rounded-xl border-2 transition-all ${
                  selectedCategory === category.id
                    ? `border-2 bg-opacity-10`
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                style={{
                  borderColor: selectedCategory === category.id ? themeColor : undefined,
                  backgroundColor: selectedCategory === category.id ? `${themeColor}15` : undefined
                }}
              >
                <div
                  className="w-10 h-10 rounded-lg mx-auto mb-2 flex items-center justify-center text-white"
                  style={{ backgroundColor: themeColor }}
                >
                  {getCategoryIcon(category.icon)}
                </div>
                <p className="text-xs text-[#292B8E] text-center">{category.name}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Note Input */}
        <div className="mb-6">
          <label className="block text-[#292B8E] mb-2">Nota / Referencia (opcional)</label>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#292B8E]"
            placeholder="Ej. Almuerzo con el equipo"
          />
        </div>
      </div>

      {/* Save Button */}
      <div className="p-4 border-t border-gray-200">
        <button
          onClick={handleSave}
          className="w-full py-4 rounded-xl text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: themeColor }}
        >
          Guardar Movimiento
        </button>
      </div>
    </div>
  );
}
