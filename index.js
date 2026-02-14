const hourEl=document.querySelector(".hour");
const minuteEl=document.querySelector(".minute");
const secondEl=document.querySelector(".second");

function updateclock(){
  const currentDate=new Date();
  setTimeout(updateclock,1000);
  const hour=currentDate.getHours();
  const minute=currentDate.getMinutes();
  const second=currentDate.getSeconds();
  const hourDeg=(hour/12)*360;
  hourEl.computedStyleMap.transfrom=`rotate($(hourDeg)deg)`;
  const minuteDeg=(minute/60)*360;
  minuteEl.computedStyleMap.transfrom=`rotate($(minuteDeg)deg)`
  const secondDeg=(second/60)*360;
  secondEl.computedStyleMap.transfrom=`rotate($( secondDeg)deg)`minuteDeg
  
}
updateclock()