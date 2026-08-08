import React from 'react';
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom"; 

function Search({ closeSearch }) {
    const [categories, setcategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState(""); 
  const navigate = useNavigate();
  
    useEffect(() => {
      fetch("/categories.json")
        .then((res) => res.json())
        .then((data) => setcategories(data));
    }, []);

   const handleSearch = () => {
    if (searchTerm.trim() !== "") {
      navigate(`/products?search=${searchTerm}`);
      closeSearch(); 
    }
  };



  return (
    <div 
      className="fixed inset-0 bg-black/40 z-[9999]"
      onClick={closeSearch} 
    >

      <div 
        className="absolute top-0 right-0 h-full w-full md:w-[450px] bg-white shadow-2xl p-8 flex flex-col"
        onClick={(e) => e.stopPropagation()} 
      >
         <button 
            onClick={closeSearch}
            className="ml-4 text-2xl text-black hover:text-gray-600 font-light"
          >
             &#x2715; 
          </button>
      
        <div className="flex items-center justify-between border-b border-black pb-3 mb-8 mt-4">
          
          <input 
            type="text" 
            placeholder="Product title..." 
            className="w-full text-lg outline-none placeholder-gray-500 bg-transparent"
            value={searchTerm} 
            onChange={(e) => setSearchTerm(e.target.value)} 
          />

             <button 
               type="button"
               className="text-black hover:text-gray-600 mr-3"
                onClick={handleSearch} 
              >
                <svg 
                 xmlns="http://www.w3.org/2000/svg" 
                 fill="none" 
                 viewBox="0 0 24 24" 
                 strokeWidth={2} 
                 stroke="currentColor" 
                 className="w-6 h-6"
                >
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
               </svg>
             </button>
         


        </div>

        <div>
          <p className="text-gray-700 text-sm font-semibold mb-6">Main menu</p>
          
          <ul className="flex flex-col gap-5">
            {categories.map((category) => (
              <li key={category.id}>
                <Link 
                  to={`/products?category=${category.title}`} 
                  onClick={closeSearch}
                  className="text-2xl !no-underline font-bold font-serif !text-gray-900 hover:!text-gray-500"
                >
                  {category.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
}

export default Search;