let current = 0;

function render(event){
  const hash = location.hash==='#contents'?'about':location.hash.slice(1);
  const id = hash==='projects'?'grid':pages.includes(hash)||hash==='grid'?hash:'cover';
  const previous = current;
  const old = main.querySelector('.case');
  const rect = old?.getBoundingClientRect();
  current = pages.indexOf(id);
  if(dialog.open) dialog.close();
  grid.setAttribute('aria-current',id==='grid');
  binder.setAttribute('aria-current',id!=='grid');
  binder.href = id==='grid'?'#'+(pages[previous]||'cover'):'#cover';
  document.body.className = current===0?'closed':'';
  if(id==='grid'){
    main.innerHTML = '<section class="gallery"><h1>Projects</h1>'+sections.map((_,i)=>group(i,true)).join('')+'</section>';
  }else{
    const content = current===0?cover:`<div class="spread">${spread(id).map((html,i)=>
      `<article><div class="paper" tabindex="0" aria-label="Page ${2*current-1+i}">${html}</div><span class="folio">${number(2*current-1+i)}</span>${arrow(current,i?1:-1,true)}</article>`).join('')}</div>`;
    main.innerHTML = `<div class="case ${current?'open':''}">${content}<div class="rings" aria-hidden="true"><i></i><i></i><i></i></div>${tabs(id)}</div>
    <nav class="controls" aria-label="Page navigation">${arrow(current,-1)}<span>${current?'<a href="#contents">Contents</a><a href="#cover">Close binder</a>':'Cover'}</span>${arrow(current,1)}</nav>`;
    if(old && previous!==current) transition(old,rect,previous,current);
  }
  const title = main.querySelector('h1')?.textContent || 'Engineering & Creative Portfolio';
  document.title=title+' · Xinrong Zhu';
  main.setAttribute('aria-label',title);
  if(event){
    main.focus({preventScroll:true});
    window.scrollTo(0,0);
  }
  if(location.hash==='#contents' && single.matches){
    main.querySelector('.index').scrollIntoView({block:'start'});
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
    main.querySelector('.index').scrollIntoView({block:'nearest'});
  }
});
document.addEventListener('keydown',e=>{
  if(dialog.open||current<0||e.altKey||e.metaKey||e.ctrlKey||e.target.closest?.('video')) return;
  const destination = pages[current+({ArrowLeft:-1,ArrowRight:1}[e.key])];
  if(destination){e.preventDefault();location.hash=destination;}
});
enableDrag();
window.addEventListener('hashchange',render);
render();
