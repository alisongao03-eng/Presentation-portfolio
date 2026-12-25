const $=id=>document.getElementById(id);
let zh=new URLSearchParams(location.search).get('lang')==='zh';
const t=(a,b)=>zh?b:a;
const dots=(n,c='')=>'<div aria-hidden="true" class="dots '+c+'">'+'<span></span>'.repeat(n)+'</div>';
const viz=(n,title,graph='',note='')=>'<div class="viz"><strong>'+n+'</strong><p>'+title+'</p>'+graph+(note?'<small>'+note+'</small>':'')+'</div>';
const points=items=>'<ul class="cv-points">'+items.map(item=>'<li>'+item+'</li>').join('')+'</ul>';
const role=(date,title,items)=>'<div class="role"><b>'+date+'</b><h4>'+title+'</h4>'+points(items.slice(0,3))+
  (items.length>3?'<details><summary>'+t('More responsibilities','其他職責')+'</summary>'+points(items.slice(3))+'</details>':'')+'</div>';
const pair=(...items)=>'<div class="pair">'+items.join('')+'</div>';
const project=!!$('untob'), aliases=['untob','languages','strategy'];
function redirect(){if(!project&&aliases.includes(location.hash.slice(1)))location.replace('projects.html'+location.search+location.hash)}
redirect();
function render(){
document.documentElement.lang=zh?'zh-Hant':'en';
document.querySelectorAll('[data-zh]').forEach(e=>{e.dataset.original??=e.innerHTML;e.innerHTML=t(e.dataset.original,e.dataset.zh)});
$('lang').textContent=t('中文','EN');
document.querySelectorAll('.home').forEach(a=>a.href=zh?'./#zh':'./');
$('portfolio').href=zh?'./?lang=zh#work':'./#work';
const q=zh?'?lang=zh':'';
document.querySelector('.cv').href='career.html'+q;
document.querySelector('.pro').href='projects.html'+q;
document.querySelector('.work').href=$('portfolio').href='./'+q+'#work';
if(project){brief(zh?0:2);$('deck').href='https://alisongao03-eng.github.io/Presentation-portfolio/aideck'+(zh?'-zh':'')+'.html';return}
const orgs=[
['ef','2010 – 2018','EF Education First',t('China · Commercial leadership','中國 · 團隊管理'),
role('02/2010 – 06/2018',t('Course Consultant Supervisor & Regional Trainer','課程顧問主管及區域培訓師'),[
  t('Led a team of five consultants and onboarded new hires across the region. Hit 130–150% of target, consistently.','帶領五名課程顧問，為區內新入職同事提供培訓，持續達到績效目標的 130–150%。')
]),
viz('130–150%',t('of my performance targets achieved','個人績效目標達成率'),'<div class="range"><b><span>'+t('100% target','100% 目標')+'</span></b></div><div class="axis"><span>0%</span><span>130–150%</span></div>',t('Terracotta marks my reported range, equivalent to 30–50% above target.','陶土紅色表示達成率區間，相當於超出目標 30% 至 50%。'))+
viz('5',t('consultants on my team','名直屬團隊顧問'),'<div class="team" aria-hidden="true">'+'<svg viewBox="0 0 40 45"><circle cx="20" cy="10" r="9"/><path d="M3 43V36Q3 22 20 22Q37 22 37 36V43Z"/></svg>'.repeat(5)+'</div>',t('The centre grew to around 1,500 students during this period. That figure describes the whole centre.','同期中心的學員總數增至約 1,500 人，此數字為整個中心的規模。'))],
['air','2018 – 2020','Alison’s Homestay',t('Entrepreneurship · Independent venture','創業 · 獨立經營'),
role('2018 – 2020',t('Founder & Host','創辦人及民宿主人'),[
  t('Built a five-property business from scratch: about RMB 100,000 in monthly gross revenue at roughly 80% occupancy. Owned pricing, bookings, guest communication and daily operations. Earned Airbnb Superhost status.','獨立經營五套 Airbnb 民宿，每月營業額約人民幣 10 萬元，入住率約 80%。負責定價、預訂、賓客溝通及日常服務，獲評為 Airbnb 星級旅居主人。')
]),
'<div class="venture"><small>'+t('INDEPENDENT HOST ON','民宿營運平台')+'</small><img src="img/air.png" alt=""><h3>Airbnb</h3><p>'+t('My own venture, from listing to check-in.','從刊登房源到接待入住，親自經營。')+'</p></div>'],
['bsg','2019 – 2021','Nord Anglia Education',t('Admissions & marketing','諾德安達教育集團 · 招生及市場推廣'),
'<p class="school">The British School of Guangzhou (BSG)</p>'+
role('09/2019 – 01/2021',t('Admissions and Marketing Event Manager','招生及市場活動經理'),[
  t('Guided families from 50+ countries through admissions and onboarding. Created the admissions materials and ran school events across teams.','協助來自逾 50 個國家的家庭辦理入學及適應校園生活，製作招生資料，並與各團隊合辦學校活動。')
]),
viz('50+',t('countries represented in the parent community I served','個國家，構成我服務的家長社群'),dots(50,'countries'),t('Each dot represents one of the first 50 countries. This is the reach of the school community, not an enrolment count.','每點代表一個國家，圖示首 50 個。此數字表示家庭背景的多元程度，並非招生人數。'))],
['gz','2021 – 2023',t('The Hong Kong University of Science and Technology (Guangzhou)','香港科技大學（廣州）'),t('Founding team · Graduate education','創校團隊 · 研究生教育'),
role('02/2021 – 11/2023',t('Assistant Manager, Graduate School','研究生院助理經理'),[
  t('Joined the founding Graduate School Office before the university was formally approved. Wrote the academic regulations, student handbooks and funding guidelines for the new school.','在大學正式獲批前加入研究生院創始團隊，為新校起草學術規章、學生手冊及資助指引。'),
  t('Coordinated the school-level Postgraduate Committee and managed funding records for about 2,000 research postgraduates.','統籌研究生委員會工作，管理約 2,000 名研究式研究生的資助紀錄。')
]),
viz('≈2,000',t('research postgraduate students covered by the funding records I oversaw','名研究生的獎助學金資料由我統籌管理'),dots(100),t('One dot represents about 20 students. The total describes records under my care, not direct reports.','每點約代表 20 名學生。數字指所管理資料的覆蓋範圍，並非直屬人數。'))],
['cu','2023 – '+t('Present','至今'),t('The Chinese University of Hong Kong','香港中文大學'),t('Executive Officer II · Three offices','二級行政主任 · 三個辦公室'),
'<div class="mentor">'+t('I report directly to ','我目前直接向香港中文大學副校長（教育）')+'<a target="_blank" rel="noopener" href="https://www.cuhk.edu.hk/en/about/leadership/university-officers-and-senior-staff/irwin-king/">'+t('Professor Irwin King','Irwin King 教授')+'</a>'+t(', Pro-Vice-Chancellor / Vice-President (Education). His ','匯報。他的')+'<a target="_blank" rel="noopener" href="https://www.cse.cuhk.edu.hk/people/faculty/irwin-king/">'+t('AI research','人工智能研究')+'</a>'+t(' spans trustworthy AI, machine learning, social computing, natural language processing, graph neural networks and recommender systems.','涵蓋可信賴人工智能、機器學習、社交計算、自然語言處理、圖神經網絡及推薦系統。')+'</div>'+
role('07/2025 – '+t('Present','至今'),t('Intelligent Assistant to the Pro-Vice-Chancellor (Education)','副校長（教育）智能助理'),[
  t('Run the Vice-President’s office solo. Triage incoming requests, protect time for strategic work and drive responses across academic and administrative teams.','作為副校長辦公室唯一的行政人員，負責評估各項邀請和工作要求，為策略工作預留時間，協調學術及行政團隊的回覆。'),
  t('Principal drafter of the university’s 2026–2030 AI strategic plan. Benchmarked 23 universities, distilled faculty feedback and built the decision brief for the Vice-Chancellor and Provost.','主筆撰寫大學 2026–2030 年人工智能策略計劃，對標 23 所大學，整合學院意見，為校長及常務副校長準備決策簡報。'),
  t('Stress-tested a unit budget before executive sign-off. Flagged an aggressive revenue-growth assumption and a mismatch between two financial papers, and recommended holding endorsement until both were explained.','在管理層簽署前審閱一份部門預算，指出收入增長假設過於進取，以及兩份財務文件數字不一致，建議待釐清後才予以支持。'),
  t('Mapped 37 strategic-plan actions to evidence for the Vice-President’s annual review, separating verified results from claims still awaiting confirmation.','為副校長的年度工作回顧，將 37 項策略計劃行動逐一對應佐證資料，區分已核實的成果與尚待確認的說法。'),
  t('Delivered end-to-end support for nearly 25 executive trips in a single year: invitations, schedules, background research and speaking materials. Host visiting delegations and brief the Vice-President ahead of meetings.','一年內全程支援近 25 次高層出訪，統籌邀請、行程、背景研究及演講材料，並接待訪問團，在會前向副校長簡報。'),
  t('Use Claude and Perplexity to structure research and compare policy language. Verify findings against original sources and flag open questions before recommendations reach senior leaders.','運用 Claude 和 Perplexity 整理研究資料及比較政策措辭，逐一核對原始來源，標明尚待釐清的問題，再向管理層提出建議。'),
  t('Led a policy rewrite across five administrative offices. Built a five-document decision pack with a one-page list of nine open issues and every edit traced to the meeting that prompted it.','主導涉及五個行政部門的政策重寫工作，建立一套五份文件的決策資料，以一頁列出九項待決事項，每項修改均註明所依據的會議。'),
  t('Research and write keynotes, slides, interview scripts and Q&A briefs for the Vice-President, tailoring the same research for university leaders, conference audiences and the media.','為副校長研究及撰寫主題演講、簡報、訪問稿和問答資料，按大學管理層、會議聽眾及傳媒的需要調整內容。'),
  t('Built the Vice-President’s LinkedIn presence with event posts and AI-assisted videos, turning long-form talks into short pieces for a public audience.','透過活動帖文及人工智能輔助製作的影片，經營副校長的 LinkedIn 專頁，將長篇演講改編成面向公眾的短篇內容。'),
  t('Drafted the brief for a university AI education framework, from pre-university to lifelong learning.','起草涵蓋大學先修至終身學習的人工智能教育框架簡報。'),
  t('Designed the governance model for a new Senate-level AI education committee: remit, reporting line and transition plan, with Senate review targeted for 2027.','設計新設教務會層面人工智能教育委員會的管治架構，包括職權範圍、匯報關係及過渡安排，目標於 2027 年提交教務會審議。'),
  t('Drafted the concept paper for a joint dual-degree programme with a leading mainland university, targeting a first intake in 2028.','起草與一所內地頂尖大學合辦雙學位課程的概念文件，目標於 2028 年首次招生。'),
  t('Coordinated AI planning meetings, captured decisions and merged faculty input into a single consultation draft.','統籌人工智能規劃會議，記錄決議，將各學院意見整合為諮詢稿。'),
  t('Reviewed the university’s annual submission to its government funding body on the Vice-President’s behalf, narrowing 13 comments to the three that mattered.','代表副校長審閱大學向政府資助機構提交的年度報告，將 13 項意見精簡為最關鍵的三項。')
])+
role('07/2024 – 07/2025',t('Provost’s Office','常務副校長辦公室'),[
  t('Reviewed faculty proposals for policy compliance, coordinated senior management meetings and followed through on open actions with academic and central offices.','審閱學院建議是否符合大學政策，統籌管理層會議，並與學術及中央行政部門跟進待辦事項。'),
  t('Managed the Provost’s calendar, travel and meeting briefs, pulling materials together across departments.','管理常務副校長的日程及出訪安排，準備會議簡報，協調各部門提交材料。')
])+
role('11/2023 – 07/2024',t('MBA Programmes Office, CUHK Business School','中大商學院工商管理碩士課程辦公室'),[
  t('Coordinated student exchange, registration and alumni events. Took on mainland China recruitment and admissions in April 2024.','統籌學生交流、註冊及校友活動，自 2024 年 4 月起兼負中國內地招生及錄取工作。')
])+
'<div class="links"><a href="projects.html'+q+'#untob">'+t('University name and logo policy','校名、標識及職銜政策')+' ↗</a><a href="projects.html'+q+'#strategy">'+t('AI strategy','AI 策略')+' ↗</a><a href="projects.html'+q+'#languages">'+t('Trilingual briefing','三語簡報')+' ↗</a></div>',
viz('23',t('universities benchmarked for the AI strategy','所大學納入 AI 策略對標研究'),dots(23,'schools')+'<div class="flow">'+t('Research → Faculty input → Decision brief','對標研究 → 學院諮詢 → 決策簡報')+'</div>',t('Each square represents one university. I compared approaches, then integrated faculty feedback into the draft.','每格代表一所大學。我比較不同做法，再將學院意見整合至草稿。'))+
pair(viz('5',t('offices consulted','個行政部門'),'',t('I reconciled their comments in one policy rewrite.','整合各部門意見，重寫同一份政策。')),viz(t('Nearly 25','近 25 次'),t('executive trips in one year','一年內支援的高層出訪'),'',t('I coordinated logistics, briefing packs and speaking materials.','我統籌行程、背景簡報及演講材料。')))]
];
orgs.reverse();
const labels=['CUHK','HKUST (GZ)','Nord Anglia','Alison’s Homestay','EF Education First'];
const entries=orgs.map(([id,date],n)=>[id,date,labels[n]]).concat([['education','2010 / 2024',t('Education','學歷')]]);
$('strip').innerHTML=entries.map(([id,date,name])=>'<a href="#'+id+'"><b>'+name+'</b><span>'+date+'</span></a>').join('');
$('picker').innerHTML=entries.map(([id,date,name])=>'<option value="'+id+'">'+name+' · '+date+'</option>').join('');
$('picker').onchange=()=>location.hash=$('picker').value;
$('journey').innerHTML=orgs.map(([id,date,name,label,body,charts],n)=>{
const file=id==='bsg'?'nord.png':id==='cu'?'cu.svg':id+'.png';
const metrics=[
[['23',t('universities compared','所大學對標')],['5',t('offices consulted','個部門參與諮詢')],[t('Nearly 25','近 25'),t('executive trips in a year','次年度高層出訪')]],
[['≈2,000',t('research students covered by funding records','名研究生的資助資料')]],
[['50+',t('countries in the parent community','個國家的家長')]],
[['5',t('listings at peak','高峰期房源')],['≈80%',t('average occupancy','平均入住率')],[t('≈ RMB 100K','約 10 萬元'),t('monthly revenue','月營業額（人民幣）')]],
[['130–150%',t('of target achieved','目標達成率')],['5',t('consultants led','人團隊')]]
][n];
return '<article class="chapter" id="'+id+'"><div class="identity"><div><small>'+date+' &nbsp; / &nbsp; '+label+'</small><h2>'+name+'</h2></div><img class="mark '+id+'" src="img/'+file+'" alt="'+(id==='air'?'Airbnb':name)+'"></div>'+
(metrics.length?'<div class="measures">'+metrics.map(([x,y])=>'<div><strong>'+x+'</strong><span>'+y+'</span></div>').join('')+'</div>':'')+
'<div class="story">'+body+'</div>'+(id==='air'?'<div class="links"><a href="projects.html'+q+'#homestay">'+t('Explore the homestay venture','查看民宿創業案例')+' ↗</a></div>':metrics.length?'<details><summary>'+t('See the figures','查看成果圖表')+'</summary><div class="extra">'+charts+'</div></details>':'')+'</article>'
}).join('');
update();
}
function update(){
if(project)return;
const list=[...document.querySelectorAll('#strip a')];
let active=list.filter(a=>$(a.hash.slice(1)).getBoundingClientRect().top<Math.max(130,innerHeight*.26)).pop()||list[0];
if(scrollY+innerHeight>=document.documentElement.scrollHeight-4)active=list.at(-1);
list.forEach(a=>a.setAttribute('aria-current',a===active?'location':'false'));
$('picker').value=active.hash.slice(1);
}
window.addEventListener('scroll',update,{passive:true});
window.addEventListener('hashchange',redirect);
$('lang').onclick=()=>{zh=!zh;history.replaceState(null,'',location.pathname+(zh?'?lang=zh':'')+location.hash);render()};
function brief(index){
const [lang,title,copy]=[
['yue-Hant','香港團隊早會','我哋先用公開資料試兩個星期，唔好放客戶資料入去。每份 AI 寫嘅摘要都要搵同事核對。兩星期後，大家一齊睇吓慳咗幾多時間、改咗幾多處，再決定擴唔擴大試用。'],
['zh-Hans','给 CEO 的决策建议','建议先批准两周试点，只用公开资料，不接入客户数据。团队会逐份核对 AI 生成的摘要。两周后，我会汇报节省的时间和需要更正的次数，供您决定是否扩大试点。'],
['en','Brief for the global team','For the next two weeks, test the AI assistant on public documents only. Keep client data out of the pilot. Have a colleague check every summary and log time saved and corrections made. We’ll review both measures before deciding whether to expand.']
][index];
document.querySelectorAll('.switch button').forEach((b,i)=>{b.setAttribute('aria-pressed',i===index);b.onclick=()=>brief(i)});
$('sample').lang=lang;$('sample').innerHTML='<h3>'+title+'</h3><p>'+copy+'</p>';
}
render();
if(location.hash&&$(location.hash.slice(1)))requestAnimationFrame(()=>$(location.hash.slice(1)).scrollIntoView({behavior:'instant'}));
