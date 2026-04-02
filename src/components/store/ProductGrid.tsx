import ProductCard from "./ProductCard";
import type { Product } from "@/types/database";

interface ProductGridProps {
  products: Product[];
  locale: string;
}

export default function ProductGrid({ products, locale }: ProductGridProps) {
  if (products.length === 0) {
    return <EmptyState />;
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gridAutoRows: "340px",
        gap: "1px",
        background: "#0C0C0C",
      }}
      className="product-grid"
    >
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          locale={locale}
          index={index}
        />
      ))}

      <style>{`
        @media (max-width: 1024px) {
          .product-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 640px) {
          .product-grid {
            grid-template-columns: 1fr !important;
            grid-auto-rows: 420px !important;
          }
        }
        .product-card {
          animation: fadeUp 0.6s ease both;
        }
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}

function EmptyState() {
  return (
    <div
      style={{
        minHeight: "60vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "1.5rem",
        padding: "4rem 2rem",
      }}
    >
      <div
        style={{
          width: "1px",
          height: "80px",
          background: "linear-gradient(to bottom, transparent, #2A2A2A)",
        }}
      />
      <p
        style={{
          fontFamily: "var(--font-cormorant)",
          fontSize: "2.5rem",
          fontWeight: 400,
          fontStyle: "italic",
          color: "#F5F0E8",
          margin: 0,
          textAlign: "center",
        }}
      >
        Collection coming soon
      </p>
      <p
        style={{
          fontFamily: "var(--font-dm-mono)",
          fontSize: "0.7rem",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "#A89F92",
          margin: 0,
        }}
      >
        Stay tuned
      </p>
      <div
        style={{
          width: "1px",
          height: "80px",
          background: "linear-gradient(to top, transparent, #2A2A2A)",
        }}
      />
    </div>
  );
}
