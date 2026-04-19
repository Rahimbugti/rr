export default function Contact() {
  return (
    <section id="contact" className="relative py-24 bg-[#141414] px-6">

      {/* 🔥 TOP CURVE */}
      <div className="absolute top-0 left-0 w-full rotate-180 leading-none">
        <svg viewBox="0 0 1440 320">
          <path
            fill="#000000"
            d="M0,224L80,213.3C160,203,320,181,480,165.3C640,149,800,139,960,160C1120,181,1280,235,1360,261.3L1440,288V320H0Z"
          ></path>
        </svg>
      </div>

      <h2 className="text-3xl text-center text-red-500 mb-12 font-bold">
        Contact Me
      </h2>

      {/* Container */}
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        {/* Image Side */}
        <div className="flex justify-center">
          <img
            src="/hh.jpeg" // yahan apni image link lagana
            className="w-64 h-64 object-cover rounded-2xl border-4 border-red-600 shadow-lg hover:scale-105 transition"
          />
        </div>

        {/* Info Side */}
        <div className="bg-black p-8 rounded-xl border border-gray-800">

          <p className="text-gray-300 mb-3">
            📞 Phone: <span className="text-white">03335795559</span>
          </p>

          <p className="text-gray-300 mb-3">
            💬 WhatsApp: <span className="text-white">03335795559</span>
          </p>

          <p className="text-gray-300 mb-6">
            📧 Email: <span className="text-white">bugtirahim450@gmail.com</span>
          </p>

          <a
            href="https://wa.me/923335795559"
            className="inline-block px-6 py-3 bg-red-600 hover:bg-red-700 rounded-full transition shadow-lg"
          >
            Message on WhatsApp
          </a>

        </div>
      </div>
    </section>
  );
}