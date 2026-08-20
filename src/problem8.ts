//Problem 8 — Notification Center Renderer
type LikeNotification={
  type:"like";
  fromUser:string
}
type SystemNotification={
  type:"system";
  message:string
  actionUrl?: "/billing"

}
const renderNotification=(notification:LikeNotification|SystemNotification):string=>{
  if(notification.type==="like"){
    return`${notification.fromUser} liked your post.`
  }
  else if(notification.actionUrl){
    return `Syetem:${notification.message}(Tap to view)`
  }
  return `Syetem:${notification.message}`

}
console.log(renderNotification({ type: "like", fromUser: "Aisha" }));
console.log(renderNotification({ type: "system", message: "Maintenance complete." }));
console.log(renderNotification({ type: "system", message: "Your subscription is expiring soon.", actionUrl: "/billing" }));