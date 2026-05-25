'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen, Clock, GraduationCap, MessageSquare, Camera, DollarSign,
  ShoppingBag, Shield, Instagram, ChevronRight, Play, Star,
  Lightbulb, TrendingUp, Users
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';

const CATEGORIES = [
  { id: 'marketing', label: 'Marketing Digital', icon: TrendingUp },
  { id: 'whatsapp', label: 'Ventas por WhatsApp', icon: MessageSquare },
  { id: 'fotografia', label: 'Fotografía de Productos', icon: Camera },
  { id: 'precios', label: 'Precios y Rentabilidad', icon: DollarSign },
  { id: 'cofre', label: 'COFRE y Confianza', icon: Shield },
];

interface Course {
  id: string;
  title: string;
  description: string;
  duration: string;
  level: 'Principiante' | 'Intermedio' | 'Avanzado';
  category: string;
  icon: React.ElementType;
}

const COURSES: Course[] = [
  // Marketing Digital
  {
    id: 'c1',
    title: 'Instagram para negocios locales',
    description: 'Aprende a crear contenido que conecte con tu audiencia local, usar historias de forma efectiva y convertir seguidores en clientes.',
    duration: '45 min',
    level: 'Principiante',
    category: 'marketing',
    icon: Instagram,
  },
  {
    id: 'c2',
    title: 'Tu primera tienda online',
    description: 'Guía paso a paso para montar tu tienda digital: desde elegir la plataforma hasta recibir tu primer pago por internet.',
    duration: '1 hora',
    level: 'Principiante',
    category: 'marketing',
    icon: ShoppingBag,
  },
  {
    id: 'c3',
    title: 'Estrategias de contenido que venden',
    description: 'Domina la creación de contenido auténtico para redes sociales que genere engagement y convierta en ventas reales.',
    duration: '50 min',
    level: 'Intermedio',
    category: 'marketing',
    icon: Lightbulb,
  },
  // Ventas por WhatsApp
  {
    id: 'c4',
    title: 'Cómo vender por WhatsApp sin ser spam',
    description: 'Técnicas para iniciar conversaciones, presentar productos y cerrar ventas por WhatsApp de forma natural y profesional.',
    duration: '35 min',
    level: 'Principiante',
    category: 'whatsapp',
    icon: MessageSquare,
  },
  {
    id: 'c5',
    title: 'Catálogos y listas de precios en WhatsApp',
    description: 'Organiza tus productos y servicios con catálogos atractivos y listas de precios claras que faciliten la decisión de compra.',
    duration: '25 min',
    level: 'Principiante',
    category: 'whatsapp',
    icon: ShoppingBag,
  },
  // Fotografía de Productos
  {
    id: 'c6',
    title: 'Fotos que venden: guía para celular',
    description: 'Aprende a tomar fotos profesionales de tus productos usando solo tu celular. Iluminación, ángulos y edición básica.',
    duration: '40 min',
    level: 'Principiante',
    category: 'fotografia',
    icon: Camera,
  },
  {
    id: 'c7',
    title: 'Edición de fotos para redes sociales',
    description: 'Herramientas gratuitas y técnicas de edición para que tus fotos destaquen en Instagram, WhatsApp y otras plataformas.',
    duration: '30 min',
    level: 'Intermedio',
    category: 'fotografia',
    icon: Star,
  },
  // Precios y Rentabilidad
  {
    id: 'c8',
    title: 'Precios rentables para emprendedores',
    description: 'Calcula costos, márgenes y precios que te permitan crecer. Evita los errores más comunes al fijar precios.',
    duration: '50 min',
    level: 'Intermedio',
    category: 'precios',
    icon: DollarSign,
  },
  {
    id: 'c9',
    title: 'Finanzas básicas para tu negocio',
    description: 'Control de gastos, flujo de caja y herramientas simples para llevar las cuentas de tu emprendimiento sin ser contador.',
    duration: '45 min',
    level: 'Principiante',
    category: 'precios',
    icon: TrendingUp,
  },
  // COFRE y Confianza
  {
    id: 'c10',
    title: 'COFRE: cómo generar confianza',
    description: 'Entiende cómo COFRE protege tus transacciones, qué significa el badge de confianza y cómo aprovecharlo para vender más.',
    duration: '30 min',
    level: 'Principiante',
    category: 'cofre',
    icon: Shield,
  },
  {
    id: 'c11',
    title: 'Construye tu reputación digital',
    description: 'Estrategias para acumular reseñas positivas, manejar comentarios difíciles y posicionar tu negocio como confiable.',
    duration: '35 min',
    level: 'Intermedio',
    category: 'cofre',
    icon: Users,
  },
];

const LEVEL_COLORS: Record<string, string> = {
  Principiante: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
  Intermedio: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
  Avanzado: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
};

