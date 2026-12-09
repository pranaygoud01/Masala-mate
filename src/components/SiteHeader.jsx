import {FiGrid,FiHome,FiShoppingCart,FiUser} from 'react-icons/fi'
import {PiHamburgerDuotone} from 'react-icons/pi'

export default function SiteHeader({page,count}){
 const links=[[FiHome,'Home'],[FiGrid,'Menu'],[FiUser,'Profile']]
 return <header><div className="bar"><a className="brand" href="#home"><PiHamburgerDuotone/>Masala<span>Mate</span></a><nav>{links.map(([Icon,name])=><a key={name} className={page===name.toLowerCase()?'current':''} href={'#'+name.toLowerCase()}><Icon/>{name}</a>)}</nav><a className="cartLink" href="#cart"><FiShoppingCart/> Cart <b>{count}</b></a></div></header>
}
