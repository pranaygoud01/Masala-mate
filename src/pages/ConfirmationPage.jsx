import {FiCheckCircle} from 'react-icons/fi'
import {money} from '../data/menu.js'

export default function ConfirmationPage({order}){
 return order&&<section className="empty"><FiCheckCircle/><h1>Order confirmed</h1><p>Your demo order of {money(order.total)} has been saved.</p><p>{order.address} · {order.time}</p><a className="primary" href="#home">Back to Home</a></section>
}
