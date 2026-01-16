// import React from 'react';


// type ValueProps = {

//   title: string;
//   description: string;
// };

// const ValueCard: React.FC<ValueProps> = ({ icon, title, description }) => {
//   return (
//     <div className="flex gap-4">
//       <div className="flex-shrink-0 text-yellow-500">
//         {icon}
//       </div>
//       <div>
//         <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>
//         <p className="text-gray-600">{description}</p>
//       </div>
//     </div>
//   );
// };

// export const About = () => {
//   const values = [
//     {
//       icon: <Award className="w-6 h-6" />,
//       title: "Quality Excellence",
//       description: "We maintain the highest standards of quality throughout every phase of construction."
//     },
//     {
//       icon: <Target className="w-6 h-6" />,
//       title: "Client Focus",
//       description: "We prioritize understanding and meeting our clients' specific needs and expectations."
//     },
//     {
//       icon: <Clock className="w-6 h-6" />,
//       title: "Timely Delivery",
//       description: "We commit to completing projects on schedule without compromising quality."
//     },
//     {
//       icon: <Users className="w-6 h-6" />,
//       title: "Expert Team",
//       description: "Our skilled professionals bring extensive experience and innovation to every project."
//     }
//   ];

//   return (
//     <section id="about" className="py-20 bg-gray-50">
//       <div className="container mx-auto px-4 md:px-6">
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//           <div>
//             <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">About Our Company</h2>
//             <div className="w-24 h-1 bg-yellow-500 mb-6"></div>
//             <p className="text-gray-600 mb-6">
//               Founded in 2000, ConstructPro has grown to become a leading civil construction company with a reputation 
//               for excellence and reliability. With over two decades of experience, we've successfully delivered hundreds 
//               of projects across various sectors.
//             </p>
//             <p className="text-gray-600 mb-8">
//               Our team of 120+ skilled professionals includes engineers, project managers, and specialized construction 
//               experts who work together to deliver exceptional results. We combine traditional construction expertise with 
//               modern technology and sustainable practices to create structures that stand the test of time.
//             </p>
            
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//               {values.map((value, index) => (
//                 <ValueCard 
//                   key={index}
//                   icon={value.icon}
//                   title={value.title}
//                   description={value.description}
//                 />
//               ))}
//             </div>
//           </div>
          
//           <div className="relative">
//             <div className="relative z-10 rounded-lg overflow-hidden shadow-xl">
//               <img 
//                 src="https://images.pexels.com/photos/2760243/pexels-photo-2760243.jpeg?auto=compress&cs=tinysrgb&w=1600" 
//                 alt="Construction team" 
//                 className="w-full h-auto"
//               />
//             </div>
//             <div className="absolute top-8 -right-8 bottom-8 -left-8 bg-blue-800 rounded-lg -z-10"></div>
            
//             <div className="absolute -bottom-8 right-12 bg-yellow-500 rounded-lg p-6 shadow-lg">
//               <div className="flex gap-8">
//                 <div className="text-center">
//                   <p className="text-4xl font-bold text-white">20+</p>
//                   <p className="text-white font-medium">Years Experience</p>
//                 </div>
//                 <div className="text-center">
//                   <p className="text-4xl font-bold text-white">500+</p>
//                   <p className="text-white font-medium">Projects Completed</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };