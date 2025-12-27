import React from 'react';
import { Download } from 'lucide-react';

const CTASection = () => {
    return (
        <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
            <div className="max-w-4xl mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-5xl font-bold mb-6">Tu futuro financiero empieza hoy</h2>
                <p className="text-xl mb-8 opacity-90">
                    Únete a Finara, controla tus gastos y alcanza tus metas de ahorro.
                </p>

            </div>
        </section>
    );
};

export default CTASection;