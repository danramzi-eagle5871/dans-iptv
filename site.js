(function(){
"use strict";
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var root=document.documentElement,calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
var lang="en";
/* English: page texts are read from index.html, the rest is LANG.en in lang.js; a missing translation falls back to English */
$$("[data-i18n]").forEach(function(e){LANG.en[e.dataset.i18n]=e.textContent});$$("[data-i18n-al]").forEach(function(e){LANG.en[e.dataset.i18nAl]=LANG.en[e.dataset.i18nAl]||e.getAttribute("aria-label")});
function t(k){return(LANG[lang]&&LANG[lang][k])||LANG.en[k]||k}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}

/* ---------- light in the room ---------- */
var AMB={meridian:["#a8447a","#ffb05c"],harbor:["#1f5f8a","#e0a050"],lanterns:["#b8301f","#ff8b45"],northern:["#138a74","#3f6fc0"],golden:["#c8641c","#ffcf70"],atlas:["#2c50d0","#7a5ac8"],ninth:["#a3201a","#16545c"],salt:["#b05a30","#f0a35c"],orbit:["#1370b0","#3a3fb0"],ember:["#b83214","#ff8a2a"],kilo:["#c42470","#5a2ac0"],tide:["#128072","#0b6a96"],stadium:["#2446b8","#2f8f4a"],lake:["#2c6a96","#5c8a6a"],gold:["#9a742c","#1c6470"]};
function amb(k){var a=AMB[k];if(!a)return;root.style.setProperty("--a1",a[0]);root.style.setProperty("--a2",a[1])}

/* ---------- demo TV ---------- */
var F={ // made-up titles, own artwork
meridian:["Silent Meridian",2026,"2h 11m","g_adv",8.4],harbor:["Harbor Lights",2025,"1h 52m","g_dra",8.1],lanterns:["Paper Lanterns",2024,"1h 47m","g_dra",7.9],northern:["Northern Run",2026,"2h 04m","g_adv",7.8],golden:["Golden Hour",2023,"1h 39m","g_dra",7.6],atlas:["Midnight Atlas",2025,"2h 18m","g_mys",8.6],ninth:["The Ninth Floor",2026,"1h 44m","g_thr",7.7],salt:["Salt & Iron",2024,"2h 26m","g_adv",8.2],orbit:["Low Orbit",2026,"2h 09m","g_sci",8.3],ember:["Ember Season",2025,"1h 58m","g_thr",7.5],kilo:["Kilometer Zero",2025,"1h 50m","g_act",7.9],tide:["The Long Tide",2026,"1h 36m","g_doc",8.8]};
var K=Object.keys(F),art=function(k,m){return"assets/art/"+k+"-"+m+".webp"};
var CH=[["N1","News One","#b3261e","harbor"],["CP","Cinema Plus","#8a5a12","meridian"],["SA","Sport Arena","#1d4fb8","stadium"],["WD","Wild Docs","#12705f","tide"],["KZ","Kids Zone","#b0347c","lanterns"],["NX","Nova X","#5a35b8","orbit"]];
var scr=$("#scr"),stage=$("#stage"),W=1280,H=720,cur=null,hist=[],look="premiere",mine={atlas:1},view={n:"home"},touched=false,rec={};
var ICON={live:'<rect x="3" y="7" width="18" height="12" rx="2"/><path d="M8 3l4 4 4-4"/>',movies:'<rect x="3" y="9" width="18" height="11" rx="1"/><path d="M3 9l1-5 17 1-1 4M9 4l-2 5M15 5l-2 4"/>',sports:'<circle cx="12" cy="12" r="9"/><path d="M12 7l5 3.6-2 5.8H9l-2-5.800z"/>',look:'<circle cx="12" cy="12" r="3.500"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2 2M16.400 16.400l2 2M5.600 18.400l2-2M16.400 7.600l2-2"/>'};
function nowT(){return new Date().toLocaleTimeString(lang==="ar"?"ar-u-nu-latn":lang,{hour:"numeric",minute:"2-digit"})}
function bar(at){return'<div class="bar"><img src="assets/wordmark.webp" alt="">'+["home","live","movies","sports","look"].map(function(n){return'<button tabindex="-1" class="f'+(n===at?" at":"")+'" data-go="'+n+'">'+t("t_"+n)+"</button>"}).join("")+"<time>"+nowT()+"</time></div>"}
function bd(k,dim){return'<div class="bd'+(dim?" dim":"")+'"><img class="in" src="'+art(k,"w")+'" alt=""></div>'}
function meta(k){var f=F[k];return'<div class="meta"><b>'+f[4].toFixed(1)+"</b><span>"+f[1]+"</span><span>"+f[2]+"</span><span>"+t(f[3])+"</span></div>"}
function tl(k){return'<img class="tl'+(k==="tide"?" dk":"")+'" src="'+art(k,"t")+'" alt="'+esc(F[k][0])+'">'}
function po(k){return'<button tabindex="-1" class="f po" data-ti="'+k+'"><img src="'+art(k,"p")+'" alt="'+esc(F[k][0])+'">'+(mine[k]?'<svg class="st" viewBox="0 0 24 24"><path d="M12 2l3 6.500 7 .8-5.200 4.800 1.400 7L12 17.600 5.800 21l1.400-7L2 9.300l7-.8z"/></svg>':"")+"</button>"}
var V={
home:function(){
  if(look!=="premiere"){var k=look==="gallery"?"lake":"atlas";return{amb:k,html:bd(k)+bar("home")+'<div class="pg"><div class="tiles">'+[["live","#f28a2e,#e2562a"],["movies","#e84a8a,#b0245f"],["sports","#3f8cf0,#2358c8"],["look","#8a5cf0,#5a30c0"]].map(function(x){return'<button tabindex="-1" class="f" data-go="'+x[0]+'"><i style="background:linear-gradient(145deg,'+x[1]+')"><svg viewBox="0 0 24 24">'+ICON[x[0]]+"</svg></i>"+t("t_"+x[0])+"</button>"}).join("")+"</div></div>",first:".tiles .f"}}
  return{amb:"meridian",html:bd("meridian")+bar("home")+'<div class="pg"><div class="pin2"><div class="hro" id="hro"></div><div class="rw"><h4>'+t("cont")+'</h4><div class="tr">'+[["orbit",62],["salt",28],["ninth",81],["harbor",15],["kilo",47],["golden",70]].map(function(x){return'<button tabindex="-1" class="f cw" data-ti="'+x[0]+'"><img src="'+art(x[0],"w")+'" alt=""><span>'+esc(F[x[0]][0])+'</span><u><i style="width:'+x[1]+'%"></i></u></button>'}).join("")+'</div></div><div class="rw"><h4>'+t("d_top")+'</h4><div class="tr">'+["atlas","tide","meridian","orbit","salt","harbor","lanterns","northern","ember"].map(po).join("")+"</div></div></div></div>",first:"#hro .f",init:function(){hro("meridian")}}},
live:function(){var c=view.c||1;return{amb:CH[c][3],html:bd("harbor",1)+bar("live")+'<div class="pg"><div class="lv"><ul>'+[["fav",12],["news",48],["mov",126],["spo",94],["doc",37],["kid",52]].map(function(x,i){return'<li><button tabindex="-1" class="f ct'+(i===2?" at":"")+'">'+t("c_"+x[0])+"<em>"+x[1]+"</em></button></li>"}).join("")+"</ul><ul>"+CH.map(function(x,i){return'<li><button tabindex="-1" class="f ch" data-ch="'+i+'"><s style="background:'+x[2]+'">'+x[0]+"</s><span><b>"+x[1]+"</b><small>"+t("p"+(i+1))+"</small></span></button></li>"}).join("")+'</ul><div class="pv" id="pv"></div></div></div>',first:'[data-ch="'+c+'"]'}},
movies:function(){return{amb:"atlas",html:bd("atlas",1)+bar("movies")+'<div class="pg"><div class="pin2"><div class="gh">'+t("t_movies")+"<small>"+K.length+'</small></div><div class="gr">'+["atlas","tide","meridian","orbit","salt","harbor","lanterns","northern","kilo","ninth","golden","ember"].map(po).join("")+"</div></div></div>",first:".po"}},
sports:function(){var g=[["Red Harbor","2","North Valley","1","67'",1],["Lakeside","88","Summit","91","Q4",1],["Ironwood","3","Bay City","3","P2",1],["Eastport","","Highmoor","","20:30",0],["Dune FC","0","Riverton","0","12'",1],["Capital","","Westfield","","21:00",0],["Pinecrest","6","Harrow","4","Set 2",1],["Old Mill","14","Kingsway","17","Q2",1]];return{amb:"stadium",html:bd("stadium",1)+bar("sports")+'<div class="pg"><div class="pin2 sp"><div class="big"><b>Red Harbor</b><div>2 : 1<small>67\'</small></div><b>North Valley</b></div><div class="gms">'+g.map(function(x){return'<button tabindex="-1" class="f gm"><em class="'+(x[5]?"":"u")+'">'+x[4]+"</em><span>"+x[0]+"<b>"+x[1]+"</b></span><span>"+x[2]+"<b>"+x[3]+"</b></span></button>"}).join("")+"</div></div></div>",first:".gm"}},
look:function(){return{amb:"gold",html:bar("look")+'<div class="pg"><div class="lk"><h4>'+t("d_look")+'</h4><div class="lks">'+[["classic",'background-image:url('+art("atlas","w")+')','<i style="background:#f28a2e"></i><i style="background:#e84a8a"></i><i style="background:#3f8cf0"></i>'],["premiere","background-image:url("+art("meridian","w")+")",""],["gallery","background-image:url("+art("lake","w")+")",""]].map(function(x){return'<button tabindex="-1" class="f look" data-look="'+x[0]+'"><div class="im" style="'+x[1]+'">'+x[2]+"</div><p>"+t("k_"+x[0])+"</p></button>"}).join("")+"</div></div></div>",first:'[data-look="'+look+'"]'}},
title:function(a){return{amb:a.k,html:bd(a.k)+bar("movies")+'<div class="pg"><div class="ti">'+tl(a.k)+meta(a.k)+'<div class="bts"><button tabindex="-1" class="f b" data-play="'+a.k+'">'+t("d_play")+'</button><button tabindex="-1" class="f b" data-play="'+a.k+'">'+t("t1h")+'</button><button tabindex="-1" class="f b" data-my="'+a.k+'">'+(mine[a.k]?"★ ":"☆ ")+t("t3h")+'</button></div><div class="cs">'+["Mara Voss","Ilan Reed","Noor Adami","Theo Lind","Ana Quist"].map(function(n){return"<span><i>"+n.replace(/(\w)\w* (\w).*/,"$1$2")+"</i>"+n+"</span>"}).join("")+"</div></div></div>",first:"[data-play]"}},
play:function(a){return{amb:a.k,html:'<div class="pl"><img src="'+art(a.k,"w")+'" alt=""><div class="sub">'+t("d_sub")+'</div><div class="ov"><b>'+esc(a.n||F[a.k][0])+'</b><u><i id="pi" style="width:31%"></i></u><div><button tabindex="-1" class="f b" data-back>'+t("d_back")+'</button><button tabindex="-1" class="f b" data-cc>'+t("d_subs")+'</button><time id="pt">0:41:07</time></div></div></div>',first:"[data-back]"}}
};
function hro(k){var h=$("#hro",stage);if(!h||h.dataset.k===k)return;h.dataset.k=k;h.innerHTML=tl(k)+meta(k)+'<div class="bts"><button tabindex="-1" class="f b" data-play="'+k+'">'+t("d_play")+'</button><button tabindex="-1" class="f b" data-ti="'+k+'">'+t("d_info")+"</button></div>";back(k)}
function back(k){var b=$(".bd",stage);if(!b)return;var im=new Image();im.alt="";im.src=art(k,"w");b.appendChild(im);var go=function(){if(!im.isConnected)return;requestAnimationFrame(function(){im.className="in";setTimeout(function(){$$("img",b).slice(0,-1).forEach(function(x){if(x!==im&&im.isConnected&&b.lastChild===im)x.remove()})},750)})};im.complete?go():im.onload=go}
function show(v,push){if(push&&view)hist.push(Object.assign({},view,{i:cur?$$(".f",stage).indexOf(cur):-1}));if(hist.length>12)hist.shift();view=v;var r=V[v.n](v);stage.innerHTML=r.html;cur=null;if(r.init)r.init();amb(r.amb);var f=v.i>=0&&$$(".f",stage)[v.i];focus(f||$(r.first,stage),true);$$("#chips button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.go===v.n)})}
function focus(e,snap){if(!e)return;if(cur)cur.classList.remove("foc");cur=e;e.classList.add("foc");
  var pi=$(".pin2",stage),rw=e.closest(".rw"),tr=e.closest(".tr");
  if(snap&&pi)pi.style.transition="none";
  if(pi){var y=0;if(rw)y=Math.max(0,rw.offsetTop+rw.offsetHeight-(H-78)+6);else if(e.closest(".gr"))y=Math.max(0,Math.min(e.offsetTop-70,pi.offsetHeight-(H-78)));else if(e.closest(".gms"))y=Math.max(0,e.offsetTop+e.offsetHeight-(H-78)+20);pi.style.transform="translateY("+-y+"px)";var hh=$("#hro",stage);if(hh)hh.style.opacity=y>40?0:1}
  if(tr){var L=root.dir==="rtl",o=L?tr.offsetWidth-e.offsetLeft-e.offsetWidth:e.offsetLeft,mx=Math.max(0,tr.offsetWidth-W),x=Math.min(mx,Math.max(0,o-W*.42));tr.style.transform="translateX("+(L?x:-x)+"px)"}
  if(snap&&pi){pi.offsetWidth;pi.style.transition=""}
  if(view.n==="home"&&rw&&e.dataset.ti){hro(e.dataset.ti);amb(e.dataset.ti)}
  if(e.dataset.ch){var c=CH[e.dataset.ch];view.c=+e.dataset.ch;amb(c[3]);$("#pv",stage).innerHTML='<div class="im"><img src="'+art(c[3],"w")+'" alt=""><span class="lb">LIVE</span></div><div><b>'+c[1]+"</b><br><small>"+t("p"+(+e.dataset.ch+1))+'</small><u><i style="width:'+(24+e.dataset.ch*11)+'%"></i></u></div>'}
  if((view.n==="movies")&&e.dataset.ti)amb(e.dataset.ti)}
function ctr(e){var r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,r.width,r.height]}
function move(d){if(!cur)return;var a=ctr(cur),best=null,bs=1e9,h=d==="left"||d==="right",s=d==="left"||d==="up"?-1:1;
  $$(".f",stage).forEach(function(e){if(e===cur||!e.offsetWidth)return;var b=ctr(e),dx=b[0]-a[0],dy=b[1]-a[1],p=(h?dx:dy)*s,q=Math.abs(h?dy:dx);if(p<3)return;if(h&&q>Math.max(a[3],b[3])*.6)return;var sc=p+q*(h?3:.45);if(!h&&e.closest(".rw")&&e.closest(".rw")===cur.closest(".rw"))return;if(sc<bs){bs=sc;best=e}});
  if(!best&&d==="up")best=$(".bar .at",stage)||$(".bar .f",stage);
  if(best&&best.closest(".bar")&&!cur.closest(".bar"))best=$(".bar .at",stage)||best;
  focus(best)}
function go(n){hist=[];show({n:n})}
function ok(e){e=e||cur;if(!e)return;var d=e.dataset;
  if(d.go)return go(d.go);if(d.ti)return show({n:"title",k:d.ti},true);if(d.play)return show({n:"play",k:d.play},true);
  if(d.ch){var c=CH[d.ch];return show({n:"play",k:c[3],n2:1,name:c[1]},true)}
  if(d.look){look=d.look;return go("home")}
  if(d.my){mine[d.my]=!mine[d.my];e.textContent=(mine[d.my]?"★ ":"☆ ")+t("t3h");return}
  if("back" in d)return goBack();if("cc" in d){var s=$(".sub",stage);s.hidden=!s.hidden}}
var _play=V.play;V.play=function(a){a.n=a.name;var r=_play(a);a.n="play";return r};
function goBack(){if(hist.length)show(hist.pop());else if(view.n!=="home")go("home")}
function press(k,user){if(user){touched=true;endIntro()}if(k==="ok")ok();else if(k==="back")goBack();else if(k==="home")go("home");else move(k);
  var b=$('#remote [data-k="'+k+'"]');b.classList.add("hit");setTimeout(function(){b.classList.remove("hit")},160)}
$("#remote").addEventListener("click",function(e){var b=e.target.closest("button");if(b)press(b.dataset.k,true)});
scr.addEventListener("keydown",function(e){var m={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",Enter:"ok"," ":"ok",Backspace:"back",Escape:"back",Home:"home"}[e.key];if(!m)return;if(e.key==="Escape"&&view.n==="home")return scr.blur();e.preventDefault();press(m,true)});
scr.addEventListener("click",function(e){touched=true;if(endIntro())return;var f=e.target.closest(".f");if(f&&stage.contains(f)){focus(f);ok(f)}});
$("#chips").addEventListener("click",function(e){var g=e.target.dataset.go;if(g){touched=true;endIntro();go(g);if(scr.getBoundingClientRect().bottom<200||scr.getBoundingClientRect().top<-200)$("#demo").scrollIntoView({block:"center"})}});
function fit(){var w=scr.clientWidth,n=w<620;var nw=n?860:1280;if(nw!==W){W=nw;H=Math.round(W*9/16);if(cur)show(view)}H=Math.round(W*9/16);stage.className="stage"+(n?" nar":"");stage.style.cssText="width:"+W+"px;height:"+H+"px;transform:scale("+w/W+")"}
new ResizeObserver(fit).observe(scr);
/* the app starts with its intro, then the home page */
var intro=$("#intro"),introOn=true;
function endIntro(){if(!introOn)return false;introOn=false;intro.classList.add("off");setTimeout(function(){intro.remove()},1000);if(view.n==="home")amb("meridian");return true}
if(calm)endIntro();else{amb("gold");intro.addEventListener("ended",endIntro);intro.addEventListener("error",endIntro,true);var pp=intro.play();if(pp)pp.catch(endIntro);setTimeout(endIntro,9000)}
/* until somebody takes the remote, the TV shows itself around */
var tour=["down","right","right","right","down","right","right","ok",0,"back","up","up","up","right","ok",0,"down","down",0,"up","up","up","right","ok",0,"right","down","right",0,"home",0],ti=0,vis=true;
new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis&&!introOn){if(cur)focus(cur)}},{threshold:.35}).observe(scr);
setInterval(function(){if(touched||calm||introOn||!vis||document.hidden)return;var k=tour[ti++%tour.length];if(k)press(k)},1700);
setInterval(function(){var p=$("#pi",stage);if(!p)return;var v=parseFloat(p.style.width)+.05;p.style.width=v+"%";var s=Math.round(v*79.6);$("#pt",stage).textContent=hms(s)},1000);
function hms(s){return Math.floor(s/3600)+":"+("0"+Math.floor(s/60%60)).slice(-2)+":"+("0"+Math.floor(s%60)).slice(-2)}

/* ---------- top 10 ---------- */
var ten=$("#ten");ten.innerHTML="<ol style='display:contents'>"+["atlas","tide","meridian","orbit","salt","harbor","lanterns","kilo","northern","ninth"].map(function(k,i){return"<li><b aria-hidden='true'>"+(i+1)+"</b><img src='"+art(k,"p")+"' width='480' height='720' loading='lazy' alt='"+esc(F[k][0])+"' draggable='false'></li>"}).join("")+"</ol>";
(function(){var x=null,s=0;ten.addEventListener("pointerdown",function(e){if(e.pointerType==="mouse"){x=e.clientX;s=ten.scrollLeft;ten.classList.add("drag")}});addEventListener("pointermove",function(e){if(x!==null)ten.scrollLeft=s-(e.clientX-x)});addEventListener("pointerup",function(){x=null;ten.classList.remove("drag")})})();

/* ---------- TV guide, around the visitor's own clock ---------- */
var sel=null,recs={},PG=[[8,1,7,12,1],[],[12,3,8,3],[10,4,11,10,4],[9,5,10,5,9,5],[7,6,12,6]];
var G=[[0,[-95,-35,25,85,150]],[1,[-130,-20,100,210]],[2,[-60,-15,95,130]],[3,[-110,-50,10,70,140]],[4,[-80,-50,-20,10,40,100]],[5,[-120,-30,60,170]]],base=null;
function epg(){if(!base){base=new Date();base.setMinutes(base.getMinutes()<30?0:30,0,0)}var A=-90,B=150,now=(Date.now()-base)/6e4,pc=function(m){return Math.max(0,Math.min(100,(m-A)/(B-A)*100))},html="",hd="";
  for(var m=A;m<B;m+=30)hd+='<time style="inset-inline-start:'+pc(m)+'%">'+new Date(+base+m*6e4).toLocaleTimeString(lang==="ar"?"ar-u-nu-latn":lang,{hour:"numeric",minute:"2-digit"})+"</time>";
  G.forEach(function(r,ri){var c=CH[r[0]],s="";for(var i=0;i<r[1].length;i++){var a=r[1][i],b=r[1][i+1]||B+30;if(b<=A||a>=B)continue;var st=b<=now?"past":a<=now?"now":"next",id=ri+"-"+i;if(!sel&&ri===1&&st==="now")sel=id;s+='<button data-id="'+id+'" data-st="'+st+'" data-ti="'+a+'" class="'+st+(sel===id?" on":"")+'" style="inset-inline-start:'+pc(a)+"%;width:calc("+(pc(b)-pc(a))+'% - 4px)">'+(recs[id]?"● ":"")+esc(prog(ri,i))+"</button>"}html+='<div class="er"><strong>'+c[1]+'</strong><div class="ep">'+s+"</div></div>"});
  var sc=$(".eg"),keep=sc?sc.scrollLeft:null;
  $("#epg").innerHTML='<div class="et"></div><div class="eg"><div class="ein"><div class="er et2"><strong></strong><div>'+hd+"</div></div>"+html+'<i class="pin3"></i></div></div>';
  var p=$(".pin3"),lw=innerWidth<=600?104:150;p.style.insetInlineStart="calc("+lw+"px + (100% - "+lw+"px)*"+pc(now)/100+")";
  sc=$(".eg");sc.scrollLeft=keep===null?(sc.scrollWidth-sc.clientWidth)*(root.dir==="rtl"?-1:1)*(innerWidth<=600?.36:.3):keep;info()}
function prog(r,i){return r===1?[F.golden[0],F.meridian[0],F.atlas[0],F.harbor[0]][i]:t("p"+PG[r][i])}
var play="",pt=0;setInterval(function(){if(!play||document.hidden)return;pt++;var e=$("#ptm");if(e){e.textContent=hms(pt);$("#pbar").style.transform="scaleX("+Math.min(1,.004+pt/600)+")"}},1000);
function info(){var b=$('[data-id="'+sel+'"]');if(!b)return;var r=+sel.split("-")[0],i=+sel.split("-")[1],st=b.dataset.st,k=r===1?["golden","meridian","atlas","harbor"][i]:CH[r][3],on=play===sel,go=st==="past"?"e_catch":st==="now"?"e_over":"e_later";
  $(".et").innerHTML='<img src="'+art(k,"w")+'" alt=""><div class="ei"><div>'+(recs[sel]?'<span class="rec">'+t("e_rec")+"</span>":"")+(on?'<span class="ply" role="status">'+t("e_from")+' <time id="ptm" dir="ltr">'+hms(pt)+"</time></span>":"")+"<b>"+esc(prog(r,i))+"</b>"+CH[r][1]+", "+t("e_"+st)+'</div><div class="row">'+(st==="now"?'<button class="btn line" id="rb">'+t(recs[sel]?"e_stop":"e_record")+"</button>":"")+(st==="next"?"":'<button class="btn gold" id="pb">'+t(on?(st==="now"?"e_live":"e_end"):go)+"</button>")+"</div></div>"+(on?'<i class="pbar"><i id="pbar" style="transform:scaleX('+Math.min(1,.004+pt/600)+')"></i></i>':"");$(".et").classList.toggle("playing",on);var y=$("#pb");if(y)y.onclick=function(){play=on?"":sel;pt=0;info();$("#pb").focus({preventScroll:true})};
  var x=$("#rb");if(x)x.onclick=function(){recs[sel]=!recs[sel];epg();$("#rb").focus()}}
$("#epg").addEventListener("click",function(e){var b=e.target.closest("[data-id]");if(!b)return;if(sel!==b.dataset.id)play="";sel=b.dataset.id;epg();$('[data-id="'+sel+'"]').focus({preventScroll:true})});

/* ---------- match clock ---------- */
var sec=67*60+12,g1=2;setInterval(function(){if(document.hidden)return;sec++;$("#clk").textContent=Math.floor(sec/60)+":"+("0"+sec%60).slice(-2)},1000);
new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();setTimeout(function(){g1=3;var x=$("#g1");x.textContent=3;x.classList.add("pop");document.dispatchEvent(new Event("goal"))},2600)}},{threshold:.8}).observe($(".board"));

