import React from 'react'

export default function contact() {
  return (
    <>
    <div className="container mx-auto px-4">
      <h1 className="text-4xl font-bold py-10 fade-in-up">Let's Contact Us</h1>

      <div className="grid md:grid-cols-2 gap-16 mb-20">
        {/* 1st Column: Contact Form */}
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 fade-in-up h-fit">
          <form className="flex flex-col">
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
              <input
                type="tel"
                placeholder="Enter your phone number"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-800 focus:border-transparent outline-none"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-800 focus:border-transparent outline-none"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
              <textarea
                rows={4}
                placeholder="How can we help you?"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-800 focus:border-transparent outline-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="bg-[#8B0000] text-white py-3 px-6 rounded-md hover:bg-red-900 transition-colors font-semibold shadow-lg"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* 2nd Column: Social Media & Contact Boxes */}
        <div className="space-y-8">
          <div className="fade-in-up">
            <h1 className="text-2xl font-bold mb-6 text-[#354550]">Connect with us</h1>
            <div className="flex gap-6 text-[#354550]">
              <a href="#" className="hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="#" className="hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" className="hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </a>
            </div>
          </div>

          <div className="space-y-6 max-w-md ">
            {/* Box 1: Location */}
            <div className="border-2 border-[#354550] bg-[#EAF4FF] p-5 rounded-xl flex flex-col items-center text-center shadow-sm fade-in-up">
              <svg xmlns="http://www.w3.org/2000/svg" width="36" height="32" viewBox="0 0 24 24" fill="none" stroke="#354550" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="mb-3"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              <p className="font-bold text-[#354550] text-lg">Our Location</p>
              <p className="text-gray-700 mt-1">BMS School Campus, Main Road, New Delhi, India</p>
            </div>

            {/* Box 2: Call */}
            <div className="border-2 border-[#354550] bg-[#EAF4FF] p-5 rounded-xl flex flex-col items-center text-center shadow-sm fade-in-up">
              <svg xmlns="http://www.w3.org/2000/svg" width="36" height="32" viewBox="0 0 24 24" fill="none" stroke="#354550" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="mb-3"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.71 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              <p className="font-bold text-[#354550] text-lg">Call Us Now</p>
              <p className="text-gray-700 mt-1 font-mono font-semibold">+91 98765 43210</p>
              <p className="text-xs text-gray-500 mt-2">Humari team aapki madad ke liye hamesha taiyar hai.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}
