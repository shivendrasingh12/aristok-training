/*PAGE s03-email-writing|Professional Email Writing*/({
short:'Session 3',title:'Emails that get read and acted on',
sub:'A client or a lead reads your email on a phone, between meetings. These labs train the habits that make it clear in ten seconds: a specific subject, the point first, numbers checked, and one clear ask.',
meta:'Month 1–3 plan, session 3. Material: Professional Email Communication. Assignment: write a summary email to your trainer.',
sections:[
{id:'anatomy',nav:'Anatomy',q:'Structure',h:'Six parts, in this order',ans:'<p>A work email has a <b>subject</b> that says what it is, a short <b>greeting</b>, an <b>opening line</b> with the point, a <b>body</b> with the facts, a clear <b>ask</b> (who does what by when), and a <b>sign-off</b>. If the reader stops after the first two lines, they should still know what you need.</p>',
 lab:{type:'pick',title:'Lab: click each part of the email',hint:'A weekly performance summary',items:[
 {label:'Subject',sub:'What, who, when',body:'<div class="preview"><b>Client A, Pune: CPL down 12% WoW, budget shift proposed (w/e 29 Nov)</b></div><p>Name the client, the topic, the headline number and the period. Avoid “Update”, “FYI” or “Quick question”.</p>'},
 {label:'Greeting',sub:'Short and by name',body:'<div class="preview">Hi Rahul,</div><p>“Hi” plus a name works for most client and internal mail. Use “Dear” only for very formal letters. Skip “Hope you are doing well” when the email is urgent.</p>'},
 {label:'Opening line',sub:'The point, first',body:'<div class="preview">CPL in Pune fell 12% last week to ₹184, and I’d like your approval to move ₹40,000 from Meta to Search this week.</div><p>Result plus ask in one or two sentences. The rest of the email supports it.</p>'},
 {label:'Body',sub:'Facts, grouped',body:'<div class="preview">What changed:<br>• Search CPL ₹151 (−18%) after new ad copy on 25 Nov<br>• Meta CPL ₹231 (+4%), creative fatigue on two ads<br>• Leads 412 (+9%)</div><p>Bullets for numbers, three to five of them. Each line: metric, value, change, reason. Attach the sheet rather than pasting a large table.</p>'},
 {label:'Ask',sub:'Who, what, by when',body:'<div class="preview">Could you approve the ₹40,000 shift by Thursday 5 pm? We’ll make the change Friday morning.</div><p>One ask, with a deadline and what happens next. If there are several asks, number them.</p>'},
 {label:'Sign-off',sub:'Close and identify',body:'<div class="preview">Thanks,<br>[Your name]<br>Aristok | Performance Marketing</div><p>“Thanks” or “Regards” is enough. Keep the signature consistent with the team’s format.</p>'}]}},
{id:'subject',nav:'Subject lines',q:'Subject lines',h:'Clear or vague? Sort them',ans:'<p>A good subject line lets the reader decide what to do <b>without opening</b> the email. It names the client or project, the topic, and often a number or deadline.</p>',
 lab:{type:'sort',title:'Lab: sort the subject lines',hint:'Two boxes',buckets:['Clear','Vague'],items:[
 ['Update',1,'Update on what?'],['Client A Pune: CPL up 18% WoW, action by Fri',0,'Client, metric, change and deadline.'],['Quick question',1,'Says nothing about the topic.'],['Approval needed: ₹2L shift to Search by 5 Dec',0,'Ask, amount and date.'],['FYI',1,'No topic, no action.'],['Weekly report, Client B, w/e 29 Nov',0,'Report, client and period.'],['Re: Re: Fwd: campaign',1,'Long threads should get a new, specific subject.'],['Tracking issue on lead form since 1 Dec: leads undercounted',0,'Problem, scope and start date.']]}},
{id:'summary',nav:'Summary email',q:'Assignment: summary email',h:'Build your summary email',ans:'<p>The assignment is a <b>summary email to your trainer</b> about what you learned in sessions 1 and 2. Fill the boxes and the email assembles itself. Then rewrite it in your own words before sending.</p>',
 lab:{type:'calc',title:'Lab: email builder',hint:'Edit any box',stack:false,inputs:[
 {k:'to',label:'To (name)',t:'text',v:'Trainer'},{k:'topic',label:'Topic',t:'text',v:'Excel sessions 1 and 2'},
 {k:'p1',label:'Key learning 1',t:'text',v:'Ctrl+arrow and Ctrl+Shift+arrow to move and select large exports',wide:true},
 {k:'p2',label:'Key learning 2',t:'text',v:'SUMIFS and XLOOKUP, and why stray spaces break them (TRIM fixes it)',wide:true},
 {k:'p3',label:'Key learning 3',t:'text',v:'Pivot tables: CPL must be total spend ÷ total leads, not an average',wide:true},
 {k:'ask',label:'Ask or next step',t:'text',v:'Could you share a live client export so I can practise a pivot on real data?',wide:true},
 {k:'by',label:'By when',t:'text',v:'Friday'}],
 out:v=>{const words=[v.p1,v.p2,v.p3,v.ask].join(' ').split(/\s+/).length;return`<div class="preview"><div class="hdr">To: ${v.to}<br>Subject: <b>Summary: ${v.topic}, 3 takeaways and one request</b></div><p>Hi ${v.to},</p><p>Here’s a short summary of ${v.topic}, with one request at the end.</p><p>What I learned:</p><ul><li>${v.p1}</li><li>${v.p2}</li><li>${v.p3}</li></ul><p>${v.ask}${v.by?` If possible, by ${v.by}.`:''}</p><p>Thanks,<br>[Your name]</p></div><p class="fine">${words} words in the body points. Aim for under 150 words in total; the reader should finish in under a minute.</p>`}}},
{id:'tone',nav:'Tone',q:'Tone',h:'Same message, better tone',ans:'<p>Tone is mostly word choice. Remove blame, sarcasm and vague urgency; keep facts, ownership and a clear next step. Read it as the client would.</p>',
 lab:{type:'pick',title:'Lab: rewrite it',hint:'Pick a draft to see a better version',items:[
 {label:'“As per my last email…”',sub:'Sounds irritated',body:'<p><b>Before:</b> As per my last email, we still haven’t received the creatives.</p><p class="good"><b>After:</b> Following up on the creatives for the Pune launch. If we receive them by Wednesday, we can go live on Friday as planned.</p><p>Restate the need and the consequence, not the delay.</p>'},
 {label:'“ASAP”',sub:'Urgent but unclear',body:'<p><b>Before:</b> Please approve the budget ASAP.</p><p class="good"><b>After:</b> Please approve the ₹50,000 budget by 3 pm today so the campaign can start tomorrow morning.</p><p>Give the time and the reason.</p>'},
 {label:'“The campaign failed”',sub:'Bad news, badly framed',body:'<p><b>Before:</b> The campaign failed last week.</p><p class="good"><b>After:</b> Leads fell 22% last week, mainly from Meta after the audience change on 26 Nov. We’ve reverted it and will share Monday’s numbers.</p><p>Number, cause, what you did, when they’ll hear next.</p>'},
 {label:'“Hey!! Pls check”',sub:'Too casual for a client',body:'<p><b>Before:</b> Hey!! pls check the report and lmk.</p><p class="good"><b>After:</b> Hi Priya, the weekly report is attached. Could you confirm by Thursday whether the CPL target for December stays at ₹200?</p><p>Full words, one specific question.</p>'},
 {label:'Long wall of text',sub:'Hard to scan',body:'<p>Split it: a one-line summary, three bullets, the ask. Move detail to an attachment or a linked sheet.</p>'}]}},
{id:'send',nav:'Before you send',q:'Checklist',h:'Ten-second check before Send',ans:'<p>Most email mistakes happen in the last ten seconds: the wrong person on CC, a missing attachment, a number that changed. Tick what you’d do before sending.</p>',
 lab:{type:'check',title:'Lab: pre-send checklist',hint:'Untick to see the risk',verdicts:[['Ready to send','Every check done.'],['Nearly','Fix the unticked items first.'],['Hold','This email could cause a problem.']],items:[
 ['Right people in To and CC','To = who must act; CC = who needs to know.','The wrong person acts, or the client sees an internal thread.'],
 ['Reply-all only when everyone needs it','','Inbox noise, or internal notes reaching the client.'],
 ['Attachment actually attached','','A follow-up email that looks careless.'],
 ['Numbers checked against the source','Platform, period, currency.','A client decision made on a wrong number.'],
 ['Subject is specific','','The email gets ignored or lost.'],
 ['One clear ask with a deadline','','Nothing happens, or the wrong thing happens.'],
 ['Read once on a phone','Short paragraphs, no huge tables.','The key line is buried below the fold.'],
 ['No internal-only comments','Check forwarded threads.','Confidential notes reach the client.']]}}],
quiz:[['Where should the main point go?',['At the end','In the first two lines','In the attachment'],1,'Readers may stop after two lines.'],['Which subject is best?',['Update','Client A: CPL up 18% WoW, action by Fri','Quick question'],1,'Client, metric, change, deadline.'],['Who goes in CC?',['Whoever must act','People who need to know but not act','Everyone in the team'],1,'To is for action; CC is for awareness.'],['A better version of “ASAP” is…',['URGENT!!!','By 3 pm today, so we can launch tomorrow','At your earliest convenience'],1,'A time plus the reason.'],['Bad news email should include…',['Only the number','Number, cause, action taken, next update','An apology only'],1,'That structure keeps trust.']],
verify:['Align examples with the existing “Professional Email Communication” material.','Signature format and client-communication rules (who may email clients directly) are agency policy; confirm with the team.','Names and numbers in examples are made up.'],
footer:'Aristok training, Month 1–3, session 3. Next: session 4, office etiquette.'})/*END*/

