'use client'

import { fetching } from '../../../utils/fetchingimg';
import Loading from '../../loading';
import Title from '../../components/title/Title'
// import React, { useEffect } from 'react'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-hot-toast';


export default function page() {

    const [loading, setLoading] = useState(true);
    const [images, setImages] = useState([])
    const [error, setError] = useState(null)
    const [formData, setFormData] = useState({
        // id: [8],
        name: "",
        image: "",
        health: "",
        magic: "",
        power: "",
        side_name: "",
        from: "dbcharacters",

    })

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log(formData);


        try {
            const res = await fetch("/api/createdbcharacters", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || "Erreur lors de la création");
            }

            toast.success("Personnage créé avec succès !");
            setFormData({
                name: "",
                image: "",
                health: "",
                magic: "",
                power: "",
                side_name: "",
                from: "dbcharacters",
            });

        } catch (err) {
            console.error(err);
            setError(err.message);
            toast.error(err.message);
        }
    };


    useEffect(() => {
        async function loading() {
            try {
                const data = await fetching()
                setImages(data)
            } catch (error) {
                setError(error.message)

            } finally {
                setLoading(false)
            }
        }
        loading()
    }, [])

    return (
        <div className='w-full'>
            <Title>Création d'un personnage!!!</Title>
            {loading && <Loading />}
            {error && <p className='text-red-500'>Erreur: {error}</p>}
            <form onSubmit={handleSubmit} className='w-[500px] mx-auto max-w-2xl flex flex-col gap-2 '>
                <input
                    className='w-full p-2 border-gray-300 border text-black rounded'
                    type='text'
                    name='name'
                    placeholder='Name'
                    value={formData.name}
                    // onChange={(e) => setName(e.target.value)}
                    required
                    onChange={handleChange}
                />
                {images &&
                    <select
                        className='w-full p-2 border-gray-300 border text-black rounded'
                        type="texte"
                        name='image'
                        value={formData.image}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Choisissez une image</option>
                        {images.map((post, index) => (
                            <option
                                key={index}
                                value={post.url}
                            >
                                {post.name}
                            </option>
                        ))}
                    </select>
                }
                <input
                    className='w-full p-2 border-gray-300 border text-black rounded'
                    type='number'
                    name='health'
                    placeholder='Santé'
                    value={formData.health}
                    // onChange={(e) => setHealth(e.target.value)}
                    required
                    onChange={handleChange}
                />
                <input
                    className='w-full p-2 border-gray-300 border text-black rounded'
                    type='number'
                    name='magic'
                    placeholder='Magic'
                    value={formData.magic}
                    // onChange={(e) => setMagic(e.target.value)}
                    required
                    onChange={handleChange}
                />
                <input
                    className='w-full p-2 border-gray-300 border text-black rounded'
                    type='number'
                    name='power'
                    placeholder='Puissance'
                    value={formData.power}
                    // onChange={(e) => setPower(e.target.value)}
                    required
                    onChange={handleChange}
                />
                <select
                    className='w-full p-2 border-gray-300 border text-black rounded'
                    type="texte"
                    name='side_name'
                    value={formData.side_name}
                    // onChange={(e) => setSide_name(e.target.value)}
                    onChange={handleChange}
                    required
                >
                    <option value="">Choisissez votre camp</option>
                    <option value="angel">Ange</option>
                    <option value="light">Lumière</option>
                    <option value="darck">Coté obscur</option>
                </select>
                <button type='submit' className='p-2 bg-red-600 duration-200 hover:bg-red-400 text-white rounded-lg'>Créer le personnage</button>

            </form>
        </div>
    )
}