/* ---------- one film, three devices ---------- */
var seek=$("#seek"),sy=$(".sync");function sk(){var p=seek.value/1000;sy.style.setProperty("--p",p);$$("#devs time").forEach(function(x){x.textContent=hms(p*5760)});seek.setAttribute("aria-valuetext",hms(p*5760))}seek.oninput=sk;sk();

/* ---------- PIN ---------- */
var pin="";$("#keys").innerHTML=[1,2,3,4,5,6,7,8,9,0].map(function(n){return"<button>"+n+"</button>"}).join("");
$("#keys").onclick=function(e){var n=e.target.closest("button");if(!n)return;pin+=n.textContent;$$("#dots i").forEach(function(d,i){d.className=i<pin.length?"on":""});if(pin.length<4)return;var good=pin==="2468",l=$("#lock"),v=pin;pin="";setTimeout(function(){$$("#dots i").forEach(function(d){d.className=""});if(good){l.classList.add("open");document.dispatchEvent(new Event("unlock"));$("#pinmsg").textContent=t("p_o");setTimeout(function(){l.classList.remove("open");$("#pinmsg").textContent=t("p_t")},6000)}else{l.classList.add("no");setTimeout(function(){l.classList.remove("no")},450)}},220)};

/* ---------- every feature: [text key, devices t/p/w] ---------- */
var FT=[["t_live",[["x_epg","tpw"],["x_catch","tpw"],["x_shift","tpw"],["x_rec","tpw"],["x_myrec","tpw"],["x_grid","tpw"],["x_catmenu","t"],["x_cathold","tp"],["x_fav","tpw"],["x_recon","tpw"],["x_chk","tpw"]]],
["x_mov",[["x_one","tpw"],["x_onesw","tpw"],["x_top","tpw"],["x_award","tpw"],["x_coll","tpw"],["x_sign","tpw"],["x_more","tpw"],["x_trailer","tpw"],["x_btr","tpw"],["x_cast","tpw"],["x_score","tpw"],["x_find","tpw"],["x_kb","t"],["x_sort","tp"],["x_cont","tpw"],["x_start","tpw"],["x_new","tpw"],["x_seen","tpw"],["x_list","tpw"],["x_dl","tpw"],["x_poster","tpw"]]],
["x_play",[["x_skip","tpw"],["x_nextep","tpw"],["x_ten","tpw"],["x_audio","tpw"],["x_subs","tpw"],["x_sublang","tpw"],["x_delay","tpw"],["x_subf","w"],["x_style","tpw"],["x_pic","tpw"],["x_mini","pw"],["x_lock","pw"],["x_bri","pw"],["x_sleep","tpw"],["x_off","t"],["x_info","tpw"],["x_chrome","p"],["x_speed","tpw"],["x_slow","tw"]]],
["t_sports",[["x_scores","tpw"],["x_match","tpw"],["x_foryou","tpw"],["x_table","tpw"],["x_cards","tpw"]]],
["x_fam",[["x_pin","tpw"],["x_prot","tpw"],["x_words","tpw"],["x_age","tpw"],["x_relock","tpw"],["x_mail","tpw"]]],
["x_yours",[["x_theme","tpw"],["x_photo","tp"],["x_bg","w"],["x_rows","tpw"],["x_cats","tp"],["x_hide","tpw"],["x_weather","tpw"],["x_units","tpw"],["x_lang","tpw"],["x_text","w"],["x_sset","w"],["x_intro","t"],["x_fit","tp"]]],
["x_acc",[["x_who","tpw"],["x_login","tpw"],["x_file","tpw"],["x_many","tpw"],["x_own","tpw"],["x_qr","t"],["x_prov","tw"],["x_exp","tpw"],["x_sync","tpw"],["x_backup","tpw"],["x_keys","tpw"],["x_upd","tpw"],["x_tray","w"],["x_help","tpw"],["x_noads","tpw"]]]],dev="";
/* A feature shows only when the PUBLIC app has it: version.json (written by publish-public.js) says which version is out.
   New feature: add it to FT + lang.js, and here the first version that has it (a = Android TV + phones, w = Windows). */
