var root=$("app");
var Q=[
["Clarity","A visitor can tell what you sell, and for whom, within five seconds of landing on the homepage.","Rewrite your homepage headline to say what you do, for whom and where."],
["Clarity","Each product or service has its own page or section with a description and a price or price range.","Add a short page or section per service, with what is included and a price or starting price."],
["Clarity","Your main offer is the same on your website and your social profiles.","Align your website and social bios so customers see one consistent offer."],
["Clarity","The site is easy to read and tap on a phone.","Test on a phone. Increase text size, space out buttons and remove pop-ups that cover content."],
["Clarity","Pages load in about three seconds or less on mobile data.","Compress images and remove heavy widgets. Run a free speed test and fix the largest items first."],
["Trust","You show real photos of your place, team or work, not only stock images.","Replace stock photos with your own. Even phone photos in natural light build more trust."],
["Trust","Customer reviews or testimonials appear on the site.","Add three to five genuine reviews, with the customer's permission, near your main call to action."],
["Trust","Address, phone or WhatsApp number and opening hours are easy to find.","Put your contact details and hours in the header or footer of every page."],
["Trust","An About page explains who you are and why customers should trust you.","Write a short About section: your story, your experience and what customers can expect."],
["Local and search","Each important page has its own title and short description that mention what you do and your city.","Give each page a unique title and a one-sentence description with your service and city."],
["Local and search","Your Google Business Profile is claimed and matches your website details.","Claim your Google Business Profile and make name, address, phone and hours match your site."],
["Local and search","Your page text naturally mentions your city and neighbourhoods.","Mention where you serve in plain sentences on your main pages."],
["Local and search","Images have descriptive file names or alt text.","Add short alt text describing each image, for example 'bridal makeup at Glow Studio'."],
["Freshness","You published or updated something on the site in the last three months.","Update an offer, add a photo or publish a short post this month."],
["Freshness","You have a blog or updates section with a few helpful posts.","Publish three short posts answering questions customers actually ask."],
["Freshness","Offers on your website match your current social media posts.","Review your site for old offers and dates and keep it in sync with social posts."],
["Freshness","Your website links to your social profiles and your profiles link back.","Add your social icons to the site and your website link to every profile."],
["Conversion","There is one clear call to action above the fold, such as call, WhatsApp or book.","Pick one main action and show it as a button at the top of the homepage."],
["Conversion","A customer can book or enquire in two steps or fewer.","Add a WhatsApp link or a short form. Remove unnecessary fields."],
["Conversion","You can tell where enquiries come from.","Ask 'How did you hear about us?' at enquiry time or use simple tracking links."]
];
var html='<div class="tool"><p style="color:var(--dim)">Answer 20 quick questions about your website and online presence. Nothing leaves your browser.</p>';
var last="";
Q.forEach(function(q,i){
  if(q[0]!==last){html+='<h3 style="margin-top:20px">'+esc(q[0])+'</h3>';last=q[0]}
  html+='<div class="q"><p>'+(i+1)+'. '+esc(q[1])+'</p><div class="opts">'+
  '<label><input type="radio" name="q'+i+'" value="2"> Yes</label><label><input type="radio" name="q'+i+'" value="1"> Partly</label><label><input type="radio" name="q'+i+'" value="0"> No</label></div></div>';
});
html+='<p style="margin-top:18px"><button class="btn" id="go">See my score</button></p></div><div class="out" id="out"></div>';
root.innerHTML=html;
$("go").onclick=function(){
  var score=0,answered=0,fixes=[];
  Q.forEach(function(q,i){
    var el=document.querySelector('input[name="q'+i+'"]:checked');
    if(!el)return;answered++;var v=+el.value;score+=v;
    if(v<2)fixes.push({v:v,cat:q[0],tip:q[2]});
  });
  if(answered<Q.length){$("out").innerHTML='<p class="note" style="border:0">Please answer all '+Q.length+' questions ('+(Q.length-answered)+' left).</p>';return}
  var pct=Math.round(score/(Q.length*2)*100);
  var band=pct>=80?"Strong: your website is doing its job.":pct>=55?"Solid, with clear gaps worth closing.":pct>=30?"Needs work: a few fixes will make a big difference.":"A big opportunity: start with the first three fixes below.";
  fixes.sort(function(a,b){return a.v-b.v});
  var out='<h2>Your score: '+pct+'/100</h2><div class="bar"><i style="width:'+pct+'%"></i></div><p><strong>'+esc(band)+'</strong></p>';
  if(fixes.length){out+='<h3>Fix these first</h3><ol>'+fixes.slice(0,6).map(function(f){return '<li><strong>'+esc(f.cat)+':</strong> '+esc(f.tip)+'</li>'}).join("")+'</ol>'}
  if(fixes.length>6)out+='<p>'+(fixes.length-6)+' more improvements are available. Work through the list over a few weeks.</p>';
  out+='<p class="note">This is a self-check, not an automated scan. A website that is clear, trustworthy and fresh gives your social media posts somewhere good to send people. LOVIZA keeps your social content fresh every week.</p>';
  $("out").innerHTML=out;
  $("out").scrollIntoView({behavior:"smooth",block:"start"});
};
