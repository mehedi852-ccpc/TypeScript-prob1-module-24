"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const renderNotification = (notification) => {
    if (notification.type === "like") {
        return `${notification.fromUser} liked your post.`;
    }
    else if (notification.actionUrl) {
        return `Syetem:${notification.message}(Tap to view)`;
    }
    return `Syetem:${notification.message}`;
};
console.log(renderNotification({ type: "like", fromUser: "Aisha" }));
console.log(renderNotification({ type: "system", message: "Maintenance complete." }));
console.log(renderNotification({ type: "system", message: "Your subscription is expiring soon.", actionUrl: "/billing" }));
//# sourceMappingURL=problem8.js.map