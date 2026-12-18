(function(){var CF="https://speed.cloudflare.com",$=function(i){return document.getElementById(i)};
var SITES=[["Google","https://www.google.com/favicon.ico"],["YouTube","https://www.youtube.com/favicon.ico"],["GitHub","https://github.com/favicon.ico"],["ChatGPT","https://chatgpt.com/favicon.ico"],["Claude","https://claude.ai/favicon.ico"],["Netflix","https://www.netflix.com/favicon.ico"],["X","https://x.com/favicon.ico"],["Telegram","https://telegram.org/favicon.ico"]];
$("conn").innerHTML=SITES.map(function(s,i){return'<div class="card" style="padding:14px 18px"><span class="dot" id="d'+i+'"></span>'+s[0]+' <small id="t'+i+'" style="color:var(--mut)"></small></div>'}).join("");
function to(ms){var c=new AbortController();setTimeout(function(){c.abort()},ms);return c}
async function lat(){var a=[];for(var i=0;i<8;i++){var t=performance.now();await fetch(CF+"/__down?bytes=0&r="+Math.random(),{cache:"no-store",signal:to(5000).signal});a.push(performance.now()-t);$("pg").style.width=(i+1)*2+"%"}
a.shift();var s=a.slice().sort(function(x,y){return x-y}),med=s[Math.floor(s.length/2)],j=0;for(var k=1;k<a.length;k++)j+=Math.abs(a[k]-a[k-1]);return[med,j/(a.length-1)]}
async function down(){var c=to(12000),t0=performance.now(),n=0;try{var r=await fetch(CF+"/__down?bytes=50000000&r="+Math.random(),{cache:"no-store",signal:c.signal}),rd=r.body.getReader();
for(;;){var x=await rd.read();if(x.done)break;n+=x.value.length;var s=(performance.now()-t0)/1000;$("v-down").textContent=(n*8/s/1e6).toFixed(1);$("pg").style.width=Math.min(16+s*5,66)+"%";if(s>10){c.abort();break}}}catch(e){if(!n)throw e}
return n*8/((performance.now()-t0)/1000)/1e6}
async function up(){var b=new Uint8Array(4e6);for(var i=0;i<b.length;i+=65536)crypto.getRandomValues(b.subarray(i,Math.min(i+65536,b.length)));var t=performance.now();await fetch(CF+"/__up",{method:"POST",body:b,signal:to(20000).signal});return b.length*8/((performance.now()-t)/1000)/1e6}
async function conn(){await Promise.all(SITES.map(async function(s,i){var t=performance.now();try{await fetch(s[1]+"?r="+Math.random(),{mode:"no-cors",cache:"no-store",signal:to(5000).signal});$("d"+i).className="dot ok";$("t"+i).textContent=Math.round(performance.now()-t)+" ms"}catch(e){$("d"+i).className="dot bad";$("t"+i).textContent="无响应"}}))}
$("go").onclick=async function(){var b=this;b.disabled=true;["lat","jit","down","up"].forEach(function(k){$("v-"+k).textContent="–"});$("pg").style.width="0";
try{$("st").textContent="测延迟…";var l=await lat();$("v-lat").textContent=l[0].toFixed(0);$("v-jit").textContent=l[1].toFixed(1);
$("st").textContent="测下载…";$("v-down").textContent=(await down()).toFixed(1);$("pg").style.width="70%";
$("st").textContent="测上传…";try{$("v-up").textContent=(await up()).toFixed(1)}catch(e){$("v-up").textContent="未测出"}
$("pg").style.width="85%";$("st").textContent="检测连通性…";await conn();$("pg").style.width="100%";$("st").textContent="完成 · "+new Date().toLocaleString()}
catch(e){$("st").textContent="无法连接测速服务器（speed.cloudflare.com），请检查网络后重试。";await conn()}
b.disabled=false;b.textContent="重新测速"}})();
