'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Shield, Lock, Star, Trophy, Sprout, Diamond, Handshake, Leaf,
  ScrollText, Award, TrendingUp, Users, ChevronRight
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useAppStore } from '@/stores/app-store';
import { BUSINESSES } from '@/data/mock-data';

interface BadgeDef {
  id: string;
  emoji: string;
  name: string;
  description: string;
  color: string;
  bgColor: string;
  borderColor: string;
  criteria: string;
  icon: React.ElementType;
}

const BADGES: BadgeDef[] = [
  {
    id: 'verificado',
    emoji: '🛡️',
    name: 'Verificado',
    description: 'Negocio con identidad validada',
    color: 'text-blue-700 dark:text-blue-300',
    bgColor: 'bg-blue-100 dark:bg-blue-900/30',
    borderColor: 'border-blue-200 dark:border-blue-800',
    criteria: 'Verificación de identidad completada',
    icon: Shield,
  },
  {
    id: 'cofre-activo',
    emoji: '🔒',
    name: 'COFRE Activo',
    description: 'Usa COFRE en sus transacciones',
    color: 'text-teal-700 dark:text-teal-300',
    bgColor: 'bg-teal-100 dark:bg-teal-900/30',
    borderColor: 'border-teal-200 dark:border-teal-800',
    criteria: 'Al menos 1 transacción COFRE completada',
    icon: Lock,
  },
  {
    id: 'top-ventas',
    emoji: '⭐',
    name: 'Top Ventas',
    description: 'Más de 50 transacciones exitosas',
    color: 'text-amber-700 dark:text-amber-300',
    bgColor: 'bg-amber-100 dark:bg-amber-900/30',
    borderColor: 'border-amber-200 dark:border-amber-800',
    criteria: '50+ transacciones exitosas',
    icon: Star,
  },
  {
    id: 'excelencia',
    emoji: '🏆',
    name: 'Excelencia',
    description: 'Rating superior a 4.8',
    color: 'text-yellow-700 dark:text-yellow-300',
    bgColor: 'bg-yellow-100 dark:bg-yellow-900/30',
    borderColor: 'border-yellow-200 dark:border-yellow-800',
    criteria: 'Rating promedio ≥ 4.8',
    icon: Trophy,
  },
  {
    id: 'nuevo',
    emoji: '🌱',
    name: 'Nuevo',
    description: 'Negocio recién registrado',
    color: 'text-green-700 dark:text-green-300',
    bgColor: 'bg-green-100 dark:bg-green-900/30',
    borderColor: 'border-green-200 dark:border-green-800',
    criteria: 'Registrado hace menos de 30 días',
    icon: Sprout,
  },
  {
    id: 'premium',
    emoji: '💎',
    name: 'Empresarial',
    description: 'Suscriptor plan Empresarial',
    color: 'text-purple-700 dark:text-purple-300',
    bgColor: 'bg-purple-100 dark:bg-purple-900/30',
    borderColor: 'border-purple-200 dark:border-purple-800',
    criteria: 'Suscripción activa al plan Empresarial',
    icon: Diamond,
  },
  {
    id: 'impacto-social',
    emoji: '🤝',
    name: 'Impacto Social',
    description: 'Negocio con impacto comunitario',
    color: 'text-rose-700 dark:text-rose-300',
    bgColor: 'bg-rose-100 dark:bg-rose-900/30',
    borderColor: 'border-rose-200 dark:border-rose-800',
    criteria: 'Comunidad受益aria verificada o proyecto social activo',
    icon: Handshake,
  },
  {
    id: 'eco-friendly',
    emoji: '🌿',
    name: 'Eco-Friendly',
    description: 'Prácticas sostenibles',
    color: 'text-emerald-700 dark:text-emerald-300',
    bgColor: 'bg-emerald-100 dark:bg-emerald-900/30',
    borderColor: 'border-emerald-200 dark:border-emerald-800',
    criteria: 'Prácticas sostenibles verificadas',
    icon: Leaf,
  },
  {
    id: 'profesional',
    emoji: '📜',
    name: 'Profesional Certificado',
    description: 'Licencia profesional verificada',
    color: 'text-indigo-700 dark:text-indigo-300',
    bgColor: 'bg-indigo-100 dark:bg-indigo-900/30',
    borderColor: 'border-indigo-200 dark:border-indigo-800',
    criteria: 'Licencia o certificación profesional vigente',
    icon: ScrollText,
  },
];

// Demo user badges
const DEMO_USER_BADGES = ['verificado', 'cofre-activo', 'nuevo'];

