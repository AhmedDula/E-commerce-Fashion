import { useContext } from "react";
import { CounterContext } from "./counter";
import { cartContext } from "./cart";
function AddToCart({id}) {
  const { cartNo, setCartNo } = useContext(CounterContext);
  const {cartItems, setCartItems} = useContext(cartContext);
  function addItem(ItemID) {
    let item = cartItems.find(product => product.id == ItemID)
    if(item) {
      setCartItems(prev => prev.map(product => product.id == ItemID ? {...product, quantity: product.quantity+1} :product));
    } else {
      setCartItems(prev => [...prev, { id:ItemID , quantity:1}])
      setCartNo(cartNo + 1)
      
    }
  }
  return (
    <button
      onClick={() => {
        addItem(id)
      }}
     className="btn btn-neutral"
    >
      Add To Cart
    </button>
  );
}

export default AddToCart;
