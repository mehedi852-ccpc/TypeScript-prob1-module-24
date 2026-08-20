//Problem 2 — Smart Home WiFi Signal Status
// 0–20// "Weak"// 21–50// "Fair"// 51–80// "Good"// 81–100// "Excellent"



let getSignalStatus=(strength:number):string=>{
if (strength>=0 && strength<=20){
  return "Weak"
}else if(strength>=21 && strength<=50){
  return "Fair"
}else if(strength >=51 && strength<=80){
  return "Good"
}
return "Excellent"

}
console.log(getSignalStatus(10));
console.log(getSignalStatus(35));
console.log(getSignalStatus(65));
console.log(getSignalStatus(95));


console.log(getSignalStatus(20));
console.log(getSignalStatus(21));
console.log(getSignalStatus(80));
console.log(getSignalStatus(81));