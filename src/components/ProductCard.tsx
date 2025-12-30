import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Product } from "@/data/products";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  return (
    <Link href={`/products/${product.id}`}>
      <Card className="hover:shadow-lg transition cursor-pointer">
        <CardHeader>
          <CardTitle>{product.name}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p className="text-sm text-gray-600">
            Category: {product.category}
          </p>
          <p className="font-semibold">
            Rp {product.price.toLocaleString("id-ID")}
          </p>
          <p className="text-sm">
            Stock: {product.stock}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}
