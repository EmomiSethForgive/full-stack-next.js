// "use client";

// import React, { use } from 'react' ;
// import Title from '@/app/components/title/Title';
// // import page from '../api-caracters/';
// // import Card from '../../../../card/Card';

// export default function onecharacter({ params: paramsPromise }) {
// const params = use(paramsPromise);
// console.log(params);
// // const [apiCharacter, deleteapiCharacter] = use(); 
// // const [apicaracters] = use ()

// const id = params.id;
// console.log(id);


//   return (
//     <div>
//       <Title>Personnage:{id}</Title>
//      {/* <Card /> */}
//     </div>
//   )
// }



'use client';

import { useState, useEffect } from 'react';
import Title from '@/app/components/title/Title';
import Card from '@/card/Card';
import { useRouter } from 'next/navigation';
export default function OneCharacter({ params }) {
  const { id } = params;
  const router = useRouter();

  const [apiCharacter, setApiCharacter] = useState(null);
  const [loading, setLoading] = useState(true);

  async function fetchOneCharacter() {
    try {
      const res = await fetch(`https://la-taverne.ducompagnon.fr/api/personnages/${id}`);
      const data = await res.json();
      setApiCharacter(data);
    } catch (error) {
      console.error("Erreur fetch:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchOneCharacter();
  }, []);

  function deleteonechars (id) {
    const updateonechars = apiCharacter.filter((character) => character.id !== id);
    setApiCharacter (updateonechars);
    router.replace('/api-caracters');
  }

  if (loading) return <p>Chargement...</p>;
  if (!apiCharacter) return <p>Aucun personnage trouvé</p>;

  return (
    <div>
      <Title>Personnage:{id}</Title>
      {apiCharacter.map((chars) =>(
        id == chars.id &&(
            <Card key={chars.id} characters={chars} deleteCharacter={deleteonechars} />
        )
      ))}
      {/* <h1>{apiCharacter.name}</h1>
      <p>Santé : {apiCharacter.health}</p>
      <p>Magie : {apiCharacter.magic}</p>
      <p>Puissance : {apiCharacter.power}</p> */}
    </div>
  );
} 

