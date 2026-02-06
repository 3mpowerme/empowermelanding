"use client";
import { useState, useEffect, useRef } from "react";

export default function Hero() {
  const [companyName, setCompanyName] = useState("");
  const images = ["/images/hero/banner-1.jpg", "/images/hero/banner-2.jpg"];
  const [currentImage, setCurrentImage] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleClick = () => {
    if (companyName)
      window.open(
        `${process.env.NEXT_PUBLIC_APP_URL}/buildCompany?name=${companyName}`,
        "_blank",
        "noopener,noreferrer",
      );
    else inputRef.current.focus();
  };

  const handleChange = (e) => {
    setCompanyName(e.target.value);
  };

  const showConceptualizationButton = true;

  return (
    <section
      className="max-w-8xl bg-cover bg-center transition-all duration-1000"
      style={{ backgroundImage: `url(${images[currentImage]})` }}
    >
      <div className="max-w-7xl m-auto relative w-full h-[500px] sm:h-[600px] md:h-[700px]">
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 h-full">
          <div className="flex flex-col justify-center px-6 sm:px-10 md:px-16 lg:px-24 bg-transparent  rounded-r-2xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-1 text-black">
              El Futuro del Emprendimiento
            </h1>
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-5 text-black">
              está en camino
            </h2>
            <p className="text-lg sm:text-xl md:text-2xl mb-6 text-black">
              Convertimos tus ideas en negocios exitosos con IA de vanguardia
            </p>
            <input
              ref={inputRef}
              onChange={handleChange}
              type="text"
              placeholder="Ingresa el nombre de su negocio"
              className="border border-secondary placeholder-secondary text-secondary rounded-lg p-4 mb-10 focus:outline-none focus:ring-2 bg-white hover:shadow-xl"
            />
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
              <button
                onClick={handleClick}
                className="bg-primary hover:bg-purple-800 text-white px-10 py-2 rounded-full cursor-pointer text-center"
              >
                Crear empresa
              </button>
              {showConceptualizationButton && (
                <button
                  onClick={() => {
                    window.open(
                      `${process.env.NEXT_PUBLIC_APP_URL}/start-conceptualization`,
                      "_blank",
                      "noopener,noreferrer",
                    );
                  }}
                  className="bg-white text-primary px-10 py-2 border-primary border rounded-full cursor-pointer hover:bg-primary hover:text-white text-center"
                >
                  Conceptualizar idea
                </button>
              )}
            </div>
          </div>
          <div></div>
        </div>
      </div>
    </section>
  );
}
