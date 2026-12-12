function $(id){return document.getElementById(id)}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
function tagify(s){return "#"+String(s).toLowerCase().replace(/[^a-z0-9]/g,"")}
function fill(t,v){return t.replace(/\{(\w+)\}/g,function(_,k){return v[k]!=null?v[k]:"{"+k+"}"})}
function copyText(text,btn){
  var done=function(){if(btn){var o=btn.textContent;btn.textContent="Copied";setTimeout(function(){btn.textContent=o},1200)}};
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done,function(){fallback()})}else fallback();
  function fallback(){var t=document.createElement("textarea");t.value=text;document.body.appendChild(t);t.select();try{document.execCommand("copy")}catch(e){}document.body.removeChild(t);done()}
}
function nicheOptions(){return DATA.niches.map(function(n){return '<option value="'+n.slug+'">'+esc(n.name)+'</option>'}).join("")+'<option value="other">Other business</option>'}
function cityOptions(){return '<option value="">Select a city (optional)</option>'+DATA.cities.map(function(c){return '<option value="'+c.slug+'">'+esc(c.name)+'</option>'}).join("")}
function nicheBy(slug){for(var i=0;i<DATA.niches.length;i++)if(DATA.niches[i].slug===slug)return DATA.niches[i];return null}
function cityBy(slug){for(var i=0;i<DATA.cities.length;i++)if(DATA.cities[i].slug===slug)return DATA.cities[i];return null}
