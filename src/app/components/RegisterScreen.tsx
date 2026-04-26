import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface RegisterScreenProps {
  onRegister: () => void;
  onNavigateToLogin: () => void;
}

export default function RegisterScreen({ onRegister, onNavigateToLogin }: RegisterScreenProps) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [initialBalance, setInitialBalance] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('Las contraseñas no coinciden');
      return;
    }
    onRegister();
  };

  return (
    <div className="flex flex-col h-full px-6 py-8 bg-white overflow-y-auto">
      <div className="mb-8">
        <h1 className="text-[#292B8E] mb-2">
          Crear Cuenta
        </h1>
        <p className="text-muted-foreground">
          Completa tus datos para comenzar
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col">
        <div className="mb-5">
          <label htmlFor="username" className="block text-[#292B8E] mb-2">
            Nombre de usuario
          </label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-border bg-input-background focus:outline-none focus:ring-2 focus:ring-[#292B8E]"
            placeholder="tunombre"
            required
          />
        </div>

        <div className="mb-5">
          <label htmlFor="email" className="block text-[#292B8E] mb-2">
            Correo electrónico
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-border bg-input-background focus:outline-none focus:ring-2 focus:ring-[#292B8E]"
            placeholder="tu@email.com"
            required
          />
        </div>

        <div className="mb-5">
          <label htmlFor="password" className="block text-[#292B8E] mb-2">
            Contraseña
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-border bg-input-background focus:outline-none focus:ring-2 focus:ring-[#292B8E]"
              placeholder="••••••••"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <div className="mb-6">
          <label htmlFor="confirmPassword" className="block text-[#292B8E] mb-2">
            Confirmar contraseña
          </label>
          <div className="relative">
            <input
              id="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-border bg-input-background focus:outline-none focus:ring-2 focus:ring-[#292B8E]"
              placeholder="••••••••"
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground"
            >
              {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <div className="mb-8 p-4 rounded-xl border-2 border-[#44BB74] bg-[#FFD900]/5">
          <label className="block text-[#292B8E] mb-3">
            Configurar Saldo Inicial
          </label>
          <div className="flex gap-3">
            <div className="flex-1">
              <input
                type="number"
                value={initialBalance}
                onChange={(e) => setInitialBalance(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 focus:ring-[#44BB74]"
                placeholder="0.00"
                step="0.01"
                required
              />
            </div>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="px-4 py-3 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 focus:ring-[#44BB74]"
            >
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="MXN">MXN</option>
              <option value="ARS">ARS</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-4 rounded-xl bg-[#44BB74] text-white transition-opacity hover:opacity-90 mb-4"
        >
          Crear Cuenta
        </button>

        <div className="text-center">
          <span className="text-muted-foreground">¿Ya tienes cuenta? </span>
          <button
            type="button"
            onClick={onNavigateToLogin}
            className="text-[#292B8E]"
          >
            Inicia sesión
          </button>
        </div>
      </form>
    </div>
  );
}
