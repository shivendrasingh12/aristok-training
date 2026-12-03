/*PAGE s18-demand-gen|Demand Gen Campaigns*/({
short:'Session 18',title:'Demand Gen: create demand on Google’s visual channels',
sub:'Where Demand Gen runs, how it differs for D2C and non-D2C brands, its creative types, and what to analyse once it’s live.',
meta:'Month 1–3 plan, session 18. Tickets: placement, bid/budget, creative and audience checks at ad group level.',
sections:[
{id:'what',nav:'What it is',q:'What are Demand Gen campaigns',h:'Social-style ads on Google’s visual surfaces',ans:'<p><b>Demand Gen</b> shows image, carousel and video ads to people while they browse YouTube, Discover and Gmail (and optionally the Display Network), using audiences such as lookalikes, your data and interests. It’s built to <b>create</b> demand and drive conversions, much like Meta. Video action campaigns have been upgraded into Demand Gen.</p>'},
{id:'inv',nav:'Inventory',q:'Inventories it covers',h:'Where the ads appear',ans:'<p>By default, all Google channels below. Under <b>channel controls</b> (ad group level, “Let me choose”) you can pick specific ones.</p>',
 lab:{type:'pick',title:'Lab: channels',hint:'From Google’s channel controls',items:[
 {label:'YouTube in-stream',body:'<p>Video before or during YouTube videos. Needs video.</p>'},
 {label:'YouTube in-feed',body:'<p>In YouTube home and search results.</p>'},
 {label:'YouTube Shorts',body:'<p>Between Shorts. Vertical video works best; you can run Shorts-only with a vertical creator-style video.</p>'},
 {label:'Discover',body:'<p>The feed in the Google app on Android/iOS. Images and carousels.</p>'},
 {label:'Gmail',body:'<p>Promotions and Social tabs. Opens to an expanded ad.</p>'},
 {label:'Maps',body:'<p>Only when a non-affiliated location asset is set up in the account.</p>'},
 {label:'Google Display Network',body:'<p>Optional; adds reach across sites and apps.</p>'}]}},
{id:'d2c',nav:'D2C vs non-D2C',q:'Demand Gen for D2C vs non-D2C brands',h:'Same campaign type, different setup',ans:'<p><b>D2C</b> (sells online) connects a product feed so ads can show products, optimises to purchases or value, and leans on catalogue creative. <b>Non-D2C</b> (leads, apps, services) optimises to leads, installs or bookings, relies on lifestyle and explainer creative, and must make sure the lead or app event is tracked.</p>',
 lab:{type:'table',title:'Lab: compare',hint:'',cols:['','D2C (e-commerce)','Non-D2C (leads, apps, services)'],rows:[['Goal','Purchases, conversion value','Leads, installs, bookings'],['Feed','Yes, Merchant Center','Usually no'],['Creative','Products, carousels, UGC','Explainers, testimonials, offers'],['Audiences','Lookalikes of buyers, cart abandoners','Lookalikes of converters, custom segments'],['Watch','ROAS by product set','Lead quality, CPL to qualified']]}},
{id:'creative',nav:'Creative types',q:'Three types of creatives',h:'Image, carousel and video',ans:'<p>Demand Gen supports <b>single image</b> ads, <b>carousel</b> ads (several swipeable cards) and <b>video</b> ads; with a feed, products can be added too. Provide all three so the campaign can serve across every channel.</p>',
 lab:{type:'pick',title:'Lab: which creative for which job',hint:'',items:[
 {label:'Single image',body:'<p>Fast to produce, great for Discover and Gmail. One clear message and visual. Provide landscape, square and portrait.</p>'},
 {label:'Carousel',body:'<p>Two to ten cards. Show steps (“book in 3 taps”), several products, or several benefits.</p>'},
 {label:'Video',body:'<p>Needed for YouTube. Hook in the first seconds, show the product early, provide vertical for Shorts.</p>'}]}},
{id:'analyse',nav:'Audience and placements',q:'Audience and placement analysis',h:'Which audience and channel actually converts?',ans:'<p>Compare ad groups (each usually one audience) on cost per conversion, not CTR. Then segment by channel (YouTube, Discover, Gmail) and check placements for brand safety. Lookalikes come in narrow, balanced and broad reach settings; test more than one.</p>',
 lab:{type:'calc',title:'Lab: audience comparison',hint:'Illustrative data; change the numbers',inputs:[{k:'s1',label:'Lookalike of buyers: spend',v:60000},{k:'c1',label:'… conversions',v:150},{k:'s2',label:'Custom segment (search terms): spend',v:40000},{k:'c2',label:'… conversions',v:70},{k:'s3',label:'Interests: spend',v:30000},{k:'c3',label:'… conversions',v:30}],
 out:v=>{const a=[['Lookalike',v.s1,v.c1],['Custom segment',v.s2,v.c2],['Interests',v.s3,v.c3]].map(x=>[x[0],x[1]/x[2],x[1]]);const mx=Math.max(...a.map(x=>x[1]));const best=[...a].sort((x,y)=>x[1]-y[1])[0];
 return `<div class="bars">${a.map(x=>`<div class="br ${x==best?'hi':''}"><span>${x[0]}</span><div class="tr"><i style="width:${x[1]/mx*100}%"></i></div><span class="v">${U.inr(x[1])}</span></div>`).join('')}</div><p class="note">Lowest cost per conversion: <b>${best[0]}</b>. Shift budget gradually toward it, and refresh creative in the weakest ad group before cutting it.</p>`}}}],
quiz:[['Which channel needs vertical video to shine?',['Gmail','YouTube Shorts','Discover'],1,'Shorts is vertical.'],['Demand Gen’s three creative types?',['Text, image, video','Image, carousel, video','Search, display, video'],1,'Plus products with a feed.'],['Channel controls are set at…',['Account level','Ad group level','Ad level'],1,'Ad group, “Let me choose”.']],
verify:['Channel list from Google’s “Channel controls in Demand Gen campaigns” help page (Dec 2026).','Lookalike reach tiers and other Demand Gen settings change often; check current help.'],
footer:'Aristok training, Month 1–3, session 18. Next: session 19, Meta basics.'})/*END*/

