import { getProducts } from "@/lib/nexora/data";
import { AccessBadge } from "@/features/entitlements/AccessBadge";

export default async function AdminProductsPage() {
  const products = await getProducts();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black">Продукти ({products.length})</h1>
      <div className="space-y-3">
        {products.map((product) => (
          <div
            key={product.id}
            className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#19192E] p-5"
          >
            <div>
              <p className="font-bold">{product.title}</p>
              <p className="text-xs text-[#9B9BC2]">/{product.slug}</p>
            </div>
            <div className="flex items-center gap-4">
              <AccessBadge accessType={product.access_type} />
              <span className="font-bold text-[#B8F36A]">
                {product.price_uah} грн
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
