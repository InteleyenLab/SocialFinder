"use client";

import Link from "next/link";
import {
  Shield, Eye, Target, Users, Lightbulb,
  ArrowRight, MapPin, TrendingUp, Heart,
  Lock, CheckCircle2, Star, Globe, Sparkles,
  Building2, Phone, Award
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const VALUES = [
  {
    icon: Shield,
    title: "Confianza",
    description: "Construimos relaciones transparentes entre compradores y vendedores, porque la confianza es la base del comercio digital.",
    color: "text-sf-blue",
    bg: "bg-blue-50 dark:bg-blue-950/30",
  },
  {
    icon: Eye,
    title: "Visibilidad",
    description: "Damos presencia digital a negocios que venden por redes sociales pero no aparecen en buscadores ni directorios.",
    color: "text-sf-violet",
    bg: "bg-violet-50 dark:bg-violet-950/30",
  },
  {
    icon: Target,
    title: "Impacto",
    description: "Cada negocio que se registra en SOCIAL FINDER es un emprendedor que recibe más clientes y crece su ingreso.",
    color: "text-sf-green",
    bg: "bg-emerald-50 dark:bg-emerald-950/30",
  },
  {
    icon: Users,
    title: "Comunidad",
    description: "Conectamos a compradores y vendedores en un ecosistema colaborativo donde todos se benefician.",
    color: "text-sf-teal",
    bg: "bg-teal-50 dark:bg-teal-950/30",
  },
  {
    icon: Lightbulb,
    title: "Innovación",
    description: "Reinventamos cómo se descubre y valida un negocio en redes sociales con herramientas como COFRE.",
    color: "text-sf-gold",
    bg: "bg-amber-50 dark:bg-amber-950/30",
  },
];

const STATS = [
  { value: "48+", label: "Negocios registrados", icon: Building2 },
  { value: "17", label: "Ciudades activas", icon: MapPin },
  { value: "85%", label: "Trust score promedio", icon: TrendingUp },
];

const TEAM_PLACEHOLDERS = [
  { name: "Fundador & CEO", role: "Estrategia y producto", icon: Star },
  { name: "Head de Tecnología", role: "Desarrollo y arquitectura", icon: Lightbulb },
  { name: "Head de Comunidad", role: "Relaciones y crecimiento", icon: Heart },
  { name: "Head de COFRE", role: "Confianza y validación", icon: Shield },
];

export default function SobreNosotrosPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 hero-gradient opacity-5" />
        <div className="container mx-auto px-4 py-16 md:py-24 relative">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4 px-4 py-1.5 text-sm">
              <MapPin className="h-3.5 w-3.5 mr-1.5" />
              Desde Cartagena, Colombia
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Sobre{" "}
              <span className="gradient-text">SOCIAL FINDER</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Organizamos y visibilizamos negocios que venden por redes sociales
              para que más compradores los descubran, comparen y contacten con
              confianza.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <Card className="border-sf-blue/20 bg-blue-50/30 dark:bg-blue-950/10">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg trust-gradient flex items-center justify-center">
                  <Target className="h-5 w-5 text-white" />
                </div>
                <h2 className="text-xl font-bold">Nuestra Misión</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Organizamos y visibilizamos negocios que venden por redes sociales
                para que más compradores los descubran, comparen y contacten con
                confianza.
              </p>
            </CardContent>
          </Card>

          <Card className="border-sf-violet/20 bg-violet-50/30 dark:bg-violet-950/10">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg tech-gradient flex items-center justify-center">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
                <h2 className="text-xl font-bold">Nuestra Visión</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Ser la plataforma de referencia en LATAM para descubrir y confiar
                en negocios que venden por redes sociales.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator className="max-w-4xl mx-auto" />

      {/* Values */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-3">Lo que nos guía</Badge>
          <h2 className="text-3xl md:text-4xl font-bold">Nuestros Valores</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {VALUES.map((value) => (
            <Card
              key={value.title}
              className="group hover:shadow-lg transition-smooth border-transparent hover:border-border"
            >
              <CardContent className="p-6">
                <div className={`w-12 h-12 rounded-xl ${value.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-smooth`}>
                  <value.icon className={`h-6 w-6 ${value.color}`} />
                </div>
                <h3 className="text-lg font-bold mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Separator className="max-w-4xl mx-auto" />

      {/* COFRE Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-5 gap-8 items-center">
            <div className="md:col-span-3 space-y-4">
              <Badge className="cofre-gradient text-white border-0 px-4 py-1.5">
                <Lock className="h-3.5 w-3.5 mr-1.5" />
                COFRE
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold">
                La herramienta de{" "}
                <span className="text-sf-teal">confianza</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                COFRE es el sistema de validación y confianza de SOCIAL FINDER.
                Verifica la identidad de los negocios, evalúa su historial y genera
                un Trust Score que permite a los compradores tomar decisiones más
                seguras.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                En su versión MVP, COFRE simula el proceso de validación para
                demostrar cómo funcionará la herramienta. Nuestro objetivo es que en
                futuras versiones ofrezca pagos protegidos y escrow activo para
                transacciones seguras.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                {["Verificación de identidad", "Trust Score", "Historial de operaciones", "Simulación MVP"].map((item) => (
                  <Badge key={item} variant="secondary" className="gap-1.5 py-1 px-3">
                    <CheckCircle2 className="h-3 w-3 text-sf-teal" />
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="md:col-span-2">
              <Card className="cofre-gradient text-white border-0 shadow-xl">
                <CardContent className="p-6 text-center">
                  <Lock className="h-16 w-16 mx-auto mb-4 opacity-90" />
                  <h3 className="text-2xl font-bold mb-2">COFRE</h3>
                  <p className="text-white/80 text-sm mb-4">
                    Compra Online con Finanzas Respaldadas y Evaluación
                  </p>
                  <div className="space-y-2">
                    {[
                      "Validación de negocio",
                      "Score de confianza",
                      "Protección al comprador",
                    ].map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 bg-white/10 rounded-md px-3 py-2"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0" />
                        <span className="text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Separator className="max-w-4xl mx-auto" />

      {/* Origin Story */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto text-center">
          <Badge variant="outline" className="mb-3">
            <Globe className="h-3.5 w-3.5 mr-1.5" />
            Nuestra Historia
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Cómo nació SOCIAL FINDER</h2>
          <Card className="text-left">
            <CardContent className="p-6 md:p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-sf-gold/10 flex items-center justify-center shrink-0">
                  <MapPin className="h-6 w-6 text-sf-gold" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Cartagena, Colombia</h3>
                  <p className="text-sm text-muted-foreground">Donde todo comenzó</p>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Nació en Cartagena, Colombia, observando cómo miles de emprendedores
                vendían por WhatsApp e Instagram sin ninguna herramienta que les
                diera visibilidad ni confianza. Veíamos negocios increíbles
                escondidos en historias de Instagram y catálogos de WhatsApp que
                solo llegaban a quienes ya conocían al vendedor.
              </p>
              <p className="text-muted-foreground leading-relaxed text-lg mt-4">
                Decidimos crear un espacio donde esos negocios tuvieran presencia,
                donde los compradores pudieran descubrirlos, compararlos y
                contactarlos con más seguridad. Así nació SOCIAL FINDER, y con él,
                COFRE, nuestra apuesta por la confianza en el comercio social.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator className="max-w-4xl mx-auto" />

      {/* Stats */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <Badge variant="outline" className="mb-3">En números</Badge>
            <h2 className="text-3xl md:text-4xl font-bold">Nuestro Impacto</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {STATS.map((stat) => (
              <Card key={stat.label} className="text-center group hover:shadow-lg transition-smooth">
                <CardContent className="p-6">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-smooth">
                    <stat.icon className="h-7 w-7 text-primary" />
                  </div>
                  <p className="text-4xl font-bold gradient-text mb-2">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Separator className="max-w-4xl mx-auto" />

      {/* Team */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <Badge variant="outline" className="mb-3">
              <Users className="h-3.5 w-3.5 mr-1.5" />
              Gente increíbil
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold">Equipo en formación</h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
              Estamos construyendo un equipo apasionado por transformar el comercio
              social en LATAM. ¿Te unes?
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_PLACEHOLDERS.map((member) => (
              <Card
                key={member.name}
                className="text-center group hover:shadow-lg transition-smooth"
              >
                <CardContent className="p-6">
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-smooth">
                    <member.icon className="h-7 w-7 text-muted-foreground" />
                  </div>
                  <h3 className="font-bold text-sm mb-1">{member.name}</h3>
                  <p className="text-xs text-muted-foreground">{member.role}</p>
                  <Badge variant="secondary" className="mt-3 text-xs">
                    Próximamente
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-16">
        <Card className="hero-gradient text-white border-0 shadow-xl overflow-hidden relative">
          <CardContent className="p-8 md:p-12 relative z-10">
            <div className="max-w-2xl mx-auto text-center">
              <Award className="h-12 w-12 mx-auto mb-4 opacity-90" />
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Sé parte de SOCIAL FINDER
              </h2>
              <p className="text-white/80 mb-8 text-lg leading-relaxed">
                Ya seas un emprendedor que quiere más visibilidad, un comprador que
                busca confianza o un inversionista que cree en el comercio social,
                hay un lugar para ti.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/invertir">
                  <Button
                    size="lg"
                    className="bg-white text-sf-blue hover:bg-white/90 font-semibold gap-2 w-full sm:w-auto"
                  >
                    Invertir en SOCIAL FINDER
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/registro">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white/30 text-white hover:bg-white/10 font-semibold gap-2 w-full sm:w-auto"
                  >
                    Registrar mi negocio
                    <Phone className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
