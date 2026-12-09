import {useEffect,useState} from 'react'

export default function useSaved(key,initial){
 const [value,set]=useState(()=>{try{return JSON.parse(localStorage.getItem('masala.v2.'+key))??initial}catch{return initial}})
 useEffect(()=>{try{localStorage.setItem('masala.v2.'+key,JSON.stringify(value))}catch{}},[key,value])
 return [value,set]
}
