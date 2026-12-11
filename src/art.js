export function drawArt(ctx, type, x, y, w, h, accent) {
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(w / 560,h / 185);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 1;
  ctx.globalAlpha = .17;
  for (let i=0;i<=560;i+=28) {ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,185);ctx.stroke();}
  for (let i=0;i<=185;i+=23) {ctx.beginPath();ctx.moveTo(0,i);ctx.lineTo(560,i);ctx.stroke();}
  ctx.globalAlpha = .88;
  ctx.lineWidth = 2;
  if (type === 'market') {
    const points = [146,129,143,98,112,74,92,85,45,60,26,41,19];
    for (let i=0;i<points.length;i++){
      const left=25+i*42, height=185-points[i];
      ctx.fillStyle=accent;
      ctx.globalAlpha=.16;
      ctx.fillRect(left-7,points[i],14,height);
    }
    ctx.globalAlpha=1;
    ctx.beginPath();
    points.forEach((value,i) => ctx.lineTo(25+i*42,value));
    ctx.stroke();
    ctx.fillStyle=accent;
    points.forEach((value,i) => {ctx.beginPath();ctx.arc(25+i*42,value,3,0,Math.PI*2);ctx.fill();});
  } else if (type === 'cricket') {
    ctx.strokeRect(235,20,90,144);
    ctx.strokeRect(249,53,62,78);
    for (const r of [32,65,104]) {ctx.beginPath();ctx.ellipse(280,93,r,r*.7,0,0,Math.PI*2);ctx.stroke();}
    for (let i=0;i<55;i++){
      const a=i*2.39996,r=9+12*Math.sqrt(i);
      ctx.fillStyle=accent;
      ctx.fillRect(278+Math.cos(a)*r*2.1,91+Math.sin(a)*r*.8,3,3);
    }
  } else {
    const cols = type === 'legal' ? [4,2,4] : type === 'vision' ? [2,4,2] : [3,3,3];
    cols.forEach((count,column) => {
      for (let i=0;i<count;i++){
        const ax=85+column*195, ay=93+(i-(count-1)/2)*36;
        for(let j=0;column<2&&j<cols[column+1];j++) {
          ctx.globalAlpha=.42;
          ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(ax+195,93+(j-(cols[column+1]-1)/2)*36);ctx.stroke();
        }
        ctx.globalAlpha=1;
        ctx.fillStyle='#101d33';
        ctx.fillRect(ax-19,ay-9,38,18);
        ctx.strokeRect(ax-19,ay-9,38,18);
      }
    });
  }
  ctx.restore();
}
