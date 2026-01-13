
import Image from "next/image";
import Statistique from './Statistique';
import Link from 'next/link';
import Button from './Buttons';

export default function Card({ characters, deleteCharacter }) {
  const urlImage = 'https://ducompagnon.fr/la-taverne/public/images/personnages/'

  const allstates = [
    {
      state: 'santé',
      unevaleur: characters.health,
      unite: 'PV'
    },
    {
      state: 'magic',
      unevaleur: characters.magic,
      unite: 'Pm'
    },
    {
      state: 'puissance',
      unevaleur: characters.power,
      unite: 'Pt'
    }
  ]

  return (
    <div>
      <div className={`flex flex-col border-neutral-500 border-2 rounded-lg 
    ${characters.race_name} shadow overflow-hidden`}>
        <div className='w-[250px] h-[250px] overflow-hidden '>
          <Image
            src={`${urlImage}${characters.image}`}
            width={250}
            height={250}
            className='object-cover hover:scale-105 transition-all duration-300'
            alt={characters.name}
          />
        </div>
        <div className='p-2'>
          <p className='text-xl font-bold text-center'>{characters.name}</p>
          {allstates.map((onestate) => (
            <Statistique
              key={onestate.state}
              state={onestate.state}
              unevaleur={onestate.unevaleur}
              unite={onestate.unite}
            />
          ))}
        </div>
        <div className='flex justify-between items-center'>
          <Link
            href={
              characters.from === "api-caracters"
                ? `/api-caracters/${characters.id}`
                : `/db-characters-update/${characters.id}`
            }
          >
            <Button color="bg-green-400">
              {characters.from === "api-caracters" ? "Voir" : "Modifier"}
            </Button>
          </Link>

          <Button color="bg-red-500"
            onClick={() => deleteCharacter(characters.id)}>
            <p className='text-sm'>Supprimer</p>
          </Button>
        </div>
      </div>
    </div >
  )
}
