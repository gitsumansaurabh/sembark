import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`bg-surface rounded-2xl border border-border overflow-hidden shadow-sm
        transition-all duration-300 ease-out ${className}`}
    >
      {children}
    </div>
  );
}

interface CardImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function CardImage({ src, alt, className = "" }: CardImageProps) {
  return (
    <div
      className={`aspect-square overflow-hidden bg-gradient-to-br from-surface-alt to-surface ${className}`}
    >
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-contain p-6 transition-transform duration-500 ease-out group-hover:scale-110"
        loading="lazy"
        onError={(e) => {
          (e.target as HTMLImageElement).src =
            "https://placehold.co/400x400?text=No+Image";
        }}
      />
    </div>
  );
}

interface CardBodyProps {
  children: ReactNode;
  className?: string;
}

export function CardBody({ children, className = "" }: CardBodyProps) {
  return <div className={`p-4 ${className}`}>{children}</div>;
}
