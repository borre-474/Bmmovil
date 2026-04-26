import { useState } from 'react';
import { Menu, Bell, TrendingUp, TrendingDown, Wallet, ChevronRight } from 'lucide-react';

interface DashboardScreenProps {
  userName: string;
  onNavigateToCuentas: () => void;
  onNavigateToIngreso: () => void;
  onNavigateToGasto: () => void;
}

interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: 'ingreso' | 'gasto';
  date: string;
  category: string;
}

export default function DashboardScreen({
  userName,
  onNavigateToCuentas,
  onNavigateToIngreso,
  onNavigateToGasto
}: DashboardScreenProps) {
  const [hasNotifications] = useState(true);

  const totalBalance = 4500.00;
  const monthlyIncrease = 500.00;

  const recentTransactions: Transaction[] = [
    {
      id: '1',
      description: 'Salario mensual',
      amount: 3000.00,
      type: 'ingreso',
      date: '2026-04-25',
      category: 'Salario'
    },
    {
      id: '2',
      description: 'Supermercado',
      amount: 450.00,
      type: 'gasto',
      date: '2026-04-24',
      category: 'Alimentación'
    },
    {
      id: '3',
      description: 'Venta producto',
      amount: 280.00,
      type: 'ingreso',
      date: '2026-04-23',
      category: 'Negocio'
    }
  ];

  return (
    <div className="flex flex-col h-full bg-[#F8F9FA]">
      {/* Top App Bar */}
      <div className="bg-white shadow-sm px-4 py-4 flex items-center justify-between">
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <Menu className="w-6 h-6 text-[#292B8E]" />
        </button>

        <h2 className="text-[#292B8E]">
          Hola, {userName}
        </h2>

        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative">
          <Bell className="w-6 h-6 text-[#292B8E]" />
          {hasNotifications && (
            <span className="absolute top-2 right-2 w-2 h-2 bg-[#FFD900] rounded-full"></span>
          )}
        </button>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-4 pb-6">
        {/* Hero Card - Balance Global */}
        <div className="mt-6 bg-[#292B8E] rounded-2xl p-6 shadow-lg">
          <p className="text-gray-300 mb-2">
            Saldo Total Disponible
          </p>

          <h1 className="text-white text-4xl mb-3">
            Bs. {totalBalance.toLocaleString('es-BO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </h1>

          <p className="text-[#44BB74] flex items-center gap-1">
            <TrendingUp className="w-4 h-4" />
            + Bs {monthlyIncrease.toLocaleString('es-BO', { minimumFractionDigits: 2 })} este mes
          </p>
        </div>

        {/* Quick Actions */}
        <div className="mt-6 flex gap-4 justify-center">
          <button
            onClick={onNavigateToIngreso}
            className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all min-w-[100px]"
          >
            <div className="w-14 h-14 rounded-full bg-[#44BB74] flex items-center justify-center">
              <TrendingUp className="w-7 h-7 text-white" />
            </div>
            <span className="text-sm text-[#292B8E]">Ingreso</span>
          </button>

          <button
            onClick={onNavigateToGasto}
            className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all min-w-[100px]"
          >
            <div className="w-14 h-14 rounded-full bg-[#FF6F00] flex items-center justify-center">
              <TrendingDown className="w-7 h-7 text-white" />
            </div>
            <span className="text-sm text-[#292B8E]">Gasto</span>
          </button>

          <button
            onClick={onNavigateToCuentas}
            className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all min-w-[100px]"
          >
            <div className="w-14 h-14 rounded-full bg-[#292B8E] flex items-center justify-center">
              <Wallet className="w-7 h-7 text-white" />
            </div>
            <span className="text-sm text-[#292B8E]">Cuentas</span>
          </button>
        </div>

        {/* Últimos Movimientos */}
        <div className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#292B8E]">
              Últimos Movimientos
            </h3>
            <button className="text-sm text-[#292B8E] hover:underline flex items-center gap-1">
              Ver todos
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3">
            {recentTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      transaction.type === 'ingreso' ? 'bg-[#44BB74]/10' : 'bg-[#FF6F00]/10'
                    }`}>
                      {transaction.type === 'ingreso' ? (
                        <TrendingUp className="w-5 h-5 text-[#44BB74]" />
                      ) : (
                        <TrendingDown className="w-5 h-5 text-[#FF6F00]" />
                      )}
                    </div>

                    <div>
                      <p className="text-[#292B8E]">
                        {transaction.description}
                      </p>
                      <p className="text-sm text-gray-500">
                        {transaction.category} • {new Date(transaction.date).toLocaleDateString('es-BO', {
                          day: '2-digit',
                          month: 'short'
                        })}
                      </p>
                    </div>
                  </div>

                  <p className={`${
                    transaction.type === 'ingreso' ? 'text-[#44BB74]' : 'text-[#FF6F00]'
                  }`}>
                    {transaction.type === 'ingreso' ? '+' : '-'}
                    Bs {transaction.amount.toLocaleString('es-BO', { minimumFractionDigits: 2 })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
