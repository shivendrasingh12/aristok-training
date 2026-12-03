/*PAGE s09-five-as|The 5 A's Framework*/({
short:'Sessions 9–10',title:'The 5 A’s: a checklist for any campaign',
sub:'Audience, Asset, Access, Attribution, Analytics. Five questions to ask before a campaign goes live and every time results move. Definitions below are a working version; align them with the session 9 deck.',
meta:'Month 1–3 plan, sessions 9–10. Material: Session 9 PPT.',
sections:[
{id:'five',nav:'The five',q:'The framework',h:'Five A’s, one question each',ans:'<p>Each A is a question. <b>Audience</b>: who are we reaching? <b>Asset</b>: what do they see and land on? <b>Access</b>: do we have the accounts, permissions, data and budget to run it? <b>Attribution</b>: how do we know what caused the result? <b>Analytics</b>: how do we read and act on the numbers?</p>',
 lab:{type:'pick',title:'Lab: explore each A',hint:'With a truck-booking app example',items:[
 {label:'Audience',sub:'Who',body:'<p><b>Ask:</b> who is likely to need this, where are they, what do they already know about us?</p><p><b>Example:</b> small shop owners in Pune who move goods weekly; people moving house this month.</p><p><b>Levers:</b> keywords, interests, lookalikes, remarketing lists, geo, broad targeting with strong signals.</p><p class="note">Common miss: one audience for every message.</p>'},
 {label:'Asset',sub:'What they see',body:'<p><b>Ask:</b> does the ad and landing page match what this audience wants right now?</p><p><b>Example:</b> a 15-second video showing a booking in three taps; a landing page with prices for Pune.</p><p><b>Levers:</b> creatives, copy, formats, landing pages, app store page.</p><p class="note">Common miss: great ads sending people to a slow or generic page.</p>'},
 {label:'Access',sub:'Can we run it',body:'<p><b>Ask:</b> do we have admin access to ad accounts, pixels, GA4, the MMP, the catalog? Is billing set? Is the client’s data shared?</p><p><b>Example:</b> Meta Business Manager partner access, Google Ads MCC link, AppsFlyer dashboard login.</p><p class="note">Common miss: launch day blocked by a missing permission.</p>'},
 {label:'Attribution',sub:'What caused it',body:'<p><b>Ask:</b> which tool credits which conversion, over what window, click or view?</p><p><b>Example:</b> Google Ads (data-driven), Meta (7-day click, 1-day view by default), the MMP for app installs, GA4 for site.</p><p class="note">Common miss: adding up every platform’s claims and double-counting. Phase 2, session 16.</p>'},
 {label:'Analytics',sub:'Read and act',body:'<p><b>Ask:</b> what do we track daily and weekly, what’s the target, and what will we change if it moves?</p><p><b>Example:</b> daily spend and CPL vs target; weekly cost per first order by city.</p><p class="note">Common miss: reports that describe numbers but don’t say what to do.</p>'}]}},
{id:'audit',nav:'5A audit',q:'Apply it',h:'Audit a launch plan with the 5 A’s',ans:'<p>Run this before any launch. Each untick shows what typically goes wrong.</p>',
 lab:{type:'check',title:'Lab: 5A launch audit',hint:'Untick what isn’t ready',verdicts:[['Ready to launch','All five A’s covered.'],['Launch with care','Fix the gaps in week one.'],['Not ready','Gaps will waste budget or hide results.']],items:[
 ['Audience defined per campaign','Who, where, and what they already know.','One broad message to everyone; weak CTR.'],
 ['Assets match each audience','Ad, landing page, offer.','Clicks that don’t convert.'],
 ['Access confirmed','Accounts, pixels, analytics, billing, catalog.','Launch delayed or tracking missing.'],
 ['Attribution agreed with the client','Which tool is the source of truth, which window.','Arguments about whose numbers are right.'],
 ['Analytics plan set','KPIs, targets, report cadence, actions.','Data without decisions.']]}},
{id:'diag',nav:'Diagnose',q:'Use it to diagnose',h:'Results dropped: which A broke?',ans:'<p>When performance moves, walk the A’s in order. Most drops trace to one of them.</p>',
 lab:{type:'sort',title:'Lab: which A is the cause?',hint:'Five boxes',buckets:['Audience','Asset','Access','Attribution','Analytics'],items:[
 ['Leads fell to zero overnight; the pixel was removed in a site update',2,'Lost data access; also an attribution symptom, but the cause is access to tracking.'],
 ['CTR halved after the same ad ran for six weeks',1,'Creative fatigue.'],
 ['Meta and GA4 disagree on leads by 40%',3],
 ['CPL rose after targeting was widened to all of Maharashtra',0],
 ['Team spotted a 3-day spend spike only at month end',4,'Daily checks were missing.'],
 ['Landing page went down for a day',1,'The landing page is an asset.']]}}],
quiz:[['Which A covers ad account permissions?',['Audience','Access','Analytics'],1,'Access.'],['Default Meta attribution setting is…',['1-day click','7-day click, 1-day view','28-day view'],1,'Check the ad set’s setting for changes.'],['Creative fatigue is a problem with…',['Asset','Attribution','Access'],0,'The creative itself.']],
verify:['These definitions are a working interpretation; align wording with the session 9 deck.','Meta’s default attribution setting can change; confirm in Ads Manager.'],
footer:'Aristok training, Month 1–3, sessions 9–10. Next: session 11, Proofhub and the skill checklist.'})/*END*/