export default function PremiosPage() {
  const { user, isLoggedIn, hydrated } = useAppStore();

  useEffect(() => {
    if (!hydrated) {
      useAppStore.getState().hydrate();
    }
  }, [hydrated]);

  // Top 5 businesses by trust score
  const leaderboard = [...BUSINESSES]
    .sort((a, b) => b.trustScore - a.trustScore)
    .slice(0, 5);

  // Map business badges to badge definitions
  const getBadgeForBusiness = (badgeName: string): BadgeDef | undefined => {
    const mapping: Record<string, string> = {
      'Verificado': 'verificado',
      'COFRE Activo': 'cofre-activo',
      'Top Ventas': 'top-ventas',
      'Profesional Certificado': 'profesional',
      'Impacto Social': 'impacto-social',
      'Eco-Friendly': 'eco-friendly',
      'Garantía': 'verificado',
      'Experiencia Local': 'excelencia',
      'Artesanal': 'impacto-social',
      'RETIE': 'profesional',
      'Más de 50 reseñas': 'excelencia',
    };
    return BADGES.find((b) => b.id === mapping[badgeName]);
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
              <Award className="h-3 w-3 mr-1" />
              Insignias y premios
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Insignias de{' '}
              <span className="gradient-text-gold">confianza</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Las insignias demuestran el compromiso y la reputación de cada negocio. Cuantas más tiene, más confianza genera.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mis insignias (logged in) */}
      {isLoggedIn && user && (
        <section className="container mx-auto px-4 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <Card className="border-amber-200 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-950/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-sf-gold" />
                  Mis insignias
                </CardTitle>
                <CardDescription>
                  Insignias que has obtenido, {user.name}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  {DEMO_USER_BADGES.map((badgeId) => {
                    const badge = BADGES.find((b) => b.id === badgeId);
                    if (!badge) return null;
                    const BadgeIcon = badge.icon;
                    return (
                      <motion.div
                        key={badge.id}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      >
                        <div
                          className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${badge.bgColor} ${badge.borderColor}`}
                        >
                          <span className="text-lg">{badge.emoji}</span>
                          <div>
                            <div className={`text-sm font-semibold ${badge.color}`}>{badge.name}</div>
                            <div className="text-xs text-muted-foreground">{badge.description}</div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
                <div className="mt-4 text-sm text-muted-foreground flex items-center gap-2">
                  <span className="font-medium">3/{BADGES.length}</span> insignias obtenidas
                  <Progress value={(3 / BADGES.length) * 100} className="h-1.5 w-24" />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </section>
      )}

      {/* All Badges */}
      <section className="container mx-auto px-4 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl font-bold mb-3">Insignias disponibles</h2>
          <p className="text-muted-foreground">Cada insignia se obtiene al cumplir criterios específicos de confianza y calidad</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {BADGES.map((badge, index) => {
            const BadgeIcon = badge.icon;
            const earned = isLoggedIn && DEMO_USER_BADGES.includes(badge.id);
            return (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.4 }}
              >
                <Card
                  className={`h-full hover:shadow-md transition-smooth ${earned ? badge.borderColor : ''}`}
                >
                  <CardContent className="p-5">
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-12 h-12 rounded-xl ${badge.bgColor} flex items-center justify-center shrink-0 text-2xl`}
                      >
                        {badge.emoji}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className={`font-semibold ${badge.color}`}>{badge.name}</h3>
                          {earned && (
                            <Badge variant="secondary" className="text-xs bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300">
                              Obtenida
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mt-0.5">{badge.description}</p>
                        <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                          <BadgeIcon className="h-3 w-3" />
                          {badge.criteria}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Leaderboard */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl font-bold mb-3">Top confianza</h2>
            <p className="text-muted-foreground">Los negocios con mayor score de confianza en SOCIAL FINDER</p>
          </motion.div>

          <div className="max-w-2xl mx-auto space-y-3">
            {leaderboard.map((business, index) => {
              const rankBadges = [Trophy, Award, Star];
              const RankIcon = index < 3 ? rankBadges[index] : Users;
              const rankColors = [
                'text-amber-500 bg-amber-100 dark:bg-amber-900/30',
                'text-slate-400 bg-slate-100 dark:bg-slate-800',
                'text-orange-600 bg-orange-100 dark:bg-orange-900/30',
              ];

              return (
                <motion.div
                  key={business.id}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                >
                  <Card className="hover:shadow-sm transition-smooth">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        {/* Rank */}
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-bold text-lg ${
                            index < 3 ? rankColors[index] : 'bg-muted text-muted-foreground'
                          }`}
                        >
                          {index < 3 ? (
                            <RankIcon className="h-5 w-5" />
                          ) : (
                            <span className="text-sm">{index + 1}</span>
                          )}
                        </div>

                        {/* Avatar */}
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-sf-teal/10 text-sf-teal font-semibold text-sm">
                            {business.name.substring(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-sm truncate">{business.name}</h3>
                            {business.cofreStatus === 'active' && (
                              <Lock className="h-3 w-3 text-sf-teal shrink-0" />
                            )}
                          </div>
                          <div className="flex items-center gap-2 mt-0.5">
                            <Badge variant="secondary" className="text-xs">
                              {business.category}
                            </Badge>
                            <span className="text-xs text-muted-foreground">{business.city}</span>
                          </div>
                        </div>

                        {/* Trust Score */}
                        <div className="text-right shrink-0">
                          <div className="text-lg font-bold text-sf-teal">{business.trustScore}</div>
                          <div className="text-xs text-muted-foreground">Score</div>
                        </div>
                      </div>

                      {/* Business badges row */}
                      <div className="flex flex-wrap gap-1.5 mt-3 ml-14">
                        {business.badges.slice(0, 4).map((badgeName) => {
                          const badgeDef = getBadgeForBusiness(badgeName);
                          return (
                            <span
                              key={badgeName}
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs ${
                                badgeDef
                                  ? `${badgeDef.bgColor} ${badgeDef.color}`
                                  : 'bg-muted text-muted-foreground'
                              }`}
                            >
                              {badgeDef ? badgeDef.emoji : '🏷️'} {badgeName}
                            </span>
                          );
                        })}
                        {business.badges.length > 4 && (
                          <span className="text-xs text-muted-foreground">
                            +{business.badges.length - 4} más
                          </span>
                        )}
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
            <TrendingUp className="h-12 w-12 text-sf-teal mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-3">Sube tu score de confianza</h2>
            <p className="text-muted-foreground mb-6">
              Cada insignia suma puntos a tu score. Mientras más confianza generes, más ventas lograrás.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href="/registro">
                <Button className="cofre-gradient text-white hover:opacity-90 gap-2">
                  <Shield className="h-4 w-4" />
                  Registrar mi negocio
                </Button>
              </a>
              <a href="/cofre">
                <Button variant="outline" className="gap-2">
                  Conocer COFRE
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
