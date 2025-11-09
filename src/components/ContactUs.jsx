// import React, { useState } from "react";
// import contactImg from "../assets/contact.png"; // replace with your image path

// const ContactUs = () => {
//   const [formData, setFormData] = useState({
//     role: "",
//     name: "",
//     email: "",
//     phone: "",
//     message: "",
//   });
//   const [submitted, setSubmitted] = useState(false);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log(formData); 
//     setSubmitted(true);
//     setFormData({
//       role: "",
//       name: "",
//       email: "",
//       phone: "",
//       message: "",
//     });
//     setTimeout(() => setSubmitted(false), 4000); 
//   };

//   return (
//     <div className="flex flex-col lg:flex-row w-full py-1 px-6 md:px-12 lg:px-0 gap-0">
      
//       <div className="lg:w-1/2 flex justify-center items-center">
//         <img src={contactImg} alt="Contact" className="w-full  object-cover" />
//       </div>

      
//       <div className="lg:w-1/2 bg-[#F2F2F2] shadow-lg rounded-xl p-8">
//         <h2 className="text-3xl font-bold mb-4">Be The First To Grow With Banke</h2>
//         <p className="text-gray-600 mb-6 font-thin">
//           Banke International Properties brings you residential and commercial exclusives that are not available elsewhere. Gain priority access, tailored advisory, and investment-ready opportunities today.
//         </p>

//         <form onSubmit={handleSubmit} className="space-y-4">
          
//           <div className="flex items-center gap-6">
//   <p className="">Are you a</p>
//   <label className="flex items-center gap-2">
//     <input
//       type="radio"
//       name="role"
//       value="Developer"
//       checked={formData.role === "Developer"}
//       onChange={handleChange}
//       className="w-4 h-4 accent-[#6ce9b3]"
//     />
//     Developer
//   </label>
//   <label className="flex items-center gap-2">
//     <input
//       type="radio"
//       name="role"
//       value="Brokerage House"
//       checked={formData.role === "Brokerage House"}
//       onChange={handleChange}
//       className="w-4 h-4 accent-[#6ce9b3]"
//     />
//     Brokerage House
//   </label>
// </div>


          
//           <input
//             type="text"
//             name="name"
//             value={formData.name}
//             onChange={handleChange}
//             placeholder="Name"
//             required
//             className="w-full border border-gray-300 rounded-lg p-3 focus:ring-0 focus:ring-[#9A9A9A] outline-none"
//           />

          
//           <input
//             type="email"
//             name="email"
//             value={formData.email}
//             onChange={handleChange}
//             placeholder="Email"
//             required
//             className="w-full border border-gray-300 rounded-lg p-3 focus:ring-0 focus:ring-[#9A9A9A] outline-none"
//           />

          
//           <input
//             type="tel"
//             name="phone"
//             value={formData.phone}
//             onChange={handleChange}
//             placeholder="Phone Number"
//             required
//             className="w-full border border-gray-300 rounded-lg p-3 focus:ring-0 focus:ring-[#9A9A9A] outline-none"
//           />

          
//           <textarea
//             name="message"
//             value={formData.message}
//             onChange={handleChange}
//             placeholder="Message"
//             rows={4}
//             className="w-full border border-gray-300 rounded-lg p-3 focus:ring-0 focus:ring-[#9A9A9A] outline-none"
//           />

//          <button
//   type="submit"
//   className="bg-white border border-[#1D1D1D] hover:bg-[#9A9A9A] text-black font-semibold px-4 py-2 text-sm rounded-lg w-40 transition"
// >
//   Enquire Now
// </button>
//         </form>

//         {submitted && (
//           <div className="mt-4 p-4 bg-green-100 text-green-800 rounded-lg text-center">
//             Your enquiry has been submitted successfully!
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ContactUs;
import React, { useState } from "react";
import Swal from "sweetalert2";
import contactImg from "../assets/contact.png";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    role: "",
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData); //  API 

    
    Swal.fire({
      icon: "success",
      title: "Thank You for registering",
      text: "Your enquiry has been submitted successfully! Our team will get back to you shortly.",
      confirmButtonColor: "#4BCC94",
    });

    
    setFormData({
      role: "",
      name: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  return (
    <div className="flex flex-col lg:flex-row w-full py-1 px-6 md:px-12 lg:px-0 gap-0">
      <div className="lg:w-1/2 flex justify-center items-center">
        <img src={contactImg} alt="Contact" className="w-full object-cover" />
      </div>

      <div className="lg:w-1/2 bg-[#F2F2F2] shadow-lg rounded-xl p-8">
        <h2 className="text-3xl font-bold mb-4">Be The First To Grow With Banke</h2>
        <p className="text-gray-600 mb-6 font-thin">
          Banke International Properties brings you residential and commercial exclusives that are not available elsewhere. Gain priority access, tailored advisory, and investment-ready opportunities today.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex items-center gap-6">
            <p className="">Are you a</p>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="role"
                value="Developer"
                checked={formData.role === "Developer"}
                onChange={handleChange}
                className="w-4 h-4 accent-[#6ce9b3]"
              />
              Developer
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="role"
                value="Brokerage House"
                checked={formData.role === "Brokerage House"}
                onChange={handleChange}
                className="w-4 h-4 accent-[#6ce9b3]"
              />
              Brokerage House
            </label>
          </div>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Name"
            required
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-0 focus:ring-[#9A9A9A] outline-none"
          />

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            required
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-0 focus:ring-[#9A9A9A] outline-none"
          />

          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone Number"
            required
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-0 focus:ring-[#9A9A9A] outline-none"
          />

          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Message"
            rows={4}
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-0 focus:ring-[#9A9A9A] outline-none"
          />

          <button
            type="submit"
            className="bg-white border border-[#1D1D1D] hover:bg-[#9A9A9A] text-black font-semibold px-4 py-2 text-sm rounded-lg w-40 transition"
          >
            Enquire Now
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactUs;
