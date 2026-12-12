var root=$("app");
root.innerHTML='<div class="tool"><div class="fields">'+
'<div><label for="type">Business type</label><select id="type">'+nicheOptions()+'</select></div>'+
'<div><label for="city">City</label><select id="city">'+cityOptions()+'</select></div>'+
'<div><label for="kw">Topic or specialty (optional)</label><input id="kw" placeholder="e.g. bridal makeup" maxlength="40"></div>'+
'<div><label for="name">Business name (optional)</label><input id="name" placeholder="e.g. Glow Studio" maxlength="40"></div>'+
'</div><p style="margin-top:16px"><button class="btn" id="go">Generate hashtags</button></p></div><div class="out" id="out"></div>';

function uniq(a){var s={},o=[];a.forEach(function(x){if(x&&!s[x]){s[x]=1;o.push(x)}});return o}
function build(){
  var n=nicheBy($("type").value), c=cityBy($("city").value), kw=$("kw").value.trim(), nm=$("name").value.trim();
  var cityName=c?c.name:"";
  var broad=n?n.hashtags.niche.slice():["#smallbusiness","#shoplocal","#supportlocal","#entrepreneur","#businessowner"];
  var intent=n?n.hashtags.intent.slice():["#nearme","#bestinindia","#localbusiness"];
  var local=[];
  if(c){local=c.hashtags.slice();if(n&&(n.slug==="cafe"||n.slug==="bakery")&&c.foodTag)local.push(c.foodTag);c.areas.forEach(function(a){local.push(tagify(a))});if(n)local.push(tagify(n.singular+"in"+c.name))}
  var custom=[];
  if(kw){custom.push(tagify(kw));if(cityName)custom.push(tagify(kw+cityName));custom.push(tagify(kw+"nearme"));custom.push(tagify(kw+"ideas"))}
  var brand=nm?[tagify(nm)]:[];
  broad=uniq(broad);intent=uniq(intent);local=uniq(local);custom=uniq(custom);
  var mix=uniq([].concat(custom.slice(0,2),local.slice(0,3),broad.slice(0,3),intent.slice(0,2),brand));
  var groups=[["Ready-to-paste mix",mix,"A balanced set: a few specific, a few local, a few broad."],["Broad tags",broad,"Describe your category."],["Local tags",local,"Help nearby people find you."],["Intent tags",intent,"Used by people ready to act."]];
  if(custom.length)groups.splice(1,0,["Your topic",custom,"Specific to what you post about."]);
  if(brand.length)groups.push(["Your brand tag",brand,"Use it on every post so customers can find your content."]);
  var html='<h2>Your hashtags</h2>';
  groups.forEach(function(g,i){
    if(!g[1].length)return;
    html+='<div class="example"><div class="who">'+esc(g[0])+'</div><p>'+esc(g[1].join(" "))+'</p><p style="color:var(--sage);font-size:13px;margin-top:6px">'+esc(g[2])+'</p><button class="btn ghost sm copy" data-i="'+i+'">Copy</button></div>';
  });
  html+='<p class="note">Use a handful of relevant tags on each post (roughly 3 to 10 is a sensible range), rotate them, and keep the ones that bring real reach. Hashtags help, but a clear, useful post matters more.</p>';
  $("out").innerHTML=html;
  var btns=document.querySelectorAll(".copy");
  for(var k=0;k<btns.length;k++)(function(b){b.onclick=function(){copyText(groups[+b.getAttribute("data-i")][1].join(" "),b)}})(btns[k]);
}
$("go").onclick=build;
