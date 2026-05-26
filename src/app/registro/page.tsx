'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAppStore } from '@/stores/app-store';
import { CITIES, CATEGORIES } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import {
  Store,
  Search,
  User,
  Mail,
  Lock,
  Phone,
  MapPin,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Crown,
  Star,
  Sparkles,
  Briefcase,
  Eye,
  EyeOff,
  ShoppingBag,
  MessageCircle,
  Instagram,
} from 'lucide-react';

// ── Types ──

type AccountType = 'comprador' | 'negocio' | '';
type PlanType = 'gratis' | 'pro' | 'empresarial' | '';

interface RegistrationData {
  accountType: AccountType;
  name: string;
  email: string;
  phone: string;
  city: string;
  password: string;
  businessName: string;
  businessCategory: string;
  businessWhatsApp: string;
  businessInstagram: string;
  businessDescription: string;
  plan: PlanType;
}

const initialData: RegistrationData = {
  accountType: '',
  name: '',
  email: '',
  phone: '',
  city: '',
  password: '',
  businessName: '',
  businessCategory: '',
  businessWhatsApp: '',
  businessInstagram: '',
  businessDescription: '',
  plan: '',
};

// ── Step definitions ──

interface StepDef {
  key: string;
  label: string;
  number: number;
}

const ALL_STEPS: StepDef[] = [
  { key: 'tipo', label: 'Tipo', number: 1 },
  { key: 'datos', label: 'Datos', number: 2 },
  { key: 'negocio', label: 'Negocio', number: 3 },
  { key: 'plan', label: 'Plan', number: 4 },
  { key: 'exito', label: 'Éxito', number: 5 },
  { key: 'inicio', label: 'Inicio', number: 6 },
];

const COMPRADOR_STEPS = ALL_STEPS.filter((s) => s.key !== 'negocio');

// ── Plan details ──

const PLANS = [
  {
    id: 'gratis' as const,
    name: 'Gratis',
    price: 0,
    description: 'Para comenzar a explorar',
    features: ['Perfil de negocio', 'Hasta 3 fotos', 'Estadísticas básicas', 'Aparecer en búsquedas'],
    style: 'outline',
    accent: '',
  },
  {
    id: 'pro' as const,
    name: 'Pro',
    price: 49900,
    description: 'Para crecer con confianza',
    features: [
      'Todo lo de Gratis',
      'Hasta 15 fotos + verificación',
      'Estadísticas avanzadas',
      'COFRE protección (5/mes)',
      'Badge Verificado',
    ],
    style: 'highlighted',
    accent: 'border-sf-blue shadow-azul',
    badge: 'Recomendado',
  },
  {
    id: 'empresarial' as const,
    name: 'Empresarial',
    price: 89900,
    description: 'Para dominar tu mercado',
    features: [
      'Todo lo de Pro',
      'Fotos ilimitadas + badges premium',
      'COFRE ilimitado',
      'Asesor personalizado',
      'Promociones destacadas',
    ],
    style: 'gold',
    accent: 'border-sf-gold shadow-oro',
    badge: 'Premium',
  },
];

// ── Main Component ──

