import {GiFrenchFries} from 'react-icons/gi'
import {PiHamburgerDuotone,PiPintGlassDuotone} from 'react-icons/pi'

export const items=[
 ['Classic Chicken Burger',179,'Grilled chicken, fresh lettuce, creamy mayo',4114,'',0,true],
 ['Masala Zinger Burger',199,'Crispy chicken with our signature masala',4142,'🔥',0,true],
 ['Cheesy Veg Burger',159,'Veg patty, cheese, fresh veggies',4128,'🌿',0,true],
 ['Double Chicken Burger',249,'Two chicken patties, double cheese, special sauce',4135,'',0,true],
 ['Classic Cheese Burger',189,'Grilled patty and melted cheese',96783,'',0,true],
 ['Spicy Chicken Burger',219,'Crispy chicken with chilli mayo',4142,'',0,true],
 ['Garden Veg Burger',149,'Crunchy vegetables and mint mayo',4128,'',0,true],
 ['Double Masala Burger',259,'Double patty, signature masala',4135,'',0,true],
 ['Burger Combo',299,'Classic burger, fries and a cold drink',4114,'',1,true],
 ['French Fries (Large)',99,'Golden, lightly salted fries','fries','',2,false],
 ['Cold Drink (Regular)',49,'Chilled sparkling cola','drink','',3,false],
 ['Smoky BBQ Chicken Burger',229,'Grilled chicken, smoky BBQ sauce and crisp lettuce',4142,'NEW',0,true],
 ['Paneer Tikka Burger',189,'Tandoori paneer, mint mayo and crunchy slaw',4128,'🌿',0,true],
 ['Peri Peri Chicken Burger',219,'Crispy chicken with a bright peri peri kick',4135,'HOT',0,true],
 ['Chicken & Fries Combo',329,'Masala chicken burger with a side of golden fries',4114,'COMBO',1,false],
 ['Veggie Burger Combo',279,'Garden veg burger, fries and a chilled drink',4128,'VEG',1,false],
 ['Peri Peri Fries',129,'Golden fries tossed with house peri peri seasoning','fries','SPICY',2,false],
 ['Loaded Cheese Fries',159,'Crispy fries finished with a rich cheese sauce','fries','',2,false],
 ['Mango Lassi',89,'Cool mango yoghurt drink with a hint of cardamom','drink','',3,false],
 ['Chocolate Thick Shake',129,'Creamy chocolate shake, blended to order','drink','',3,false],
 ['Cold Coffee',99,'Chilled coffee with a smooth, creamy finish','drink','',3,false]
]

export const categories=['Burgers','Combos','Sides','Drinks']
export const categoryIcons=[PiHamburgerDuotone,PiPintGlassDuotone,GiFrenchFries,PiPintGlassDuotone]
export const addonNames=['Extra Cheese','Jalapeños','Extra Patty']
export const addonPrices=[30,20,60]
export const money=value=>'₹'+value
export const unit=row=>items[row.id][1]+row.extras.reduce((sum,i)=>sum+addonPrices[i],0)
export const rowKey=(id,extras)=>id+'-'+extras.join('-')