var NEED={x_onesw:{a:613,w:"1.111.0"},x_who:{a:608,w:"1.112.0"},x_cathold:{a:598},x_shift:{a:605,w:"1.109.0"},x_chk:{a:605},x_photo:{a:589},x_sublang:{a:590,w:"1.108.0"},x_skip:{a:591,w:"1.108.0"},x_delay:{a:591,w:"1.108.0"},x_sleep:{w:"1.108.0"},x_info:{w:"1.108.0"},
x_subs:{w:"1.98.0"},x_subf:{w:"1.98.0"},x_style:{w:"1.98.0"},x_keys:{w:"1.98.0"},x_one:{w:"1.99.0"},x_own:{w:"1.101.0"},x_poster:{w:"1.104.0"},x_sset:{w:"1.107.0"}};
var pub={a:585,w:"1.108.0"},vd=null;
function older(a,b){a=String(a).split(".");b=String(b).split(".");for(var i=0;i<3;i++){var q=(+a[i]||0)-(+b[i]||0);if(q)return q<0}return false}
function on(x){var n=NEED[x[0]]||{},s=x[1];if(n.a&&older(pub.a,n.a))s=s.replace(/[tp]/g,"");if(n.w&&older(pub.w,n.w))s=s.replace("w","");return s}
/* "Now on: Windows, Android TV ..." beside a feature; follows the public versions like the list does */
function devs(){$$("[data-dev]").forEach(function(e){var x;FT.forEach(function(g){g[1].forEach(function(y){if(y[0]===e.dataset.dev)x=y})});var s=on(x),d=[];if(s.indexOf("t")>=0)d.push("Android TV","Fire TV");if(s.indexOf("p")>=0)d.push(t("phone"));if(s.indexOf("w")>=0)d.push("Windows");e.textContent=d.length?t("av").replace("{d}",d.join(", ")):""})}
function feats(){devs();var f=function(l){return l.filter(function(x){var s=on(x);return dev?s.indexOf(dev)>=0:s}).map(function(x){return"<li>"+esc(t(x[0]))+"</li>"}).join("")};
  $("#fl").innerHTML=FT.map(function(g){var l=f(g[1]);return l?'<div class="fc"><h3>'+t(g[0])+"</h3><ul>"+l+"</ul></div>":""}).join("");document.dispatchEvent(new Event("feats"))}
