const $=id=>document.getElementById(id);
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
function refresh(){
 const activeCells=new Set(coords(selected)),solved=WORDS.filter(right).length;
 for(const [k,c] of cells){c.el.classList.toggle('active',activeCells.has(k));c.el.classList.toggle('current',current===k)}
 document.querySelectorAll('.clue-btn').forEach(b=>{const w=WORDS[Number(b.dataset.index)];b.classList.toggle('selected',w===selected);b.classList.toggle('done',right(w))});
 $('selected-clue').textContent=selected.num+' '+(selected.dir==='H'?'→':'↓')+' · '+selected.clue+' ('+selected.word.length+' lettres)';
 $('direction').textContent=selected.dir==='H'?'Horizontal →':'Vertical ↓';
 $('word-count').textContent=solved+' / '+WORDS.length+' mots corrects';
 document.querySelector('.word-progress').setAttribute('aria-valuenow',String(solved));
 $('word-progress-fill').style.width=(solved/WORDS.length*100)+'%';
}
function select(w){selected=w;current=coords(w)[0];cells.get(current).input.focus();refresh()}
function move(n){const a=coords(selected),i=a.indexOf(current)+n;if(i>=0&&i<a.length)cells.get(a[i]).input.focus()}
WORDS.forEach((w,i)=>{
 const b=document.createElement('button'),number=document.createElement('span'),clue=document.createElement('span'),length=document.createElement('span');
 b.className='clue-btn';b.dataset.index=i;b.setAttribute('aria-label',w.num+'. '+w.clue+' ('+w.word.length+' lettres)');
 number.className='clue-number';number.textContent=w.num;
 clue.textContent=w.clue;
 length.className='clue-length';length.textContent=w.word.length+' lettres';
 b.append(number,clue,length);b.onclick=()=>select(w);$('clue-'+w.dir).append(b);
});
$('check').onclick=()=>{let bad=0,empty=0;for(const c of cells.values()){c.el.classList.remove('correct','wrong');if(!c.input.value)empty++;else if(c.input.value===c.letter)c.el.classList.add('correct');else{bad++;c.el.classList.add('wrong')}}$('cross-feedback').textContent=bad===0&&empty===0?'Bravo ! Toute la grille est correcte.':bad+' lettre(s) incorrecte(s), '+empty+' case(s) vide(s).';refresh()};
$('hint').onclick=()=>{const k=coords(selected).find(k=>cells.get(k).input.value!==cells.get(k).letter);if(k){const c=cells.get(k);c.input.value=c.letter;c.el.classList.remove('wrong');c.input.focus();$('cross-feedback').textContent='Une lettre révélée.'}else $('cross-feedback').textContent='Ce mot est déjà correct.';refresh()};
$('solve').onclick=()=>{if(!confirm('Afficher toutes les réponses ?'))return;for(const c of cells.values())c.input.value=c.letter;$('check').click()};
$('clear').onclick=()=>{for(const c of cells.values()){c.input.value='';c.el.classList.remove('correct','wrong')}$('cross-feedback').textContent='Grille effacée.';refresh()};refresh();
