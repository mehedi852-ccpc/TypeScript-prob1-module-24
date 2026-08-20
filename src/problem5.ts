//Problem 5 — Esports Tournament Player Stats

interface Player{
  name:string;scores:number[]}

interface returnValue
  { name: string; average: number; rank:string }

const getPlayerStats=(player:Player):returnValue|string=>{
let scoreArr=player.scores;
if(scoreArr.length===0){
  return "Please provide score"
}
let totalScors=scoreArr.reduce((accu,score)=>accu+score,0)
let averageScores=totalScors/scoreArr.length;
let ranks=averageScores>=80?"MVP":"Rookie";

return {name:player.name,average:averageScores,rank:ranks}
}
console.log(getPlayerStats({
    name: "Nova",
    scores: [90, 85, 95, 80]
}
));
console.log(getPlayerStats({
    name: "Zex",
    scores: [60, 55, 70, 50]
}));
console.log(getPlayerStats({
    name: "Zex",
    scores: []
}));