function seg(id,fn){$(id).onclick=function(e){var b=e.target.closest("button");if(!b)return;$$("button",this).forEach(function(x){x.classList.toggle("on",x===b);x.setAttribute("aria-pressed",x===b)});fn(b)}}
seg("#seg",function(b){dev=b.dataset.d;feats()});

/* ---------- updates (same live files as before) ---------- */
var hd=null,app="android",all=5,LOC={en:"en-US",es:"es-ES",de:"de-DE",fr:"fr-FR",it:"it-IT",ar:"ar-u-nu-latn"};
function fd(x){var d=new Date(x);if(isNaN(d))return x==="Earlier"?t("u_early"):x||"";return d.toLocaleDateString(LOC[lang],{year:"numeric",month:"short",day:"numeric"})}
function drawH(){var b=$("#hlist");if(hd==="fail"){b.innerHTML="<p>"+t("u_fail")+"</p>";return}if(!hd){b.innerHTML="<p>"+t("u_load")+"</p>";return}var l=hd[app]||[];
  b.innerHTML=l.slice(0,all).map(function(e,i){return"<details"+(i?"":" open")+' ><summary><b class="v" dir="ltr">'+esc(e.v)+'</b><span dir="auto">'+esc(e.title)+"</span><small>"+esc(fd(e.date))+'</small></summary><ul dir="ltr">'+(e.items||[]).map(function(x){return"<li>"+esc(x)+"</li>"}).join("")+"</ul></details>"}).join("")+(l.length>all?'<button class="btn line more">'+t("u_more").replace("{n}",l.length-all)+"</button>":"");
  var m=$(".more",b);if(m)m.onclick=function(){all+=20;drawH()}}
