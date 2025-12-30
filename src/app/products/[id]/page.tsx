import Navbar from "@/components/ui/Navbar";
import { products } from "@/data/products";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProductDetailPage(props: Props) {
  const params = await props.params;
  const product = products.find(
    (item) => item.id === params.id
  );

  if (!product) {
    return (
      <>
        <Navbar />
        <main className="max-w-4xl mx-auto px-6 py-10">
          <h1 className="text-2xl font-bold">Product not found</h1>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="max-w-4xl mx-auto px-6 py-10 space-y-4">
        <h1 className="text-3xl font-bold">{product.name}</h1>
        <p className="text-gray-600">
          Category: {product.category}
        </p>
        <p className="text-xl font-semibold">
          Rp {product.price.toLocaleString("id-ID")}
        </p>
        <p>Stock tersedia: {product.stock}</p>
      </main>
    </>
  );
}
