import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navigation = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <nav className="fixed top-0 w-full bg-white shadow-sm z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <div className="flex items-center">
                        <div className="text-2xl font-bold text-blue-600">FINARA</div>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <a href="#como-funciona" className="text-gray-700 hover:text-blue-600 transition">
                            Cómo funciona
                        </a>
                        <a href="#nosotros" className="text-gray-700 hover:text-blue-600 transition">
                            Nosotros
                        </a>
                        <a href="#estadisticas" className="text-gray-700 hover:text-blue-600 transition">
                            Estadísticas
                        </a>

                        <a href="#descargar" className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition">
                            Descargar la App
                        </a>
                    </div>

                    {/* Mobile menu button */}
                    <button
                        className="md:hidden"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-white border-t">
                    <div className="px-4 py-4 space-y-3">
                        <a href="#como-funciona" className="block text-gray-700 hover:text-blue-600">
                            Cómo funciona
                        </a>
                        <a href="#nosotros" className="block text-gray-700 hover:text-blue-600">
                            Nosotros
                        </a>
                        <a href="#estadisticas" className="block text-gray-700 hover:text-blue-600">
                            Estadísticas
                        </a>
                        <a href="#descargar" className="w-full block text-center bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition">
                            Descargar la App
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navigation;