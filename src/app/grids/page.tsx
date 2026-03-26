export default function Grids() {
  return (
    <div>
      <h2> Grids </h2>
      <div className="bg-pink-400 p-3 grid grid-cols-6 gap-2">
        <div className="bg-amber-50 col-span-3 min-h-10">1</div>
        <div className="bg-amber-50 col-span-3 min-h-10">2</div>
        <div className="bg-amber-700 col-span-4 min-h-10">3</div>
        <div className="bg-amber-700 col-span-2 min-h-10">4</div>
        <div className="bg-blue-600 col-start-3 col-span-3 min-h-10">5</div>
      </div>

      <div className="w-32 sm:w-74 md:w-100 bg-emerald-400">A</div>

      <div className="bg-pink-400 grid grid-cols-4 gap-2 p-3">
        <div className="col-span-4 bg-amber-50 md:col-span-3">1</div>
        <div className="col-span-4 bg-amber-50 md:col-span-1">2</div>
        <div>3</div>
      </div>
    </div>
  );
}
