// Set image to a transparent PNG or WebP path to replace each CSS stand-in.
const deskObjects = [
  {kind:'psyduck',image:'images/psyduck.svg',left:'1.5%',top:'9%',width:192,angle:0,tooltip:'Psyduck · See the Pokéball lamp',href:'#pokeball'},
  {kind:'board',image:null,right:'-32px',top:'10%',width:190,angle:24,tooltip:'See the ChipSat Detector',href:'#detector'},
  {kind:'crochet',image:null,right:'6%',bottom:'5%',width:132,angle:-5,tooltip:'See my crafting hobbies',href:'#hobbies'}
];
for(const {kind,image,width,angle,tooltip,href,...position} of deskObjects){
  const object=document.createElement(href?'a':'div');
  object.className='object '+(image?'cutout '+kind:kind);
  object.title=tooltip;
  if(href){
    object.href=href;
    object.setAttribute('aria-label',tooltip);
  }else object.setAttribute('aria-hidden','true');
  Object.assign(object.style,position,{width:width+'px',transform:'rotate('+angle+'deg)'});
  if(image) object.innerHTML=`<img src="${image}" alt="">${kind==='psyduck' ? `
    <svg class="psyduck-note" viewBox="0 0 250 266" aria-hidden="true">
      <path id="psyduck-note-curve" d="M35 67 Q125 -5 218 61" fill="none"/>
      <text><textPath href="#psyduck-note-curve" startOffset="50%" text-anchor="middle">try clicking on things on the desk</textPath></text>
      <path class="note-arrow" d="M215 67 Q241 86 200 113"/>
      <path class="note-arrowhead" d="m201 104-3 12 12-4"/>
    </svg>` : ''}`;
  else if(kind==='board') object.innerHTML='<i></i>';
  else if(kind==='crochet') object.innerHTML='<i></i><i></i>';
  document.querySelector('.desk').append(object);
}
