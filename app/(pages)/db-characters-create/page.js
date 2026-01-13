'use client'

import Title from '../../components/title/Title'
// import { useRouter } from 'next/navigation';
import React, { useState } from 'react'
import { toast } from 'react-hot-toast';

export default function dbcharacter_create() {

    // const [formdata, setFormdata] = useState({
    //     id: [8],
    //     name: "",
    //     image: "",
    //     health: "",
    //     magic: "",
    //     power: "",
    //     side_name: "",
    //     from: "dbcharacters",

    // }); 

    // const handleChange = (e) => {
    //     setFormdata({
    //         ...formdata,
    //         [e.target.name]: e.target.value,
    //     })
    // }

    // const handleSumit = async (e) =>{
    //      e.preventDefault();
    //      console.log(formdata);

    // }

    const [name, setName] = useState("");
    const [image, setImage] = useState(null);
    const [health, setHealth] = useState("");
    const [magic, setMagic] = useState("");
    // const [images, setImages] = useState([]);
    const [power, setPower] = useState("");
    const [side_name, setSide_name] = useState("");
    // const [from, setFrom] = useState ("dbcharacters");
    const from = "dbcharacters";
    // const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append("name", name);
        formData.append("image", image);
        formData.append("health", health);
        formData.append("magic", magic);
        formData.append("power", power);
        formData.append("side_name", side_name);
        formData.append("from", from);

        console.log(name, magic, power, side_name, from, health, image);
        // if (name || magic || power || side_name || from || health || image) {
        //     router.push('/')
        // }

        try {
            const response = await fetch('/api/createdbcharacters', {
                method: 'POST',
                body: formData,
                // headers: {
                //     "Content-Type": "application/json",
                // },
                // body: JSON.stringify(formData),
            });

            if (!response.ok) throw new Error("Erreur création");

            toast.success("Personnage créé avec succès");

            setName("");
            setImage(null);
            setHealth("");
            setMagic("");
            setPower("");
            setSide_name("");


            //  return response.json();

        } catch (error) {
            console.error(error);
            toast.error("Erreur lors de la création");
        }
    };

    return (
        <div className='w-full'>
            <Title>Création d'un personnage!!!</Title>
            <form onSubmit={handleSubmit} className='w-[500px] mx-auto max-w-2xl flex flex-col gap-2 '>
                <input
                    className='w-full p-2 border-gray-300 border text-black rounded'
                    type='text'
                    name='name'
                    placeholder='Name'
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                // onChange={handleChange}
                />
                <input
                    type="file"
                    name="image"
                    placeholder='Image'
                    onChange={(e) => setImage(e.target.files[0])}
                    multiple
                    required
                    className="w-full p-2 border-gray-300 border text-black rounded"
                />
                <input
                    className='w-full p-2 border-gray-300 border text-black rounded'
                    type='number'
                    name='health'
                    placeholder='Santé'
                    value={health}
                    onChange={(e) => setHealth(e.target.value)}
                    required
                // onChange={handleChange}
                />
                <input
                    className='w-full p-2 border-gray-300 border text-black rounded'
                    type='number'
                    name='magic'
                    placeholder='Magic'
                    value={magic}
                    onChange={(e) => setMagic(e.target.value)}
                    required
                // onChange={handleChange}
                />
                <input
                    className='w-full p-2 border-gray-300 border text-black rounded'
                    type='number'
                    name='power'
                    placeholder='Puissance'
                    value={power}
                    onChange={(e) => setPower(e.target.value)}
                    required
                // onChange={handleChange}
                />
                <select
                    className='w-full p-2 border-gray-300 border text-black rounded'
                    type="texte"
                    name='side_name'
                    value={side_name}
                    onChange={(e) => setSide_name(e.target.value)}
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