/*PAGE s19-meta-basics|Meta Ads Basics*/({
short:'Session 19',title:'Meta basics: placements, interests, objectives, budgets',
sub:'Where Meta ads appear, how Meta decides someone has an interest, which objectives exist and whether ad sets can differ, what Audience Network is, and how budgets work.',
meta:'Month 1–3 plan, session 19. Material: FB media buying guide. Tickets: bid/budget changes, campaign/ad set checks, creative and ad copy checks.',
sections:[
{id:'inv',nav:'Placements',q:'Inventory available',h:'Feeds, Stories, Reels, and more',ans:'<p>Meta ads run across Facebook, Instagram, Messenger, WhatsApp (status and click-to-WhatsApp) and the <b>Audience Network</b>. With <b>Advantage+ placements</b> Meta chooses where to spend; with manual placements you pick.</p>',
 lab:{type:'pick',title:'Lab: placement families',hint:'Click one',items:[
 {label:'Feeds',sub:'Facebook and Instagram feeds',body:'<p>Square or 4:5 images and video. Most volume for most accounts. People scroll, so the first line and visual matter.</p>'},
 {label:'Stories',sub:'Full-screen, between stories',body:'<p>9:16 vertical. Short, quick hook; keep text away from the top and bottom edges.</p>'},
 {label:'Reels',sub:'Short-form video',body:'<p>9:16 vertical video with sound. Native-looking content performs; polished TV ads often don’t.</p>'},
 {label:'In-stream video',sub:'Inside longer videos',body:'<p>Ads within Facebook videos and Reels.</p>'},
 {label:'Search and Messages',sub:'',body:'<p>Facebook search results; ads in Messenger.</p>'},
 {label:'Audience Network',sub:'Apps and sites outside Meta',body:'<p>Meta’s ads in third-party apps. Cheap reach; check conversion quality, as accidental clicks are common in some apps.</p>'}]}},
{id:'int',nav:'Interests',q:'How Facebook qualifies an interest audience',h:'Interests come from what people do on Meta',ans:'<p>Meta infers interests from activity on its apps: pages and posts people engage with, ads they click, accounts they follow, and similar signals. They are <b>inferred</b>, so an “interest in moving house” audience is people Meta thinks are interested, not a verified list. Today broad targeting with Advantage+ audience often treats interests as suggestions rather than hard limits.</p>'},
{id:'obj',nav:'Objectives',q:'Objectives, and ad sets with different objectives',h:'Six objectives; one per campaign',ans:'<p>Meta has six objectives: <b>Awareness, Traffic, Engagement, Leads, App promotion, Sales</b>. The objective is set at the <b>campaign</b> level, so every ad set in a campaign shares it. Ad sets can differ in <b>performance goal</b> (within that objective), audience, placements, budget and schedule. Want a different objective? Make another campaign.</p>',
 lab:{type:'flow',title:'Lab: pick an objective',hint:'',start:'a',nodes:{
 a:{q:'What should people do after seeing the ad?',opts:[['Remember the brand','aw'],['Visit the site','tr'],['Fill a form or message us','ld'],['Install or use the app','app'],['Buy or book','sales']]},
 aw:{r:'Awareness',body:'<p>Reach and ad recall. Judge on reach, frequency, CPM.</p>'},tr:{r:'Traffic',body:'<p>Link clicks or landing page views. Prefer landing page views over link clicks.</p>'},
 ld:{r:'Leads',body:'<p>Instant forms, website, Messenger/WhatsApp or calls. Session 24.</p>'},app:{r:'App promotion',body:'<p>Installs or in-app events (needs SDK or MMP setup).</p>'},sales:{r:'Sales',body:'<p>Website or app purchases, catalog ads, Advantage+ sales. Needs pixel and Conversions API.</p>'}}}},
{id:'budget',nav:'Budgets',q:'Budget options',h:'Daily or lifetime; campaign or ad set',ans:'<p><b>Daily budget</b>: an average per day. <b>Lifetime budget</b>: a total spread over the dates you set. <b>Campaign budget</b> (Advantage+ campaign budget, formerly CBO): Meta shifts money between ad sets. <b>Ad set budget</b> (ABO): you fix each ad set’s spend. Meta may spend more than the daily budget on good days: Meta now says up to 75% more in some accounts (it was 25%), but no more than 7× the daily budget across a week.</p>',
 lab:{type:'calc',title:'Lab: daily budget flex',hint:'Using the 75% rule (rolling out)',inputs:[{k:'d',label:'Daily budget (₹)',v:10000},{k:'f',label:'Max flex (%)',t:'select',opts:[['75','75% (new)'],['25','25% (older)']],v:'75',num:true}],
 out:v=>`<div class="kv"><div class="hi"><div class="l">Most it can spend on one day</div><div class="n">${U.inr(v.d*(1+v.f/100))}</div></div><div><div class="l">Most it can spend in a week</div><div class="n">${U.inr(v.d*7)}</div></div></div><p class="note">So a ₹${U.fmt(v.d)} daily budget can spike to ${U.inr(v.d*(1+v.f/100))} on a day, but the week still averages out. Don’t panic at one high day; check the weekly total.</p>`}}],
quiz:[['Meta objectives are set at…',['Campaign level','Ad set level','Ad level'],0,'So ad sets share it.'],['Can two ad sets in one campaign have different objectives?',['Yes','No, make a new campaign','Only with CBO'],1,'Objective is campaign-level.'],['Audience Network is…',['Instagram only','Meta ads in third-party apps','A lookalike'],1,'Off-Meta inventory.'],['₹10,000 daily, 75% flex: max on one day?',['₹10,000','₹17,500','₹70,000'],1,'And weekly cap ₹70,000.']],
verify:['Budget flex: Meta says up to 75% over daily budget in some accounts (was 25%), weekly cap 7× daily (Jon Loomer, citing Meta). It’s rolling out; check your account.','Placement names change; check Ads Manager.'],
footer:'Aristok training, Month 1–3, session 19. Next: session 20, Meta CPAS and click-to-WhatsApp.'})/*END*/

