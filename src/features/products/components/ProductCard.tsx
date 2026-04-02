import { memo } from "react";
import { Link } from "react-router-dom";
import { Card, CardBody } from "../../../components/ui/Card";
import { formatCurrency } from "../../../utils/formatCurrency";
import { getProductImages } from "../../../utils/imageUrl";
import type { Product } from "../../../types";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export const ProductCard = memo(function ProductCard({
  product,
  index = 0,
}: ProductCardProps) {
  const imageUrl = getProductImages(product.images, product.category.image)[0];

  return (
    <Link
      to={`/product/${product.id}/details`}
      className="block group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-2xl animate-fade-in-up"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <Card className="h-full hover:shadow-lg hover:-translate-y-1">
        <div className="aspect-square overflow-hidden bg-gradient-to-br from-surface-alt to-surface relative">
          <img
            src={imageUrl}
            alt={product.title}
            className="h-full w-full object-contain p-6 transition-transform duration-500 ease-out group-hover:scale-110"
            loading="lazy"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                "https://placehold.co/400x400?text=No+Image";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        <CardBody className="space-y-2">
          <span className="inline-block text-xs font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-full">
            {product.category.name}
          </span>
          <h3 className="text-sm font-semibold text-text line-clamp-2 group-hover:text-primary transition-colors duration-200">
            {product.title}
          </h3>
          <p className="text-lg font-bold text-text">
            {formatCurrency(product.price)}
          </p>
        </CardBody>
      </Card>
    </Link>
  );
});