seg("#tabs",function(b){app=b.dataset.app;all=5;drawH()});
var U="https://danramzi-eagle5871.github.io/dans-iptv/";
fetch(U+"history.json",{cache:"no-store"}).then(function(r){return r.json()}).then(function(d){hd=d;drawH()}).catch(function(){hd="fail";drawH()});
function drawV(){if(!vd)return;var a=vd.android||{},w=vd.windows||{};$("#vnow").innerHTML=[["Android",a],["Windows",w]].filter(function(x){return x[1].version}).map(function(x){return'<span><bdi>'+x[0]+" "+esc(x[1].version)+"</bdi><small>"+esc(fd(x[1].updated||vd.updated))+"</small></span>"}).join("");$("#vbox").hidden=false}
fetch(U+"version.json",{cache:"no-store"}).then(function(r){return r.json()}).then(function(d){vd=d;if(d.android&&d.android.version)pub.a=d.android.version;if(d.windows&&d.windows.version)pub.w=d.windows.version;feats();drawV()}).catch(function(){});
/* MUST STAY (owner, Dec 11 2026): the total counts EVERY release from the very first to the newest - it reads all pages */
var total=0,dA=0,dW=0;function cnt(){if(total>0){[["#s-dl",total],["#s-dla",dA],["#s-dlw",dW]].forEach(function(x){$(x[0]).textContent=x[1].toLocaleString(LOC[lang])});$("#cnt").hidden=false}}
/* Both websites must show the SAME numbers (owner, Dec 25 + 26 2026): GitHub recounts every release once an hour
   (.github/workflows/downloads.yml -> branch "stats"); the copy next to version.json is the reserve. Never ask GitHub's
   API from the page (60 questions per hour per visitor, then it refuses) and never save a number in the browser. */