/*PAGE s20-meta-cpas-ctwa|Meta CPAS and Click-to-WhatsApp*/({
short:'Session 20',title:'Meta CPAS and click-to-WhatsApp ads',
sub:'Two specialised Meta formats: collaborative ads that sell a brand’s products on a retailer’s site (CPAS), and ads that open a WhatsApp chat (CTWA).',
meta:'Month 1–3 plan, session 20.',
sections:[
{id:'cpas',nav:'CPAS',q:'Meta CPAS',h:'Collaborative ads: the brand advertises, the retailer sells',ans:'<p><b>CPAS</b> (Collaborative Performance Advertising Solution, also called Collaborative Ads) lets a brand run catalog ads using a <b>retailer’s catalog segment</b>, sending people to buy on the <b>retailer’s</b> site or app (for example a marketplace). The retailer shares sales data back so the brand can measure and optimise. Useful for brands that sell mainly through marketplaces.</p>',
 lab:{type:'steps',title:'Lab: how a CPAS setup flows',hint:'Simplified',steps:[
 ['Retailer shares a catalog segment','The retailer shares the brand’s products from its catalog with the brand’s Business Manager.'],
 ['Brand creates catalog ads','Advantage+ catalog ads (dynamic) using that segment, targeting broad or retargeting audiences.'],
 ['People buy on the retailer','Clicks go to the retailer’s product page.'],
 ['Sales data comes back','The retailer’s pixel/events are shared so the brand sees purchases and ROAS for its products.'],
 ['Optimise','By product set, audience and creative, like any catalog campaign.']]}},
{id:'ctwa',nav:'CTWA',q:'CTWA campaigns',h:'Ads that open a WhatsApp chat',ans:'<p><b>Click-to-WhatsApp</b> ads open a chat with the business on WhatsApp instead of a website. They suit businesses that sell or qualify through conversation (services, high-ticket items, local businesses). You need a WhatsApp Business account connected to the Facebook Page. Judge them on <b>cost per conversation started</b> and, more importantly, how many chats become customers.</p>',
 lab:{type:'flow',title:'Lab: WhatsApp, form or website?',hint:'',start:'a',nodes:{
 a:{q:'Do customers usually need to ask questions before buying?',opts:[['Yes','b'],['No','web']]},
 b:{q:'Can the team reply to chats quickly, every day?',opts:[['Yes','ctwa'],['No','form']]},
 web:{r:'Website or app',body:'<p>If people can buy without talking, send them to the site or app and optimise for purchases.</p>'},
 ctwa:{r:'Click-to-WhatsApp',body:'<p>Pre-fill a greeting and quick replies. Track chats → qualified → sold, ideally in a CRM.</p>'},
 form:{r:'Lead form (instant form)',body:'<p>Collect details and call back when the team is available. Session 24.</p>'}}}}],
quiz:[['In CPAS, where does the purchase happen?',['Brand’s site','Retailer’s site or app','On Facebook'],1,'Retailer.'],['Main CTWA quality check?',['Cost per chat only','How many chats become customers','CTR'],1,'Cheap chats that never buy are waste.']],
verify:['CPAS and CTWA setup screens and eligibility change; check Meta’s Business Help Center before setting up.','In India, retailer CPAS availability depends on which retailers participate.'],
footer:'Aristok training, Month 1–3, session 20. Next: session 21, audience-based campaigns.'})/*END*/