/*PAGE s04-office-etiquette|Office Etiquette*/({
short:'Session 4',title:'How we work together, in the office and online',
sub:'Small habits decide whether people trust you with clients: being on time, choosing the right channel, owning mistakes early. These labs turn them into decisions you practise.',
meta:'Month 1–3 plan, session 4. A separate etiquette deck is being prepared; align this page with it.',
sections:[
{id:'channel',nav:'Right channel',q:'Choosing a channel',h:'Email, chat, call or meeting?',ans:'<p>Pick the channel by <b>urgency</b>, <b>whether it needs a record</b>, and <b>how many people</b> must agree. Chat for quick internal questions; email for anything a client or manager will refer back to; a call when it’s urgent or sensitive; a meeting when several people must decide together.</p>',
 lab:{type:'flow',title:'Lab: which channel?',hint:'Answer the questions',start:'a',nodes:{
 a:{q:'Is it urgent (needed within the hour)?',opts:[['Yes','b'],['No','c']]},
 b:{q:'Is it sensitive, or could it be misread?',opts:[['Yes','call'],['No','chatu']]},
 c:{q:'Does it involve a client, money or an approval?',opts:[['Yes','email'],['No','d']]},
 d:{q:'Do three or more people need to agree?',opts:[['Yes','meet'],['No','chat']]},
 call:{r:'Call, then confirm in writing',body:'<p>Talk it through, then send a two-line email or message with what was agreed, so there’s a record.</p>'},
 chatu:{r:'Chat, and say it’s urgent',body:'<p>Message the person directly with the deadline in the first line. If no reply in 15 minutes, call.</p>'},
 email:{r:'Email',body:'<p>Approvals, budgets and client decisions need a written record someone can find later. Use a specific subject.</p>'},
 meet:{r:'Short meeting with an agenda',body:'<p>Send the agenda and the decision needed beforehand. End with owners and dates, and send notes after.</p>'},
 chat:{r:'Chat',body:'<p>Quick internal question. Write the full question in one message, not “hi” and wait.</p>'}}}},
{id:'meetings',nav:'Meetings',q:'Meetings',h:'Before, during and after',ans:'<p>Join on time, know why you’re there, and leave with owners and dates. In client calls, the person presenting numbers should have checked them that day.</p>',
 lab:{type:'steps',title:'Lab: walk through a client call',hint:'Step by step',steps:[
 ['Before','<ul><li>Read the agenda; know your part.</li><li>Check the numbers you’ll quote, today.</li><li>Join two minutes early; test audio and screen share.</li></ul>'],
 ['Joining','<ul><li>Camera on for client calls unless told otherwise.</li><li>Mute when not speaking; avoid background noise.</li><li>Close unrelated tabs before sharing your screen.</li></ul>'],
 ['During','<ul><li>Let the client finish; note questions you can’t answer and promise a time.</li><li>Don’t contradict a colleague in front of the client; take it offline.</li><li>Take notes of decisions and owners.</li></ul>'],
 ['After','<ul><li>Send notes within the day: decisions, owners, dates.</li><li>Add tasks to the project tool.</li><li>Do what you promised, or update before the deadline if you can’t.</li></ul>']]}},
{id:'dos',nav:'Do or don’t',q:'Everyday habits',h:'Do or don’t?',ans:'<p>Most etiquette is common sense under pressure. Sort these everyday situations.</p>',
 lab:{type:'sort',title:'Lab: sort the habits',hint:'Two boxes',buckets:['Do','Don’t'],items:[
 ['Tell your lead early when you’ll miss a deadline',0,'Early warning lets them plan.'],['Share client account logins in a group chat',1,'Use the agreed access process.'],['Reply “Noted, will update by 4 pm”',0,'Acknowledges and sets a time.'],['Take a call on speaker in the open office',1,'Use a room or headphones.'],['Forward a client email to a friend for advice',1,'Client data stays inside the team.'],['Say “I don’t know yet, I’ll check and reply by noon”',0,'Honest and specific.'],['Pause a client campaign without telling anyone',1,'Changes need a record and a heads-up.'],['Keep shared desks and meeting rooms tidy for the next person',0,'Shared space, shared care.']]}},
{id:'mistakes',nav:'Mistakes',q:'When something goes wrong',h:'Own it, fix it, prevent it',ans:'<p>Everyone makes mistakes in live accounts. What matters is speed and honesty: tell your lead quickly, fix the immediate damage, then put a check in place so it doesn’t repeat.</p>',
 lab:{type:'steps',title:'Lab: you set a budget 10× too high',hint:'What to do, in order',steps:[
 ['Stop the damage','Correct the budget right away; note the time and how much was spent.'],
 ['Tell your lead','Within minutes, in a direct message or call: what happened, impact so far, what you’ve done.'],
 ['Agree on the client message','Your lead decides whether and how to tell the client. Don’t hide it.'],
 ['Fix the cause','Why did it happen? A typo in Editor? A missing review step?'],
 ['Prevent it','Add a check: a second person reviews budget changes above a set amount, or use the QC checklist (session 25).']]}}],
quiz:[['A client approval should be sent over…',['Chat','Email','A call only'],1,'Approvals need a written record.'],['You’ll miss a deadline. When do you tell your lead?',['After the deadline','As soon as you know','Only if asked'],1,'Early warning gives options.'],['In a client call a colleague quotes a wrong number. You…',['Correct them loudly','Note it and raise it with them after, then send the right number','Ignore it'],1,'Fix it without undermining a colleague in front of the client.'],['Starting a chat with just “hi” is…',['Fine','Better replaced by the full question','Required'],1,'Saves a round trip.']],
verify:['Office-specific rules (dress code, working hours, leave, desk policy) come from HR and the etiquette deck; add them there.','Client response-time expectations should be agreed per client with the account lead.'],
footer:'Aristok training, Month 1–3, session 4. Next: session 5, Aristok induction.'})/*END*/

