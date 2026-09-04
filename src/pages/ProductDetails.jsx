import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import AddToCart from "../components/AddToCart";

const DUMMY_DETAILS = {
  type: "Outerwear",
  trip: "Trail",
  climate: "All-Weather",
  condition: "New",
};

const DUMMY_SPEC = {
  fabric: "12oz waxed canvas (100% cotton)",
  lining: "8oz mackinaw wool (100% virgin wool)",
  hardware: "Solid brass YKK",
  origin: "Cut and sewn in Seattle, WA",
  repair: "Lifetime free repair",
  weight: "1.4 kg / 3.1 lb",
};

function ProductDetails() {
  const { id } = useParams();
  const [products, setProducts] = useState([]);
  const [showSpec, setShowSpec] = useState(true);

  useEffect(() => {
    fetch("/products.json")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <h2 className="text-gray-400 text-sm">Loading...</h2>
      </div>
    );
  }

  const rating = product.rating ?? 4.9;
  const reviewsCount = product.reviewsCount ?? "1.5K";
  const originalPrice = product.originalPrice ?? product.price + 155;
  const details = { ...DUMMY_DETAILS, ...(product.details || {}) };
  const spec = { ...DUMMY_SPEC, ...(product.materialSpec || {}) };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-5xl mx-auto px-6 md:px-10 py-16 grid grid-cols-1 md:grid-cols-2 gap-16">
        {/* Image */}
        <div className=" flex items-center justify-center rounded-sm">
          <img
            src={product.img}
            alt={product.title}
            className="w-full h-[480px] object-contain p-6"
          />
        </div>

        {/* Details */}
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-amber-500">★</span>
            <span className="font-medium text-gray-900">{rating}</span>
            <span className="text-gray-400">({reviewsCount} reviews)</span>
          </div>

          <h1 className="font-serif text-3xl text-gray-900">
            {product.title}
          </h1>

          <div className="flex items-center gap-3">
            <span className="text-xl font-semibold text-gray-900">
              ${product.price}
            </span>
            <span className="text-gray-400 line-through text-lg">
              ${originalPrice}
            </span>
          </div>

          <div className="h-px bg-gray-200" />

          {/* Details grid */}
          <h3 className="text-xs font-semibold tracking-wide text-gray-400">
            DETAILS
          </h3>
          <div className="grid grid-cols-2 gap-y-3 text-sm">
            <span className="text-gray-400">Type</span>
            <span className="font-mono text-gray-800">{details.type}</span>
            <span className="text-gray-400">Trip</span>
            <span className="font-mono text-gray-800">{details.trip}</span>
            <span className="text-gray-400">Climate</span>
            <span className="font-mono text-gray-800">{details.climate}</span>
            <span className="text-gray-400">Condition</span>
            <span className="font-mono text-gray-800">
              {details.condition}
            </span>
          </div>

          <div className="h-px bg-gray-200" />

          {/* Material spec */}
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-semibold tracking-wide text-gray-400">
              MATERIAL SPEC
            </h3>
            <button
              onClick={() => setShowSpec(!showSpec)}
              className="text-xs text-gray-500 underline"
            >
              {showSpec ? "Show Less" : "Show More"}
            </button>
          </div>
          {showSpec && (
            <div className="grid grid-cols-2 gap-y-3 text-sm">
              {Object.entries(spec).map(([key, value]) => (
                <div className="contents" key={key}>
                  <span className="text-gray-400 capitalize">{key}</span>
                  <span className="font-mono text-gray-800">{value}</span>
                </div>
              ))}
            </div>
          )}

          <div className="h-px bg-gray-200" />

          <p className="text-gray-600 text-sm leading-relaxed">
            {product.describtion}
          </p>

          <div className="pt-2">
            <AddToCart />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;