/*PAGE s21-meta-audiences|Meta Audience-Based Campaigns*/({
short:'Session 21',title:'Meta audience-based campaigns',
sub:'Every audience you can target on Facebook and Instagram, how lookalikes work, how to choose, which creative formats to use, how product feeds power creatives, and the bid strategies.',
meta:'Month 1–3 plan, session 21. Ticket: audience/targeting sanity at ad set level (manual campaigns).',
sections:[
{id:'aud',nav:'Audience types',q:'Audiences available on FB / Insta',h:'Three families of audiences',ans:'<p><b>Core</b> audiences use demographics, location, interests and behaviours. <b>Custom</b> audiences are people who already interacted with you: site visitors (pixel), app users, customer lists, video viewers, page or Instagram engagers, form openers. <b>Lookalikes</b> find new people similar to a custom audience.</p>',
 lab:{type:'sort',title:'Lab: core, custom or lookalike?',hint:'Three boxes',buckets:['Core','Custom','Lookalike'],items:[['Women 25–40 in Pune interested in home décor',0],['Visited the pricing page in the last 30 days',1],['1% of India most similar to past buyers',2],['Uploaded list of 20,000 customer phone numbers',1],['People who watched 50% of our video',1],['Small business owners (behaviour)',0],['5% similar to app users who booked twice',2]]}},
{id:'lal',nav:'Lookalikes',q:'Understanding lookalike audiences',h:'Bigger percentage, bigger and less similar',ans:'<p>A lookalike takes a <b>source</b> (a custom audience) and finds people in a country who resemble it. The size is a percentage of the country’s audience on Meta: <b>1%</b> is the most similar, up to <b>10%</b> broadest. Better sources (buyers, high-value customers) give better lookalikes than broad ones (all visitors).</p>',
 lab:{type:'calc',title:'Lab: rough lookalike size',hint:'Very rough; Ads Manager shows the real estimate',inputs:[{k:'base',label:'People reachable on Meta in the country (millions)',v:400},{k:'p',label:'Lookalike %',t:'range',min:1,max:10,v:1}],
 out:v=>`<div class="kv"><div class="hi"><div class="l">Approximate size</div><div class="n">${U.fmt(v.base*v.p/100,1)} million</div></div><div><div class="l">Similarity</div><div class="n">${v.p<=2?'Highest':v.p<=5?'Medium':'Broad'}</div></div></div><p class="note">Replace the base number with the reach Ads Manager shows for your country; the default here is a placeholder, not a Meta figure.</p>`}},
{id:'choose',nav:'Choosing',q:'How to choose which audience to target',h:'Start from what you know',ans:'<p>Use data you trust first, and give the algorithm room.</p>',
 lab:{type:'flow',title:'Lab: choose an audience',hint:'',start:'a',nodes:{
 a:{q:'Is the pixel / conversion data strong (dozens of conversions a week)?',opts:[['Yes','b'],['No','c']]},
 b:{q:'Prospecting or retargeting?',opts:[['Prospecting','broad'],['Retargeting','rt']]},
 c:{q:'Do you have a good customer list?',opts:[['Yes','lal'],['No','int']]},
 broad:{r:'Broad / Advantage+ audience',body:'<p>Let Meta find buyers using your conversion data; add audience suggestions if useful. Test against a lookalike.</p>'},
 rt:{r:'Custom audiences',body:'<p>Visitors, cart abandoners, engagers, with recent windows. Exclude purchasers.</p>'},
 lal:{r:'Lookalike of customers',body:'<p>1–3% to start, then wider as it learns.</p>'},
 int:{r:'Interests plus creative testing',body:'<p>Pick a few strong interests; let creative do the targeting. Fix tracking.</p>'}}}},
{id:'creative',nav:'Creatives and feeds',q:'Creatives and product feeds',h:'Statics, carousels, video, and catalog ads',ans:'<p>Run a mix: <b>static images</b> (fast to test messages), <b>carousels</b> (several products or steps), <b>video</b> (Reels and Stories, story-telling). With a <b>product catalog</b>, <b>Advantage+ catalog ads</b> fill the ad with the right product for each person automatically, and can add frames and overlays like price or offer.</p>'},
{id:'bid',nav:'Bidding',q:'Bidding methods on Meta',h:'Volume, cost goal, ROAS goal or bid cap',ans:'<p><b>Highest volume</b> (default): most results for the budget. <b>Cost per result goal</b>: aims to keep average cost near a target. <b>ROAS goal</b>: aims for a return on spend (needs purchase values). <b>Bid cap</b>: caps the bid in each auction; most control, can limit delivery.</p>',
 lab:{type:'table',title:'Lab: compare',hint:'',cols:['Strategy','Use when','Risk'],rows:[['Highest volume','Learning, scaling, no strict target','Cost can drift'],['Cost per result goal','Client has a target CPA','Underspend if target is tight'],['ROAS goal','E-commerce with values','Needs enough purchases'],['Bid cap','Experts controlling auctions','Low delivery if too low']]}}],
quiz:[['Most similar lookalike?',['1%','5%','10%'],0,'1%.'],['Website visitors are a…',['Core audience','Custom audience','Lookalike'],1,'Built by the pixel.'],['Which ad automatically shows the right product?',['Static','Advantage+ catalog ad','Carousel only'],1,'Uses the catalog.'],['Bid cap risk?',['Overspend','Low delivery','No risk'],1,'If too low, it loses auctions.']],
verify:['Advantage+ audience and catalog naming reflect Meta’s 2025–26 UI.','Lookalike size depends on Meta’s current reach in the country; use Ads Manager’s estimate.'],
footer:'Aristok training, Month 1–3, session 21. Next: session 22, Meta analysis.'})/*END*/

