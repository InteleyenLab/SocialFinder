import Link from "next/link";
import { Mail, MapPin, Instagram } from "lucide-react";

const FOOTER_LINKS = {
  plataforma: [
    { href: "/explorar", label: "Explorar" },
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
    { href: "/explorar?ciudad=Cartagena", label: "Cartagena" },
    { href: "/explorar?ciudad=Bogotá", label: "Bogotá" },
    { href: "/explorar?ciudad=Medellín", label: "Medellín" },
    { href: "/explorar?ciudad=Cali", label: "Cali" },
    { href: "/explorar?ciudad=Barranquilla", label: "Barranquilla" },
  ],
};

export function Footer() {
  return (
    <footer className="mt-auto border-t bg-muted/30 dark:bg-muted/10">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4 group">
              <div className="w-9 h-9 rounded-xl hero-gradient flex items-center justify-center shadow-md shadow-sf-blue/20 group-hover:shadow-lg group-hover:shadow-sf-blue/30 transition-shadow duration-300">
                <span className="text-white font-extrabold text-sm tracking-tight">SF</span>
              </div>
              <span className="font-bold text-lg tracking-tight">
                SOCIAL <span className="text-sf-blue">FINDER</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground mb-5 leading-relaxed max-w-xs">
              Organizamos negocios que venden por redes sociales para que los encuentres, compares y contactes con más seguridad.
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 text-sf-teal shrink-0" />
              <span>Cartagena, Colombia</span>
            </div>
          </div>

          {/* Plataforma */}
          <div>
            <h3 className="font-semibold text-sm mb-4 text-foreground">Plataforma</h3>
            <ul className="space-y-3">
              {FOOTER_LINKS.plataforma.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 inline-flex items-center gap-1.5"
                  >
                    {link.label}
                    {link.label === "COFRE" && (
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-sf-teal" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Empresa */}
          <div>
            <h3 className="font-semibold text-sm mb-4 text-foreground">Empresa</h3>
            <ul className="space-y-3">
              {FOOTER_LINKS.empresa.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Ciudades */}
          <div>
            <h3 className="font-semibold text-sm mb-4 text-foreground">Ciudades</h3>
            <ul className="space-y-3">
              {FOOTER_LINKS.ciudades.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-8 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; 2025-2026 SOCIAL FINDER. Todos los derechos reservados. Piloto Colombia.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com/socialfinder.co"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors duration-200 p-1"
              aria-label="Instagram de SOCIAL FINDER"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="mailto:hola@socialfinder.co"
              className="text-muted-foreground hover:text-foreground transition-colors duration-200 p-1"
              aria-label="Email de SOCIAL FINDER"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
