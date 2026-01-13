"use client";

import Title from '../../components/title/Title';
import Loading from '../../loading';
import React, { useEffect, useState } from 'react'
import Image from 'next/image';
import { fetching } from '../../../utils/fetchingimg';

export default function page() {
    const [images, setImages] = useState([])
    const [error, setError] = useState (null)
    const [loading, setLoading] = useState (true)

// async function fetching() {
//     try {
//         const response = await fetch ('https://la-taverne.ducompagnon.fr/api/images')
//         if (!response.ok){
//             throw new Error("Erreur lors du fetching");         
//         }
//         const data = await response.json()
//         console.log(data);
//         setImages(data)
        
//     } catch (error) {
//         console.error('error fetching images', error);
//         setError(error);
//     } finally{
//         setLoading(false)
//     }
// }

// useEffect(()=>{
//     fetching()
// },[])

useEffect(()=>{
    async function loading (){
        try {
            const data = await fetching();
            setImages(data);
        } catch (error) {
            setError (error.message);
        }finally{
            setLoading(false);}
    }
    loading();
},[])


    return (
        <div>
           <Title>Les images de l'api</Title>
           {/* Si chargement en cours  */}
           {loading && <Loading />}
           {/* erreur si erreur */}
           {error && <p className='text-red-500 text-center'>{error}</p>}

            {/* Affichage des images */}
           <div className='flext items-center justify-center flex-wrap gap-4'>
            {images.map((image, index)=>(
                <div key={index} className='flex flex-col justify-center items-center text-center'>
                    <Image
                    src={image.url}
                    alt={image.name}
                    width={150}
                    height={150}
                    className='h-auto w-64 rounded-lg object-cover'
                    // unoptimized={true} quand l'image vient d'une source externe non configurée dans next.config.mjs, j'utilise cecci
                    />
                    <p>{image.name} </p>

                </div>
            ) )}
           </div>
        </div>
    )
}
