import {FiSearch} from 'react-icons/fi'
import {categories,items} from '../data/menu.js'
import ProductCard from '../components/ProductCard.jsx'

export default function MenuPage({category,setCategory,query,setQuery,add,openItem}){
 const visibleItems=items.map((_,index)=>index).filter(index=>items[index][5]===category&&items[index][0].toLowerCase().includes(query.toLowerCase()))
 return <>
  <h1>Menu</h1>
  <div className="filters"><div className="tabs">{categories.map((name,index)=><button className={category===index?'selected':''} onClick={()=>{setCategory(index);setQuery('')}} key={name}>{name}</button>)}</div><label className="search"><FiSearch/><input aria-label="Search menu" value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search menu"/></label></div>
  <h2>{categories[category]} ({visibleItems.length})</h2>
  <div className="grid">{visibleItems.map(id=><ProductCard key={id} id={id} add={add} openItem={openItem}/>)}</div>
  {!visibleItems.length&&<p>No matching items.</p>}
 </>
}