/*PAGE s11-proofhub-skills|Proofhub and Skill Checklist*/({
short:'Session 11',title:'Tracking work in Proofhub, and your skill checklist',
sub:'Where tasks live, how to update them so your lead never has to ask, and how the skill checklist maps to this course. Screens and settings may differ in our workspace; follow the live walkthrough.',
meta:'Month 1–3 plan, session 11.',
sections:[
{id:'flow',nav:'Daily workflow',q:'Proofhub walkthrough',h:'A task, from assigned to done',ans:'<p>Proofhub is a project management tool: projects hold task lists, tasks have assignees, due dates, comments and files, and boards show status. The habit that matters: <b>update the task where the work is tracked</b>, not just in chat.</p>',
 lab:{type:'steps',title:'Lab: handle one task',hint:'Typical flow',steps:[
 ['Pick it up','Open your assigned tasks, check the due date and the brief. Ask questions in the task’s comments so the context stays with it.'],
 ['Move it to in progress','Change the stage on the board so your lead sees it’s started.'],
 ['Do the work and log it','Attach the file or link (sheet, report, screenshot of the change). Log time if the team uses timesheets.'],
 ['Hand over','Comment what you did, what changed in the account, and anything to check. Tag the reviewer.'],
 ['Close or reopen','Mark complete when reviewed. If changes are needed, the reviewer reopens with a comment.']]}},
{id:'good',nav:'Good updates',q:'Writing task updates',h:'Is this update useful?',ans:'<p>A useful update says what was done, the result or link, and what’s next. Sort these.</p>',
 lab:{type:'sort',title:'Lab: useful or not?',hint:'Two boxes',buckets:['Useful','Not useful'],items:[['“Done”',1,'Done what? Where’s the output?'],['“Paused 3 low-CTR ads in Pune Search (list in sheet, row 12–14). Will review CTR Monday.”',0],['“Working on it”',1],['“Blocked: need Meta partner access from client; asked Rahul on 2 Dec.”',0],['“See chat”',1,'The context is lost from the task.'],['“Report attached. CPL ₹184 (−12% WoW). Two questions for client in comments.”',0]]}},
{id:'skills',nav:'Skill checklist',q:'Skill checklist walkthrough',h:'Rate yourself against the course',ans:'<p>The skill checklist tracks what you can do on your own. Tick what you could do today without help; the gaps tell you which sessions to revisit.</p>',
 lab:{type:'check',title:'Lab: self-assessment',hint:'Be honest; it’s for you',verdicts:[['Ready for Phase 2','Strong foundation.'],['Nearly there','Revisit the unticked sessions.'],['Early days','Normal in month one; pair with a buddy.']],items:[
 ['Build a campaign report in Excel or Sheets with pivots','Sessions 1–2','Reports take hours and break.',false,'Can do'],
 ['Explain CTR, CPC, CPL, ROAS and calculate them','Session 7','Can’t read performance.',false,'Can do'],
 ['Set up a Search campaign with the right structure and match types','Sessions 12–14','Wasted spend on irrelevant searches.',false,'Can do'],
 ['Read a Pmax or Shopping campaign and run search term negation','Session 15','Budget leaks on poor queries.',false,'Can do'],
 ['Do network and asset analysis on an App campaign','Sessions 16–17','Miss the real cause of CPA changes.',false,'Can do'],
 ['Set up and read a Meta campaign at ad set and ad level','Sessions 19–24','Creative and audience problems go unnoticed.',false,'Can do'],
 ['Run the QC checklist on every change','Session 25','Costly errors in live accounts.',false,'Can do']]}}],
quiz:[['Where should questions about a task go?',['Personal chat','The task’s comments','Email only'],1,'Context stays with the task.'],['A good update includes…',['“Done”','What, the output, what’s next','Only time logged'],1,'So nobody has to ask.']],
verify:['Proofhub menus and features change; follow the live walkthrough of our workspace.','Replace the sample checklist items with the official skill checklist if they differ.'],
footer:'Aristok training, Month 1–3, session 11. Next: session 12, Google Search structure, keywords and ads.'})/*END*/