/*PAGE s22-meta-analysis|Meta Analysis: Quality and Placements*/({
short:'Session 22',title:'Meta analysis: page and ad quality, placement shifts',
sub:'Read Meta’s quality signals, and spot when spend shifts between placements and what it does to results.',
meta:'Month 1–3 plan, session 22. Ticket: placement-level optimisation at ad set level (manual).',
sections:[
{id:'quality',nav:'Quality signals',q:'Page quality score analysis',h:'Two kinds of quality: Page health and ad relevance',ans:'<p><b>Page quality</b> (in Account quality / Page quality): violations, restrictions and feedback that can limit an advertiser. Check it when delivery suddenly drops or ads get rejected. <b>Ad relevance diagnostics</b> (per ad, when it has enough impressions): <b>quality ranking</b>, <b>engagement rate ranking</b> and <b>conversion rate ranking</b>, each compared with ads competing for the same audience.</p>',
 lab:{type:'pick',title:'Lab: read the three rankings',hint:'What to do when each is low',items:[
 {label:'Quality ranking low',body:'<p>Perceived quality is low compared with competing ads: clickbait, low-quality images, too much text, poor landing experience. <b>Fix:</b> clearer, more honest creative.</p>'},
 {label:'Engagement rate ranking low',body:'<p>People engage less than with competing ads. <b>Fix:</b> stronger hook, more relevant audience, new creative angle.</p>'},
 {label:'Conversion rate ranking low',body:'<p>Fewer conversions than competing ads with the same goal. <b>Fix:</b> landing page, offer, form length, or audience intent.</p>'},
 {label:'All average or above',body:'<p>The ad itself isn’t the problem; look at budget, audience size, auction costs or tracking.</p>'}]}},
{id:'shift',nav:'Placement shift',q:'Placement performance and shift analysis',h:'When spend moves between placements',ans:'<p>With Advantage+ placements, Meta moves spend to where it finds cheaper results. Break results down by placement (Breakdown › By delivery › Placement) and compare cost per result, not CTR or CPM alone. A shift toward cheap placements can raise volume while lowering quality.</p>',
 lab:{type:'calc',title:'Lab: before and after a shift',hint:'Illustrative; change spend share for Audience Network',inputs:[{k:'an',label:'Audience Network share of spend (%)',t:'range',min:0,max:60,v:10}],
 out:v=>{const P=[['Feeds',220,0.12],['Reels',260,0.10],['Stories',300,0.08],['Audience Network',120,0.02]];const rest=100-v.an,base=[50,30,20];
 const sh=P.map((p,i)=>i==3?v.an:base[i]*rest/100);const spend=100000;let leads=0,good=0;const rows=P.map((p,i)=>{const s=spend*sh[i]/100,l=s/p[1],q=l*(p[2]/0.12);leads+=l;good+=q;return[p[0],sh[i],p[1],l]});
 return `<div class="tw"><table><tr><th>Placement</th><th class="n">Share</th><th class="n">CPL</th><th class="n">Leads</th></tr>${rows.map(r=>`<tr class="${r[0]=='Audience Network'&&v.an>20?'bad':''}"><td>${r[0]}</td><td class="n">${r[1].toFixed(0)}%</td><td class="n">₹${r[2]}</td><td class="n">${U.fmt(r[3])}</td></tr>`).join('')}</table></div><div class="kv"><div><div class="l">Total leads</div><div class="n">${U.fmt(leads)}</div></div><div><div class="l">Blended CPL</div><div class="n">${U.inr(spend/leads)}</div></div><div class="hi"><div class="l">Cost per qualified lead (index)</div><div class="n">${U.inr(spend/good)}</div></div></div><p class="note">More Audience Network lowers the blended CPL but raises cost per <b>qualified</b> lead, because those leads qualify less often in this example. Check lead quality by placement before excluding or keeping it.</p>`}}}],
quiz:[['Ad relevance rankings compare your ad with…',['Your other ads','Ads competing for the same audience','Last month'],1,'Competing ads.'],['Spend moved to a cheap placement and CPL fell. First check?',['Celebrate','Lead or purchase quality by placement','CTR'],1,'Volume vs quality.']],
verify:['Meta’s Account quality and ad relevance diagnostics screens change; the three rankings exist as of this writing.','Placement CPL and quality numbers in the lab are made up.'],
footer:'Aristok training, Month 1–3, session 22. Next: session 23, Advantage+ campaigns.'})/*END*/

