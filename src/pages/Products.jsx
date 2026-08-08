import ProductCard from "../components/ProductCard";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

function Products({ showTitle = true, pt }) {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchParams] = useSearchParams();
  const categoryQuery = searchParams.get("category");
  const searchQuery = searchParams.get("search");

  useEffect(() => {
    fetch("/products.json")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
      });
  }, []);

  useEffect(() => {
    let filtered = products;

    if (categoryQuery) {
      filtered = filtered.filter(
        (product) =>
          product?.category?.toLowerCase() === categoryQuery?.toLowerCase(),
      );
    }

    if (searchQuery) {
      filtered = filtered.filter((product) =>
        product?.title?.toLowerCase().includes(searchQuery?.toLowerCase()),
      );
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFilteredProducts(filtered);
  }, [categoryQuery, searchQuery, products]);

  let pageTitle = "All Products";
  if (categoryQuery) pageTitle = `${categoryQuery} Products`;
  if (searchQuery) pageTitle = `Search Results for "${searchQuery}"`;

  return (
    <div className="bg-gray-100">
      {showTitle && (
        <h1 className="text-center font-bold text-3xl mb-6 text-black pt-20">
          {pageTitle}
        </h1>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-5 w-full place-items-center my-7">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            img={product.img}
            title={product.title}
            price={product.price}
          />
        ))}
      </div>
    </div>
  );
}

export default Products;
