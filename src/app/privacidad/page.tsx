"use client";

import Link from "next/link";
import {
  Shield, Eye, Database, Share2, Lock, UserCheck,
  Cookie, Mail, ChevronRight, RefreshCw, MapPin,
  AlertCircle
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const SECTIONS = [
  {
    number: "1",
    title: "Datos que recopilamos",
    icon: Database,
    color: "text-sf-blue",
    bg: "bg-blue-50 dark:bg-blue-950/30",
    paragraphs: [
      "En SOCIAL FINDER solo recopilamos los datos que usted proporciona voluntariamente al interactuar con la plataforma. Estos datos incluyen:",
    ],
    list: [
      "Nombre completo o nombre del negocio",
      "Correo electrónico",
      "Número de teléfono",
      "Ciudad de ubicación",
      "Redes sociales asociadas al negocio (Instagram, WhatsApp, Facebook)",
      "Categoría y descripción del negocio",
    ],
    note: "No recopilamos datos de manera automática sin su consentimiento. En esta versión MVP, toda la información se almacena localmente en su navegador.",
  },
  {
    number: "2",
    title: "Cómo usamos los datos",
    icon: Eye,
    color: "text-sf-violet",
    bg: "bg-violet-50 dark:bg-violet-950/30",
    paragraphs: [
      "Los datos que usted proporciona son utilizados exclusivamente para los siguientes fines:",
    ],
    list: [
      "Mostrar perfiles de negocio en la plataforma para que los compradores puedan descubrirlos.",
      "Facilitar el contacto entre compradores y vendedores.",
      "Calcular y mostrar el Trust Score (COFRE) de cada negocio.",
      "Mejorar la experiencia de uso y funcionalidades de la plataforma.",
      "Enviar comunicaciones relacionadas con el servicio (solo cuando el usuario lo autorice).",
    ],
    note: "No utilizamos sus datos para fines publicitarios no autorizados ni los vendemos a terceros.",
  },
  {
    number: "3",
    title: "Datos almacenados localmente",
    icon: Database,
    color: "text-sf-teal",
    bg: "bg-teal-50 dark:bg-teal-950/30",
    paragraphs: [
      "En esta versión MVP de SOCIAL FINDER, los datos se almacenan localmente en el navegador usando localStorage. Esto significa que:",
    ],
    list: [
      "Los datos permanecen en su dispositivo y no se envían a servidores externos.",
      "Si limpia los datos del navegador, la información almacenada se eliminará.",
      "No existe sincronización entre dispositivos en esta versión.",
      "La persistencia de los datos depende de la configuración de su navegador.",
    ],
    highlight: "Esta es una versión MVP. En futuras versiones, los datos se almacenarán de forma segura en servidores con cifrado y medidas de protección adecuadas.",
  },
  {
    number: "4",
    title: "Compartir datos",
    icon: Share2,
    color: "text-sf-green",
    bg: "bg-emerald-50 dark:bg-emerald-950/30",
    paragraphs: [
      "En la versión MVP de SOCIAL FINDER, no compartimos datos con terceros. La información que usted proporciona se utiliza únicamente dentro de la plataforma para los fines descritos anteriormente.",
      "Los datos de contacto de su negocio (teléfono, redes sociales) serán visibles para los compradores que visiten su perfil, ya que este es el propósito principal de la plataforma: facilitar el descubrimiento y contacto.",
    ],
    note: "En futuras versiones, podríamos integrar servicios de terceros para mejorar la plataforma. En tal caso, actualizaremos esta política y le notificaremos.",
  },
  {
    number: "5",
    title: "Seguridad",
    icon: Lock,
    color: "text-sf-gold",
    bg: "bg-amber-50 dark:bg-amber-950/30",
    paragraphs: [
      "Implementamos medidas básicas de protección para salvaguardar sus datos:",
    ],
    list: [
      "Almacenamiento local en el navegador (MVP) sin transmisión a servidores externos.",
      "Validación de datos de entrada para prevenir inyecciones o manipulaciones.",
      "Uso de HTTPS para la comunicación entre su navegador y la plataforma.",
      "Diseño de la arquitectura con la seguridad como principio fundamental.",
    ],
    highlight: "Al ser una versión MVP, las medidas de seguridad son básicas. No nos hacemos responsables de la pérdida de datos almacenados localmente en su navegador.",
  },
  {
    number: "6",
    title: "Derechos del usuario",
    icon: UserCheck,
    color: "text-sf-blue",
    bg: "bg-blue-50 dark:bg-blue-950/30",
    paragraphs: [
      "Usted tiene los siguientes derechos sobre sus datos personales:",
    ],
    list: [
      "Acceso: Puede consultar los datos que ha proporcionado en cualquier momento desde su perfil.",
      "Corrección: Puede actualizar o corregir sus datos cuando lo desee.",
      "Eliminación: Puede solicitar la eliminación de sus datos contactándonos directamente.",
      "Revocación: Puede retirar su consentimiento para el uso de sus datos en cualquier momento.",
    ],
    note: "Para ejercer cualquiera de estos derechos, puede contactarnos a través de hola@socialfinder.co.",
  },
  {
    number: "7",
    title: "Cookies",
    icon: Cookie,
    color: "text-sf-violet",
    bg: "bg-violet-50 dark:bg-violet-950/30",
    paragraphs: [
      "SOCIAL FINDER utiliza solo las cookies necesarias para el correcto funcionamiento de la plataforma. Estas incluyen:",
    ],
    list: [
      "Cookies de sesión: Para mantener su sesión activa mientras navega.",
      "Cookies de preferencias: Para recordar configuraciones como el tema (claro/oscuro).",
      "Cookies de localStorage: Para almacenar datos del negocio y la aplicación localmente.",
    ],
    note: "No utilizamos cookies de seguimiento, cookies publicitarias ni cookies de análisis de terceros en la versión MVP.",
  },
  {
    number: "8",
    title: "Contacto",
    icon: Mail,
    color: "text-sf-teal",
    bg: "bg-teal-50 dark:bg-teal-950/30",
    paragraphs: [
      "Si tiene preguntas, inquietudes o solicitudes relacionadas con esta Política de Privacidad, puede contactarnos a través de:",
    ],
    contactInfo: {
      email: "hola@socialfinder.co",
      location: "Cartagena, Colombia",
    },
    note: "Responderemos a sus solicitudes en un plazo máximo de 15 días hábiles, conforme a la legislación colombiana sobre protección de datos personales (Ley 1581 de 2012).",
  },
];

export default function PrivacidadPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 hero-gradient opacity-5" />
        <div className="container mx-auto px-4 py-16 md:py-20 relative">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4 px-4 py-1.5 text-sm">
              <Shield className="h-3.5 w-3.5 mr-1.5" />
              Documento legal
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Política de Privacidad
            </h1>
            <p className="text-muted-foreground">
              Última actualización: <span className="font-medium">Mayo 2026</span>
            </p>
          </div>
        </div>
      </section>

      {/* Important Notice */}
      <section className="container mx-auto px-4 pb-8">
        <Card className="max-w-3xl mx-auto border-sf-teal/30 bg-teal-50/50 dark:bg-teal-950/10">
          <CardContent className="p-4 md:p-6 flex gap-4">
            <AlertCircle className="h-5 w-5 text-sf-teal shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-semibold mb-1">Nota sobre la versión MVP</p>
              <p className="text-muted-foreground">
                Esta política aplica a la versión MVP de SOCIAL FINDER. Los datos se
                almacenan localmente en su navegador y no se comparten con terceros.
                La política se actualizará conforme la plataforma evolucione.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Content */}
      <section className="container mx-auto px-4 pb-16">
        <div className="max-w-3xl mx-auto space-y-8">
          {SECTIONS.map((section) => (
            <Card key={section.number} id={`seccion-${section.number}`} className="scroll-mt-24">
              <CardContent className="p-6 md:p-8">
                {/* Section Header */}
                <div className="flex items-start gap-3 mb-4">
                  <div className={`w-8 h-8 rounded-lg ${section.bg} flex items-center justify-center shrink-0`}>
                    <section.icon className={`h-4 w-4 ${section.color}`} />
                  </div>
                  <div className="flex-1">
                    <span className="text-xs text-muted-foreground font-medium">
                      Sección {section.number}
                    </span>
                    <h2 className="text-xl font-bold">{section.title}</h2>
                  </div>
                </div>

                <Separator className="mb-4" />

                {/* Paragraphs */}
                {section.paragraphs && (
                  <div className="space-y-3">
                    {section.paragraphs.map((paragraph, i) => (
                      <p
                        key={i}
                        className="text-muted-foreground leading-relaxed text-sm md:text-base"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                )}

                {/* List */}
                {section.list && (
                  <ul className="mt-4 space-y-2">
                    {section.list.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm md:text-base text-muted-foreground"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}

                {/* Highlight */}
                {section.highlight && (
                  <div className="mt-4 p-3 rounded-lg bg-sf-teal/5 border border-sf-teal/20">
                    <p className="text-sm text-muted-foreground">
                      {section.highlight}
                    </p>
                  </div>
                )}

                {/* Contact info */}
                {section.contactInfo && (
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Mail className="h-4 w-4 text-primary shrink-0" />
                      <a
                        href={`mailto:${section.contactInfo.email}`}
                        className="text-primary hover:underline"
                      >
                        {section.contactInfo.email}
                      </a>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4 shrink-0" />
                      <span>{section.contactInfo.location}</span>
                    </div>
                  </div>
                )}

                {/* Note */}
                {section.note && (
                  <div className="mt-4 p-3 rounded-lg bg-muted/50">
                    <p className="text-sm text-muted-foreground italic">
                      {section.note}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}

          {/* Footer info */}
          <div className="text-center text-sm text-muted-foreground pt-4">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Shield className="h-4 w-4" />
              <span>Conforme a la Ley 1581 de 2012 (Colombia)</span>
            </div>
            <div className="flex items-center justify-center gap-2 mb-2">
              <MapPin className="h-4 w-4" />
              <span>Cartagena, Colombia</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <RefreshCw className="h-4 w-4" />
              <span>Última actualización: Mayo 2026</span>
            </div>
          </div>

          {/* Related links */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="/terminos">
              <Badge
                variant="outline"
                className="px-4 py-2 text-sm cursor-pointer hover:bg-accent transition-smooth gap-1.5"
              >
                Ver Términos de Servicio
                <ChevronRight className="h-3.5 w-3.5" />
              </Badge>
            </Link>
            <Link href="/sobre-nosotros">
              <Badge
                variant="outline"
                className="px-4 py-2 text-sm cursor-pointer hover:bg-accent transition-smooth gap-1.5"
              >
                Sobre Nosotros
                <ChevronRight className="h-3.5 w-3.5" />
              </Badge>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