/*PAGE s23-meta-advantage|Meta Advantage+ Campaigns*/({
short:'Session 23',title:'Advantage+: when Meta automates the setup',
sub:'How Advantage+ differs from audience-based campaigns, which parts it automates, which conversion events it can use, and how to structure ad sets inside it.',
meta:'Month 1–3 plan, session 23. Ticket: check Advantage+ enhancement status.',
sections:[
{id:'diff',nav:'Advantage+ vs manual',q:'How is Advantage+ different',h:'Fewer manual choices, more for the algorithm',ans:'<p>In a manual (audience-based) campaign you choose audiences, placements and budgets per ad set. In <b>Advantage+</b>, Meta automates audience, placements, budget and some creative. Meta replaced Advantage+ shopping and app campaigns with the <b>Advantage+ campaign experience</b> for Sales, App and Leads: ad sets return, you can add audience suggestions and custom audience exclusions, and up to 50 ads per ad set.</p>',
 lab:{type:'table',title:'Lab: side by side',hint:'',cols:['','Manual (audience-based)','Advantage+'],rows:[['Audience','You define it','Advantage+ audience; your inputs are suggestions'],['Placements','You can pick','Advantage+ placements'],['Budget','Ad set or campaign','Campaign budget'],['Creative','As uploaded','Can add creative enhancements'],['Best for','Tests, strict targeting needs','Scaling with good conversion data']]}},
{id:'levers',nav:'What’s automated',q:'Segments covered under Advantage+',h:'Turn the levers on and off',ans:'<p>Meta marks a campaign as Advantage+ when its key levers are automated. Each lever trades control for reach and learning speed.</p>',
 lab:{type:'check',title:'Lab: how “Advantage+” is this campaign?',hint:'Each tick = lever automated',verdicts:[['Fully Advantage+','Meta controls audience, placements, budget and creative.'],['Mostly automated','Some manual limits remain.'],['Mostly manual','You hold most levers.']],items:[
 ['Advantage+ audience','Your targeting becomes a suggestion.','Narrow audience limits learning.',true,'Automated'],
 ['Advantage+ placements','All placements available.','Missing cheaper inventory.',true,'Automated'],
 ['Advantage+ campaign budget','Meta allocates across ad sets.','Manual budget per ad set.',true,'Automated'],
 ['Advantage+ creative enhancements','Brightness, text variations, music, etc.','Fewer creative variants.',true,'Automated'],
 ['Custom audience exclusions set','e.g. existing customers excluded','Spend on people who’d buy anyway.',true,'Set']]}},
{id:'events',nav:'Conversion events',q:'Conversion events available',h:'Optimise for the deepest event with enough volume',ans:'<p>Sales campaigns can optimise for website or app events such as <b>Purchase</b>, <b>Add to cart</b>, <b>Initiate checkout</b>, <b>Complete registration</b>, or custom conversions. Leads campaigns use leads or conversion leads. Choose the deepest event that happens often enough for the ad set to exit learning.</p>',
 lab:{type:'flow',title:'Lab: which event?',hint:'',start:'a',nodes:{
 a:{q:'Does the ad set get plenty of purchases each week?',opts:[['Yes','p'],['No','b']]},
 b:{q:'Does it get plenty of add-to-carts or checkouts?',opts:[['Yes','atc'],['No','c']]},
 c:{q:'Can you consolidate ad sets to pool purchases?',opts:[['Yes','con'],['No','up']]},
 p:{r:'Purchase (or value)',body:'<p>Best match to business results.</p>'},atc:{r:'Initiate checkout or add to cart',body:'<p>Temporary; move to Purchase as volume grows. Watch purchase CPA.</p>'},
 con:{r:'Consolidate, keep Purchase',body:'<p>Fewer, bigger ad sets learn faster.</p>'},up:{r:'Shallower event, carefully',body:'<p>Optimise to a higher-volume event, and check it correlates with purchases.</p>'}}}},
{id:'seg',nav:'Ad set segregation',q:'Ad set segregation',h:'Split ad sets by theme, creative type or product',ans:'<p>With ad sets back in Advantage+ campaigns, split only when it helps: different <b>product groups</b> (margins, categories), different <b>creative themes</b> you want to fund separately, or <b>new vs existing customers</b> via exclusions. Each split must still get enough conversions to learn.</p>'}],
quiz:[['Advantage+ shopping was replaced by…',['Advantage+ sales (campaign experience)','Manual campaigns','Lead ads'],0,'Advantage+ campaign experience for Sales, App and Leads.'],['With low purchase volume, the best first move is…',['Optimise for impressions','Consolidate ad sets','Add more ad sets'],1,'Pool data.']],
verify:['Advantage+ Sales replaced Advantage+ Shopping in 2025 (Meta developer docs; Jon Loomer). The 50-ads-per-ad-set limit and features come from that summary, not Meta’s own help page; confirm in Ads Manager.','Enhancement names change often.'],
footer:'Aristok training, Month 1–3, session 23. Next: session 24, Meta lead gen and basic analysis.'})/*END*/

