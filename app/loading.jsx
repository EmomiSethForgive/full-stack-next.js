import { RiLoader3Fill } from "react-icons/ri";

export default function Loading() {
  return (
    <RiLoader3Fill className="mx-auto font-bold text-red-500 text-7xl animate-spin" />
    // scale-[-1] pour faire l'inverse de tournage loader 
  )
}