/*PAGE s05-agency-induction|Agency Induction*/({
short:'Session 5',title:'How a performance agency works',
sub:'Who does what, how a brief becomes a live campaign, and the weekly rhythm with clients. Aristok’s own story, values and team structure come from the induction deck; this page gives the working model around them.',
meta:'Month 1–3 plan, session 5. Pair with the leadership induction deck for Aristok-specific culture and values.',
sections:[
{id:'roles',nav:'Who does what',q:'Agency roles',h:'The people behind one account',ans:'<p>An account is run by a small team. Strategy and the client relationship sit with leads; day-to-day buying, checks and reports sit with executives; creative, analytics and tech support several accounts.</p>',
 lab:{type:'pick',title:'Lab: the roles',hint:'Typical agency roles; titles vary',items:[
 {label:'Account lead',sub:'Owns the client relationship',body:'<p>Agrees goals and budgets with the client, sets strategy, signs off major changes, handles escalations.</p>'},
 {label:'Campaign manager / executive',sub:'Runs the accounts daily',body:'<p>Builds and optimises campaigns, does daily checks, pulls data, prepares reports, raises issues early. This is where most trainees start.</p>'},
 {label:'Analytics',sub:'Measurement and insight',body:'<p>Tracking, dashboards, attribution, deeper analysis. Works closely with campaign teams on why numbers moved.</p>'},
 {label:'Creative',sub:'Ads and assets',body:'<p>Statics, videos, copy. Needs a clear brief from the campaign team: objective, audience, message, formats.</p>'},
 {label:'Client',sub:'Brand or business team',body:'<p>Owns the business goal, approves budgets and creatives, shares business data (orders, revenue, leads quality).</p>'},
 {label:'Platforms',sub:'Google, Meta and others',body:'<p>Ad platforms and their account reps: betas, policy help, best-practice reviews. They advise; we decide with the client.</p>'}]}},
{id:'brief',nav:'Brief to live',q:'From brief to live campaign',h:'Seven steps from a client brief to results',ans:'<p>Every campaign follows the same loop: understand the goal, plan, set up tracking, build, launch, optimise, report. Skipping the tracking step is the most expensive mistake.</p>',
 lab:{type:'steps',title:'Lab: life of a campaign',hint:'Click through',steps:[
 ['Brief','Business goal (e.g. 500 bookings a month in Pune), budget, timeline, constraints. Ask what a good lead or order is worth.'],
 ['Plan','Channels, campaign types, budget split, KPIs and targets, creative needs. Shared as a media plan.'],
 ['Tracking','Pixels, tags, MMP, UTMs, conversion actions. Test them before launch (Phase 2 sessions 14 and 18).'],
 ['Build','Campaigns, ad groups or ad sets, audiences, creatives, budgets. QC before going live (session 25).'],
 ['Launch','Go live, then check delivery the same day: spend, impressions, disapprovals.'],
 ['Optimise','Daily checks, weekly changes: bids, budgets, creatives, keywords, audiences.'],
 ['Report','Weekly and monthly reviews: results vs target, what changed, what’s next.']]}},
{id:'rhythm',nav:'Weekly rhythm',q:'Rhythm',h:'Daily, weekly, monthly',ans:'<p>Most accounts run on three cycles. <b>Daily</b>: spend, delivery and anything broken. <b>Weekly</b>: performance review and changes (often a weekly business review, WBR). <b>Monthly</b>: results against plan and next month’s budget (MBR).</p>',
 lab:{type:'table',title:'Lab: what happens when',hint:'Typical cadence',cols:['Cadence','What you check','Output'],rows:[
 ['Daily','Spend vs daily run rate, disapprovals, tracking, sudden drops','Fixes, alerts to your lead'],
 ['Weekly','KPIs vs target by campaign, creative fatigue, search terms, budget shifts','Change log, weekly report or WBR'],
 ['Monthly','Results vs plan, learnings, next month’s split','Monthly review, updated media plan'],
 ['Per change','QC checklist before and after','Change recorded in the tracker']]}},
{id:'culture',nav:'Our culture',q:'Aristok-specific',h:'Aristok’s values and ways of working',ans:'<p>This part is for leadership to fill from the induction deck: Aristok’s story, clients, values, team structure and what good looks like here. Discuss these questions in the session:</p><ul><li>What does Aristok promise its clients?</li><li>What does ownership of an account mean for a new team member?</li><li>How do we raise problems, and to whom?</li><li>How is growth and learning measured (skill checklist, session 11)?</li></ul>'}],
quiz:[['Which step is most expensive to skip?',['Reporting','Tracking setup','Naming'],1,'Without tracking you can’t optimise or prove results.'],['Who usually approves budget changes?',['The client, via the account lead','The platform rep','Anyone in the team'],0,'Budgets are the client’s money.'],['A weekly business review is called…',['WBR','QBR','DRR'],0,'WBR; DRR is daily run rate (Phase 2, session 19).']],
verify:['Role names and the reporting cadence are typical agency practice; adjust to Aristok’s actual team structure.','The culture section deliberately has no invented values; fill it from the leadership deck.'],
footer:'Aristok training, Month 1–3, session 5. Next: session 6, marketing and the digital landscape.'})/*END*/

