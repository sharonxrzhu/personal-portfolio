const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const portrait = matchMedia('(max-width:600px) and (orientation: portrait), (max-width:820px) and (orientation: portrait) and (pointer: coarse)');
const timing = {duration:720,easing:'cubic-bezier(.35,.05,.22,1)'};
const turnFrames=(sign,offset=0)=>[0,45,90,135,180].map((angle,i)=>({
  transform:`perspective(2000px) rotateY(${(angle-offset)*sign}deg) skewY(${[0,-2,-3,-2,0][i]}deg)`,
  filter:`brightness(${[1,.94,.78,.94,1][i]})`
}));
let cancelTransition = null;

function transition(old,rect,from,to){
  cancelTransition?.();
  if(reduced.matches || portrait.matches) return;
  const book = main.querySelector('.stage .case');
  if(!book || !rect) return;
  if(!from || !to){
    // Slide the binder between closed and open positions while flipping the rigid cover around its spine.
    const opening = !from;
    const spread = opening ? book : old;
    const lid = (opening ? old : book).querySelector('.cover');
    const target = book.getBoundingClientRect();
    const open = opening ? target : rect;
    const closed = opening ? rect : target;
    const dx = closed.left - open.left - open.width / 2;
    const dy = closed.top - open.top;
    const pages = spread.querySelector('.spread');
    const back = pages?.querySelector('article:first-child');
    const hinge = lid.cloneNode(true);
    hinge.inert = true;
    hinge.classList.add('hinge');
    const coverBack = document.createElement('div');
    coverBack.className = 'cover-back';
    coverBack.inert = true;
    coverBack.setAttribute('aria-hidden', 'true');
    const cs = getComputedStyle(spread);
    coverBack.style.padding = `${cs.paddingTop} 0 ${cs.paddingBottom} ${cs.paddingLeft}`;
    if(back) coverBack.append(back.cloneNode(true));
    spread.classList.add('cover-flipping');
    spread.append(coverBack, hinge);
    if(!opening){
      book.style.visibility = 'hidden';
      spread.inert = true;
      Object.assign(spread.style,{
        position:'fixed',
        top:open.top+'px',
        left:open.left+'px',
        width:open.width+'px',
        height:open.height+'px',
        margin:'0',
        zIndex:5
      });
      main.append(spread);
    }
    const moveFrames = opening
      ? [{transform:`translate(${dx}px,${dy}px)`},{transform:'translate(0,0)'}]
      : [{transform:'translate(0,0)'},{transform:`translate(${dx}px,${dy}px)`}];
    let frontFrames = turnFrames(-1);
    let backFrames = turnFrames(-1, 180);
    if(!opening){
      frontFrames = frontFrames.slice().reverse();
      backFrames = backFrames.slice().reverse();
    }
    const moveAnim = spread.animate(moveFrames, timing);
    const backAnim = coverBack.animate(backFrames, timing);
    const hingeAnim = hinge.animate(frontFrames, timing);
    const cleanup = ()=>{
      cancelTransition = null;
      moveAnim.cancel();
      backAnim.cancel();
      hingeAnim.cancel();
      coverBack.remove();
      hinge.remove();
      spread.classList.remove('cover-flipping');
      if(!opening){
        spread.remove();
        book.style.visibility = '';
      }
    };
    cancelTransition = cleanup;
    hingeAnim.onfinish = cleanup;
    return;
  }
  const forward = from < to;
  const sign = forward ? -1 : 1;
  const front = old.querySelectorAll('.spread article')[forward ? 1 : 0];
  const back = book.querySelectorAll('article')[forward ? 0 : 1];
  const under = old.querySelector('.spread');
  if(!front || !back || !under) return;
  // Keep the old opposite page beneath the turning sheet until it lands.
  under.inert = true;
  under.classList.add('under', forward ? 'left' : 'right');
  front.inert = true;
  front.classList.add('leaf', forward ? 'right' : 'left');
  book.append(under, front);
  back.style.zIndex = 2;
  const frontAnim = front.animate(turnFrames(sign), timing);
  const backAnim = back.animate(turnFrames(sign, 180), timing);
  const cleanup = ()=>{
    cancelTransition = null;
    frontAnim.cancel();
    backAnim.cancel();
    front.remove();
    under.remove();
    back.style.zIndex = '';
  };
  cancelTransition = cleanup;
  frontAnim.onfinish = cleanup;
}

function enableDrag(){
  let drag;
  main.addEventListener('pointerdown',event=>{
    if(portrait.matches || !event.isPrimary || event.button!==0 || current<=0) return;
    const page=event.target.closest('.spread:not(.under) article');
    if(!page || event.target.closest('a:not(.corner),button,video')) return;
    const bounds=page.getBoundingClientRect();
    const direction=page.previousElementSibling?1:-1;
    const edge=direction===1?bounds.right-event.clientX:event.clientX-bounds.left;
    if(event.pointerType==='mouse' && edge>52) return;
    drag={page,x:event.clientX,direction,id:event.pointerId,progress:0};
  });
  main.addEventListener('pointermove',event=>{
    if(!drag || event.pointerId!==drag.id) return;
    const {page,x,direction}=drag;
    const dx=x-event.clientX;
    drag.progress=dx*direction;
    if(drag.progress<6) return;
    if(main.hasPointerCapture(event.pointerId)===false && event.isTrusted) main.setPointerCapture(event.pointerId);
    if(!reduced.matches){
      page.style.transform=`perspective(1600px) rotateY(${-direction*Math.min(32,drag.progress/4)}deg)`;
    }
  });
  function finish(event){
    if(!drag) return;
    const {page,direction,progress}=drag;
    drag=null;
    page.style.transform='';
    const target=destination(current,direction);
    if(event.type==='pointerup' && progress>42 && target) location.hash=target;
  }
  main.addEventListener('pointerup',finish);
  main.addEventListener('pointercancel',finish);
}
