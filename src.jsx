import React,{useState} from 'react'
import {createRoot} from 'react-dom/client'
import {FiArrowLeft,FiArrowRight,FiMenu,FiBell,FiSearch,FiPlus,FiMinus,FiHeart,FiTrash2,FiChevronDown,FiChevronRight,FiHome,FiGrid,FiShoppingCart,FiUser,FiMapPin,FiClock,FiCreditCard,FiTag,FiX,FiCheckCircle} from 'react-icons/fi'
import {GiFrenchFries} from "react-icons/gi"
import {PiHamburgerDuotone,PiPintGlassDuotone} from 'react-icons/pi'
import {FaSignal,FaWifi,FaBatteryFull} from 'react-icons/fa'
import '@fontsource/barlow/400.css'
import '@fontsource/barlow/600.css'
import '@fontsource/barlow/700.css'
import '@fontsource/barlow/800.css'
import './style.css'

const items=[
 ['Classic Chicken Burger',179,'Grilled chicken, fresh lettuce, creamy mayo',4114],
 ['Masala Zinger Burger',199,'Crispy chicken with our signature masala',4142,'🔥'],
 ['Cheesy Veg Burger',159,'Veg patty, cheese, fresh veggies',4128,'🌿'],
 ['Double Chicken Burger',249,'Two chicken patties, double cheese, special sauce',4135],
 ['Classic Cheese Burger',189,'Grilled patty and melted cheese',96783],
 ['Spicy Chicken Burger',219,'Crispy chicken with chilli mayo',4142],
 ['Garden Veg Burger',149,'Crunchy vegetables and mint mayo',4128],
 ['Double Masala Burger',259,'Double patty, signature masala',4135],
 ['Burger Combo',299,'Classic burger, fries and a cold drink',4114],
 ['French Fries (Large)',99,'Golden, lightly salted fries','fries'],
 ['Cold Drink (Regular)',49,'Chilled sparkling cola','drink']]