export default function AcademiaPage() {
  const [activeCategory, setActiveCategory] = useState('marketing');

  const filteredCourses = COURSES.filter((c) => c.category === activeCategory);

  const handleViewContent = (courseTitle: string) => {
    toast.info('Próximamente - MVP en validación', {
      description: `El contenido "${courseTitle}" estará disponible próximamente.`,
    });
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-4 py-16 md:py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="secondary" className="mb-4">
              <GraduationCap className="h-3 w-3 mr-1" />
              SOCIAL FINDER Academia
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Aprende a{' '}
              <span className="text-sf-teal">vender más</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Cursos prácticos y gratuitos para que tu negocio digital crezca. Hechos por y para emprendedores colombianos.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="container mx-auto px-4 -mt-4 mb-8">
        <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
          {[
            { label: 'Cursos', value: COURSES.length.toString(), icon: BookOpen },
            { label: 'Categorías', value: CATEGORIES.length.toString(), icon: Lightbulb },
            { label: '100% Gratis', value: '✓', icon: Star },
          ].map((stat) => (
            <div key={stat.label} className="text-center p-3 rounded-lg bg-muted/50">
              <stat.icon className="h-4 w-4 mx-auto mb-1 text-sf-teal" />
              <div className="text-xl font-bold">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Course Categories & Cards */}
      <section className="container mx-auto px-4 pb-16">
        <Tabs value={activeCategory} onValueChange={setActiveCategory}>
          <div className="flex justify-center mb-8">
            <TabsList className="flex flex-wrap h-auto gap-1 p-1">
              {CATEGORIES.map((cat) => {
                const CatIcon = cat.icon;
                return (
                  <TabsTrigger
                    key={cat.id}
                    value={cat.id}
                    className="gap-1.5 text-xs sm:text-sm data-[state=active]:bg-sf-teal data-[state=active]:text-white"
                  >
                    <CatIcon className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{cat.label}</span>
                    <span className="sm:hidden">{cat.label.split(' ')[0]}</span>
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </div>

          {CATEGORIES.map((cat) => (
            <TabsContent key={cat.id} value={cat.id}>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto"
              >
                {COURSES.filter((c) => c.category === cat.id).map((course, index) => {
                  const CourseIcon = course.icon;
                  return (
                    <motion.div
                      key={course.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.4 }}
                    >
                      <Card className="h-full flex flex-col hover:shadow-md transition-smooth">
                        <CardHeader className="pb-3">
                          <div className="flex items-start justify-between mb-2">
                            <div className="w-10 h-10 rounded-lg bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center">
                              <CourseIcon className="h-5 w-5 text-sf-teal" />
                            </div>
                            <Badge
                              variant="secondary"
                              className={`text-xs ${LEVEL_COLORS[course.level]}`}
                            >
                              {course.level}
                            </Badge>
                          </div>
                          <CardTitle className="text-base leading-snug">{course.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="flex-1 flex flex-col">
                          <CardDescription className="flex-1 mb-4">
                            {course.description}
                          </CardDescription>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Clock className="h-3 w-3" />
                              {course.duration}
                            </div>
                            <Button
                              size="sm"
                              variant="outline"
                              className="gap-1 text-sf-teal border-sf-teal/30 hover:bg-teal-50 dark:hover:bg-teal-950/20"
                              onClick={() => handleViewContent(course.title)}
                            >
                              <Play className="h-3 w-3" />
                              Ver contenido
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>
      </section>

      {/* All Courses List */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl font-bold mb-3">Todos los cursos</h2>
            <p className="text-muted-foreground">Explora todo nuestro catálogo de aprendizaje</p>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-3">
            {COURSES.map((course, index) => {
              const CourseIcon = course.icon;
              const categoryLabel = CATEGORIES.find((c) => c.id === course.category)?.label || course.category;
              return (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                >
                  <Card
                    className="hover:shadow-sm transition-smooth cursor-pointer"
                    onClick={() => handleViewContent(course.title)}
                  >
                    <CardContent className="p-4 flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center shrink-0">
                        <CourseIcon className="h-5 w-5 text-sf-teal" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-sm truncate">{course.title}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="secondary" className="text-xs">
                            {categoryLabel}
                          </Badge>
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {course.duration}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Badge
                          variant="secondary"
                          className={`text-xs ${LEVEL_COLORS[course.level]}`}
                        >
                          {course.level}
                        </Badge>
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-md mx-auto"
          >
            <BookOpen className="h-12 w-12 text-sf-teal mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-3">¿Qué quieres aprender?</h2>
            <p className="text-muted-foreground mb-6">
              Sugiere temas y te los prepararemos. La academia crece contigo.
            </p>
            <Button
              className="cofre-gradient text-white hover:opacity-90 gap-2"
              onClick={() =>
                toast.info('Próximamente - MVP en validación', {
                  description: 'Podrás sugerir temas próximamente.',
                })
              }
            >
              <MessageSquare className="h-4 w-4" />
              Sugerir un tema
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
