import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface LoginScreenProps {
  onLogin: () => void;
  onNavigateToRegister: () => void;
}

export default function LoginScreen({ onLogin, onNavigateToRegister }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="flex flex-col h-full px-6 py-12 bg-white">
      <div className="mb-12">
        <h1 className="text-[#292B8E] mb-2">
          Bienvenido de nuevo
        </h1>
        <p className="text-muted-foreground">
          Inicia sesión para continuar
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex-1 flex flex-col">
        <div className="flex-1">
          <div className="mb-6">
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

          <div className="mb-2">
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

          <div className="text-right mb-8">
            <button type="button" className="text-[#FF6F00]">
              ¿Olvidaste tu contraseña?
            </button>
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-xl bg-[#292B8E] text-white transition-opacity hover:opacity-90"
          >
            Iniciar Sesión
          </button>
        </div>

        <div className="text-center mt-6">
          <span className="text-muted-foreground">¿No tienes cuenta? </span>
          <button
            type="button"
            onClick={onNavigateToRegister}
            className="text-[#44BB74]"
          >
            Regístrate
          </button>
        </div>
      </form>
    </div>
  );
}
