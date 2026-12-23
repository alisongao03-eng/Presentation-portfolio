(()=>{
const one=s=>document.querySelector(s),lang=one('#lang'),nav=one('header nav')
const zh=()=>document.documentElement.lang.startsWith('zh')
const menu=document.createElement('button')
menu.id='menu'
nav.id='pages'
menu.setAttribute('aria-controls','pages')
nav.before(menu)
const open=v=>menu.setAttribute('aria-expanded',String(v))
open(false)
menu.onclick=()=>open(menu.getAttribute('aria-expanded')!=='true')
document.addEventListener('click',e=>{if(!menu.contains(e.target))open(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){open(false);menu.focus()}})
one('header').addEventListener('focusout',e=>{if(e.relatedTarget&&!one('header').contains(e.relatedTarget))open(false)})
const jump=one('.jump'),select=document.createElement('select')
const links=[...document.querySelectorAll('.jump a')]
const label=()=>{
 menu.textContent=zh()?'選單':'Menu'
 nav.setAttribute('aria-label',zh()?'網站導覽':'Main navigation')
 if(!jump)return
 select.setAttribute('aria-label',zh()?'選擇項目':'Choose a project')
 select.replaceChildren(...links.map(a=>new Option(a.textContent,a.hash)))
 track()
}
function track(){
 const edge=jump.getBoundingClientRect().bottom+55
 const active=links.filter(a=>one(a.hash).getBoundingClientRect().top<=edge).pop()||links[0]
 const end=window.scrollY+innerHeight>=document.documentElement.scrollHeight-2
 const current=end?links.at(-1):active
 for(const a of links)if(a===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')
 select.value=current.hash
}
if(jump){
 jump.append(select)
 select.onchange=()=>{location.hash=select.value;one(select.value).scrollIntoView()}
 addEventListener('scroll',track,{passive:true})
 addEventListener('resize',track)
 const slide=one('#slide')
 one('#zoom').onclick=()=>slide.showModal()
 one('#slide button').onclick=()=>slide.close()
 slide.onclick=e=>{if(e.target===slide)slide.close()}
 one('#slide img').onclick=e=>e.target.classList.toggle('wide')
}
label()
lang.addEventListener('click',label)
})()
