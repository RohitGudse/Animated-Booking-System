import React, { useState } from 'react';

type Project = {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
};

export function Projects() {
    const categories = ['All', 'Infrastructure', 'Commercial', 'Industrial', 'Residential'];
    const [activeCategory, setActiveCategory] = useState('All');

    const projects: Project[] = [
        {
            id: 1,
            title: "Highway Bridge Construction",
            category: "Infrastructure",
            image: "https://images.pexels.com/photos/1134166/pexels-photo-1134166.jpeg?auto=compress&cs=tinysrgb&w=1600",
            description: "A 120-meter bridge connecting two major highways, completed ahead of schedule."
        },
        {
            id: 2,
            title: "Corporate Headquarters",
            category: "Commercial",
            image: "https://images.pexels.com/photos/236705/pexels-photo-236705.jpeg?auto=compress&cs=tinysrgb&w=1600",
            description: "A modern 12-story office building with state-of-the-art facilities and sustainable design."
        },
        {
            id: 3,
            title: "Manufacturing Plant",
            category: "Industrial",
            image: "https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=1600",
            description: "30,000 sq ft manufacturing facility with advanced production systems and safety features."
        },
        {
            id: 4,
            title: "Urban Road Expansion",
            category: "Infrastructure",
            image: "https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=1600",
            description: "Expansion of a 5-kilometer urban road network, including drainage and lighting systems."
        },
        {
            id: 5,
            title: "Luxury Apartment Complex",
            category: "Residential",
            image: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1600",
            description: "A 45-unit luxury apartment complex with premium amenities and underground parking."
        },
        {
            id: 6,
            title: "Shopping Mall Renovation",
            category: "Commercial",
            image: "https://images.pexels.com/photos/3769149/pexels-photo-3769149.jpeg?auto=compress&cs=tinysrgb&w=1600",
            description: "Complete renovation of a 15,000 sq ft shopping mall, modernizing facilities while maintaining operations."
        },
    ];

    const filteredProjects = activeCategory === 'All'
        ? projects
        : projects.filter(project => project.category === activeCategory);

    return (
        <section id="projects" className="py-20 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Projects</h2>
                    <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Explore our portfolio of successful projects delivered with excellence and precision.
                    </p>
                </div>

                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map(category => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-6 py-2 rounded-full transition-all duration-200 ${activeCategory === category
                                    ? 'bg-blue-800 text-white'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProjects.map(project => (
                        <div
                            key={project.id}
                            className="group bg-white overflow-hidden rounded-lg shadow-sm hover:shadow-md transition-all duration-300"
                        >
                            <div className="relative overflow-hidden h-60">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                                    <span className="text-white font-medium px-4 py-2">{project.category}</span>
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-800 mb-2">{project.title}</h3>
                                <p className="text-gray-600 mb-4">{project.description}</p>
                                <a
                                    href="#"
                                    className="text-blue-800 font-medium hover:text-blue-900 transition-colors"
                                >
                                    View Details
                                </a>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <a
                        href="#"
                        className="inline-block border-2 border-blue-800 text-blue-800 font-medium px-8 py-3 rounded-md hover:bg-blue-800 hover:text-white transition-all duration-300"
                    >
                        View All Projects
                    </a>
                </div>
            </div>
        </section>
    );
}