import StoreProductShowcase from "@/components/store-product-showcase";

export default function JewellerySection() {
  return (
    <StoreProductShowcase
      eyebrow="Adornments"
      title="The"
      accent="Royal Vault"
      categoryTerms={["jewellery", "jewelry"]}
      limit={6}
    />
  );
}
