import { useState } from 'react';
import { ArrowLeft, Plus, MoreVertical, Briefcase, User, Wallet } from 'lucide-react';

interface CuentasScreenProps {
  onNavigateBack: () => void;
  onOpenCreateModal: () => void;
  onEditAccount: (accountId: string) => void;
}

interface Account {
  id: string;
  name: string;
  balance: number;
  type: 'personal' | 'negocio' | 'ahorros';
  currency: string;
  icon: 'user' | 'briefcase' | 'wallet';
}

export default function CuentasScreen({
  onNavigateBack,
  onOpenCreateModal,
  onEditAccount
}: CuentasScreenProps) {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const accounts: Account[] = [
    {
      id: '1',
      name: 'Personal',
      balance: 2800.00,
      type: 'personal',
      currency: 'BOB',
      icon: 'user'
    },
    {
      id: '2',
      name: 'Emprendimiento',
      balance: 1700.00,
      type: 'negocio',
      currency: 'BOB',
      icon: 'briefcase'
    },
    {
      id: '3',
      name: 'Ahorros',
      balance: 5200.00,
      type: 'ahorros',
      currency: 'USD',
      icon: 'wallet'
    }
  ];

  const getIcon = (iconType: string) => {
    switch (iconType) {
      case 'user':
        return <User className="w-6 h-6" />;
      case 'briefcase':
        return <Briefcase className="w-6 h-6" />;
      case 'wallet':
        return <Wallet className="w-6 h-6" />;
      default:
        return <Wallet className="w-6 h-6" />;
    }
  };

  const getAccountColor = (type: string) => {
    switch (type) {
      case 'personal':
        return 'bg-[#292B8E]';
      case 'negocio':
        return 'bg-[#44BB74]';
      case 'ahorros':
        return 'bg-[#FFD900]';
      default:
        return 'bg-[#292B8E]';
    }
  };

  const handleDeleteAccount = (accountId: string) => {
    if (confirm('¿Estás seguro de que deseas eliminar esta cuenta?')) {
      console.log('Deleting account:', accountId);
      setOpenMenuId(null);
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#F8F9FA]">
      {/* Header */}
      <div className="bg-white shadow-sm px-4 py-4 flex items-center gap-3">
        <button
          onClick={onNavigateBack}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-[#292B8E]" />
        </button>
        <h2 className="text-[#292B8E]">
          Mis Cuentas
        </h2>
      </div>

      {/* Accounts List */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="space-y-4">
          {accounts.map((account) => (
            <div
              key={account.id}
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden"
            >
              <div className="flex items-center p-4">
                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl ${getAccountColor(account.type)} flex items-center justify-center text-white mr-4`}>
                  {getIcon(account.icon)}
                </div>

                {/* Account Info */}
                <div className="flex-1">
                  <h3 className="text-[#292B8E] mb-1">
                    {account.name}
                  </h3>
                  <p className="text-2xl text-[#292B8E]">
                    {account.currency === 'BOB' ? 'Bs.' : '$'} {account.balance.toLocaleString('es-BO', { minimumFractionDigits: 2 })}
                  </p>
                  <p className="text-sm text-gray-500">
                    {account.currency}
                  </p>
                </div>

                {/* Kebab Menu */}
                <div className="relative">
                  <button
                    onClick={() => setOpenMenuId(openMenuId === account.id ? null : account.id)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <MoreVertical className="w-5 h-5 text-[#292B8E]" />
                  </button>

                  {openMenuId === account.id && (
                    <>
                      {/* Backdrop */}
                      <div
                        className="fixed inset-0 z-10"
                        onClick={() => setOpenMenuId(null)}
                      />

                      {/* Menu */}
                      <div className="absolute right-0 top-12 bg-white rounded-lg shadow-lg py-2 min-w-[160px] z-20">
                        <button
                          onClick={() => {
                            onEditAccount(account.id);
                            setOpenMenuId(null);
                          }}
                          className="w-full px-4 py-2 text-left hover:bg-gray-100 text-[#292B8E]"
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => handleDeleteAccount(account.id)}
                          className="w-full px-4 py-2 text-left hover:bg-gray-100 text-[#FF6F00]"
                        >
                          Eliminar
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {accounts.length === 0 && (
          <div className="flex flex-col items-center justify-center h-64 text-center px-8">
            <Wallet className="w-16 h-16 text-gray-300 mb-4" />
            <h3 className="text-[#292B8E] mb-2">
              No tienes cuentas
            </h3>
            <p className="text-gray-500 mb-6">
              Crea tu primera cuenta para empezar a gestionar tus finanzas
            </p>
          </div>
        )}
      </div>

      {/* FAB - Floating Action Button */}
      <button
        onClick={onOpenCreateModal}
        className="fixed bottom-6 right-6 w-16 h-16 bg-[#44BB74] rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center hover:scale-110"
      >
        <Plus className="w-8 h-8 text-white" />
      </button>
    </div>
  );
}
