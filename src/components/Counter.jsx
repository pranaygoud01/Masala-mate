import {FiMinus,FiPlus} from 'react-icons/fi'

export default function Counter({n,set,min=1}){
 return <div className="counter"><button aria-label="Decrease quantity" disabled={n<=min} onClick={()=>set(n-1)}><FiMinus/></button><b>{n}</b><button aria-label="Increase quantity" onClick={()=>set(n+1)}><FiPlus/></button></div>
}
