var root=$("app");
function nextMonday(){var d=new Date();d.setHours(12,0,0,0);var add=(8-d.getDay())%7||7;d.setDate(d.getDate()+add);return d}
function iso(d){var m=d.getMonth()+1,dd=d.getDate();return d.getFullYear()+"-"+(m<10?"0":"")+m+"-"+(dd<10?"0":"")+dd}
root.innerHTML='<div class="tool"><div class="fields">'+
'<div><label for="type">Business type</label><select id="type">'+nicheOptions().replace('<option value="other">Other business</option>','')+'</select></div>'+
'<div><label for="name">Business name (optional)</label><input id="name" placeholder="e.g. Glow Studio" maxlength="60"></div>'+
'<div><label for="start">Start date</label><input id="start" type="date" value="'+iso(nextMonday())+'"></div>'+
'<div><label for="per">Posts per week</label><select id="per"><option value="3">3 posts</option><option value="5" selected>5 posts</option><option value="7">7 posts</option></select></div>'+
'</div><label>Platforms</label><div class="opts"><label><input type="checkbox" class="pf" value="Instagram" checked> Instagram</label><label><input type="checkbox" class="pf" value="Facebook" checked> Facebook</label><label><input type="checkbox" class="pf" value="LinkedIn"> LinkedIn</label><label><input type="checkbox" class="pf" value="YouTube Shorts"> YouTube Shorts</label></div>'+
'<p style="margin-top:16px"><button class="btn" id="go">Build my 30-day calendar</button></p></div><div class="out" id="out"></div>';

var ORDER=["educate","showcase","proof","behind","offer"];
var LABEL={educate:"Educate",showcase:"Showcase",proof:"Social proof",behind:"Behind the scenes",offer:"Offer"};
var FORMAT={educate:"Carousel",showcase:"Image post",proof:"Image post",behind:"Reel",offer:"Image post"};
var DAYSEL={3:[1,3,5],5:[1,2,3,4,5],7:[0,1,2,3,4,5,6]};
var NAMES=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
var rows=[];
function build(){
  var n=nicheBy($("type").value), per=+$("per").value;
  var pf=[].slice.call(document.querySelectorAll(".pf")).filter(function(x){return x.checked}).map(function(x){return x.value});
  if(!pf.length)pf=["Instagram"];
  var start=new Date($("start").value+"T12:00:00"); if(isNaN(start.getTime()))start=nextMonday();
  var counters={educate:0,showcase:0,proof:0,behind:0,offer:0}, pi=0, k=0;
  rows=[];
  for(var d=0;d<30;d++){
    var date=new Date(start.getTime());date.setDate(start.getDate()+d);
    if(DAYSEL[per].indexOf(date.getDay())<0)continue;
    var key=ORDER[k%ORDER.length];k++;
    var list=n.pillars[key], idea=list[counters[key]%list.length];counters[key]++;
    var plat=pf[pi%pf.length];pi++;
    var fmt=FORMAT[key];
    if(plat==="LinkedIn"&&fmt==="Reel")fmt="Image post";
    if(plat==="YouTube Shorts")fmt="Short video";
    rows.push({date:iso(date),day:NAMES[date.getDay()],platform:plat,pillar:LABEL[key],format:fmt,idea:idea});
  }
  var nm=$("name").value.trim();
  var html='<h2>'+(nm?esc(nm)+": your":"Your")+' 30-day content calendar</h2><p class="noprint"><button class="btn ghost sm" id="csv">Download CSV</button> <button class="btn ghost sm" id="prt">Print</button></p>';
  html+='<div class="scroll"><table><thead><tr><th>Date</th><th>Day</th><th>Platform</th><th>Type</th><th>Format</th><th>Idea</th></tr></thead><tbody>';
  rows.forEach(function(r){html+='<tr><td>'+r.date+'</td><td>'+r.day+'</td><td>'+esc(r.platform)+'</td><td>'+esc(r.pillar)+'</td><td>'+esc(r.format)+'</td><td>'+esc(r.idea)+'</td></tr>'});
  html+='</tbody></table></div><p class="note">'+rows.length+' posts planned. Replace the ideas with your own details, such as prices, names and dates. LOVIZA can write and design each of these posts for you every week.</p>';
  $("out").innerHTML=html;
  $("prt").onclick=function(){window.print()};
  $("csv").onclick=function(){
    var lines=[["Date","Day","Platform","Type","Format","Idea"]].concat(rows.map(function(r){return [r.date,r.day,r.platform,r.pillar,r.format,r.idea]}));
    var csv=lines.map(function(l){return l.map(function(x){return '"'+String(x).replace(/"/g,'""')+'"'}).join(",")}).join("\n");
    var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="content-calendar.csv";document.body.appendChild(a);a.click();document.body.removeChild(a);
  };
}
$("go").onclick=build;