export default function RegistroPage() {
  const router = useRouter();
  const { addRegistrationLead, addDemoChange, login } = useAppStore();

  const [data, setData] = useState<RegistrationData>(initialData);
  const [currentStep, setCurrentStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [animKey, setAnimKey] = useState(0);
  const [loading, setLoading] = useState(false);
  const [completed, setCompleted] = useState(false);

  const isNegocio = data.accountType === 'negocio';
  const steps = isNegocio ? ALL_STEPS : COMPRADOR_STEPS;

  // Map logical step numbers to actual step indices
  const currentStepIndex = steps.findIndex((s) => s.number === currentStep);

  const updateField = <K extends keyof RegistrationData>(key: K, value: RegistrationData[K]) => {
    setData((prev) => ({ ...prev, [key]: value }));
  };

  const goToStep = (stepNumber: number) => {
    setCurrentStep(stepNumber);
    setAnimKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNext = () => {
    // Step 1: Validate account type
    if (currentStep === 1 && !data.accountType) {
      toast.error('Selecciona un tipo de cuenta');
      return;
    }

    // Step 2: Validate basic data
    if (currentStep === 2) {
      if (!data.name.trim()) {
        toast.error('Ingresa tu nombre completo');
        return;
      }
      if (!data.email.trim()) {
        toast.error('Ingresa tu correo electrónico');
        return;
      }
      if (!data.phone.trim()) {
        toast.error('Ingresa tu teléfono');
        return;
      }
      if (!data.city) {
        toast.error('Selecciona tu ciudad');
        return;
      }
      if (!data.password.trim()) {
        toast.error('Ingresa una contraseña');
        return;
      }
      if (data.password.length < 6) {
        toast.error('La contraseña debe tener al menos 6 caracteres');
        return;
      }
    }

    // Step 3: Validate business data (only if negocio)
    if (currentStep === 3 && isNegocio) {
      if (!data.businessName.trim()) {
        toast.error('Ingresa el nombre de tu negocio');
        return;
      }
      if (!data.businessCategory) {
        toast.error('Selecciona una categoría');
        return;
      }
    }

    // Step 4: Validate plan
    if (currentStep === 4 && !data.plan) {
      toast.error('Selecciona un plan');
      return;
    }

    // Determine next step
    if (currentStep === 1) {
      if (data.accountType === 'comprador') {
        // Skip step 3 for comprador
        goToStep(2);
      } else {
        goToStep(2);
      }
      return;
    }

    // Find next step
    const nextIndex = currentStepIndex + 1;
    if (nextIndex < steps.length) {
      const nextStepNumber = steps[nextIndex].number;

      // If moving from step 2 and account type is comprador, skip step 3
      if (currentStep === 2 && data.accountType === 'comprador') {
        goToStep(4);
        return;
      }

      // If step 5 (success) - trigger registration
      if (nextStepNumber === 5 && !completed) {
        handleRegistration();
        return;
      }

      goToStep(nextStepNumber);
    }
  };

  const handleBack = () => {
    const prevIndex = currentStepIndex - 1;
    if (prevIndex >= 0) {
      goToStep(steps[prevIndex].number);
    }
  };

  const handleRegistration = () => {
    setLoading(true);

    const registrationPayload = {
      accountType: data.accountType,
      name: data.name.trim(),
      email: data.email.trim(),
      phone: data.phone.trim(),
      city: data.city,
      ...(isNegocio
        ? {
            businessName: data.businessName.trim(),
            businessCategory: data.businessCategory,
            businessWhatsApp: data.businessWhatsApp.trim(),
            businessInstagram: data.businessInstagram.trim(),
            businessDescription: data.businessDescription.trim(),
          }
        : {}),
      plan: data.plan,
    };

    // 1. Add registration lead
    addRegistrationLead({
      type: 'business_registration',
      name: data.name.trim(),
      email: data.email.trim(),
      phone: data.phone.trim(),
      city: data.city,
      message: JSON.stringify(registrationPayload),
    });

    // 2. Add demo change
    addDemoChange({
      type: 'registration',
      ...registrationPayload,
    });

    // 3. Auto-login after a small delay
    setTimeout(() => {
      login(data.email.trim(), data.password);
      setCompleted(true);
      setLoading(false);
      goToStep(5);
      toast.success('¡Registro exitoso! Tus datos se guardaron en el panel admin demo.');
    }, 800);
  };

  // ── Step Progress Indicator ──

  const renderStepIndicator = () => {
    return (
      <div className="flex items-center justify-center gap-1 sm:gap-2 mb-6">
        {steps.map((step, index) => {
          const isActive = step.number === currentStep;
          const isCompleted = index < currentStepIndex;

          return (
            <div key={step.key} className="flex flex-col items-center gap-1">
              <div
                className={`
                  w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-xs font-semibold transition-smooth
                  ${isCompleted ? 'bg-sf-blue text-white' : ''}
                  ${isActive ? 'bg-primary text-primary-foreground ring-2 ring-primary/30' : ''}
                  ${!isActive && !isCompleted ? 'bg-muted text-muted-foreground' : ''}
                `}
              >
                {isCompleted ? (
                  <CheckCircle2 className="h-4 w-4" />
                ) : (
                  step.number
                )}
              </div>
              <span
                className={`text-[10px] sm:text-xs font-medium transition-smooth ${
                  isActive
                    ? 'text-primary'
                    : isCompleted
                      ? 'text-sf-blue'
                      : 'text-muted-foreground'
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    );
  };

  // ── Step 1: Elegir tipo de cuenta ──

  const renderStep1 = () => (
    <div key={`step1-${animKey}`} className="animate-slide-up">
      <CardHeader className="text-center pb-2">
        <CardTitle className="text-xl gradient-text">¿Qué tipo de cuenta necesitas?</CardTitle>
        <CardDescription>Elige la opción que mejor describe tu objetivo</CardDescription>
      </CardHeader>
      <CardContent className="pt-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Comprador */}
          <button
            type="button"
            onClick={() => updateField('accountType', 'comprador')}
            className={`
              relative group flex flex-col items-center gap-3 p-6 rounded-xl border-2 transition-smooth text-center
              ${
                data.accountType === 'comprador'
                  ? 'border-sf-green bg-verde-50 shadow-verde'
                  : 'border-border hover:border-sf-green/50 hover:bg-accent'
              }
            `}
          >
            {data.accountType === 'comprador' && (
              <div className="absolute top-2 right-2">
                <CheckCircle2 className="h-5 w-5 text-sf-green" />
              </div>
            )}
            <div
              className={`w-14 h-14 rounded-full flex items-center justify-center transition-smooth ${
                data.accountType === 'comprador'
                  ? 'bg-sf-green text-white'
                  : 'bg-muted text-muted-foreground group-hover:bg-sf-green/10 group-hover:text-sf-green'
              }`}
            >
              <ShoppingBag className="h-7 w-7" />
            </div>
            <div>
              <p className="font-semibold text-base">Comprador</p>
              <p className="text-sm text-muted-foreground mt-1">
                Busco negocios y productos confiables
              </p>
            </div>
          </button>

          {/* Negocio/Vendedor */}
          <button
            type="button"
            onClick={() => updateField('accountType', 'negocio')}
            className={`
              relative group flex flex-col items-center gap-3 p-6 rounded-xl border-2 transition-smooth text-center
              ${
                data.accountType === 'negocio'
                  ? 'border-sf-blue bg-azul-50 shadow-azul'
                  : 'border-border hover:border-sf-blue/50 hover:bg-accent'
              }
            `}
          >
            {data.accountType === 'negocio' && (
              <div className="absolute top-2 right-2">
                <CheckCircle2 className="h-5 w-5 text-sf-blue" />
              </div>
            )}
            <div
              className={`w-14 h-14 rounded-full flex items-center justify-center transition-smooth ${
                data.accountType === 'negocio'
                  ? 'bg-sf-blue text-white'
                  : 'bg-muted text-muted-foreground group-hover:bg-sf-blue/10 group-hover:text-sf-blue'
              }`}
            >
              <Store className="h-7 w-7" />
            </div>
            <div>
              <p className="font-semibold text-base">Negocio / Vendedor</p>
              <p className="text-sm text-muted-foreground mt-1">
                Quiero vender en SOCIAL FINDER
              </p>
            </div>
          </button>
        </div>
      </CardContent>
    </div>
  );

  // ── Step 2: Datos básicos ──

  const renderStep2 = () => (
    <div key={`step2-${animKey}`} className="animate-slide-up">
      <CardHeader className="pb-2">
        <CardTitle className="text-xl">Datos básicos</CardTitle>
        <CardDescription>Cuéntanos sobre ti para crear tu cuenta</CardDescription>
      </CardHeader>
      <CardContent className="pt-4 space-y-4">
        {/* Nombre */}
        <div className="space-y-2">
          <Label htmlFor="name">Nombre completo *</Label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="name"
              type="text"
              placeholder="Tu nombre completo"
              value={data.name}
              onChange={(e) => updateField('name', e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Email */}
        <div className="space-y-2">
          <Label htmlFor="reg-email">Correo electrónico *</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="reg-email"
              type="email"
              placeholder="tu@email.com"
              value={data.email}
              onChange={(e) => updateField('email', e.target.value)}
              className="pl-10"
              autoComplete="email"
            />
          </div>
        </div>

        {/* Teléfono */}
        <div className="space-y-2">
          <Label htmlFor="reg-phone">Teléfono *</Label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="reg-phone"
              type="tel"
              placeholder="300 123 4567"
              value={data.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Ciudad */}
        <div className="space-y-2">
          <Label htmlFor="reg-city">Ciudad *</Label>
          <Select value={data.city} onValueChange={(v) => updateField('city', v)}>
            <SelectTrigger className="w-full">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <SelectValue placeholder="Selecciona tu ciudad" />
              </div>
            </SelectTrigger>
            <SelectContent>
              {CITIES.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Contraseña */}
        <div className="space-y-2">
          <Label htmlFor="reg-password">Contraseña *</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="reg-password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Crea una contraseña (mín. 6 caracteres)"
              value={data.password}
              onChange={(e) => updateField('password', e.target.value)}
              className="pl-10 pr-10"
              autoComplete="new-password"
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
    </div>
  );

  // ── Step 3: Datos del negocio ──

  const renderStep3 = () => (
    <div key={`step3-${animKey}`} className="animate-slide-up">
      <CardHeader className="pb-2">
        <CardTitle className="text-xl flex items-center gap-2">
          <Store className="h-5 w-5 text-sf-blue" />
          Datos del negocio
        </CardTitle>
        <CardDescription>Información sobre tu negocio para que los compradores te encuentren</CardDescription>
      </CardHeader>
      <CardContent className="pt-4 space-y-4">
        {/* Nombre del negocio */}
        <div className="space-y-2">
          <Label htmlFor="business-name">Nombre del negocio *</Label>
          <div className="relative">
            <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="business-name"
              type="text"
              placeholder="Ej: Boutique Caribe"
              value={data.businessName}
              onChange={(e) => updateField('businessName', e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Categoría */}
        <div className="space-y-2">
          <Label htmlFor="business-category">Categoría *</Label>
          <Select
            value={data.businessCategory}
            onValueChange={(v) => updateField('businessCategory', v)}
          >
            <SelectTrigger className="w-full">
              <div className="flex items-center gap-2">
                <Search className="h-4 w-4 text-muted-foreground" />
                <SelectValue placeholder="Selecciona una categoría" />
              </div>
            </SelectTrigger>
            <SelectContent>
              {CATEGORIES.map((cat) => (
                <SelectItem key={cat.value} value={cat.value}>
                  {cat.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* WhatsApp del negocio */}
        <div className="space-y-2">
          <Label htmlFor="business-whatsapp">WhatsApp del negocio</Label>
          <div className="relative">
            <MessageCircle className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="business-whatsapp"
              type="tel"
              placeholder="300 123 4567"
              value={data.businessWhatsApp}
              onChange={(e) => updateField('businessWhatsApp', e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Instagram del negocio */}
        <div className="space-y-2">
          <Label htmlFor="business-instagram">Instagram del negocio</Label>
          <div className="relative">
            <Instagram className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="business-instagram"
              type="text"
              placeholder="@tu_negocio"
              value={data.businessInstagram}
              onChange={(e) => updateField('businessInstagram', e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Descripción corta */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="business-desc">Descripción corta</Label>
            <span
              className={`text-xs ${
                data.businessDescription.length > 200
                  ? 'text-destructive'
                  : 'text-muted-foreground'
              }`}
            >
              {data.businessDescription.length}/200
            </span>
          </div>
          <Textarea
            id="business-desc"
            placeholder="Describe tu negocio en pocas palabras..."
            value={data.businessDescription}
            onChange={(e) => {
              if (e.target.value.length <= 200) {
                updateField('businessDescription', e.target.value);
              }
            }}
            rows={3}
          />
        </div>
      </CardContent>
    </div>
  );

  // ── Step 4: Elegir plan ──

  const renderStep4 = () => (
    <div key={`step4-${animKey}`} className="animate-slide-up">
      <CardHeader className="text-center pb-2">
        <CardTitle className="text-xl gradient-text">Elige tu plan</CardTitle>
        <CardDescription>Selecciona el plan que mejor se adapte a tus necesidades</CardDescription>
      </CardHeader>
      <CardContent className="pt-4">
        <div className="space-y-3">
          {PLANS.map((plan) => {
            const isSelected = data.plan === plan.id;

            return (
              <button
                key={plan.id}
                type="button"
                onClick={() => updateField('plan', plan.id)}
                className={`
                  relative w-full text-left p-4 sm:p-5 rounded-xl border-2 transition-smooth
                  ${isSelected ? `${plan.accent} bg-card shadow-premium` : 'border-border hover:border-muted-foreground/30 hover:bg-accent/50'}
                  ${plan.style === 'gold' && isSelected ? 'border-sf-gold' : ''}
                `}
              >
                {/* Badge */}
                {plan.badge && (
                  <span
                    className={`absolute -top-2.5 right-4 text-[10px] font-bold px-2.5 py-0.5 rounded-full text-white ${
                      plan.id === 'pro' ? 'bg-sf-blue' : 'gold-gradient'
                    }`}
                  >
                    {plan.badge}
                  </span>
                )}

                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      {plan.id === 'gratis' && <Sparkles className="h-4 w-4 text-muted-foreground" />}
                      {plan.id === 'pro' && <Star className="h-4 w-4 text-sf-blue" />}
                      {plan.id === 'empresarial' && <Crown className="h-4 w-4 text-sf-gold" />}
                      <span className="font-semibold text-base">{plan.name}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{plan.description}</p>
                    <ul className="space-y-1">
                      {plan.features.map((feat, i) => (
                        <li key={i} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <CheckCircle2 className="h-3 w-3 shrink-0 text-sf-green" />
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-2xl font-bold">
                      {plan.price === 0 ? '$0' : formatCurrency(plan.price)}
                    </p>
                    <p className="text-xs text-muted-foreground">/mes</p>
                  </div>
                </div>

                {/* Selected indicator */}
                {isSelected && (
                  <div className="absolute top-2 left-2">
                    <CheckCircle2
                      className={`h-5 w-5 ${
                        plan.id === 'empresarial'
                          ? 'text-sf-gold'
                          : plan.id === 'pro'
                            ? 'text-sf-blue'
                            : 'text-sf-green'
                      }`}
                    />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </CardContent>
    </div>
  );

  // ── Step 5: Éxito ──

  const renderStep5 = () => (
    <div key={`step5-${animKey}`} className="animate-slide-up">
      <CardContent className="pt-8 pb-8 text-center">
        {/* Green checkmark */}
        <div className="mx-auto w-20 h-20 rounded-full bg-sf-green/10 flex items-center justify-center mb-6 animate-scale-in">
          <CheckCircle2 className="h-12 w-12 text-sf-green" />
        </div>

        <h2 className="text-2xl font-bold mb-2">¡Registro exitoso!</h2>
        <p className="text-muted-foreground mb-6">
          Tu cuenta ha sido creada en modo demo
        </p>

        {/* Summary */}
        <div className="bg-muted/50 rounded-xl p-4 text-left space-y-2 mb-6">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Tipo de cuenta</span>
            <span className="font-medium">
              {data.accountType === 'comprador' ? '🛒 Comprador' : '🏪 Negocio / Vendedor'}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Nombre</span>
            <span className="font-medium">{data.name}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Email</span>
            <span className="font-medium">{data.email}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Ciudad</span>
            <span className="font-medium">{data.city}</span>
          </div>
          {isNegocio && (
            <>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Negocio</span>
                <span className="font-medium">{data.businessName}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Plan</span>
                <span className="font-medium capitalize">
                  {data.plan === 'gratis'
                    ? 'Gratis'
                    : data.plan === 'pro'
                      ? 'Pro'
                      : 'Empresarial'}
                </span>
              </div>
            </>
          )}
        </div>

        {/* Demo MVP Notice */}
        <div className="flex items-center gap-2 justify-center p-3 rounded-lg bg-sf-teal/5 border border-sf-teal/20 text-sf-teal text-xs">
          <Sparkles className="h-4 w-4 shrink-0" />
          <span>Modo demo MVP para presentación y validación.</span>
        </div>
      </CardContent>
    </div>
  );

  // ── Step 6: CTA ──

  const renderStep6 = () => (
    <div key={`step6-${animKey}`} className="animate-slide-up">
      <CardContent className="pt-8 pb-8 flex flex-col items-center gap-4 text-center">
        <div className="w-14 h-14 rounded-full hero-gradient flex items-center justify-center mb-2">
          <Sparkles className="h-7 w-7 text-white" />
        </div>
        <h2 className="text-xl font-bold">¿Qué deseas hacer ahora?</h2>

        {/* Primary CTA */}
        {isNegocio ? (
          <Button
            onClick={() => router.push('/dashboard')}
            className="w-full bg-sf-blue hover:bg-sf-blue/90 text-white h-12 text-base"
          >
            <Store className="mr-2 h-5 w-5" />
            Ir a mi Dashboard
          </Button>
        ) : (
          <Button
            onClick={() => router.push('/explorar')}
            className="w-full bg-sf-green hover:bg-sf-green/90 text-white h-12 text-base"
          >
            <Search className="mr-2 h-5 w-5" />
            Explorar negocios
          </Button>
        )}

        {/* Secondary CTAs */}
        <Link href="/explorar" className="w-full">
          <Button variant="outline" className="w-full h-11">
            <User className="mr-2 h-4 w-4" />
            Ver mi perfil
          </Button>
        </Link>

        <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-smooth">
          También puedes ir al inicio →
        </Link>
      </CardContent>
    </div>
  );

  // ── Render current step ──

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return renderStep1();
      case 2:
        return renderStep2();
      case 3:
        return renderStep3();
      case 4:
        return renderStep4();
      case 5:
        return renderStep5();
      case 6:
        return renderStep6();
      default:
        return null;
    }
  };

  // ── Navigation buttons ──

  const renderNavButtons = () => {
    // No nav on success or CTA steps
    if (currentStep === 5 || currentStep === 6) return null;

    const showBack = currentStep > 1;
    const isLastFormStep =
      (isNegocio && currentStep === 4) || (!isNegocio && currentStep === 4);

    return (
      <div className="flex items-center gap-3 mt-4">
        {showBack && (
          <Button
            type="button"
            variant="outline"
            onClick={handleBack}
            className="flex-1 h-11"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Atrás
          </Button>
        )}
        <Button
          type="button"
          onClick={handleNext}
          disabled={loading}
          className={`${showBack ? 'flex-1' : 'w-full'} bg-sf-blue hover:bg-sf-blue/90 text-white h-11`}
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Registrando...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              {isLastFormStep ? 'Crear cuenta' : 'Continuar'}
              <ArrowRight className="h-4 w-4" />
            </span>
          )}
        </Button>
      </div>
    );
  };

  // ── Main render ──

  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-lg space-y-6">
        {/* Brand Logo */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg hero-gradient flex items-center justify-center">
              <span className="text-white font-bold text-sm">SF</span>
            </div>
            <span className="font-bold text-2xl tracking-tight">
              SOCIAL <span className="text-sf-blue">FINDER</span>
            </span>
          </Link>
          {currentStep < 5 && (
            <p className="text-muted-foreground text-sm">
              Crea tu cuenta y comienza a descubrir negocios confiables
            </p>
          )}
        </div>

        {/* Step Progress Indicator */}
        {renderStepIndicator()}

        {/* Step Content Card */}
        <Card className="shadow-premium">
          {renderCurrentStep()}
        </Card>

        {/* Navigation Buttons */}
        {renderNavButtons()}

        {/* Login link */}
        {currentStep < 5 && (
          <p className="text-sm text-muted-foreground text-center">
            Ya tienes cuenta?{' '}
            <Link href="/login" className="text-sf-blue hover:underline font-medium">
              Inicia sesión
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}
