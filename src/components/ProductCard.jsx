import AddToCart from "./AddToCart";
import Bton from "./Bton";
import { Link } from "react-router-dom";
function ProductCard({ id, img, title, price }) {
  return (
   <div className="card bg-base-100 w-96 shadow-sm  ">
  <figure>
    <img
    className="object-contain h-90 w-full"
      src={img}
      alt="Shoes" />
  </figure>
  <div className="card-body bg-gray-100 text-black">
    <h2 className="card-title">{title}</h2>
    <h2 className="card-price">${price}</h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
    <div className="card-actions justify-end">
      <AddToCart id={id}></AddToCart>
      <Link to={`/products/${id}`}>

      <Bton text={'Details'}></Bton>
      </Link>
    </div>
  </div>
</div>
  );
}

export default ProductCard;