/*PAGE s24-meta-leadgen|Meta Lead Gen Campaigns*/({
short:'Session 24',title:'Meta lead generation: volume vs quality',
sub:'The two lead optimisation goals, form types, how to choose questions, and conditional forms. Then the breakdown analysis every lead account needs.',
meta:'Month 1–3 plan, session 24.',
sections:[
{id:'goal',nav:'Optimisation goals',q:'Max leads vs max converting leads',h:'Optimise for leads, or for leads that convert?',ans:'<p><b>Maximise number of leads</b> finds people likely to submit the form. <b>Maximise number of conversion leads</b> finds people likely to become customers, using lead stages you send back from your CRM (via the Conversions API for CRM). The second needs CRM integration, but usually improves lead quality.</p>',
 lab:{type:'flow',title:'Lab: which goal?',hint:'',start:'a',nodes:{
 a:{q:'Can the client send lead outcomes (qualified, sold) back to Meta from the CRM?',opts:[['Yes','b'],['No','lead']]},
 b:{q:'Are there enough qualified leads each week for Meta to learn?',opts:[['Yes','conv'],['Not yet','lead2']]},
 lead:{r:'Maximise number of leads, plus quality controls',body:'<p>Use a higher-intent form and qualifying questions. Push to set up CRM integration.</p>'},
 lead2:{r:'Maximise leads now, switch later',body:'<p>Collect outcomes first; switch when volume allows.</p>'},
 conv:{r:'Maximise number of conversion leads',body:'<p>Meta optimises toward people who become qualified leads in your CRM.</p>'}}}},
{id:'form',nav:'Form design',q:'Questions for lead forms',h:'More questions, fewer but better leads',ans:'<p>Each question filters people. Pre-filled fields (name, phone, email) are easy; custom questions (budget, city, timeline) qualify. <b>More volume</b> forms are quick to submit; <b>Higher intent</b> forms add a review step before submitting.</p>',
 lab:{type:'calc',title:'Lab: form design trade-off',hint:'Directional, not a prediction',inputs:[{k:'type',label:'Form type',t:'select',opts:[['vol','More volume'],['hi','Higher intent']],v:'vol'},{k:'q',label:'Custom qualifying questions',t:'range',min:0,max:5,v:1},{k:'cond',label:'Conditional logic',t:'select',opts:[['no','No'],['yes','Yes']],v:'no'}],
 out:v=>{const vol=100*(v.type=='hi'?.8:1)*Math.pow(.88,v.q),qual=Math.min(95,30+(v.type=='hi'?12:0)+v.q*9+(v.cond=='yes'?6:0));
 return `<div class="bars"><div class="br"><span>Lead volume</span><div class="tr"><i style="width:${vol}%"></i></div><span class="v">${vol.toFixed(0)}</span></div><div class="br hi"><span>Share qualified</span><div class="tr"><i style="width:${qual}%"></i></div><span class="v">${qual.toFixed(0)}%</span></div></div><p class="note">Illustrative index (100 = quick form, no questions). The right point depends on the sales team’s cost of calling bad leads.</p>`}},
 extra:'<p><b>Conditional forms:</b> later questions change based on earlier answers (e.g. pick “Pune” and only Pune areas appear). They keep forms short while still qualifying.</p>'},
{id:'analysis',nav:'Breakdown analysis',q:'Meta basic analysis',h:'Break results down to find what to change',ans:'<p>Use Ads Manager’s <b>Breakdown</b> menu to split results by creative, audience (ad set), location, time of day, day of week, age and gender. Look for segments far from the average with enough volume to matter.</p>',
 lab:{type:'calc',title:'Lab: breakdown explorer',hint:'Illustrative lead account',inputs:[{k:'dim',label:'Break down by',t:'select',opts:[['age','Age'],['gender','Gender'],['dow','Day of week'],['hod','Hour of day'],['loc','Location'],['cr','Creative']],v:'age'}],
 out:v=>{const D={age:[['18–24',38000,90],['25–34',52000,260],['35–44',30000,170],['45–54',12000,55],['55+',8000,20]],gender:[['Female',60000,250],['Male',80000,345]],dow:[['Mon–Thu',78000,360],['Fri',18000,70],['Sat–Sun',44000,165]],hod:[['00–06',9000,15],['06–12',40000,190],['12–18',52000,250],['18–24',39000,140]],loc:[['Pune',70000,330],['Mumbai',50000,190],['Rest of MH',20000,75]],cr:[['Video: book in 3 taps',60000,310],['Static: price card',45000,190],['Carousel: services',35000,95]]}[v.dim];
 const r=D.map(x=>[x[0],x[1]/x[2],x[1]]);const mx=Math.max(...r.map(x=>x[1])),tot=D.reduce((a,x)=>a+x[1],0)/D.reduce((a,x)=>a+x[2],0);const best=[...r].sort((a,b)=>a[1]-b[1])[0],worst=[...r].sort((a,b)=>b[1]-a[1])[0];
 return `<div class="bars">${r.map(x=>`<div class="br ${x==best?'hi':''}"><span>${x[0]}</span><div class="tr"><i style="width:${x[1]/mx*100}%"></i></div><span class="v">${U.inr(x[1])}</span></div>`).join('')}</div><p class="note">Account CPL ${U.inr(tot)}. Best: <b>${best[0]}</b> (${U.inr(best[1])}). Worst: <b>${worst[0]}</b> (${U.inr(worst[1])}). Before excluding, check it has enough volume and isn’t just a smaller share of spend; for time breakdowns, consider ad scheduling (lifetime budgets).</p>`}}}],
quiz:[['“Maximise conversion leads” needs…',['Nothing extra','CRM outcomes sent back to Meta','A website'],1,'Via the Conversions API for CRM.'],['Higher intent forms add…',['A review step','More placements','Lower CPL'],0,'Review before submit.'],['Breakdowns are found under…',['Breakdown menu in Ads Manager','Billing','Events Manager'],0,'Breakdown menu.']],
verify:['Goal names (“Maximise number of leads”, “Maximise number of conversion leads”) and form types reflect Meta’s current UI; confirm.','Lab numbers are illustrative.'],
footer:'Aristok training, Month 1–3, session 24. Next: session 25, QC checklist and search quiz.'})/*END*/

