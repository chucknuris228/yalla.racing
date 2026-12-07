var WA="77079899866",S=SND,st=0,stations=["YALLA FM","F1 · 22:00","NIGHT DRIVE"],seq=null;
/* generative radio: step sequencer */
window.ambient=function(A,out){var bus=A.createGain();bus.gain.value=.55;bus.connect(out);var step=0,next=A.currentTime+.1,bpm=[86,124,100];
 function kick(t){var o=A.createOscillator(),g=A.createGain();o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(40,t+.15);g.gain.setValueAtTime(.5,t);g.gain.exponentialRampToValueAtTime(.001,t+.25);o.connect(g);g.connect(bus);o.start(t);o.stop(t+.3)}
 function hat(t,v){var s=A.createBufferSource();s.buffer=S.noiseBuf(.06);var f=A.createBiquadFilter();f.type="highpass";f.frequency.value=7000;var g=A.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.05);s.connect(f);f.connect(g);g.connect(bus);s.start(t)}
 function snare(t){var s=A.createBufferSource();s.buffer=S.noiseBuf(.2);var f=A.createBiquadFilter();f.type="bandpass";f.frequency.value=1800;var g=A.createGain();g.gain.setValueAtTime(.22,t);g.gain.exponentialRampToValueAtTime(.001,t+.18);s.connect(f);f.connect(g);g.connect(bus);s.start(t)}
 function note(t,fq,d,type,v,cut){var o=A.createOscillator(),g=A.createGain(),f=A.createBiquadFilter();o.type=type;o.frequency.value=fq;f.type="lowpass";f.frequency.value=cut||2000;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(f);f.connect(g);g.connect(bus);o.start(t);o.stop(t+d+.02)}
 var mid=function(n){return 440*Math.pow(2,(n-69)/12)},chords=[[57,60,64],[53,57,60],[55,59,62],[52,55,59]],arp=[69,72,76,79,76,72,74,71],bass=[45,45,41,41,43,43,40,40];
 function sch(){while(next<A.currentTime+.15){var s16=60/bpm[st]/4,b=step%16,bar=Math.floor(step/16)%4;
  if(st==0){if(b==0||b==10)kick(next);if(b==4||b==12)snare(next);if(b%2==0)hat(next,.05);if(b==0)chords[bar].forEach(function(n){note(next,mid(n),s16*14,"triangle",.05,1200)})}
  if(st==1){if(b%4==0)kick(next);if(b%4==2)hat(next,.09);note(next,mid(arp[step%8]),s16*.9,"square",.035,2600);if(b%8==0)note(next,mid(33+[0,0,-4,-2][bar]),s16*7,"sawtooth",.06,500)}
  if(st==2){if(b%4==0)kick(next);if(b==4||b==12)snare(next);hat(next,b%2?.03:.06);note(next,mid(bass[(step>>1)%8]-12),s16*1.8,"sawtooth",.07,700);if(b%4==0)note(next,mid(arp[(step>>2)%8]-12),s16*3,"triangle",.03,3000)}
  next+=s16;step++}setTimeout(sch,40)}sch()};
function tune(d){st=(st+d+3)%3;$("#rName").textContent=stations[st];S.noise(.35,"bandpass",1500,.12,.6);toast("📻 "+stations[st])}
$("#rPrev").onclick=function(){tune(-1)};$("#rNext").onclick=function(){tune(1)};
/* money + missions */
var money=0,shown=0;function addMoney(v){money+=v}
(function m(){if(shown<money){shown+=Math.ceil((money-shown)/14);$("#money").textContent="$"+String(shown).padStart(8,"0")}requestAnimationFrame(m)})();
function passed(r){var p=$("#passed");$("#passR").textContent="RESPECT + · $"+r.toLocaleString("ru");p.classList.add("on");setTimeout(function(){p.classList.remove("on")},1600);
 [0,4,7,12].forEach(function(n,i){S.tone(523*Math.pow(2,n/12),.35,"square",.07,i*.09)});S.tone(1046,.8,"triangle",.07,.4)}
