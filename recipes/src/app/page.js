export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-white">
      <section className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        
        {/* Text content */}
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-6 leading-tight">
            Discover Delicious <span className="text-green-600">Recipes</span>
          </h1>
          <p className="text-gray-600 text-lg mb-6">
            Explore a world of cooking inspiration. Find new dishes, save your favorites, and cook like a pro.
          </p>
          <a
            href="/recipes"
            className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg shadow transition"
          >
            Explore Recipes
          </a>
        </div>

        {/* Image */}
        <div className="hidden md:block">
          <img
            src="https://i.pinimg.com/1200x/b2/24/ba/b224bae0222627f98fb20ae546fe9c85.jpg"
            alt="Cooking"
            className="rounded-2xl shadow-lg w-full h-auto object-cover"
          />
        </div>
      </section>
    </main>
  );
}
