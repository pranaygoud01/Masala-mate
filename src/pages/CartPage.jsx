import {FiShoppingCart,FiTrash2} from 'react-icons/fi'
import {addonNames,items,money,unit} from '../data/menu.js'
import Counter from '../components/Counter.jsx'
import Food from '../components/Food.jsx'
import OrderSummary from '../components/OrderSummary.jsx'

export default function CartPage({cart,setCart,count,subtotal,tax,total,coupon,setCoupon,code,setCode,notify,go}){
 return <>
  <h1>Your Cart</h1>
  {count?<div className="columns"><div className="box">{cart.map(row=><div className="cartRow" key={row.key}><Food id={items[row.id][3]}/><div><b>{items[row.id][0]}</b><small>{row.extras.map(index=>addonNames[index]).join(', ')}</small><Counter n={row.n} set={n=>setCart(old=>old.map(value=>value.key===row.key?{...value,n}:value))}/></div><div className="end"><button aria-label={'Remove '+items[row.id][0]} onClick={()=>setCart(old=>old.filter(value=>value.key!==row.key))}><FiTrash2/></button><b>{money(unit(row)*row.n)}</b></div></div>)}<form className="coupon" onSubmit={event=>{event.preventDefault();if(coupon){setCoupon(false);setCode('')}else if(code.trim().toUpperCase()==='MASALA30'){setCoupon(true)}else notify('Use MASALA30 for ₹30 off')}}><label htmlFor="coupon">Have a Coupon? <small>Use MASALA30 for ₹30 off</small></label><div className="actions"><input id="coupon" value={coupon?'MASALA30':code} disabled={coupon} onChange={event=>setCode(event.target.value)} placeholder="Coupon code"/><button className="add">{coupon?'Remove':'Apply'}</button></div></form></div><OrderSummary subtotal={subtotal} tax={tax} total={total} coupon={coupon} page="cart" go={go}/></div>:<div className="empty"><FiShoppingCart/><h2>Your cart is empty</h2><a className="primary" href="#menu">Browse menu</a></div>}
 </>
}
