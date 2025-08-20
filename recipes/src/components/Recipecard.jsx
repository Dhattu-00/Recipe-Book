// components/RecipeCard.js
export default function RecipeCard({ recipe }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <img src={recipe.image} alt={recipe.title} className="w-full h-48 object-cover rounded-md mb-4" />
      <h2 className="text-xl font-semibold">{recipe.title}</h2>
      <p className="text-gray-600">{recipe.description}</p>
    </div>
  );
}
