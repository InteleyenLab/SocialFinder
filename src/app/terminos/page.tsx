"use client";

import Link from "next/link";
import { FileText, Scale, AlertTriangle, RefreshCw, MapPin, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const SECTIONS = [
  {
    number: "1",
    title: "Aceptación de los términos",
    content: `Al acceder y utilizar SOCIAL FINDER, usted acepta estar sujeto a los presentes Términos de Servicio. Si no está de acuerdo con alguno de estos términos, le rogamos que no utilice la plataforma.

El uso continuado de la plataforma después de la publicación de modificaciones constituye la aceptación de dichos cambios.`,
  },
  {
    number: "2",
    title: "Descripción del servicio",
    content: null,
    paragraphs: [
      "SOCIAL FINDER es una plataforma de visibilidad y descubrimiento de negocios que venden a través de redes sociales (Instagram, WhatsApp, Facebook, entre otras).",
      "SOCIAL FINDER NO es una pasarela de pagos ni entidad financiera. No procesa transacciones económicas, no custodia fondos y no intermedio en la compraventa de productos o servicios entre compradores y vendedores.",
      "La plataforma funciona como un directorio inteligente que organiza, categoriza y visibiliza negocios para que los compradores puedan descubrirlos, compararlos y contactarlos directamente.",
    ],
    highlight: "SOCIAL FINDER no es una pasarela de pagos ni entidad financiera.",
  },
  {
    number: "3",
    title: "COFRE",
    content: null,
    paragraphs: [
      "COFRE es una herramienta integrada en SOCIAL FINDER diseñada para generar confianza entre compradores y vendedores. En su versión MVP actual, COFRE funciona como una simulación funcional que demuestra el flujo de validación y protección.",
      "COFRE en su versión MVP NO ofrece:",
    ],
    list: [
      "Pagos protegidos",
      "Custodia de dinero",
      "Escrow activo",
      "Garantía de reembolso",
      "Resolución de disputas financieras",
    ],
    note: "La funcionalidad de COFRE es demostrativa y no constituye un servicio financiero real. Las futuras versiones podrán incorporar estas funcionalidades sujetas a regulación y cumplimiento normativo.",
  },
  {
    number: "4",
    title: "Registro y cuentas",
    content: null,
    paragraphs: [
      "Para utilizar ciertas funcionalidades de SOCIAL FINDER, es necesario crear una cuenta. Al registrarse, usted se compromete a:",
    ],
    list: [
      "Proporcionar información veraz, actualizada y completa.",
      "Mantener la confidencialidad de sus credenciales de acceso.",
      "Notificar de inmediato cualquier uso no autorizado de su cuenta.",
      "No crear múltiples cuentas con fines fraudulentos o engañosos.",
      "No compartir sus credenciales con terceros.",
    ],
    note: "SOCIAL FINDER se reserva el derecho de suspender o eliminar cuentas que violen estos términos.",
  },
  {
    number: "5",
    title: "Contenido y responsabilidad",
    content: null,
    paragraphs: [
      "Los usuarios son los únicos responsables del contenido que publiquen en la plataforma, incluyendo descripciones de negocios, imágenes, datos de contacto y cualquier otra información.",
      "SOCIAL FINDER no garantiza la veracidad, calidad o legalidad de los negocios listados en la plataforma. Los compradores deben ejercer su propio criterio y diligencia antes de realizar cualquier transacción con un negocio listado.",
      "No nos hacemos responsables de disputas, pérdidas o daños derivados de transacciones entre compradores y vendedores realizadas fuera de la plataforma.",
    ],
  },
  {
    number: "6",
    title: "Privacidad",
    content: null,
    paragraphs: [
      "El tratamiento de datos personales se rige por nuestra Política de Privacidad, disponible en:",
    ],
    link: { href: "/privacidad", label: "Política de Privacidad" },
    note: "Al utilizar SOCIAL FINDER, usted acepta el tratamiento de sus datos conforme a dicha política.",
  },
  {
    number: "7",
    title: "Limitación de responsabilidad",
    content: null,
    paragraphs: [
      "SOCIAL FINDER se proporciona \"tal cual\" y \"según disponibilidad\". No garantizamos que la plataforma esté libre de errores, interrupciones o sea segura en todo momento.",
      "En la máxima medida permitida por la ley, SOCIAL FINDER no será responsable por daños directos, indirectos, incidentales, consecuenciales o punitivos derivados del uso o la imposibilidad de uso de la plataforma.",
      "SOCIAL FINDER no se hace responsable de las transacciones realizadas entre usuarios y terceros fuera de la plataforma.",
    ],
  },
  {
    number: "8",
    title: "Modificaciones",
    content: null,
    paragraphs: [
      "Nos reservamos el derecho de modificar estos Términos de Servicio en cualquier momento. Las modificaciones entrarán en vigor a partir de su publicación en la plataforma.",
      "Notificaremos a los usuarios sobre cambios significativos a través de un aviso visible en la plataforma o por correo electrónico cuando sea factible.",
      "El uso continuado de la plataforma después de la publicación de las modificaciones constituye la aceptación de los nuevos términos.",
    ],
  },
  {
    number: "9",
    title: "Ley aplicable",
    content: null,
    paragraphs: [
      "Estos Términos de Servicio se rigen por las leyes de la República de Colombia. Cualquier disputa que surja en relación con estos términos será sometida a la jurisdicción de los tribunales de Cartagena, Colombia.",
      "Si alguna disposición de estos términos resulta inválida o inaplicable, las disposiciones restantes continuarán en pleno vigor y efecto.",
    ],
  },
];

export default function TerminosPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 hero-gradient opacity-5" />
        <div className="container mx-auto px-4 py-16 md:py-20 relative">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4 px-4 py-1.5 text-sm">
              <FileText className="h-3.5 w-3.5 mr-1.5" />
              Documento legal
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Términos de Servicio
            </h1>
            <p className="text-muted-foreground">
              Última actualización: <span className="font-medium">Mayo 2026</span>
            </p>
          </div>
        </div>
      </section>

      {/* Important Notice */}
      <section className="container mx-auto px-4 pb-8">
        <Card className="max-w-3xl mx-auto border-sf-gold/30 bg-amber-50/50 dark:bg-amber-950/10">
          <CardContent className="p-4 md:p-6 flex gap-4">
            <AlertTriangle className="h-5 w-5 text-sf-gold shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-semibold mb-1">Importante</p>
              <p className="text-muted-foreground">
                SOCIAL FINDER es una plataforma de visibilidad y descubrimiento. No es una
                pasarela de pagos ni entidad financiera. COFRE en su versión MVP es una
                simulación funcional.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Content */}
      <section className="container mx-auto px-4 pb-16">
        <div className="max-w-3xl mx-auto space-y-8">
          {SECTIONS.map((section, index) => (
            <Card key={section.number} id={`seccion-${section.number}`} className="scroll-mt-24">
              <CardContent className="p-6 md:p-8">
                {/* Section Header */}
                <div className="flex items-start gap-3 mb-4">
                  <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-bold shrink-0">
                    {section.number}
                  </span>
                  <h2 className="text-xl font-bold pt-0.5">{section.title}</h2>
                </div>

                <Separator className="mb-4" />

                {/* Direct content */}
                {section.content && (
                  <p className="text-muted-foreground leading-relaxed whitespace-pre-line text-sm md:text-base">
                    {section.content}
                  </p>
                )}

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

                {/* Highlight box */}
                {section.highlight && (
                  <div className="mt-4 p-3 rounded-lg bg-destructive/5 border border-destructive/20">
                    <p className="text-sm font-medium text-destructive">
                      {section.highlight}
                    </p>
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
                        <span className="w-1.5 h-1.5 rounded-full bg-destructive mt-2 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}

                {/* Link */}
                {section.link && (
                  <div className="mt-4">
                    <Link
                      href={section.link.href}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                    >
                      {section.link.label}
                      <ChevronRight className="h-3.5 w-3.5" />
                    </Link>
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
              <Scale className="h-4 w-4" />
              <span>Ley aplicable: República de Colombia</span>
            </div>
            <div className="flex items-center justify-center gap-2 mb-2">
              <MapPin className="h-4 w-4" />
              <span>Jurisdicción: Cartagena, Colombia</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <RefreshCw className="h-4 w-4" />
              <span>Última actualización: Mayo 2026</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
