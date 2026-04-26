import { useState } from 'react';
import { Search, FolderPlus, TrendingUp, TrendingDown, Coffee, Car, Home, Briefcase, ShoppingCart } from 'lucide-react';

interface CategoriasScreenProps {
  onCreateCategory: () => void;
}

interface Transaction {
  id: string;
  title: string;
  category: string;
  categoryIcon: string;
  amount: number;
  type: 'ingreso' | 'gasto';
  date: string;
}

export default function CategoriasScreen({ onCreateCategory }: CategoriasScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('Todas');

  const filters = ['Todas', 'Comida', 'Transporte', 'Emprendimiento', 'Hogar', 'Salario'];

  const transactions: Transaction[] = [
    {
      id: '1',
      title: 'Almuerzo con el equipo',
      category: 'Comida',
      categoryIcon: 'coffee',
      amount: 120.00,
      type: 'gasto',
      date: '2026-04-25'
    },
    {
      id: '2',
      title: 'Pago de cliente',
      category: 'Emprendimiento',
      categoryIcon: 'briefcase',
      amount: 850.00,
      type: 'ingreso',
      date: '2026-04-25'
    },
    {
      id: '3',
      title: 'Uber al centro',
      category: 'Transporte',
      categoryIcon: 'car',
      amount: 35.00,
      type: 'gasto',
      date: '2026-04-24'
    },
    {
      id: '4',
      title: 'Compra en supermercado',
      category: 'Comida',
      categoryIcon: 'shoppingCart',
      amount: 280.00,
      type: 'gasto',
      date: '2026-04-24'
    },
    {
      id: '5',
      title: 'Salario mensual',
      category: 'Salario',
      categoryIcon: 'briefcase',
      amount: 3000.00,
      type: 'ingreso',
      date: '2026-04-23'
    },
    {
      id: '6',
      title: 'Alquiler',
      category: 'Hogar',
      categoryIcon: 'home',
      amount: 1200.00,
      type: 'gasto',
      date: '2026-04-23'
    }
  ];

  const getCategoryIcon = (iconName: string) => {
    const icons: { [key: string]: JSX.Element } = {
      coffee: <Coffee className="w-5 h-5" />,
      car: <Car className="w-5 h-5" />,
      home: <Home className="w-5 h-5" />,
      briefcase: <Briefcase className="w-5 h-5" />,
      shoppingCart: <ShoppingCart className="w-5 h-5" />
    };
    return icons[iconName] || <Coffee className="w-5 h-5" />;
  };

  const filteredTransactions = transactions.filter(transaction => {
    const matchesSearch = transaction.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         transaction.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === 'Todas' || transaction.category === activeFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="flex flex-col h-full bg-[#F8F9FA]">
      {/* Header with Search */}
      <div className="bg-white shadow-sm px-4 py-4">
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#292B8E]"
            placeholder="Buscar transacciones..."
          />
        </div>

        {/* Filter Chips */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                activeFilter === filter
                  ? 'bg-[#292B8E] text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Transaction List */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {/* Group by date */}
        {Object.entries(
          filteredTransactions.reduce((groups, transaction) => {
            const date = new Date(transaction.date).toLocaleDateString('es-BO', {
              day: 'numeric',
              month: 'long',
              year: 'numeric'
            });
            if (!groups[date]) groups[date] = [];
            groups[date].push(transaction);
            return groups;
          }, {} as Record<string, Transaction[]>)
        ).map(([date, dayTransactions]) => (
          <div key={date} className="mb-6">
            {/* Date Header */}
            <h3 className="text-sm text-gray-500 mb-3 px-2">
              {date}
            </h3>

            {/* Transactions */}
            <div className="space-y-2">
              {dayTransactions.map(transaction => (
                <div
                  key={transaction.id}
                  className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-3">
                    {/* Category Icon */}
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      transaction.type === 'ingreso' ? 'bg-[#44BB74]' : 'bg-[#FF6F00]'
                    }`}>
                      <div className="text-white">
                        {getCategoryIcon(transaction.categoryIcon)}
                      </div>
                    </div>

                    {/* Transaction Info */}
                    <div className="flex-1">
                      <p className="text-[#292B8E]">
                        {transaction.title}
                      </p>
                      <p className="text-sm text-gray-500">
                        {transaction.category}
                      </p>
                    </div>

                    {/* Amount */}
                    <div className="text-right">
                      <p className={`${
                        transaction.type === 'ingreso' ? 'text-[#44BB74]' : 'text-[#FF6F00]'
                      }`}>
                        {transaction.type === 'ingreso' ? '+' : '-'}
                        Bs {transaction.amount.toFixed(2)}
                      </p>
                      {transaction.type === 'ingreso' ? (
                        <TrendingUp className="w-4 h-4 text-[#44BB74] ml-auto" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-[#FF6F00] ml-auto" />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Empty State */}
        {filteredTransactions.length === 0 && (
          <div className="flex flex-col items-center justify-center h-64 text-center px-8">
            <Search className="w-16 h-16 text-gray-300 mb-4" />
            <h3 className="text-[#292B8E] mb-2">
              No se encontraron transacciones
            </h3>
            <p className="text-gray-500">
              {searchQuery
                ? 'Intenta con otros términos de búsqueda'
                : 'Aún no hay transacciones registradas'}
            </p>
          </div>
        )}
      </div>

      {/* FAB - Create Category */}
      <button
        onClick={onCreateCategory}
        className="fixed bottom-6 right-6 w-16 h-16 bg-[#292B8E] rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center hover:scale-110"
      >
        <FolderPlus className="w-7 h-7 text-white" />
      </button>
    </div>
  );
}
