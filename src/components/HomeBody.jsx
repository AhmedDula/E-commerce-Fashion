import { Link } from "react-router-dom";
import Bton from "./Bton";
import ProductCard from "./ProductCard";
import Products from "../pages/Products";

function HomeBody() {
  return (
    <div className="bg-gray-100 min-h-screen flex flex-col items-center">
      {/* Hero Section */}
      <div
        className="mx-auto w-[90%] group max-w-300 h-70 sm:h-[380px] md:h-[480px] lg:h-[600px] bg-cover bg-center bg-no-repeat relative rounded-2xl shadow-lg overflow-hidden"
        style={{
          backgroundImage:
            "url()",
        }}
      >
        <video src="https://www.pexels.com/download/video/10620150/" className="min-w-full min-h-full" loop autoPlay muted playsInline></video>
        {/* subtle gradient so the badge/text always read on any image */}
        {/* <div className="absolute inset-0 opacity-0 hover:opacity-100 bg-black/2  to-transparent rounded-2xl backdrop-blur-[1px] min-w-full flex justify-center align-bottom" > <h1>Explore</h1></div> */}
<div
    class="absolute inset-0 flex items-center justify-center
           bg-black/2 backdrop-blur-[1px]
           opacity-0 transition-all duration-500
           group-hover:opacity-100 group-hover:backdrop-blur-[3px]"
  >
    <div
      class="translate-y-5 text-center text-gray-100 opacity-0
             transition-all duration-500 
             group-hover:translate-y-0 group-hover:opacity-100"
    >
      <h2 class="text-3xl font-bold">
        Explore Your Dream
      </h2>
        <Link to={"/products"}>
     <button className="btn btn-outline btn-link text-gray-200">Explore</button>
        </Link>
    </div>
  </div>
        {/* <div
          className="
            w-[85%] sm:w-[65%] md:w-[45%] lg:w-[38%]
            bg-[#3a5a40]/95 backdrop-blur-sm text-white
            p-5 sm:p-7 md:p-8
            absolute
            right-3 sm:right-6 md:right-10
            top-1/2 -translate-y-1/2
            rounded-2xl
            shadow-xl
          "
        >
          <p className="text-xs sm:text-sm uppercase tracking-widest text-[#a3b18a] font-medium">
            New Arrival
          </p>
          <h2 className="text-[#a3b18a] text-xl sm:text-2xl md:text-3xl font-bold mt-2 leading-tight">
            Discover Our New Collection
          </h2>
          <p className="mt-3 mb-5 sm:mb-7 text-sm sm:text-base text-gray-100/90">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Hic
            quibusdam harum totam officiis laboriosam.
          </p>
          <Link to={"/products"}>
            <Bton text="Buy Now" bg="#1b263b" co="#e0e1dd" />
          </Link>
        </div> */}
      </div>

      {/* Top Sellers Section */}
      <div className="mx-auto gap-5 sm:my-16 w-[90%] max-w-5xl px-2 flex flex-col items-center">
        <div className="text-center mb-10">
          <h2 className="inline-block text-2xl sm:text-3xl font-bold text-gray-800 pb-3 border-b-2 border-[#3a5a40]">
            Top Sellers
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-6 sm:gap-8 w-full ">
          <ProductCard
            id={2}
            img="https://blanckaeg.com/cdn/shop/files/striped_shirt_blue_6.png?v=1786003137&width=1800"
            title="Striped Shirt - Blue"
            price="750"
          />

          <ProductCard
            id={7}
            img="https://blanckaeg.com/cdn/shop/files/60_fc34de62-a8ae-48a1-a959-92c4e962e5cb.jpg?v=1786011649&width=1800"
            title="Blue Denim"
            price="1100"
          />
        </div>
      </div>
      <div className="text-center mb-10">
        <h2 className="inline-block text-2xl sm:text-3xl font-bold text-gray-800 pb-3 border-b-2 border-[#3a5a40]">
          Explore Our Products
        </h2>
      </div>
      <Products showTitle={false} />
    </div>
  );
}

export default HomeBody;
