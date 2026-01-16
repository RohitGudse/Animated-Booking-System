// import React from 'react';
// import { HardHat, Facebook, Twitter, Instagram, Linkedin, ArrowRight } from 'lucide-react';

// export const Footer: React.FC = () => {
//   return (
//     <footer className="bg-gray-900 text-white">
//       <div className="container mx-auto px-4 md:px-6 py-12">
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//           <div>
//             <div className="flex items-center gap-2 mb-6">
//               <HardHat className="w-8 h-8 text-yellow-400" />
//               <span className="font-bold text-xl">ConstructPro</span>
//             </div>
//             <p className="text-gray-400 mb-6">
//               Building excellence through innovation, quality, and dedication to every project we undertake.
//             </p>
//             <div className="flex gap-4">
//               <a href="#" className="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors duration-300">
//                 <Facebook className="w-5 h-5" />
//               </a>
//               <a href="#" className="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors duration-300">
//                 <Twitter className="w-5 h-5" />
//               </a>
//               <a href="#" className="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors duration-300">
//                 <Instagram className="w-5 h-5" />
//               </a>
//               <a href="#" className="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors duration-300">
//                 <Linkedin className="w-5 h-5" />
//               </a>
//             </div>
//           </div>
          
//           <div>
//             <h3 className="text-lg font-bold mb-6">Our Services</h3>
//             <ul className="space-y-3">
//               {['Infrastructure Development', 'Commercial Construction', 'Industrial Facilities', 'Renovation & Retrofitting', 'Project Management'].map(service => (
//                 <li key={service}>
//                   <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors duration-200 flex items-center">
//                     <ArrowRight className="w-4 h-4 mr-2" />
//                     {service}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </div>
          
//           <div>
//             <h3 className="text-lg font-bold mb-6">Quick Links</h3>
//             <ul className="space-y-3">
//               {['About Us', 'Projects', 'Our Team', 'Testimonials', 'Contact', 'Career'].map(link => (
//                 <li key={link}>
//                   <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors duration-200 flex items-center">
//                     <ArrowRight className="w-4 h-4 mr-2" />
//                     {link}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </div>
          
//           <div>
//             <h3 className="text-lg font-bold mb-6">Newsletter</h3>
//             <p className="text-gray-400 mb-4">
//               Subscribe to our newsletter to receive updates on our latest projects and industry insights.
//             </p>
//             <form className="mb-4">
//               <div className="flex">
//                 <input 
//                   type="email" 
//                   placeholder="Your email address" 
//                   className="px-4 py-3 bg-gray-800 text-white rounded-l-md focus:outline-none flex-grow"
//                 />
//                 <button 
//                   type="submit"
//                   className="bg-yellow-500 hover:bg-yellow-600 px-4 rounded-r-md transition-colors duration-300"
//                 >
//                   Subscribe
//                 </button>
//               </div>
//             </form>
//             <p className="text-gray-400 text-sm">
//               By subscribing, you agree to our Privacy Policy and consent to receive updates from our company.
//             </p>
//           </div>
//         </div>
        
//         <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
//           <p className="text-gray-400 mb-4 md:mb-0">&copy; 2025 ConstructPro. All rights reserved.</p>
//           <div className="flex gap-6">
//             <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors duration-200">Privacy Policy</a>
//             <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors duration-200">Terms of Service</a>
//             <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors duration-200">Sitemap</a>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };