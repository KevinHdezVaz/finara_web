import React from 'react';
import { Star } from 'lucide-react';
import { testimonials } from '../data/content.js';

const Testimonials = () => {
    return (
        <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-12">
                    <div className="text-sm font-semibold text-blue-600 mb-2">TESTIMONIOS REALES</div>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                        Lo que otros dicen de nosotros
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition duration-300"
                        >
                            {/* Stars */}
                            <div className="flex items-center gap-1 mb-3">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className="fill-green-600 text-green-600" size={16} />
                                ))}
                            </div>

                            {/* Date */}
                            <div className="text-sm text-gray-500 mb-3">{testimonial.date}</div>

                            {/* Title */}
                            <h4 className="font-bold text-gray-900 mb-3">{testimonial.title}</h4>

                            {/* Text */}
                            <p className="text-sm text-gray-600 mb-4">{testimonial.text}</p>

                            {/* Author */}
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                                    {testimonial.initials}
                                </div>
                                <div className="text-sm font-semibold text-gray-900">{testimonial.author}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;