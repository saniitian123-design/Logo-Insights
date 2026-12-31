import StoreProductShowcase from "@/components/store-product-showcase";

export default function Handicrafts() {
  return (
    <StoreProductShowcase
      eyebrow="The Artisan Collection"
      title="Objects of"
      accent="Heritage"
      categoryTerms={["handicraft", "handicrafts", "home decor", "decor"]}
      limit={6}
    />
  );
}
