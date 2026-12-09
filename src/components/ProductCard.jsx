import {FiPlus} from 'react-icons/fi'
import {items,money} from '../data/menu.js'
import Food from './Food.jsx'

export default function ProductCard({id,add,openItem}){
 const [name,price,desc,img,tag]=items[id]
 return <article className="card"><button className="photo" aria-label={'Customize '+name} onClick={()=>openItem(id)}><Food id={img} alt={name}/></button><div className="cardCopy"><div className="productHeading"><button className="name" onClick={()=>openItem(id)}>{name}</button>{tag&&<span className="productTag">{tag}</span>}</div><p>{desc}</p><div className="line"><strong>{money(price)}</strong><button className="add" aria-label={'Add '+name} onClick={()=>add(id)}><FiPlus/> Add</button></div></div></article>
}
