import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import AddToCart from "../components/AddToCart";
function ProductDetails() {
  const { id } = useParams();
  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetch("/products.json")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);
  console.log(id);
  const product = products.find((item) => item.id === Number(id));
  if (!product) {
    return <h2>Loading...</h2>;
  }

  console.log(product);
  return (
    <div
      style={{
        width: "90%",
        margin: "0 auto",
        padding: "80px",
        display: "flex",
      }}
    >
      <img
        src={product.img}
        style={{
          width: "250px",
          marginRight: "30px",
          borderRadius: "30px",
        }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <h1>{product.title}</h1>
        <p>{product.describtion}</p>
        <h2
          style={{
            color: "#588157",
          }}
        >
          ${product.price}
        </h2>
        <AddToCart />
      </div>
    </div>
  );
}

export default ProductDetails;
