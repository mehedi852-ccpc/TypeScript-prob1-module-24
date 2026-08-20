"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const calculateTotalListeningTime = (tracks) => {
    if (tracks.length === 0) {
        return 0;
    }
    let totalListenTime = tracks.reduce((accu, item) => accu + item.minutes, 0);
    return totalListenTime;
};
console.log(calculateTotalListeningTime([
    { title: "Blinding Lights", minutes: 3 },
    { title: "Levitating", minutes: 4 },
    { title: "Peaches", minutes: 3 }
]));
console.log(calculateTotalListeningTime([
    { title: "Flowers", minutes: 3 },
    { title: "Anti-Hero", minutes: 4 }
]));
console.log(calculateTotalListeningTime([]));
//# sourceMappingURL=problem4.js.map