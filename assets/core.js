/* shared core: i18n, sound engine, reveal, booking */
(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
window.$=$;window.$$=$$;
/* ---- i18n: element text = RU, data-kz = KZ ---- */
var L=localStorage.getItem("lang")||"ru";window.LANG=function(){return L};
function applyLang(){$$("[data-ru]:not([data-kz])").forEach(function(e){e.dataset.kz=e.innerHTML});$$("[data-kz]").forEach(function(e){if(e.dataset.ru==null)e.dataset.ru=e.innerHTML;e.innerHTML=L=="kz"?e.dataset.kz:e.dataset.ru});
 $$("[data-ph-kz]").forEach(function(e){if(e.dataset.phRu==null)e.dataset.phRu=e.placeholder;e.placeholder=L=="kz"?e.dataset.phKz:e.dataset.phRu});
 $$("[data-lang]").forEach(function(b){b.classList.toggle("on",b.dataset.lang==L)});document.documentElement.lang=L=="kz"?"kk":"ru";
 if(window.onLang)window.onLang(L)}
window.T=function(ru,kz){return L=="kz"&&kz?kz:ru};
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-lang]");if(b){L=b.dataset.lang;try{localStorage.setItem("lang",L)}catch(x){}applyLang()}});
/* ---- toast ---- */
window.toast=function(t){var e=$("#toast");if(!e){e=document.createElement("div");e.id="toast";document.body.appendChild(e)}e.textContent=t;e.classList.add("on");clearTimeout(e._t);e._t=setTimeout(function(){e.classList.remove("on")},3200)};
/* ---- sound ---- */
var S=window.SND={ctx:null,out:null,on:false,muted:false,beds:[]};
S.init=function(){if(S.ctx)return S.ctx;var A=new (window.AudioContext||window.webkitAudioContext)();S.ctx=A;S.out=A.createGain();S.out.gain.value=0;
 var comp=A.createDynamicsCompressor();S.out.connect(comp);comp.connect(A.destination);if(window.ambient)try{window.ambient(A,S.out)}catch(e){console.warn(e)}return A};
S.set=function(on){S.on=on;if(on){S.init();S.ctx.resume();S.out.gain.setTargetAtTime(.9,S.ctx.currentTime,.6)}else if(S.ctx){S.out.gain.setTargetAtTime(0,S.ctx.currentTime,.2)}$$(".snd").forEach(function(b){b.classList.toggle("on",on)})};
S.tone=function(f,d,type,vol,when,slide){if(!S.on)return;var A=S.ctx,t=A.currentTime+(when||0),o=A.createOscillator(),g=A.createGain();o.type=type||"sine";o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol||.2,t+.01);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(S.out);o.start(t);o.stop(t+d+.05)};
S.noiseBuf=function(sec){var A=S.ctx,b=A.createBuffer(1,A.sampleRate*sec,A.sampleRate),d=b.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b};
S.noise=function(d,ftype,freq,vol,q,when){if(!S.on)return;var A=S.ctx,t=A.currentTime+(when||0),s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain();s.buffer=S.noiseBuf(Math.max(.1,d));f.type=ftype||"bandpass";f.frequency.value=freq||1000;f.Q.value=q||1;g.gain.setValueAtTime(vol||.2,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(f);f.connect(g);g.connect(S.out);s.start(t);s.stop(t+d+.05)};
function first(e){if(e.target.closest&&e.target.closest(".snd"))return;off();if(!S.muted&&!S.on)S.set(true)}
function off(){["pointerdown","keydown","touchend"].forEach(function(t){removeEventListener(t,first,true)});var h=$("#sndhint");if(h)h.classList.add("gone")}
["pointerdown","keydown","touchend"].forEach(function(t){addEventListener(t,first,true)});
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".snd");if(b){S.muted=S.on;S.set(!S.on);off()}});
/* ---- reveal ---- */
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.15});
window.revealAll=function(){$$(".rv:not(.in)").forEach(function(e){io.observe(e)})};
/* ---- booking ---- */
window.book=function(phone,lines){var msg=lines.filter(Boolean).join("\n"),url="https://wa.me/"+phone+"?text="+encodeURIComponent(msg);
 try{navigator.clipboard&&navigator.clipboard.writeText(msg)}catch(e){}window.open(url,"_blank")};
document.addEventListener("DOMContentLoaded",function(){applyLang();revealAll()});
})();