/*PAGE s12-search-structure|Google Search Structure, Keywords and Ads*/({
short:'Session 12',title:'Google Search: structure, keywords and ads',
sub:'How a Search account is organised, which searches each match type catches, how to research keywords and build a keyword feed, and how to write responsive search ads that earn a strong ad strength.',
meta:'Month 1–3 plan, session 12. Tickets: ad-strength check, campaign/ad-group performance, STA/STN, sitelink/promotion/ad-copy check. Assignment: keyword research for a brand.',
sections:[
{id:'tree',nav:'Structure',q:'Campaign, ad group, keyword',h:'Account → campaign → ad group → keywords and ads',ans:'<p><b>Campaign</b>: budget, bidding, locations, languages, networks. <b>Ad group</b>: one tight theme, with its keywords and ads. <b>Keywords</b> decide which searches you enter; <b>ads</b> are what people see. Keep each ad group narrow enough that one set of ads fits every keyword in it.</p>',
 lab:{type:'pick',title:'Lab: what lives at each level',hint:'Packers and movers example',items:[
 {label:'Account',sub:'Billing, users, conversions',body:'<p>Conversion actions, billing, access, shared negative lists, account-level assets.</p>'},
 {label:'Campaign',sub:'Search · P&M · Pune · Generic',body:'<p>Daily budget, bid strategy, locations (Pune), language, networks (search partners on/off), schedule. One campaign per budget or goal you want to control.</p>'},
 {label:'Ad group',sub:'House shifting',body:'<p>Keywords: house shifting pune, home shifting services pune, shift house pune.<br>Ads written about house shifting in Pune. A separate ad group for “office relocation”.</p>'},
 {label:'Keywords',sub:'With match types',body:'<p>[house shifting pune] exact, "home shifting pune" phrase, house shifting services broad. Plus negatives: -job, -salary, -free.</p>'},
 {label:'Ads and assets',sub:'RSA + sitelinks',body:'<p>One or two RSAs per ad group, plus sitelinks, callouts, structured snippets, images, a call asset.</p>'}]}},
{id:'match',nav:'Match types',q:'Keyword match types',h:'Which searches does each match type catch?',ans:'<p><b>Exact</b> [keyword]: same meaning as the keyword. <b>Phrase</b> "keyword": searches that include the meaning of the keyword. <b>Broad</b>: searches related to the keyword, using signals like landing page and other keywords; works best with Smart Bidding. All three match close variants such as misspellings and plurals.</p>',
 labs:[{type:'pick',title:'Lab: keyword “house shifting pune”',hint:'Illustrative; Google’s matching is meaning-based and can vary',items:[
 {label:'Exact [house shifting pune]',body:'<div class="tw"><table><tr><th>Search</th><th>Eligible?</th></tr><tr class="hit"><td>house shifting pune</td><td>Yes</td></tr><tr class="hit"><td>pune house shifting</td><td>Likely, same meaning</td></tr><tr class="hit"><td>home shifting in pune</td><td>Possibly, close meaning</td></tr><tr class="bad"><td>cheap house shifting pune</td><td>Usually no, adds meaning</td></tr><tr class="bad"><td>packers and movers mumbai</td><td>No</td></tr></table></div><p class="fine">Typical use: brand terms and your best-converting queries. Highest control, lowest volume.</p>'},
 {label:'Phrase "house shifting pune"',body:'<div class="tw"><table><tr><th>Search</th><th>Eligible?</th></tr><tr class="hit"><td>house shifting pune</td><td>Yes</td></tr><tr class="hit"><td>cheap house shifting pune</td><td>Yes</td></tr><tr class="hit"><td>house shifting pune charges</td><td>Yes</td></tr><tr class="bad"><td>pune to mumbai house shifting</td><td>Maybe; check search terms</td></tr><tr class="bad"><td>packers and movers mumbai</td><td>No</td></tr></table></div><p class="fine">Typical use: core generic terms with qualifiers. Balance of reach and control.</p>'},
 {label:'Broad house shifting pune',body:'<div class="tw"><table><tr><th>Search</th><th>Eligible?</th></tr><tr class="hit"><td>cheap house shifting pune</td><td>Yes</td></tr><tr class="hit"><td>packers and movers near me (in Pune)</td><td>Likely</td></tr><tr class="hit"><td>moving my 2bhk next week</td><td>Possibly</td></tr><tr class="bad"><td>house shifting job vacancy</td><td>Possibly — add negatives</td></tr></table></div><p class="fine">Typical use: discovery with Smart Bidding and strong conversion tracking. Watch search terms closely.</p>'}]},
 {type:'table',title:'Lab: when to use which',hint:'Starting points, check your own data',cols:['Match type','Use for','Watch','Typical pattern'],rows:[['Exact','Brand, top converters','Low volume','Highest CTR and CVR, highest CPC'],['Phrase','Core generic themes','Irrelevant modifiers','Middle ground'],['Broad','Discovery with Smart Bidding','Search term quality','Most volume, lower CTR; needs negatives']]}]},
{id:'kw',nav:'Keyword research',q:'Keyword Planner and keyword feed',h:'From seed words to a keyword feed',ans:'<p>Start from the business: services, cities, problems customers describe. Expand with <b>Keyword Planner</b> (Tools › Planning › Keyword Planner: “Discover new keywords” and “Get search volume and forecasts”), then group into themes and build a <b>keyword feed</b>: one row per keyword with its campaign, ad group and match type, ready to upload with Ads Editor.</p>',
 labs:[{type:'steps',title:'Lab: keyword research for a brand (assignment)',hint:'Do this for your assigned brand',steps:[
 ['Seed list','Brand terms, core services, cities, problem phrases (“shift 1bhk”), competitor names (if the strategy allows).'],
 ['Expand in Keyword Planner','Enter seeds or the website URL. Filter by location and language. Export ideas with average monthly searches and top-of-page bid ranges.'],
 ['Clean','Remove irrelevant ideas (jobs, DIY, free), duplicates and other cities.'],
 ['Group into themes','One theme per ad group: house shifting, office relocation, vehicle transport, brand.'],
 ['Choose match types','Exact for brand and proven winners, phrase for core, broad where Smart Bidding and data support it.'],
 ['Write negatives','Jobs, salary, free, course, second-hand, other cities.'],
 ['Build the feed','Campaign, ad group, keyword, match type, final URL. Upload with Ads Editor (session 14).']]},
 {type:'table',title:'Lab: keyword feed layout',hint:'Columns Ads Editor can import',cols:['Campaign','Ad group','Keyword','Match type','Final URL'],rows:[['Search_PUN_Generic','House shifting','house shifting pune','Exact','…/pune/house-shifting'],['Search_PUN_Generic','House shifting','home shifting services pune','Phrase','…/pune/house-shifting'],['Search_PUN_Generic','Office relocation','office shifting pune','Phrase','…/pune/office'],['Search_PUN_Brand','Brand','[brand] packers movers','Exact','…/pune']]}]},
{id:'rsa',nav:'Ad copy',q:'Elements of a search ad',h:'Write a responsive search ad',ans:'<p>A <b>responsive search ad (RSA)</b> takes up to <b>15 headlines</b> (30 characters each) and <b>4 descriptions</b> (90 characters), plus two display path fields (15 characters each). Google mixes them per search. Relevance comes from using the keyword theme in headlines, a clear offer, and a call to action. <b>Ad strength</b> (Poor to Excellent) rates variety and relevance.</p>',
 lab:{type:'calc',title:'Lab: RSA builder',hint:'Character limits are checked live',inputs:[
 {k:'h1',label:'Headline 1',t:'text',v:'House Shifting in Pune'},{k:'h2',label:'Headline 2',t:'text',v:'Instant Quote in 60 Seconds'},{k:'h3',label:'Headline 3',t:'text',v:'Verified Movers, Live Tracking'},
 {k:'d1',label:'Description 1',t:'text',v:'Compare prices, pick your date and book online. Packing and insurance options.',wide:true},
 {k:'p1',label:'Path 1',t:'text',v:'Pune'},{k:'p2',label:'Path 2',t:'text',v:'House-Shifting'}],
 out:v=>{const c=(s,m)=>`<span class="pill ${s.length>m?'o':'g'}">${s.length}/${m}</span>`;const bad=[v.h1,v.h2,v.h3].some(x=>x.length>30)||v.d1.length>90||v.p1.length>15||v.p2.length>15;
  return `<div class="serp"><span class="sp">Sponsored</span><span class="u">example.in › ${v.p1} › ${v.p2}</span><span class="t">${v.h1} | ${v.h2} | ${v.h3}</span><span class="d">${v.d1}</span></div>
  <p>Headlines ${c(v.h1,30)} ${c(v.h2,30)} ${c(v.h3,30)} · Description ${c(v.d1,90)} · Paths ${c(v.p1,15)} ${c(v.p2,15)}</p>
  <p class="${bad?'note':'good'}">${bad?'Something is over the limit; Google won’t accept it.':'All within limits.'} For good ad strength, add more distinct headlines (aim for 10–15), include the keyword theme in a few, and avoid repeating the same idea.</p>`}},
 extra:'<p><b>RSA vs DSA.</b> Dynamic Search Ads generate headlines from your website and choose searches from site content. Google plans to automatically upgrade DSA campaigns to <b>AI Max for Search</b> starting February 2027, so new builds should use RSAs, and AI Max where it fits (session 14).</p><p><b>DKI and location insertion.</b> <code>{KeyWord:House Shifting}</code> inserts the matched keyword (or the default text if too long). <code>{LOCATION(City)}</code> inserts the searcher’s city. Use sparingly: inserted text can read oddly.</p>'},
{id:'tickets',nav:'Tickets',q:'Search tickets',h:'Search term add (STA) or negate (STN)?',ans:'<p>Each week, open the <b>search terms report</b>. Add converting, relevant terms as keywords (STA). Negate irrelevant or wasteful terms (STN). Sort these terms from a packers-and-movers account.</p>',
 lab:{type:'sort',title:'Lab: STA or STN?',hint:'Illustrative search terms',buckets:['Add as keyword (STA)','Add as negative (STN)','Leave for now'],items:[['packers and movers job vacancy pune',1,'Job seekers won’t book.'],['2bhk shifting charges pune (12 leads, CPL below target)',0],['free packing boxes',1],['bike transport pune to bangalore (1 click)',2,'Too little data; watch it.'],['house shifting pune same day (8 leads)',0],['how to pack kitchen items diy',1],['movers kothrud (3 leads)',0,'Area-level term converting well.']]}}],
quiz:[['Phrase match is written as…',['[keyword]','"keyword"','+keyword'],1,'Quotes for phrase, brackets for exact.'],['Max RSA headlines and length?',['3 of 30','15 of 30','15 of 90'],1,'15 headlines, 30 characters each.'],['Which match type is best paired with Smart Bidding for discovery?',['Exact','Broad','Phrase'],1,'Broad uses more signals.'],['“house shifting job vacancy” should be…',['Added as keyword','Added as negative','Left alone'],1,'Job seekers won’t convert.'],['What happens to DSA from Feb 2027?',['Nothing','Automatic upgrade to AI Max','Deleted without notice'],1,'Per Google’s announcement.']],
verify:['Match-type examples are illustrative; Google’s matching is meaning-based and changes. Always check the search terms report.','DSA → AI Max: Google says campaigns using DSA will be automatically upgraded beginning February 2027 (Search Engine Land, Google). Re-check the date before telling clients.','Ad strength scale: Poor, Average, Good, Excellent.'],
footer:'Aristok training, Month 1–3, session 12. Next: session 13, bidding, impression share and Quality Score.'})/*END*/

