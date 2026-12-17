const sections = ['Research / Professional Projects','Coursework Projects','Personal Projects'];
const phoneLandscape = matchMedia('(max-height:480px)');
const hasExtraMedia = p=>Boolean(p.image && p.media?.some(src=>src!==p.image));
const buildPages = ()=>['cover','about',...projects.flatMap(p=>phoneLandscape.matches && hasExtraMedia(p)?[p.id,p.id+'-2']:[p.id]),'hobbies','skills'];
let pages = buildPages();
const main = document.querySelector('main');
const dialog = document.querySelector('dialog');
const binder = document.querySelector('#binder');
const grid = document.querySelector('#grid');
const contacts = `<div class="links">
<a href="mailto:xz875@cornell.edu">xz875@cornell.edu</a>
<a href="https://linkedin.com/in/xinrongzhu">LinkedIn ↗</a>
<a href="https://github.com/sharonxrzhu">GitHub ↗</a>
<a href="images/Xinrong_Zhu_Resume.pdf" download>Download résumé ↓</a></div>`;
const about = `<h2>Hi, I’m Xinrong (shin-rong)!</h2>
  <div class="portrait" role="group" aria-label="Photos of Xinrong">
    <button class="suit"><img src="images/headshot_1.png" alt="Enlarge Xinrong in a suit and green tie"></button>
    <button class="hat"><img src="images/headshot_3.png" alt="Enlarge Xinrong wearing an animal hat"></button>
    <button class="sunglasses"><img src="images/headshot_4.png" alt="Enlarge Xinrong in red sunglasses"></button>
    <button class="costume"><img src="images/headshot_2.png" alt="Enlarge Xinrong in an orange costume"></button>
  </div>
  <p>I study Electrical and Computer Engineering at Cornell University, with a minor in Robotics.</p>
  <p>I like building things.</p>
  ${contacts}`;
