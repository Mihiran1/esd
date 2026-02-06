import React from 'react'
import ProductGrid from '../components/ProductGrid/ProductGrid'

import Home1 from "../assets/Home/66.jpg";
import Home2 from "../assets/Home/77.jpg";
import Home3 from "../assets/Home/88.jpg";
import Home4 from "../assets/Home/99.jpg";
import Home5 from "../assets/Home/111.jpg";
import Home6 from "../assets/Home/9.png";
import Home7 from "../assets/Home/8.png";
import Home8 from "../assets/Home/10.jpg";
import Home9 from "../assets/Home/11.png";
import Home10 from "../assets/Home/12.png";
import Footer from '../components/Footer/Footer';


const homeProducts = [
  { id: 1, img: Home1, title: "Fairy Light Wall Decor" },
  { id: 2, img: Home2, title: "Celebration Backdrop Set" },
  { id: 3, img: Home3, title: "Hanging Star Garlands" },
  { id: 4, img: Home5, title: "Paper Fan Wall Set" },
  { id: 5, img: Home4, title: "DIY Party Decor Box" },
  { id: 6, img: Home9, title: "Gold Fringe Curtain" },
  { id: 7, img: Home6, title: "Birthday Wall Stickers" },
  { id: 8, img: Home7, title: "Theme Banner Set" },
  { id: 9, img: Home8, title: "Tissue Pom Poms" },
  { id: 10, img: Home10, title: "Metallic Streamer Roll" },
];


function Decorations() {
  return (
    <div>
      <ProductGrid
      title="Transform your space into a party zone."
      description="Explore our colorful range of balloons that bring instant fun to any party. From helium balloons to themed sets, we’ve got styles to match every celebration and mood.

"
      products={homeProducts}
    />
    <Footer/>
    </div>
  )
}

export default Decorations