/*PAGE s06-digital-landscape|Marketing and the Digital Landscape*/({
short:'Session 6',title:'Marketing, and where digital fits',
sub:'What marketing is for, how traditional and digital media differ, and the map of digital channels we buy. The rest of the course goes deep on each channel; this is the map.',
meta:'Month 1–3 plan, session 6.',
sections:[
{id:'basics',nav:'Marketing basics',q:'Marketing in general',h:'Marketing is getting the right offer to the right people, profitably',ans:'<p>The classic frame is the <b>4 Ps</b>: product, price, place (where it’s sold) and promotion. Performance marketing is mostly promotion, but the other three decide how well ads can work: a weak offer or a slow app checkout caps any campaign.</p>',
 lab:{type:'pick',title:'Lab: the 4 Ps for a truck-booking app',hint:'Example business',items:[
 {label:'Product',body:'<p>Book a mini truck or bike delivery in minutes, with live tracking. What problem does it solve better than calling a local driver?</p>'},
 {label:'Price',body:'<p>Transparent fares, first-order offers. Price changes move CPA more than most bid changes.</p>'},
 {label:'Place',body:'<p>Available in specific cities, on Android and iOS. Ads must match where the service actually works.</p>'},
 {label:'Promotion',body:'<p>Search, Meta, YouTube, app campaigns, offline. This is where our team works.</p>'}]}},
{id:'tvd',nav:'Traditional vs digital',q:'Traditional vs digital',h:'What changes when media goes digital',ans:'<p>Traditional media (TV, print, radio, outdoor) buys broad reach with limited measurement. Digital lets you target, measure each click and conversion, change ads daily and pay per result. The two work together: TV often lifts branded search.</p>',
 labs:[{type:'table',title:'Lab: side by side',hint:'Generalisations; large brands use both',cols:['','Traditional','Digital'],rows:[['Targeting','Broad: region, channel, time slot','People by intent, interest, behaviour, location'],['Measurement','Estimated reach, surveys','Clicks, conversions, revenue per campaign'],['Speed of change','Weeks','Same day'],['Buying','Fixed rates, negotiated','Auctions, often pay per click or result'],['Minimum spend','Usually high','Can start small']]},
 {type:'sort',title:'Lab: sort the channels',hint:'Two boxes',buckets:['Traditional','Digital'],items:[['Newspaper ad',0],['Google Search ads',1],['Billboard on a highway',0],['Instagram Reels ad',1],['Radio spot',0],['YouTube ad on a smart TV',1,'Digital, even on a TV screen.'],['Cinema ad',0],['Ad in a mobile game',1]]}]},
{id:'map',nav:'Digital map',q:'Landscape of digital',h:'The digital channels we buy',ans:'<p>Digital channels differ by <b>intent</b>: in search, people tell you what they want; in social and video, you reach them while they’re doing something else. Most plans combine intent channels (capture demand) with discovery channels (create it).</p>',
 lab:{type:'pick',title:'Lab: channel map',hint:'Click a channel',layout:'chips',items:[
 {label:'Search',body:'<p><b>Intent: high.</b> Google Search, Bing. Text ads on keywords. Captures existing demand. Sessions 12–14.</p>'},
 {label:'Social',body:'<p><b>Intent: low to medium.</b> Meta (Facebook, Instagram), LinkedIn, others. Interest and lookalike targeting, strong creative. Sessions 19–24.</p>'},
 {label:'Video',body:'<p><b>Intent: low.</b> YouTube, connected TV. Awareness and consideration; Demand Gen for action. Phase 2 session 10.</p>'},
 {label:'Shopping and Pmax',body:'<p><b>Intent: high.</b> Product ads from a feed; Performance Max across Google channels. Session 15.</p>'},
 {label:'App campaigns',body:'<p>Google App campaigns (UAC) across Search, Play, YouTube, Display. Sessions 16–17.</p>'},
 {label:'Display and programmatic',body:'<p>Banners across sites and apps, bought through Google or other platforms. Reach and retargeting.</p>'},
 {label:'Marketplaces / retail media',body:'<p>Ads inside Amazon, Flipkart and similar. Close to the purchase.</p>'},
 {label:'SEO',body:'<p>Organic search. Not paid, but affects paid: brand searches and landing pages.</p>'},
 {label:'Email, SMS, WhatsApp, CRM',body:'<p>Owned channels to existing users. Cheap reach, needs consent and data.</p>'},
 {label:'Influencer and affiliate',body:'<p>Creators and partners, paid per post or per sale.</p>'}]}},
{id:'poe',nav:'Paid, owned, earned',q:'Paid, owned, earned',h:'Who controls the media?',ans:'<p><b>Paid</b>: you pay for the placement (ads). <b>Owned</b>: you control it (website, app, email list, social pages). <b>Earned</b>: others give it to you (reviews, press, shares).</p>',
 lab:{type:'sort',title:'Lab: sort them',hint:'Three boxes',buckets:['Paid','Owned','Earned'],items:[['Google Search ad',0],['Brand’s website',1],['Customer review on Play Store',2],['Instagram post on the brand’s page',1],['News article about the brand',2],['Boosted Instagram post',0,'Boosting turns an owned post into paid media.'],['WhatsApp message to opted-in users',1],['A creator’s unpaid video about the app',2]]}}],
quiz:[['Which channel captures existing demand best?',['Search','Display','Billboard'],0,'People search for what they already want.'],['A boosted post is…',['Owned','Paid','Earned'],1,'You paid to show it.'],['Which of the 4 Ps covers app availability by city?',['Product','Place','Price'],1,'Place is where it’s available.'],['Key advantage of digital over traditional?',['Cheaper always','Measurable and changeable daily','No creative needed'],1,'Measurement and speed.']],
verify:['Market-size or ad-spend figures are left out on purpose; use a current industry report (with source) if you add any.'],
footer:'Aristok training, Month 1–3, session 6. Next: session 7, basic metrics and auctions.'})/*END*/

