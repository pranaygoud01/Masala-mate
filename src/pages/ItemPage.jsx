import {FiArrowLeft,FiHeart} from 'react-icons/fi'
import {addonNames,addonPrices,items,money,unit} from '../data/menu.js'
import Counter from '../components/Counter.jsx'
import Food from '../components/Food.jsx'

export default function ItemPage({id,favorites,mark,extras,setExtras,qty,setQty,add}){
 const isFavorite=favorites.includes(id)
 return <>
  <a className="back" href="#menu"><FiArrowLeft/> Menu</a>
  <section className="product"><div className="productPhoto"><Food id={items[id][3]} alt={items[id][0]}/><button aria-label="Toggle favorite" aria-pressed={isFavorite} onClick={()=>mark(id)}><FiHeart fill={isFavorite?'currentColor':'none'}/></button></div><div className="productInfo"><h1>{items[id][0]} {items[id][4]}</h1><strong>{money(items[id][1])}</strong><p>{items[id][2]}</p>{items[id][6]&&<fieldset><legend>Customize</legend>{addonNames.map((name,index)=><label key={name}><input type="checkbox" checked={extras.includes(index)} onChange={()=>setExtras(old=>old.includes(index)?old.filter(value=>value!==index):[...old,index].sort())}/>{name}<span>+{money(addonPrices[index])}</span></label>)}</fieldset>}<div className="actions"><Counter n={qty} set={setQty}/><button className="primary" onClick={()=>add(id,qty,extras)}>Add to Cart · {money(unit({id,extras})*qty)}</button></div></div></section>
 </>
}