const cats=['Burgers','Combos','Sides','Drinks'], icons=[PiHamburgerDuotone,PiPintGlassDuotone,GiFrenchFries,PiPintGlassDuotone]
const addonNames=['Extra Cheese','Jalapeños','Extra Patty'],addonPrices=[30,20,60]
const money=value=>'₹'+value
const unit=row=>items[row.id][1]+row.extras.reduce((sum,i)=>sum+addonPrices[i],0)
const rowKey=(id,extras)=>id+'-'+extras.join('-')
function useSaved(key,initial){
 const [value,set]=useState(()=>{try{return JSON.parse(localStorage.getItem('masala.v2.'+key))??initial}catch{return initial}})
 React.useEffect(()=>{try{localStorage.setItem('masala.v2.'+key,JSON.stringify(value))}catch{}},[key,value])
 return [value,set]
}
function route(){return window.location.hash.slice(1)||'home'}
function go(page){location.hash=page}
function Food({id}){return id==='drink'?<span className="cola">🥤</span>:<img src={'/food/'+id+'.webp'} alt=""/>}
function Counter({n,set,min=1}){return <div className="counter"><button aria-label="Decrease quantity" disabled={n<=min} onClick={()=>set(n-1)}><FiMinus/></button><b>{n}</b><button aria-label="Increase quantity" onClick={()=>set(n+1)}><FiPlus/></button></div>}
function App(){
 const [page,setPage]=useState(route),[cart,setCart]=useSaved('cart',[]),[favorites,setFav]=useSaved('favorites',[]),[address,setAddress]=useSaved('address',''),[orders,setOrders]=useSaved('orders',[]),[payment,pay]=useSaved('payment','UPI'),[coupon,setCoupon]=useSaved('coupon',false)
 const [cat,setCat]=useState(0),[query,search]=useState(''),[extras,setExtras]=useState([]),[qty,setQty]=useState(1),[toast,notify]=useState(''),[code,setCode]=useState(''),[later,schedule]=useState(false),[slot,setSlot]=useState('')
 const timer=React.useRef(null)
 React.useEffect(()=>{const change=()=>{setPage(route());setExtras([]);setQty(1);window.scrollTo(0,0)};window.addEventListener('hashchange',change);return ()=>window.removeEventListener('hashchange',change)},[])
 function flash(message){notify(message);clearTimeout(timer.current);timer.current=setTimeout(()=>notify(''),2300)}
 function add(id,n=1,options=[]){const key=rowKey(id,options);setCart(old=>old.some(r=>r.key===key)?old.map(r=>r.key===key?{...r,n:r.n+n}:r):[...old,{id,n,extras:options,key}]);flash(items[id][0]+' added')}
 function mark(id){setFav(prev=>prev.includes(id)?prev.filter(v=>v!==id):[...prev,id])}
 function browse(i){setCat(i);search('');go('menu')}
 const count=cart.reduce((s,r)=>s+r.n,0),sub=cart.reduce((s,r)=>s+r.n*unit(r),0),tax=Math.round(sub*.05),total=sub?sub+40+tax-(coupon?30:0):0
 const product=Number(page.split('/')[1]),detail=page.startsWith('item/')&&!!items[product],home=page==='home',menu=page==='menu'
 function checkout(e){e.preventDefault();if(!count)return;if(!address.trim()){flash('Enter your delivery address');return}if(later&&(!slot||new Date(slot)<=new Date())){flash('Choose a future delivery time');return}setOrders(prev=>[{id:Date.now(),total,count,address,payment,time:later?new Date(slot).toLocaleString():'20–30 minutes'},...prev]);setCart([]);setCoupon(false);go('confirmation')}
 function card(id){const [name,price,desc,img,tag]=items[id];return <article className="card" key={id}><button className="photo" aria-label={'Customize '+name} onClick={()=>go('item/'+id)}><Food id={img}/></button><div className="cardCopy"><button className="name" onClick={()=>go('item/'+id)}>{name} {tag}</button><p>{desc}</p><div className="line"><strong>{money(price)}</strong><button className="add" aria-label={'Add '+name} onClick={()=>add(id)}><FiPlus/> Add</button></div></div></article>}
 function summary(){return <aside className="box summary"><h3>Order Summary</h3>{[['Subtotal',sub],['Delivery Fee',sub?40:0],['Taxes (GST)',tax],...(coupon&&sub?[['Coupon discount',-30]]:[])].map(([k,v])=><div className="line" key={k}>{k}<span>{money(v)}</span></div>)}<div className="line total"><b>Total</b><b>{money(total)}</b></div>{page==='cart'&&<button className="primary" onClick={()=>go('checkout')}>Proceed to Checkout <FiArrowRight/></button>}</aside>}
 const filtered=items.map((_,i)=>i).filter(i=>(cat===0?i<8:i===7+cat)&&items[i][0].toLowerCase().includes(query.toLowerCase()))
 return <><header><div className="bar"><a className="brand" href="#home"><PiHamburgerDuotone/>Masala<span>Mate</span></a><nav>{[[FiHome,'Home'],[FiGrid,'Menu'],[FiUser,'Profile']].map(([G,name])=><a key={name} className={page===name.toLowerCase()?'current':''} href={'#'+name.toLowerCase()}><G/>{name}</a>)}</nav><a className="cartLink" href="#cart"><FiShoppingCart/> Cart <b>{count}</b></a></div></header><main>
 {home&&<><section className="hero"><div><h1>Classic Burgers<br/>with a <em>Masala Twist</em></h1><p>Burgers • Bites • More</p><button className="light" onClick={()=>browse(0)}>Order Now <FiArrowRight/></button></div><Food id={4142}/></section><div className="categories">{cats.map((c,i)=>{const G=icons[i];return <button key={c} onClick={()=>browse(i)}><G/>{c}</button>})}</div><div className="line sectionTitle"><h2>Popular Picks</h2><button onClick={()=>browse(0)}>See All <FiArrowRight/></button></div><div className="grid">{[1,2,0,3].map(card)}</div></>}
 {menu&&<><h1>Menu</h1><div className="filters"><div className="tabs">{cats.map((c,i)=><button className={cat===i?'selected':''} onClick={()=>browse(i)} key={c}>{c}</button>)}</div><label className="search"><FiSearch/><input aria-label="Search menu" value={query} onChange={e=>search(e.target.value)} placeholder="Search menu"/></label></div><h2>{cats[cat]} ({filtered.length})</h2><div className="grid">{filtered.map(card)}</div>{!filtered.length&&<p>No matching items.</p>}</>}
 {detail&&<><a className="back" href="#menu"><FiArrowLeft/> Menu</a><section className="product"><div className="productPhoto"><Food id={items[product][3]}/><button aria-label="Toggle favorite" aria-pressed={favorites.includes(product)} onClick={()=>mark(product)}><FiHeart fill={favorites.includes(product)?'currentColor':'none'}/></button></div><div className="productInfo"><h1>{items[product][0]} {items[product][4]}</h1><strong>{money(items[product][1])}</strong><p>{items[product][2]}</p>{product<9&&<fieldset><legend>Customize</legend>{addonNames.map((a,i)=><label key={a}><input type="checkbox" checked={extras.includes(i)} onChange={()=>setExtras(old=>old.includes(i)?old.filter(j=>j!==i):[...old,i].sort())}/>{a}<span>+{money(addonPrices[i])}</span></label>)}</fieldset>}<div className="actions"><Counter n={qty} set={setQty}/><button className="primary" onClick={()=>{add(product,qty,extras);go('cart')}}>Add to Cart · {money(unit({id:product,extras})*qty)}</button></div></div></section></>}
 {page==='cart'&&<><h1>Your Cart</h1>{count?<div className="columns"><div className="box">{cart.map(r=><div className="cartRow" key={r.key}><Food id={items[r.id][3]}/><div><b>{items[r.id][0]}</b><small>{r.extras.map(i=>addonNames[i]).join(', ')}</small><Counter n={r.n} set={n=>setCart(old=>old.map(v=>v.key===r.key?{...v,n}:v))}/></div><div className="end"><button aria-label={'Remove '+items[r.id][0]} onClick={()=>setCart(old=>old.filter(v=>v.key!==r.key))}><FiTrash2/></button><b>{money(unit(r)*r.n)}</b></div></div>)}<form className="coupon" onSubmit={e=>{e.preventDefault();if(coupon){setCoupon(false);setCode('')}else if(code.trim().toUpperCase()==='MASALA30'){setCoupon(true)}else flash('Use MASALA30 for ₹30 off')}}><label htmlFor="coupon">Have a Coupon? <small>Use MASALA30 for ₹30 off</small></label><div className="actions"><input id="coupon" value={coupon?'MASALA30':code} disabled={coupon} onChange={e=>setCode(e.target.value)} placeholder="Coupon code"/><button className="add">{coupon?'Remove':'Apply'}</button></div></form></div>{summary()}</div>:<div className="empty"><FiShoppingCart/><h2>Your cart is empty</h2><a className="primary" href="#menu">Browse menu</a></div>}</>}
 {page==='checkout'&&<><h1>Checkout</h1>{count?<div className="columns"><form className="box checkout" onSubmit={checkout}><label className="field">Delivery Address<textarea required value={address} onChange={e=>setAddress(e.target.value)} placeholder="House number, street, city and PIN code"/></label><fieldset><legend>Delivery Time</legend>{['ASAP (20–30 min)','Schedule Later'].map((t,i)=><label key={t}><input type="radio" name="time" checked={later===!!i} onChange={()=>schedule(!!i)}/>{t}</label>)}{later&&<input aria-label="Scheduled delivery time" type="datetime-local" required value={slot} onChange={e=>setSlot(e.target.value)}/>}</fieldset><fieldset><legend>Payment Method</legend>{['UPI','Card / Debit Card','Cash on Delivery'].map(t=><label key={t}><input type="radio" name="payment" checked={payment===t} onChange={()=>pay(t)}/>{t}</label>)}</fieldset><button className="primary">Place demo order · {money(total)}</button></form>{summary()}</div>:<a className="back" href="#menu">Browse menu</a>}</>}
 {page==='profile'&&<><h1>Your Profile</h1><div className="columns"><section className="box"><h2>Favorites</h2>{favorites.length?favorites.map(i=><a className="history" href={'#item/'+i} key={i}>{items[i][0]} <FiArrowRight/></a>):<p>Tap the heart on an item to save it here.</p>}</section><section className="box"><h2>Order history</h2>{orders.length?orders.map(o=><div className="history" key={o.id}><span>{new Date(o.id).toLocaleDateString()} · {o.count} items</span><b>{money(o.total)}</b></div>):<p>Your demo orders will appear here.</p>}</section></div></>}
 {page==='confirmation'&&orders[0]&&<section className="empty"><FiCheckCircle/><h1>Order confirmed</h1><p>Your demo order of {money(orders[0].total)} has been saved.</p><p>{orders[0].address} · {orders[0].time}</p><a className="primary" href="#home">Back to Home</a></section>}
 {!home&&!menu&&!detail&&!['cart','checkout','profile'].includes(page)&&!(page==='confirmation'&&orders[0])&&<a className="back" href="#home">Return to Home</a>}
 </main>{toast&&<div className="toast" role="status">{toast}</div>}</>
}
createRoot(document.getElementById('root')).render(<App/>)
