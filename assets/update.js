(() => {
 const text = () => window.MORPHEUS_TEXT[document.documentElement.lang];
 const select = (group,active) => group.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===active)));
 for(const gallery of document.querySelectorAll('.gallery')){
  const link=gallery.querySelector('a');
  const image=link.querySelector('img');
  let current;
  for(const button of gallery.querySelectorAll('button')){
   button.addEventListener('click', async ()=>{
    current=button;
    const next=new Image();
    next.src='assets/'+button.dataset.image+'.png';
    gallery.setAttribute('aria-busy','true');
    try{await next.decode()}catch{if(current===button)gallery.removeAttribute('aria-busy');return}
    if(current!==button)return;
    gallery.removeAttribute('aria-busy');
    select(gallery,button);
    image.src=link.href=next.src;
    image.dataset.alt=button.dataset.i18n;
    image.alt=button.textContent;
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
     image.animate([{opacity:.55},{opacity:1}],{duration:320});
   });
  }
 }
 const diagram=document.getElementById('diagram');
 if(!diagram)return;
 const active=id=>document.querySelector('#'+id+' [aria-pressed=true]').dataset.i18n;
 function draw(){
  const d=text();
  const env=active('environment'),photo=active('media')==='图片';
  const room=['普通影院','私人影院'].includes(env),black=env==='全黑模式';
  const left=diagram.firstElementChild,right=diagram.lastElementChild;
  left.replaceChildren();right.replaceChildren();
  function row(column,key,action){
   const line=document.createElement('div'),name=document.createElement('b'),desc=document.createElement('span');
   name.textContent=d[key]||key;
   desc.textContent=d[action];
   line.append(name,desc);column.append(line);
  }
  row(left,'L2','上一场景');
  row(left,'触控板','显示或隐藏控制栏');
  if(room){
   row(left,'方向键','左右换座，上下换排');
   row(left,'padLeftStickVertical',photo?'影院灯光':'座位高度');
   row(left,'padL1LeftStickVertical',photo?'座位高度':'影院灯光');
   row(left,'L3','长按重置高度');
  }else{
   if(black||photo)row(left,'方向键','旋转与翻转');
   row(left,black?'padLeftStick':'padLeftStickVertical',black?'平移画面':'缩放窗口');
   if(black){row(left,'padL1LeftStick','环绕画面');row(left,'L3','长按归位')}
  }
  row(left,'Options',photo?'画面调整':'更多设置');
  row(right,'R2','下一场景');
  row(right,'✕',photo?'显示控制栏':'播放或暂停');
  row(right,'○','返回或退出');
  if(!photo)row(right,'△','字幕');
  row(right,'□','AI 3D');
  row(right,'padRightStickHorizontal',photo?'切换图片':'快退与快进');
  row(right,'padRightStickVertical',room?'俯仰':black?'缩放画面':'缩放窗口');
  row(right,'padR1RightStickHorizontal',photo?'连续翻页':'切换影片');
  if(room)row(right,'padR1RightStickVertical',photo?'缩放图片':'反射光强度');
  row(right,'R3',room?'长按俯仰归零':'长按恢复大小');
  const tips=document.getElementById('tips');
  tips.replaceChildren();
  for(const key of ['按键提示','扳机提示','菜单提示',photo?'翻页提示':'进度提示',room?(photo?'影院图片提示':'反射光提示'):black||photo?'方向键提示':null]){
   if(!key) continue;
   const para=document.createElement('p');para.textContent=d[key];tips.append(para);
  }
 }
 for(const b of document.querySelectorAll('#pad .choices button'))b.addEventListener('click',()=>{select(b.parentElement,b);draw()});
 document.getElementById('language').addEventListener('change',draw);
 draw();
})();