/*PAGE s13-search-bidding-qs|Search Bidding, Impression Share and Quality Score*/({
short:'Session 13',title:'Bidding, impression share and Quality Score',
sub:'Which bid strategy to use when, what impression share tells you about missed demand, how Quality Score is built and how to report it as a weighted average, and how to pick the landing page.',
meta:'Month 1–3 plan, session 13. Tickets: bid/budget changes, QS check. Analysis: weighted average QS for brand, generic and competitor.',
sections:[
{id:'bid',nav:'Bid strategies',q:'Bidding methods',h:'Manual CPC, Maximise conversions or Target CPA?',ans:'<p><b>Manual CPC</b>: you set max bids per keyword; full control, no automation. <b>Maximise clicks</b>: most clicks for the budget. <b>Maximise conversions</b>: most conversions for the budget, no cost target. <b>Target CPA</b>: as many conversions as possible around a cost per conversion. Value versions: <b>Maximise conversion value</b> and <b>Target ROAS</b>. Smart Bidding needs reliable conversion tracking and enough conversions to learn.</p>',
 lab:{type:'flow',title:'Lab: pick a strategy',hint:'A starting point, not a rule',start:'a',nodes:{
 a:{q:'Is conversion tracking set up and trusted?',opts:[['Yes','b'],['No','fix']]},
 b:{q:'Does the campaign get a steady flow of conversions each month?',opts:[['Yes, regular','c'],['Very few','few']]},
 c:{q:'Do conversions have different values (revenue)?',opts:[['Yes','val'],['No, a lead is a lead','d']]},
 d:{q:'Do you have a CPA the client must hit?',opts:[['Yes','tcpa'],['No, just more volume','maxc']]},
 fix:{r:'Fix tracking first',body:'<p>Use Manual CPC or Maximise clicks only while tracking is fixed. Smart Bidding on broken data optimises toward the wrong thing.</p>'},
 few:{r:'Maximise clicks or Manual CPC, or broaden the goal',body:'<p>Too few conversions to learn from. Consider a higher-volume conversion (e.g. form start) as a secondary signal, or consolidate campaigns so one gets more data.</p>'},
 val:{r:'Maximise conversion value → Target ROAS',body:'<p>Start with Maximise conversion value; add a tROAS target once results are stable, set near what you’ve achieved.</p>'},
 tcpa:{r:'Maximise conversions with a target CPA',body:'<p>Start the target near your recent actual CPA, then tighten in small steps (often 10–20%) and give each change time to settle.</p>'},
 maxc:{r:'Maximise conversions (no target)',body:'<p>It spends the full budget for the most conversions. Watch CPA; add a target if it drifts.</p>'}}}},
{id:'is',nav:'Impression share',q:'Impression share',h:'How much of the demand are you seeing?',ans:'<p><b>Search impression share</b> = impressions ÷ impressions you were eligible for. The rest is <b>lost to rank</b> (bid or quality too low) or <b>lost to budget</b> (budget ran out). Brand campaigns should be near the top; generics rarely are.</p>',
 lab:{type:'calc',title:'Lab: where did the impressions go?',hint:'Enter values from the Search IS columns',inputs:[{k:'imp',label:'Impressions',v:42000},{k:'is',label:'Search impr. share (%)',v:58},{k:'lr',label:'Lost IS (rank) %',v:30}],
 out:v=>{const elig=v.imp/(v.is/100),lb=Math.max(0,100-v.is-v.lr);const a=[['Won',v.is],['Lost to rank',v.lr],['Lost to budget',lb]];
 return `<div class="bars">${a.map((x,i)=>`<div class="br ${i==0?'hi':''}"><span>${x[0]}</span><div class="tr"><i style="width:${x[1]}%"></i></div><span class="v">${x[1].toFixed(0)}%</span></div>`).join('')}</div><div class="kv"><div><div class="l">Eligible impressions</div><div class="n">${U.fmt(elig)}</div></div><div><div class="l">Missed</div><div class="n">${U.fmt(elig-v.imp)}</div></div></div><p class="note">${v.lr>lb?'Most loss is <b>rank</b>: improve Quality Score (ads, relevance, landing page) or raise bids/targets.':'Most loss is <b>budget</b>: the campaign runs out. Raise budget if CPA allows, or narrow keywords and schedule.'}</p>`}}},
{id:'qs',nav:'Quality Score',q:'Quality Score and weighted average QS',h:'Quality Score, and why to weight it',ans:'<p><b>Quality Score</b> (1–10, keyword level) reflects three parts, each rated Below average, Average or Above average: <b>expected CTR</b>, <b>ad relevance</b> and <b>landing page experience</b>. A simple average hides what matters, so report the <b>impression-weighted average</b>: Σ(QS × impressions) ÷ Σ impressions, separately for brand, generic and competitor.</p>',
 lab:{type:'calc',title:'Lab: weighted average QS',hint:'Four keywords; change QS or impressions',inputs:[{k:'q1',label:'KW1 QS (brand)',v:9},{k:'i1',label:'KW1 impressions',v:20000},{k:'q2',label:'KW2 QS (generic)',v:6},{k:'i2',label:'KW2 impressions',v:45000},{k:'q3',label:'KW3 QS (generic)',v:4},{k:'i3',label:'KW3 impressions',v:30000},{k:'q4',label:'KW4 QS (competitor)',v:3},{k:'i4',label:'KW4 impressions',v:5000}],
 out:v=>{const r=[[v.q1,v.i1],[v.q2,v.i2],[v.q3,v.i3],[v.q4,v.i4]];const simple=r.reduce((a,x)=>a+x[0],0)/4,ti=r.reduce((a,x)=>a+x[1],0),w=r.reduce((a,x)=>a+x[0]*x[1],0)/ti;const gen=(v.q2*v.i2+v.q3*v.i3)/(v.i2+v.i3);
 return `<div class="kv"><div><div class="l">Simple average</div><div class="n">${simple.toFixed(1)}</div></div><div class="hi"><div class="l">Weighted average</div><div class="n">${w.toFixed(1)}</div></div><div><div class="l">Brand</div><div class="n">${v.q1.toFixed(1)}</div></div><div><div class="l">Generic (weighted)</div><div class="n">${gen.toFixed(1)}</div></div><div><div class="l">Competitor</div><div class="n">${v.q4.toFixed(1)}</div></div></div><p class="note">Generic keywords carry ${U.pct((v.i2+v.i3)/ti,0)} of impressions, so their QS drives the account. Competitor QS is usually low (your ad isn’t the most relevant for another brand’s name); judge it separately.</p>`}},
 extra:'<p><b>How to improve QS:</b> tighter ad groups so ads match keywords (ad relevance); stronger, specific headlines and assets (expected CTR); fast, relevant landing pages that answer the search (landing page experience).</p>'},
{id:'lp',nav:'Landing page',q:'How to decide the landing page',h:'Send each search to the page that answers it',ans:'<p>The best landing page is the most specific page that answers the search, loads fast on mobile, and makes the conversion easy.</p>',
 lab:{type:'pick',title:'Lab: pick the page',hint:'Search → best page',items:[
 {label:'“house shifting pune charges”',body:'<p><b>Pune house-shifting price page</b> with a quote form. Not the homepage.</p>'},
 {label:'“[brand] login”',body:'<p>Often <b>don’t bid</b>, or send to login if the client wants to capture it. Not a sales page.</p>'},
 {label:'“office relocation services”',body:'<p><b>Office relocation page</b> with B2B form fields (company, size, date).</p>'},
 {label:'“truck booking app”',body:'<p><b>App store page</b> or an app landing page with store buttons.</p>'},
 {label:'Competitor name',body:'<p><b>Comparison or offer page</b> showing why to switch. Never imply you are the competitor.</p>'}]}}],
quiz:[['Lost IS (budget) is high. First move?',['Raise bids','Raise budget or narrow targeting','Rewrite ads'],1,'The campaign is running out of money.'],['QS components are…',['Bid, budget, CTR','Expected CTR, ad relevance, landing page experience','Impressions, clicks, cost'],1,'Three components.'],['Why weight QS by impressions?',['It looks better','Keywords that show more matter more','Google requires it'],1,'A QS 3 keyword with 1 impression barely matters.'],['Target CPA should start…',['Far below current CPA','Near your recent actual CPA','At zero'],1,'Then tighten in steps.']],
verify:['Google doesn’t publish a fixed minimum conversion count for Smart Bidding; “steady conversions” and 10–20% target steps are common practice, not rules.','Bid strategy names reflect the current Google Ads UI; check for renames.'],
footer:'Aristok training, Month 1–3, session 13. Next: session 14, Ads Editor, campaign structures and AI Max.'})/*END*/