const skills = [
  `<h1>Skills</h1>
  <h3>Programming & hardware design</h3><p>Python, Java, C++, HTML/CSS/JavaScript, Verilog, KiCad, LTSpice</p>
  <h3>CAD & fabrication</h3><p>Fusion 360, 3D printing, CNC (lathe, mill, drill press), soldering, AutoCAD</p>
  <h3>Lab & tools</h3><p>Oscilloscope, multimeter, power supplies, Microsoft Office, Git/GitHub, VS Code</p>
  <h3>Languages</h3>English (native), Chinese (native)`,
  `<h1>Thanks for visiting!</h1>
  <img class="sign final-sign" src="satellite.svg" alt="">
  <h2>Résumé &amp; contact</h2>
  <a class="pill" href="images/Xinrong_Zhu_Resume.pdf">View résumé ↗</a>
  ${contacts}
  <div class="final-links"><a href="#contents">Back to contents →</a></div>`
];
const cover = `<a class="cover" href="#about">
<span class="label"><small>Engineering &amp; Creative Portfolio</small><b>Xinrong Zhu</b><span>Cornell University | ECE &amp; Robotics</span></span>
<span class="art"><img src="robot-face.svg" alt="Smiling robot face sticker"><i>✦</i><i>✧</i><i>✦</i></span>
<span class="pill">Open binder &nbsp; →</span></a>`;
const number = n=>String(n).padStart(2,'0');
const folio = id=>number(2*pages.indexOf(id)-1);
function projectImage(src,alt,still){
  const img = `<img loading="lazy" data-original="${src}" src="${previews[src]||src}" alt="${alt}">`;
  return still ? `<picture><source media="(prefers-reduced-motion: reduce)" srcset="${still}">${img}</picture>` : img;
}
function group(section, cards=false){
  const items = projects.filter(p=>p.section===section).map(p=>{
    const preview = cards ? (p.image ? projectImage(p.image,p.alt,p.still) : '<strong>Coming soon</strong>') : '';
    return `<a href="#${p.id}">${preview}<span>${p.title}</span><small>${folio(p.id)}</small></a>`;
  });
  return `<h3 class="category cat${section}">${sections[section]}</h3><div class="${cards?'cards':'list'}">${items.join('')}</div>`;
}
function photo(src,alt,still){
  return `<button class="photo" aria-label="Enlarge ${alt}">${projectImage(src,alt,still)}</button>`;
}
const mediaLabels = {
  'chipsat-detector-schematic.png':'Circuit schematic showing the microcontroller, LoRa radio, GPS, antenna tuning and power supply',
  'wall-e-front.png':'Front view of the CAD model',
  'wall-e.jpg':'Assembled robot on treads with raised arms',
  'pat-pat.jpg':'Assembled satellite on its stand',
  'pat-pat-faces.png':'OLED expressions for each interaction state',
  'pat-pat-wiring.png':'Pico 2 W wiring diagram for sensors, motors, display and panels',
  'edna-overview.png':'System overview',
  'edna-electronics.png':'Sampler electronics',
  'edna-poster.png':'Research poster',
  'chipsat-detector-pcb.jpg':'Detector printed circuit board',
  'airxrp-pcb.jpg':'Controller interface board',
  'airxrp-box.jpg':'AirXRP kit',
  'airxrp-code.jpg':'Navigation code',
  'pokeball1.png':'Lamp detail',
  'pokeball2.JPG':'Lamp and stand',
  'gastly0.png':'Humidifier detail'
};
function project(p,part=1){
  const heading = `<h1>${p.title}</h1><div class="affiliation">${[p.institution,p.date].filter(Boolean).join(' · ')}</div>`;
  if(!p.image) return [heading+'<em>Project details coming soon.</em>', '<h2>Explore more</h2>'+group(p.section)];
  const links = Object.entries(p.links || {}).map(([label,url])=>
    `<a href="${url}" target="_blank" rel="noopener">${label} ↗</a>`
  ).join('');
  const media = p.media.filter(src=>src!==p.image).map(src=>
    /\.(mov|mp4)$/i.test(src) ? `<div><video controls playsinline preload="none" poster="${previews[p.image]||p.image}" src="${previews[src]||src}" aria-label="${p.title} demonstration"></video><a href="${src}">Open original video ↗</a></div>` :
    photo(src,p.title+' · '+(mediaLabels[src.split('/').pop()]||'Additional photograph'))
  );
  if(phoneLandscape.matches && hasExtraMedia(p)){
    if(part===2){
      return [
        `<h1 class="cont-title">${p.title} · Continued</h1>
         <h2 class="project-subhead">Results</h2><p>${p.results}</p>
         ${links ? `<div class="links project-links">${links}</div>` : ''}`,
        `<div class="cont-title cont-spacer" aria-hidden="true">${p.title} · Continued</div>
         <h2 class="project-subhead">Gallery</h2>
         <div class="media">${media.join('')}</div>`
      ];
    }
    return [
      heading+photo(p.image,p.alt,p.still)+`
       <h2 class="project-subhead">Project Goal</h2><p>${p.goal}</p>
       <div class="tags">${p.tags.map(t=>'<span>'+t+'</span>').join('')}</div>`,
      `<h2>My Contributions</h2>
       <ul class="contributions">${p.contributions.map(item=>`<li>${item}</li>`).join('')}</ul>
       <a class="continues" href="#${p.id}-2">Results &amp; gallery continue next page →</a>`
    ];
  }
  return [
    heading+photo(p.image,p.alt,p.still)+`
     <h2 class="project-subhead">Project Goal</h2><p>${p.goal}</p>
     <div class="tags">${p.tags.map(t=>'<span>'+t+'</span>').join('')}</div>`,
    `<h2>My Contributions</h2>
     <ul class="contributions">${p.contributions.map(item=>`<li>${item}</li>`).join('')}</ul>
     <h2 class="project-subhead">Results</h2><p>${p.results}</p>
     <div class="media">${media.join('')}</div>
     ${links ? `<div class="links project-links">${links}</div>` : ''}`
  ];
}
function spread(id){
  const part = id.endsWith('-2') ? 2 : 1;
  const baseId = id.replace(/-2$/,'');
  if(baseId==='about') return [about,`<div class="index"><h2>Contents</h2>
    ${sections.map((_,i)=>group(i)).join('')}
    <a class="category hobbies" href="#hobbies">Hobbies <small>${folio('hobbies')}</small></a>
    <a class="category cat3" href="#skills">Skills & résumé <small>${folio('skills')}</small></a></div>`];
  if(baseId==='hobbies') return [
    `<h1>Hobbies</h1>
     <p>When I’m away from my workbench, I enjoy snowboarding.</p>
     <div class="hobby-print snow">${photo('images/hobbies-snowboarding.png','Xinrong in snowboarding goggles beside a snowy trail sign')}</div>`,
    `<p>I like making crafts using various materials from cardboard to clay and crochet</p>
     <div class="hobby-print crafts">${photo('images/hobbies-crafting.png','Handmade crafts including a cardboard camera, a crocheted Psyduck, a decorated picture frame and miniature charms')}</div>
     <p>I’m also a big fan of Pokémon.</p>
     <div class="hobby-print pokemon">${photo('images/hobbies-pokemon.png','Xinrong wearing a Snorlax shirt at the Pokémon Café')}</div>`
  ];
  if(baseId==='skills') return skills;
  return project(projects.find(p=>p.id===baseId),part);
}
function tabs(id){
  const baseId = id.replace(/-2$/,'');
  const active = projects.find(project=>project.id===baseId);
  const top = [
    {label:'About Me',target:'about',color:'cat3'},
    ...sections.map((label,section)=>({label,section,color:'cat'+section})),
    {label:'Hobbies',target:'hobbies',color:'hobbies'}
  ].map(({label,target,section,color})=>{
    const href = target || projects.find(project=>project.section===section)?.id;
    if(!href) return '';
    const selected = (target ? baseId===target : active?.section===section) ? 'aria-current="true"' : '';
    const short = ['Research<span class="suffix-pro">/Professional</span>','Coursework','Personal'][section];
    const text = short ? `<span>${short}<span class="suffix"> Projects</span></span>` : label;
    return `<a class="${color}" href="#${href}" aria-label="${label}" ${selected}>${text}</a>`;
  });
  const side = projects.map(project=>{
    const selected = project===active ? 'aria-current="page"' : '';
    return `<a class="cat${project.section}" href="#${project.id}" ${selected}
      title="${project.title}" aria-label="${project.title}">
      <span>${project.tabLabel||project.tab||project.title}</span><span>${project.tab||project.title}</span></a>`;
  });
  return `<nav class="tabs" aria-label="Sections">${top.join('')}</nav>
    <nav class="project-tabs" aria-label="Projects">${side.join('')}</nav>`;
}
function arrow(index,direction,corner=false){
  const dest = destination(index,direction);
  const name = direction===1?'Next':'Previous';
  return dest ? `<a class="${corner?'corner '+name.toLowerCase():''}" href="#${dest}" aria-label="${name} page">${corner?'':direction===1?'→':'←'}</a>` : '<span></span>';
}
