'use client';

import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { SearchX, TrendingUp, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { SearchBar } from '@/components/shared/search-bar';
import { BusinessCard } from '@/components/shared/business-card';
import { BUSINESSES } from '@/data/mock-data';
import { CATEGORIES, type Category } from '@/lib/types';
import type { Business } from '@/lib/types';

/* ───────── Animation helpers ───────── */
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function BuscarPage() {
  const [results, setResults] = useState<Business[]>(BUSINESSES);
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');

  const handleResults = useCallback((filtered: Business[]) => {
    setResults(filtered);
  }, []);

  const displayedResults = selectedCategory === 'all'
    ? results
    : results.filter(b => b.category === selectedCategory);

  const handleCategoryClick = (cat: Category | 'all') => {
    setSelectedCategory(cat);
  };

  const clearCategory = () => {
    setSelectedCategory('all');
  };

  return (
    <div className="container mx-auto px-4 py-6 md:py-10">
      {/* Page Header */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="mb-8"
      >
        <h1 className="text-2xl md:text-3xl font-bold mb-2">Buscar Negocios</h1>
        <p className="text-muted-foreground">
          Encuentra negocios verificados que venden por redes sociales en toda Colombia
        </p>
      </motion.div>

      {/* Search Bar */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="mb-6"
      >
        <SearchBar businesses={BUSINESSES} onResults={handleResults} />
      </motion.div>

      {/* Category Filter Chips */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="mb-8"
      >
        <div className="flex items-center gap-2 mb-3">
          <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium text-muted-foreground">Filtrar por categoría</span>
          {selectedCategory !== 'all' && (
            <Button variant="ghost" size="sm" onClick={clearCategory} className="h-6 text-xs ml-2">
              Limpiar
            </Button>
          )}
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar">
          <Badge
            variant={selectedCategory === 'all' ? 'default' : 'outline'}
            className={`shrink-0 cursor-pointer px-3 py-1.5 text-sm transition-smooth ${
              selectedCategory === 'all'
                ? 'bg-sf-blue hover:bg-sf-blue/90'
                : 'hover:bg-sf-blue/5 hover:border-sf-blue/30'
            }`}
            onClick={() => handleCategoryClick('all')}
          >
            Todas
          </Badge>
          {CATEGORIES.map((cat) => (
            <Badge
              key={cat.value}
              variant={selectedCategory === cat.value ? 'default' : 'outline'}
              className={`shrink-0 cursor-pointer px-3 py-1.5 text-sm transition-smooth ${
                selectedCategory === cat.value
                  ? 'bg-sf-blue hover:bg-sf-blue/90'
                  : 'hover:bg-sf-blue/5 hover:border-sf-blue/30'
              }`}
              onClick={() => handleCategoryClick(cat.value)}
            >
              {cat.label}
            </Badge>
          ))}
        </div>
      </motion.div>

      {/* Results Count */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-muted-foreground">
          {displayedResults.length} negocio{displayedResults.length !== 1 ? 's' : ''} encontrado{displayedResults.length !== 1 ? 's' : ''}
          {selectedCategory !== 'all' && (
            <span>
              {' '}en <span className="font-medium text-foreground">{CATEGORIES.find(c => c.value === selectedCategory)?.label}</span>
            </span>
          )}
        </p>
        {displayedResults.length > 0 && (
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <TrendingUp className="h-3 w-3" />
            Ordenados por confianza
          </div>
        )}
      </div>

      {/* Results Grid */}
      {displayedResults.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedResults.map((business, i) => (
            <motion.div
              key={business.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: Math.min(i * 0.05, 0.3) }}
            >
              <BusinessCard business={business} />
            </motion.div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center py-16 md:py-24"
        >
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
            <SearchX className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold mb-1">No encontramos resultados</h3>
          <p className="text-muted-foreground text-center max-w-md mb-6">
            Intenta con otros filtros o términos de búsqueda. También puedes explorar todas las categorías.
          </p>
          <Button
            variant="outline"
            onClick={() => {
              setSelectedCategory('all');
              setResults(BUSINESSES);
            }}
            className="gap-2"
          >
            Ver todos los negocios
          </Button>
        </motion.div>
      )}
    </div>
  );
}
