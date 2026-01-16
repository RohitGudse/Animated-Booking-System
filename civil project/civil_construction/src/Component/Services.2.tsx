// import { Building2, Hammer, Loader as Road, Warehouse } from 'lucide-react';
// import React from 'react';
// import { ServiceCard } from './Services';



// export const Services: React.FC = () => {
//     const services = [
//         {
//             icon: <Road className="w-8 h-8" />,
//             title: "Infrastructure Development",
//             description: "We specialize in roads, bridges, and public infrastructure projects with precision engineering and durable results."
//         },
//         {
//             icon: <Building2 className="w-8 h-8" />,
//             title: "Commercial Construction",
//             description: "From office buildings to retail spaces, we deliver commercial projects on time and within budget."
//         },
//         {
//             icon: <Warehouse className="w-8 h-8" />,
//             title: "Industrial Facilities",
//             description: "Custom industrial facilities designed for efficiency, safety, and long-term operational success."
//         },
//         {
//             icon: <Hammer className="w-8 h-8" />,
//             title: "Renovation & Retrofitting",
//             description: "Modernizing existing structures with minimal disruption and maximum value enhancement."
//         }
//     ];

//     return (
//         <section id="services" className="py-20 bg-gray-50">
//             <div className="container mx-auto px-4 md:px-6">
//                 <div className="text-center mb-16">
//                     <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
//                     <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
//                     <p className="text-lg text-gray-600 max-w-2xl mx-auto">
//                         We offer comprehensive construction solutions tailored to meet your specific project requirements.
//                     </p>
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//                     {services.map((service, index) => (
//                         <ServiceCard
//                             key={index}
//                             icon={service.icon}
//                             title={service.title}
//                             description={service.description} />
//                     ))}
//                 </div>

//                 <div className="mt-16 text-center">
//                     <a
//                         href="#contact"
//                         className="inline-block bg-blue-800 hover:bg-blue-900 text-white font-medium px-8 py-3 rounded-md transition-all duration-300"
//                     >
//                         Discuss Your Project
//                     </a>
//                 </div>
//             </div>
//         </section>
//     );
// };
