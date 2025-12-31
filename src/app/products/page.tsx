"use client";

import ProductCard from "@/components/ui/card";
import CategoryFilter from "@/components/CategoryFilter";
import { products } from "@/data/products";
import Navbar from "@/components/ui/Navbar";
import { useState } from "react";
import SearchInput from "@/components/SearchInput";

export default function ProductsPage() {
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((product) => {
    const matchCategory =
      category === "all" || product.category === category;

    const matchSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });
    return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold mb-6">Product Catalog</h1>

        <SearchInput value={search} onChange={setSearch} />

        <CategoryFilter
          selected={category}
          onChange={setCategory}
        />
       {filteredProducts.length === 0 ? (
          <p className="text-gray-500">
            Produk tidak ditemukan
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
              product={product}
            />
          ))}
        </div>
        )}
      </main>
    </>
  );
}