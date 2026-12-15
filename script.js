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

// Measure in layout pixels, unaffected by the binder's 3D rotation.
// Zoom lets text rewrap while the paper, corners and folios stay fixed.
function fitPaper(paper){
  const area = paper.firstElementChild;
  const content = area.firstElementChild;
  if(!paper.clientHeight) return;
  const available = paper.clientHeight - parseFloat(getComputedStyle(paper).paddingTop) - 5;
  const fits = zoom=>{
    content.style.zoom=zoom;
    return area.offsetHeight<=available && paper.scrollWidth<=paper.clientWidth;
  };
  content.classList.remove('compact');
  if(fits(1)) return;
  content.classList.add('compact');
  if(fits(1)) return;
  let low=0, high=1;
  for(let step=0;step<10;step++){
    const mid=(low+high)/2;
    if(fits(mid)) low=mid;
    else high=mid;
  }
  content.style.zoom=low || 0.1;
}

const pageResize = new ResizeObserver(entries=>{
  for(const {target} of entries) fitPaper(target);
});
function fitSpread(){
  main.querySelectorAll('.stage .spread:not(.under) .paper').forEach(paper=>{
    fitPaper(paper);
    pageResize.observe(paper);
  });
}
document.fonts.addEventListener('loadingdone',fitSpread);
main.addEventListener('load',event=>{
  const paper=event.target.closest('.stage .spread:not(.under) .paper');
  if(paper) fitPaper(paper);
},true);

function render(event){
  pageResize.disconnect();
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
      return `<article aria-label="Page ${page}"><div class="paper"><div class="measure"><div class="page-content">${html}</div></div></div><span class="folio">${number(page)}</span>${corners}</article>`;
    }).join('')}</div>`;
    main.innerHTML = `<div class="stage"><div class="case ${current?'open':''}">${content}<div class="rings" aria-hidden="true"><i></i><i></i><i></i></div>${tabs(id)}</div></div>
    <nav class="controls" aria-label="Page navigation">${arrow(current,-1)}<span>${current?'<a href="#contents">Contents</a><a href="#cover">Close binder</a>':'Cover'}</span>${arrow(current,1)}</nav>`;
    fitSpread();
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
  const photo=e.target.closest('.portrait button, .photo')?.querySelector('img');
  if(!photo) return;
  const preview=photo.cloneNode();
  preview.loading='eager';
  preview.src=photo.closest('picture') ? photo.currentSrc : photo.dataset.original || photo.src;
  preview.alt=photo.alt.replace(/^Enlarge /,'');
  dialog.querySelector("a").href=preview.src;
  dialog.lastElementChild.replaceWith(preview);
  dialog.showModal();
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
