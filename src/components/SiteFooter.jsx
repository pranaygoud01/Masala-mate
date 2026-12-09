import {FiArrowRight,FiMapPin} from 'react-icons/fi'
import {PiHamburgerDuotone} from 'react-icons/pi'
import {categories} from '../data/menu.js'

export default function SiteFooter({browse}){
 return <footer className="siteFooter"><div className="footerMain">
  <div className="footerBrand"><a className="brand" href="#home"><PiHamburgerDuotone/>Masala<span>Mate</span></a><p>Big, bold burgers with a little extra masala. Find your next favourite bite.</p><span className="footerNote"><FiMapPin/> Made fresh for your order</span></div>
  <div className="footerLinks"><h2>Explore</h2><a href="#home">Home</a><a href="#menu">Full menu</a><a href="#profile">Your profile</a><a href="#cart">Your cart</a></div>
  <div className="footerLinks"><h2>On the menu</h2>{categories.map((category,index)=><button key={category} onClick={()=>browse(index)}>{category}<FiArrowRight/></button>)}</div>
  <div className="footerCallout"><span>GOOD FOOD, GOOD MOOD</span><h2>Find your new favourite.</h2><button className="light" onClick={()=>browse(0)}>Explore the menu <FiArrowRight/></button></div>
 </div><div className="footerBottom"><span>© {new Date().getFullYear()} Masala Mate</span><span>Made for the love of a good burger.</span></div></footer>
}
