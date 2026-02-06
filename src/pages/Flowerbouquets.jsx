import React from 'react'
import ProductGrid from '../components/ProductGrid/ProductGrid'

import Home1 from "../assets/Home/333.jpg";
import Home2 from "../assets/Home/222.jpg";
import Home3 from "../assets/Home/666.jpg";
import Home4 from "../assets/Home/777.jpg";
import Home5 from "../assets/Home/4444.jpg";
import Home6 from "../assets/Home/12.jpg";
import Home7 from "../assets/Home/13.jpg";
import Home8 from "../assets/Home/14.jpg";
import Home9 from "../assets/Home/15.jpg";
import Home10 from "../assets/Home/16.jpg";
import Footer from '../components/Footer/Footer';


const homeProducts = [
  { id: 1, img: Home1, title: "Classic Rose Bouquet" },
  { id: 2, img: Home2, title: "Sunshine Tulip Bunch" },
  { id: 3, img: Home3, title: "Romantic Mixed Flowers" },
  { id: 4, img: Home5, title: "Spring Garden Wrap" },
  { id: 5, img: Home4, title: "Elegant Orchid Arrangement" },
  { id: 6, img: Home9, title: "Pastel Love Bouquet" },
  { id: 7, img: Home6, title: "Daisy Day Combo" },
  { id: 8, img: Home7, title: "Scented Lily Mix" },
  { id: 9, img: Home8, title: "Sunset Floral Basket" },
  { id: 10, img: Home10, title: "Custom Name Bouquet" },
];


function Flowerbouquets() {
  return (
    <div>
      <ProductGrid
      title="Add beauty and fragrance to your event."
      description="Brighten the atmosphere with our fresh flower bouquets. Ideal for parties, gifts, or simply adding a touch of elegance to your event."
      products={homeProducts}
    />
    <Footer/>
    </div>
  )
}

export default Flowerbouquets