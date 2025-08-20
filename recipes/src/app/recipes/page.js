'use client';

import { useEffect, useState } from 'react';
import { db } from '@/library/firebase'; // adjust path
import { collection, getDocs } from 'firebase/firestore';
import Link from 'next/link';

export default function RecipesPage() {
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState('');
  const [searchTerm, setSearchTerm] = useState('');


  useEffect(() => {
    const fetchRecipes = async () => {
      const querySnapshot = await getDocs(collection(db, 'recipers')); // Make sure this matches your collection name
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setRecipes(data);
    };

    fetchRecipes();
  }, []);

  const filtered = recipes.filter(recipe =>
    recipe.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">All Recipes</h1>
      <input
        type="text"
        placeholder="Search recipes..."
        className="border px-4 py-2 rounded-lg w-full max-w-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      
<div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
{filtered.map((recipe) => (
      <a href={`/recipes/${recipe.id}`} key={recipe.id}>
        <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
          <h2 className="text-xl font-bold mb-2">{recipe.title}</h2>
        {recipe.image && (
          <img
            src={recipe.image}
            alt={recipe.title}
            className="w-full h-48 object-cover rounded-xl mb-4"
          />
        )}
        <h2 className="text-xl font-semibold mb-1">{recipe.title}</h2>
        <p className="text-sm text-gray-600">{recipe.ingredients?.slice(0, 100)}...</p>
        <p className="text-sm text-gray-400">{recipe.instruction?.slice(0, 100)}...</p>
      </div>
    </a>
  ))}
</div>
    </div>
  );
}