/*PAGE s14-editor-structure-aimax|Ads Editor, Account Structure and AI Max*/({
short:'Session 14',title:'Ads Editor, account structure and AI Max',
sub:'Build and change campaigns in bulk with Google Ads Editor, structure brand, generic and competitor campaigns, decide when to split by geo, device or demographics, and understand what AI Max for Search changes.',
meta:'Month 1–3 plan, session 14.',
sections:[
{id:'editor',nav:'Ads Editor',q:'Ads Editor usage to launch campaigns',h:'Download, edit offline, check, post',ans:'<p><b>Google Ads Editor</b> is a free desktop app for bulk work: you download the account, make changes offline (often by pasting from a sheet), check for errors, then post them. It’s faster and safer than clicking through the web UI for big builds.</p>',
 lab:{type:'steps',title:'Lab: launch a campaign with Editor',hint:'Typical flow',steps:[
 ['Get recent changes','Open the account and click Get recent changes so you’re editing the latest version.'],
 ['Build or paste','Add the campaign, then use Make multiple changes to paste ad groups, keywords and ads from your keyword feed (session 12).'],
 ['Check settings','Budget, bid strategy, locations, networks, schedule. New campaigns can be created paused.'],
 ['Check changes','Editor flags errors and warnings (character limits, missing final URLs). Fix all errors.'],
 ['Review','A second person reviews the pending changes against the QC checklist (session 25).'],
 ['Post','Post selected campaigns. Then open the web UI and confirm: campaigns exist, ads approved, status as intended.']]}},
{id:'bgc',nav:'Brand, generic, competitor',q:'Campaign structures',h:'Why brand, generic and competitor are separate campaigns',ans:'<p>They behave completely differently, so they need separate budgets, bids and targets. Use negatives between them (cross-negation) so each search lands in the right one.</p>',
 lab:{type:'table',title:'Lab: three campaign types side by side',hint:'Typical patterns; check your own data',cols:['','Brand','Generic','Competitor'],rows:[['Example search','[brand] packers movers','house shifting pune','[competitor] movers'],['Intent','Very high, already chose you','High, choosing','Considering someone else'],['Typical CPC','Lowest','Higher','Often high'],['Typical CVR','Highest','Medium','Lowest'],['Quality Score','High','Medium','Usually low'],['Goal','Protect, high impression share','Profitable volume','Selective conquesting'],['Negatives','—','Brand terms, competitor names','Your brand']]}},
{id:'split',nav:'When to split',q:'Segmenting by geo, device, demographics',h:'Split a campaign, or use adjustments?',ans:'<p>Split into separate campaigns only when a segment needs its <b>own budget, target or ads</b>. Otherwise keep data together and let Smart Bidding use the signal. Splitting thins data and slows learning.</p>',
 lab:{type:'flow',title:'Lab: should I split?',hint:'Answer for one segment, e.g. Mumbai',start:'a',nodes:{
 a:{q:'Does this segment need its own budget the client controls (e.g. city budgets)?',opts:[['Yes','split'],['No','b']]},
 b:{q:'Does it need a different CPA/ROAS target?',opts:[['Yes','c'],['No','d']]},
 c:{q:'Will each campaign still get enough conversions to learn?',opts:[['Yes','split'],['No','keep']]},
 d:{q:'Does it need different ads or landing pages?',opts:[['Yes','ag'],['No','keep']]},
 split:{r:'Split into its own campaign',body:'<p>Common for cities with separate budgets, or brand vs generic. Use consistent naming (e.g. Search_MUM_Generic).</p>'},
 ag:{r:'Separate ad groups, same campaign',body:'<p>Keeps budget and learning together while ads differ.</p>'},
 keep:{r:'Keep together',body:'<p>Let Smart Bidding handle device, location and audience differences. Review segment reports (Phase 2, session 4).</p>'}}}},
{id:'aimax',nav:'AI Max',q:'AI Max for Search',h:'What AI Max adds to a Search campaign',ans:'<p><b>AI Max for Search</b> is a set of features switched on inside a normal Search campaign. It expands matching beyond your keywords using your site and assets (<b>search term matching</b>), can rewrite headlines and descriptions (<b>text customisation</b>), and can send people to the most relevant page on your site (<b>final URL expansion</b>). You keep controls such as brand settings, URL exclusions and negatives. DSA campaigns are planned to be upgraded to AI Max from February 2027.</p>',
 lab:{type:'check',title:'Lab: AI Max readiness',hint:'Before turning it on',verdicts:[['Good candidate','Test it on one campaign with a clear comparison.'],['Test carefully','Fix the gaps first.'],['Not yet','Basics first.']],items:[
 ['Conversion tracking trusted','','AI Max optimises toward bad data.'],
 ['Smart Bidding in use','tCPA, tROAS, Max conv.','Expansion without bidding control raises costs.'],
 ['Negatives and brand controls set','','Spend on irrelevant or competitor queries.'],
 ['Site pages are accurate and current','Text and URLs come from your site.','Ads promise things that aren’t true, or land on old pages.'],
 ['URL exclusions for pages you don’t want','Careers, login, blog.','Traffic to pages that can’t convert.'],
 ['A test plan','Experiment or before/after with search term review.','Can’t tell whether it helped.']]}}],
quiz:[['Ads Editor changes go live when you…',['Save','Post','Close the app'],1,'Nothing changes online until you post.'],['Why separate brand and generic campaigns?',['Different budgets, CPCs and goals','Google requires it','To use more keywords'],0,'They behave differently.'],['Split by city into campaigns when…',['Always','The city needs its own budget or target','Never'],1,'Otherwise keep data together.'],['AI Max’s final URL expansion…',['Picks the most relevant page on your site','Changes your domain','Removes landing pages'],0,'With URL exclusions as a control.']],
verify:['AI Max feature names and controls are from Google’s 2025–26 documentation; check the current help page before setting up.','DSA upgrade timing (from February 2027) was reported by Search Engine Land citing Google; confirm.'],
footer:'Aristok training, Month 1–3, session 14. Next: session 15, Shopping and Performance Max.'})/*END*/

