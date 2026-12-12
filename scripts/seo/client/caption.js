var root=$("app");
root.innerHTML='<div class="tool"><div class="fields">'+
'<div><label for="type">Business type</label><select id="type">'+nicheOptions()+'</select></div>'+
'<div><label for="name">Business name</label><input id="name" placeholder="e.g. Glow Studio" maxlength="60"></div>'+
'<div><label for="city">City</label><select id="city">'+cityOptions()+'</select></div>'+
'<div><label for="offer">What are you posting about?</label><input id="offer" placeholder="e.g. a free head massage on weekdays" maxlength="120"></div>'+
'<div><label for="goal">Goal</label><select id="goal"><option value="bookings">Get bookings</option><option value="awareness">Build awareness</option><option value="engagement">Get comments and shares</option><option value="sales">Sell an offer</option></select></div>'+
'<div><label for="tone">Tone</label><select id="tone"><option value="friendly">Friendly</option><option value="professional">Professional</option><option value="playful">Playful</option></select></div>'+
'</div><p style="margin-top:16px"><button class="btn" id="go">Write captions</button></p></div><div class="out" id="out"></div>';

var HOOKS={
friendly:["Looking for a great {type} in {city}?","A quick update from {name}:","Something we are really happy to share:","Your week just got easier.","Let us talk about {offer}."],
professional:["Introducing {offer} at {name}.","An update for our customers in {city}.","What you should know about {offer}.","Now available at {name}: {offer}.","{name} is pleased to share {offer}."],
playful:["Plot twist: {offer}.","Okay, we need to talk about {offer}.","Your sign to treat yourself.","Psst. {offer} is here.","Big news, and we are a little excited: {offer}."]};
var BODY={
bookings:["Slots are limited this week at {name}. Pick a time that suits you and we will confirm it quickly.","A few openings are coming up. Booking early gets you the time you want.","It takes a minute to book, and we take care of the rest."],
awareness:["{name} is a {type} in {city} built around doing things properly, every time.","If you have not met us yet, now is a good time. {name} is right here in {city}.","Here is what we are about: {offer}, done with care."],
engagement:["What do you think: would you try it? Tell us in the comments.","Tag someone who would love this.","Which one is your favourite? Let us know below."],
sales:["For a limited time: {offer}. When the offer ends, it ends.","Order now and get it before the weekend.","This offer is valid this week only. Message us to claim it."]};
var CTA={
bookings:["Book now: link in bio.","DM \"BOOK\" to reserve your slot.","Call or message us to confirm."],
awareness:["Follow {name} for more.","Save this post for later.","Share it with someone who needs to know."],
engagement:["Comment below.","Tag a friend.","Save this for later."],
sales:["DM to order.","Order today: link in bio.","Message us to claim the offer."]};

function build(){
  var n=nicheBy($("type").value), c=cityBy($("city").value);
  var name=$("name").value.trim()||"our team", offer=$("offer").value.trim()||"something new", goal=$("goal").value, tone=$("tone").value;
  var v={name:name,offer:offer,city:c?c.name:"your area",type:n?n.singular:"business"};
  var tags=[];
  if(n)tags=tags.concat(n.hashtags.niche.slice(0,4));
  if(c){tags=tags.concat(c.hashtags.slice(0,2));if(n&&(n.slug==="cafe"||n.slug==="bakery")&&c.foodTag)tags.push(c.foodTag)}
  if($("name").value.trim())tags.push(tagify($("name").value));
  var hooks=shuffle(HOOKS[tone]), bodies=shuffle(BODY[goal]), ctas=shuffle(CTA[goal]);
  var out=[];
  for(var i=0;i<6;i++){
    var h=fill(hooks[i%hooks.length],v), b=fill(bodies[(i+Math.floor(i/3))%bodies.length],v), a=fill(ctas[i%ctas.length],v);
    var text=h+"\n"+b+"\n"+a+(tags.length?"\n"+tags.join(" "):"");
    out.push(text);
  }
  var html='<h2>Your captions</h2><p class="noprint"><button class="btn ghost sm" id="again">Shuffle again</button></p>';
  out.forEach(function(t,i){html+='<div class="example"><div class="who">Option '+(i+1)+'</div><p>'+esc(t)+'</p><button class="btn ghost sm copy" data-i="'+i+'">Copy</button></div>'});
  html+='<p class="note">These captions are built from tested templates. Edit them to add real details such as prices, times and your own voice. For a full week of posts written from your own Brand Profile, try LOVIZA.</p>';
  $("out").innerHTML=html;
  $("again").onclick=build;
  var btns=document.querySelectorAll(".copy");
  for(var k=0;k<btns.length;k++)(function(b){b.onclick=function(){copyText(out[+b.getAttribute("data-i")],b)}})(btns[k]);
}
$("go").onclick=build;
