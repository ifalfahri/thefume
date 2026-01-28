export default function Footer() {
  return (
    <footer className="bg-background-light pt-20 overflow-hidden border-t border-gray-200">
      <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-8 mb-20">
        <div className="md:col-span-5 relative">
          <h3 className="font-sans font-bold text-2xl md:text-3xl text-gray-900 mb-2 uppercase">
            Find Your{" "}
            <span className="font-display italic font-normal capitalize">
              Signature
            </span>
          </h3>
          <p className="font-serif italic text-gray-500 mb-8">
            Explore the Glass Collection
          </p>
          <div className="flex gap-2 mt-6">
            {["Women", "Men", "Unisex"].map((cat) => (
              <span
                key={cat}
                className="px-4 py-1 bg-gray-100 rounded-full text-xs text-gray-600 cursor-pointer hover:bg-gray-200 transition"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>

        <div className="md:col-span-4 flex flex-col justify-start md:pl-20">
          <ul className="space-y-4 text-sm font-medium text-gray-900">
            {[
              "Home",
              "All Products (32)",
              "All Scents (18)",
              "Collaborations (7)",
            ].map((item) => (
              <li
                key={item}
                className="flex justify-between items-center group cursor-pointer hover:text-gray-500 transition"
              >
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3 flex flex-col justify-between items-end">
          <button className="bg-accent text-white hover:bg-orange-600 px-6 py-2 rounded-full text-sm font-medium flex items-center gap-2 mb-10 transition shadow-lg cursor-pointer">
            Order Now{" "}
            <span className="material-symbols-outlined text-xs text-white rounded-full p-0.5">
              arrow_outward
            </span>
          </button>
        </div>
      </div>

      <div className="border-t border-gray-200">
        <h1 className="font-sans font-bold uppercase text-[12vw] leading-[0.8] text-center text-gray-900 tracking-tighter py-4">
          The
          <span className="font-display italic font-light lowercase">fume</span>
        </h1>
      </div>

      <div className="border-t border-gray-200 py-6">
        <div className="max-w-[1400px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>Copyright 2025 Thefume. All rights reserved</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-gray-900 transition">
              Terms & Conditions
            </a>
            <a href="#" className="hover:text-gray-900 transition">
              Privacy & Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
