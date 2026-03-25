export default function MyPrograms() {
  const programs = [
    {
      id: 1,
      title: "Learn NextJS",
      description: "Learn NextJS from scratch",
      duration: "2 weeks",
      price: "100$",
      image: "https://nextjs.org/static/media/logo.svg",
    },
    {
      id: 2,
      title: "Learn Tailwind",
      description: "Learn Tailwind from scratch",
      duration: "2 weeks",
      price: "100$",
      image:
        "https://tailwindcss.com/_next/static/media/tailwind-logo.3a5a1d6c4d3c0c9b.svg",
    },
  ];

  return (
    <div>
      <h2 className="font-bold text-4xl mb-8">Programs</h2>
      {programs.map((program) => (
        <div className="pb-10 m-2 rounded-2xl shadow bg-gray-300"  key={program.id}>
          <h3>{program.title}</h3>
        </div>
      ))}
    </div>
  );
}
