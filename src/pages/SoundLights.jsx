import React from 'react'
import ProductGrid from '../components/ProductGrid/ProductGrid'

import Home1 from "../assets/Home/33.jpg";
import Home2 from "../assets/Home/44.jpg";
import Home3 from "../assets/Home/36.png";
import Home4 from "../assets/Home/Home4.png";
import Home5 from "../assets/Home/Home6.png";
import Home6 from "../assets/Home/Home4.png";
import Home7 from "../assets/Home/35.png";
import Home8 from "../assets/Home/55.jpg";
import Home9 from "../assets/Home/11.png";
import Home10 from "../assets/Home/12.png";
import Footer from '../components/Footer/Footer';


const homeProducts = [
  { id: 1, img: Home1, title: "Bluetooth Party Speaker" },
  { id: 2, img: Home2, title: "Bluetooth Speaker" },
  { id: 3, img: Home3, title: "Mini DJ Mixer" },
  { id: 4, img: Home5, title: "DJ Sound Systems" },
  { id: 5, img: Home4, title: "Mini DJ Box" },
  { id: 6, img: Home9, title: "Strobe Effect Light Box" },
  { id: 7, img: Home6, title: "Fog & Laser Combo" },
  { id: 8, img: Home7, title: "Solid Led Balloons" },
  { id: 9, img: Home8, title: "RGB Uplight Pack" },
  { id: 10, img: Home10, title: "Candles" },
];


function SoundLights() {
  return (
    <div>
      <ProductGrid
      title="Light it up, turn it up!"
      description="Set the party mood with vibrant lighting and quality sound systems. Perfect for lively gatherings, dancing, and unforgettable nights.

"
      products={homeProducts}
    />
    <Footer/>
    </div>
  )
}

export default SoundLights