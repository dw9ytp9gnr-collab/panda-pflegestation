if("serviceWorker" in navigator && location.protocol!=="file:"){
 navigator.serviceWorker.register("./sw.js").then(()=>navigator.serviceWorker.ready).then(()=>{
  document.body.dataset.offlineReady="true";
 }).catch(()=>{document.body.dataset.offlineReady="false"});
}
