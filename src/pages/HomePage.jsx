import {FiArrowRight} from 'react-icons/fi'
import {categories,categoryIcons} from '../data/menu.js'
import Food from '../components/Food.jsx'
import ProductCard from '../components/ProductCard.jsx'

export default function HomePage({browse,add,openItem}){
 return <>
  <section className="hero"><div><h1>Classic Burgers<br/>with a <em>Masala Twist</em></h1><p>Burgers • Bites • More</p><button className="light" onClick={()=>browse(0)}>Order Now <FiArrowRight/></button></div><Food id={4142}/></section>
  <div className="categories">{categories.map((category,index)=>{const Icon=categoryIcons[index];return <button key={category} onClick={()=>browse(index)}><Icon/>{category}</button>})}</div>
  <div className="line sectionTitle"><h2>Popular Picks</h2><button onClick={()=>browse(0)}>See All <FiArrowRight/></button></div>
  <div className="grid">{[11,12,1,16].map(id=><ProductCard key={id} id={id} add={add} openItem={openItem}/>)}</div>
 </>
}
