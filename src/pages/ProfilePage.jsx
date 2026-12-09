import {FiArrowRight} from 'react-icons/fi'
import {items,money} from '../data/menu.js'

export default function ProfilePage({favorites,orders}){
 return <><h1>Your Profile</h1><div className="columns"><section className="box"><h2>Favorites</h2>{favorites.length?favorites.map(id=><a className="history" href={'#item/'+id} key={id}>{items[id][0]} <FiArrowRight/></a>):<p>Tap the heart on an item to save it here.</p>}</section><section className="box"><h2>Order history</h2>{orders.length?orders.map(order=><div className="history" key={order.id}><span>{new Date(order.id).toLocaleDateString()} · {order.count} items</span><b>{money(order.total)}</b></div>):<p>Your demo orders will appear here.</p>}</section></div></>
}
