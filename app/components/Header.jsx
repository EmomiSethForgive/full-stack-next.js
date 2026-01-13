import Link from "next/link";
import { itemslink } from "../../data/itemslink";


export default function Header() {
    return (
        <header className="flex items-center justify-between px-2 py-6 border-b-2 border-neutral-100 mb-6">
            <Link href='/' ><h1 className="text-3xl">Next taverne</h1></Link>
            <div className="flex gap-2 text-2xl">
                {itemslink.map((item)=>(
                    <Link href={item.url} key={item.id}>
                        {item.name}
                    </Link>
                ))}
            </div>
        </header>
    )
}