/*PAGE s07-metrics-and-auctions|Metrics, Campaign Types and Auctions*/({
short:'Session 7',title:'The numbers we live by, and how ad auctions work',
sub:'Campaign types on Google and Meta, campaign objectives, how the auction decides who shows and what they pay, and every metric from CTR to ROAS. Type your own numbers into the calculator.',
meta:'Month 1–3 plan, session 7. Material: Session 7 PPT.',
sections:[
{id:'types',nav:'Campaign types',q:'Types of campaigns on Google and Meta',h:'Campaign types, and what each is for',ans:'<p><b>Google</b> organises by where ads run and how they’re built: Search, Performance Max, Shopping, Demand Gen, Video, App, Display. <b>Meta</b> organises by objective: you pick what you want, and Meta chooses placements across Facebook, Instagram, Messenger and Audience Network.</p>',
 labs:[{type:'pick',title:'Lab: Google campaign types',hint:'Click one',layout:'chips',items:[
 {label:'Search',body:'<p>Text ads on Google Search for chosen keywords. High intent. Sessions 12–14.</p>'},
 {label:'Performance Max',body:'<p>One campaign across Search, YouTube, Display, Discover, Gmail, Maps, driven by a conversion goal and assets. Session 15.</p>'},
 {label:'Shopping',body:'<p>Product ads from a Merchant Center feed. Session 15.</p>'},
 {label:'Demand Gen',body:'<p>Visual ads on YouTube, Discover, Gmail (and optionally Display) to create demand. Session 18.</p>'},
 {label:'Video',body:'<p>YouTube for reach and views. Phase 2, session 10.</p>'},
 {label:'App',body:'<p>Installs and in-app actions across Google. Sessions 16–17.</p>'},
 {label:'Display',body:'<p>Banners across the Google Display Network; retargeting. Phase 2, session 5.</p>'}]},
 {type:'pick',title:'Lab: Meta campaign objectives',hint:'Six objectives',layout:'chips',items:[
 {label:'Awareness',body:'<p>Reach as many relevant people as possible; ad recall. Pay mostly by impressions.</p>'},
 {label:'Traffic',body:'<p>Clicks or landing page views to a site, app, or chat.</p>'},
 {label:'Engagement',body:'<p>Post engagement, video views, messages, event responses.</p>'},
 {label:'Leads',body:'<p>Instant forms, website leads, calls or chats. Session 24.</p>'},
 {label:'App promotion',body:'<p>Installs and in-app events.</p>'},
 {label:'Sales',body:'<p>Purchases or other conversions on the site or app; catalog ads; Advantage+ sales. Session 23.</p>'}]}]},
{id:'auction',nav:'Auction',q:'How media buying and the auction work',h:'Highest bid doesn’t always win',ans:'<p>Most digital ads are sold in an <b>auction</b> each time an ad can show. Google ranks ads by <b>Ad Rank</b>: your bid combined with ad quality (expected CTR, ad relevance, landing page experience) and context. You usually pay just enough to beat the ad below you. Meta similarly combines <b>bid × estimated action rate + ad quality</b>.</p>',
 lab:{type:'calc',title:'Lab: a simplified Google auction',hint:'Classic teaching model: Ad Rank = bid × Quality Score',inputs:[
 {k:'b1',label:'Your max CPC (₹)',v:40},{k:'q1',label:'Your Quality Score (1–10)',v:8,min:1},
 {k:'b2',label:'Rival B max CPC',v:60},{k:'q2',label:'Rival B Quality Score',v:4,min:1},
 {k:'b3',label:'Rival C max CPC',v:30},{k:'q3',label:'Rival C Quality Score',v:6,min:1}],
 out:v=>{const a=[['You',v.b1,v.q1],['Rival B',v.b2,v.q2],['Rival C',v.b3,v.q3]].map(x=>({n:x[0],b:x[1],q:x[2],r:x[1]*x[2]})).sort((x,y)=>y.r-x.r);
  a.forEach((x,i)=>{x.cpc=i<a.length-1?Math.min(x.b,a[i+1].r/x.q+0.01):null});const mx=a[0].r||1;
  return `<div class="bars">${a.map((x,i)=>`<div class="br ${x.n=='You'?'hi':''}"><span>${i+1}. ${x.n}</span><div class="tr"><i style="width:${x.r/mx*100}%"></i></div><span class="v">Rank ${U.fmt(x.r)}</span></div>`).join('')}</div>
  <div class="tw"><table><tr><th>Position</th><th>Advertiser</th><th class="n">Max CPC</th><th class="n">Pays (approx.)</th></tr>${a.map((x,i)=>`<tr class="${x.n=='You'?'hit':''}"><td>${i+1}</td><td>${x.n}</td><td class="n">₹${x.b}</td><td class="n">${x.cpc==null?'reserve price':'₹'+x.cpc.toFixed(2)}</td></tr>`).join('')}</table></div>
  <p class="note">Price paid ≈ (Ad Rank of the ad below ÷ your Quality Score) + ₹0.01. A better Quality Score lets you win a higher spot <b>and</b> pay less. Real auctions add more factors, so treat this as the idea, not a formula Google publishes.</p>`}}},
{id:'metrics',nav:'Metric calculator',q:'Media metrics and business metrics',h:'Every metric, from your own numbers',ans:'<p><b>Media metrics</b> describe the ads: impressions, clicks, cost, CTR, CPM, CPC, CVR. <b>Business metrics</b> describe results the client pays for: CPL, CPI, CPR, CPO, ROAS, AOV. Optimise media metrics only in service of business metrics.</p>',
 lab:{type:'calc',title:'Lab: metric calculator',hint:'Change any input',inputs:[
 {k:'imp',label:'Impressions',v:250000},{k:'clk',label:'Clicks',v:5000},{k:'cost',label:'Cost (₹)',v:150000},{k:'conv',label:'Conversions',v:400},
 {k:'leads',label:'Leads',v:400},{k:'inst',label:'Installs',v:900},{k:'reg',label:'Registrations',v:600},{k:'ord',label:'Orders',v:120},{k:'rev',label:'Revenue (₹)',v:480000}],
 out:v=>{const m=[['CTR',U.pct(v.clk/v.imp,2),'Clicks ÷ impressions'],['CPM',U.inr(v.cost/v.imp*1000),'Cost ÷ impressions × 1,000'],['CPC',U.inr(v.cost/v.clk),'Cost ÷ clicks'],['CVR',U.pct(v.conv/v.clk,2),'Conversions ÷ clicks'],['CPL',U.inr(v.cost/v.leads),'Cost ÷ leads'],['CPI',U.inr(v.cost/v.inst),'Cost ÷ installs'],['CPR',U.inr(v.cost/v.reg),'Cost ÷ registrations (Meta also uses “cost per result”)'],['CPO',U.inr(v.cost/v.ord),'Cost ÷ orders'],['ROAS',(v.rev/v.cost).toFixed(2)+'×','Revenue ÷ cost'],['AOV',U.inr(v.rev/v.ord),'Revenue ÷ orders']];
  return `<div class="kv">${m.map((x,i)=>`<div class="${i>3?'hi':''}"><div class="l">${x[0]}</div><div class="n">${x[1]}</div><div class="x">${x[2]}</div></div>`).join('')}</div><p class="fine">First four are media metrics; outlined ones are business metrics.</p>`}}},
{id:'sortm',nav:'Media or business?',q:'Practice',h:'Media metric or business metric?',ans:'<p>A useful test: would the client’s finance team care about it directly? If yes, it’s a business metric.</p>',
 lab:{type:'sort',title:'Lab: sort the metrics',hint:'Two boxes',buckets:['Media metric','Business metric'],items:[['CTR',0],['ROAS',1],['CPM',0],['Cost per order',1],['Impressions',0],['AOV',1],['CPC',0],['CPL',1],['Conversion rate (CVR)',0,'Describes the funnel step from click to conversion; it feeds business metrics but isn’t one itself.']]}}],
quiz:[['CTR is…',['Clicks ÷ impressions','Cost ÷ clicks','Conversions ÷ clicks'],0,'Click-through rate.'],['₹1,00,000 spend and ₹3,50,000 revenue. ROAS?',['0.29×','3.5×','350'],1,'Revenue ÷ cost.'],['Why can a lower bid win a higher position on Google?',['Random','Higher ad quality raises Ad Rank','Older accounts win'],1,'Ad Rank combines bid and quality.'],['Meta objectives are chosen at the…',['Ad level','Campaign level','Account level'],1,'Campaign level.'],['CPM of ₹150 means…',['₹150 per click','₹150 per 1,000 impressions','₹150 per lead'],1,'Cost per mille.']],
verify:['Ad Rank and the CPC formula are the standard simplified teaching model; Google doesn’t publish its exact formula.','Meta’s six objectives are Awareness, Traffic, Engagement, Leads, App promotion and Sales (as of this writing).'],
footer:'Aristok training, Month 1–3, session 7. Next: session 8, funnels and traffic sources.'})/*END*/

