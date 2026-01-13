import Image from "next/image";
import { Herosection } from "./components/Herosection";
import Title from "./components/title/Title";

export default function Home() {
  return (
    // <h1
    //           className="font-bold text-3xl"
    //           style={{ textShadow: "0 4px 4px #F4FDA2" }}
    //         >
    //           DEVELOPPEUR WEB
    //         </h1>
    // // <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]"></div>
    <div>
      <Title> La Taverne
        {/* <h1>voir plus</h1> */}
      </Title>
      <Image 
       src="/assets/for.svg"
       alt="Forgive"
       width={500}
       height={500}
       className="mx-auto my-8 w-[500px] h-[500px] "
       />
    </div>
  );
}
