'use client';

import { useRouter } from "next/navigation";
import Stack from './components/Stack';
import AplicationForm from './components/AplicationForm';

export default function Home() {
  const router = useRouter();

  const images = [
    "https://img.magnific.com/premium-photo/number-67_2227-1440.jpg?semt=ais_hybrid&w=740&q=80",
    "https://i1.sndcdn.com/artworks-Q8rjrOyzGVrFK4il-aRGWJA-t500x500.png",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSX4kB_RJfjE2RUvYqW0oa2CitiBP7VAl_eO80-dJaFYYG8A7iGvULu4XlP&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwHX244-yOeu_RkttSJZDls_6t30kogieGPhGH8AkyYbVc6-c7dlQdrT4&s=10",
  ];

  return (
    <main className="w-full">

      {/* BUTTON TO ABOUT */}

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-12 overflow-hidden">

        {/* TEXT */}
        <div className="w-full max-w-5xl text-center mb-10 md:mb-16">
          <h1 className="
            text-white
            font-bold
            text-base
            sm:text-lg
            md:text-2xl
            lg:text-4xl
            leading-relaxed
          ">
            Хочу заметить, что, если вы задумали сделать блинный торт,
            то данный рецепт не очень подходит, здесь блины получаются
            хоть и тонкие, но довольно плотные, из них идеально делать
            блины с начинкой. Для блинного торта лучше сделать тонкие
            блины на кефире с дырочками, тут блины получаются потолще
            и нежнее.
          </h1>
        </div>

        {/* STACK */}
        <div className="
          w-[220px]
          h-[220px]
          sm:w-[280px]
          sm:h-[280px]
          md:w-[360px]
          md:h-[360px]
          lg:w-[420px]
          lg:h-[420px]
        ">
          <Stack
            randomRotation={false}
            sensitivity={150}
            sendToBackOnClick={false}
            cards={images.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`card-${i + 1}`}
                className="w-full h-full object-cover pointer-events-none"
              />
            ))}
          />
        </div>

      </section>

      <AplicationForm />
    </main>
  );
}