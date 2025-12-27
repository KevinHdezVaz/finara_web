import React from 'react';
import { Star, Users, ShieldCheck } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative pt-16 pb-20 md:pt-24 md:pb-32 px-4 sm:px-6 lg:px-8 xl:px-10 overflow-hidden bg-gradient-to-br from-gray-100/70 via-white to-blue-50/60">
            {/* Fondos decorativos sutiles */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute -left-40 top-0 w-[600px] h-[600px] bg-blue-400/10 rounded-full blur-3xl" />
                <div className="absolute -right-20 bottom-20 w-[700px] h-[700px] bg-gray-400/10 rounded-full blur-3xl" />
            </div>

            <div className="relative max-w-[1400px] mx-auto">
                <div className="grid lg:grid-cols-12 gap-8 xl:gap-12 items-center">
                    {/* Columna izquierda - Contenido */}
                    <div className="lg:col-span-5 xl:col-span-5 space-y-8 md:space-y-10">
                        <div className="inline-flex items-center gap-2.5 px-5 py-2 bg-white/85 backdrop-blur-sm border border-gray-200 rounded-full shadow-sm animate-fade-in-up">
                            <span className="text-sm font-semibold text-gray-800">Gratis para siempre</span>
                            <ShieldCheck size={18} className="text-green-600" />
                            <span className="text-xs text-gray-500">· Segura y privada</span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-gray-900 tracking-tight leading-tight animate-fade-in-up delay-200">
                            Controla tus <span className="text-gray-700">finanzas personales</span> con inteligencia
                        </h1>

                        <p className="text-lg sm:text-xl text-gray-700 leading-relaxed animate-fade-in-up delay-400 max-w-xl">
                            Registra tus gastos e ingresos, conecta tu banco, crea presupuestos y alcanza tus metas de ahorro. Con IA que analiza tus finanzas y te da recomendaciones personalizadas.
                        </p>

                        <div className="flex flex-wrap items-center gap-6 animate-fade-in-up delay-500">
                            <div className="flex items-center gap-2">
                                <Star className="fill-yellow-400 text-yellow-400" size={22} />
                                <span className="font-semibold text-gray-800">4.9/5 Trustpilot</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Users size={22} className="text-gray-700" />
                                <span className="font-semibold text-gray-800">+50.000 usuarios activos</span>
                            </div>
                        </div>

                        {/* Botones de descarga - más pequeños y equilibrados */}
                        <div className="flex flex-col sm:flex-row gap-4 pt-6 animate-fade-in-up delay-600">
                            {/* App Store */}
                            <a
                                href="#"
                                className="
                  group flex items-center justify-center gap-3
                  bg-black text-white px-6 py-4 rounded-2xl
                  shadow-lg hover:shadow-xl hover:bg-gray-900
                  transition-all duration-300 hover:-translate-y-1
                  min-w-[240px]
                "
                            >
                                <svg className="w-8 h-8 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.06 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.19 2.76zM13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                                </svg>
                                <div className="text-left">
                                    <div className="text-xs opacity-80 leading-none">Descargar en</div>
                                    <div className="text-lg font-semibold leading-tight">App Store</div>
                                </div>
                            </a>

                            {/* Google Play */}
                            <a
                                href="#"
                                className="
                  group flex items-center justify-center gap-3
                  bg-black text-white px-6 py-4 rounded-2xl
                  shadow-lg hover:shadow-xl hover:bg-gray-900
                  transition-all duration-300 hover:-translate-y-1
                  min-w-[240px]
                "
                            >
                                <svg className="w-8 h-8 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                                </svg>
                                <div className="text-left">
                                    <div className="text-xs opacity-80 leading-none">Disponible en</div>
                                    <div className="text-lg font-semibold leading-tight">Google Play</div>
                                </div>
                            </a>
                        </div>
                    </div>

                    {/* Columna derecha - Imagen ENORME */}
                    <div className="lg:col-span-7 xl:col-span-7 relative mt-10 lg:mt-0 flex justify-center lg:justify-end">
                        <div className="absolute inset-0 bg-gradient-to-tr from-gray-600/10 via-blue-400/5 to-transparent rounded-[4rem] blur-3xl -z-10 scale-110" />

                        <img
                            src="/images/imagen_pantallas.png"
                            alt="Finara - Dashboard de finanzas personales"
                            className={`
                relative z-10 w-full 
                max-w-[90vw] sm:max-w-[520px] md:max-w-[680px] 
                lg:max-w-[780px] xl:max-w-[860px] 2xl:max-w-[940px]
                drop-shadow-[0_80px_160px_rgba(0,0,0,0.22)]
                rounded-3xl md:rounded-[2.5rem] lg:rounded-[3rem] xl:rounded-[3.5rem]
                object-contain transition-all duration-700
                animate-breathe-slow hover:scale-[1.025] hover:drop-shadow-[0_100px_200px_rgba(0,0,0,0.28)]
              `}
                        />

                        {/* Tarjetas flotantes */}
                        <div className="absolute -left-3 sm:-left-8 lg:-left-12 top-12 lg:top-20 hidden md:block z-20 animate-fade-in-up delay-400">
                            <div className="bg-white/95 backdrop-blur-lg rounded-2xl p-5 shadow-2xl border border-gray-100 min-w-[210px] lg:min-w-[240px]">
                                <div className="text-xs text-gray-500 mb-1">Balance actual</div>
                                <div className="text-2xl lg:text-3xl font-bold text-gray-900">€ 2.847,32</div>
                                <div className="text-sm text-green-600 mt-1">+12% este mes</div>
                            </div>
                        </div>

                        <div className="absolute -right-3 sm:-right-8 lg:-right-12 bottom-12 lg:bottom-24 hidden md:block z-20 animate-fade-in-up delay-600">
                            <div className="bg-gradient-to-br from-gray-700 to-blue-700 rounded-2xl p-5 shadow-2xl text-white min-w-[210px] lg:min-w-[240px]">
                                <div className="text-xs opacity-90 mb-1">Ahorro del mes</div>
                                <div className="text-2xl lg:text-3xl font-bold">€ 450</div>
                                <div className="text-xs opacity-80 mt-1">Meta: €500/mes</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Social proof */}
                <div className="mt-16 text-center animate-fade-in-up delay-800">
                    <div className="inline-flex items-center gap-4 px-8 py-4 bg-white/80 backdrop-blur-md rounded-full shadow border border-gray-100/80">
                        <span className="text-xl sm:text-2xl font-bold text-gray-900">Únete a más de</span>
                        <span className="text-3xl sm:text-4xl font-extrabold text-gray-800">50.000</span>
                        <span className="text-xl sm:text-2xl font-bold text-gray-900">usuarios</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;