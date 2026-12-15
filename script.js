const sections = ['Research','Robotics & Engineering','Creative Projects'];
const pages = ['cover','about','contents',...projects.map(p=>p.id),'skills'];
const main = document.querySelector('main');
const dialog = document.querySelector('dialog');
const binder = document.querySelector('#binder');
const grid = document.querySelector('#grid');
const contacts = `<div class="links">
<a href="mailto:xinrongzhu27@gmail.com">xinrongzhu27@gmail.com</a>
<a href="https://linkedin.com/in/xinrongzhu">LinkedIn ↗</a>
<a href="https://github.com/sharonxrzhu">GitHub ↗</a>
<a href="images/Xinrong_Zhu_Resume.pdf" download>Download résumé ↓</a></div>`;
const about = [
  `<small>About me</small><h1>Xinrong Zhu</h1><img class="portrait" src="images/headshot2.png" alt="Xinrong Zhu"><em>Xinrong (shin-rong) Zhu</em>`,
  `<small>Cornell University</small><h2>Hi, I’m Xinrong!</h2>
  <p>I’m an Electrical and Computer Engineering student at Cornell University with a minor in Robotics.</p>
  <p>I love building physical projects that bring together robotics, embedded systems, and CAD design. My research spans aquatic eDNA sampling and ChipSat hardware.</p>
  <p>I work best with my hands and love picking up new skills.</p><h3>Outside the lab</h3><p>Gaming, snowboarding, break dancing, crafting, and Pokémon.</p>
  <h3>Get in touch</h3>${contacts}`
];
const skills = [
  `<small>Toolkit</small><h1>Skills</h1>
  <h3>Programming & hardware design</h3><p>Python, Java, C++, HTML/CSS/JavaScript, Verilog, KiCad, LTSpice</p>
  <h3>CAD & fabrication</h3><p>Fusion 360, 3D printing, CNC (lathe, mill, drill press), soldering, AutoCAD</p>
  <h3>Lab & tools</h3><p>Oscilloscope, multimeter, power supplies, Microsoft Office, Git/GitHub, VS Code</p>
  <h3>Languages</h3>English (native), Chinese (native)`,
  `<small>Contact</small><h2>Résumé</h2><a class="pill" href="images/Xinrong_Zhu_Resume.pdf">View résumé ↗</a><h3>Connect</h3>${contacts}<img class="sign" src="satellite.svg" alt=""><em>Thanks for visiting!</em>`
];
const cover = `<a class="cover" href="#about">
<span class="label"><small>Engineering Portfolio</small><b>Xinrong Zhu</b><span>Cornell University</span></span>
<span class="art"><img src="satellite.svg" alt=""><i>✦</i><i>✧</i><i>✦</i></span>
<span class="pill">Open binder &nbsp; →</span></a>`;
const number = n=>String(n).padStart(2,'0');
function group(section, cards=false){
  const items = projects.filter(p=>p.section===section).map(p=>{
    const preview = cards ? (p.image ? `<img loading="lazy" src="${p.image}" alt="${p.alt}">` : '<strong>Coming soon</strong>') : '';
    return `<a href="#${p.id}">${preview}<span>${p.title}${!cards&&!p.image?' · Coming soon':''}</span><small>${number(pages.indexOf(p.id))}</small></a>`;
  });
  return `<h3>${sections[section]}</h3><div class="${cards?'cards':'list'}">${items.join('')}</div>`;
}
function photo(src,alt){
  return `<button class="photo" aria-label="Enlarge ${alt}"><img src="${src}" alt="${alt}"></button>`;
}
function project(p){
  const heading = `<small>${sections[p.section]}</small><h1>${p.title}</h1>`;
  if(!p.image) return [heading+'<em>Project details coming soon.</em>', '<h2>Explore more</h2>'+group(p.section)];
  const media = p.media.filter(src=>src!==p.image).map(src=>
    /\.(mov|mp4)$/i.test(src) ? `<div><video controls playsinline preload="metadata" src="${src}" aria-label="${p.title} demonstration"></video><a href="${src}">Open original video ↗</a></div>` :
    photo(src,p.title+' · '+src.split('/').pop().split('.')[0].replaceAll('-',' '))
  );
  return [
    heading+photo(p.image,p.alt)+`<p>${p.summary}</p><div class="tags">${p.tags.map(t=>'<span>'+t+'</span>').join('')}</div>`,
    `<small>Design & development</small><h2>My contributions</h2><p>${p.description.replaceAll('\n','<br>')}</p><div class="media">${media.join('')}</div>`
  ];
}
function spread(id){
  if(id==='about') return about;
  if(id==='skills') return skills;
  if(id==='contents') return ['<small>Project index</small><h1>Contents</h1>'+group(0)+group(2),group(1)+'<h3><a href="#skills">Skills & résumé →</a></h3>'];
  return project(projects.find(p=>p.id===id));
}
function tabs(id){
  const targets = ['about','contents',...sections.map((_,i)=>projects.find(p=>p.section===i).id),'skills'];
  const section = projects.find(p=>p.id===id)?.section;
  return '<nav class="tabs" aria-label="Sections">'+['About','Index','Research','Robotics','Creative','Skills'].map((name,i)=>
    `<a href="#${targets[i]}" ${(targets[i]===id||section===i-2)?'aria-current="true"':''}>${name}</a>`).join('')+'</nav>';
}
function arrow(index,direction,corner=false){
  const dest = pages[index+direction];
  const name = direction===1?'Next':'Previous';
  return dest ? `<a class="${corner?'corner':''}" href="#${dest}" aria-label="${name} page">${corner?'':direction===1?'→':'←'}</a>` : '<span></span>';
}
let current = 0;
function render(event){
  const hash = location.hash.slice(1);
  const id = hash==='projects'?'grid':pages.includes(hash)||hash==='grid'?hash:'cover';
  const previous = current;
  const old = main.querySelector('.case > .cover, .case > .spread');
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
      `<article>${html}${arrow(current,i?1:-1,true)}</article>`).join('')}</div>`;
    main.innerHTML = `<div class="case ${current?'open':''}">${content}<div class="rings" aria-hidden="true"><i></i><i></i><i></i></div>${tabs(id)}</div>
    <nav class="controls" aria-label="Page navigation">${arrow(current,-1)}<span>${current?number(current)+' / '+number(pages.length-1):'Cover'}</span>${arrow(current,1)}</nav>`;
    if(old && previous!==current && !matchMedia('(prefers-reduced-motion: reduce)').matches){
      const forward = previous<current;
      const sheet = previous===0?old:old.children[forward?1:0];
      // The outgoing page lifts first, then the incoming page settles on the other side.
      if(current>0 && previous>0 && !matchMedia('(max-width:820px),(max-height:680px)').matches){
        const incoming = main.querySelector('.spread').children[forward?0:1];
        incoming.animate([
          {transform:'perspective(1700px) rotateY('+(forward?90:-90)+'deg)',filter:'brightness(.85)'},
          {transform:'perspective(1700px) rotateY(0)',filter:'brightness(1)'}
        ],{duration:320,delay:330,fill:'backwards',easing:'ease-out'});
      }
      sheet.inert=true;
      sheet.classList.add('turn',forward?'forward':'back');
      main.querySelector('.case').append(sheet);
      sheet.addEventListener('animationend',()=>sheet.remove(),{once:true});
    }
  }
  if(event){main.focus({preventScroll:true});window.scrollTo(0,0);}
}
main.addEventListener('click',e=>{
  const img=e.target.closest?.('.photo')?.querySelector('img');
  if(img){dialog.querySelector('img').replaceWith(img.cloneNode());dialog.showModal();}
});
document.addEventListener('keydown',e=>{
  if(dialog.open||current<0||e.altKey||e.metaKey||e.ctrlKey||e.target.closest?.('video')) return;
  const destination = pages[current+({ArrowLeft:-1,ArrowRight:1}[e.key])];
  if(destination){e.preventDefault();location.hash=destination;}
});
window.addEventListener('hashchange',render);
render();
