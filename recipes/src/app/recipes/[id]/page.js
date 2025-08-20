'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/library/firebase';

export default function RecipeDetailPage() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    const fetchRecipe = async () => {
      const docRef = doc(db, 'recipers', id); // Ensure 'recipers' is correct
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setRecipe({ id: docSnap.id, ...docSnap.data() });
      } else {
        console.log("No such document!");
      }
    };

    fetchRecipe();
  }, [id]);

  if (!recipe) return <div className="p-4">Loading recipe...</div>;

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-4">{recipe.title}</h1>
      {recipe.image && (
  <div className="flex justify-center">
    <img
      src={recipe.image}
      alt={recipe.title}
      className="w-full max-w-xl mb-4 rounded-lg"
    />
  </div>
)}
      <h2 className="text-xl font-semibold mt-4 mb-2">Ingredients</h2>
      <p>{recipe.ingredients}</p>

      <h2 className="text-xl font-semibold mt-4 mb-2">Instructions</h2>
      <p>{recipe.instruction}</p>

      <h2 className="text-xl font-semibold mt-4 mb-2">Description</h2>
      <p>{recipe.description}</p>
    </div>
  );
}
