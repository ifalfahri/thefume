import "swiper/css";
import "swiper/css/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

const products = [
  {
    name: "Ember",
    price: "$89.99",
    notes: "Patchouli, Vanilla, Tonka Bean",
    tag: "Oud",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCyKTHaisTaIT4Zy4gnpLm4wQG6ycn9GGzHdQ17IEC-E7X8xqqsWtBKHwQZ1zLqk4F1OMMg1HZT82gxXC6tKRuMbCZU3lmx_tErvNAIwTbbbR4zr_Cua0SiBNREgx-NXIv_c04lZPPvio0yXeM7deTESVSYYKVjO4YjrvasKifT3SCpyv_A42ROHgPKqxK0ZZVqyn3_H_ML9UIOKiNQaObiMKeiDBVxwe5pwcqgzke2myt3bdP6VFAPthY5sn7xxu6W77jJaQ6IjE8",
  },
  {
    name: "Verde",
    price: "$92.99",
    notes: "White Musk, Sandalwood",
    tag: "Flora",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDpypZYIaK_QLoOaj6LyUUb6N2vjhYjn1zskuQ1ydJs73Zjsi4YRd-LCC3AbjxILO15CQRdquC_dzI6DYNpRQRpdRpGpcqzimVgfMVSgJIZhY9GvfX-BSTZmHvE-0UaZxRaaZR30kZw-4P32FEpJf5Qo7eSsjhNxGK-TQOCFONnjyhH31xu_kzYXFT7J1VWqB5dwhuVhnfMD-w2oYQJJaBPYdd582S3vOL6g18WJyY-s4LZlGchIFdY6BF1cMiCAU0x3r12Os0Gnrc",
  },
  {
    name: "Bloom",
    price: "$102.99",
    notes: "Cedarwood, Vetiver, Fruity",
    tag: "Noir",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAtIbpf_mdZX9EXV2O-nXq2NmA9J_t2lFT2w5keBZV5zCdFMRdhfcY2OIeroGr5Lezi8U-zz599NwsFftH5-Ozqt91KHxN1VfprljDWRA2h3F1y-RRCTMjOC9RRY9zUbqHL9zlnz_oAXYCr8-L58iTTs1yX-R8qBrupKp3zPlVRvLXpiLIz8c0h7lu3P4en_NzbO596BLURGRIXtDB-SaICd1iRiw_0SlZ8jeuBLx_6WG2RW6VTJTA7eLQ-WS0LOrVMibJbC5bt9iE",
  },
  {
    name: "Aqua",
    price: "Sold Out",
    notes: "Driftwood, Ambergris, Musk",
    tag: "Magic",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD5TveEFtkHxh12AVp9XQy29Q8kQJJT423gppa3fBvoC25Hok1IS5MiTdQqUnJMaKPIRVJ3IVZNqt31xLc3Ktf8r4BbvvNrVKnbO5fU19Zoj0CtWMPgmo-hxWy_HaO3ADb1rDT4zYyPeoLW056vjOpUWoi5Do3kTnoK_N1-2xInz1kYuKqiVdMFk4Lk-0_0uc9sVMyAuZrhwKbtE9DFKDr1yfqpjMT7EdjGieq-nZfdbGl1jAGbVYFYn8gIPqy-7BJZ0sPrsHoZjnA",
  },
];

export default function Collections() {
  return (
    <section className="py-20 bg-background-light">
      <div className="max-w-[1400px] mx-auto px-6 mb-12 flex items-end justify-between">
        <div>
          <h3 className="text-3xl font-display italic font-medium mb-2">
            The Collection (18)
          </h3>
          <p className="text-gray-500 text-sm max-w-xs">
            Explore our translucent, refractive perfume collection.
          </p>
        </div>
        <div className="flex gap-2">
          <button className="swiper-prev-btn w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition cursor-pointer">
            <span className="material-symbols-outlined text-sm">
              arrow_back
            </span>
          </button>
          <button className="swiper-next-btn w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center hover:bg-orange-600 transition cursor-pointer">
            <span className="material-symbols-outlined text-sm">
              arrow_forward
            </span>
          </button>
        </div>
      </div>

      <div className="pl-6 md:pl-[max(2rem,calc((100vw-1400px)/2+2rem))]">
        <Swiper
          modules={[Navigation]}
          spaceBetween={30}
          slidesPerView={1.2}
          navigation={{
            nextEl: ".swiper-next-btn",
            prevEl: ".swiper-prev-btn",
          }}
          breakpoints={{
            640: { slidesPerView: 2.5 },
            1024: { slidesPerView: 3.5 },
          }}
          className="w-full overflow-visible!"
        >
          {products.map((product, index) => (
            <SwiperSlide key={index} className="group cursor-pointer">
              <div className="bg-white/5 rounded-2xl p-6 mb-4 relative overflow-hidden h-96 flex items-center justify-center">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover rounded-xl shadow-xl transition-transform duration-700 group-hover:scale-110"
                />
                {product.tag && (
                  <div className="absolute top-4 right-4 bg-white/50 backdrop-blur px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider text-black">
                    {product.tag}
                  </div>
                )}
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-sans font-bold text-xl text-gray-900">
                    Thefume{" "}
                    <span className="font-display italic font-normal">
                      {product.name}
                    </span>
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">{product.notes}</p>
                </div>
                <span className="font-sans font-medium text-gray-900">
                  {product.price}
                </span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
