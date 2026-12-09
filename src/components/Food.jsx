export default function Food({id,alt=''}){
 return id==='drink'?<span className="cola" role="img" aria-label={alt||'Drink'}>🥤</span>:<img src={'/food/'+id+'.webp'} alt={alt}/>
}
