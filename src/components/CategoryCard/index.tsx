export default function CategoryCard() {
  return (
    <div className="bg-white rounded-2xl shadow-2xl p-2 w-58 flex flex-col gap-2 items-center pb-4">
      <Link href={`/categories/${c.id}`}>
        <h3 className="hover:underline">{c.name}</h3>
      </Link>
      <Image
        className="cursor-help"
        src={c.image}
        width={200}
        height={200}
        alt={c.name}
        unoptimized
      />
    </div>
  );
}
