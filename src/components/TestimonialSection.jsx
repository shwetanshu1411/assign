"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Arush Gangwani",
    review:
      "Moong Jor has been a fantastic snack discovery for me — it's light, crunchy, and full of flavor. It's the perfect guilt-free snack that satisfies my cravings while aligning with my health-conscious lifestyle.",
    product: "High Protein Moong Jor",
    price: "From Rs. 89",
    image: "/images/demo/product1.png",
  },
  {
    id: 2,
    name: "Monika Tanwar",
    review:
      "Svasthyaa’s snacks are full of taste and fiber. I feel healthier switching to these snacks.",
    product: "Chola Fada",
    price: "From Rs. 99",
    image: "/images/demo/product2.png",
  },
  {
    id: 3,
    name: "Rahul Sharma",
    review:
      "Best healthy snack option available. Light, tasty and protein packed!",
    product: "Moong Jor",
    price: "From Rs. 79",
    image: "/images/demo/product3.png",
  },
];

export default function TestimonialSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-28 bg-[#f3eee7] overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <h2 className="text-4xl md:text-5xl font-bold mb-16">
          What Our Customers Say
        </h2>

        {/* Slider Wrapper */}
        <div className="relative overflow-hidden">

          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{
              transform: `translateX(-${active * 100}%)`,
            }}
          >
            {testimonials.map((item, index) => (
              <div
                key={item.id}
                className="min-w-full flex justify-center"
              >
                <div className="w-[90%] md:w-[65%] bg-white rounded-3xl shadow-xl p-10 text-left">

                  {/* Stars */}
                  <div className="flex gap-1 text-green-600 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={18} fill="currentColor" />
                    ))}
                  </div>

                  {/* Review */}
                  <p className="text-lg text-gray-700 leading-relaxed">
                    {item.review}
                  </p>

                  {/* Name */}
                  <p className="mt-6 font-semibold text-gray-900">
                    {item.name}
                  </p>

                  {/* Product */}
                  <div className="mt-6 flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.product}
                      className="h-14 w-14 object-contain rounded-md"
                    />
                    <div>
                      <p className="text-sm font-medium">
                        {item.product}
                      </p>
                      <p className="text-sm text-gray-500">
                        {item.price}
                      </p>
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="mt-12 flex justify-center gap-3">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActive(index)}
              className={`h-3 w-3 rounded-full transition ${
                active === index
                  ? "bg-green-600 scale-125"
                  : "bg-gray-400"
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
