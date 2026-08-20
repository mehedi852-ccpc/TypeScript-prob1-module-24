//Problem 7 — Food Delivery Menu Filter
interface Menu{
  name:string;
  price:number;
  tag:string
}
type Tag="vegan"|"spicy"
const findMenuItemsByTag=(menu:Menu[],tag:Tag):Menu[]=>{
let result=menu.filter(item=>item.tag===tag);
return result


}
console.log(findMenuItemsByTag( [
    { name: "Veggie Bowl", price: 350, tag: "vegan" },
    { name: "Tofu Wrap", price: 300, tag: "vegan" },
    { name: "Chicken Wings", price: 450, tag: "spicy" },
    { name: "Beef Burger", price: 500, tag: "spicy" }
],"vegan"
));
console.log(findMenuItemsByTag( [],"spicy"));