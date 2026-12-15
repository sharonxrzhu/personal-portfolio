const sections = ['Research / Professional Projects','Coursework Projects','Personal Projects'];
const pages = ['cover','about',...projects.map(p=>p.id),'hobbies','skills','closing'];
const main = document.querySelector('main');
const dialog = document.querySelector('dialog');
const binder = document.querySelector('#binder');
const grid = document.querySelector('#grid');
const contacts = `<div class="links">
<a href="mailto:xinrongzhu27@gmail.com">xinrongzhu27@gmail.com</a>
<a href="https://linkedin.com/in/xinrongzhu">LinkedIn ↗</a>
<a href="https://github.com/sharonxrzhu">GitHub ↗</a>
<a href="images/Xinrong_Zhu_Resume.pdf" download>Download résumé ↓</a></div>`;
const about = `<small>About me · Xinrong Zhu</small><h1>Hi, I’m Xinrong!</h1>
  <div class="portrait" role="group" aria-label="Photos of Xinrong">
    <button class="suit"><img src="images/headshot_1.png" alt="Enlarge Xinrong in a suit and green tie"></button>
    <button class="hat"><img src="images/headshot_3.png" alt="Enlarge Xinrong wearing an animal hat"></button>
    <button class="sunglasses"><img src="images/headshot_4.png" alt="Enlarge Xinrong in red sunglasses"></button>
    <button class="costume"><img src="images/headshot_2.png" alt="Enlarge Xinrong in an orange costume"></button>
  </div>
  <em>Xinrong (shin-rong) Zhu</em>
  <p>I study Electrical and Computer Engineering at Cornell University, with a minor in Robotics.</p>
  <p>I love building things that bring electronics, code, and mechanical design together. My research spans aquatic eDNA sampling and ChipSat hardware.</p>
  <p>Outside the lab, I enjoy crochet, crafting, gaming, snowboarding, break dancing, and Pokémon.</p>
  ${contacts}`;
const skills = [
  `<small>Toolkit</small><h1>Skills</h1>
  <h3>Programming & hardware design</h3><p>Python, Java, C++, HTML/CSS/JavaScript, Verilog, KiCad, LTSpice</p>
  <h3>CAD & fabrication</h3><p>Fusion 360, 3D printing, CNC (lathe, mill, drill press), soldering, AutoCAD</p>
  <h3>Lab & tools</h3><p>Oscilloscope, multimeter, power supplies, Microsoft Office, Git/GitHub, VS Code</p>
  <h3>Languages</h3>English (native), Chinese (native)`,
  `<small>Cornell University</small><h2>Education & experience</h2>
  <p>Electrical and Computer Engineering · Minor in Robotics</p>
  <h3>Research</h3><p>Collective Embodied Intelligence Lab<br>Space Systems Design Studio</p>
  <h3>Electrical engineering internship</h3><p>DEKA Research & Development</p><h2>Résumé</h2><a class="pill" href="images/Xinrong_Zhu_Resume.pdf">View résumé ↗</a><h3>Connect</h3>${contacts}`
];
const cover = `<a class="cover" href="#about">
<span class="label"><small>Engineering &amp; Creative Portfolio</small><b>Xinrong Zhu</b><span>Cornell University | ECE &amp; Robotics</span></span>
<span class="art"><img src="satellite.svg" alt=""><i>✦</i><i>✧</i><i>✦</i></span>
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
  'wireless-water-quality.svg':'Conceptual overview of the optical sensing system',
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
function project(p){
  const heading = `<small>${sections[p.section]}</small><h1>${p.title}</h1><div class="affiliation">${[p.institution,p.date].filter(Boolean).join(' · ')}</div>`;
  if(!p.image) return [heading+'<em>Project details coming soon.</em>', '<h2>Explore more</h2>'+group(p.section)];
  const links = Object.entries(p.links || {}).map(([label,url])=>
    `<a href="${url}" target="_blank" rel="noopener">${label} ↗</a>`
  ).join('');
  const media = p.media.filter(src=>src!==p.image).map(src=>
    /\.(mov|mp4)$/i.test(src) ? `<div><video controls playsinline preload="none" poster="${previews[p.image]||p.image}" src="${previews[src]||src}" aria-label="${p.title} demonstration"></video><a href="${src}">Open original video ↗</a></div>` :
    photo(src,p.title+' · '+(mediaLabels[src.split('/').pop()]||'Additional photograph'))
  );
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
  if(id==='about') return [about,`<div class="index"><h2>Contents</h2>
    ${sections.map((_,i)=>group(i)).join('')}
    <a class="category hobbies" href="#hobbies">Hobbies <small>${folio('hobbies')}</small></a>
    <a class="category cat3" href="#skills">Skills & résumé <small>${folio('skills')}</small></a></div>`];
  if(id==='hobbies') return [
    `<small>Outside the lab</small><h1>Hobbies</h1>
     <h3>Crochet & crafting</h3>
     <p>I like making things by hand, from crocheted crafts to 3D-printed designs.</p>
     <h3>Snowboarding & break dancing</h3>
     <p>When I’m away from my workbench, I enjoy snowboarding and break dancing.</p>
     <h3>Gaming & Pokémon</h3>
     <p>I built a lamp that switches on when you press the Poké Ball button and a Gastly humidifier that makes its own mist.</p>`,
    `<small>From my workbench</small><h2>Pokémon-inspired builds</h2>
     <div class="hobby-photos">${['gastly','pokeball'].map(key=>{
       const item=projects.find(project=>project.id===key);
       return `<a href="#${key}"><img src="${previews[item.image]||item.image}" alt="${item.alt}">${item.title} →</a>`;
     }).join('')}</div>`
  ];
  if(id==='skills') return skills;
  if(id==='closing') return [
    '<small>End of portfolio</small><h1>Thanks for visiting!</h1><img class="sign" src="satellite.svg" alt=""><em>Xinrong Zhu</em>',
    '<h2>Get in touch</h2>'+contacts+'<h3><a href="#contents">Back to contents →</a></h3><a class="pill" href="#cover">Close binder</a>'
  ];
  return project(projects.find(p=>p.id===id));
}
function tabs(id){
  const active = projects.find(project=>project.id===id);
  const top = [
    {label:'About Me',target:'about',color:'cat3'},
    ...sections.map((label,section)=>({label,section,color:'cat'+section})),
    {label:'Hobbies',target:'hobbies',color:'hobbies'}
  ].map(({label,target,section,color})=>{
    const href = target || projects.find(project=>project.section===section)?.id;
    if(!href) return '';
    const selected = (target ? id===target : active?.section===section) ? 'aria-current="true"' : '';
    const short = ['Research / Professional','Coursework','Personal'][section];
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
