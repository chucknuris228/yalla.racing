(function(){
var C=window.CFG,X=window.TX,GS="";
var L=(function(){try{var s=localStorage.getItem("lang");if(s)return s}catch(e){}var ls=(navigator.languages||[navigator.language||""]).map(function(x){return(x||"").toLowerCase()});return ls.some(function(x){return x.indexOf("kk")==0||x.indexOf("kz")==0})?"kz":"ru"})();
function t(p){return L=="kz"?p[1]:p[0]}
function $(i){return document.getElementById(i)}
function toast(s){var e=$("toast");e.textContent=s;e.classList.add("on");clearTimeout(e._t);e._t=setTimeout(function(){e.classList.remove("on")},3200)}
var I18N=[];
function setLang(l){L=l;try{localStorage.setItem("lang",l)}catch(e){}document.documentElement.lang=l=="kz"?"kk":"ru";
 I18N.forEach(function(e){e.innerHTML=l=="kz"?e.dataset.kz:e.dataset.ru});
 document.querySelectorAll(".lang button").forEach(function(b){b.classList.toggle("on",b.dataset.l==l)});
 document.dispatchEvent(new CustomEvent("lang"))}
function contact(text){
 if(C.wa){window.open("https://wa.me/"+C.wa+"?text="+encodeURIComponent(text),"_blank");return}
 var go=function(){window.open(C.walink,"_blank")};
 try{navigator.clipboard.writeText(text).then(function(){toast(t(X.copied));setTimeout(go,1000)},go)}catch(e){go()}}
document.addEventListener("DOMContentLoaded",function(){
 I18N=[].slice.call(document.querySelectorAll("[data-ru]"));I18N.forEach(function(e){e.dataset.kz=e.innerHTML});
 document.querySelectorAll(".lang button").forEach(function(b){b.onclick=function(){setLang(b.dataset.l)}});
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.06});
 document.querySelectorAll(".rv").forEach(function(e){io.observe(e)});
 document.querySelectorAll("#chips button").forEach(function(b){b.onclick=function(){b.classList.toggle("on")}});
 $("send").onclick=function(){
  var m=["Здравствуйте! Пишу с сайта "+C.name+"."];
  var ch=[].map.call(document.querySelectorAll("#chips button.on"),function(b){return b.dataset.v});
  if(ch.length)m.push("Интересует: "+ch.join(", "));
  var lab={date:"Дата",time:"Время",people:"Человек",name:"Имя",addr:"Адрес",note:"Пожелания"};
  document.querySelectorAll("#bk [data-k]").forEach(function(i){var v=i.value;if(!v)return;if(i.type=="date")v=v.split("-").reverse().join(".");m.push(lab[i.dataset.k]+": "+v)});
  if(GS)m.push(GS);
  contact(m.join("\n"))};
 (G[C.game]||function(){})();
 setLang(L);
});
function N(t,a){var e=document.createElementNS("http://www.w3.org/2000/svg",t);for(var k in a)e.setAttribute(k,a[k]);return e}
function css(v){return getComputedStyle(document.body).getPropertyValue(v).trim()}
var G={
reaction:function(){
 var box=$("rx"),btn=$("rxbtn"),res=$("rxres"),best=$("rxbest"),li=box.querySelectorAll(".lights i"),st=0,t0=0,tm=[],B=+(localStorage.getItem("rx_"+C.ig)||0);
 function showBest(){best.textContent=B?t(X.rx_best)+": "+B+" ms":""}showBest();
 function clear(){tm.forEach(clearTimeout);tm=[];li.forEach(function(x){x.classList.remove("on")});box.classList.remove("go")}
 btn.addEventListener("pointerdown",function(e){e.preventDefault();
  if(st==0||st==3){clear();st=1;res.textContent=t(X.rx_wait);btn.textContent=t(X.rx_go);
   li.forEach(function(x,i){tm.push(setTimeout(function(){x.classList.add("on")},500*(i+1)))});
   tm.push(setTimeout(function(){li.forEach(function(x){x.classList.remove("on")});box.classList.add("go");st=2;t0=performance.now()},2500+600+Math.random()*2200))}
  else if(st==1){clear();st=3;res.textContent=t(X.rx_false);btn.textContent=t(X.rx_again)}
  else if(st==2){var ms=Math.round(performance.now()-t0);st=3;box.classList.remove("go");
   var r=ms<200?0:ms<260?1:ms<340?2:3;res.textContent=ms+" ms · "+t(X.rx_r[r]);btn.textContent=t(X.rx_again);
   if(!B||ms<B){B=ms;try{localStorage.setItem("rx_"+C.ig,B)}catch(e){}}showBest();GS="Моя реакция на сайте: "+ms+" мс 🏁"}});
},
lock:function(){
 var code,tries,d=[0,0,0],dials=document.querySelectorAll(".dial"),res=$("lockres"),clue=$("clue");
 function reset(){code=[0,0,0].map(function(){return Math.floor(Math.random()*10)});tries=5;d=[0,0,0];draw();res.innerHTML="";hint()}
 function hint(){clue.textContent=t(X.lk_clue)+" "+(code[0]+code[1]+code[2])+" · "+t(X.lk_left)+": "+tries}
 function draw(){dials.forEach(function(x,i){x.querySelector("b").textContent=d[i]})}
 dials.forEach(function(x,i){x.querySelector(".up").onclick=function(){d[i]=(d[i]+1)%10;draw()};x.querySelector(".dn").onclick=function(){d[i]=(d[i]+9)%10;draw()}});
 $("lockgo").onclick=function(){if(tries<=0){reset();return}
  if(d.join("")==code.join("")){res.textContent=t(X.lk_ok);GS="Взломал(а) замок на сайте с "+(6-tries)+"-й попытки 🔓";tries=0;return}
  tries--;res.innerHTML=d.map(function(v,i){return"<i>"+v+(v==code[i]?" ✓":v<code[i]?" ↑":" ↓")+"</i>"}).join("");
  if(tries<=0){res.innerHTML+="<br>"+t(X.lk_fail)+" "+code.join("")}hint()};
 document.addEventListener("lang",hint);reset();
},
target:function(){
 var cv=$("tgc"),x=cv.getContext("2d"),W=cv.width,R=200,t0=performance.now(),hits=[],score=0,acc=css("--acc"),fg=css("--fg"),res=$("tgres");
 function pos(now){var k=(now-t0)/1000;return{x:W/2+Math.sin(k*1.9)*150,y:W/2+Math.sin(k*1.3+1)*60}}
 function frame(now){var p=pos(now);x.clearRect(0,0,W,W);
  var rings=["#f4efe6","#1f1f1f","#2f6fdb","#d9302b","#f2c230"];
  for(var i=0;i<5;i++){x.beginPath();x.arc(p.x,p.y,R*(1-i/5),0,7);x.fillStyle=rings[i];x.fill()}
  hits.forEach(function(h){x.save();x.translate(p.x+h.dx,p.y+h.dy);x.rotate(-.6);x.fillStyle="#555";x.fillRect(-3,-34,6,30);x.fillStyle="#3a2a1a";x.fillRect(-4,-50,8,16);x.restore()});
  x.strokeStyle=fg;x.lineWidth=3;x.beginPath();x.arc(W/2,W/2,18,0,7);x.moveTo(W/2-34,W/2);x.lineTo(W/2+34,W/2);x.moveTo(W/2,W/2-34);x.lineTo(W/2,W/2+34);x.stroke();
  requestAnimationFrame(frame)}
 requestAnimationFrame(frame);
 function show(){res.textContent=hits.length<3?(t(X.tg_score)+": "+score+" · "+t(X.tg_tap)):(t(X.tg_end)+": "+score+" / 30 🎯")}
 cv.addEventListener("pointerdown",function(e){e.preventDefault();if(hits.length>=3){hits=[];score=0;show();return}
  var p=pos(performance.now()),dx=W/2-p.x,dy=W/2-p.y,dist=Math.hypot(dx,dy),pts=dist>R?0:Math.max(1,10-Math.floor(dist/(R/10)));
  score+=pts;hits.push({dx:dx,dy:dy});show();if(hits.length==3)GS="Мой результат в игре на сайте: "+score+"/30 🎯"});
 show();document.addEventListener("lang",show);
},
table:function(){
 var r=$("range"),out=$("n"),svg=$("tbl"),cap=$("tcap"),prev=0;
 function draw(){var n=+r.value;out.textContent=n;var side=Math.ceil(n/2),gap=34,len=Math.max(2,side)*gap+20,W=Math.max(400,len+80),H=280;
  svg.setAttribute("viewBox","0 0 "+W+" "+H);svg.innerHTML="";var x0=(W-len)/2,y0=H/2-50;
  svg.appendChild(N("rect",{x:x0,y:y0,width:len,height:100,rx:18,fill:css("--card"),stroke:css("--acc"),"stroke-width":3}));
  for(var i=0;i<n;i++){var top=i%2==0,k=Math.floor(i/2),cx=x0+20+gap*(k+.5),cy=top?y0-24:y0+124;
   var g=N("g",{"class":i>=prev?"chair new":"chair"});g.appendChild(N("circle",{cx:cx,cy:cy,r:13,fill:css("--acc")}));g.style.transformOrigin=cx+"px "+cy+"px";svg.appendChild(g)}
  prev=n;var s=n<=6?0:n<=14?1:2;
  cap.textContent=(L=="kz"?n+" "+X.tb_n[1]:n+" "+(n%10==1&&n%100!=11?X.tb_n[0][0]:(n%10>=2&&n%10<=4&&(n%100<10||n%100>=20))?X.tb_n[0][1]:X.tb_n[0][2]))+" · "+(L=="kz"?X.tb_s[1][s]:X.tb_s[0][s]);
  GS="Нас будет: "+n}
 r.addEventListener("input",draw);document.addEventListener("lang",draw);draw();
},
bouquet:function(){
 var tiers=C.gp.tiers||[],box=$("tiers"),svg=$("bqs"),pal=C.gp.pal||["#e8476f","#f6a5b8","#fff1f3","#c9184a","#ffcad4","#f9dcc4"];
 tiers.forEach(function(tr,i){var b=document.createElement("button");b.dataset.ru=tr[0];b.innerHTML=tr[1];b.dataset.kz=tr[1];box.appendChild(b);I18N.push(b);b.dataset.i=i;
  b.onclick=function(){box.querySelectorAll("button").forEach(function(x){x.classList.remove("on")});b.classList.add("on");draw(i);GS="Бюджет букета: "+tr[0]}});
 function draw(i){svg.innerHTML="";var n=5+Math.round(i*(28/Math.max(1,tiers.length-1)));
  svg.appendChild(N("path",{d:"M110 200 L150 310 L190 200 Z",fill:css("--acc2"),opacity:.9}));
  for(var s=0;s<n;s++){var a=-Math.PI/2+(s/n-.5)*2.4*Math.min(1,.4+n/34),rr=40+((s*37)%60)*Math.min(1,n/18);
   svg.appendChild(N("line",{x1:150,y1:250,x2:150+Math.cos(a)*rr,y2:170+Math.sin(a)*rr*.8,stroke:"#4a6b4f","stroke-width":2}))}
  for(var s=0;s<n;s++){var a=-Math.PI/2+(s/n-.5)*2.4*Math.min(1,.4+n/34),rr=40+((s*37)%60)*Math.min(1,n/18),cx=150+Math.cos(a)*rr,cy=170+Math.sin(a)*rr*.8,c=pal[s%pal.length],g=N("g",{"class":"fl"});
   g.style.animationDelay=(s*25)+"ms";g.style.transformOrigin=cx+"px "+cy+"px";
   for(var p=0;p<6;p++){var pa=p*Math.PI/3;g.appendChild(N("circle",{cx:cx+Math.cos(pa)*9,cy:cy+Math.sin(pa)*9,r:9,fill:c,stroke:"rgba(0,0,0,.08)"}))}
   g.appendChild(N("circle",{cx:cx,cy:cy,r:6,fill:"#f7d26a"}));svg.appendChild(g)}}
 if(tiers.length){box.querySelectorAll("button")[Math.min(1,tiers.length-1)].click()}
},
body:function(){
 var svg=$("bds"),zn=X.bd_zones,cur=null,cm=$("cmr"),out=$("cm"),zl=$("zone");
 var Z=[["neck","rect",{x:90,y:62,width:20,height:16,rx:4}],["chest","rect",{x:66,y:80,width:68,height:56,rx:14}],["ribs","rect",{x:70,y:138,width:60,height:44,rx:12}],
  ["arm","rect",{x:40,y:84,width:22,height:62,rx:10}],["arm","rect",{x:138,y:84,width:22,height:62,rx:10}],
  ["forearm","rect",{x:30,y:150,width:22,height:70,rx:10}],["forearm","rect",{x:148,y:150,width:22,height:70,rx:10}],
  ["leg","rect",{x:70,y:236,width:26,height:140,rx:12}],["leg","rect",{x:104,y:236,width:26,height:140,rx:12}]];
 svg.appendChild(N("circle",{cx:100,cy:36,r:22,fill:"none",stroke:"currentColor","stroke-width":2,opacity:.6}));
 svg.appendChild(N("rect",{x:68,y:184,width:64,height:52,rx:14,fill:"none",stroke:"currentColor","stroke-width":2,opacity:.6}));
 Z.forEach(function(z){var e=N(z[1],Object.assign({"class":"z","data-z":z[0]},z[2]));svg.appendChild(e);
  e.addEventListener("click",function(){cur=z[0];svg.querySelectorAll(".z").forEach(function(q){q.classList.toggle("on",q.dataset.z==cur)});upd()})});
 function upd(){out.textContent=cm.value;zl.textContent=cur?t(zn[cur])+" · ~"+cm.value+" см":t(X.bd_pick);if(cur)GS="Место для тату: "+zn[cur][0]+", размер ~"+cm.value+" см"}
 cm.addEventListener("input",upd);document.addEventListener("lang",upd);upd();
},
balloons:function(){
 var box=$("bl"),sc=$("blsc"),cols=["#ff5a3c","#2bb7a8","#ffc145","#7b61ff","#ff7eb6","#3aa0ff"],run=false,n=0,sp;
 var st=document.createElement("button");st.className="btn acc blstart";box.appendChild(st);
 function lbl(){st.textContent=n&&!run?(t(X.bl_end)+": "+n+" · "+t(X.bl_again)):t(X.bl_go)}lbl();document.addEventListener("lang",lbl);
 st.onclick=function(e){e.stopPropagation();n=0;sc.textContent=0;run=true;st.style.display="none";var end=Date.now()+15000;
  sp=setInterval(function(){if(Date.now()>end){clearInterval(sp);run=false;st.style.display="";lbl();GS="Наш рекорд в игре на сайте: "+n+" шариков 🎈";box.querySelectorAll(".bln").forEach(function(b){b.remove()});return}
   var b=document.createElement("div");b.className="bln";b.style.left=(5+Math.random()*80)+"%";b.style.background=cols[Math.floor(Math.random()*cols.length)];
   var d=3+Math.random()*2.5;b.animate([{transform:"translateY(0)"},{transform:"translateY(-560px)"}],{duration:d*1000,easing:"linear"}).onfinish=function(){b.remove()};
   b.addEventListener("pointerdown",function(ev){ev.stopPropagation();if(b.classList.contains("pop"))return;b.classList.add("pop");n++;sc.textContent=n;setTimeout(function(){b.remove()},200)});
   box.appendChild(b)},380)};
},
paint:function(){
 var cv=$("ptc"),x=cv.getContext("2d"),pal=$("pal"),col="#2f5bd3",dn=false,lp=null;
 ["#1d1b16","#2f5bd3","#e63946","#f2b705","#2a9d8f","#ff7eb6","#8d5524","#ffffff"].forEach(function(c,i){var b=document.createElement("button");b.style.background=c;if(i==1)b.className="on";b.onclick=function(){pal.querySelectorAll("button").forEach(function(q){q.classList.remove("on")});b.classList.add("on");col=c};pal.appendChild(b)});
 function p(e){var r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*cv.width/r.width,y:(e.clientY-r.top)*cv.height/r.height}}
 x.lineCap="round";x.lineJoin="round";
 cv.addEventListener("pointerdown",function(e){dn=true;lp=p(e);cv.setPointerCapture(e.pointerId)});
 cv.addEventListener("pointermove",function(e){if(!dn)return;var q=p(e);x.strokeStyle=col;x.lineWidth=col=="#ffffff"?30:12;x.beginPath();x.moveTo(lp.x,lp.y);x.lineTo(q.x,q.y);x.stroke();lp=q});
 addEventListener("pointerup",function(){dn=false});
 $("ptclr").onclick=function(){x.clearRect(0,0,cv.width,cv.height)};
},
seats:function(){
 var box=$("seats"),cap=$("secap"),sel=[],rows=[8,10,12,12,12];
 rows.forEach(function(n,r){var row=document.createElement("div");row.className="srow";row.style.setProperty("--k",(r-2)*(r-2));
  for(var i=0;i<n;i++){var b=document.createElement("button");b.title=(r+1)+"-"+(i+1);b.dataset.s=(r+1)+" ряд, "+(i+1);
   if((r*7+i*3)%11==0)b.className="busy";else b.onclick=function(){var k=this.dataset.s,j=sel.indexOf(k);this.classList.toggle("on");if(j<0)sel.push(k);else sel.splice(j,1);upd()};row.appendChild(b)}
  box.appendChild(row)});
 function upd(){cap.textContent=sel.length?(L=="kz"?"Таңдалды: "+sel.length:"Выбрано мест: "+sel.length):(L=="kz"?"Орындарды таңдаңыз":"Выберите места");GS=sel.length?"Хочу места ("+sel.length+"): "+sel.join("; "):""}
 document.addEventListener("lang",upd);upd();
},
picks:function(){
 var box=$("pk"),sel=[];(C.gp.items||[]).forEach(function(it){var b=document.createElement("button");b.dataset.ru=it[0];b.innerHTML=it[1];b.dataset.kz=it[1];I18N.push(b);box.appendChild(b);
  b.onclick=function(){b.classList.toggle("on");var i=sel.indexOf(it[0]);if(i<0)sel.push(it[0]);else sel.splice(i,1);GS=sel.length?"Хочу: "+sel.join(", "):""}});
},
banner:function(){
 var w=$("bw"),h=$("bh"),tx=$("bt"),b=$("bnb"),s=$("bns"),cap=$("bncap"),v=$("bnv");
 function upd(){var W=Math.max(1,+w.value||1),H=Math.max(1,+h.value||1),bw=v.clientWidth*.9,bh=v.clientHeight*.9,k=Math.min(bw/W,bh/H);
  b.style.width=W*k+"px";b.style.height=H*k+"px";s.textContent=tx.value;s.style.fontSize=Math.max(10,Math.min(H*k*.45,W*k/Math.max(4,tx.value.length)*1.6))+"px";
  cap.textContent=W+" × "+H+" см · "+t(X.bn_area)+" "+(W*H/10000).toFixed(2)+" м²";GS="Нужна печать: "+W+"×"+H+" см ("+(W*H/10000).toFixed(2)+" м²)"}
 [w,h,tx].forEach(function(i){i.addEventListener("input",upd)});addEventListener("resize",upd);document.addEventListener("lang",upd);upd();
}
};
})();
