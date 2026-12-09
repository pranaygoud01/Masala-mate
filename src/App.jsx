import {useEffect,useRef,useState} from 'react'
import {items,money,rowKey,unit} from './data/menu.js'
import useSaved from './hooks/useSaved.js'
import SiteHeader from './components/SiteHeader.jsx'
import SiteFooter from './components/SiteFooter.jsx'
import Toast from './components/Toast.jsx'
import HomePage from './pages/HomePage.jsx'
import MenuPage from './pages/MenuPage.jsx'
import ItemPage from './pages/ItemPage.jsx'
import CartPage from './pages/CartPage.jsx'
import CheckoutPage from './pages/CheckoutPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import ConfirmationPage from './pages/ConfirmationPage.jsx'

function route(){return window.location.hash.slice(1)||'home'}

export default function App(){
 const [page,setPage]=useState(route)
 const [cart,setCart]=useSaved('cart',[])
 const [favorites,setFavorites]=useSaved('favorites',[])
 const [address,setAddress]=useSaved('address','')
 const [orders,setOrders]=useSaved('orders',[])
 const [payment,setPayment]=useSaved('payment','UPI')
 const [coupon,setCoupon]=useSaved('coupon',false)
 const [category,setCategory]=useState(0)
 const [query,setQuery]=useState('')
 const [extras,setExtras]=useState([])
 const [qty,setQty]=useState(1)
 const [toast,setToast]=useState('')
 const [code,setCode]=useState('')
 const [later,schedule]=useState(false)
 const [slot,setSlot]=useState('')
 const timer=useRef(null)

 useEffect(()=>{
  const change=()=>{setPage(route());setExtras([]);setQty(1);window.scrollTo(0,0)}
  window.addEventListener('hashchange',change)
  return ()=>window.removeEventListener('hashchange',change)
 },[])

 function go(nextPage){window.location.hash=nextPage}
 function flash(message){setToast(message);clearTimeout(timer.current);timer.current=setTimeout(()=>setToast(''),2300)}
 function add(id,quantity=1,options=[]){
  const key=rowKey(id,options)
  setCart(old=>old.some(row=>row.key===key)?old.map(row=>row.key===key?{...row,n:row.n+quantity}:row):[...old,{id,n:quantity,extras:options,key}])
  flash(items[id][0]+' added')
 }
 function mark(id){setFavorites(previous=>previous.includes(id)?previous.filter(value=>value!==id):[...previous,id])}
 function browse(index){setCategory(index);setQuery('');go('menu')}

 const count=cart.reduce((sum,row)=>sum+row.n,0)
 const subtotal=cart.reduce((sum,row)=>sum+row.n*unit(row),0)
 const tax=Math.round(subtotal*.05)
 const total=subtotal?subtotal+40+tax-(coupon?30:0):0
 const product=Number(page.split('/')[1])
 const detail=page.startsWith('item/')&&!!items[product]

 function checkout(event){
  event.preventDefault()
  if(!count)return
  if(!address.trim()){flash('Enter your delivery address');return}
  if(later&&(!slot||new Date(slot)<=new Date())){flash('Choose a future delivery time');return}
  setOrders(previous=>[{id:Date.now(),total,count,address,payment,time:later?new Date(slot).toLocaleString():'20–30 minutes'},...previous])
  setCart([])
  setCoupon(false)
  go('confirmation')
 }

 function renderPage(){
  if(page==='home')return <HomePage browse={browse} add={add} openItem={id=>go('item/'+id)}/>
  if(page==='menu')return <MenuPage category={category} setCategory={setCategory} query={query} setQuery={setQuery} add={add} openItem={id=>go('item/'+id)}/>
  if(detail)return <ItemPage id={product} favorites={favorites} mark={mark} extras={extras} setExtras={setExtras} qty={qty} setQty={setQty} add={(id,quantity,options)=>{add(id,quantity,options);go('cart')}}/>
  if(page==='cart')return <CartPage cart={cart} setCart={setCart} count={count} subtotal={subtotal} tax={tax} total={total} coupon={coupon} setCoupon={setCoupon} code={code} setCode={setCode} notify={flash} go={go}/>
  if(page==='checkout')return <CheckoutPage count={count} address={address} setAddress={setAddress} later={later} schedule={schedule} slot={slot} setSlot={setSlot} payment={payment} setPayment={setPayment} total={total} subtotal={subtotal} tax={tax} coupon={coupon} go={go} checkout={checkout}/>
  if(page==='profile')return <ProfilePage favorites={favorites} orders={orders}/>
  if(page==='confirmation'&&orders[0])return <ConfirmationPage order={orders[0]}/>
  return <a className="back" href="#home">Return to Home</a>
 }

 return <><SiteHeader page={page} count={count}/><main>{renderPage()}</main><SiteFooter browse={browse}/><Toast message={toast}/></>
}