Promise.all(["https://raw.githubusercontent.com/danramzi-eagle5871/dans-iptv/stats/downloads.json",U+"downloads.json"].map(function(x){return fetch(x,{cache:"no-store"}).then(function(r){if(!r.ok)throw 0;return r.json()}).catch(function(){return{}})})).then(function(d){
  dA=Math.max(+d[0].android||0,+d[1].android||0);dW=Math.max(+d[0].windows||0,+d[1].windows||0);total=dA+dW;cnt()});

/* ---------- copy, form, menu ---------- */
$("#copy").onclick=function(){var s=$("#copied");function done(o){s.textContent=t(o?"g_ok":"g_copy");setTimeout(function(){s.textContent=t("g_copy")},2200)}if(navigator.clipboard)navigator.clipboard.writeText("7954037").then(function(){done(1)},function(){done(0)});else done(0)};
$("#cform").onsubmit=function(e){e.preventDefault();var fm=this,b=$("button",fm),n=$("#fnote"),v=function(i){return $(i).value.trim()},m=v("#f-msg");if(!m||fm.hp.value)return;var last=0;try{last=+localStorage.getItem("cfLast")||0}catch(x){}if(Date.now()-last<6e4){n.textContent=t("cf_wait");return}b.disabled=true;n.textContent=t("cf_busy");
  fetch("https://api.emailjs.com/api/v1.0/email/send",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({service_id:"service_9b7unbg",template_id:"template_jblsj79",user_id:"jojgzRQuWyWokmaOx",template_params:{name:v("#f-name")||"Website visitor",email:v("#f-email")||"no-reply@example.com",subject:"Cinema Premiere IPTV",message:m,time:new Date().toISOString().slice(0,16).replace("T"," ")+" UTC"}})}).then(function(r){if(!r.ok)throw 0;try{localStorage.setItem("cfLast",Date.now())}catch(x){}fm.reset();n.textContent=t("cf_ok");b.disabled=false}).catch(function(){n.textContent=t("cf_no");b.disabled=false})};
