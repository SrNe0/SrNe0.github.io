// Cielo estrellado de fondo (canvas#sky)
(function(){
  var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  // cielo: estrellas en tres profundidades y alguna fugaz
  var cs={}, c=document.getElementById('sky'),x=c.getContext('2d'),w,h,stars=[],shoot=null,mx=0,my=0;
  function colors(){ var st=getComputedStyle(document.documentElement); cs.cool=st.getPropertyValue('--star').trim(); cs.warm=st.getPropertyValue('--star-warm').trim(); }
  colors(); document.addEventListener('tema',function(){ colors(); if(calm) draw(0) });
  function size(){
    var d=Math.min(devicePixelRatio||1,2); w=innerWidth; h=innerHeight; c.width=w*d; c.height=h*d; x.setTransform(d,0,0,d,0,0);
    stars=[]; for(var i=0;i<Math.min(260,w*h/5000);i++) stars.push({x:Math.random()*w,y:Math.random()*h,z:Math.random(),p:Math.random()*6.3});
  }
  function draw(t){
    x.clearRect(0,0,w,h);
    stars.forEach(function(s){
      var px=(s.x+mx*s.z*24+w)%w, py=(s.y-scrollY*(.03+s.z*.12)+my*s.z*24)%h; if(py<0)py+=h;
      x.globalAlpha=.35+.55*Math.abs(Math.sin(t/900+s.p))*(.4+s.z*.6); x.fillStyle=s.z>.85?cs.warm:cs.cool;
      x.beginPath(); x.arc(px,py,.4+s.z*1.3,0,6.3); x.fill();
    });
    if(!shoot && !calm && Math.random()<.004) shoot={x:Math.random()*w,y:Math.random()*h*.4,l:1};
    if(shoot){
      var g=x.createLinearGradient(shoot.x,shoot.y,shoot.x-90,shoot.y-36); g.addColorStop(0,cs.cool); g.addColorStop(1,'transparent');
      x.globalAlpha=shoot.l; x.strokeStyle=g; x.lineWidth=2; x.beginPath(); x.moveTo(shoot.x,shoot.y); x.lineTo(shoot.x-90,shoot.y-36); x.stroke();
      shoot.x+=9; shoot.y+=3.6; shoot.l-=.018; if(shoot.l<=0) shoot=null;
    }
    if(!calm) requestAnimationFrame(draw);
  }
  size(); addEventListener('resize',function(){size(); if(calm) draw(0)}); requestAnimationFrame(draw);
  if(!calm) addEventListener('pointermove',function(e){mx=e.clientX/w-.5; my=e.clientY/h-.5});
})();
