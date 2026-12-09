import {money} from '../data/menu.js'
import OrderSummary from '../components/OrderSummary.jsx'

export default function CheckoutPage({count,address,setAddress,later,schedule,slot,setSlot,payment,setPayment,total,subtotal,tax,coupon,go,checkout}){
 return <>
  <h1>Checkout</h1>
  {count?<div className="columns"><form className="box checkout" onSubmit={checkout}><label className="field">Delivery Address<textarea required value={address} onChange={event=>setAddress(event.target.value)} placeholder="House number, street, city and PIN code"/></label><fieldset><legend>Delivery Time</legend>{['ASAP (20–30 min)','Schedule Later'].map((time,index)=><label key={time}><input type="radio" name="time" checked={later===!!index} onChange={()=>schedule(!!index)}/>{time}</label>)}{later&&<input aria-label="Scheduled delivery time" type="datetime-local" required value={slot} onChange={event=>setSlot(event.target.value)}/>}</fieldset><fieldset><legend>Payment Method</legend>{['UPI','Card / Debit Card','Cash on Delivery'].map(method=><label key={method}><input type="radio" name="payment" checked={payment===method} onChange={()=>setPayment(method)}/>{method}</label>)}</fieldset><button className="primary">Place demo order · {money(total)}</button></form><OrderSummary subtotal={subtotal} tax={tax} total={total} coupon={coupon} page="checkout" go={go}/></div>:<a className="back" href="#menu">Browse menu</a>}
 </>
}