var burger=$("#burger"),links=$("#links");function menu(o){links.classList.toggle("open",o);burger.setAttribute("aria-expanded",o);$("#nav").classList.toggle("on",o||scrollY>30)}burger.onclick=function(){menu(!links.classList.contains("open"))};links.onclick=function(){menu(false)};

/* ---------- scroll: TV stands up, copies become one card, room light ---------- */
var tv=$("#tv"),mg=$(".merge"),sp=$$("#pile span"),one=$(".one"),secs=$$("[data-amb]"),last="",OFF=[[-.36,-.4,-7],[.3,-.3,5],[-.28,-.13,4],[.34,-.02,-5],[-.34,.14,-3],[.26,.27,6],[-.2,.4,-6]];
function onS(){var y=scrollY,vh=innerHeight;tv.style.setProperty("--rise",calm?1:Math.min(1,y/(vh*.34)).toFixed(3));if(!links.classList.contains("open"))$("#nav").classList.toggle("on",y>30);
  var r=mg.getBoundingClientRect();if(r.top<vh&&r.bottom>0&&!root.classList.contains("mo")){var p=calm?1:Math.max(0,Math.min(1,-r.top/(r.height-vh))),w=$("#pile").clientWidth,h=$("#pile").clientHeight,q=Math.max(0,Math.min(1,(p-.12)/.55)),fl=root.dir==="rtl"?-1:1;
    sp.forEach(function(s,i){var e=Math.max(0,Math.min(1,q*1.6-i*.09));e=e*e*(3-2*e);var o=OFF[i],k=innerWidth<600?.62:1;var mx=Math.max(0,(w-s.offsetWidth)/2-6),ox=Math.max(-mx,Math.min(mx,o[0]*w*k));s.style.transform="translate("+ox*(1-e)*fl+"px,"+o[1]*h*(1-e)*1.08+"px) rotate("+o[2]*(1-e)+"deg) scale("+(1-.45*e)+")";s.style.opacity=1-Math.max(0,(e-.72)/.28);s.style.zIndex=9-i});
    var z=Math.max(0,Math.min(1,(q-.5)/.42));z=1-Math.pow(1-z,3);one.style.opacity=Math.min(1,z*1.6);one.style.transform="scale("+(.62+.38*z)+") rotate("+(1-z)*-8+"deg)"}
  var k="tv";secs.forEach(function(s){if(s.getBoundingClientRect().top<vh*.6)k=s.dataset.amb});if(k!==last){last=k;if(k==="tv"){if(cur&&!introOn)amb(view.k||cur.dataset.ti||V[view.n](Object.assign({},view)).amb)}else amb(k)}}
var tick=false;addEventListener("scroll",function(){if(!tick){tick=true;requestAnimationFrame(function(){tick=false;onS()})}},{passive:true});addEventListener("resize",onS);

