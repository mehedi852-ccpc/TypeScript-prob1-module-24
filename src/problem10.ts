//Problem 10 — EV Scooter Rental Fee Calculator
type VehicleType="scooter" | "ebike" | "moped"

const calculateRentalFee=(vehicle: VehicleType, minutes: number):number=>{
 if(minutes===0){
  return 0
 }
  else
     if (vehicle==="scooter"){
  return 10+(minutes*2)
 }else if(vehicle==="ebike"){
  return 15+(minutes*3)
 }
 return 25+(minutes*5)
}
console.log(calculateRentalFee("scooter",20));
console.log(calculateRentalFee("ebike", 20));
console.log(calculateRentalFee("moped", 20));
console.log(calculateRentalFee("moped", 0));