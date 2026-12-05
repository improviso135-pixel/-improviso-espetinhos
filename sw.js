self.addEventListener("push",e=>{
 let d={title:"Improviso Espetinhos",body:""};
 try{d=e.data.json()}catch(_){}
 e.waitUntil(self.registration.showNotification(d.title,{body:d.body,tag:d.tag,renotify:true,vibrate:[200,100,200]}));
});
self.addEventListener("notificationclick",e=>{
 e.notification.close();
 e.waitUntil(clients.matchAll({type:"window"}).then(l=>l.length?l[0].focus():clients.openWindow("/")));
});
