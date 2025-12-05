import { useState } from "react";
import { RevealOnScroll } from "../RevealOnScroll";
import emailjs from 'emailjs-com';

export const Contact = () => {

    const [formData, setFormData] = useState({
        name:"",
        email:"",
        message:""
    });

    const handleSubmit=(e)=>{
        e.preventDefault();

        emailjs.sendForm(import.meta.env.VITE_SERVICE_ID, import.meta.env.VITE_TEMPLATE_ID, e.target, import.meta.env.VITE_PUBLIC_KEY).then(() => {
            alert("Message sent successfully!");
            setFormData({name:"", email:"", message:""});
        }).catch(() => alert("Oops! Something went wrong. Please try again."));
    }

    return (
        <section id="contact" className="min-h-screen flex items-center justify-center py-20 px-2">
  <RevealOnScroll>
    <div className="w-full max-w-full sm:max-w-xl md:max-w-3xl mx-auto px-4">
      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-8 text-center bg-clip-text text-transparent bg-linear-to-r from-blue-500 to-cyan-400">
        Get In Touch
      </h2>
      <form className="space-y-6" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          placeholder="Name..."
          required
          className="w-full max-w-full bg-white/5 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        />
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
          placeholder="example@gmail.com"
          required
          className="w-full max-w-full bg-white/5 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        />
        <textarea
          name="message"
          value={formData.message}
          onChange={(e) => setFormData({...formData, message: e.target.value})}
          rows={5}
          placeholder="Your Message..."
          required
          className="w-full max-w-full bg-white/5 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="w-full max-w-full bg-blue-600 text-white py-3 px-6 rounded font-medium transition duration-300 ease-in-out hover:shadow-lg"
        >
          Send Message
        </button>
      </form>
    </div>
  </RevealOnScroll>
</section>

    );
};   


