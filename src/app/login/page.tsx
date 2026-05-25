'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAppStore } from '@/stores/app-store';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Store } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAppStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error('Ingresa tu correo electrónico');
      return;
    }
    if (!password.trim()) {
      toast.error('Ingresa tu contraseña');
      return;
    }

    setLoading(true);
    // Simulate a small delay for UX
    setTimeout(() => {
      const result = login(email, password);
      if (result.success) {
        toast.success('Bienvenido a SOCIAL FINDER');
        if (result.role === 'seller') {
          router.push('/dashboard');
        } else if (result.role === 'buyer') {
          router.push('/buscar');
        } else if (result.role === 'admin') {
          router.push('/admin-demo');
        }
      } else {
        toast.error('Credenciales incorrectas');
      }
      setLoading(false);
    }, 500);
  };

  const handleDemoLogin = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword('demo123');
    setLoading(true);
    setTimeout(() => {
      const result = login(demoEmail, 'demo123');
      if (result.success) {
        toast.success('Bienvenido a SOCIAL FINDER');
        if (result.role === 'seller') {
          router.push('/dashboard');
        } else if (result.role === 'buyer') {
          router.push('/buscar');
        } else if (result.role === 'admin') {
          router.push('/admin-demo');
        }
      }
      setLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        {/* Branding */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg hero-gradient flex items-center justify-center">
              <span className="text-white font-bold text-sm">SF</span>
            </div>
            <span className="font-bold text-2xl tracking-tight">
              SOCIAL <span className="text-sf-blue">FINDER</span>
            </span>
          </Link>
          <p className="text-muted-foreground text-sm">
            Ingresa a tu cuenta para continuar
          </p>
        </div>

        {/* Login Form */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-xl">Iniciar sesión</CardTitle>
            <CardDescription>
              Ingresa tus credenciales para acceder a tu cuenta
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4">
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
                  />
                </div>
              </div>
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
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-3">
              <Button
                type="submit"
                className="w-full bg-sf-blue hover:bg-sf-blue/90"
                disabled={loading}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Ingresando...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Ingresar <ArrowRight className="h-4 w-4" />
                  </span>
                )}
              </Button>
              <p className="text-sm text-muted-foreground">
                No tienes cuenta?{' '}
                <Link href="/registro" className="text-sf-blue hover:underline font-medium">
                  Regístrate aquí
                </Link>
              </p>
            </CardFooter>
          </form>
        </Card>

        {/* Demo Credentials */}
        <Card className="border-dashed border-sf-teal/50 bg-sf-teal/5">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Store className="h-4 w-4 text-sf-teal" />
              Credenciales de Demo
            </CardTitle>
            <CardDescription className="text-xs">
              Haz clic en un rol para ingresar automáticamente
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <button
              type="button"
              onClick={() => handleDemoLogin('vendedor@socialfinder.co')}
              disabled={loading}
              className="w-full flex items-center justify-between p-3 rounded-lg border bg-background hover:bg-accent transition-smooth text-sm disabled:opacity-50"
            >
              <div className="text-left">
                <p className="font-medium">Vendedor Demo</p>
                <p className="text-muted-foreground text-xs">vendedor@socialfinder.co</p>
              </div>
              <span className="text-xs bg-sf-blue/10 text-sf-blue px-2 py-1 rounded-full font-medium">
                Dashboard
              </span>
            </button>
            <button
              type="button"
              onClick={() => handleDemoLogin('comprador@socialfinder.co')}
              disabled={loading}
              className="w-full flex items-center justify-between p-3 rounded-lg border bg-background hover:bg-accent transition-smooth text-sm disabled:opacity-50"
            >
              <div className="text-left">
                <p className="font-medium">Comprador Demo</p>
                <p className="text-muted-foreground text-xs">comprador@socialfinder.co</p>
              </div>
              <span className="text-xs bg-sf-green/10 text-sf-green px-2 py-1 rounded-full font-medium">
                Buscar
              </span>
            </button>
            <button
              type="button"
              onClick={() => handleDemoLogin('admin@socialfinder.co')}
              disabled={loading}
              className="w-full flex items-center justify-between p-3 rounded-lg border bg-background hover:bg-accent transition-smooth text-sm disabled:opacity-50"
            >
              <div className="text-left">
                <p className="font-medium">Admin Demo</p>
                <p className="text-muted-foreground text-xs">admin@socialfinder.co</p>
              </div>
              <span className="text-xs bg-sf-violet/10 text-sf-violet px-2 py-1 rounded-full font-medium">
                Admin
              </span>
            </button>
            <p className="text-xs text-muted-foreground text-center pt-1">
              Contraseña: cualquier texto funciona
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
