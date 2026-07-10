export default function PortfolioFilter({
  categories,
  active,
  setActive,
}) {
  return (
    <div className="mb-12 flex flex-wrap justify-center gap-4">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setActive(category)}
          className={`rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 ${
            active === category
              ? "bg-primary text-white shadow-lg"
              : "bg-gray-100 text-gray-700 hover:bg-primary hover:text-white"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
