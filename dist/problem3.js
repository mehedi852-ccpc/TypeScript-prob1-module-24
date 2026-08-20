"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const formatPlayerCard = (player) => {
    return `${player.username} is a Level ${player.level} player from ${player.region}.`;
};
console.log(formatPlayerCard({
    username: "ShadowByte",
    level: 42,
    region: "Asia"
}));
console.log(formatPlayerCard({
    username: "Mehedi",
    level: 50,
    region: "Bangladesh"
}));
//# sourceMappingURL=problem3.js.map