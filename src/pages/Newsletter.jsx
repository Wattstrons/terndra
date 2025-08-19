import React, { useState } from 'react';
import { Mail } from 'lucide-react';

const Newsletter = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Newsletter subscription:', email);
    setEmail('');
  };

  return (
    <section 
      className="w-full py-24"
      style={{
        background: "linear-gradient(0deg, rgba(76, 150, 188, 0.3), rgba(76, 150, 188, 0.3)), #FFFFFF"
      }}
    >
      <div className="max-w-[1304px] mx-auto px-4">
        <div className="flex items-center justify-between max-w-[979px] mx-auto">
          {/* Left Side - Connect Section */}
          <div className="flex items-center gap-4">
            <div className="w-[52px] h-[52px] bg-gray-600 rounded-lg flex items-center justify-center">
              <Mail className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-medium text-gray-800">Connect With Us</h3>
              <p className="text-base text-gray-600">Let's make your journey smoother</p>
            </div>
          </div>

          {/* Right Side - Newsletter Form */}
          <form onSubmit={handleSubmit} className="flex items-center gap-4">
            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-white border border-gray-300 rounded-xl px-4 py-3 w-[389px] text-sm text-gray-600 placeholder-gray-600 outline-none focus:border-blue-500"
              required
            />
            <button
              type="submit"
              className="bg-[#3582E6] text-white px-4 py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;