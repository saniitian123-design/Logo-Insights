import StoreProductShowcase from "@/components/store-product-showcase";

export default function SareeCollections() {
  return (
    <StoreProductShowcase
      eyebrow="The Weaves"
      title="Six Yards of"
      accent="Heritage"
      categoryTerms={["saree", "sarees"]}
      limit={6}
    />
  );
}
