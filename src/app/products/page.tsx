import ProductCard from "@/components/ui/card";
import CategoryFilter from "@/components/CategoryFilter";
import { products } from "@/data/products";
import Navbar from "@/components/ui/Navbar";
import { useState } from "react";

export default function ProductsPage() {
  const [category, setCategory] = useState("all");

  const filteredProducts =
    category === "all"
      ? products
      : products.filter(
          (product) => product.category === category
        );
    return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold mb-6">Product Catalog</h1>

        <CategoryFilter
          selected={category}
          onChange={setCategory}
        />


        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </main>
    </>
  );
}