import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductBadge } from "@/components/product/product-badge";
import { ProductPrice } from "@/components/product/product-price";
import { ProductVariantList } from "@/components/product/product-variant-list";
import { Button } from "@/components/ui/button";
import { WhatsappButton } from "@/components/whatsapp/whatsapp-button";
import { getProductBySlug } from "@/lib/data/products";
import { getWhatsappProductUrl } from "@/lib/whatsapp";
import { CATALOG } from "@/lib/constants/routes";

interface ProductPageProps {
  params: { slug: string };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  const primaryImage = product.images.find((image) => image.isPrimary);

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-12 md:px-6">
      <div className="flex items-center justify-between">
        <Button asChild variant="outline">
          <Link href={CATALOG}>Volver al catalogo</Link>
        </Button>
        <ProductBadge available={product.available} featured={product.featured} />
      </div>
      <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
        <div className="overflow-hidden rounded-3xl border border-border bg-muted">
          <img
            src={primaryImage?.url ?? "/placeholders/product.svg"}
            alt={primaryImage?.alt ?? product.name}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="space-y-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-semibold uppercase tracking-wide">
              {product.name}
            </h1>
            <p className="text-sm text-muted-foreground">{product.description}</p>
          </div>
          <ProductPrice variants={product.variants} />
          <div className="rounded-xl border border-border bg-white p-4">
            <p className="text-sm font-semibold text-foreground">Variantes</p>
            <div className="mt-3">
              <ProductVariantList variants={product.variants} />
            </div>
          </div>
          <WhatsappButton
            href={getWhatsappProductUrl(product.name)}
            label="Consultar por WhatsApp"
          />
        </div>
      </div>
    </main>
  );
}
