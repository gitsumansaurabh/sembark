import { memo } from "react";
import { Link } from "react-router-dom";
import { Card, CardImage, CardBody } from "../../../components/ui/Card";
import { formatCurrency } from "../../../utils/formatCurrency";
import type { Product } from "../../../types";

interface ProductCardProps {
  product: Product;
}

export const ProductCard = memo(function ProductCard({
  product,
}: ProductCardProps) {
  const imageUrl = product.images[0]?.replace(/[\[\]"]/g, "") || "";

  return (
    <Link
      to={`/product/${product.id}/details`}
      className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl"
    >
      <Card className="h-full transition-shadow hover:shadow-md">
        <CardImage src={imageUrl} alt={product.title} />
        <CardBody>
          <span className="inline-block text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full mb-2">
            {product.category.name}
          </span>
          <h3 className="text-sm font-medium text-text line-clamp-2 mb-2">
            {product.title}
          </h3>
          <p className="text-base font-bold text-text">
            {formatCurrency(product.price)}
          </p>
        </CardBody>
      </Card>
    </Link>
  );
});
