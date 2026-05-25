'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield, Lock, ArrowRight, CheckCircle2, Clock, AlertTriangle,
  User, Phone, DollarSign, FileText, Send, ChevronRight,
  ShieldCheck, Handshake, Eye, TrendingUp
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useAppStore } from '@/stores/app-store';
import { toast } from 'sonner';

const STEPS = [
  { id: 1, label: 'Comprador inicia', icon: User, description: 'El comprador inicia la transacción con los datos de la compra' },
  { id: 2, label: 'COFRE valida', icon: ShieldCheck, description: 'COFRE verifica la identidad y los datos de la transacción' },
  { id: 3, label: 'Vendedor confirma', icon: CheckCircle2, description: 'El vendedor confirma la disponibilidad y condiciones' },
  { id: 4, label: 'Transacción completada', icon: Lock, description: 'El pago se libera de forma segura al vendedor' },
];

const TRUST_FEATURES = [
  { icon: ShieldCheck, title: 'Verificación de identidad', description: 'Validamos la identidad de compradores y vendedores' },
  { icon: Lock, title: 'Pago protegido', description: 'El dinero se retiene hasta confirmar la entrega' },
  { icon: Eye, title: 'Transparencia total', description: 'Seguimiento en tiempo real de cada transacción' },
  { icon: Handshake, title: 'Resolución de disputas', description: 'Mediación imparcial en caso de inconvenientes' },
  { icon: TrendingUp, title: 'Reputación construida', description: 'Cada transacción exitosa mejora tu score de confianza' },
  { icon: Shield, title: 'Datos seguros', description: 'Tu información financiera nunca se comparte directamente' },
];

