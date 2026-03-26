import Product from "@/types/Product";
import Image from "next/image";

const ProductPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;

  const res = await fetch(`https://api.escuelajs.co/api/v1/products/${id}`);
  const product: Product = await res.json();

  return (
    <div>
      <h1>Product {id}</h1>
      <p>{product.title}</p>
      <p>{product.description}</p>
      <p>{product.price}</p>
      <Image
        src={product.images[0]}
        alt={product.title}
        width={300}
        height={400}
        unoptimized
      />
    </div>
  );
};

export default ProductPage;
