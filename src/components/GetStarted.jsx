import React from 'react';

const GetStarted = () => {
    const steps = [
        {
            number: 1,
            label: 'Paso 1',
            title: 'Regístrate en minutos',
            description: 'Descarga la app y crea tu cuenta de forma segura. Todo en menos de 60 segundos.',
            image: '/images/img_conectar.png',
        },
        {
            number: 2,
            label: 'Paso 2',
            title: 'Conecta tu banco',
            description: 'Sincroniza tu cuenta bancaria de forma segura y ve todas tus transacciones en un solo lugar.',
            image: '/images/img_dashboard.png',
        },
        {
            number: 3,
            label: 'Paso 3',
            title: 'Crea tu presupuesto',
            description: 'Establece límites de gasto por categoría y recibe alertas cuando te acerques al límite.',
            image: '/images/img_presupuesto.png',
        },
        {
            number: 4,
            label: 'Paso 4',
            title: 'Establece metas de ahorro',
            description: 'Define tus objetivos financieros y sigue tu progreso automáticamente mes a mes.',
            image: '/images/img_ahorro2.png',
        },
    ];

    return (
        <section id="como-funciona" className="py-12 md:py-16 lg:py-20 bg-gradient-to-b from-white via-gray-100/30 to-white">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
                {/* Header */}
                <div className="text-center mb-12 md:mb-16">
                    <div className="inline-flex items-center gap-2 px-5 py-2 bg-gray-200/70 text-gray-800 font-semibold text-sm rounded-full mb-4">
                        <span>EMPIEZA EN 4 SIMPLES PASOS</span>
                    </div>
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight">
                        Toma el control de tus finanzas
                        <span className="text-gray-800 block mt-2">de forma sencilla</span>
                    </h2>
                    <p className="mt-5 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        Proceso 100% digital, seguro y privado. Conecta tu banco en minutos y empieza a gestionar tu dinero inteligentemente.
                    </p>
                </div>

                {/* Steps */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                    {steps.map((step, index) => (
                        <div
                            key={step.number}
                            className={`
                group relative flex flex-col items-center text-center
                opacity-0 translate-y-8 animate-fade-in-up
                delay-${index * 150 + 100}
                transition-all duration-500
              `}
                        >
                            {/* Mockup con efecto flotante */}
                            <div className="relative mb-6 transform transition-all duration-500 group-hover:-translate-y-4 group-hover:scale-[1.03]">
                                <div className="absolute inset-0 bg-gradient-to-br from-gray-600/20 to-blue-400/10 rounded-[2rem] blur-2xl -z-10 scale-110" />

                                <div className="relative bg-white rounded-[1.5rem] shadow-xl overflow-hidden border border-gray-100 p-2">
                                    <img
                                        src={step.image}
                                        alt={step.title}
                                        className="w-full h-auto rounded-xl object-contain"
                                    />
                                </div>

                                {/* Número flotante */}
                                <div className="
                  absolute -top-3 -right-3 w-10 h-10 
                  bg-gray-700 text-white rounded-full 
                  flex items-center justify-center text-lg font-bold
                  shadow-lg border-3 border-white
                  transform transition-all duration-300 group-hover:rotate-6
                ">
                                    {step.number}
                                </div>
                            </div>

                            {/* Label */}
                            <div className="
                text-xs font-semibold text-gray-700 tracking-wider mb-2 
                bg-gray-100/70 px-3 py-1 rounded-full
              ">
                                {step.label.toUpperCase()}
                            </div>

                            {/* Título */}
                            <h3 className="
                text-lg md:text-xl font-bold text-gray-900 mb-2 
                group-hover:text-gray-800 transition-colors
              ">
                                {step.title}
                            </h3>

                            {/* Descripción */}
                            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* CTA final */}

            </div>
        </section>
    );
};

export default GetStarted;