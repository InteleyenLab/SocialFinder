'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen, Clock, GraduationCap, MessageSquare, Camera,
  Shield, Instagram, ChevronDown, ChevronRight, Play,
  Lightbulb, TrendingUp, Store, ArrowRight, CheckCircle2,
  Star, Zap, Eye, Target, Sparkles, ArrowRightLeft,
  Smartphone, FileText, Users, ExternalLink
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { useAppStore } from '@/stores/app-store';
import { toast } from 'sonner';
import Link from 'next/link';
import { cn } from '@/lib/utils';

/* ═══════════════════════════════════════════════════════════
   ACADEMIA — Course Data (6 specific courses)
   ═══════════════════════════════════════════════════════════ */

interface CourseSection {
  id: string;
  title: string;
  duration: string;
}

interface Course {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  level: 'Principiante' | 'Intermedio';
  icon: React.ElementType;
  color: string;
  bgColor: string;
  borderColor: string;
  sections: CourseSection[];
  keyTakeaway: string;
  productLink: { label: string; href: string };
  tags: string[];
}

const COURSES: Course[] = [
  {
    id: 'c1',
    slug: 'vender-mejor-instagram',
    title: 'Vender mejor por Instagram',
    subtitle: 'De seguidores a clientes reales',
    description: 'Aprende a convertir tu perfil de Instagram en una máquina de ventas. Contenido que conecta, stories que venden y DMs que cierran.',
    duration: '45 min',
    level: 'Principiante',
    icon: Instagram,
    color: 'text-pink-600 dark:text-pink-400',
    bgColor: 'bg-pink-100 dark:bg-pink-900/30',
    borderColor: 'border-pink-200 dark:border-pink-800',
    sections: [
      { id: 's1', title: 'Perfil optimizado para vender', duration: '8 min' },
      { id: 's2', title: 'Contenido que genera confianza', duration: '10 min' },
      { id: 's3', title: 'Stories que convierten', duration: '10 min' },
      { id: 's4', title: 'De DM a venta: la conversación', duration: '10 min' },
      { id: 's5', title: 'Métricas que importan', duration: '7 min' },
    ],
    keyTakeaway: 'Tu perfil de Instagram debe ser tu vitrina digital: claro, confiable y fácil de comprar.',
    productLink: { label: 'Registrar mi negocio', href: '/registro' },
    tags: ['Instagram', 'ventas', 'contenido', 'stories'],
  },
  {
    id: 'c2',
    slug: 'responder-clientes-whatsapp',
    title: 'Responder clientes por WhatsApp',
    subtitle: 'De consulta a venta en minutos',
    description: 'Técnicas prácticas para atender, convencer y cerrar ventas por WhatsApp sin ser invasivo. Plantillas, tiempos de respuesta y cierre efectivo.',
    duration: '35 min',
    level: 'Principiante',
    icon: Smartphone,
    color: 'text-green-600 dark:text-green-400',
    bgColor: 'bg-green-100 dark:bg-green-900/30',
    borderColor: 'border-green-200 dark:border-green-800',
    sections: [
      { id: 's1', title: 'Por qué el primer mensaje importa', duration: '6 min' },
      { id: 's2', title: 'Plantillas de respuesta rápida', duration: '8 min' },
      { id: 's3', title: 'Cómo presentar tu producto', duration: '7 min' },
      { id: 's4', title: 'Cerrar la venta sin presión', duration: '8 min' },
      { id: 's5', title: 'Seguimiento que no molesta', duration: '6 min' },
    ],
    keyTakeaway: 'La velocidad y claridad de tu primera respuesta define si el cliente compra o se va.',
    productLink: { label: 'Ver negocios ejemplo', href: '/explorar' },
    tags: ['WhatsApp', 'atención', 'cierre', 'plantillas'],
  },
  {
    id: 'c3',
    slug: 'fotos-de-producto',
    title: 'Fotos de producto que venden',
    subtitle: 'Con el celular, sin estudio',
    description: 'Guía práctica para tomar fotos profesionales con tu celular. Iluminación, ángulos, edición gratuita y presentación que genera deseo de compra.',
    duration: '40 min',
    level: 'Principiante',
    icon: Camera,
    color: 'text-violet-600 dark:text-violet-400',
    bgColor: 'bg-violet-100 dark:bg-violet-900/30',
    borderColor: 'border-violet-200 dark:border-violet-800',
    sections: [
      { id: 's1', title: 'Iluminación casera que funciona', duration: '10 min' },
      { id: 's2', title: 'Ángulos que destacan tu producto', duration: '8 min' },
      { id: 's3', title: 'Fondos y contexto', duration: '7 min' },
      { id: 's4', title: 'Edición gratuita con apps', duration: '8 min' },
      { id: 's5', title: 'Galería que convence al comprador', duration: '7 min' },
    ],
    keyTakeaway: 'Una buena foto no necesita equipo caro: necesita buena luz, ángulo claro y contexto real.',
    productLink: { label: 'Mejorar mi perfil', href: '/planes' },
    tags: ['fotografía', 'celular', 'edición', 'presentación'],
  },
  {
    id: 'c4',
    slug: 'construir-confianza',
    title: 'Construir confianza digital',
    subtitle: 'El activo más valioso de tu negocio',
    description: 'Las reseñas, la verificación y la transparencia son las herramientas que convierten un visitante en comprador recurrente. Aprende a construirlas.',
    duration: '35 min',
    level: 'Intermedio',
    icon: Shield,
    color: 'text-teal-600 dark:text-teal-400',
    bgColor: 'bg-teal-100 dark:bg-teal-900/30',
    borderColor: 'border-teal-200 dark:border-teal-800',
    sections: [
      { id: 's1', title: 'Por qué la confianza importa más que el precio', duration: '7 min' },
      { id: 's2', title: 'Cómo conseguir reseñas reales', duration: '8 min' },
      { id: 's3', title: 'La verificación como ventaja competitiva', duration: '6 min' },
      { id: 's4', title: 'Transparencia que vende', duration: '7 min' },
      { id: 's5', title: 'Manejar quejas sin perder clientes', duration: '7 min' },
    ],
    keyTakeaway: 'La confianza no se compra: se construye con consistencia, transparencia y reseñas reales.',
    productLink: { label: 'Activar COFRE', href: '/cofre' },
    tags: ['confianza', 'reseñas', 'verificación', 'reputación'],
  },
  {
    id: 'c5',
    slug: 'usar-social-finder',
    title: 'Usar SOCIAL FINDER para vender más',
    subtitle: 'Saca el máximo provecho a tu perfil',
    description: 'Guía práctica para optimizar tu perfil, aparecer en más búsquedas, usar estadísticas y convertir visitantes en clientes dentro de SOCIAL FINDER.',
    duration: '30 min',
    level: 'Principiante',
    icon: Store,
    color: 'text-blue-600 dark:text-blue-400',
    bgColor: 'bg-blue-100 dark:bg-blue-900/30',
    borderColor: 'border-blue-200 dark:border-blue-800',
    sections: [
      { id: 's1', title: 'Tu perfil: la primera impresión', duration: '6 min' },
      { id: 's2', title: 'Aparecer en más búsquedas', duration: '7 min' },
      { id: 's3', title: 'Fotos y descripción que venden', duration: '6 min' },
      { id: 's4', title: 'Leer tus estadísticas', duration: '6 min' },
      { id: 's5', title: 'Mejorar tu trust score', duration: '5 min' },
    ],
    keyTakeaway: 'Un perfil completo y optimizado en SOCIAL FINDER te da visibilidad, confianza y más ventas.',
    productLink: { label: 'Ir a mi dashboard', href: '/dashboard' },
    tags: ['SOCIAL FINDER', 'perfil', 'búsquedas', 'trust score'],
  },
  {
    id: 'c6',
    slug: 'prepararse-para-cofre',
    title: 'Prepararse para COFRE',
    subtitle: 'Tu negocio listo para pagos protegidos',
    description: 'Entiende cómo funcionará COFRE, qué necesitas para activarlo y cómo prepararte hoy para que tu negocio sea de los primeros en ofrecer pagos protegidos.',
    duration: '25 min',
    level: 'Intermedio',
    icon: Shield,
    color: 'text-teal-700 dark:text-teal-300',
    bgColor: 'bg-teal-100 dark:bg-teal-900/30',
    borderColor: 'border-teal-200 dark:border-teal-800',
    sections: [
      { id: 's1', title: 'Qué es COFRE y cómo protege tu negocio', duration: '5 min' },
      { id: 's2', title: 'Requisitos para activar COFRE', duration: '5 min' },
      { id: 's3', title: 'Cómo explicar COFRE a tus clientes', duration: '5 min' },
      { id: 's4', title: 'El badge COFRE como ventaja competitiva', duration: '5 min' },
      { id: 's5', title: 'Checklist: estoy listo para COFRE', duration: '5 min' },
    ],
    keyTakeaway: 'Los negocios que se preparen ahora serán los primeros en ofrecer pagos protegidos cuando COFRE se active.',
    productLink: { label: 'Registrar interés en COFRE', href: '/cofre' },
    tags: ['COFRE', 'pagos', 'protección', 'preparación'],
  },
];

