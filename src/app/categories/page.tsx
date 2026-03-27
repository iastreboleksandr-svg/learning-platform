import Category from "@/types/Category";
import Link from "next/link";
import Image from "next/image";
import {CategoryCard } from "@/components/category-cart";

export default async function Categories() {
  const res = await fetch("https://api.escuelajs.co/api/v1/categories");
  const categories: Category[] = await res.json();

  const categoriesList = (
    <ul className="flex flex-wrap gap-3 items-center justify-center">
      {categories.map((c) => (
        <li key={c.id}>
          <CategoryCard category={c} />
        </li>
      ))}
    </ul>
  );

  return (
    <section className="bg-blue-200 min-h-screen py-6 px-4 md:px-22">
      <h2 className="text-center text-3xl text-lime-800 mb-8">Categories</h2>
      {categoriesList}
    </section>
  );
}
