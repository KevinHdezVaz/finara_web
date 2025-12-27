import React from 'react';
import { ArrowRight, Building2, PiggyBank, Target, LineChart, Shield, FileBarChart } from 'lucide-react';
import { features } from '../data/content.js';

// Mapeo de nombres de iconos a componentes reales
const iconMap = {
    Building2,
    PiggyBank,
    Target,
    LineChart,
    Shield,
    FileBarChart,
};

const WhyEquito = () => {
    return (
        <section
            id="nosotros"
            className="py-20 md:py-24 lg:py-28 bg-gradient-to-b from-white to-gray-100/40 relative overflow-hidden"
        >
            {/* Fondos decorativos sutiles */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute -left-40 top-20 w-96 h-96 bg-gray-500/10 rounded-full blur-3xl" />
                <div className="absolute right-0 bottom-0 w-80 h-80 bg-blue-300/10 rounded-full blur-3xl" />
            </div>

            <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
                {/* Cabecera */}
                <div className="text-center mb-16 md:mb-20">
                    <div className="inline-block px-6 py-2 bg-gray-200/70 text-gray-800 font-semibold text-sm rounded-full mb-4">
                        ¿POR QUÉ FINARA?
                    </div>

                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight">
                        Tú controlas tu dinero,
                        <span className="text-gray-800 block mt-2">nosotros te ayudamos a optimizarlo</span>
                    </h2>

                    <p className="mt-5 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
                        Gestión financiera potenciada por IA. Conecta tu banco, recibe recomendaciones personalizadas y notificaciones inteligentes sobre tus finanzas.
                    </p>

                    {/* Enlace "Cómo funciona" - ahora correctamente dentro del JSX */}
                    <a
                        href="#how-it-works"
                        className="
              mt-8 inline-flex items-center gap-3 px-8 py-4
              bg-white border-2 border-gray-300 text-gray-800 font-semibold
              rounded-full shadow-md hover:bg-gray-100 hover:border-gray-400
              transition-all duration-300 group
            "
                    >
                        Cómo funciona
                        <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                    </a>
                </div>

                {/* Grid de características */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {features.map((feature, index) => {
                        // Obtiene el componente de ícono o usa Shield como fallback
                        const Icon = iconMap[feature.icon?.name] || Shield;

                        return (
                            <div
                                key={index}
                                className="
                  group relative bg-white/80 backdrop-blur-sm border border-gray-100/80
                  rounded-2xl p-7 lg:p-8 shadow-md hover:shadow-xl hover:-translate-y-2
                  transition-all duration-400
                "
                            >
                                {/* Ícono con efecto hover */}
                                <div
                                    className="
                    mb-6 w-16 h-16 rounded-xl bg-gray-200/70 flex items-center justify-center
                    text-gray-800 group-hover:bg-gray-700 group-hover:text-white
                    transition-colors duration-300
                  "
                                >
                                    <Icon size={32} strokeWidth={1.8} />
                                </div>

                                <h3
                                    className="
                    text-xl lg:text-2xl font-bold text-gray-900 mb-4
                    group-hover:text-gray-800 transition-colors
                  "
                                >
                                    {feature.title}
                                </h3>

                                <p className="text-gray-600 text-base lg:text-lg leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default WhyEquito;