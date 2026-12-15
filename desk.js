// Set image to a transparent PNG or WebP path to replace each CSS stand-in.
const deskObjects = [
  {kind:'psyduck',image:'images/psyduck.svg',left:'1.5%',top:'9%',width:192,angle:0,tooltip:'Psyduck · See the Pokéball lamp',href:'#pokeball'},
  {kind:'board',image:null,right:'-32px',top:'10%',width:190,angle:24,tooltip:'Explore research projects',href:'#edna'},
  {kind:'tape',image:null,left:'5%',bottom:'10%',width:112,angle:-12,tooltip:'Explore personal projects',href:'#gastly'},
  {kind:'pencil',image:null,right:'9%',bottom:'2%',width:20,angle:32,tooltip:'Pencil'}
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
  if(image) object.innerHTML=`<img src="${image}" alt="">`;
  else if(kind==='board') object.innerHTML='<i></i>';
  document.querySelector('.desk').append(object);
}
