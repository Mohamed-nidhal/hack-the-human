const $=id=>document.getElementById(id);
function screen(name){document.querySelectorAll('.screen').forEach(s=>s.hidden=s.id!==name);document.querySelectorAll('.nav').forEach(b=>b.classList.toggle('active',b.dataset.screen===name));window.scrollTo({top:0,behavior:'smooth'})}
document.querySelectorAll('[data-screen]').forEach(b=>b.addEventListener('click',()=>screen(b.dataset.screen)));
let qi=0,score=0,answered=false;
function renderQuiz(){
 const c=$('quiz-content');$('q-score').textContent=score+' point(s)';$('next').hidden=true;
 if(qi===QUESTIONS.length){$('q-number').textContent='Quiz terminé';$('q-progress').style.width='100%';c.innerHTML='<div class="result">'+score+' / '+QUESTIONS.length+'</div><h2>'+ (score>=8?'Excellent réflexe !':score>=5?'Bien joué !':'Continue à t’entraîner !')+'</h2><p>Prends le temps de vérifier chaque demande suspecte.</p>';return;}
 answered=false;const q=QUESTIONS[qi];$('q-number').textContent='Question '+(qi+1)+' / '+QUESTIONS.length;$('q-progress').style.width=(qi/QUESTIONS.length*100)+'%';
 c.innerHTML='';const h=document.createElement('h2');h.className='question';h.textContent=q.q;c.append(h);const answers=document.createElement('div');answers.className='answers';c.append(answers);
 q.a.forEach((a,i)=>{const b=document.createElement('button');b.className='answer';const label=document.createElement('span');label.textContent='ABCD'[i];b.append(label,document.createTextNode(a));b.onclick=()=>{if(answered)return;answered=true;if(i===q.correct)score++;[...answers.children].forEach((x,j)=>{x.disabled=true;if(j===q.correct)x.classList.add('good');if(j===i&&i!==q.correct)x.classList.add('bad')});const e=document.createElement('p');e.className='explain';e.textContent=(i===q.correct?'Bonne réponse ! ':'Pas tout à fait. ')+q.why;c.append(e);$('q-score').textContent=score+' point(s)';$('q-progress').style.width=((qi+1)/QUESTIONS.length*100)+'%';$('next').textContent=qi===QUESTIONS.length-1?'Voir le résultat →':'Suivant →';$('next').hidden=false;};answers.append(b);});
}
$('next').onclick=()=>{if(answered){qi++;renderQuiz()}};$('restart').onclick=()=>{qi=0;score=0;renderQuiz()};renderQuiz();
const cells=new Map(),key=(r,c)=>r+','+c;
const coords=w=>[...w.word].map((_,i)=>key(w.row+(w.dir==='V'?i:0),w.col+(w.dir==='H'?i:0)));
WORDS.forEach(w=>coords(w).forEach((k,i)=>{if(!cells.has(k))cells.set(k,{letter:w.word[i],words:[]});const cell=cells.get(k);if(cell.letter!==w.word[i])throw Error('Invalid intersection');cell.words.push(w)}));
let selected=WORDS[0],current=null;
for(let r=0;r<9;r++)for(let c=0;c<14;c++){
 const k=key(r,c),el=document.createElement('div');el.className='cell';$('cross-grid').append(el);if(!cells.has(k))continue;
 const cell=cells.get(k);cell.el=el;el.classList.add('live');const num=WORDS.find(w=>w.row===r&&w.col===c);if(num){const n=document.createElement('span');n.className='num';n.textContent=num.num;el.append(n)}
 const input=document.createElement('input');input.type='text';input.maxLength=1;input.autocomplete='off';input.autocapitalize='characters';input.spellcheck=false;input.setAttribute('aria-label','Ligne '+(r+1)+', colonne '+(c+1));el.append(input);cell.input=input;
 input.addEventListener('focus',()=>{current=k;if(!cell.words.includes(selected))selected=cell.words[0];refresh()});
 input.addEventListener('click',()=>{if(cell.words.length>1&&current===k&&document.activeElement===input){const other=cell.words.find(w=>w!==selected);if(other){selected=other;refresh()}}});
 input.addEventListener('input',()=>{input.value=input.value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z]/gi,'').toUpperCase().slice(-1);el.classList.remove('correct','wrong');if(input.value)move(1);refresh()});
 input.addEventListener('keydown',e=>{if(e.key==='Backspace'&&!input.value){e.preventDefault();move(-1)}else if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();const d=['ArrowLeft','ArrowRight'].includes(e.key)?'H':'V';const w=cell.words.find(x=>x.dir===d);if(w){selected=w;move(['ArrowRight','ArrowDown'].includes(e.key)?1:-1)}else{const a=key(r+(e.key==='ArrowDown'?1:e.key==='ArrowUp'?-1:0),c+(e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0));if(cells.has(a))cells.get(a).input.focus()}}});
}
function right(w){return coords(w).every((k,i)=>cells.get(k).input.value===w.word[i])}
function refresh(){for(const [k,c] of cells){c.el.classList.toggle('active',coords(selected).includes(k));c.el.classList.toggle('current',current===k)}document.querySelectorAll('.clue-btn').forEach(b=>{const w=WORDS[Number(b.dataset.index)];b.classList.toggle('selected',w===selected);b.classList.toggle('done',right(w))});$('selected-clue').textContent=selected.num+' '+(selected.dir==='H'?'→':'↓')+' · '+selected.clue+' ('+selected.word.length+' lettres)';$('direction').textContent=selected.dir==='H'?'Horizontal →':'Vertical ↓';$('word-count').textContent=WORDS.filter(right).length+' / '+WORDS.length+' mots corrects'}
function select(w){selected=w;current=coords(w)[0];cells.get(current).input.focus();refresh()}
function move(n){const a=coords(selected),i=a.indexOf(current)+n;if(i>=0&&i<a.length)cells.get(a[i]).input.focus()}
WORDS.forEach((w,i)=>{const b=document.createElement('button');b.className='clue-btn';b.dataset.index=i;b.textContent=w.num+'. '+w.clue+' ('+w.word.length+')';b.onclick=()=>select(w);$('clue-'+w.dir).append(b)});
$('check').onclick=()=>{let bad=0,empty=0;for(const c of cells.values()){c.el.classList.remove('correct','wrong');if(!c.input.value)empty++;else if(c.input.value===c.letter)c.el.classList.add('correct');else{bad++;c.el.classList.add('wrong')}}$('cross-feedback').textContent=bad===0&&empty===0?'Bravo ! Toute la grille est correcte.':bad+' lettre(s) incorrecte(s), '+empty+' case(s) vide(s).';refresh()};
$('hint').onclick=()=>{const k=coords(selected).find(k=>cells.get(k).input.value!==cells.get(k).letter);if(k){const c=cells.get(k);c.input.value=c.letter;c.el.classList.remove('wrong');c.input.focus();$('cross-feedback').textContent='Une lettre révélée.'}else $('cross-feedback').textContent='Ce mot est déjà correct.';refresh()};
$('solve').onclick=()=>{if(!confirm('Afficher toutes les réponses ?'))return;for(const c of cells.values())c.input.value=c.letter;$('check').click()};
$('clear').onclick=()=>{for(const c of cells.values()){c.input.value='';c.el.classList.remove('correct','wrong')}$('cross-feedback').textContent='Grille effacée.';refresh()};refresh();
