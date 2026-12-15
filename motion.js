const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const single = matchMedia('(max-width:820px), (max-height:480px)');
const timing = {duration:720,easing:'cubic-bezier(.35,.05,.22,1)'};

function transition(old,rect,from,to){
  if(reduced.matches) return;
  const book = main.querySelector('.case');
  if(single.matches){
    book.animate([{transform:`translateX(${from<to?1:-1}8px)`},{transform:'none'}],{duration:210});
    return;
  }
  if(!from || !to){
    // Move the right half from the closed binder's bounds to its final position.
    const opening = !from;
    const spread = opening?book:old;
    const lid = (opening?old:book).querySelector('.cover');
    const target = book.getBoundingClientRect();
    const flat = opening?rect:target;
    const open = opening?target:rect;
    if(!opening){
      book.style.visibility='hidden';
      spread.inert=true;
      Object.assign(spread.style,{position:'fixed',top:open.top+'px',left:open.left+'px',width:open.width+'px',height:open.height+'px',zIndex:5});
      main.append(spread);
    }
    const options={...timing,direction:opening?'normal':'reverse'};
    const hinge = lid.cloneNode(true);
    hinge.inert=true;
    hinge.classList.add('hinge');
    spread.append(hinge);
    const dx=flat.left-open.left-open.width/2;
    const dy=flat.top-open.top;
    spread.style.transformOrigin='50% 0';
    spread.animate([
      {transform:`translate(${dx}px,${dy}px) scale(${2*flat.width/open.width},${flat.height/open.height})`,clipPath:'inset(-48px -112px 0 50%)'},
      {transform:'none',clipPath:'inset(-48px -112px 0 0)'}
    ],options).onfinish=()=>{hinge.remove();if(!opening){spread.remove();book.style.visibility='';}};
    hinge.animate([{transform:'perspective(1800px) rotateY(0)'},{transform:'perspective(1800px) rotateY(-179deg)'}],options);
    return;
  }
  const forward=from<to;
  const sign=forward?-1:1;
  const front=old.querySelectorAll('.spread article')[forward?1:0];
  const back=book.querySelectorAll('article')[forward?0:1];
  const under=old.querySelector('.spread');
  // Keep the old opposite page beneath the turning sheet until it lands.
  under.inert=true;
  under.classList.add('under',forward?'left':'right');
  front.inert=true;
  front.classList.add('leaf',forward?'right':'left');
  book.append(under,front);
  back.style.zIndex=2;
  const frames=(offset=0)=>[0,45,90,135,180].map((angle,i)=>({
    transform:`perspective(2000px) rotateY(${(angle-offset)*sign}deg) skewY(${[0,-2,-3,-2,0][i]}deg)`,
    filter:`brightness(${[1,.94,.78,.94,1][i]})`
  }));
  front.animate(frames(),timing).onfinish=()=>{
    front.remove();
    under.remove();
    back.style.zIndex='';
  };
  back.animate(frames(180),timing);
}

function enableDrag(){
  let drag;
  main.addEventListener('pointerdown',event=>{
    if(!event.isPrimary || event.button!==0 || current<=0) return;
    const page=event.target.closest('.spread:not(.under) article');
    if(!page || event.target.closest('a:not(.corner),button,video')) return;
    const bounds=page.getBoundingClientRect();
    const direction=single.matches?(event.clientX>bounds.left+bounds.width/2?1:-1):page.previousElementSibling?1:-1;
    const edge=direction===1?bounds.right-event.clientX:event.clientX-bounds.left;
    if(event.pointerType==='mouse' && edge>52) return;
    drag={page,x:event.clientX,direction,id:event.pointerId,progress:0};
  });
  main.addEventListener('pointermove',event=>{
    if(!drag || event.pointerId!==drag.id) return;
    const {page,x,direction}=drag;
    const dx=x-event.clientX;
    if(single.matches) drag.direction=Math.sign(dx);
    drag.progress=dx*drag.direction;
    if(drag.progress<6) return;
    if(main.hasPointerCapture(event.pointerId)===false && event.isTrusted) main.setPointerCapture(event.pointerId);
    if(!reduced.matches){
      page.style.transform=`perspective(1600px) rotateY(${-drag.direction*Math.min(32,drag.progress/4)}deg)`;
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
