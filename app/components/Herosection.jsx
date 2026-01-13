import Image from "next/image";

export function Herosection() {
  return (
    <div className="w-full flex flex-col items-center h-screen bg-gradient-to-bl from-[#5C217D] via-[#39144D] via-[#240D30] #240D30 to-[#110617] ">
      <div className="w-[90%] ">
        <nav className="flex w-full pt-4">
          <div>
            {/* <Image
            aria-hidden
            src="/assets/tiktok.svg"
            alt="Globe icon"
            width={16}
            height={16}
          /> */}
          </div>
          <div className="md:flex gap-6 m-auto ">
            <ul className="md:flex gap-6">
              <li className="text-base text-white hover:underline max-sm:hidden">Acceuil</li>
              <li className="text-base text-white max-sm:hidden">Compétences</li>
              <li className="text-base text-white max-sm:hidden">Réalisations</li>
            </ul>
            <button
              className="text-base text-white border-2 rounded-2xl w-20 border-[#F4FDA2] hover:bg-[#FFD303] hover:opacity-80 "
              style={{ filter: "drop-shadow(0 2px 2px #FFD303)" }}
            >
              Contact
            </button>
          </div>
        </nav>
        <div
          className="w-full h-1 bg-white md:mt-3 mt-4 hover:bg-[#FFD303] "
          style={{ filter: "drop-shadow(0 2px 2px #FFD303)" }}
        ></div>
        <div className="flex flex-col gap-10 md:gap-28 items-center">
          <div></div>
          <div className=" md:block lg:flex max-sm:gap-2 flex max-sm:flex-col-reverse items-center">
            <div className="flex-col flex gap-3 max-sm:items-center md:items-center lg:items-start">
              <div className="flex">
                <h1
                  className="font-bold text-white md:hidden flex text-3xl"
                  style={{ filter: "drop-shadow(0 2px 2px #FFD303)" }}
                >
                  TAMARA Forgive
                </h1>
                <h1
                  className="font-bold text-white md:block lg:hidden max-sm:hidden text-5xl"
                  style={{ filter: "drop-shadow(0 2px 2px #FFD303)" }}
                >
                  TAMARA EMOMI Seth Forgive
                </h1>
                <h1
                  className="font-bold text-white max-sm:hidden md:hidden lg:block text-5xl"
                  style={{ filter: "drop-shadow(0 2px 2px #FFD303)" }}
                >
                  TAMARA EMOMI <br></br> Seth Forgive
                </h1>
                {/* <h1
                  className="font-bold text-white text-3xl"
                  style={{ filter: "drop-shadow(0 2px 2px #FFD303)" }}
                >
                  Forgive{" "}
                </h1> */}
              </div>
              <div className="flex md:mt-3">
                <h1
                  className="font-bold text-white text-xl md:text-2xl"
                  style={{ filter: "drop-shadow(0 2px 2px #FFD303)" }}
                >
                  DEVELOPPEUR WEB FRONTEND
                </h1>
              </div>
              <div className="flex max-sm:hidden md:block lg:hidden ">
              <Image
                className="w-[200px] h-[200px] "
                src="./assets/for.svg"
                alt="Globe icon"
                width={1000}
                height={1000}
              />
            </div>
              <div className="flex max-sm:m-auto">
                <p className="text-white text-lg max-sm:hidden  md:mt-3">
                  je me concentre sur la création d'interfaces et le parcours{" "}
                  <br /> utilisateur performantes, intuitives et esthétiques.
                  suis suis <br></br>suis suis. suis sui suis suis suis suis
                  suis suis suis <br />
                </p>
                <p className="text-white md:hidden md:mt-3 flex max-sm:m-auto">
                  je me concentre sur la création d'interfaces et le parcours{" "}
                  utilisateur performantes, intuitives et esthétiques.
                </p>
              </div>
              <div className="flex gap-3 md:mt-3">
                <a href="./assets/Forgive CV.pdf" download>
                  <button
                    className="md:text-lg text-white border-2 rounded-2xl px-2
               border-[#F4FDA2] hover:scale-105 transition-transform duration-200q hover:bg-[#FFD303]
               hover:opacity-80"
                    style={{ filter: "drop-shadow(0 2px 2px #FFD303)" }}
                  >
                    Télécharger CV
                  </button>
                </a>
                <div className="flex gap-3">
                  <Image
                    className=""
                    src="./assets/in.svg"
                    alt="Globe icon"
                    width={16}
                    height={16}
                  />
                  <Image
                    className=""
                    src="./assets/instagramme.svg"
                    alt="Globe icon"
                    width={16}
                    height={16}
                  />
                  <Image
                    className=""
                    src="./assets/tiktok.svg"
                    alt="Globe icon"
                    width={16}
                    height={16}
                  />
                </div>
              </div>
            </div>
            <div className="flex max-sm:block md:hidden lg:block">
              <Image
                className="w-[400px] h-[400px] max-sm:w-[150px] max-sm:h-[150px] "
                src="./assets/for.svg"
                alt="Globe icon"
                width={1000}
                height={1000}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
