//Problem 3 — Esports Player Profile Card
interface Player{
  username:string;
  level:number;
  region:string
}

const formatPlayerCard=(player:Player):string=>{
  return `${player.username} is a Level ${player.level} player from ${player.region}.`
}


console.log(formatPlayerCard({
    username: "ShadowByte",
    level: 42,
    region: "Asia"
}
));
console.log(formatPlayerCard({
    username: "Mehedi",
    level:50,
    region: "Bangladesh"
}
));