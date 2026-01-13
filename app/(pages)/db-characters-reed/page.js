'use client'

import Title from '../../components/title/Title'
import Loading from '../../loading'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-hot-toast';
// import Card from '../../../card/Card'
import Image from 'next/image';
import Link from 'next/link';

export default function () {
  const [reed_characters, setReed_characters] = useState([])
  const [loader, setLoader] = useState(true)
  const [error, setError] = useState(null)

  async function fetchapireed() {
    try {
      const response = await fetch('/api/reed-db-characters')
      if (!response.ok) {
        throw new Error("erreur du fetch");
      }
      const data = await response.json()
      console.log(data.characters);
      setReed_characters(data.characters)
    } catch (error) {
      console.error('erreur lors du fetch', error)
      setError(error)

    } finally {
      setLoader(false)
    }
  }

  useEffect(() => {
    fetchapireed()
  }, [])

  async function deletedbcharacter (id) {
    try {
      const res = await fetch("/api/delete-db-characters",{
        method:'DELETE',
        headers:{
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id })
      }
      );
      
      const data = await res.json()
     
      if (res.ok) {
        toast.success('personnage supprimé')
        fetchapireed()
      } else{
        toast.error('erreur lors de la suppresion' || data.message)
      }
       console.log(data);
      
      
    } catch (error) {
      console.error('erreur de suppression', error)
      toast.error("echec de la suppression")
    }
  }


  return (
    <div>
      <Title>Les peersonnages de l'api</Title>
      {/* si le chargement est en cours */}
      {loader && <Loading />}
      {/* erreur si erreur */}
      {error && <p className='text-red-500 text-center'>{error.message}</p>}

      <div className='flex items-center justify-center flex-wrap gap-8'>
        {reed_characters.map((one_characters) => (
          <div key={one_characters.id}>
            <Image src={one_characters.image} width={150} height={150} alt={one_characters.name}/>
            <p>{one_characters.name} </p>
            <p>{one_characters.health} </p>
            <p>{one_characters.magic} </p>
            <p>{one_characters.power} </p>
            <p>{one_characters.side_name} </p>
            <div className='flex'> 
              <Link href={`/db-characters-update/${one_characters.id}`}>
              <button className='bg-green-500 text-white p-2 rounded-md mr-2'>
              Modifier
            </button>
            </Link>
            <button className='bg-red-500 text-white p-2 rounded-md'
              onClick={() => deletedbcharacter(one_characters.id)}>
              Supprimer
            </button>
             </div>
          </div>
        ))}
      </div> 
    </div>
  )
}
