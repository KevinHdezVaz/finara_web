import React from 'react';
import { pressLogos } from '../data/content.js'; // asumo que es un array como: [{ name: "El País", url: "...", logo: "/logos/el-pais.svg" }, ...]

const PressSection = () => {
    // Duplicamos los logos para que el scroll infinito sea seamless
    const doubledLogos = [...pressLogos, ...pressLogos];

    return (
        <section className="py-8 md:py-12 bg-gray-50 dark:bg-gray-900/50 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Título */}
                <div className="text-center mb-6 md:mb-8">
                    <div className="inline-block px-4 py-1.5 bg-blue-100/80 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-sm font-semibold rounded-full mb-3">
                        Prensa y Medios
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white tracking-tight">
                        Mencionados en
                    </h2>
                </div>

                {/* Carrusel infinito */}
                <div className="relative">
                    <div className="overflow-hidden">
                        <div
                            className={`
                flex items-center animate-marquee 
                hover:[animation-play-state:paused]
                gap-12 md:gap-16 lg:gap-20
              `}
                        >
                            {doubledLogos.map((logo, index) => (
                                <a
                                    key={`${logo.name}-${index}`}
                                    href={logo.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-shrink-0 group"
                                    aria-label={`Visitar artículo en ${logo.name}`}
                                >
                                    {logo.logo ? (
                                        <img
                                            src={logo.logo}
                                            alt={`${logo.name} logo`}
                                            className={`
                        h-10 md:h-12 lg:h-14 w-auto 
                        grayscale opacity-70 
                        transition-all duration-300 
                        group-hover:grayscale-0 group-hover:opacity-100
                        dark:brightness-125 dark:contrast-125
                      `}
                                        />
                                    ) : (
                                        // Fallback si no hay imagen → texto (menos recomendable, pero útil para prototipo)
                                        <div className="text-xl md:text-2xl font-semibold text-gray-500 group-hover:text-gray-800 dark:text-gray-400 dark:group-hover:text-gray-200 transition-colors">
                                            {logo.name}
                                        </div>
                                    )}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Gradientes laterales para que parezca infinito y elegante */}
                    <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-gray-50 to-transparent dark:from-gray-900/50 pointer-events-none" />
                    <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-gray-50 to-transparent dark:from-gray-900/50 pointer-events-none" />
                </div>
            </div>
        </section>
    );
};

export default PressSection;