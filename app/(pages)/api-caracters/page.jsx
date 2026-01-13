'use client';

import Title from '../../components/title/Title';
import Loading from '../../loading';
import React from 'react';
import { useEffect, useState } from 'react';
import Card from '../../../card/Card';

export default function page() {

    const [apicaracters, setApicaracters] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    async function fetchApicaracters() {
        try {
            const res = await fetch('https://la-taverne.ducompagnon.fr/api/personnages')
            if (!res.ok) {
                throw new Error("erreur lors du fetching");
            }
            const data = await res.json()
            console.log(data);
            setApicaracters(data)


        } catch (error) {
            console.error("Erreur lors de la récupération des personnages :", error);
            setError(error)
        } finally {
            setLoading(false)
        }
    }
    useEffect(() => {
        fetchApicaracters()
    }, [])


    function deleteapiCharacter(id) {
        const updatedCharacters = apicaracters.filter((character) => character.id !== id);
        setApicaracters(updatedCharacters);
    }
    return (
        <div>
            <Title>Les peersonnages de l'api</Title>
            {/* si le chargement est en cours */}
            {loading && <Loading />}
            {/* erreur si erreur */}
            {error && <p className='text-red-500 text-center'>{error.message}</p>}

            <div className='flex items-center justify-center flex-wrap gap-8'>
                {apicaracters.map((caracters) => (
                    <Card key={caracters.id} characters={caracters} deleteCharacter={deleteapiCharacter} />
                ))}
            </div>
        </div>
    )
}