export default function COFREPage() {
  const { addCOFRETransaction, addCOFRELead, cofreTransactions, hydrated } = useAppStore();
  const [currentStep, setCurrentStep] = useState(0);
  const [isSimulating, setIsSimulating] = useState(false);

  // Transaction form
  const [buyerName, setBuyerName] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');

  // Lead form
  const [leadName, setLeadName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadRole, setLeadRole] = useState<'cofre_buyer' | 'cofre_seller'>('cofre_buyer');

  useEffect(() => {
    if (!hydrated) {
      useAppStore.getState().hydrate();
    }
  }, [hydrated]);

  const handleTransactionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyerName || !buyerPhone || !amount || !description) {
      toast.error('Por favor completa todos los campos');
      return;
    }

    addCOFRETransaction({
      buyerName,
      buyerPhone,
      sellerBusinessId: 'b001',
      amount: Number(amount),
      description,
      status: 'pending',
    });

    // Start simulation animation
    setIsSimulating(true);
    setCurrentStep(1);

    const stepDurations = [1500, 1500, 1500, 1500];
    let totalTime = 0;

    stepDurations.forEach((duration, index) => {
      totalTime += duration;
      setTimeout(() => {
        setCurrentStep(index + 1);
        if (index === 3) {
          setTimeout(() => {
            setIsSimulating(false);
            toast.success('Simulación completada - Transacción registrada');
          }, 800);
        }
      }, totalTime);
    });

    // Reset form
    setBuyerName('');
    setBuyerPhone('');
    setAmount('');
    setDescription('');
  };

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadName || !leadEmail) {
      toast.error('Por favor completa nombre y email');
      return;
    }

    addCOFRELead({
      type: leadRole,
      name: leadName,
      email: leadEmail,
      phone: leadPhone || undefined,
      message: leadRole === 'cofre_buyer'
        ? 'Me interesa COFRE como comprador'
        : 'Me interesa COFRE como vendedor',
    });

    toast.success('¡Gracias por tu interés! Te contactaremos pronto.');
    setLeadName('');
    setLeadEmail('');
    setLeadPhone('');
  };

  const progressValue = (currentStep / 4) * 100;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="cofre-gradient absolute inset-0 opacity-5" />
        <div className="container mx-auto px-4 py-16 md:py-24 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <Badge
              variant="secondary"
              className="mb-4 bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-300 border-teal-200 dark:border-teal-800"
            >
              <Shield className="h-3 w-3 mr-1" />
              COFRE by SOCIAL FINDER
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Compra y vende con{' '}
              <span className="text-sf-teal">confianza</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              COFRE es la herramienta aliada de SOCIAL FINDER para validar flujos de confianza en compras y ventas digitales.
              Primero vive dentro de SOCIAL FINDER; luego puede operar como herramienta independiente.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#simulador">
                <Button size="lg" className="cofre-gradient text-white hover:opacity-90 gap-2">
                  <Lock className="h-4 w-4" />
                  Probar simulador
                </Button>
              </a>
              <a href="#como-funciona">
                <Button variant="outline" size="lg" className="gap-2">
                  Cómo funciona
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* MVP Notice */}
      <section className="container mx-auto px-4 -mt-4 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          <Alert className="border-amber-300 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-800">
            <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            <AlertTitle className="text-amber-800 dark:text-amber-300 font-semibold">Version MVP</AlertTitle>
            <AlertDescription className="text-amber-700 dark:text-amber-400">
              El flujo COFRE mostrado es una simulación funcional para validación. La activación de pagos protegidos requiere integración financiera, términos legales y operación de soporte.
            </AlertDescription>
          </Alert>
        </motion.div>
      </section>

      {/* Transaction Simulator */}
      <section id="simulador" className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-3">Simulador de transacciones</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Experimenta cómo COFRE protege tus compras y ventas paso a paso
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Step Visualization */}
            <Card className="border-sf-teal/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-sf-teal">
                  <Shield className="h-5 w-5" />
                  Flujo de transacción
                </CardTitle>
                <CardDescription>Seguimiento visual del proceso COFRE</CardDescription>
              </CardHeader>
              <CardContent>
                {/* Progress Bar */}
                <div className="mb-6">
                  <div className="flex justify-between text-xs text-muted-foreground mb-2">
                    <span>Progreso</span>
                    <span>{Math.round(progressValue)}%</span>
                  </div>
                  <Progress value={progressValue} className="h-2" />
                </div>

                {/* Steps */}
                <div className="space-y-4">
                  {STEPS.map((step, index) => {
                    const StepIcon = step.icon;
                    const isActive = currentStep === index + 1;
                    const isCompleted = currentStep > index + 1;
                    const isPending = currentStep <= index;

                    return (
                      <motion.div
                        key={step.id}
                        initial={false}
                        animate={{
                          scale: isActive ? 1.02 : 1,
                          opacity: isPending && currentStep > 0 ? 0.5 : 1,
                        }}
                        transition={{ duration: 0.3 }}
                        className={`flex items-start gap-3 p-3 rounded-lg border transition-smooth ${
                          isActive
                            ? 'border-sf-teal bg-teal-50 dark:bg-teal-950/20 shadow-sm'
                            : isCompleted
                            ? 'border-green-200 bg-green-50 dark:bg-green-950/20 dark:border-green-800'
                            : 'border-border'
                        }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                            isCompleted
                              ? 'bg-green-500 text-white'
                              : isActive
                              ? 'cofre-gradient text-white'
                              : 'bg-muted text-muted-foreground'
                          }`}
                        >
                          {isCompleted ? (
                            <CheckCircle2 className="h-4 w-4" />
                          ) : (
                            <StepIcon className="h-4 w-4" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-sm">
                              {index + 1}. {step.label}
                            </span>
                            {isActive && (
                              <Badge variant="secondary" className="text-xs bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300">
                                <Clock className="h-3 w-3 mr-1" />
                                En proceso
                              </Badge>
                            )}
                            {isCompleted && (
                              <Badge variant="secondary" className="text-xs bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300">
                                <CheckCircle2 className="h-3 w-3 mr-1" />
                                Completado
                              </Badge>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground mt-0.5">{step.description}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Recent transactions */}
                {cofreTransactions.length > 0 && (
                  <div className="mt-6 pt-4 border-t">
                    <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      Transacciones registradas
                    </h4>
                    <div className="space-y-2 max-h-40 overflow-y-auto custom-scrollbar">
                      {cofreTransactions.slice(-3).reverse().map((tx) => (
                        <div key={tx.id} className="flex items-center justify-between text-xs p-2 bg-muted/50 rounded">
                          <div>
                            <span className="font-medium">{tx.buyerName}</span>
                            <span className="text-muted-foreground"> — ${tx.amount.toLocaleString()}</span>
                          </div>
                          <Badge
                            variant="secondary"
                            className={`text-xs ${
                              tx.status === 'completed'
                                ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300'
                                : tx.status === 'pending'
                                ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300'
                                : 'bg-muted text-muted-foreground'
                            }`}
                          >
                            {tx.status === 'pending' ? 'Pendiente' : tx.status === 'completed' ? 'Completada' : tx.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Transaction Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Send className="h-5 w-5 text-sf-teal" />
                  Iniciar transacción
                </CardTitle>
                <CardDescription>Completa los datos para simular una compra protegida</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleTransactionSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="buyerName" className="flex items-center gap-1">
                      <User className="h-3 w-3" /> Nombre del comprador
                    </Label>
                    <Input
                      id="buyerName"
                      placeholder="Ej: María García"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      disabled={isSimulating}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="buyerPhone" className="flex items-center gap-1">
                      <Phone className="h-3 w-3" /> Teléfono
                    </Label>
                    <Input
                      id="buyerPhone"
                      placeholder="Ej: 3001234567"
                      value={buyerPhone}
                      onChange={(e) => setBuyerPhone(e.target.value)}
                      disabled={isSimulating}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="amount" className="flex items-center gap-1">
                      <DollarSign className="h-3 w-3" /> Monto (COP)
                    </Label>
                    <Input
                      id="amount"
                      type="number"
                      placeholder="Ej: 50000"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      disabled={isSimulating}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description" className="flex items-center gap-1">
                      <FileText className="h-3 w-3" /> Descripción
                    </Label>
                    <Input
                      id="description"
                      placeholder="Ej: Plato de ceviche para 2 personas"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      disabled={isSimulating}
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full cofre-gradient text-white hover:opacity-90 gap-2"
                    disabled={isSimulating}
                  >
                    {isSimulating ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        >
                          <Shield className="h-4 w-4" />
                        </motion.div>
                        Simulando...
                      </>
                    ) : (
                      <>
                        <Lock className="h-4 w-4" />
                        Iniciar transacción COFRE
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </section>

      {/* Cómo funciona COFRE */}
      <section id="como-funciona" className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-3">Cómo funciona COFRE</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Un proceso simple y seguro que protege tanto al comprador como al vendedor
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {STEPS.map((step, index) => {
              const StepIcon = step.icon;
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.4 }}
                >
                  <Card className="h-full text-center hover:shadow-md transition-smooth">
                    <CardContent className="p-6">
                      <div className="w-14 h-14 rounded-full cofre-gradient text-white flex items-center justify-center mx-auto mb-4">
                        <StepIcon className="h-6 w-6" />
                      </div>
                      <div className="text-xs font-bold text-sf-teal mb-1">PASO {step.id}</div>
                      <h3 className="font-semibold mb-2">{step.label}</h3>
                      <p className="text-sm text-muted-foreground">{step.description}</p>
                      {index < 3 && (
                        <ChevronRight className="h-5 w-5 text-sf-teal mx-auto mt-3 hidden lg:block" />
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trust Features */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-3">Confianza construida con tecnología</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Cada función de COFRE está diseñada para crear un ecosistema de compra y venta seguro
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {TRUST_FEATURES.map((feature, index) => {
              const FeatureIcon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                >
                  <Card className="h-full hover:shadow-md transition-smooth">
                    <CardContent className="p-5">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center shrink-0">
                          <FeatureIcon className="h-5 w-5 text-sf-teal" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-sm mb-1">{feature.title}</h3>
                          <p className="text-xs text-muted-foreground">{feature.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* COFRE Leads */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-lg mx-auto"
          >
            <Card className="border-sf-teal/20">
              <CardHeader className="text-center">
                <div className="w-14 h-14 rounded-full cofre-gradient text-white flex items-center justify-center mx-auto mb-2">
                  <Handshake className="h-6 w-6" />
                </div>
                <CardTitle>Me interesa COFRE</CardTitle>
                <CardDescription>
                  Regístrate y serás de los primeros en usar COFRE cuando se lance oficialmente
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleLeadSubmit} className="space-y-4">
                  {/* Role Toggle */}
                  <div className="flex rounded-lg border overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setLeadRole('cofre_buyer')}
                      className={`flex-1 py-2.5 text-sm font-medium transition-smooth ${
                        leadRole === 'cofre_buyer'
                          ? 'cofre-gradient text-white'
                          : 'bg-muted text-muted-foreground hover:bg-muted/80'
                      }`}
                    >
                      <User className="h-4 w-4 inline mr-1" />
                      Comprador
                    </button>
                    <button
                      type="button"
                      onClick={() => setLeadRole('cofre_seller')}
                      className={`flex-1 py-2.5 text-sm font-medium transition-smooth ${
                        leadRole === 'cofre_seller'
                          ? 'cofre-gradient text-white'
                          : 'bg-muted text-muted-foreground hover:bg-muted/80'
                      }`}
                    >
                      <Shield className="h-4 w-4 inline mr-1" />
                      Vendedor
                    </button>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="leadName">Nombre completo</Label>
                    <Input
                      id="leadName"
                      placeholder="Tu nombre"
                      value={leadName}
                      onChange={(e) => setLeadName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="leadEmail">Email</Label>
                    <Input
                      id="leadEmail"
                      type="email"
                      placeholder="tu@email.com"
                      value={leadEmail}
                      onChange={(e) => setLeadEmail(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="leadPhone">Teléfono (opcional)</Label>
                    <Input
                      id="leadPhone"
                      placeholder="3001234567"
                      value={leadPhone}
                      onChange={(e) => setLeadPhone(e.target.value)}
                    />
                  </div>
                  <Button type="submit" className="w-full cofre-gradient text-white hover:opacity-90 gap-2">
                    <Send className="h-4 w-4" />
                    Quiero COFRE como {leadRole === 'cofre_buyer' ? 'comprador' : 'vendedor'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
