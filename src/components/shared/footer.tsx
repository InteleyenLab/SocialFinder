import Link from "next/link";
import { Mail, MapPin, Instagram } from "lucide-react";

const FOOTER_LINKS = {
  plataforma: [
    { href: "/buscar", label: "Buscar Negocios" },
    { href: "/cofre", label: "COFRE" },
    { href: "/planes", label: "Planes" },
    { href: "/academia", label: "Academia" },
    { href: "/premios", label: "Premios" },
  ],
  empresa: [
    { href: "/sobre-nosotros", label: "Sobre Nosotros" },
    { href: "/roadmap", label: "Roadmap" },
    { href: "/invertir", label: "Inversión" },
    { href: "/terminos", label: "Términos" },
    { href: "/privacidad", label: "Privacidad" },
  ],
  ciudades: [
    { href: "/buscar?ciudad=Cartagena", label: "Cartagena" },
    { href: "/buscar?ciudad=Bogotá", label: "Bogotá" },
    { href: "/buscar?ciudad=Medellín", label: "Medellín" },
    { href: "/buscar?ciudad=Cali", label: "Cali" },
    { href: "/buscar?ciudad=Barranquilla", label: "Barranquilla" },
  ],
};

export function Footer() {
  return (
    <footer className="mt-auto border-t bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg hero-gradient flex items-center justify-center">
                <span className="text-white font-bold text-sm">SF</span>
              </div>
              <span className="font-bold text-lg">
                SOCIAL <span className="text-sf-blue">FINDER</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground mb-4">
              Organizamos negocios que venden por redes sociales para que los encuentres, compares y contactes con más seguridad.
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>Cartagena, Colombia 🇨🇴</span>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-sm mb-3">Plataforma</h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.plataforma.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-smooth"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm mb-3">Empresa</h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.empresa.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-smooth"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm mb-3">Ciudades</h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.ciudades.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-smooth"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © 2025-2026 SOCIAL FINDER. Todos los derechos reservados. Piloto Colombia.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-muted-foreground hover:text-foreground transition-smooth">
              <Instagram className="h-4 w-4" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-smooth">
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
