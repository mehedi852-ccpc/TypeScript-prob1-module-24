"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const canAccessOfflineMode = (tier) => {
    let access = tier === "pro" || tier === "premium" ? true : false;
    return access;
};
console.log(canAccessOfflineMode("free"));
console.log(canAccessOfflineMode("pro"));
console.log(canAccessOfflineMode("premium"));
//# sourceMappingURL=problem6.js.map