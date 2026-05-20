import Link from "next/link";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import type { Product } from "@/lib/types/product";
import { ProductBadge } from "@/components/product/product-badge";
import { ProductPrice } from "@/components/product/product-price";
import { WhatsappButton } from "@/components/whatsapp/whatsapp-button";
import { getWhatsappProductUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const primaryImage = product.images.find((image) => image.isPrimary);

  return (
    <Card className={cn("flex h-full flex-col overflow-hidden", className)}>
      <Link href={`/producto/${product.slug}`} className="group">
        <div className="aspect-[4/3] w-full overflow-hidden bg-muted">
          <img
            src={primaryImage?.url ?? "/placeholders/product.svg"}
            alt={primaryImage?.alt ?? product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <CardContent className="space-y-3 pt-6">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-foreground">
              {product.name}
            </h3>
            <ProductBadge available={product.available} featured={product.featured} />
          </div>
          <p className="text-sm text-muted-foreground">
            {product.description}
          </p>
          <ProductPrice variants={product.variants} />
        </CardContent>
      </Link>
      <CardFooter className="mt-auto">
        <WhatsappButton
          href={getWhatsappProductUrl(product.name)}
          label="Consultar"
          className="w-full"
        />
      </CardFooter>
    </Card>
  );
}