/* ---------- language ---------- */
function setL(l){lang=LANG[l]?l:"en";try{localStorage.setItem("lang",lang)}catch(e){}root.lang=lang;root.dir=lang==="ar"?"rtl":"ltr";$("#lang").value=lang;
  $$("[data-i18n]").forEach(function(e){e.textContent=t(e.dataset.i18n)});$$("[data-i18n-al]").forEach(function(e){e.setAttribute("aria-label",t(e.dataset.i18nAl))});
  hist=[];fit();show(view.n==="play"||view.n==="title"?{n:"home"}:{n:view.n,c:view.c});if(introOn)amb("gold");else last="";base=null;$("#epg").innerHTML="";epg();feats();drawH();drawV();cnt();$("#spl").innerHTML=t("s_list").split("|").map(function(x){return"<li>"+esc(x)+"</li>"}).join("");onS();document.dispatchEvent(new Event("lang"))}
$("#lang").onchange=function(){setL(this.value)};
setL("en");
setInterval(function(){if(!document.hidden&&!$("#epg").contains(document.activeElement))epg()},6e4);

/* ---------- one card per title: the switch ---------- */
var one=$("#one");
window.setOne=function(v){if(one.getAttribute("aria-checked")!==String(v)||!$("#one-s").textContent){one.setAttribute("aria-checked",v);$("#one-s").textContent=t(v?"m_on":"m_off")}};
one.onclick=function(){var v=one.getAttribute("aria-checked")!=="true";setOne(v);$("#pile").classList.toggle("off",!v);document.dispatchEvent(new CustomEvent("one",{detail:v}))};

/* ---------- who's watching: the chosen face opens into that person's picture ---------- */
var WP=[["Maya","tide",23,62,["meridian","golden","harbor"],1],["Leo","kilo",48,55,["orbit","ninth","atlas"]],["Nour","lanterns",16,84,["tide","salt","northern"]],["Sam","salt",71,38,["ember","kilo","meridian"]]],wi=0,wbg=$("#wbg"),wfs=$("#wfs"),wtm=0;
function wname(p){return p[0]||t("w_you")}
function wface(){wfs.innerHTML=WP.map(function(p,i){return'<button data-w="'+i+'" aria-pressed="'+(i===wi)+'"><i><img src="assets/person/'+p[1]+'.webp" alt="" width="256" height="256"></i><b dir="auto">'+esc(wname(p))+"</b></button>"}).join("")+(WP.length<5?'<button data-w="add"><i class="ad"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></i><b>'+t("w_add")+"</b></button>":"")}
function wshow(){var p=WP[wi],n=esc(wname(p));$("#wst").innerHTML='<div class="wn">'+(p[2]?"<em>"+t("w_was").replace("{n}","<bdi>"+n+"</bdi>")+'</em><strong dir="ltr">'+esc(F[p[1]][0])+"</strong><span>"+(p[5]?t("w_ep")+" \u00a0\u2022\u00a0 ":"")+t("w_left").replace("{m}",p[2])+'</span><u><i style="--w:'+p[3]/100+'"></i></u>':"<em>"+n+"</em><strong>"+t("w_new")+"</strong><span>"+t("w_new2")+"</span>")+'</div><div class="wl">'+(p[4].length?"<h3>"+t("w_list").replace("{n}","<bdi>"+n+"</bdi>")+"</h3><div>"+p[4].map(function(k){return'<img src="'+art(k,"p")+'" alt="'+esc(F[k][0])+'" width="480" height="720">'}).join("")+"</div>":"")+"</div>"}
function wpick(i,first){wi=i;$$("button",wfs).forEach(function(b){b.setAttribute("aria-pressed",b.dataset.w===String(i))});wshow();
  var m=new Image();m.alt="";m.src=art(WP[i][1],"w");wbg.appendChild(m);
  var end=function(){while(wbg.firstChild!==m)wbg.removeChild(wbg.firstChild)};
  if(first||calm){end();return}
  var a=wbg.getBoundingClientRect(),f=$('[data-w="'+i+'"] i',wfs).getBoundingClientRect(),at=" at "+(f.left+f.width/2-a.left)+"px "+(f.top+f.height/2-a.top)+"px";
  m.style.clipPath="circle(0"+at+")";(m.decode?m.decode():Promise.resolve()).catch(function(){}).then(function(){if(m.parentNode){m.style.clipPath="";m.animate([{clipPath:"circle("+f.width/2+"px"+at+")"},{clipPath:"circle("+Math.hypot(a.width,a.height)+"px"+at+")"}],{duration:1100,easing:"cubic-bezier(.6,0,.2,1)"}).onfinish=function(){if(m===wbg.lastChild)end()}}})}
wfs.onclick=function(e){var b=e.target.closest("button");if(!b)return;clearInterval(wtm);wtm=-1;var i=b.dataset.w;
  if(i==="add"){WP.push(["","golden",0,0,[]]);i=WP.length-1;wi=i;wface();$('[data-w="'+i+'"]',wfs).focus({preventScroll:true})}else if(+i===wi)return;wpick(+i)};
wfs.addEventListener("focusin",function(e){if(e.target.matches(":focus-visible")){clearInterval(wtm);wtm=-1}});
function wtext(){wface();wshow();setOne(one.getAttribute("aria-checked")==="true");$("#one-s").textContent=t(one.getAttribute("aria-checked")==="true"?"m_on":"m_off");devs()}
wtext();wpick(0,1);document.addEventListener("lang",wtext);
/* shows the people one after the other until the visitor chooses */
if(!calm)new IntersectionObserver(function(e){if(wtm===-1)return;clearInterval(wtm);if(e[0].isIntersecting)wtm=setInterval(function(){wpick((wi+1)%WP.length)},4800)},{threshold:.4}).observe(wfs);
})();
