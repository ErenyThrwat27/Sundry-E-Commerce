// src/pages/HomePage/Home.jsx
import HeroSection from "../../components/HeroSection/HeroSection";
import ProductGrid from "../../components/Products/ProductGrid";
import { useProductStore } from "../../store/ProductStore";

export default function Home() {
  const { products, loading } = useProductStore();

  
  const featuredProducts = products.slice(4, 8);

  if (loading) {
    return <div className="text-center py-10">loading...</div>;
  }

  return (
    <>
      <HeroSection />
      <ProductGrid 
        title="Featured picks" 
        products={featuredProducts}
        showItemsCount={false}
        showViewAll={true}
      />
    </>
  );
}