/*PAGE s08-funnels-and-sources|Funnels and Traffic Sources*/({
short:'Session 8',title:'Funnels, audiences and where traffic comes from',
sub:'Top, middle and bottom of funnel; acquisition, remarketing and retargeting; paid, organic and direct; and how analytics labels every visit with a source and a medium.',
meta:'Month 1–3 plan, session 8. Material: Session 8 PPT.',
sections:[
{id:'funnel',nav:'TOF / MOF / BOF',q:'Funnel definitions',h:'Top, middle and bottom of funnel',ans:'<p><b>TOF</b> (top): people who don’t know you yet; goal is awareness, judged on reach and cost per view. <b>MOF</b> (middle): people considering; goal is engagement and visits. <b>BOF</b> (bottom): people ready to act; goal is conversions, judged on CPA or ROAS. Judge each stage on its own metric.</p>',
 lab:{type:'sort',title:'Lab: place each campaign in the funnel',hint:'Three boxes',buckets:['TOF','MOF','BOF'],items:[['YouTube video to new audiences in Pune',0],['Brand search campaign',2,'People searching your brand are ready to act.'],['Retargeting cart abandoners on Meta',2],['Demand Gen to people interested in moving house',0],['Meta traffic campaign to a blog comparing movers',1],['Generic search “packers and movers near me”',2,'High intent, even though they don’t know your brand yet.'],['Reels engagement campaign',0],['Remarketing to app users who searched but didn’t book',2]]}},
{id:'arr',nav:'Acquisition vs re-',q:'Acquisition vs remarketing vs retargeting',h:'New people, or people who already know you?',ans:'<p><b>Acquisition</b> finds new users. <b>Retargeting</b> reaches people who visited or engaged but didn’t convert, usually through tags and pixels. <b>Remarketing</b> re-engages existing customers or leads, often from your own data (emails, phone numbers, app users). Google uses “remarketing” for both; the Phase 2 retargeting lab goes deeper.</p>',
 lab:{type:'sort',title:'Lab: sort the audiences',hint:'Three boxes',buckets:['Acquisition','Retargeting','Remarketing'],items:[['Lookalike of past customers',0,'New people who resemble customers.'],['Visited pricing page, didn’t book',1],['Customers who booked 6+ months ago',2],['Interest: moving house',0],['App users inactive for 30 days',2],['Added to cart, didn’t buy',1],['Uploaded email list of past leads',2],['Broad targeting with no audience',0]]}},
{id:'pod',nav:'Paid, organic, direct',q:'Paid vs organic vs direct',h:'How did the visitor arrive?',ans:'<p><b>Paid</b>: from an ad you paid for. <b>Organic</b>: from unpaid search results or social posts. <b>Direct</b>: typed the URL, used a bookmark, or analytics couldn’t tell where they came from (some apps and untagged links show up as direct).</p>',
 lab:{type:'sort',title:'Lab: sort the visits',hint:'Three boxes',buckets:['Paid','Organic','Direct'],items:[['Clicked a Google Search ad',0],['Clicked the brand’s unpaid Google listing',1],['Typed the website address',2],['Clicked an Instagram ad',0],['Clicked a link in a WhatsApp chat with no UTM',2,'Messaging apps often pass no referrer, so it lands in direct.'],['Clicked a link in the brand’s organic Instagram bio',1,'Unpaid social.'],['Used a browser bookmark',2],['Clicked a YouTube ad',0]]}},
{id:'sm',nav:'Source / medium',q:'Source vs medium',h:'Source is where; medium is how',ans:'<p>Analytics tools like GA4 label every session with a <b>source</b> (the site or platform: google, facebook, newsletter) and a <b>medium</b> (the type: cpc, organic, referral, email, paid_social). Paid campaigns set them with auto-tagging (Google) or UTM parameters. Pick a scenario to see the label.</p>',
 lab:{type:'pick',title:'Lab: what GA4 records',hint:'Typical labels',items:[
 {label:'Google Search ad (auto-tagging on)',body:'<p><b>google / cpc</b></p><p>Auto-tagging adds a GCLID so GA4 knows it’s paid Google.</p>'},
 {label:'Google organic result',body:'<p><b>google / organic</b></p>'},
 {label:'Meta ad with UTMs',body:'<p>Whatever the UTMs say, e.g. <b>facebook / paid_social</b> from <code>utm_source=facebook&utm_medium=paid_social</code>.</p><p>Without UTMs it may show as a referral from facebook.com, or as direct from the Instagram app.</p>'},
 {label:'Email newsletter link',body:'<p><b>newsletter / email</b> if tagged with <code>utm_source=newsletter&utm_medium=email</code>.</p>'},
 {label:'Link on a partner blog',body:'<p><b>partnerblog.com / referral</b></p>'},
 {label:'Typed URL or bookmark',body:'<p><b>(direct) / (none)</b></p>'}]}}],
quiz:[['Brand search is usually…',['TOF','MOF','BOF'],2,'High intent.'],['Retargeting targets…',['New people','People who visited but didn’t convert','Only existing customers'],1,'Pixels and tags build the lists.'],['A WhatsApp link without UTMs often shows as…',['Paid','Direct','Organic'],1,'No referrer is passed.'],['In “google / cpc”, cpc is the…',['Source','Medium','Campaign'],1,'Medium is the type of traffic.'],['Judge a TOF video campaign mainly on…',['ROAS','Reach and cost per view','Cost per order'],1,'Each stage has its own job.']],
verify:['Retargeting vs remarketing is an informal industry distinction; Google uses “remarketing” for both.','Exact GA4 source/medium labels depend on tagging and the default channel group rules.'],
footer:'Aristok training, Month 1–3, session 8. Next: sessions 9–10, the 5 A’s.'})/*END*/
