import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { storeApi, formatStorePrice, type StoreProduct } from "@/store/api";
import { useStoreCart } from "@/store/cart-context";

type Props = {
  title: string;
  accent: string;
  eyebrow: string;
  categoryTerms: string[];
  limit?: number;
};

export default function StoreProductShowcase({ title, accent, eyebrow, categoryTerms, limit = 6 }: Props) {
  const [products, setProducts] = useState<StoreProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [addingId, setAddingId] = useState<number | null>(null);
  const [notice, setNotice] = useState("");
  const { add } = useStoreCart();

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([storeApi.getProducts(), storeApi.getCategories()])
      .then(([items, categories]) => {
        const terms = categoryTerms.map(term => term.toLowerCase());
        const matchedIds = new Set(categories.filter(category =>
          terms.some(term => category.name.toLowerCase().includes(term) || category.slug.toLowerCase().includes(term))
        ).map(category => category.id));
        const filtered = matchedIds.size
          ? items.filter(product => product.categories?.some(category => matchedIds.has(category.id)))
          : [];
        if (active) setProducts(filtered.slice(0, limit));
      })
      .catch(e => { if (active) setError(e instanceof Error ? e.message : "The live collection is temporarily unavailable."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [categoryTerms.join("|"), limit]);

  async function addToBag(product: StoreProduct) {
    setAddingId(product.id);
    setNotice("");
    try {
      await add(product.id);
      setNotice(product.name + " added to your bag.");
    } catch (e) {
      setNotice(e instanceof Error ? e.message : "Could not add this item. Please try again.");
    } finally {
      setAddingId(null);
    }
  }

  return (
    <section className="py-24 bg-background border-t border-border">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-primary uppercase tracking-[0.3em] text-xs mb-4">{eyebrow}</p>
            <h2 className="font-serif text-4xl md:text-5xl">{title} <span className="italic gold-text-gradient">{accent}</span></h2>
            <p className="text-muted-foreground mt-4">Live products, current prices and availability from the DIVYORA store.</p>
          </div>
          <Link href="/shop" className="text-primary uppercase tracking-widest text-xs border-b border-primary/40 pb-2">Shop the collection</Link>
        </div>

        {notice && <p role="status" className="mb-5 text-sm text-primary">{notice}</p>}
        {loading ? <p className="py-12 text-center text-muted-foreground">Loading live products…</p>
          : error ? <div className="border border-primary/30 p-6 text-sm text-muted-foreground">{error} <Link href="/shop" className="text-primary underline">Open the store</Link></div>
          : products.length === 0 ? <div className="border border-border p-6 text-sm text-muted-foreground">No published products in this category yet. Add real products and assign them to the matching WooCommerce category to show them here. <Link href="/shop" className="text-primary underline">Browse all live products</Link></div>
          : <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <motion.article key={product.id} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }} className="group">
                <Link href={product.permalink || "/shop"} className="block">
                  <div className="aspect-[4/5] overflow-hidden bg-card border border-border relative">
                    {product.images?.[0]?.src
                      ? <img src={product.images[0].src} alt={product.images[0].alt || product.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      : <div className="w-full h-full flex items-center justify-center text-muted-foreground">DIVYORA</div>}
                    {!product.is_in_stock && <span className="absolute top-3 left-3 bg-background/90 text-foreground px-3 py-1 text-[10px] uppercase tracking-widest">Out of stock</span>}
                  </div>
                </Link>
                <div className="pt-4">
                  <h3 className="font-serif text-xl">{product.name}</h3>
                  <p className="text-primary mt-1">{formatStorePrice(product.prices)}</p>
                  <button type="button" disabled={!product.is_in_stock || addingId === product.id} onClick={() => void addToBag(product)} className="mt-4 w-full border border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground disabled:opacity-40 px-4 py-3 uppercase tracking-widest text-xs transition-colors">
                    <span className="inline-flex items-center justify-center gap-2"><ShoppingBag className="w-4 h-4" />{addingId === product.id ? "Adding…" : product.is_in_stock ? "Add to bag" : "Unavailable"}</span>
                  </button>
                </div>
              </motion.article>
            ))}
          </div>}
      </div>
    </section>
  );
}
