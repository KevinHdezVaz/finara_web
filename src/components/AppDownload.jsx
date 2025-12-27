import React from 'react';
import { Download, Shield, TrendingUp, DollarSign } from 'lucide-react';

const AppDownload = () => {
    const features = [
        {
            icon: Shield,
            title: 'Segura y Encriptada',
            description: 'Protección de nivel bancario'
        },
        {
            icon: TrendingUp,
            title: 'Sincronización Automática',
            description: 'Conecta tu banco en segundos'
        },
        {
            icon: DollarSign,
            title: 'Completamente Gratis',
            description: 'Sin costos ocultos ni suscripciones'
        }
    ];

    return (
        <section id="descargar" className="py-20 bg-gradient-to-br from-blue-50 to-white">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-12 items-center">

                    {/* Left side - Content */}
                    <div className="space-y-8">
                        <div>
                            <div className="inline-block bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-semibold mb-4">
                                DESCARGA LA APP
                            </div>
                            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                                Empieza a gestionar tus finanzas hoy
                            </h2>
                            <p className="text-xl text-gray-600 leading-relaxed">
                                Descarga Finara y toma el control de tu dinero. Conecta tu banco, recibe recomendaciones de IA y notificaciones inteligentes para alcanzar tus metas.
                            </p>
                        </div>

                        {/* Features */}
                        <div className="grid sm:grid-cols-3 gap-6">
                            {features.map((feature, index) => (
                                <div key={index} className="flex flex-col items-start">
                                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-3">
                                        <feature.icon className="text-white" size={24} />
                                    </div>
                                    <h3 className="font-bold text-gray-900 mb-1">{feature.title}</h3>
                                    <p className="text-sm text-gray-600">{feature.description}</p>
                                </div>
                            ))}
                        </div>

                        {/* Download Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4">
                            <a
                                href="https://apps.apple.com/app/finara"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 bg-black text-white px-6 py-4 rounded-xl hover:bg-gray-800 transition shadow-lg hover:shadow-xl"
                            >
                                <Download size={24} />
                                <div className="text-left">
                                    <div className="text-xs">Descargar en</div>
                                    <div className="text-lg font-semibold">App Store</div>
                                </div>
                            </a>

                            <a
                                href="https://play.google.com/store/apps/details?id=com.finara.app"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 bg-black text-white px-6 py-4 rounded-xl hover:bg-gray-800 transition shadow-lg hover:shadow-xl"
                            >
                                <Download size={24} />
                                <div className="text-left">
                                    <div className="text-xs">DISPONIBLE EN</div>
                                    <div className="text-lg font-semibold">Google Play</div>
                                </div>
                            </a>
                        </div>

                        {/* Trust badges */}
                        <div className="flex items-center gap-6 pt-4 border-t border-gray-200">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                <span className="text-sm text-gray-600">250K+ Descargas</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                <span className="text-sm text-gray-600">15M Transacciones</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                <span className="text-sm text-gray-600">€450 Ahorro Prom.</span>
                            </div>
                        </div>
                    </div>

                    {/* Right side - Image */}
                    <div className="relative">
                        {/* Background decoration */}
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20 blur-3xl -z-10"></div>

                        {/* Main image */}
                        <img
                            src="/images/imagen_pantallas.png"
                            alt="App Preview"
                            className="w-full h-auto drop-shadow-2xl"
                        />

                        {/* Floating card - Optional */}
                        <div className="hidden lg:block absolute -left-8 top-20 bg-white rounded-2xl p-5 shadow-2xl max-w-xs">
                            <div className="text-sm text-gray-600 mb-1">Presupuesto Mensual</div>
                            <div className="text-3xl font-bold text-gray-900">€1.500</div>
                            <div className="text-xs text-green-600 mt-1">Gastado: €1.200 (80%)</div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default AppDownload;