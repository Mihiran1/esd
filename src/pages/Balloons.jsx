import React from 'react'
import ProductGrid from '../components/ProductGrid/ProductGrid'

import Home1 from "../assets/Home/21.jpg";
import Home2 from "../assets/Home/23.jpg";
import Home3 from "../assets/Home/25.jpg";
import Home4 from "../assets/Home/26.jpg";
import Home5 from "../assets/Home/27.jpg";
import Home6 from "../assets/Home/62.png";
import Home7 from "../assets/Home/63.jpg";
import Home8 from "../assets/Home/61.jpg";
import Home9 from "../assets/Home/11.png";
import Home10 from "../assets/Home/12.png";
import Footer from '../components/Footer/Footer';


const homeProducts = [
  { id: 1, img: Home1, title: "Metallic Star Helium Set" },
  { id: 2, img: Home2, title: "Number Party Balloons" },
  { id: 3, img: Home3, title: "Confetti Pop Balloons" },
  { id: 4, img: Home5, title: "Pastel Cloud Balloons" },
  { id: 5, img: Home4, title: "Cartoon Character Balloons" },
  { id: 6, img: Home9, title: "Transparent Bobo Balloons" },
  { id: 7, img: Home6, title: "Neon Glow Party Supplies" },
  { id: 8, img: Home7, title: "Giant Alphabet Balloons" },
  { id: 9, img: Home8, title: "Heartbeat Love Balloons" },
  { id: 10, img: Home10, title: "Rainbow Glow Balloons" },
];


function Balloons() {
  return (
    <div>
      <ProductGrid
      title="Lift the party with color and fun!"
      description="Explore our colorful range of balloons that bring instant fun to any party. From helium balloons to themed sets, we’ve got styles to match every celebration and mood.

"
      products={homeProducts}
    />
    <Footer/>
    </div>
  )
}

export default Balloons