var mio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!e.target.classList.contains("ok")){var t=e.target;setTimeout(function(){t.classList.add("ok");var r=+t.dataset.reward;addMoney(r);passed(r)},500);mio.unobserve(t)}})},{threshold:.6});
$$(".m").forEach(function(m){mio.observe(m)});
/* no-fines driving mini game */
var cv=$("#cv"),cx=cv.getContext("2d"),W=900,H=420,run=false,off=0,carX=450,tx=450,dist=0,pen=0,tEnd=0,hitCD=0;
function roadC(y){var k=(y+off)/140;return W/2+Math.sin(k)*170+Math.sin(k*.37)*90}
function draw(){cx.fillStyle="#2d6a35";cx.fillRect(0,0,W,H);var rw=200;
 for(var y=0;y<H;y+=6){var c=roadC(H-y);cx.fillStyle="#3a3a44";cx.fillRect(c-rw/2,y,rw,6);cx.fillStyle=((y+off)%40<20)?"#fff":"#e22";cx.fillRect(c-rw/2-8,y,8,6);cx.fillRect(c+rw/2,y,8,6);if(((y+off)%60)<30){cx.fillStyle="#ffd23f";cx.fillRect(c-2,y,4,6)}}
 var cy=H-80,c=roadC(80);cx.save();cx.translate(carX,cy);cx.fillStyle="#ff2b2b";cx.fillRect(-14,-26,28,52);cx.fillStyle="#111";cx.fillRect(-18,-20,6,12);cx.fillRect(12,-20,6,12);cx.fillRect(-18,10,6,12);cx.fillRect(12,10,6,12);cx.fillStyle="#9be1ff";cx.fillRect(-10,-14,20,10);cx.restore();
 return Math.abs(carX-c)>rw/2-14}
function loop(t){if(!run)return;off+=7;dist+=0.7;carX+=(tx-carX)*.12;var out=draw();if(out&&t>hitCD){pen++;hitCD=t+600;$("#stars").classList.add("hot");$("#stars").textContent="★★★★★".slice(0,Math.min(5,pen))+"☆☆☆☆☆".slice(0,5-Math.min(5,pen));S.tone(800,.12,"square",.08);S.tone(600,.12,"square",.08,.12);setTimeout(function(){$("#stars").classList.remove("hot")},1800)}
 $("#dist").textContent=Math.round(dist);$("#pen").textContent=pen;if(t>tEnd){run=false;$("#play").classList.remove("hide");$("#play").textContent=(pen==0?T("БЕЗ ШТРАФОВ! 🏆 Ещё ▸","АЙЫППҰЛСЫЗ! 🏆 Тағы ▸"):T("Штрафов: ","Айыппұл: ")+pen+T(" · Ещё ▸"," · Тағы ▸"));if(pen==0){addMoney(50000);passed(50000)}return}requestAnimationFrame(loop)}
function setT(e){var r=cv.getBoundingClientRect(),x=(e.touches?e.touches[0].clientX:e.clientX)-r.left;tx=x/r.width*W}
cv.addEventListener("pointermove",setT);cv.addEventListener("touchmove",function(e){setT(e);e.preventDefault()},{passive:false});
$("#play").onclick=function(){run=true;pen=0;dist=0;off=0;carX=tx=roadC(80);this.classList.add("hide");tEnd=performance.now()+20000;$("#stars").textContent="☆☆☆☆☆";requestAnimationFrame(loop)};draw();
/* booking */
["mode","slot"].forEach(function(id){$$("#"+id+" button").forEach(function(b){b.onclick=function(){$$("#"+id+" button").forEach(function(x){x.classList.remove("on")});b.classList.add("on");S.tone(700,.06,"square",.05)}})});
$("#d").valueAsDate=new Date();
$("#go").onclick=function(){book(WA,["Здравствуйте! Хотим в YALLA RACING 🏎️","Катаем: "+$("#mode .on").dataset.v,"Когда: "+$("#slot .on").dataset.v+", "+($("#d").value||""),"Игроков: "+$("#n").value]);toast(T("Сообщение скопировано — открываю WhatsApp","Хабарлама көшірілді"))};
