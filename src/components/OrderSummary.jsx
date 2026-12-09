import {FiArrowRight} from 'react-icons/fi'
import {money} from '../data/menu.js'

export default function OrderSummary({subtotal,tax,total,coupon,page,go}){
 return <aside className="box summary"><h3>Order Summary</h3>{[['Subtotal',subtotal],['Delivery Fee',subtotal?40:0],['Taxes (GST)',tax],...(coupon&&subtotal?[['Coupon discount',-30]]:[])].map(([key,value])=><div className="line" key={key}>{key}<span>{money(value)}</span></div>)}<div className="line total"><b>Total</b><b>{money(total)}</b></div>{page==='cart'&&<button className="primary" onClick={()=>go('checkout')}>Proceed to Checkout <FiArrowRight/></button>}</aside>
}
