const el=id=>document.getElementById(id),base='https://alisongao03-eng.github.io/Presentation-portfolio/';
let zh=location.hash==='#zh'||new URLSearchParams(location.search).get('lang')==='zh',page=0,images=[];
const t=(en,cn)=>zh?cn:en;
const works=[
['07','The New Scientific Revolution','科學新革命','Keynote design','主題演講設計','science',
'How do you open a talk about AI without showing another robot? I used the visual language of a Renaissance manuscript to connect today’s research tools with an earlier shift in how people made discoveries.',
'如何不用機械人圖像來開啟一場 AI 演講？我借用文藝復興時期的手稿風格，將今天的研究工具與歷史上科學探索方式的轉變連起來。'],
['01','Governance in the Age of AI','AI 時代的治理','Executive communications','高層傳播','governance',
'For a leadership audience, I framed the talk around responsibility. The opening pairs a city at night with a simple question for institutions: when AI informs a decision, who answers for it?',
'面對決策者，我把責任放在演講的中心。城市夜景配上一個問題：當 AI 參與決策，誰應為結果負責？'],
['05','A Lifetime with Algorithms','與算法同行','Visual storytelling','視覺敘事','',
'A career in algorithms could easily become a list of dates. I chose a single flowing illustration for the cover, giving a personal reflection on AI a warmer opening than a technical diagram would.',
'演算法研究生涯很容易寫成一串年份。我選用流動的彩色插畫作為封面，讓這份個人回顧比技術圖表多一點溫度。'],
['pages','The Education Promise','教育的承諾','AI strategy · 5 slides','AI 策略 · 五頁選讀','education',
'I organised this excerpt around the student journey. It moves from what graduates should be able to do to the programmes and support they need at different stages. Use the arrows to explore all five slides.',
'我以學生的成長歷程整理這五頁簡報，先說明畢業生應具備的能力，再展示不同階段需要的課程與支援。按箭嘴逐頁閱讀。'],
['08','Dare to Fail, Dare to Dream','敢於失敗，敢於追夢','Student engagement','學生交流','students',
'For a student audience, I wanted the first image to leave room for uncertainty. A small figure facing a mountain lets the audience enter the story before the speaker introduces success and failure.',
'為學生設計演講時，我希望第一幅畫面能容納未知。小小的人影站在山前，讓聽眾先走進故事，再思考成功與失敗。'],
['03','Data-Rich, Insight Poor?','數據豐富，洞見不足？','Assessment in education','教育評核','assessment',
'I opened an assessment discussion with a contradiction. If we can collect more evidence than ever, why is it still difficult to tell what a student has learned? That question gives the audience a reason to examine the evidence.',
'我用一個矛盾開展評核討論：資料比以往更豐富，為甚麼我們仍然難以判斷學生真正學到了甚麼？']
];
const steps=[
['From research to a decision brief','從研究到決策簡報','I start with the decision a leader needs to make. I separate evidence from recommendations, surface disagreements and put the unresolved question on the first page.','我先釐清管理層要做的決定，再分開證據與建議，找出分歧，把未決的問題寫在第一頁。'],
['Working with AI, checking the evidence','運用 AI，核實證據','I use Claude and Perplexity to organise public research and compare explanations. I trace important claims to original sources, check dates and keep a record of what still needs verification.','我用 Claude 和 Perplexity 整理公開研究、比較不同說法，再回到原始資料核對重要論點及日期，記錄仍需查證的部分。'],
['One idea, three audiences','一個主題，三種受眾','A decision meeting needs options. A keynote needs a question worth following. An interview needs an answer that can stand on its own. I rewrite the opening for each audience before choosing the visuals.','決策會議需要選項，主題演講需要引人追問的問題，訪談則需要一句可獨立理解的回答。我會為不同受眾重寫開場，才挑選視覺素材。']
];
const link=p=>base+(p==='education'?'aideck':p?'talks':'index')+(zh?'-zh':'')+'.html'+(p&&p!=='education'?'#'+p:'');
const files=id=>id==='pages'?[1,2,3,4,5].map(n=>'img/page-'+n+'.jpg'):['img/deck-'+id+'.jpg'];
function render(){
document.documentElement.lang=zh?'zh-Hant':'en';
document.querySelectorAll('.career').forEach(a=>a.href='career.html'+(zh?'?lang=zh':''));
el('projects').href='projects.html'+(zh?'?lang=zh':'');
el('trilingual').href='projects.html'+(zh?'?lang=zh':'')+'#languages';
el('policyLink').href='projects.html'+(zh?'?lang=zh':'')+'#untob';
document.querySelectorAll('[data-zh]').forEach(e=>{e.dataset.en??=e.textContent;e.textContent=t(e.dataset.en,e.dataset.zh)});
el('lang').textContent=t('中文','EN');el('archive').href=link('');
el('grid').innerHTML=works.map(([id,en,cn,k,l],i)=>'<button class="card"><div><img loading="lazy" alt="" src="'+files(id)[0]+'"></div><small>0'+(i+1)+' / '+t(k,l).toUpperCase()+'</small><h3>'+t(en,cn)+'</h3></button>').join('');
document.querySelectorAll('.card').forEach((c,i)=>c.onclick=()=>openCase(i));
el('steps').innerHTML=steps.map(([a,b,c,d],i)=>'<details '+(i?'':'open')+'><summary>'+t(a,b)+'</summary><p>'+t(c,d)+'</p></details>').join('');
}
const dialog=document.querySelector('dialog');
function show(n){page=(n+images.length)%images.length;el('slide').src=images[page];el('slide').alt=el('caseTitle').textContent+' '+(page+1);el('count').textContent=(page+1)+' / '+images.length}
function openCase(i){
const [id,en,cn,k,l,p,a,b]=works[i];images=files(id);el('controls').hidden=images.length<2;
el('caseTitle').textContent=t(en,cn);el('tag').textContent=t(k,l).toUpperCase();
el('story').innerHTML='<p>'+t(a,b)+'</p><p>'+t('My role: research, narrative and presentation design for university leadership.','我的角色：為大學領導層支援研究、敘事與簡報設計。')+'</p>';
el('source').href=link(p);el('source').textContent=p&&p!=='education'?t('Read the talk abstract ↗','演講摘要 ↗'):t('View original collection ↗','瀏覽原作品集 ↗');
show(0);dialog.showModal();dialog.scrollTop=0;
}
el('lang').onclick=()=>{zh=!zh;render()};
el('close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
el('prev').onclick=()=>show(page-1);el('next').onclick=()=>show(page+1);
dialog.onkeydown=e=>{if(e.key==='ArrowLeft')show(page-1);if(e.key==='ArrowRight')show(page+1)};
render();
