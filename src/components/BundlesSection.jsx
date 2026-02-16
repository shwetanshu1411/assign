import BundleCard from "./BundleCard";

export default function BundlesSection({ products }) {
  return (
    <section className="py-20 bg-[#f8f5ef]">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
         Our Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <BundleCard key={product.id} product={product} />
          ))}
        </div>

      </div>
    </section>
  );
}
