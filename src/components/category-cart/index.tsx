import { Button } from "@/components/ui/button";
import { Card, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Category from "@/types/Category";
import Link from "next/link";

interface Props {
  category: Category;
}

export function CategoryCard({ category }: Props) {
  const { id, name, image } = category;

  return (
    <Card className="relative mx-auto pt-0 w-[384px]">
      <div className="absolute inset-0 z-30 aspect-video" />
      <img
        src={image || "https://www.shutterstock.com/image-vector/label-banner-that-have-yellow-600nw-2674835533.jpg"}
        alt={name}
        className="relative z-20 aspect-video w-full object-cover"
      />
      <CardHeader>
        <CardTitle>
          <Link href={`/categories/${id}`} className="cursor-pointer">
            {name}
          </Link>
        </CardTitle>
      </CardHeader>
    </Card>
  );
}
