'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAppStore } from '@/stores/app-store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Store,
  ShoppingBag,
  ShieldCheck,
  Loader2,
  Sparkles,
  Info,
} from 'lucide-react';

/* ── Demo account definitions ── */
const DEMO_ACCOUNTS = [
  {
    key: 'seller',
    label: 'Negocio Demo',
    email: 'vendedor@socialfinder.co',
    redirect: '/dashboard',
    redirectLabel: 'Dashboard',
    icon: Store,
    colorClass: 'bg-sf-blue/10 text-sf-blue',
    borderHover: 'hover:border-sf-blue/40',
    iconColor: 'text-sf-blue',
  },
  {
    key: 'buyer',
    label: 'Comprador Demo',
    email: 'comprador@socialfinder.co',
    redirect: '/explorar',
    redirectLabel: 'Buscar',
    icon: ShoppingBag,
    colorClass: 'bg-sf-green/10 text-sf-green',
    borderHover: 'hover:border-sf-green/40',
    iconColor: 'text-sf-green',
  },
  {
    key: 'admin',
    label: 'Admin Demo',
    email: 'admin@socialfinder.co',
    redirect: '/admin-demo',
    redirectLabel: 'Admin',
    icon: ShieldCheck,
    colorClass: 'bg-sf-violet/10 text-sf-violet',
    borderHover: 'hover:border-sf-violet/40',
    iconColor: 'text-sf-violet',
  },
] as const;

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAppStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [demoLoading, setDemoLoading] = useState<string | null>(null);

  /* ── Email validation helper ── */
  const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  /* ── Form submit ── */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim()) {
      toast.error('Ingresa tu correo electrónico');
      return;
    }
    if (!isValidEmail(email)) {
      toast.error('Ingresa un correo electrónico válido');
      return;
    }
    if (!password.trim()) {
      toast.error('Ingresa tu contraseña');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const result = login(email, password);
      if (result.success) {
        toast.success('¡Bienvenido a SOCIAL FINDER!');
        if (result.role === 'seller') router.push('/dashboard');
        else if (result.role === 'buyer') router.push('/explorar');
        else if (result.role === 'admin') router.push('/admin-demo');
      } else {
        toast.error('Credenciales incorrectas');
      }
      setLoading(false);
    }, 500);
  };

  /* ── Demo login ── */
  const handleDemoLogin = (account: (typeof DEMO_ACCOUNTS)[number]) => {
    setDemoLoading(account.key);
    setTimeout(() => {
      const result = login(account.email, 'demo123');
      if (result.success) {
        toast.success(`¡Bienvenido! Ingresaste como ${account.label}`);
        router.push(account.redirect);
      }
      setDemoLoading(null);
    }, 500);
  };

  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md space-y-6 animate-fade-in">
        {/* ── Brand Header ── */}
        <div className="text-center space-y-3">
          <Link href="/" className="inline-flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-xl hero-gradient flex items-center justify-center shadow-azul transition-smooth group-hover:scale-105">
              <span className="text-white font-bold text-lg tracking-tight">SF</span>
            </div>
            <span className="font-bold text-2xl tracking-tight">
              SOCIAL <span className="text-sf-blue">FINDER</span>
            </span>
          </Link>
          <p className="text-muted-foreground text-sm">
            Ingresa a tu cuenta para continuar
          </p>
        </div>

        {/* ── Login Form Card ── */}
        <Card className="shadow-premium animate-slide-up">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl">Iniciar sesión</CardTitle>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-5">
              {/* Email field */}
              <div className="space-y-2">
                <Label htmlFor="email">Correo electrónico</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="tu@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                    autoComplete="email"
                    disabled={loading}
                  />
                </div>
              </div>

              {/* Password field */}
              <div className="space-y-2">
                <Label htmlFor="password">Contraseña</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Tu contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10"
                    autoComplete="current-password"
                    disabled={loading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth"
                    tabIndex={-1}
                    aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <Button
                type="submit"
                className="w-full bg-sf-blue hover:bg-sf-blue/90 text-white transition-smooth"
                disabled={loading}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Ingresando...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Ingresar <ArrowRight className="h-4 w-4" />
                  </span>
                )}
              </Button>

              {/* Register link */}
              <p className="text-sm text-center text-muted-foreground">
                No tienes cuenta?{' '}
                <Link
                  href="/registro"
                  className="text-sf-blue hover:underline font-medium transition-smooth"
                >
                  Regístrate aquí
                </Link>
              </p>
            </CardContent>
          </form>
        </Card>

        {/* ── Demo Quick Access (Controlled by environment) ── */}
        {(process.env.NODE_ENV !== 'production' || process.env.NEXT_PUBLIC_ENABLE_DEMO === 'true') && (
          <>
            <div className="flex items-center gap-3">
              <Separator className="flex-1" />
              <span className="text-xs text-muted-foreground uppercase tracking-wider">o</span>
              <Separator className="flex-1" />
            </div>

            <Card className="border-dashed border-sf-teal/40 bg-teal-50/50 dark:bg-teal-900/10 shadow-premium animate-slide-up">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold flex items-center gap-2 text-sf-teal">
                  <ShieldCheck className="h-4 w-4" />
                  Acceso rápido de demo
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {DEMO_ACCOUNTS.map((account) => {
                  const Icon = account.icon;
                  const isLoading = demoLoading === account.key;
                  return (
                    <button
                      key={account.key}
                      type="button"
                      onClick={() => handleDemoLogin(account)}
                      disabled={loading || demoLoading !== null}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl border bg-background ${account.borderHover} transition-smooth text-sm disabled:opacity-50 group`}
                    >
                      {/* Icon circle */}
                      <div
                        className={`shrink-0 w-10 h-10 rounded-lg ${account.colorClass} flex items-center justify-center transition-smooth group-hover:scale-105`}
                      >
                        {isLoading ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Icon className={`h-4 w-4 ${account.iconColor}`} />
                        )}
                      </div>

                      {/* Role + email */}
                      <div className="flex-1 text-left min-w-0">
                        <p className="font-medium truncate">Entrar como {account.label}</p>
                        <p className="text-muted-foreground text-xs truncate">{account.email}</p>
                      </div>

                      {/* Redirect badge */}
                      <Badge
                        variant="secondary"
                        className={`shrink-0 text-[10px] px-2 py-0.5 ${account.colorClass} border-0`}
                      >
                        → {account.redirectLabel}
                      </Badge>
                    </button>
                  );
                })}
              </CardContent>
            </Card>
          </>
        )}

        {/* ── Pilot Note ── */}
        <div className="flex items-center gap-2 bg-gradient-to-r from-sf-violet/5 via-sf-blue/5 to-sf-teal/5 border border-sf-violet/10 rounded-lg px-4 py-2.5">
          <Info className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
          <p className="text-[11px] leading-relaxed text-muted-foreground">Piloto MVP · Datos simulados para demo</p>
        </div>
      </div>
    </div>
  );
}
