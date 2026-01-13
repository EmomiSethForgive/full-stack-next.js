'use client'

import Title from '../../../components/title/Title';
import { fetching } from '../../../../utils/fetchingimg';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import Loading from '../../../loading';

export default function Page({ params }) {
  const { id } = params;
  const router = useRouter(); // ✅ hook appelé

  const [images, setImages] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    image: "",
    health: "",
    magic: "",
    power: "",
    side_name: "",
    from: "dbcharacters",
  });

  // 🔹 Récupération du personnage par ID
  async function fetchRecuperationId(id) {
    try {
      const res = await fetch(`/api/reed-db-characters/${id}`);
      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Erreur de récupération");
        router.replace('/db-characters-reed');
        return;
      }

      setFormData(data.character); // ✅ OK

    } catch (error) {
      console.error(error);
      toast.error("Erreur serveur");
      router.replace('/db-characters-reed');
    }
  }

  // 🔹 Chargement initial
  useEffect(() => {
    async function init() {
      try {
        const imgs = await fetching();
        setImages(imgs);
        await fetchRecuperationId(id);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    init();
  }, [id]);

  // 🔹 Gestion formulaire
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // 🔹 Soumission
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/update-db-characters", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...formData }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Échec de la modification");
        return;
      }

      toast.success("Modification réussie 🎉");
      router.push('/db-characters-reed');

    } catch (error) {
      console.error(error);
      toast.error("Erreur serveur");
    }
  };

  return (
    <div>
      <Title>Modification du personnage : {id}</Title>

      {loading && <Loading />}
      {error && <p className="text-red-500">Erreur : {error}</p>}

      {!loading && (
        <form
          onSubmit={handleSubmit}
          className="w-[500px] mx-auto max-w-2xl flex flex-col gap-2"
        >
          <input
            className="w-full p-2 border text-black rounded"
            type="text"
            name="name"
            placeholder="Nom"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <select
            className="w-full p-2 border text-black rounded"
            name="image"
            value={formData.image}
            onChange={handleChange}
            required
          >
            <option value="">Choisissez une image</option>
            {images.map((img, index) => (
              <option key={index} value={img.url}>
                {img.name}
              </option>
            ))}
          </select>

          <input
            type="number"
            name="health"
            placeholder="Santé"
            value={formData.health}
            onChange={handleChange}
            required
            className="w-full p-2 border text-black rounded"
          />

          <input
            type="number"
            name="magic"
            placeholder="Magie"
            value={formData.magic}
            onChange={handleChange}
            required
            className="w-full p-2 border text-black rounded"
          />

          <input
            type="number"
            name="power"
            placeholder="Puissance"
            value={formData.power}
            onChange={handleChange}
            required
            className="w-full p-2 border text-black rounded"
          />

          <select
            name="side_name"
            value={formData.side_name}
            onChange={handleChange}
            required
            className="w-full p-2 border text-black rounded"
          >
            <option value="">Choisissez votre camp</option>
            <option value="angel">Ange</option>
            <option value="light">Lumière</option>
            <option value="dark">Côté obscur</option>
          </select>

          <button
            type="submit"
            className="p-2 bg-green-600 hover:bg-green-500 text-white rounded-lg"
          >
            Modifier le personnage
          </button>
        </form>
      )}
    </div>
  );
}
