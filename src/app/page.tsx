import Image from "next/image";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/ui/card";
import { products } from "@/data/products";
import Navbar from "@/components/ui/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">Invenify</h1>
      <a href="/products" className="hover:underline">Products</a>
        <p className="text-gray-600">
          Simple Product Catalog & Inventory
        </p>
        <Button variant = "outline" size="lg">View Products</Button>
      </main>
    </div>
    </>
  );
}

