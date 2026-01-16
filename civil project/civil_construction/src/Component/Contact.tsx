// import React, { useState } from 'react';
// import { MapPin, Phone, Mail, Clock } from 'lucide-react';

// export const Contact: React.FC = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     service: '',
//     message: ''
//   });

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     // In a real implementation, you would send this data to your backend or email service
//     alert('Thank you for your message. We will contact you shortly!');
//     setFormData({
//       name: '',
//       email: '',
//       phone: '',
//       service: '',
//       message: ''
//     });
//   };

//   return (
//     <section id="contact" className="py-20 bg-gray-50">
//       <div className="container mx-auto px-4 md:px-6">
//         <div className="text-center mb-16">
//           <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Contact Us</h2>
//           <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
//           <p className="text-lg text-gray-600 max-w-2xl mx-auto">
//             Have a project in mind or need a quote? Get in touch with our team today.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
//           <div className="bg-white rounded-lg shadow-sm p-8">
//             <h3 className="text-2xl font-bold text-gray-800 mb-6">Send Us a Message</h3>
            
//             <form onSubmit={handleSubmit}>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
//                 <div>
//                   <label htmlFor="name" className="block text-gray-700 font-medium mb-2">Full Name</label>
//                   <input
//                     type="text"
//                     id="name"
//                     name="name"
//                     value={formData.name}
//                     onChange={handleChange}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     required
//                   />
//                 </div>
//                 <div>
//                   <label htmlFor="email" className="block text-gray-700 font-medium mb-2">Email Address</label>
//                   <input
//                     type="email"
//                     id="email"
//                     name="email"
//                     value={formData.email}
//                     onChange={handleChange}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     required
//                   />
//                 </div>
//               </div>
              
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
//                 <div>
//                   <label htmlFor="phone" className="block text-gray-700 font-medium mb-2">Phone Number</label>
//                   <input
//                     type="tel"
//                     id="phone"
//                     name="phone"
//                     value={formData.phone}
//                     onChange={handleChange}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//                 <div>
//                   <label htmlFor="service" className="block text-gray-700 font-medium mb-2">Service Needed</label>
//                   <select
//                     id="service"
//                     name="service"
//                     value={formData.service}
//                     onChange={handleChange}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="">Select a service</option>
//                     <option value="Infrastructure">Infrastructure Development</option>
//                     <option value="Commercial">Commercial Construction</option>
//                     <option value="Industrial">Industrial Facilities</option>
//                     <option value="Renovation">Renovation & Retrofitting</option>
//                     <option value="Other">Other</option>
//                   </select>
//                 </div>
//               </div>
              
//               <div className="mb-6">
//                 <label htmlFor="message" className="block text-gray-700 font-medium mb-2">Your Message</label>
//                 <textarea
//                   id="message"
//                   name="message"
//                   value={formData.message}
//                   onChange={handleChange}
//                   rows={5}
//                   className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   required
//                 ></textarea>
//               </div>
              
//               <button
//                 type="submit"
//                 className="bg-blue-800 hover:bg-blue-900 text-white font-medium px-8 py-3 rounded-md transition-all duration-300"
//               >
//                 Send Message
//               </button>
//             </form>
//           </div>
          
//           <div>
//             <div className="bg-blue-800 rounded-lg shadow-sm p-8 text-white mb-6">
//               <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              
//               <div className="space-y-6">
//                 <div className="flex gap-4">
//                   <MapPin className="w-6 h-6 flex-shrink-0 text-yellow-400" />
//                   <div>
//                     <p className="font-medium">Our Location</p>
//                     <p>123 Construction Avenue, Suite 400</p>
//                     <p>New York, NY 10001</p>
//                   </div>
//                 </div>
                
//                 <div className="flex gap-4">
//                   <Phone className="w-6 h-6 flex-shrink-0 text-yellow-400" />
//                   <div>
//                     <p className="font-medium">Call Us</p>
//                     <p>(555) 123-4567</p>
//                     <p>(555) 987-6543</p>
//                   </div>
//                 </div>
                
//                 <div className="flex gap-4">
//                   <Mail className="w-6 h-6 flex-shrink-0 text-yellow-400" />
//                   <div>
//                     <p className="font-medium">Email Us</p>
//                     <p>info@constructpro.com</p>
//                     <p>projects@constructpro.com</p>
//                   </div>
//                 </div>
                
//                 <div className="flex gap-4">
//                   <Clock className="w-6 h-6 flex-shrink-0 text-yellow-400" />
//                   <div>
//                     <p className="font-medium">Business Hours</p>
//                     <p>Monday - Friday: 8:00 AM - 6:00 PM</p>
//                     <p>Saturday: 9:00 AM - 2:00 PM</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
            
//             <div className="bg-white rounded-lg shadow-sm p-8">
//               <h3 className="text-xl font-bold text-gray-800 mb-4">Request a Quote</h3>
//               <p className="text-gray-600 mb-6">
//                 Need a detailed quote for your upcoming project? Our team is ready to prepare a comprehensive estimate for you.
//               </p>
//               <a 
//                 href="#" 
//                 className="inline-block bg-yellow-500 hover:bg-yellow-600 text-white font-medium px-8 py-3 rounded-md transition-all duration-300"
//               >
//                 Request a Quote
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };s