// import React, { useState } from 'react';
// import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

// type Testimonial = {
//   id: number;
//   name: string;
//   position: string;
//   company: string;
//   content: string;
//   rating: number;
// };

// export const Testimonials: React.FC = () => {
//   const testimonials: Testimonial[] = [
//     {
//       id: 1,
//       name: "Robert Johnson",
//       position: "Director of Operations",
//       company: "Metro Development Corp",
//       content: "ConstructPro delivered our office complex on time and within budget. Their attention to detail and quality workmanship exceeded our expectations. We've already engaged them for our next project.",
//       rating: 5
//     },
//     {
//       id: 2,
//       name: "Sarah Williams",
//       position: "City Engineer",
//       company: "Westlake Municipality",
//       content: "The infrastructure project ConstructPro completed for our city was exemplary. Their team navigated complex regulations and challenging terrain with professionalism and expertise.",
//       rating: 5
//     },
//     {
//       id: 3,
//       name: "Michael Chang",
//       position: "Facility Manager",
//       company: "Advanced Manufacturing Inc",
//       content: "Our new production facility needed to meet specific requirements for our equipment. The ConstructPro team worked closely with us to ensure every detail was perfect. Highly recommended for industrial projects.",
//       rating: 4
//     },
//   ];

//   const [currentIndex, setCurrentIndex] = useState(0);

//   const nextTestimonial = () => {
//     setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
//   };

//   const prevTestimonial = () => {
//     setCurrentIndex((prevIndex) => 
//       prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
//     );
//   };

//   return (
//     <section className="py-20 bg-white">
//       <div className="container mx-auto px-4 md:px-6">
//         <div className="text-center mb-16">
//           <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
//           <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
//           <p className="text-lg text-gray-600 max-w-2xl mx-auto">
//             Don't just take our word for it. Hear from our satisfied clients about their experience working with us.
//           </p>
//         </div>

//         <div className="max-w-4xl mx-auto relative">
//           <div className="bg-gray-50 rounded-lg p-8 md:p-12 shadow-sm">
//             <div className="flex mb-6">
//               {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
//                 <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
//               ))}
//               {[...Array(5 - testimonials[currentIndex].rating)].map((_, i) => (
//                 <Star key={i + testimonials[currentIndex].rating} className="w-5 h-5 text-gray-300" />
//               ))}
//             </div>
            
//             <blockquote className="text-lg md:text-xl text-gray-700 italic mb-8">
//               "{testimonials[currentIndex].content}"
//             </blockquote>
            
//             <div className="flex items-center">
//               <div className="w-12 h-12 bg-blue-800 rounded-full flex items-center justify-center text-white font-bold text-lg">
//                 {testimonials[currentIndex].name.charAt(0)}
//               </div>
//               <div className="ml-4">
//                 <p className="font-bold text-gray-800">{testimonials[currentIndex].name}</p>
//                 <p className="text-gray-600">{testimonials[currentIndex].position}, {testimonials[currentIndex].company}</p>
//               </div>
//             </div>
//           </div>

//           <div className="flex justify-center mt-8 gap-4">
//             <button 
//               onClick={prevTestimonial}
//               className="w-12 h-12 rounded-full bg-gray-100 hover:bg-blue-800 hover:text-white flex items-center justify-center transition-all duration-300"
//               aria-label="Previous testimonial"
//             >
//               <ChevronLeft className="w-6 h-6" />
//             </button>
//             <button 
//               onClick={nextTestimonial}
//               className="w-12 h-12 rounded-full bg-gray-100 hover:bg-blue-800 hover:text-white flex items-center justify-center transition-all duration-300"
//               aria-label="Next testimonial"
//             >
//               <ChevronRight className="w-6 h-6" />
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };