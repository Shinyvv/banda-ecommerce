"use client";

import type { Category } from "@/lib/types/category";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface CatalogFiltersProps {
  categories: Category[];
}

export function CatalogFilters({ categories }: CatalogFiltersProps) {
  return (
    <div className="grid gap-3 md:grid-cols-[2fr_1fr]">
      <Input placeholder="Buscar productos" />
      <Select>
        <SelectTrigger>
          <SelectValue placeholder="Todas las categorias" />
        </SelectTrigger>
        <SelectContent>
          {categories.map((category) => (
            <SelectItem key={category.id} value={category.id}>
              {category.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
