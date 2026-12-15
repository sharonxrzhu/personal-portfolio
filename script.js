let current = 0;
let second = false;

// Desktop turns a spread. Narrow screens step through the same numbered pages individually.
function destination(index,direction){
  const next = index+direction;
  if(!single.matches || !index) return pages[next];
  const right = i=>i===1?'contents':pages[i]+'/2';
  if(direction===1) return second?pages[next]:right(index);
  return second?pages[index]:next?right(next):'cover';
}

function render(event){
  const hash = location.hash==='#contents'?'about':location.hash.slice(1).replace(/\/2$/,'');
  const id = hash==='projects'?'grid':pages.includes(hash)||hash==='grid'?hash:'cover';
  const previous = current;
  const wasSecond = second;
  second = location.hash==='#contents' || location.hash.endsWith('/2');
  const old = main.querySelector('.case');
  const rect = old?.getBoundingClientRect();
  current = pages.indexOf(id);
  if(dialog.open) dialog.close();
  grid.setAttribute('aria-current',id==='grid');
  binder.setAttribute('aria-current',id!=='grid');
  if(id!=='grid') binder.href='#cover';
  else if(previous>=0) binder.href='#'+pages[previous]+(wasSecond?'/2':'');
  document.body.className = current===0?'closed':'';
  if(id==='grid'){
    main.innerHTML = '<section class="gallery"><h1>Projects</h1>'+sections.map((_,i)=>group(i,true)).join('')+'</section>';
  }else{
    const content = current===0?cover:`<div class="spread">${spread(id).map((html,i)=>{
      if(single.matches && i!==Number(second)) return '';
      const page = 2*current-1+i;
      const corners = single.matches ? arrow(current,-1,true)+arrow(current,1,true) : arrow(current,i?1:-1,true);
      return `<article><div class="paper" tabindex="0" aria-label="Page ${page}">${html}</div><span class="folio">${number(page)}</span>${corners}</article>`;
    }).join('')}</div>`;
    main.innerHTML = `<div class="stage"><div class="case ${current?'open':''}">${content}<div class="rings" aria-hidden="true"><i></i><i></i><i></i></div>${tabs(id)}</div></div>
    <nav class="controls" aria-label="Page navigation">${arrow(current,-1)}<span>${current?'<a href="#contents">Contents</a><a href="#cover">Close binder</a>':'Cover'}</span>${arrow(current,1)}</nav>`;
    if(old && event?.type==="hashchange" && (previous!==current || (single.matches && wasSecond!==second))) transition(old,rect,previous,current);
  }
  const title = main.querySelector('h1')?.textContent || 'Engineering & Creative Portfolio';
  document.title=title+' · Xinrong Zhu';
  main.setAttribute('aria-label',title);
  if(event){
    main.focus({preventScroll:true});
    window.scrollTo(0,0);
  }

}
main.addEventListener('click',e=>{
  const img=e.target.closest?.('.photo')?.querySelector('img');
  if(img){
    const full=dialog.querySelector('img');
    full.src=img.dataset.original;
    full.alt=img.alt;
    dialog.showModal();
  }
  if(e.target.closest?.('a[href="#contents"]') && location.hash==='#contents'){
    main.querySelector('.index').parentElement.scrollTop=0;
  }
});
document.addEventListener('keydown',e=>{
  if(dialog.open||current<0||e.altKey||e.metaKey||e.ctrlKey||e.target.closest?.('video')) return;
  const direction = {ArrowLeft:-1,ArrowRight:1}[e.key];
  if(!direction) return;
  const target = destination(current,direction);
  if(target){e.preventDefault();location.hash=target;}
});
enableDrag();
single.addEventListener('change',render);
window.addEventListener('hashchange',render);
render();