/*PAGE s25-qc-checklist|QC Checklist and Search Quiz*/({
short:'Session 25',title:'QC before and after every change',
sub:'The hands-on checklist we run on every account change, why each line exists, and a final quiz on Google Search to close Month 1–3.',
meta:'Month 1–3 plan, session 25. Material: hands-on checklist (Google Sheet), QC tool for select accounts.',
sections:[
{id:'before',nav:'Before the change',q:'QC checklist',h:'Before you click save',ans:'<p>Most expensive mistakes happen at setup: an extra zero on a budget, the wrong location, a broken URL. Tick what you’ve checked.</p>',
 lab:{type:'check',title:'Lab: pre-change QC',hint:'Untick to see what goes wrong',verdicts:[['Safe to make the change','All checks done.'],['Hold','Fix the unticked checks first.'],['Stop','This change could cost real money.']],items:[
 ['Right account and campaign','Name and ID match the ticket.','Change made in the wrong client’s account.'],
 ['Budget and bid in the right currency and units','Daily vs lifetime; ₹ vs $.','10× overspend.'],
 ['Locations and languages','Include/exclude; presence vs interest.','Ads showing in the wrong city.'],
 ['Final URLs work and have tracking','Open each one; check UTMs or auto-tagging.','Paid clicks to a 404, or untracked traffic.'],
 ['Conversion goal correct','Primary goal is the business action.','Bidding optimises the wrong thing.'],
 ['Ads and assets approved, no typos','','Disapprovals or embarrassing copy.'],
 ['Change logged','What, why, who, when, expected effect.','Nobody can explain a performance change later.'],
 ['Second person reviewed (big changes)','Budget or structure changes.','One person’s slip goes live.']]}},
{id:'after',nav:'After the change',q:'Hands-on checklist after changes',h:'Check it actually worked',ans:'<p>After posting, confirm the change landed and nothing else moved.</p>',
 lab:{type:'steps',title:'Lab: post-change checks',hint:'Same day and next day',steps:[
 ['Within 15 minutes','Status shows as intended (enabled/paused); budgets and bids read correctly; no new errors.'],
 ['Within a few hours','Ads approved; impressions and spend starting; no sudden spend spike.'],
 ['Next day','Spend vs expected; conversions tracking; disapprovals; compare to yesterday.'],
 ['End of week','Did the change do what we expected? Note it in the change log.']]}},
{id:'tool',nav:'QC tool',q:'QC tool',h:'Automated QC for select accounts',ans:'<p>For select accounts, the internal QC tool runs checks automatically and flags issues. It doesn’t replace the hands-on checklist: it catches patterns, you catch context. The live walkthrough covers which accounts use it and how to read its flags.</p>'}],
quizTitle:'Search quiz: closing Month 1–3',
quiz:[['Phrase match is written as…',['[kw]','"kw"','kw'],1,'Quotes.'],['QS components?',['Expected CTR, ad relevance, landing page experience','Bid, budget, CTR','CTR, CPC, CVR'],0,'Three components.'],['Lost IS (budget) high means…',['Bids too low','Campaign runs out of budget','Ads disapproved'],1,'Budget.'],['Max RSA headlines?',['5','10','15'],2,'15 of 30 characters.'],['Brand and generic in one campaign is risky because…',['They need different budgets and targets','Google forbids it','Brand has no QS'],0,'Different economics.'],['“packers movers job” in search terms → ?',['Add as keyword','Add as negative','Raise bid'],1,'Job seekers.'],['Ads Editor changes go live after…',['Save','Post','Download'],1,'Post.'],['Weighted average QS is weighted by…',['Clicks','Impressions','Cost'],1,'Impressions.']],
verify:['Align the checklist lines with the team’s Google Sheet version.','The QC tool section is a placeholder for the live demo.'],
footer:'Aristok training, Month 1–3, session 25. Next: Phase 2, session 1, automation.'})/*END*/
