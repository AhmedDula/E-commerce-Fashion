import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { cartContext } from "../components/cart";
import { CounterContext } from "../components/counter";

function ShoppingCart() {
  let sum = 0;
  const { cartNo, setCartNo } = useContext(CounterContext);
  const { cartItems, setCartItems } = useContext(cartContext);
  const [products, setProducts] = useState([]);
  const [alert, setAlert] = useState(false);

  useEffect(() => {
    fetch("/products.json")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  const shoppingItems = products.filter((product) =>
    cartItems.some((item) => item.id == product.id),
  );

  function handleQuantity(e, id) {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id == id ? { ...item, quantity: e.target.value } : item,
      ),
    );
  }

  function handleCheckout() {
    if(cartItems != [] & cartNo != 0){
       
        setCartItems([]);
        setCartNo(0);
        setAlert(true);
        setTimeout(() => {
          setAlert(false);
        }, 4000);
    }
    return;
   
  }

  return (
    <>
      <div className="flex flex-col items-center gap-6 py-20 bg-gray-100 min-h-screen">
        <div className="w-full sm:w-2/3 2xl:w-3/4">
          {/* Header */}
          <div className="hidden sm:grid grid-cols-4 px-6 pb-3 mb-4 text-gray-500 font-medium text-sm">
            <div>Product</div>
            <div className="text-center">Unit Price</div>
            <div className="text-center">Quantity</div>
            <div className="text-right">Subtotal</div>
          </div>

          <div className="flex justify-between items-center px-6 pb-3 mb-2 text-xl border-b border-gray-200 sm:hidden">
            <h3>Shopping Cart</h3>
            <h3 className="text-sm text-gray-500">{cartItems.length} Items</h3>
          </div>

          {/* Items */}
          <div className="flex flex-col gap-4">
            {shoppingItems.map((product) => {
              let item = cartItems.find((i) => i.id == product.id);
              let total = Number(item.quantity) * Number(product.price);
              sum = sum + total;

              return (
                <div
                  key={product.id}
                  className="grid grid-cols-2 sm:grid-cols-4 items-center gap-y-4 bg-white border border-gray-200 rounded-xl shadow-sm px-4 sm:px-6 py-4"
                >
                  <div className="flex items-center gap-3 col-span-2 sm:col-span-1">
                    <img
                      src={product.img}
                      alt=""
                      className="w-14 h-14 object-cover rounded-lg"
                    />
                    <p className="text-sm sm:text-base text-gray-800">
                      {product.title}
                    </p>
                  </div>

                  <div className="text-gray-600 text-sm sm:text-base sm:text-center">
                    ${product.price}
                  </div>

                  <div className="flex sm:justify-center">
                    <input
                      className="w-16 sm:w-20 p-2 rounded-lg border border-gray-300 text-black text-center focus:outline-none focus:ring-2 focus:ring-red-400"
                      type="number"
                      min={1}
                      value={item.quantity}
                      onChange={(e) => handleQuantity(e, item.id)}
                    />
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3">
                    <span className="text-gray-800 font-medium sm:mr-2">
                      ${total}
                    </span>
                    <button
                      className="text-gray-400 hover:text-red-500 transition-colors cursor-pointer text-xl leading-none"
                      onClick={() => {
                        setCartItems((prev) =>
                          prev.filter((i) => i.id != item.id),
                        );
                        setCartNo(cartNo - 1);
                      }}
                    >
                      ✕
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Return / Update row */}
          <div className="flex justify-between items-center mt-6">
            <Link to="/">
              <button className="border border-gray-300 text-gray-700 bg-white px-6 py-2.5 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors text-sm sm:text-base">
                Return To Shop
              </button>
            </Link>
          </div>

          {/* Coupon + Cart Total */}
          <div className="flex flex-col md:flex-row justify-end gap-6 my-10 ">
            <div className="border border-gray-200 rounded-xl p-6 w-full md:w-80">
              <h3 className="font-semibold text-lg pb-3 mb-4 border-b border-gray-200">
                Cart Total
              </h3>
              <div className="flex flex-col gap-3 text-sm sm:text-base">
                <div className="flex justify-between pb-3 border-b border-gray-200">
                  <span className="text-gray-500">Subtotal:</span>
                  <span>${sum}</span>
                </div>
                <div className="flex justify-between pb-3 border-b border-gray-200">
                  <span className="text-gray-500">Shipping:</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between font-medium">
                  <span>Total:</span>
                  <span>${sum}</span>
                </div>
              </div>
              <button
                className="btn btn-success btn-outline w-full mt-3 "
                onClick={handleCheckout}
              >
                Proceed to checkout
              </button>
              <div
  role="alert"
  className={`
    alert alert-success 
    fixed top-5 left-1/2 z-50
    w-[calc(100%-2rem)] max-w-md
    -translate-x-1/2
    transition-all duration-500 ease-out
    ${
      alert
        ? "translate-y-0 opacity-100"
        : "-translate-y-20 opacity-0 pointer-events-none"
    }
  `}
>
  <span>Your purchase has been confirmed!</span>
</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ShoppingCart;