/* ═══════════════════════════════════════════════════════════
   ACADEMIA — Course Card (expandable)
   ═══════════════════════════════════════════════════════════ */

function CourseCard({ course, index }: { course: Course; index: number }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const Icon = course.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
    >
      <Card className={cn(
        'h-full transition-smooth hover:shadow-md overflow-hidden',
        isExpanded && course.borderColor
      )}>
        <CardContent className="p-5 sm:p-6">
          {/* Header */}
          <div className="flex items-start gap-4">
            <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center shrink-0', course.bgColor)}>
              <Icon className={cn('h-6 w-6', course.color)} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="secondary" className={cn('text-xs', course.bgColor, course.color)}>
                  {course.level}
                </Badge>
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {course.duration}
                </span>
              </div>
              <h3 className="font-bold text-base sm:text-lg leading-tight">{course.title}</h3>
              <p className="text-sm text-muted-foreground mt-0.5">{course.subtitle}</p>
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-muted-foreground mt-4 leading-relaxed">{course.description}</p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {course.tags.map(tag => (
              <Badge key={tag} variant="secondary" className="text-[10px]">{tag}</Badge>
            ))}
          </div>

          {/* Expand toggle */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-1.5 mt-4 text-sm font-medium text-teal-600 dark:text-teal-400 hover:underline"
          >
            {isExpanded ? 'Ocultar contenido' : 'Ver contenido del curso'}
            <ChevronDown className={cn('h-4 w-4 transition-transform duration-200', isExpanded && 'rotate-180')} />
          </button>

          {/* Expanded content */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <div className="mt-4">
                  <Separator className="mb-4" />

                  {/* Sections list */}
                  <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-teal-600" />
                    Contenido del curso
                  </h4>
                  <div className="space-y-2">
                    {course.sections.map((section, sIndex) => (
                      <div
                        key={section.id}
                        className="flex items-center gap-3 p-2.5 rounded-lg bg-muted/50 hover:bg-muted transition-smooth"
                      >
                        <div className="w-6 h-6 rounded-full bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center shrink-0">
                          <span className="text-xs font-bold text-teal-700 dark:text-teal-300">{sIndex + 1}</span>
                        </div>
                        <span className="text-sm flex-1">{section.title}</span>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {section.duration}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Key takeaway */}
                  <div className={cn('mt-4 p-3 rounded-lg border', course.bgColor, course.borderColor)}>
                    <div className="flex items-start gap-2">
                      <Lightbulb className={cn('h-4 w-4 shrink-0 mt-0.5', course.color)} />
                      <p className="text-sm font-medium">{course.keyTakeaway}</p>
                    </div>
                  </div>

                  {/* CTA to product */}
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Próximo paso:</span>
                    <Link href={course.productLink.href}>
                      <Button size="sm" className="gap-1.5 cofre-gradient text-white hover:opacity-90">
                        {course.productLink.label}
                        <ChevronRight className="h-3.5 w-3.5" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════
   ACADEMIA — Main Page Component
   ═══════════════════════════════════════════════════════════ */

export default function AcademiaPage() {
  const { addRegistrationLead } = useAppStore();

  const handleSuggestTopic = () => {
    toast.success('¡Gracias por tu sugerencia!', {
      description: 'La academia crece contigo. Evaluaremos tu tema.',
    });
  };

  return (
    <div className="min-h-screen">
      {/* ═══════════════════════════════════════════════════════
          HERO
          ═══════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 hero-gradient opacity-[0.03]" />
        <div className="container mx-auto px-4 py-16 md:py-20 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="secondary" className="mb-4 bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300 border-teal-200 dark:border-teal-800">
              <GraduationCap className="h-3 w-3 mr-1" />
              SOCIAL FINDER Academia
            </Badge>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Aprende a <span className="gradient-text-cofre">vender más</span>
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto">
              Cursos prácticos para que tu negocio digital crezca. Hechos por y para emprendedores colombianos. Cada curso te lleva al siguiente paso en SOCIAL FINDER.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          LEARNING PATH
          ═══════════════════════════════════════════════════════ */}
      <section className="container mx-auto px-4 -mt-4 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          <Card className="border-teal-200 dark:border-teal-800 bg-teal-50/50 dark:bg-teal-950/10">
            <CardContent className="p-4 sm:p-5">
              <div className="flex items-center gap-2 mb-3">
                <Target className="h-4 w-4 text-teal-600" />
                <span className="text-sm font-semibold">Ruta de aprendizaje recomendada</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {COURSES.map((course, index) => (
                  <div key={course.id} className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-white dark:bg-card border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300">
                      <span className="text-[10px] font-bold">{index + 1}</span>
                      {course.title.split(' ').slice(0, 3).join(' ')}
                    </span>
                    {index < COURSES.length - 1 && (
                      <ArrowRight className="h-3 w-3 text-teal-400 hidden sm:block" />
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          COURSE GRID
          ═══════════════════════════════════════════════════════ */}
      <section className="container mx-auto px-4 pb-16">
        <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
          {COURSES.map((course, index) => (
            <CourseCard key={course.id} course={course} index={index} />
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          WHY ACADEMY SUPPORTS THE PRODUCT
          ═══════════════════════════════════════════════════════ */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">La academia trabaja para ti</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Cada curso está diseñado para que mejores dentro de SOCIAL FINDER. No es contenido genérico: es capacitación que se traduce en más ventas.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {[
              {
                icon: TrendingUp,
                title: 'Mejor perfil = más ventas',
                description: 'Cada curso te enseña a optimizar un aspecto de tu presencia digital que se refleja directamente en tu perfil de SOCIAL FINDER.',
                color: 'text-teal-600 dark:text-teal-400',
                bg: 'bg-teal-100 dark:bg-teal-900/30',
              },
              {
                icon: Shield,
                title: 'Más confianza = más clientes',
                description: 'Los cursos de confianza y COFRE preparan tu negocio para ofrecer la protección que los compradores buscan.',
                color: 'text-blue-600 dark:text-blue-400',
                bg: 'bg-blue-100 dark:bg-blue-900/30',
              },
              {
                icon: Zap,
                title: 'Acción inmediata',
                description: 'Cada curso incluye un siguiente paso concreto dentro de SOCIAL FINDER. No solo aprendes: actúas.',
                color: 'text-amber-600 dark:text-amber-400',
                bg: 'bg-amber-100 dark:bg-amber-900/30',
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12, duration: 0.4 }}
                >
                  <Card className="h-full text-center hover:shadow-md transition-smooth">
                    <CardContent className="p-6">
                      <div className={cn('w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3', item.bg)}>
                        <Icon className={cn('h-5 w-5', item.color)} />
                      </div>
                      <h3 className="font-bold text-sm mb-2">{item.title}</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SUGGEST TOPIC CTA
          ═══════════════════════════════════════════════════════ */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-md mx-auto"
          >
            <BookOpen className="h-12 w-12 text-teal-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-3">¿Qué quieres aprender?</h2>
            <p className="text-muted-foreground mb-6">
              Sugiere temas y te los prepararemos. La academia crece contigo.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <Button
                className="cofre-gradient text-white hover:opacity-90 gap-2"
                onClick={handleSuggestTopic}
              >
                <MessageSquare className="h-4 w-4" />
                Sugerir un tema
              </Button>
              <Link href="/registro">
                <Button variant="outline" className="gap-2">
                  Registrar mi negocio
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
