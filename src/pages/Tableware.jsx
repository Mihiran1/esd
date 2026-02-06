import React from 'react'
import ProductGrid from '../components/ProductGrid/ProductGrid'

import Home1 from "../assets/Home/43.jpg";
import Home2 from "../assets/Home/47.jpg";
import Home3 from "../assets/Home/45.jpg";
import Home4 from "../assets/Home/46.jpg";
import Home5 from "../assets/Home/48.jpg";
import Home6 from "../assets/Home/49.jpg";
import Home7 from "../assets/Home/50.jpg";
import Home8 from "../assets/Home/10.jpg";
import Home9 from "../assets/Home/52.jpg";
import Home10 from "../assets/Home/12.png";
import Footer from '../components/Footer/Footer';


const homeProducts = [
  { id: 1, img: Home1, title: "Elegant Gold Table Set" },
  { id: 2, img: Home2, title: "Jungle Table Pack" },
  { id: 3, img: Home3, title: "LRainbow Stripe Plates" },
  { id: 4, img: Home5, title: "Floral Napkin Set" },
  { id: 5, img: Home4, title: "Princess Party Tableware" },
  { id: 6, img: Home9, title: "Football Theme Cups" },
  { id: 7, img: Home6, title: "Disposable Black Set" },
  { id: 8, img: Home7, title: "Cartoon Theme Set" },
  { id: 9, img: Home8, title: "Party Tablewares" },
  { id: 10, img: Home10, title: "Pastel Tableware Combo" },
];


function Tableware() {
  return (
    <div>
      <ProductGrid
      title="Serve with style, clean up with ease."
      description="Complete your party setup with matching tableware sets. Stylish, practical, and themed to suit your celebration."
      products={homeProducts}
    />
    <Footer/>
    </div>
  )
}

export default Tableware