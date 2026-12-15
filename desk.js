// Set image to a transparent PNG or WebP path to replace each CSS stand-in.
const deskObjects = [
  {kind:'ruler',image:null,left:'-110px',top:'20%',width:360,angle:-58,tooltip:'Measure twice, cut once'},
  {kind:'board',image:null,right:'-32px',top:'10%',width:190,angle:24,tooltip:'Explore research',href:'#edna'},
  {kind:'tape',image:null,left:'5%',bottom:'10%',width:112,angle:-12,tooltip:'Explore creative projects',href:'#gastly'},
  {kind:'pencil',image:null,right:'9%',bottom:'2%',width:20,angle:32,tooltip:'Pencil'}
];
for(const {kind,image,width,angle,tooltip,href,...position} of deskObjects){
  const object=document.createElement(href?'a':'div');
  object.className='object '+(image?'cutout':kind);
  object.title=tooltip;
  if(href){
    object.href=href;
    object.setAttribute('aria-label',tooltip);
  }else object.setAttribute('aria-hidden','true');
  Object.assign(object.style,position,{width:width+'px',transform:'rotate('+angle+'deg)'});
  if(image) object.innerHTML=`<img src="${image}" alt="">`;
  else if(kind==='board') object.innerHTML='<i></i>';
  else if(kind==='ruler') object.textContent='1　 2　 3　 4　 5　 6　 7　 8　 9';
  document.querySelector('.desk').append(object);
}
