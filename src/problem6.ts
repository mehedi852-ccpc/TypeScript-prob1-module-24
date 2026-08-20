//Problem 6 — Music App Feature Access
type Tier="free"| "pro"|"premium"



const  canAccessOfflineMode=(tier:Tier):boolean=>{
let access=tier==="pro"|| tier==="premium"?true:false;
return access
}
console.log(canAccessOfflineMode("free"));
console.log(canAccessOfflineMode("pro"));
console.log(canAccessOfflineMode("premium"));