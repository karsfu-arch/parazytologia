'use strict'
const $=s=>document.querySelector(s), root=$('#root'), modal=$('#modal'), groups=['Pierwotniaki','Przywry','Tasiemce','Nicienie']
const docs=['','Pierwotniaki 1','Pierwotniaki 2','Pierwotniaki 3','Przywry','Tasiemce 1','Tasiemce 2','Nicienie 1']
const byId=Object.fromEntries(questions.map(q=>[q.id,q]))
const special={canis:'https://www.esccap.org/uploads/docs/8nl8z5pl_0775_ESCCAP_Guideline_GL5_20241203_1p.pdf#page=27'}
const url=u=>special[u]||'https://www.cdc.gov/dpdx/'+u+'/index.html'
const origins=['Materiały PDF','Zdjęcia','Archiwum','Schematy']
const origin=q=>({Z:1,A:2,V:3}[q.id[0]]||0)
const tags=[...new Set(questions.map(q=>q.t))].sort((a,b)=>a.localeCompare(b,'pl'))
const clean=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const norm=s=>s.toLowerCase().replaceAll('ł','l').normalize('NFD').replace(/[\u0300-\u036f]/g,'')
const shuffled=a=>{let b=a.slice();for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
const opts=()=>shuffled([0,1,2,3])
const number=(n,a='pytanie',b='pytania',c='pytań')=>n+' '+(n===1?a:n%10>=2&&n%10<=4&&!(n%100>=12&&n%100<=14)?b:c)
const pc=(a,b)=>b?Math.round(a/b*100):0
const storage='paralab.pl.1'
let db={stars:[],log:{},history:[],session:null,dark:false},saved=true
try{Object.assign(db,JSON.parse(localStorage.getItem(storage)||'{}'))}catch{saved=false}
const store=()=>{try{localStorage.setItem(storage,JSON.stringify(db))}catch{saved=false;notify('Zapis jest niedostępny w tym oknie.')}}
let toastID
function notify(msg){$('#toast').textContent=msg;$('#toast').className='show';clearTimeout(toastID);toastID=setTimeout(()=>$('#toast').className='',2600)}
let page='home',lastPage='home',cfg={g:[0,1,2,3],mode:'learn',amount:10,source:-1,set:'all',timed:true},filter={},limit=20,review=null,detail=null,pending,launch,resultsWrong=false
function button(label,act,cl='',attr=''){return `<button class="${cl}" data-act="${act}" ${attr}>${label}</button>`}
const mark=q=>db.stars.includes(q.id)
const star=q=>button(icon('star',21),'star:'+q.id,'icon favorite '+(mark(q)?'on':''),'aria-label="'+(mark(q)?'Usuń z zapisanych':'Zapisz pytanie')+'" aria-pressed="'+mark(q)+'"')
const wrong=q=>db.log[q.id]?.last===false
const modeName=s=>s.mode==='learn'?'Nauka':'Kolokwium'
const total=g=>questions.filter(q=>q.g===g).length
const pick=()=>questions.filter(q=>cfg.g.includes(q.g)&&(cfg.source===-1||origin(q)===cfg.source)&&({all:true,new:!db.log[q.id],errors:wrong(q),stars:mark(q)})[cfg.set])
const sum=a=>a.reduce((x,y)=>x+y,0)
const modes=[['home','home','Trening'],['bank','bank','Baza pytań'],['stars','star','Zapisane'],['stats','stats','Postępy']]
function theme(){
 document.documentElement.dataset.theme=db.dark?'dark':'light'
 $('#theme').innerHTML=icon(db.dark?'sun':'moon',20);$('#help').innerHTML=icon('help',20)
}
$('#theme').onclick=()=>{db.dark=!db.dark;store();theme()}
$('#help').onclick=()=>about()
function nav(){
 $('#nav').innerHTML=modes.map(([id,i,label])=>`<button data-go="${id}" ${page===id?'aria-current="page"':''}>${icon(i,18)}${label}</button>`).join('')
}
function go(p,scroll=true){
 if(modal.open)modal.close()
 if(p==='bank'||p==='stars'){filter={text:'',g:'',tag:'',org:'',status:'',species:''};limit=20}
 lastPage=page;page=p;nav()
 render()
 if(scroll){window.scrollTo(0,0);root.focus({preventScroll:true})}
}
function render(){
 if(page==='home')home()
 if(page==='bank'||page==='stars')bank()
 if(page==='stats')stats()
 if(page==='session')session()
 if(page==='results')results()
 if(!saved)root.insertAdjacentHTML('afterbegin','<div class="notice">Pamięć przeglądarki jest wyłączona. Postępy znikną po zamknięciu strony.</div>')
}
function popup(title,body,wide=false){
 modal.className=wide?'wide':''
 modal.innerHTML=`<div class="pophead"><h2 id="modalHeading">${title}</h2>${button(icon('close'),'close','icon','aria-label="Zamknij"')}</div><div class="popbody">${body}</div>`
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
function confirmAction(title,msg,yes,fn){pending=fn;popup(title,`<p>${msg}</p><div class="row end">${button('Anuluj','close','quiet')}${button(yes,'confirm','primary')}</div>`)}
function about(){
 popup('Zakres i źródła',`<p>Parazytologia na I roku kierunku lekarskiego. Baza obejmuje 49 gatunków i grup z listy egzaminacyjnej oraz siedmiu prezentacji. Pominięto żółte pozycje i działy bez własnych materiałów. Owady i kleszcze mogą występować jako wektory lub żywiciele.</p>
 <div class="note"><b>Skąd pochodzą pytania?</b><p>34 opracowano ze zdjęć sprawdzianów, 31 z archiwalnych arkuszy. Zmieniono brzmienie i warianty, usunięto powtórki oraz doprecyzowano niejednoznaczne pytania. Pozostałe 112 zadań tekstowych i 13 schematów to ćwiczenia autorskie.</p></div>
 ${groups.map((n,i)=>`<details><summary>${n} · ${total(i)}</summary><p>${Object.values(taxa).filter(t=>t.g===i).map(t=>t.name).join(' · ')}</p></details>`).join('')}
 <h3>Materiały do powtórki</h3><p>Numery stron odnoszą się do plików PDF z zajęć. W pytaniach zachowano nazwy używane na ćwiczeniach. Zestawienia uzupełniają <a href="https://www.cdc.gov/dpdx/" target="_blank" rel="noopener">CDC DPDx</a>, <a href="https://www.who.int/publications/i/item/9789240110472" target="_blank" rel="noopener">WHO</a> i <a href="${special.canis}" target="_blank" rel="noopener">ESCCAP</a>. Rysunki są uproszczone, bez skali.</p>
 <p>To pomoc do nauki, nie oficjalny klucz ani zalecenia dla pacjentów. W próbnym kolokwium obowiązuje jedna odpowiedź i 1 punkt za poprawne rozwiązanie. Opcjonalny limit to minuta na pytanie w całym teście.</p><h3>Zapis na tym urządzeniu</h3><p>Wyniki i zakładki są w pamięci tej przeglądarki. Powrót do menu zachowuje sesję. Zegar kolokwium biegnie również poza kartą. Podgląd pytań w bazie nie zmienia statystyk.</p><p>Skróty w trakcie sesji – 1–4 wybierają wariant, Enter zatwierdza lub przechodzi dalej, S zapisuje pytanie.</p>`,true)
}
const select=(key,values,v,attr='')=>`<select data-key="${key}" ${attr}>${values.map(([id,l])=>`<option value="${id}" ${String(id)===String(v)?'selected':''}>${l}</option>`).join('')}</select>`
const toggle=(label,act,on,cl='')=>button(label,act,cl+(on?' selected':''),'aria-pressed="'+on+'"')
function resume(){
 let s=db.session
 if(!s)return ''
 return `<div class="resume"><div><b>${modeName(s)} w toku</b><span>${s.items.filter(x=>x.done).length} z ${s.items.length} odpowiedzi ${s.until?' · <strong class="clock"></strong>':''}</span></div>${button('Wznów '+icon('arrow'),'resume','primary small')}</div>`
}
function home(){
 let n=pick().length, exam=cfg.mode==='exam'
 let len=cfg.amount?Math.min(n,cfg.amount):n
 root.innerHTML=`<section class="hero">${heroArt()}<div class="heroCopy"><span class="over"><i></i> Kierunek lekarski &nbsp; / &nbsp; I rok</span>
 <h1>Parazytologia</h1><p>190 pytań <em>·</em> 4 działy <em>·</em> 7 prezentacji</p>
 ${button(icon('bolt',18)+' Szybka seria · 10 pytań','quick','lime','title="Losowe pytania ze wszystkich działów w trybie nauki"')}</div></section>
 ${resume()}
 <div class="dash"><div class="left">
 <div class="line"><h2>Wybierz działy</h2>${button(cfg.g.length===4?'Odznacz wszystkie':'Zaznacz wszystkie','all','link')}</div>
 <div class="cards">${groups.map((g,i)=>toggle(`<span class="specimen c${i}">${badgeArt(i)}</span><span class="cardText"><b>${g}</b><small>${number(total(i))}</small></span><i class="box">${cfg.g.includes(i)?icon('check',15):''}</i>`,'g:'+i,cfg.g.includes(i),'group')).join('')}</div>
 <h3 class="sourceTitle">Źródło pytań</h3><div class="pills">${['Wszystkie',...origins].map((s,i)=>toggle(s,'source:'+(i-1),cfg.source===i-1,'pill')).join('')}</div>
 <div class="shortcuts">${button(icon('retry')+' Powtórz błędy <b>'+questions.filter(wrong).length+'</b>'+icon('next',16),'errors','shortcut')}${button(icon('star')+' Zapisane <b>'+db.stars.length+'</b>'+icon('next',16),'savedList','shortcut')}</div></div>
 <section class="panel setup"><h2>Twoja sesja</h2>
 <div class="tabs">${toggle(icon('home',18)+' Nauka','mode:learn',!exam)}${toggle(icon('timer',17)+' Kolokwium','mode:exam',exam)}</div>
 <p class="hint">${exam?'Wynik i wyjaśnienia po zakończeniu testu.':'Wyjaśnienia po każdej odpowiedzi.'}</p>
 <label class="field">Pula pytań${select('set',[['all','Wszystkie z zakresu'],['new','Jeszcze nierozwiązane'],['errors','Ostatnio błędne'],['stars','Zapisane']],cfg.set)}</label>
 <div class="line"><h3>Liczba pytań</h3><small>Dostępne · ${n}</small></div>
 <div class="amount">${[5,10,15,30,0].map(v=>toggle(v||'Wszystkie','amount:'+v,cfg.amount===v)).join('')}</div>
 ${exam?`<label class="timecheck"><input type="checkbox" id="timed" ${cfg.timed?'checked':''}> Limit czasu · ${len} min</label>`:''}
 ${!n?'<p class="warning">'+(cfg.g.length?'Brak pytań dla tych filtrów. Zmień źródło lub pulę.':'Wybierz przynajmniej jeden dział.')+'</p>':len<cfg.amount?'<small>W wybranym zakresie dostępnych jest '+number(len)+'.</small>':''}
 ${button((exam?'Rozpocznij test':'Rozpocznij naukę')+' · '+len+' '+icon('arrow'),'start','primary start',n?'':'disabled')}</section></div>`
}
function poolStart(pool,mode='learn',amount=0,timed=false){
 if(!pool.length){notify('Brak pytań w tej puli.');return}
 launch=()=>{
 let batch=shuffled(pool).slice(0,amount||pool.length)
 const s={mode,at:0,items:batch.map(q=>({id:q.id,order:opts(),pick:null,done:false,flag:false})),until:timed?Date.now()+60000*batch.length:0}
 db.session=s;store();go('session')}
 if(db.session)confirmAction('Zacząć nową sesję?','Masz już rozpoczętą sesję. Nowa zastąpi poprzednią. Sprawdzone odpowiedzi z nauki pozostaną w statystykach.','Zacznij nową',launch)
 else launch()
}
function sources(q){
 const codes=[...new Set(q.k.flatMap(k=>taxa[k].p.split('/')))]
 const links=[...new Set(q.k.map(k=>taxa[k].u).filter(u=>u!=='-'))].map(u=>[url(u),u==='canis'?'ESCCAP':'CDC · '+taxa[q.k.find(k=>taxa[k].u===u)].name])
 if(q.k.includes('to')&&!q.k.includes('ts'))links.push([url('taeniasis'),'CDC · tenioza'])
 if(q.id==='Z2.9')links.unshift(['https://www.who.int/publications/i/item/9789240110472','WHO · bąblowica'])
 if(q.id==='A3856.44')for(let u of ['taeniasis','dipylidium'])links.push(['https://www.cdc.gov/'+u+'/hcp/clinical-care/index.html','CDC · leczenie '+(u==='taeniasis'?'teniozy':'dipylidiozy')])
 if(q.id==='P6')links.push(['https://www.cdc.gov/liver-flukes/hcp/clinical-overview-fasciola/index.html','CDC · leczenie fasciolozy'])
 const from=q.id[0]==='Z'?'Zdjęcie '+q.id.slice(1).replace('.',' · zadanie '):q.id[0]==='A'?'Archiwum '+q.id.slice(1).replace('.',' · zadanie '):q.fig?'Schemat autorski':'Ćwiczenie do prezentacji'
 return `<details class="refs"><summary>Materiały do powtórki</summary><p>${from}</p>${codes.map(v=>{let [d,p]=v.split('.');return '<div>'+docs[d]+' · s. '+p+'</div>'}).join('')}${links.map(([href,t])=>`<a href="${href}" target="_blank" rel="noopener">${t} ↗</a>`).join('')}</details>`
}
function questionView(it,show,interactive=true){
 const q=byId[it.id]
 const badge=q.fig?'Rysunek '+(questions.filter(x=>x.fig).indexOf(q)+1):q.t
 return `<div class="line"><div class="tags"><span class="tag c${q.g}">${groups[q.g]}</span><small>${badge} · ${origins[origin(q)]}</small></div>${star(q)}</div>
 <div class="stem">${q.q}</div>${q.fig?figure(q.fig):''}
 ${show?`<div class="feedback ${it.pick===0?'yes':''}" role="status">${it.pick===0?'Dobrze!':it.pick==null?'Bez odpowiedzi':'Błędna odpowiedź'} · Poprawny wariant ${'ABCD'[it.order.indexOf(0)]}</div>`:''}
 <div class="choices">${it.order.map((v,i)=>{
 const [text,why]=q.a[v],picked=it.pick===v
 const cl=show?v===0?'right':picked?'bad':'':picked?'chosen':''
 const el=interactive&&!show?'button':'div'
 return `<${el} class="choice ${cl}" ${el==='button'?'data-act="choose:'+v+'" aria-pressed="'+picked+'"':''}><span class="letter">${'ABCD'[i]}</span><span class="option"><b>${text}</b>${show?`<span class="why"><strong>${v===0?'Poprawna':picked?'Twój wybór · błędna':'Błędna'}</strong> · ${why}</span>`:''}</span>${show&&(picked||!v)?icon(v?'close':'check',21):''}</${el}>`
 }).join('')}</div>${show?sources(q):''}`
}
function session(){
 const s=db.session
 if(!s){go('home');return}
 let it=s.items[s.at],exam=s.mode==='exam',end=s.at===s.items.length-1,done=s.items.filter(i=>i.done).length
 root.innerHTML=`<div class="quiz"><div class="line quizTop">${button(icon('back')+' Menu','menu','quiet')}<span>${modeName(s)} ${s.until?' · <b class="clock"></b>':''}</span>${button(icon('grid')+' '+(s.at+1)+' / '+s.items.length,'map','quiet')}</div>
 <div class="track"><div style="width:${100*done/s.items.length}%"></div></div>
 <section class="panel question">${questionView(it,!exam&&it.done)}
 <div class="navrow">${button(icon('prev')+' Wstecz','prev','quiet',s.at?'':'disabled')}${exam?toggle(icon('flag')+(it.flag?' Oznaczone':' Oznacz'),'flag',it.flag,'quiet flag'):''}
 ${exam?button((end?'Zakończ':'Dalej')+' '+icon('arrow'),'next','primary'):it.done?button((end?'Zobacz wynik':'Następne')+' '+icon('arrow'),'next','primary'):button('Sprawdź '+icon('check'),'check','primary',it.pick==null?'disabled':'')}</div></section>
 <div class="line below"><small>${done} / ${s.items.length} odpowiedzi</small>${button('Zakończ sesję','finish','link')}</div></div>`
 updateTimer()
}
function count(it){
 let l=db.log[it.id]||{n:0,ok:0}
 l.n++;l.ok+=Number(it.pick===0);l.last=it.pick===0;db.log[it.id]=l
}
function move(n){
 let s=db.session
 if(!s||n<0||n>=s.items.length)return
 s.at=n;store();go('session')
}
function finish(auto=false){
 const s=db.session;if(!s)return
 if(modal.open)modal.close()
 for(let i of s.items){
 if(s.mode==='exam')count(i)
 else if(!i.done)i.pick=null
 }
 review={...s,date:Date.now(),auto,ok:s.items.filter(x=>x.pick===0).length}
 db.history.unshift(review);db.history.length=Math.min(20,db.history.length)
 db.session=null;resultsWrong=false;store();go('results')
}
function askEnd(){
 const s=db.session,left=s.items.filter(x=>!x.done).length
 if(s.mode==='learn'&&!left){finish();return}
 confirmAction('Zakończyć sesję?',left?'Bez sprawdzonej odpowiedzi pozostaje '+number(left)+'. Otrzymasz za nie 0 punktów.':'Po zakończeniu nie można już zmienić odpowiedzi.','Pokaż wynik',()=>finish())
}
function updateTimer(){
 const s=db.session;if(!s?.until)return
 const sec=Math.ceil((s.until-Date.now())/1000)
 if(sec<=0){finish(true);return}
 for(let el of document.querySelectorAll('.clock'))el.textContent=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')
}
setInterval(updateTimer,500)
function map(){
 let s=db.session
 popup('Pytania w sesji',`<p>${s.mode==='exam'?'Wypełnione pola oznaczają udzielone odpowiedzi. Flaga oznacza pytanie do sprawdzenia.':'Zielone pola to poprawne, czerwone to błędne odpowiedzi.'}</p><div class="map">${s.items.map((it,i)=>button((i+1)+(it.flag?icon('flag',12):''),'at:'+i,(i===s.at?'current ':'')+(it.done?s.mode==='exam'?'filled':it.pick===0?'right':'bad':''))).join('')}</div>`)
}
const matches=()=>questions.filter(q=>(page!=='stars'||mark(q))&&(filter.g===''||q.g===+filter.g)&&(!filter.tag||q.t===filter.tag)&&(filter.org===''||origin(q)===+filter.org)&&(!filter.species||q.k.includes(filter.species))&&(!filter.status||(filter.status==='errors'?wrong(q):filter.status==='new'?!db.log[q.id]:db.log[q.id]?.last))&&norm([q.q,...q.k.map(k=>taxa[k].name),...q.a.flat(),q.t].join(' ')).includes(norm(filter.text.trim())))
const empty=(title,desc,btn)=>`<div class="empty panel">${icon('bank',35)}<h2>${title}</h2><p>${desc}</p>${btn}</div>`
function bank(){
 const stars=page==='stars'
 root.innerHTML=`<section class="pageTitle"><h1>${stars?'Zapisane':'Baza pytań'}</h1><p>${stars?'Wróć do pytań oznaczonych gwiazdką.':'Przejrzyj pytania lub rozpocznij naukę z wybranego zestawu.'}</p></section>
 <div class="panel filters"><label class="search">${icon('search')}<input type="search" aria-label="Szukaj w pytaniach" placeholder="Szukaj po treści, odpowiedzi lub gatunku…" value="${clean(filter.text)}"></label>
 ${[['g','Wszystkie działy',groups.map((n,i)=>[i,n])],['species','Wszystkie gatunki',Object.entries(taxa).map(([k,t])=>[k,t.name]).sort((a,b)=>a[1].localeCompare(b[1]))],['tag','Wszystkie tematy',tags.map(t=>[t,t])],['org','Każde źródło',origins.map((t,i)=>[i,t])],['status','Każdy wynik',[['new','Nowe'],['errors','Błędne'],['ok','Poprawne']]]].map(([k,h,list])=>select(k,[['',h],...list],filter[k],'aria-label="'+h+'"')).join('')}</div>
 <div id="rows"></div>`
 bankRows()
}
function bankRows(){
 let a=matches()
 $('#rows').innerHTML=`<div class="line resultsHead"><div><b>${number(a.length)}</b> ${button('Wyczyść filtry','resetFilters','link')}</div>${button('Ćwicz zestaw '+icon('arrow',17),'batch','primary small',a.length?'':'disabled')}</div>`+
 (a.length?`<div class="list">${a.slice(0,limit).map(q=>`<div class="entry"><button class="read" data-act="detail:${q.id}"><span class="tags"><span class="tag c${q.g}">${groups[q.g]}</span><small>${origins[origin(q)]} · ${q.t} · ${!db.log[q.id]?'Nowe':wrong(q)?'Błąd':'Poprawnie'}</small></span><b>${q.q.split('\n')[0]} ${q.fig?'· Rysunek '+(questions.filter(x=>x.fig).indexOf(q)+1):''}</b></button>${star(q)}</div>`).join('')}</div>${limit<a.length?button('Pokaż więcej '+icon('down'),'more','more quiet'):''}`:empty(page==='stars'&&!db.stars.length?'Nie masz jeszcze zapisanych pytań':'Brak pasujących pytań',page==='stars'&&!db.stars.length?'Dodaj pytanie gwiazdką w bazie lub w czasie nauki.':'Spróbuj zmienić filtry albo wpisz krótszą frazę.',button('Wszystkie pytania','fullBank','primary')))
}
function viewItem(it,readOnly){
 detail=it
 const show=readOnly||it.done
 const blocked=!readOnly&&db.session?.mode==='exam'
 popup(readOnly?'Omówienie':'Podgląd pytania',questionView(it,show,!blocked)+(blocked?'<p>Podczas kolokwium podgląd klucza jest wyłączony.</p>':readOnly?'':`<div class="navrow">${button('Zamknij','close','quiet')}${show?button('Spróbuj ponownie','detail:'+it.id,'primary'):button('Pokaż odpowiedź','reveal','primary')}</div>`),true)
}
function results(){
 if(!review)return go('stats')
 const r=review,all=r.items.length,missed=r.items.filter(i=>i.pick===null).length,redo=r.items.filter(i=>i.pick!==0)
 root.innerHTML=`<div class="quiz"><section class="summary panel"><div class="percent" style="--pct:${pc(r.ok,all)}%"><b>${pc(r.ok,all)}%</b></div><div><small>${modeName(r)} · ${new Date(r.date).toLocaleDateString('pl-PL')}</small><h2>${r.auto?'Czas minął':r.ok===all?'Wszystko poprawnie!':'Wynik sesji'}</h2><p>${r.ok} z ${all} poprawnych · ${redo.length-missed} błędnych · ${missed} bez odpowiedzi</p></div></section>
 <div class="row reviewbuttons">${button(icon('retry')+' Powtórz błędy i pominięte','mistakes','primary',redo.length?'':'disabled')}${button('Jeszcze raz','again','quiet')}${button('Menu','menu','quiet')}</div>
 <div class="line resultsHead"><h2>Omówienie</h2>${toggle('Tylko do powtórki','changeReview',resultsWrong,'pill')}</div>
 <div class="list">${r.items.map((it,i)=>resultsWrong&&it.pick===0?'':`<button class="entry review" data-act="review:${i}"><span class="letter ${it.pick===0?'right':it.pick==null?'':'bad'}">${i+1}</span><span><small>${it.pick==null?'Bez odpowiedzi':it.pick===0?'Poprawnie':'Błąd'}</small><b>${byId[it.id].q.split('\n')[0]}</b></span>${icon('next')}</button>`).join('')}${resultsWrong&&!redo.length?'<p>W tej sesji wszystkie odpowiedzi były poprawne.</p>':''}</div></div>`
}
function stats(){
 const a=Object.values(db.log),n=sum(a.map(v=>v.n)),ok=sum(a.map(v=>v.ok)),bad=questions.filter(wrong)
 root.innerHTML=`<section class="pageTitle"><h1>Postępy</h1><p>Wyniki zapisane w tej przeglądarce. Do powtórki trafiają pytania z ostatnią błędną odpowiedzią.</p></section>${resume()}
 <div class="numbers">${[['Rozwiązane',a.length+' / '+questions.length],['Skuteczność',n?pc(ok,n)+'%':'—'],['Odpowiedzi',n],['Do powtórki',bad.length]].map(([l,v])=>`<div class="panel"><small>${l}</small><b>${v}</b></div>`).join('')}</div>
 <div class="statcols"><section class="panel"><h2>Opanowane pytania</h2><p class="hint">Ostatnia odpowiedź poprawna</p>${groups.map((g,i)=>{const done=questions.filter(q=>q.g===i&&db.log[q.id]?.last).length;return `<div class="barline"><div class="line"><b>${g}</b><small>${done} / ${total(i)}</small></div><div class="track"><div style="width:${pc(done,total(i))}%"></div></div></div>`}).join('')}${button('Powtórz błędy '+icon('retry'),'errors','primary start',bad.length?'':'disabled')}</section>
 <section class="panel history"><h2>Ostatnie sesje</h2>${db.history.length?db.history.map((s,i)=>button(`<span><b>${modeName(s)} · ${s.ok}/${s.items.length}</b><small>${new Date(s.date).toLocaleString('pl-PL',{dateStyle:'medium',timeStyle:'short'})}</small></span><b>${pc(s.ok,s.items.length)}%</b>${icon('next')}`,'hist:'+i,'historic')).join(''):'<p>Tu pojawią się zakończone sesje z pełnym omówieniem.</p>'+button('Rozpocznij naukę','menu','link')}</section></div>
 <div class="line below"><small>Historia obejmuje do 20 sesji.</small>${button('Wyzeruj postępy','wipe','link')}</div>`
}
function action(a,el){
 const [k,v]=a.split(':'),s=db.session,it=s?.items[s.at]
 switch(k){
 case 'menu':go('home');break
 case 'fullBank':go('bank');break
 case 'about':about();break
 case 'close':modal.close();break
 case 'confirm':modal.close();pending();break
 case 'g':cfg.g=cfg.g.includes(+v)?cfg.g.filter(x=>x!==+v):[...cfg.g,+v];home();break
 case 'all':cfg.g=cfg.g.length===4?[]:[0,1,2,3];home();break
 case 'mode':case 'amount':case 'source':cfg[k]=k==='mode'?v:+v;home();break
 case 'quick':poolStart(questions,'learn',10);break
 case 'start':poolStart(pick(),cfg.mode,cfg.amount,cfg.mode==='exam'&&cfg.timed);break
 case 'resume':go('session');break
 case 'savedList':go('stars');break
 case 'errors':if(!questions.some(wrong))notify('Nie masz jeszcze błędnych odpowiedzi.');else poolStart(questions.filter(wrong));break
 case 'star':{
 db.stars=db.stars.includes(v)?db.stars.filter(x=>x!==v):[...db.stars,v];store()
 for(let e of document.querySelectorAll('[data-act="star:'+v+'"]'))e.outerHTML=star(byId[v])
 if(page==='stars')bankRows()
 notify(mark(byId[v])?'Zapisano pytanie':'Usunięto z zapisanych')
 break}
 case 'map':map();break
 case 'at':modal.close();move(+v);break
 case 'choose':{
 if(modal.open){
 if(!detail||detail.done||s?.mode==='exam')return
 detail.pick=+v;detail.done=true;viewItem(detail,false);break
 }
 if(!it||(it.done&&s.mode==='learn'))return
 it.pick=+v;it.done=s.mode==='exam';store()
 document.querySelectorAll('.choice').forEach(e=>{e.classList.toggle('chosen',e.dataset.act===a);e.setAttribute('aria-pressed',String(e.dataset.act===a))})
 if(s.mode==='learn')$('[data-act="check"]').disabled=false
 else{const n=s.items.filter(i=>i.done).length;$('.track div').style.width=100*n/s.items.length+'%';$('.below small').textContent=n+' / '+s.items.length+' odpowiedzi'}
 break}
 case 'check':if(it&&!it.done&&it.pick!=null&&s.mode==='learn'){it.done=true;count(it);store();session();$('.feedback').scrollIntoView({block:'nearest'})}break
 case 'flag':it.flag=!it.flag;store();session();break
 case 'prev':move(s.at-1);break
 case 'next':if(s.at===s.items.length-1)askEnd();else move(s.at+1);break
 case 'finish':askEnd();break
 case 'resetFilters':go(page,false);break
 case 'more':limit+=20;bankRows();break
 case 'batch':poolStart(matches());break
 case 'detail':viewItem({id:v,order:opts(),pick:null,done:false},false);break
 case 'reveal':detail.done=true;viewItem(detail,false);break
 case 'changeReview':resultsWrong=!resultsWrong;results();break
 case 'review':viewItem(review.items[+v],true);break
 case 'hist':review=db.history[+v];resultsWrong=false;go('results');break
 case 'again':poolStart(review.items.map(i=>byId[i.id]),review.mode,0,!!review.until);break
 case 'mistakes':poolStart(review.items.filter(i=>i.pick!==0).map(i=>byId[i.id]));break
 case 'wipe':confirmAction('Wyzerować postępy?','Usuniesz z tej przeglądarki historię, wyniki i trwającą sesję. Zachowasz zapisane pytania.','Wyzeruj',()=>{db.log={};db.history=[];db.session=null;review=null;store();go('stats')});break
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b||b.disabled)return
 if(db.session?.until&&db.session.until<=Date.now()){finish(true);return}
 if(b.dataset.go)go(b.dataset.go)
 if(b.dataset.act)action(b.dataset.act,b)
})
root.addEventListener('change',e=>{
 let u=e.target
 if(u.id==='timed'){cfg.timed=u.checked;return}
 if(!u.dataset.key)return
 if(page==='home'){cfg.set=u.value;home()}else{filter[u.dataset.key]=u.value;limit=20;bankRows()}
})
root.addEventListener('input',e=>{if(e.target.type==='search'){filter.text=e.target.value;limit=20;bankRows()}})
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||modal.open||page!=='session'||e.repeat)return
 const it=db.session.items[db.session.at]
 if(/^[1-4]$/.test(e.key)){action('choose:'+it.order[+e.key-1]);return}
 if(e.key.toLowerCase()==='s')action('star:'+it.id)
 if(e.key==='Enter'&&(e.target.tagName!=='BUTTON'||e.target.classList.contains('choice'))){
 e.preventDefault();($('[data-act="check"]')||$('[data-act="next"]'))?.click()
 }
})
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}})
theme();go('home');updateTimer()
