//Problem 9 — Cloud Storage Usage Tracker
type UploadAction={
  type:"upload"; sizeMB:number
}
type DeleteAction={
 type:"delete";sizeMB:number
}
const updateStorageUsage=(currentUsageMB:number,action:UploadAction|DeleteAction):number=>{
if(action.type==="upload"){
  return currentUsageMB+action.sizeMB
}
else if(action.sizeMB>currentUsageMB){
  return 0
}
return currentUsageMB-action.sizeMB
}
console.log(updateStorageUsage(2000, { type: "upload", sizeMB: 500 }));
console.log(updateStorageUsage(2000, { type: "delete", sizeMB: 800 }));
console.log(updateStorageUsage(300, { type: "delete", sizeMB: 1000 }));