/*PAGE s15-shopping-pmax|Shopping and Performance Max*/({
short:'Session 15',title:'Shopping feeds and Performance Max',
sub:'How Shopping ads are built from a product feed, what Performance Max is and where it runs, how it overlaps with Search, when to choose PMax or Shopping, and the thumb rules for setting it up.',
meta:'Month 1–3 plan, session 15. Tickets: GMC checks, search term negation, product-level analysis, PMax creative, network and budget checks.',
sections:[
{id:'shop',nav:'Shopping',q:'What is a Shopping campaign',h:'Ads built from your products, not keywords',ans:'<p>Shopping ads show a product image, title, price and store, built from a <b>product feed</b> in <b>Google Merchant Center</b>. There are no keywords: Google matches searches to products using the feed (mainly title, description and category). They appear on Google Search, the Shopping tab, Images and partner sites.</p>',
 lab:{type:'table',title:'Lab: Shopping vs Search',hint:'Key differences',cols:['','Search','Shopping'],rows:[['What triggers the ad','Your keywords','Your product data'],['Ad content','Text you write','Image, title, price from the feed'],['Structure','Ad groups of keywords','Product groups (by brand, category, custom label…)'],['Main lever','Keywords, ads, bids','Feed quality, product groups, bids'],['Negatives','Yes','Yes, from search terms']]}},
{id:'feed',nav:'The feed',q:'Understanding a shopping feed',h:'Every product is a row of attributes',ans:'<p>The feed is a spreadsheet or file where each row is a product. Some attributes are required; others improve matching and let you organise campaigns. Click an attribute.</p>',
 lab:{type:'pick',title:'Lab: feed attributes',hint:'Most-used attributes',layout:'chips',items:[
 {label:'id',body:'<p>Unique product ID. Never reuse; changing it resets the product’s history.</p>'},
 {label:'title',body:'<p>The most important attribute for matching. Put brand, product type and key attributes (size, colour, model) first. Phase 2 session 7 optimises titles.</p>'},
 {label:'description',body:'<p>Details and benefits; also used for matching.</p>'},
 {label:'link and image_link',body:'<p>Product page URL and main image. Images must be clean (no promo text overlays).</p>'},
 {label:'price and availability',body:'<p>Must match the landing page exactly, or products get disapproved.</p>'},
 {label:'brand, gtin, mpn',body:'<p>Product identifiers. GTIN (barcode number) improves matching where it exists.</p>'},
 {label:'google_product_category',body:'<p>Google’s taxonomy category. Helps Google understand the product.</p>'},
 {label:'custom_label_0–4',body:'<p>Your own tags: margin band, bestseller, season, price range. Used to split campaigns and bids.</p>'}]}},
{id:'pmax',nav:'Performance Max',q:'What is PMax and how is it different from Search',h:'One campaign, all of Google’s channels',ans:'<p><b>Performance Max</b> runs from one campaign across Search, Shopping, YouTube, Display, Discover, Gmail and Maps. You give it a conversion goal, budget, <b>asset groups</b> (images, videos, headlines, descriptions, optionally a feed) and <b>audience signals</b>; Google decides where and to whom to show. Search gives you keyword control; PMax trades control for reach and automation.</p>',
 lab:{type:'table',title:'Lab: Search vs PMax',hint:'',cols:['','Search','Performance Max'],rows:[['Inventory','Google Search (+ partners)','All Google channels'],['Targeting','Keywords','Assets, signals, feed, search themes'],['Control','High','Lower: brand exclusions, negatives, URL controls'],['Reporting','Keyword, search term','Channel, asset, search term insights (more limited)'],['Best for','Capturing known demand precisely','Scaling conversions across channels']]}},
{id:'overlap',nav:'Search vs PMax overlap',q:'Is there overlap between Search and PMax?',h:'Who wins when both can show?',ans:'<p>Yes, they can compete for the same searches. Google’s rule: if a search is <b>identical to an exact-match keyword</b> in a Search campaign, the Search campaign is preferred. Otherwise the ad with the higher Ad Rank serves. Use brand exclusions in PMax if brand traffic should stay in Search.</p>',
 lab:{type:'flow',title:'Lab: which campaign serves?',hint:'Simplified',start:'a',nodes:{
 a:{q:'Is the search identical to an exact-match keyword in your Search campaign?',opts:[['Yes','s'],['No','b']]},
 b:{q:'Does a Search campaign have a phrase or broad keyword that matches?',opts:[['Yes','rank'],['No','p']]},
 s:{r:'Search campaign serves',body:'<p>Exact-match keywords identical to the search take priority over PMax.</p>'},
 rank:{r:'Higher Ad Rank wins',body:'<p>Search and PMax compete on Ad Rank. Check search terms in both to see where queries go.</p>'},
 p:{r:'PMax can serve',body:'<p>No Search keyword covers it, so PMax may pick it up.</p>'}}}},
{id:'which',nav:'PMax or Shopping',q:'Difference between PMax and Shopping; which when',h:'PMax or standard Shopping?',ans:'<p>Standard Shopping gives product-group and search-term control on Shopping inventory only. PMax with a feed covers Shopping inventory plus other channels with more automation. Many accounts run PMax for scale and keep Shopping for control or tests.</p>',
 lab:{type:'flow',title:'Lab: choose',hint:'Starting point',start:'a',nodes:{
 a:{q:'Is conversion tracking reliable with enough volume?',opts:[['Yes','b'],['No','shop']]},
 b:{q:'Do you have good creative assets (images, video) as well as the feed?',opts:[['Yes','c'],['No','shop2']]},
 c:{q:'Do you need tight control over specific queries or products?',opts:[['Yes','both'],['No','pmax']]},
 shop:{r:'Standard Shopping first',body:'<p>Fix tracking; Shopping with manual or simple bidding is easier to control meanwhile.</p>'},
 shop2:{r:'Shopping, or feed-only PMax with care',body:'<p>PMax without real creative will auto-generate assets for other channels. Prepare creatives first.</p>'},
 pmax:{r:'Performance Max',body:'<p>Scale across channels. Segment asset groups by category or margin (Phase 2, session 6).</p>'},
 both:{r:'PMax plus Shopping (or Search) for control',body:'<p>Use PMax for scale and Shopping for specific product sets you want to steer.</p>'}}}},
{id:'rules',nav:'PMax thumb rules',q:'Basic thumb rules of PMax',h:'Set up PMax properly',ans:'<p>PMax works best with good inputs. Use this as a setup checklist.</p>',
 lab:{type:'check',title:'Lab: PMax setup check',hint:'Untick to see the risk',verdicts:[['Well set up','Now give it time to learn.'],['Fix before scaling','Gaps will cost money.'],['Not ready','Inputs are too weak.']],items:[
 ['Primary conversion goal is the real business result','Purchase or qualified lead, not page views.','It optimises toward cheap, useless actions.'],
 ['Full asset groups','Text, several images in each ratio, at least one real video.','Google auto-generates weaker assets.'],
 ['Audience signals added','Customer lists, site visitors, custom segments.','Slower learning.'],
 ['Search themes where helpful','','Less guidance on which searches to pursue.'],
 ['Brand exclusions decided','Keep brand in Search if you want control.','PMax claims cheap brand conversions.'],
 ['Account-level negatives and URL exclusions','','Irrelevant queries or pages.'],
 ['Budget large enough to learn','','Results swing for weeks.'],
 ['Merchant Center clean (for retail)','No major disapprovals.','Products don’t serve.']]}}],
quiz:[['Shopping ads are triggered by…',['Keywords','Product feed data','Audiences only'],1,'No keywords in Shopping.'],['Most important feed attribute for matching?',['id','title','image_link'],1,'Title.'],['A search exactly matches an exact keyword in Search and PMax could also serve. Who serves?',['PMax','The Search campaign','Random'],1,'Identical exact match takes priority.'],['Custom labels are for…',['Google’s categories','Your own grouping like margin or season','Prices'],1,'Your own tags.']],
verify:['Overlap rule (identical exact-match search preferred over PMax) is from Google’s PMax help; it has changed before.','PMax now shows channel and search-term reporting; Oct 2026 channel priority controls also cover PMax (rolling out). Check what your account has.'],
footer:'Aristok training, Month 1–3, session 15. Sessions 16–17 (App campaigns) are in the existing UAC lab. Next new page: session 18, Demand Gen.'})/*END*/
