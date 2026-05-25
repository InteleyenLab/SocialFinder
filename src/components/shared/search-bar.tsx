"use client";

import { useState, useMemo, useCallback } from "react";
import { Search, MapPin, Filter, X, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { CATEGORIES, CITIES } from "@/lib/types";
import type { Business } from "@/lib/types";

interface SearchBarProps {
  businesses: Business[];
  onResults: (results: Business[]) => void;
}

export function SearchBar({ businesses, onResults }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [city, setCity] = useState<string>("all");
  const [category, setCategory] = useState<string>("all");
  const [onlyCOFRE, setOnlyCOFRE] = useState(false);
  const [onlyVerified, setOnlyVerified] = useState(false);
  const [sortBy, setSortBy] = useState<string>("trust");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let results = [...businesses];

    if (query.trim()) {
      const q = query.toLowerCase();
      results = results.filter(
        (b) =>
          b.name.toLowerCase().includes(q) ||
          b.description.toLowerCase().includes(q) ||
          b.shortDescription.toLowerCase().includes(q) ||
          b.tags.some((t) => t.toLowerCase().includes(q)) ||
          b.category.toLowerCase().includes(q) ||
          b.neighborhood.toLowerCase().includes(q) ||
          b.city.toLowerCase().includes(q)
      );
    }

    if (city && city !== "all") {
      results = results.filter((b) => b.city === city);
    }

    if (category && category !== "all") {
      results = results.filter((b) => b.category === category);
    }

    if (onlyCOFRE) {
      results = results.filter((b) => b.cofreStatus === 'active' || b.cofreStatus === 'requested');
    }

    if (onlyVerified) {
      results = results.filter((b) => b.verified);
    }

    switch (sortBy) {
      case "trust":
        results.sort((a, b) => b.trustScore - a.trustScore);
        break;
      case "rating":
        results.sort((a, b) => b.rating - a.rating);
        break;
      case "reviews":
        results.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case "name":
        results.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return results;
  }, [query, city, category, onlyCOFRE, onlyVerified, sortBy, businesses]);

  const handleResults = useCallback(
    (results: Business[]) => {
      onResults(results);
    },
    [onResults]
  );

  // Call onResults when filtered changes
  useMemo(() => {
    handleResults(filtered);
  }, [filtered, handleResults]);

  const activeFilters = [
    city !== "all" ? { key: "city", label: city } : null,
    category !== "all"
      ? { key: "category", label: CATEGORIES.find((c) => c.value === category)?.label ?? category }
      : null,
    onlyCOFRE ? { key: "cofre", label: "COFRE" } : null,
    onlyVerified ? { key: "verified", label: "Verificado" } : null,
  ].filter((f): f is NonNullable<typeof f> => f !== null);

  const clearFilters = () => {
    setQuery("");
    setCity("all");
    setCategory("all");
    setOnlyCOFRE(false);
    setOnlyVerified(false);
    setSortBy("trust");
  };

  const removeFilter = (key: string) => {
    switch (key) {
      case "city":
        setCity("all");
        break;
      case "category":
        setCategory("all");
        break;
      case "cofre":
        setOnlyCOFRE(false);
        break;
      case "verified":
        setOnlyVerified(false);
        break;
    }
  };

  return (
    <div className="space-y-3">
      {/* Main search row */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar negocios, categorías, barrios..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10 h-11"
          />
        </div>
        <Select value={city} onValueChange={setCity}>
          <SelectTrigger className="w-40 h-11 hidden sm:flex">
            <MapPin className="h-4 w-4 mr-1 shrink-0" />
            <SelectValue placeholder="Ciudad" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas las ciudades</SelectItem>
            {CITIES.map((c) => (
              <SelectItem key={c} value={c}>
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button
          variant={showFilters ? "default" : "outline"}
          size="icon"
          className="h-11 w-11 shrink-0"
          onClick={() => setShowFilters(!showFilters)}
        >
          <SlidersHorizontal className="h-4 w-4" />
        </Button>
      </div>

      {/* Active filters */}
      {activeFilters.length > 0 && (
        <div className="flex items-center gap-2 flex-wrap">
          {activeFilters.map((f) => (
            <Badge key={f.key} variant="secondary" className="gap-1 text-xs">
              {f.label}
              <X
                className="h-3 w-3 cursor-pointer hover:text-destructive"
                onClick={() => removeFilter(f.key)}
              />
            </Badge>
          ))}
          <Button variant="ghost" size="sm" onClick={clearFilters} className="text-xs h-6">
            Limpiar todo
          </Button>
        </div>
      )}

      {/* Extended filters */}
      {showFilters && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-muted/50 rounded-lg border animate-in fade-in slide-in-from-top-2 duration-200">
          <div>
            <Label className="text-xs mb-1.5 block">Categoría</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Todas" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas las categorías</SelectItem>
                {CATEGORIES.map((c) => (
                  <SelectItem key={c.value} value={c.value}>
                    {c.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs mb-1.5 block">Ciudad</Label>
            <Select value={city} onValueChange={setCity}>
              <SelectTrigger>
                <SelectValue placeholder="Todas" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas las ciudades</SelectItem>
                {CITIES.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs mb-1.5 block">Ordenar por</Label>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="trust">Confianza</SelectItem>
                <SelectItem value="rating">Rating</SelectItem>
                <SelectItem value="reviews">Más reseñas</SelectItem>
                <SelectItem value="name">Nombre A-Z</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <Switch id="cofre-filter" checked={onlyCOFRE} onCheckedChange={setOnlyCOFRE} />
              <Label htmlFor="cofre-filter" className="text-sm">
                Solo COFRE
              </Label>
            </div>
            <div className="flex items-center gap-2">
              <Switch id="verified-filter" checked={onlyVerified} onCheckedChange={setOnlyVerified} />
              <Label htmlFor="verified-filter" className="text-sm">
                Solo verificados
              </Label>
            </div>
          </div>
        </div>
      )}

      {/* Results count */}
      <p className="text-sm text-muted-foreground">
        {filtered.length} negocio{filtered.length !== 1 ? "s" : ""} encontrado
        {filtered.length !== 1 ? "s" : ""}
      </p>
    </div>
  );
}
