/* Copy 2: motion. Needs site.js first. Only transform / opacity move, and every loop sleeps while it is off screen. */
(function(){
"use strict";
var R=document.documentElement;if(!R.classList.contains("mo"))return;
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var cl=function(x,a,b){return Math.max(a===undefined?0:a,Math.min(b===undefined?1:b,x))},seg=function(p,a,b){return cl((p-a)/(b-a))},io3=function(x){return x*x*(3-2*x)},out=function(x){return 1-Math.pow(1-x,4)};
function el(c,h,to){var e=document.createElement("div");e.className=c;e.innerHTML=h||"";if(to)to.appendChild(e);return e}
/* calls fn(time) on every frame while the element is on screen */
function live(node,fn){var on=false,id=0;function f(t){if(!on)return;fn(t);id=requestAnimationFrame(f)}new IntersectionObserver(function(e){var v=e[e.length-1].isIntersecting;if(v&&!on){on=true;id=requestAnimationFrame(f)}else if(!v){on=false;cancelAnimationFrame(id)}}).observe(node)}
function seen(node,fn,th){new IntersectionObserver(function(e,o){if(e[e.length-1].isIntersecting){o.disconnect();fn(node)}},{threshold:th||.25}).observe(node)}

/* ---------- sparks ---------- */
var GOLD=["#fff6d0","#f7e2a4","#dcb058","#b08331"];
function Sparks(host,dust){var c=document.createElement("canvas"),g=c.getContext("2d"),P=[],W=0,H=0,lt=0,D=Math.min(2,devicePixelRatio||1);c.className="fx";c.setAttribute("aria-hidden","true");host.appendChild(c);
  new ResizeObserver(function(){W=c.clientWidth;H=c.clientHeight;c.width=W*D;c.height=H*D}).observe(c);
  function add(x,y,vx,vy,l,s,col,gr){if(P.length<420)P.push({x:x,y:y,vx:vx,vy:vy,l:l,m:l,s:s,c:col,g:gr})}
  live(c,function(t){var d=Math.min(.05,(t-lt)/1000||0);lt=t;if(dust&&P.length<dust&&Math.random()<.5)add(Math.random()*W,H*(.35+Math.random()*.65),(Math.random()-.5)*16,-8-Math.random()*22,4+Math.random()*4,.7+Math.random()*1.6,GOLD[Math.random()*3|0],0);
    if(!P.length&&!c._d)return;g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H);c._d=P.length;
    P=P.filter(function(p){p.l-=d;p.vy+=p.g*d;p.vx*=1-.9*d;p.x+=p.vx*d;p.y+=p.vy*d;if(p.l<=0)return false;var a=p.l/p.m;g.globalAlpha=Math.min(1,a*2)*(dust?Math.min(1,(1-a)*4)*.7:1);g.fillStyle=p.c;if(p.g){g.save();g.translate(p.x,p.y);g.rotate(Math.atan2(p.vy,p.vx));g.fillRect(-p.s*2.2,-p.s/2,p.s*4.4,p.s);g.restore()}else{g.beginPath();g.arc(p.x,p.y,p.s,0,7);g.fill()}return true})});
  return{burst:function(x,y,n,v,cols){cols=cols||GOLD;for(var i=0;i<n;i++){var a=Math.random()*6.283,q=v*(.25+Math.random()*.9);add(x*W,y*H,Math.cos(a)*q,Math.sin(a)*q-v*.15,.8+Math.random()*1.3,1+Math.random()*2.4,cols[Math.random()*cols.length|0],420)}}}}

/* ---------- headings, word by word; done again after a language change ---------- */
function split(h){var ps=h.matches("h1")?$$("[data-i18n]",h):[h];var n=0;ps.forEach(function(p){if(p.querySelector(".w"))return;var g2=false;p.classList.add("wsp");var ws=p.textContent.trim().split(/ +/);p.textContent="";ws.forEach(function(w,i){var o=document.createElement("span"),s=document.createElement("span");o.className="w"+(g2?" g2":"");s.textContent=w;s.style.setProperty("--i",n++);o.appendChild(s);p.appendChild(o);if(i<ws.length-1)p.appendChild(document.createTextNode(" "));if(/[.?!؟]$/.test(w))g2=true})})}
var heads=$$("h1,main section h2");heads.forEach(split);heads.forEach(function(h){seen(h,function(){h.classList.add("in")},.2)});
/* blocks */
var rv=[".hero-s",".four>div",".steps li",".way",".faq details",".hd>p",".mg .tx p",".fam .tx p",".osw",".wfs",".ug .tx p","#cform",".seg",".chips button"];
rv.forEach(function(q){$$(q).forEach(function(e){e.classList.add("rv");e.style.setProperty("--i",[].indexOf.call(e.parentNode.children,e)%6);seen(e,function(){e.classList.add("in");setTimeout(function(){e.classList.remove("rv")},2200)},.12)})});
function num(q){$$(q).forEach(function(p){[].forEach.call(p.children,function(c,i){c.style.setProperty("--n",Math.min(i,14))})})}
function lists(){num("#fl ul");num("#epg .ep");num("#ten ol")}
var fl=$("#fl");fl.classList.add("stg");seen(fl,function(){fl.classList.add("in")},.04);
["#epg","#ten","#devs",".board"].forEach(function(q){var e=$(q);/* the closed board is clipped to nothing, so watch its parent */seen(q===".board"?e.parentNode:e,function(){e.classList.add("in")},q===".board"?.12:.3)});
seen($(".sport"),function(e){e.classList.add("lit")},.3);lists();
new MutationObserver(function(){num("#epg .ep")}).observe($("#epg"),{childList:true});
document.addEventListener("feats",function(){num("#fl ul");if(fl.classList.contains("in")){fl.classList.remove("in");fl.offsetWidth;requestAnimationFrame(function(){fl.classList.add("in")})}});
document.addEventListener("lang",function(){heads.forEach(split);lists();vers()});

/* ---------- reading bar ---------- */
function bar(){$("#nav").style.setProperty("--pg",(scrollY/Math.max(1,R.scrollHeight-innerHeight)).toFixed(4))}addEventListener("scroll",bar,{passive:true});bar();

/* ---------- first screen: gold dust, the TV leans to the pointer ---------- */
Sparks($(".hero"),46);
var tv=$("#tv"),px=0,py=0,cx=0,cy=0;if(matchMedia("(hover:hover)").matches){addEventListener("pointermove",function(e){px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5},{passive:true});live(tv,function(){cx+=(px-cx)*.06;cy+=(py-cy)*.06;tv.style.setProperty("--ry",(cx*9).toFixed(2));tv.style.setProperty("--rx",(-cy*5).toFixed(2))})}

/* ---------- seven copies, one card ---------- */
var mg=$(".merge"),pile=$("#pile"),IMG='<img src="assets/art/meridian-p.webp" alt="" width="480" height="720">';
var halo=el("halo","",pile),fans=["4K","HDR","FHD","1080p","MULTI","SD"].map(function(v,i){return el("fan "+(i<3?"l":"r"),IMG+"<b>"+v+"</b>",pile)});
/* the outer cards lie furthest back */
var FA=[-27,-18,-9,9,18,27];fans.forEach(function(f,i){f.style.zIndex=3-Math.abs(FA[i])/9});
var cps=$$("#pile>span").map(function(s,i){var c=el("cp",IMG,pile),b=document.createElement("b");b.textContent=s.textContent;b.dir=/[\u0600-\u06ff]/.test(b.textContent)?"rtl":"ltr";c.appendChild(b);return c});
var big=el("big3",'<div class="face bk"><img src="assets/wordmark.webp" alt=""></div><div class="face">'+IMG+'<div class="sh"></div></div><b class="stamp"></b>',pile),stamp=$(".stamp",big),fx=Sparks(pile),sp=0,man=null,eq=0,lt0=0,won=false,T0=0,hx=0,hy=0;big.style.zIndex=9;fx&&($(".fx",pile).style.zIndex=12);
function vers(){stamp.dir="auto";stamp.textContent=$(".one b").textContent}vers();
pile.addEventListener("pointermove",function(e){var r=pile.getBoundingClientRect();hx=(e.clientX-r.left)/r.width-.5;hy=(e.clientY-r.top)/r.height-.5});pile.addEventListener("pointerleave",function(){hx=hy=0});
var tx=0,ty=0;document.addEventListener("one",function(e){man=e.detail});
live(mg,function(t){var r=mg.getBoundingClientRect(),p=cl(-r.top/(r.height-innerHeight));sp+=(p-sp)*.14;if(Math.abs(p-sp)<.0004)sp=p;
  /* the switch: pressed by hand it plays the whole scene forward or back, otherwise the scroll does */
  var dt=Math.min(.05,(t-lt0)/1000);if(t-lt0>600){man=null}lt0=t;
  if(man===null)eq=sp;else eq+=cl((man?1:.02)-eq,-dt/1.5,dt/1.9);p=eq;setOne(man===null?p>.45:man);
  var w=pile.clientWidth,h=pile.clientHeight,small=innerWidth<=600,rx=w*(small?.3:.39),ry=h*(small?.33:.34),spin=t/5200+p*3.4;
  cps.forEach(function(c,i){var e=io3(seg(p,.07+i*.022,.36+i*.022)),a=i/7*6.283+spin*(1-e*.2)+e*3.6,rad=1-e,z=Math.sin(a)*150*rad;
    c.style.transform="translate3d("+Math.cos(a)*rx*rad+"px,"+(Math.sin(a)*ry*rad+Math.sin(t/900+i*2)*7*rad)+"px,"+z+"px) rotateY("+(Math.cos(a)*-26*rad+Math.sin(e*Math.PI)*(i%2?72:-72))+"deg) rotateZ("+Math.sin(i*4+t/1700)*5*rad+"deg) scale("+(1+e*.9)+")";
    c.style.opacity=1-seg(e,.86,1);c.style.zIndex=Math.round(4+Math.sin(a)*3);c.lastChild.style.opacity=1-seg(e,.12,.4)});
  /* the card lands */
  var b=seg(p,.4,.6),k=out(b);tx+=((b===1?hx:0)-tx)*.09;ty+=((b===1?hy:0)-ty)*.09;
  var fo=io3(seg(p,.7,.88));
  big.style.visibility=p>.4?"visible":"hidden";/* not opacity: it would flatten the 3D and show the front mirrored */big.style.transform="translateY("+(fo*4)+"%) scale("+(.12+.88*k-fo*.04)+") rotateY("+((1-k)*-720+tx*26+Math.sin(t/1800)*4*k)+"deg) rotateX("+(-ty*20)+"deg)";
  big.style.setProperty("--sx",(1.25-seg(p,.55,.7)*1.4+tx*.7).toFixed(3));
  halo.style.opacity=Math.sin(Math.PI*seg(p,.38,.72))*.95+.22*seg(p,.6,.72);halo.style.transform="scale("+(.35+.75*seg(p,.38,.66))+")";
  var st=out(seg(p,.6,.66));stamp.style.opacity=st;stamp.style.transform="translateZ(50px) scale("+(2.4-1.4*st)+") rotate("+(1-st)*-14+"deg)";
  fans.forEach(function(f,i){f.style.opacity=seg(p,.68,.71);f.style.transform="translateY("+(fo*4)+"%) scale(.93) rotate("+FA[i]*(small?.62:.8)*fo+"deg)"});
  if(!won&&p>.565){won=true;mg.classList.add("won");if(t-T0>900)fx.burst(.5,.5,small?90:170,small?420:760);T0=t}else if(won&&p<.52){won=false;mg.classList.remove("won")}});

/* ---------- top 10: posters turn as they pass ---------- */
var ten=$("#ten"),ti=$$("img",ten);live(ten,function(){var vr=ten.getBoundingClientRect(),dy=cl((vr.top+vr.height/2)/innerHeight-.5,-.6,.6),W=innerWidth;var L=ti.map(function(m){return m.parentNode.getBoundingClientRect()});ti.forEach(function(m,i){var q=cl((L[i].left+L[i].width/2)/W-.5,-.75,.75);m.style.setProperty("--c",q.toFixed(3));m.style.setProperty("--d",(dy*(i%2?2.2:-1)).toFixed(3))})});

/* ---------- match: goal ---------- */
var bd=$(".board"),bx=Sparks(bd.parentNode);document.addEventListener("goal",function(){var a=bd.getBoundingClientRect(),q=bd.parentNode.getBoundingClientRect();bx.burst(.5,(a.top+a.height/2-q.top)/q.height,150,700,["#cc3333","#f4efe4","#f7e2a4","#ff9a92"])});

/* ---------- the movie walks from the TV to the phone ---------- */
var dv=$("#devs"),sk=$("#seek"),mine=true;dv.style.position="relative";sk.addEventListener("pointerdown",function(){mine=false});sk.addEventListener("keydown",function(){mine=false});
seen(dv,function(){var t0=0;requestAnimationFrame(function f(t){if(!mine)return;t0=t0||t;var q=cl((t-t0-500)/2200);sk.value=60+320*io3(q);sk.oninput();if(q<1)requestAnimationFrame(f);else hand(".d-tv",$(".d-pc").offsetWidth?".d-pc":".d-ph")})},.45);
function hand(a,b){var A=$(a+" .sc1"),B=$(b+" .sc1"),o=dv.getBoundingClientRect(),x=A.getBoundingClientRect(),y=B.getBoundingClientRect(),f=el("fly",'<img src="assets/art/tide-w.webp" alt="">',dv);f.style.cssText="left:0;top:0;width:"+x.width+"px;height:"+x.height+"px";
  var F=function(r,s,dy){return"translate("+(r.left-o.left)+"px,"+(r.top-o.top+dy)+"px) scale("+s+","+s*(r===y?y.height/y.width/(x.height/x.width):1)+")"},s2=y.width/x.width;
  f.animate([{transform:F(x,1,0),opacity:0},{transform:F(x,.98,-14),opacity:1,offset:.2},{transform:F(y,s2,-46),opacity:1,offset:.8},{transform:F(y,s2,0),opacity:0}],{duration:1300,easing:"cubic-bezier(.5,0,.2,1)"}).onfinish=function(){f.remove();var g=B.parentNode;g.classList.add("got");setTimeout(function(){g.classList.remove("got")},950);if(b===".d-pc")setTimeout(function(){hand(".d-pc",".d-ph")},350)}}

/* ---------- PIN ---------- */
var lk=$("#lock"),lx=Sparks(lk);document.addEventListener("unlock",function(){lx.burst(.5,.5,120,620)});

/* ---------- download: sparks over the shield, code like a flap board, counter runs up ---------- */
Sparks($(".gbg"),40);
var cp=$("#copy");seen(cp,function(){$$("span",cp).forEach(function(s,i){var end=s.textContent,n=5+i*3,iv=setInterval(function(){n--;s.textContent=n>0?Math.random()*10|0:end;s.classList.remove("fl1");s.offsetWidth;s.classList.add("fl1");if(n<=0)clearInterval(iv)},75)})},.6);
$$("#cnt b").forEach(function(s){seen(s,function(){var full=s.textContent,n=+full.replace(/\D/g,""),t0=0;if(!n)return;requestAnimationFrame(function f(t){t0=t0||t;var q=cl((t-t0)/1600);if(q<1){s.textContent=Math.round(n*out(q)).toLocaleString(R.lang==="ar"?"ar-u-nu-latn":R.lang);requestAnimationFrame(f)}else s.textContent=full})},.6)});
})();
