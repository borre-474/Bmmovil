import { useState } from 'react';
import OnboardingScreen from './components/OnboardingScreen';
import LoginScreen from './components/LoginScreen';
import RegisterScreen from './components/RegisterScreen';
import DashboardScreen from './components/DashboardScreen';
import CuentasScreen from './components/CuentasScreen';
import AccountModal from './components/AccountModal';
import NuevoMovimientoScreen from './components/NuevoMovimientoScreen';
import SaldoInsuficienteModal from './components/SaldoInsuficienteModal';
import CategoriasScreen from './components/CategoriasScreen';
import NuevaCategoriaModal from './components/NuevaCategoriaModal';

type Screen = 'onboarding' | 'login' | 'register' | 'dashboard' | 'cuentas' | 'nuevoMovimiento' | 'categorias';
type ModalMode = 'create' | 'edit';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('onboarding');
  const [isAccountModalOpen, setIsAccountModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<ModalMode>('create');
  const [editingAccountId, setEditingAccountId] = useState<string | undefined>();
  const [isSaldoInsuficienteOpen, setIsSaldoInsuficienteOpen] = useState(false);
  const [isCategoriasModalOpen, setIsCategoriasModalOpen] = useState(false);

  const handleOpenCreateModal = () => {
    setModalMode('create');
    setEditingAccountId(undefined);
    setIsAccountModalOpen(true);
  };

  const handleEditAccount = (accountId: string) => {
    setModalMode('edit');
    setEditingAccountId(accountId);
    setIsAccountModalOpen(true);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'onboarding':
        return <OnboardingScreen onComplete={() => setCurrentScreen('login')} />;
      case 'login':
        return (
          <LoginScreen
            onLogin={() => setCurrentScreen('dashboard')}
            onNavigateToRegister={() => setCurrentScreen('register')}
          />
        );
      case 'register':
        return (
          <RegisterScreen
            onRegister={() => setCurrentScreen('dashboard')}
            onNavigateToLogin={() => setCurrentScreen('login')}
          />
        );
      case 'dashboard':
        return (
          <DashboardScreen
            userName="María"
            onNavigateToCuentas={() => setCurrentScreen('cuentas')}
            onNavigateToIngreso={() => setCurrentScreen('nuevoMovimiento')}
            onNavigateToGasto={() => setCurrentScreen('nuevoMovimiento')}
          />
        );
      case 'cuentas':
        return (
          <CuentasScreen
            onNavigateBack={() => setCurrentScreen('dashboard')}
            onOpenCreateModal={handleOpenCreateModal}
            onEditAccount={handleEditAccount}
          />
        );
      case 'nuevoMovimiento':
        return (
          <NuevoMovimientoScreen
            onClose={() => setCurrentScreen('dashboard')}
            onSave={(transaction) => {
              console.log('Transaction saved:', transaction);
              setCurrentScreen('dashboard');
            }}
            onInsufficientFunds={() => setIsSaldoInsuficienteOpen(true)}
          />
        );
      case 'categorias':
        return (
          <CategoriasScreen
            onCreateCategory={() => setIsCategoriasModalOpen(true)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="size-full flex items-center justify-center bg-background">
      <div className="w-full max-w-md h-full bg-white shadow-xl relative">
        {renderScreen()}

        <AccountModal
          isOpen={isAccountModalOpen}
          onClose={() => setIsAccountModalOpen(false)}
          mode={modalMode}
          accountId={editingAccountId}
        />

        <SaldoInsuficienteModal
          isOpen={isSaldoInsuficienteOpen}
          onClose={() => setIsSaldoInsuficienteOpen(false)}
          onAdjustAmount={() => {
            setIsSaldoInsuficienteOpen(false);
          }}
          currentBalance={2800.00}
          attemptedAmount={3500.00}
        />

        <NuevaCategoriaModal
          isOpen={isCategoriasModalOpen}
          onClose={() => setIsCategoriasModalOpen(false)}
          onSave={(category) => {
            console.log('Category saved:', category);
          }}
        />
      </div>
    </div>
  );
}