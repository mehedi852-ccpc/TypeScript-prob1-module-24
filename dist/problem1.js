"use strict";
// A gaming platform, similar to Steam or the PlayStation Store, needs to determine 
// which age-rating category of games a user is allowed to access, based on their age.
Object.defineProperty(exports, "__esModule", { value: true });
function getAgeRatingAccess(age) {
    if (age < 7) {
        return "E (Everyone)";
    }
    else if (age >= 7 && age <= 12) {
        return "E10+ (Everyone 10+)";
    }
    else if (age >= 13 && age <= 16) {
        return "T (Teen)";
    }
    return "M (Mature)";
}
console.log(getAgeRatingAccess(5));
console.log(getAgeRatingAccess(10));
console.log(getAgeRatingAccess(15));
console.log(getAgeRatingAccess(20));
//# sourceMappingURL=problem1.js.map