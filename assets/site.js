(()=>{'use strict';
const mark="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 56\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M1 47 23 9l9 16L45 3l18 31H50l-5-9-6 10h10l-7 12H20l6-11-3-5-9 16Z\"/></svg>",paths={"arrow-up-right":"<path d=\"M7 7h10v10\"/><path d=\"M7 17 17 7\"/>","arrow-left":"<path d=\"m12 19-7-7 7-7\"/><path d=\"M19 12H5\"/>","arrow-right":"<path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/>","check":"<path d=\"M20 6 9 17l-5-5\"/>","heart":"<path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\"/>","clock":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6l4 2\"/>","grid-2x2":"<path d=\"M12 3v18\"/><path d=\"M3 12h18\"/><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/>","gamepad-2":"<line x1=\"6\" x2=\"10\" y1=\"11\" y2=\"11\"/><line x1=\"8\" x2=\"8\" y1=\"9\" y2=\"13\"/><line x1=\"15\" x2=\"15.01\" y1=\"12\" y2=\"12\"/><line x1=\"18\" x2=\"18.01\" y1=\"10\" y2=\"10\"/><path d=\"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z\"/>","user":"<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\"/><circle cx=\"12\" cy=\"7\" r=\"4\"/>","x":"<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>","menu":"<path d=\"M4 5h16\"/><path d=\"M4 12h16\"/><path d=\"M4 19h16\"/>","calendar":"<path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/>","camera":"<path d=\"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z\"/><circle cx=\"12\" cy=\"13\" r=\"3\"/>","sliders-horizontal":"<path d=\"M10 5H3\"/><path d=\"M12 19H3\"/><path d=\"M14 3v4\"/><path d=\"M16 17v4\"/><path d=\"M21 12h-9\"/><path d=\"M21 19h-5\"/><path d=\"M21 5h-7\"/><path d=\"M8 10v4\"/><path d=\"M8 12H3\"/>","star":"<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z\"/>","undo-2":"<path d=\"M9 14 4 9l5-5\"/><path d=\"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11\"/>","trash-2":"<path d=\"M10 11v6\"/><path d=\"M14 11v6\"/><path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\"/><path d=\"M3 6h18\"/><path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/>","trending-down":"<path d=\"M16 17h6v-6\"/><path d=\"m22 17-8.5-8.5-5 5L2 7\"/>","download":"<path d=\"M12 15V3\"/><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><path d=\"m7 10 5 5 5-5\"/>","plus":"<path d=\"M5 12h14\"/><path d=\"M12 5v14\"/>","minus":"<path d=\"M5 12h14\"/>","maximize-2":"<path d=\"M15 3h6v6\"/><path d=\"m21 3-7 7\"/><path d=\"m3 21 7-7\"/><path d=\"M9 21H3v-6\"/>","chevron-right":"<path d=\"m9 18 6-6-6-6\"/>","chevron-left":"<path d=\"m15 18-6-6 6-6\"/>","users":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><path d=\"M16 3.128a4 4 0 0 1 0 7.744\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/>","route":"<circle cx=\"6\" cy=\"19\" r=\"3\"/><path d=\"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15\"/><circle cx=\"18\" cy=\"5\" r=\"3\"/>","mountain":"<path d=\"m8 3 4 8 5-5 5 15H2L8 3z\"/>","eye-off":"<path d=\"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49\"/><path d=\"M14.084 14.158a3 3 0 0 1-4.242-4.242\"/><path d=\"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143\"/><path d=\"m2 2 20 20\"/>","flag":"<path d=\"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528\"/>","user-plus":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><line x1=\"19\" x2=\"19\" y1=\"8\" y2=\"14\"/><line x1=\"22\" x2=\"16\" y1=\"11\" y2=\"11\"/>","message-circle":"<path d=\"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719\"/>","pencil":"<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\"/><path d=\"m15 5 4 4\"/>","shield-check":"<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/><path d=\"m9 12 2 2 4-4\"/>","bike":"<circle cx=\"18.5\" cy=\"17.5\" r=\"3.5\"/><circle cx=\"5.5\" cy=\"17.5\" r=\"3.5\"/><circle cx=\"15\" cy=\"5\" r=\"1\"/><path d=\"M12 17.5V14l-3-3 4-3 2 3h2\"/>","map-pin":"<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>","bookmark":"<path d=\"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z\"/>","play":"<path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\"/>","moon":"<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\"/>","sun":"<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2\"/><path d=\"M12 20v2\"/><path d=\"m4.93 4.93 1.41 1.41\"/><path d=\"m17.66 17.66 1.41 1.41\"/><path d=\"M2 12h2\"/><path d=\"M20 12h2\"/><path d=\"m6.34 17.66-1.41 1.41\"/><path d=\"m19.07 4.93-1.41 1.41\"/>","search":"<path d=\"m21 21-4.34-4.34\"/><circle cx=\"11\" cy=\"11\" r=\"8\"/>","info":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 16v-4\"/><path d=\"M12 8h.01\"/>","bell-ring":"<path d=\"M10.268 21a2 2 0 0 0 3.464 0\"/><path d=\"M22 8c0-2.3-.8-4.3-2-6\"/><path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\"/><path d=\"M4 2C2.8 3.7 2 5.7 2 8\"/>","lock-keyhole":"<circle cx=\"12\" cy=\"16\" r=\"1\"/><rect x=\"3\" y=\"10\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M7 10V7a5 5 0 0 1 10 0v3\"/>","maximize":"<path d=\"M8 3H5a2 2 0 0 0-2 2v3\"/><path d=\"M21 8V5a2 2 0 0 0-2-2h-3\"/><path d=\"M3 16v3a2 2 0 0 0 2 2h3\"/><path d=\"M16 21h3a2 2 0 0 0 2-2v-3\"/>","upload":"<path d=\"M12 3v12\"/><path d=\"m17 8-5-5-5 5\"/><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/>","trending-up":"<path d=\"M16 7h6v6\"/><path d=\"m22 7-8.5 8.5-5-5L2 17\"/>"};
function icon(name,size=20){
  return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+(paths[name]||paths.mountain)+'</svg>';
 }
// Shared by the browser preview, demo profile and server. Inputs are validated
// before this calculation. GeoJSON orders coordinates as longitude, latitude.
const DIFFICULTIES = ['green', 'blue', 'black', 'double-black'];
const TYPES = ['xc', 'trail', 'enduro', 'downhill', 'freeride', 'bike-park'];
const SURFACES = ['dirt', 'rock', 'gravel', 'mixed', 'sand'];
const TAGS = ['jumps', 'drops', 'flow', 'technical', 'family-friendly'];

const rad = Math.PI / 180;
function routeStats(coordinates) {
  let length = 0, up = 0, down = 0, grade = 0, measured = false;
  for (let i = 1; i < coordinates.length; i++) {
    const [lon, lat, elevation] = coordinates[i];
    const [lon0, lat0, elevation0] = coordinates[i - 1];
    const h = Math.sin((lat - lat0) * rad / 2) ** 2
      + Math.cos(lat * rad) * Math.cos(lat0 * rad) * Math.sin((lon - lon0) * rad / 2) ** 2;
    const meters = 2 * 6371008.8 * Math.asin(Math.sqrt(Math.max(0, Math.min(1, h))));
    length += meters;
    if (!Number.isFinite(elevation) || !Number.isFinite(elevation0) || meters === 0) continue;
    measured = true;
    const rise = elevation - elevation0;
    if (rise > 0) up += rise;
    else down -= rise;
    // GPS noise makes grade unreliable at sub-meter intervals.
    if (meters >= 1) grade = Math.max(grade, Math.abs(rise) / meters);
  }
  return {
    distanceKm: Math.round(length) / 1000,
    ascentM: measured ? Math.round(up) : null,
    descentM: measured ? Math.round(down) : null,
    maxGradePct: measured ? Math.round(grade * 1000) / 10 : null,
    // Easy pace on flat ground plus a separate allowance for climbing.
    estimatedMinutes: Math.ceil(60 * (length / 14000 + up / 600))
  };
}


// Original, layered illustrations. Only the focused panel needs a frame clock.
const Posters = (() => {
  const PI = Math.PI, tau = 2 * PI, sin = Math.sin, cos = Math.cos;
  const ink = '#101c24', dark = '#09131d', bone = '#fff2ce', mint = '#ddfe66';
  let stopOther;
  function art(canvas, id) {
    const snow = id === 'downhill', city = id === 'ebikes', dirt = id === 'mx', mtb = id === 'mtb';
    let c = canvas.getContext('2d'), seed = 1191;
    const rand = () => ((seed = Math.imul(1664525,seed) + 1013904223 >>> 0) / 4294967296);
    const w = canvas.width, h = canvas.height, size = Math.min(w, h), bleed = Math.ceil(w * .12);
    const cx = w * .5, horizon = h * .60;
    function color(a, b, y=0, y2=h, mid) {
      const g = c.createLinearGradient(0,y,0,y2);
      g.addColorStop(0,a);
      if (mid) g.addColorStop(.62,mid);
      g.addColorStop(1,b);
      return g;
    }
    function rect(fill,x,y,l,m) { c.fillStyle = fill; c.fillRect(x,y,l,m); }
    function glow(x,y,r,col) {
      const g = c.createRadialGradient(x,y,1,x,y,r);
      g.addColorStop(0,col); g.addColorStop(1,'rgba(255,220,140,0)');
      rect(g,x-r,y-r,r*2,r*2);
    }
    function dot(fill,x,y,r,ratio=1) {
      c.beginPath(); c.ellipse(x,y,r*ratio,r,0,0,tau); c.fillStyle=fill; c.fill();
    }
    function line(col,width,...p) {
      c.strokeStyle=col; c.lineWidth=width; c.beginPath(); c.moveTo(p[0],p[1]);
      for(let k=2;k<p.length;k+=2)c.lineTo(p[k],p[k+1]);
      c.stroke();
    }
    function poly(fill,...p) {
      c.fillStyle=fill; c.beginPath(); c.moveTo(p[0],p[1]);
      for(let k=2;k<p.length;k+=2)c.lineTo(p[k],p[k+1]);
      c.closePath(); c.fill();
    }
    function transform(x,y,s=1,angle=0) {
      c.save(); c.translate(x,y); c.rotate(angle); c.scale(s,s);
    }
    function pine(x,y,q,shade) {
      c.beginPath(); c.moveTo(x,y-q);
      for(let k=1;k<6;k++) {
        c.lineTo(x-q*(k*.029+.026),y-q*(1-k*.165));
        c.lineTo(x-q*(k*.026-.016),y-q*(1-k*.165+.049));
      }
      c.lineTo(x-.19*q,y-.06*q); c.lineTo(x-.03*q,y-.09*q);
      c.lineTo(x-.02*q,y+.05*q); c.lineTo(x+.02*q,y+.05*q);
      c.lineTo(x+.03*q,y-.09*q); c.lineTo(x+.19*q,y-.06*q);
      for(let k=5;k>=1;k--){
        c.lineTo(x+q*(k*.026-.016),y-q*(1-k*.165+.049));
        c.lineTo(x+q*(k*.029+.026),y-q*(1-k*.165));
      }
      c.closePath(); c.fillStyle=shade; c.fill();
    }
    function ridge(depth,col,light,shade,snowcap) {
      let x=-bleed-h*.22, y=depth*h, gap=h*.12;
      while(x<w+bleed) {
        const peak=x+gap*(.65+rand()), py=y-h*(.055+rand()*.18);
        const right=peak+gap*(.55+rand()), ry=h*(depth-.06+.09*rand());
        const a=x+(peak-x)*.53,b=y+(py-y)*.62,d=peak+(right-peak)*.36;
        poly(col,x-1,y, a,b,a+.06*gap,b+.01*h,peak,py,d,py+(ry-py)*.36,right+1,ry,right+1,h,x-1,h);
        poly(shade,peak,py,d,py+(ry-py)*.36,right,ry,peak+gap*.20,ry+.065*h,peak+.11*gap,py+.053*h);
        poly(light,peak,py,a+.06*gap,b+.01*h,a,b,x,y,peak-gap*.35,y-.01*h,peak-gap*.28,py+.045*h);
        if(snowcap) {
          poly('#fffdf2',peak,py,peak+.44*(right-peak),py+.44*(ry-py),
            peak+.17*(right-peak),py+.022*h,peak+.08*(right-peak),py+.041*h,peak-.10*gap,py+.029*h,
            peak-.38*gap,py+.073*h,peak-.23*gap,py+.028*h,a+.06*gap,b+.01*h);
          poly('#bbe5f6',peak,py,peak+.44*(right-peak),py+.44*(ry-py),peak+.17*(right-peak),py+.022*h,peak+.08*(right-peak),py+.041*h);
        }
        x=right; y=ry;
      }
    }
    function palms(x,y,q,lean) {
      transform(x,y,q/100,lean);
      const black='#13152f';
      poly(black,-4,8,-1,-44,-3,-93,0,-93,3,-44,4,8);
      for(let i=0;i<12;i++) {
        const side=i%2 ? -1:1, angle=(i%6)*.37-1.25+rand()*.3+(i>5?.18:0);
        transform(-1,-92,.63+rand()*.47,angle*side);
        c.scale(side,1);
        poly(black,0,0,5,-5,16,-7,23,-4,33,6,23,0,23,2,18,-1,19,2,14,-2,13,1,6,-2);
        c.restore();
      }
      c.restore();
    }
    function sky() {
      const colors = snow ? ['#0861aa','#e7ffff','#62cbef'] : city ? ['#131538','#ff977e','#8245ac']
        : dirt ? ['#ae3021','#ffe69a','#ff7434'] : ['#127778','#ffdb7d','#eab260'];
      rect(color(colors[0],colors[1],0,h*.53,colors[2]),-bleed,0,w+2*bleed,h);
      const sx = city ? w*.35 : snow ? w*.68 : dirt ? w*.66 : w*.37;
      const sy = h*(city?.29:snow?.23:.325);
      if(city) {
        for(let i=0;i<110;i++)dot(i%2?'#ffc8ec91':'#fff9',rand()*(w+bleed*2)-bleed,rand()*h*.27,rand()*.85+.15);
        for(let i=0;i<4;i++)line('#f1c7ff3b',.8, -bleed,h*.055+i*3,w+bleed,h*.105+i*3);
      }
      glow(sx,sy,size*.55,city?'#f578ff6b':'#fff156d6');
      dot(city?'#ffcebf':snow?'#fff':'#fff4b6',sx,sy,size*(city?.108:snow?.081:.183));
      if(city)for(let i=1;i<7;i++){
        const r=size*.108, y=i*r*.12, dx=Math.sqrt(r*r-y*y);
        rect('#b95a9d',sx-dx,sy+y,2*dx,i*.5);
      }
      for(let i=0;i<25;i++) {
        const x=(w+2*bleed)*rand()-bleed,y=(.07+rand()*.33)*h,q=(.035+.22*rand())*w;
        const shade=city?'#ffbabb32':dirt?'#ffcf8745':'#fff4ce55';
        poly(shade,x-q,y,x-q*.12,y-3,x+q*.18,y-2,x+q*.28,y-5,x+q*.60,y-3,x+q,y+1);
      }
      if(!city) {
        // A few swifts above the valley.
        for(let i=0;i<5;i++) {
          const x=w*(.12+.24*rand()), y=h*(.17+.065*rand()), s=h*(.003+.006*rand());
          line(snow?'#115480b0':'#513133b0',1,x-s,y-s*.35,x,y,x+s,y-s*.48);
        }
      }
      if(snow) {
        ridge(.48,'#b8deef','#ecf8ff','#73aecb',true);
        ridge(.60,'#83c0e3','#d4effb','#3075ae',true);
        ridge(.69,'#518cbb','#83bde0','#1a497c',true);
        for(let i=0;i<155;i++){
          const x=(w+2*bleed)*rand()-bleed;
          pine(x,h*.67-x*.075,h*(.014+rand()*.105),'#20578b');
        }
      } else if(city) {
        ridge(.55,'#8e569a','#98609d','#77518f',false);
        for(let k=0;k<3;k++) {
          for(let x=-bleed;x<w+bleed;) {
            const m=(.022+.079*rand())*h;
            const top=h*(.52+.046*k-(.025+rand()**2*.175));
            rect(['#813e82','#452759','#232042'][k],x,top,m,h-top);
            rect(k===0?'#b26198':'#834377',x,top,m*.19,h-top);
            if(rand()>.66){
              line('#392453',1.5,x+m*.5,top,x+m*.5,top-h*.067);
              dot('#ff7880',x+m*.5,top-h*.067,1.1);
            }
            if(rand()>.46)rect('#62e8ffb0',x,top,m,1.8);
            for(let a=3;a<m-3;a+=5) for(let b=top+6;b<.64*h;b+=6)
              if(rand()>.51)rect(rand()>.6?'#66eafdd6':'#ffbd97ae',x+a,b,2.4,2.1);
            x+=m*(.85+.27*rand());
          }
        }
      } else if(mtb) {
        ridge(.53,'#bb8754','#d59e5b','#a8734b');
        ridge(.63,'#73845f','#a69655','#5b7756');
        ridge(.70,'#2f6450','#487457','#254f47');
        for(let k=0;k<2;k++)for(let x=-bleed;x<w+bleed;x+=h*.007) {
          const y=h*(.63+.054*k+.03*sin(x*.03));
          const q=h*(.013+(.04+.023*k)*rand()+Math.abs(x-cx)/w*.18);
          pine(x,y,q,k?'#1a4236':'#39634c');
        }
      } else {
        ridge(.60,'#d5673b','#f08b4b','#bf5437');
        ridge(.66,'#9e4233','#ac4a34','#8d3c32');
        const red='#4f2731';
        c.save(); c.translate(0,h*.047);
        for(let ix=-1;ix<=1;ix+=2) {
          const x=w*(.50+.325*ix), y=h*(.24+.085*(1+ix));
          poly(red,x-1.6,y,x+1.6,y,x+4,h*.67,x-4,h*.67);
          transform(x,y,size/330,ix*.12);
          rect(red,-24,-12,48,24);
          for(let i=-2;i<3;i++) for(let j=-1;j<2;j++) {
            dot('#ffffc9',i*8.4,j*7,2.9);glow(i*8.4,j*7,12,'#ffd6819e');
          }
          c.restore();
        }
        for(let i=0;i<12;i++) {
          const x=rand()*w;
          line(red,1.2,x,h*.49,x,h*.55);
          poly(i%2?'#fdcb61':'#de2f27',x,h*.49,x+h*.029,h*.481,x+h*.029,h*.50,x,h*.506);
        }
        for(let i=0;i<9;i++) {
          const y=h*(.528+i*.011);
          rect(red,-bleed,y,w+2*bleed,5);
          for(let x=-bleed;x<w+bleed;x+=4) {
            dot(['#4a2525','#1f1c22','#f98f47','#c84c32'][Math.floor(4*rand())],x,y+rand()*4,1.9);
          }
        }
        c.restore();
      }
    }
    function foreground() {
      if (city) {
        rect(color('#30214e','#10142b',h*.64,h*.86),-bleed,h*.63,w+2*bleed,h);
        for(let i=0;i<20;i++) {
          const x=(w+2*bleed)*rand()-bleed;
          poly(i%2?'#e086e329':'#253e795e',x,h*.635,x+7,h*.635,x+w*.42,h,x+w*.35,h);
        }
        rect('#0c1029',-bleed,h*.575,w+2*bleed,h*.043);
        for(let i=0;i<4;i++)rect(i%2?'#f95db0':'#43ceff',-bleed,h*.59+i*5,w+2*bleed,1.8);
        for(let i=1;i<6;i++) {
          for(const s of [-1,1]) palms(w*(.5+s*(.064+.088*i)),h*.608,h*(.05+i*.074),s*.055);
        }
        for(const s of [-1,1]) {
          const x=w*(.5+.33*s), y=h*(s<0?.467:.548);
          transform(x,y,size*.005);
          rect('#28244e',-11,-4,22,8);
          for(let i=-1;i<=1;i++)line(s<0?'#ff6cbe':'#4be7ff',1.8,i*6-2,-2,i*6+1,0,i*6-2,2);
          c.restore();
        }
        line('#fca4f8b0',h*.008,-bleed,h*.71,w+bleed,h*.71);
        line('#52d8f1ac',h*.003,-bleed,h*.735,w+bleed,h*.735);
      } else if(snow) {
        const white='#e3f5ff';
        poly(white,-bleed,h*.67,w+bleed,h*.44,w+bleed,h,-bleed,h);
        for(let k=0;k<72;k++) {
          const x=(w+2*bleed)*rand()-bleed, y=h*(.68-.16*x/w+rand()*.39);
          poly(k%2?'#78b5e847':'#fff9',x,y,x+.13*w,y-.043*h,x-.22*w,y+.047*h);
        }
        for(let k=0;k<15;k++) {
          const x=(.79+rand()*.32)*w;
          pine(x,.54*h-(x-w*.8)*.18,h*(.045+.168*rand()),k%2?'#0d3b65':'#12335e');
        }
      } else {
        if(mtb) {
          for(let k=0;k<26;k++) {
            const side=k%2?1:-1;
            const x=(.5+side*(.33+rand()*.29))*w;
            pine(x,h*.75,(.14+rand()*.315)*h,'#113833');
          }
          for(const s of [-1,1]) {
            pine(w*(.5+s*.465),h*.68,h*(s>0?.57:.48),'#0f2f2c');
            pine(w*(.5+s*.42),h*.70,h*(s>0?.29:.37),'#102b27');
          }
        } else {
          rect('#311e28',-bleed,h*.629,w+2*bleed,h*.041);
          for(let i=-bleed;i<w+bleed;i+=h*.2) {
            const y=h*.634;
            transform(i,y,h*.0024);
            for(let k=0;k<4;k++) poly('#fd7949',k*6,11,k*6+6,0,k*6+10,0,k*6+4,11);
            c.restore();
          }
        }
        const lip=w*.235, end=w*.79, d=dirt?-.046:0;
        const dirtCol=dirt?'#d24e2c':'#af5831', edge=dirt?'#ffac58':'#f5b353';
        poly(dirtCol,-bleed,h*.719,lip*.4,h*.674,lip,h*(.585+d),lip+w*.05,h*.703,end,h*.702,w+bleed,h*.551,w+bleed,h,-bleed,h);
        poly(edge,-bleed,h*.719,lip*.4,h*.674,lip,h*(.585+d),lip-2,h*(.612+d),lip*.51,h*.69,-bleed,h*.747);
        poly('#55322b',lip,h*(.585+d),lip+w*.05,h*.70,end,h*.70,w+bleed,h*.569,w+bleed,h,-bleed,h,-bleed,h*.777,lip*.79,h*.694);
        poly(edge,end,h*.69,w+bleed,h*.532,w+bleed,h*.561,end+w*.055,h*.69);
        for(let i=0;i<92;i++) {
          const x=rand()*(w+bleed*2)-bleed,y=h*(.71+rand()*.107);
          poly(i%2?'#e473414a':'#24141e77',x,y,x-h*.013,y+1,x+h*.012,y-5);
        }
      }
    }
    function layer(draw) {
      const other = document.createElement('canvas');
      other.width=w+bleed*2; other.height=h;
      const old=c; c=other.getContext('2d');
      c.translate(bleed,0); draw(); c=old;
      return other;
    }
    const back=layer(sky), front=layer(()=>{
      foreground();
      const g=c.createRadialGradient(cx,h*.415,size*.24,cx,h*.415,Math.max(w,h)*.71);
      g.addColorStop(0,'#050e1800'); g.addColorStop(1,'#050e189d');
      rect(g,-bleed,0,w+2*bleed,h);
      const grain=document.createElement('canvas');
      grain.width=grain.height=90;
      const gc=grain.getContext('2d'), image=gc.createImageData(90,90), p=image.data;
      for(let i=0;i<p.length;i+=4) {
        p[i]=p[i+1]=p[i+2]=rand()>.5?255:0;p[i+3]=rand()*21;
      }
      gc.putImageData(image,0,0);
      rect(c.createPattern(grain,'repeat'),-bleed,0,w+2*bleed,h);
    });
    // Bicycle components use shared pivot points so heels, fork and bars follow the frame.
    function ring(shade,width,r,a=0,b=tau) {
      c.beginPath(); c.arc(0,0,r,a,b); c.strokeStyle=shade; c.lineWidth=width;c.stroke();
    }
    function wheel(x,r,travel,frontWheel,turn) {
      transform(x,0,r/34);
      c.scale(frontWheel?turn:1,1);
      c.lineCap='butt';
      ring(ink,dirt?12:city?10:7,32);
      ring(dark,dirt?8:city?7:5,33);
      if(!mtb) {
        c.setLineDash([3.2,3.6]);c.lineDashOffset=travel*14;
        ring('#101421',3.8,37.2);
        c.setLineDash([]);
      }
      ring(city?'#24b9fc':dirt?'#f27836':'#d9ddaa',1,29);
      ring(city?'#88edff':dirt?'#ffbd47':bone,.95,mtb?35.5:37.7,3.31,5.66);
      ring('#526069',1,27);
      c.save(); c.rotate(travel);
      c.beginPath();
      for(let i=0;i<16;i++) {
        const a=i*PI/8;
        c.moveTo(cos(a+.5)*3,sin(a+.5)*3); c.lineTo(cos(a)*27.5,sin(a)*27.5);
      }
      c.strokeStyle=city?'#86bbe9':ink; c.lineWidth=.82; c.stroke();
      ring(city?'#67ddff':dirt?'#fbd469':'#e3f479',1.4,28,.25,.77);
      ring(city?'#67ddff':dirt?'#fbd469':'#e3f479',1.4,28,PI+.25,PI+.77);
      c.restore();
      dot('#41505a',0,0,8.5); ring('#bac3bf',1.3,8.6);
      dot(dark,0,0,5);
      c.restore();
    }
    function helmet(x,y,a,main,shade,goggle,plain) {
      transform(x,y,1,a);
      poly(dark,-15,-7,-8,-15,5,-14,14,-6,14,3,16,8,12,13,2,11,-8,6,-15,4);
      poly(main,-15,-7,-8,-15,5,-14,12,-9,10,-5,-2,-4,-8,3,-14,1);
      poly(shade,-15,-7,-7,-10,1,-9,-7,-7,-13,1);
      poly(bone,-13,-9,-8,-15,5,-14,9,-11,-5,-12);
      line(shade,1.6,-12,1,-2,2,6,-2);
      if(!plain) {
        poly(dark,1,-9,17,-7,23,-4,10,-3,3,-5);
        poly(shade,3,-9,17,-7,23,-4,11,-6);
        poly(main,2,7,10,8,16,5,16,9,12,13,5,12);
        poly(dark,8,9,14,7,13,9,9,11);
      }
      poly('#0a1724',1,-4,13,-5,16,1,11,5,3,4);
      poly(goggle,3,-3,13,-4,15,.5,10,3,5,2);
      line('#fff6e0',1,6,-2,12,-2.7);
      c.restore();
    }
    function bike(t,v) {
      const jersey=city?'#439af4':dirt?'#fff1c2':'#ff602e', dim=city?'#294ba0':dirt?'#ef5837':'#af3025';
      const accent=city?'#66f6ff':dirt?'#ffe328':mint;
      const moto=!mtb;
      const turn=mtb?.75+v*.11:.93;
      const rear=moto?-66:-62, f=moto?68:62;
      const backX=city?-23:dirt?-43:-30, backY=city?-45:dirt?-65:-64;
      const sx=city?-2:dirt?-5:6, sy=(city?-86:dirt?-102:-94)+v*3;
      const barX=city?34:48, barY=city?-72:dirt?-73:-61;
      const rot=t*4.4;
      c.lineJoin='round';c.lineCap='round';
      // Far arm, leg and pedal.
      line(dark,9,sx+3,sy,sx+25,sy+19,barX+7,barY-3);
      line('#202837',15,backX,backY,-9,-37,-19,-9);line(ink,7,-22,-7,-6,-5);
      line('#606872',3,-18,-7,-1,-6);
      if(city) {
        glow(rear,0,56,'#4297ff5e');glow(f,0,56,'#008cff88');
        poly('#baf7ff3e',barX+10,-50,221,-90,221,-32,barX+10,-42);
      }
      wheel(rear,moto?31:34,rot,false,1);
      wheel(f,mtb?35:34,rot,true,turn);
      // Chain, swingarm and disc brake.
      line(ink,1.6,rear,-5,-5,-12,6,-3,-5,4,rear,6,rear,-5);
      line(ink,moto?9:5,rear,0,-9,-12);
      line('#60707d',moto?2.5:1.6,rear,-1,-9,-14);
      line(ink,4,rear,0,-24,-30,0,-6);
      dot('#c6c3b3',rear,0,2.5);
      line('#292e37',5,-39,-14,-24,-39);
      for(let i=0;i<6;i++)line('#fa8440',2.3,-39+i*1.9,-20-i*2.5,-33+i*1.9,-16-i*2.5);
      // Fork stanchions.
      line(ink,moto?10:6,barX-4,barY,f,0);
      line('#f5ab45',moto?4:2,barX,barY+8,f-7,-17);
      line(ink,moto?10:7,f-10,-24,f,0);
      line(jersey,moto?3:1.8,f-8,-24,f-3,-5);
      dot(bone,f,0,2);
      line(dark,2,barX-9,barY,barX-15,barY+7,barX-14,barY+14,barX+3,barY+22);
      line(ink,5,barX-9,barY+9,barX+3,barY,barX+9,barY-4);
      if(mtb) {
        line(ink,9,-1,-5,37,-45);
        line(accent,5,-1,-7,36,-46);
        line(ink,6,-26,-48,-4,-4);
        line(ink,6,-22,-37,39,-53,42,-44);
        line(accent,4,-22,-37,39,-53,42,-44);
        line('#2b4442',2,-2,-15,4,-21,20,-27);
        line(ink,5,-37,-48,-17,-49);
        line('#eecd87',1.5,-36,-50,-22,-50);
        line('#5b625a',4,-23,-39,-14,-22);
        line(mint,3,-16,-35,-20,-35,-13,-19);
        transform(-3,-4);ring(ink,3.5,7);c.restore();
        dot(ink,-3,-4,3.5);
        line(dark,4,-3,-4,9,-1);line('#a59b84',2,5,1,20,1);
      } else {
        const base=city?'#141a30':'#fc4f24';
        poly(dark,-40,-43,-50,-38,-15,-6,3,5,20,4,35,-40,35,-50,15,-57,-22,-46);
        poly('#354259',-28,-32,12,-44,23,-34,12,-5,-9,-6);
        poly(base,-83,-48,-56,-45,-25,-40,18,-52,32,-62,41,-53,32,-40,19,-23,-15,-35,-47,-32);
        line(dark,6,-51,-45,-21,-42,15,-53);
        poly('#edf2e3',-64,-42,-19,-41,-28,-28,-52,-34);
        poly(base,-27,-35,-21,-40,18,-50,36,-57,15,-30,-8,-27);
        poly(accent,7,-37,23,-49,32,-51,20,-41);
        poly(ink,34,-58,barX+10,-65,barX+15,-44,40,-42);
        poly(base,40,-46,f+21,-42,f+29,-37,f+5,-39,40,-39);
        if(city) {
          poly('#6286bd',13,-33,20,-31,12,-8,2,-6);
          line(accent,3,barX+8,-56,barX+13,-47);
          glow(barX+13,-49,19,'#80e7ffb0');
          line('#fc2f72',1.8,-76,-45,-61,-44);
        } else {
          poly(bone,barX-1,-62,barX+10,-65,barX+15,-44,barX+4,-46);
          poly(ink,barX+4,-58,barX+8,-60,barX+10,-49,barX+7,-50);
          line('#454354',7,-17,-23,-56,-33,-78,-36);
          line('#d0c5b0',3,-48,-33,-76,-37);
          dot(ink,12,-10,10);dot('#59636d',12,-10,6);
          for(let k=0;k<3;k++)line('#8993a0',1.6,12,-17-k*3,20,-17-k*3);
          line('#a6b7c0',3,19,-21,26,-13,22,0,12,2);
        }
      }
      // Near leg and articulated boot.
      const knee=city?10:dirt?-5:3;
      line(ink,18,backX,backY,knee,-35);
      line(dark,12,knee,-35,8,-7);
      poly('#324054',backX-7,backY-4,backX+3,backY-9,knee+8,-39,knee+1,-35,backX+3,backY+5);
      poly('#536272',backX-3,backY-7,backX+3,backY-9,knee+8,-39,knee+4,-39);
      poly(dark,knee-9,-37,knee+7,-45,knee+11,-34,knee+6,-25,knee-6,-24);
      poly(dim,knee+1,-41,knee+7,-43,knee+9,-35,knee+4,-29);
      line(moto?bone:'#5c6771',moto?10:5,knee+1,-23,8,-7);
      poly(ink,1,-10,12,-11,15,-8,24,-6,24,-2,3,-2);
      line(moto?jersey:bone,1.6,5,-3,22,-3);
      // Jersey, neck and elbow.
      transform(sx,sy);
      line(ink,13,-3,2,12,-6);
      c.restore();
      const hip=backX, top=backY;
      poly(ink,hip-13,top+3,hip-12,top-15,sx-10,sy-6,sx+2,sy-10,sx+13,sy+4,sx+3,sy+19,hip+12,top+7);
      poly(dim,hip-11,top,hip-10,top-14,sx-9,sy-5,sx+3,sy-8,sx+7,sy+9,hip+7,top+2);
      poly(jersey,hip-12,top-11,sx-10,sy-6,sx,sy-9,sx+5,sy+4,hip-3,top-3);
      poly(bone,hip-10,top-14,sx-10,sy-6,sx+1,sy-9,sx-4,sy-4);
      poly(ink,hip-2,top-13,hip+2,top-6,sx-2,sy+5,sx-7,sy+2);
      const elbowX=sx+(city?6:10), elbowY=sy+(city?23:27);
      line(ink,13,sx,sy,elbowX,elbowY,barX,barY);
      line(jersey,10,sx,sy,elbowX-2,elbowY-5);
      poly(dim,sx+4,sy-3,elbowX+3,elbowY-10,elbowX-3,elbowY-7,sx-1,sy+2);
      line(accent,3,elbowX-5,elbowY-6,elbowX+3,elbowY-10);
      line('#3b4552',5,elbowX,elbowY,barX-4,barY);
      line(bone,1.3,elbowX+2,elbowY-4,barX-6,barY-5);
      dot(ink,barX+1,barY,5);
      line(accent,2,barX,barY-3,barX+4,barY-2);
      helmet(sx+17,sy-10,(city?.51:mtb?.22:.05)+v*.07,city?'#1f3154':accent,city?'#38ceff':'#c95724',city?'#5af4ff':'#60e5f0',false);
    }
    function riderSnow(boarder,t) {
      c.lineCap='round';c.lineJoin='round';
      const hot=boarder?'#fe486f':'#ff531b', gold=boarder?'#87ffe8':'#ffbc29';
      const blue='#133458', cold='#275980';
      const v=sin(t*1.8)*3;
      if(boarder) {
        line(ink,13,-72,0,-59,5,62,2,78,-5);
        line(hot,4,-71,4,-61,9,64,6,78,-2);
      } else {
        line(blue,6,-114,-24,-31,-8,47,6,63,5);
        line(hot,2,-114,-22,-31,-6,47,8,63,7);
        line(blue,6,-72,-7,12,6,96,9,111,5);
        line(gold,2,-72,-5,12,8,96,11,112,7);
        line(blue,2,-95,-5,-50,-60+v);
        line(blue,2,61,-85+v,85,-6);
        line(blue,2,-94,-16,-87,-14);
        line(blue,2,78,-17,87,-20);
      }
      line(ink,21,-18,-59,-4,-32,-29,-9);
      line(cold,11,-16,-59,-3,-34,-25,-10);
      line(blue,21,-23,-59,21,-41,13,-9);
      line('#3d739c',8,-21,-63,25,-44,16,-8);
      line(gold,5,11,-10,24,-8);
      line(blue,12,-35,-11,-19,-9);
      line(ink,12,14,-7,28,-5);
      line(blue,2,10,-1,31,1);
      line(blue,14,16,-96,37,-68,61,-85+v);
      line(hot,11,16,-92,36,-68,55,-82+v);
      line(ink,11,5,-98,20,-109);
      poly(blue,-42,-53,-34,-82,-11,-106,15,-107,28,-96,17,-74,-8,-49);
      poly(hot,-41,-56,-35,-79,-9,-107,11,-105,21,-98,12,-80,-16,-54);
      poly(gold,-36,-78,-8,-106,12,-105,16,-99,-6,-99);
      poly('#953039',-39,-59,-7,-86,14,-93,5,-75,-8,-59);
      line(blue,16,-4,-95,-26,-71,-52,-60+v);
      line(hot,12,-4,-95,-25,-72,-42,-65+v);
      line(gold,4,-7,-99,-30,-75,-42,-69+v);
      dot(ink,-52,-60+v,8);dot(ink,61,-85+v,7);
      helmet(24,-116,.28,bone,blue,'#ff8a27',true);
    }
    function particles(t,x,y,s,n,spray) {
      seed=1271;
      for(let i=0;i<n;i++) {
        const p=(rand()+t*(.37+rand()*.45))%1;
        const ix=x-s*p*(30+rand()*120),iy=y+s*((spray?-1:1)*p*(rand()*65-12)+p*p*51-13*rand());
        const radius=(1-p*.39)*s*(.3+rand()*(i%3===0?4:2));
        const shade=spray?(i%2?'#ffffffaa':'#abdefcda'):i%3?'#ffc637bd':'#48202d90';
        poly(shade,ix-radius*1.6,iy+radius,ix+radius,iy-radius,ix+radius,iy+.25*radius);
      }
    }
    const unit=Math.min(w/(snow?237:dirt?249:232),h/(city?360:397));
    function draw(seconds) {
      // Slower at the apex, faster at the edges. The still frame sits at the apex.
      const t=seconds, wave=sin(t*1.38), drift=sin(t*.86), lift=(1-cos(t*1.38))*.5;
      const pan=size*.039*drift;
      c.setTransform(1,0,0,1,0,0);
      c.save();
      if(canvas.style)canvas.style.transform=t?'scale('+(1+.047*lift)+')':'';
      c.drawImage(back,-bleed-Math.round(pan*.27),0);
      c.drawImage(front,-bleed-Math.round(pan*1.4),0);
      if(city) {
        for(let i=0;i<14;i++) {
          const u=(i*.63+t*.89)%1, py=h*(.605+(i%5)*.031);
          const x=i%2?(1-u)*w:u*w;
          line(i%2?'#5f91fea6':'#ff567c8e',i%3+1,x,py,x+size*.34,py);
        }
      }
      if(snow) {
        const x=cx+unit*(21+wave*10),y=h*(.595+drift*.011);
        transform(cx-unit*60+pan*.9,h*(.348+.047*lift),unit*.54,-.24+wave*.5);
        riderSnow(true,t);
        c.restore();
        transform(x,y,unit,-.23+wave*.115);
        dot('#3683cbb8',-11,5,5,15);
        riderSnow(false,t);
        c.restore();
        particles(t,x-38*unit,y-4*unit,unit*.91,64,true);
      } else {
        const x=cx+pan*.92+(city?unit*3:0);
        const angle=city?-.60+.12*wave:dirt?-.10+.29*wave:-.21+.36*wave;
        const y=city?h*.633-unit*(-sin(angle)*66+34):h*(dirt?.38:.385)+unit*(31+lift*43);
        if(city){
          dot('#0b0e26d0',x-unit*23,h*.638,unit*4.2,18);
          line('#46cfff88',unit*2.3,x-unit*79,h*.644,x+unit*20,h*.644);
        } else {
          particles(t,x-unit*59,y+unit*(35-44*sin(angle)),unit,dirt?65:37,false);
          line(dirt?'#ffe19994':'#ffffccc0',.9,x-unit*45,y-unit*38,x-unit*132,y-unit*11);
          line(dirt?'#ffffbbb0':'#ffecd880',1.4,x-unit*43,y-unit*42,x-unit*105,y-unit*23);
        }
        transform(x,y,unit,angle);
        bike(t,wave);
        c.restore();
        if(mtb||dirt){
          const lx=w*(dirt?.65:.34)-pan*.25, ly=h*.31;
          glow(lx,ly,unit*46,'#ffd0564a');
          line('#fffabe6a',.8,lx-unit*60,ly,lx+unit*60,ly);
          dot('#fff07e32',w-lx+unit*47,ly+h*.205,unit*9);
        }
      }
      if(!city) {
        seed=781;
        for(let i=0;i<67;i++) {
          const x=w*((1+rand()-((t*(.03+rand()*.17))%1))%1);
          const y=h*((rand()+t*(.04+rand()*.09))%1);
          const r=rand()**3*1.9+.32;
          dot(snow?'#ffffffb9':dirt?'#ffefa483':'#fffccf8b',x,y,r);
        }
      }
      c.restore();
    }
    return draw;
  }

  function mount(container,low=false) {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
    const panels=[...container.querySelectorAll('[data-scene]')];
    let target=null, frame=0, last=0, runtime=0, resizeTimer=0;
    const clean=[];
    const listen=(el,name,fn)=>{
      el.addEventListener(name,fn);
      clean.push(()=>el.removeEventListener(name,fn));
    };
    const allowed=panel=>!low && !(reduced&&reduced.matches) && !panel.el.hasAttribute('data-still');
    const all=panels.map(el=>({el,canvas:el.querySelector('canvas'),video:null,draw:null})).filter(p=>p.canvas);
    function resize() {
      for(const p of all) {
        const w=p.el.clientWidth,h=p.el.clientHeight;
        if(w<2||h<2) continue;
        const ratio=Math.min(960/w,540/h,Math.max(1,window.devicePixelRatio||1));
        const x=Math.round(w*ratio),y=Math.round(h*ratio);
        // Let CSS cover small flex expansions without rebuilding four layered scenes.
        if(p.draw&&Math.abs(p.canvas.width/x-1)<.24&&Math.abs(p.canvas.height/y-1)<.24)continue;
        p.canvas.width=x;p.canvas.height=y;
        p.draw=art(p.canvas,p.el.dataset.scene);
        p.draw(p===target?runtime:0);
      }
    }
    // Optional local videos are opt-in. An omitted data-video never creates a request.
    function movie(p) {
      const source=p.el.dataset.video;
      if(!source||!/^\.?\/?media\/(mtb|mx|ebikes|downhill)\.mp4$/.test(source))return;
      if(!p.video) {
        const v=p.video=document.createElement('video');
        v.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;opacity:0;transition:opacity 350ms';
        v.playsInline=true;v.loop=true;v.muted=true;v.preload='none';v.src=source;
        v.setAttribute('aria-hidden','true');
        p.canvas.insertAdjacentElement('afterend',v);
        listen(v,'playing',()=>{if(target===p)v.style.opacity=1;else v.pause();});
        listen(v,'error',()=>{v.style.opacity=0;});
      }
      const play=p.video.play();
      if(play)play.catch(()=>{});
    }
    function animate(now) {
      if(!target)return;
      if(!allowed(target)){ stop();return; }
      const dt=now-last;
      if(!document.hidden&&dt>=32) {
        runtime+=Math.min(.08,dt*.001);last=now;
        if(target.draw&&(!target.video||target.video.paused))target.draw(runtime);
      }
      frame=requestAnimationFrame(animate);
    }
    function stop() {
      if(!target)return;
      cancelAnimationFrame(frame);
      if(target.video){target.video.pause();target.video.style.opacity=0;}
      if(target.draw)target.draw(0);
      target=null;
      if(stopOther===stop)stopOther=null;
    }
    function start(p) {
      if(target===p||!allowed(p))return;
      if(stopOther)stopOther();
      stopOther=stop;target=p;runtime=0;last=performance.now();
      movie(p);frame=requestAnimationFrame(animate);
    }
    for(const p of all) {
      listen(p.el,'mouseenter',()=>start(p));
      listen(p.el,'focusin',()=>start(p));
      listen(p.el,'mouseleave',()=>{if(p===target)stop();});
      listen(p.el,'focusout',e=>{if(p===target&&!p.el.contains(e.relatedTarget))stop();});
    }
    function change() { clearTimeout(resizeTimer); resizeTimer=setTimeout(resize,105); }
    if(window.ResizeObserver) {
      const observer=new ResizeObserver(change);
      all.forEach(p=>observer.observe(p.el));
      clean.push(()=>observer.disconnect());
    } else listen(window,'resize',change);
    listen(document,'visibilitychange',()=>{if(document.hidden)stop();});
    resize();
    return ()=>{
      stop(); clearTimeout(resizeTimer); clean.forEach(fn=>fn());
      all.forEach(p=>{ if(p.video){p.video.removeAttribute('src');p.video.load();p.video.remove();} p.draw=null; });
    };
  }
  return {mount};
})();

const $=id=>document.getElementById(id),main=$('main'),storeKey='ezryde.atlas.v2';
const defaults={name:'TrailRider',lang:'en',dark:false,saved:[],rsvps:[],reviews:{},submissions:[],remind:{},results:[]};
const state=load();
function load(){
 let data;
 try{data=JSON.parse(localStorage.getItem(storeKey)||'{}')}catch(_){}
 if(!data||typeof data!=='object')return {...defaults};
 const out={...defaults,...data};
 for(const k of ['saved','rsvps','submissions','results'])if(!Array.isArray(out[k]))out[k]=[];
 if(typeof out.name!=='string'||!out.name)out.name=defaults.name;
 if(!out.remind||typeof out.remind!=='object')out.remind={};
 if(!out.reviews||typeof out.reviews!=='object')out.reviews={};
 return out;
}
let toastTimer,limited=false;
function toast(msg){
 $('toast').textContent=msg;
 $('toast').classList.add('on');
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('on'),2800)
}
function save(){
 try{localStorage.setItem(storeKey,JSON.stringify(state));limited=false;return true}
 catch(_){limited=true;toast(t('Storage is full or blocked. Changes last until reload.','本地存储不可用，刷新后将丢失更改。'));return false}
}
const t=(en,zh)=>state.lang==='zh'?zh:en;
const tr=(o,k='name')=>o?(state.lang==='zh'&&o[k+'Zh']||o[k]||''):'';
function esc(value){return String(value==null?'':value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
const seed=JSON.parse($('seed').textContent),parks=seed.parks;
const originals=seed.trails.map(row=>({...row,...routeStats(row.route.coordinates),location:row.route.coordinates[0].slice(0,2)}));
let trails=originals.slice(),events=[];
const findPark=id=>parks.find(p=>p.id===id);
function sync(){
 trails=originals.concat(state.submissions.filter(a=>a.status==='published'));
 const cycle=42*86400000;
 events=seed.events.map(e=>{
   const anchor=Date.parse(e.start),start=anchor+Math.max(0,Math.ceil((Date.now()-anchor)/cycle))*cycle;
   return {...e,start:new Date(start).toISOString(),end:new Date(start+e.durationMinutes*60000).toISOString()};
 }).sort((a,b)=>a.start.localeCompare(b.start));
}
function art(t){
 const n=parks.findIndex(p=>p.id===t.parkId);
 return 'assets/'+(['forest','canyon','alpine','mesa'][n]||'forest')+'.svg';
}
function badge(d){
 const i=['green','blue','black','double-black'].indexOf(d),name=t(['Green','Blue','Black','Double black'],['绿色','蓝色','黑色','双黑'])[i]||t('Local','本地');
 return `<span class="difficulty diff-${i}"><i></i>${i===3?'<i></i>':''}${name}</span>`
}
function go(hash){
 const route=hash.startsWith('#')?hash:'#'+hash;
 if(location.hash===route){render(true);return}location.hash=route;
}
function rerender(){render(false)}
let closeView=null,active='',menuOpen=false;
function brand(){return `<a class="site-brand" href="#home" aria-label="EZRyde">${mark}<span>EZRyde</span></a>`}
const navLinks=()=>[['trails',t('Trails','路线')],['parks',t('Bike parks','公园')],['events',t('Events','活动')],['community',t('Community','社区')]];
function buttonLink(href,label,symbol='arrow-right',alt=false){
 return `<a class="btn${alt?' alt':''}" href="${href}">${label} ${icon(symbol,17)}</a>`
}
function heading(label,title,link,text){
 return `<div class="section-heading"><div>${label?`<div class="eyebrow">${label}</div>`:''}<h2>${title}</h2></div>${link?`<a href="${link}" class="text-link">${text} ${icon('arrow-right',18)}</a>`:''}</div>`
}
function tools(){
 const face=esc(Array.from(state.name).slice(0,2).join('').toUpperCase());
 return `<button type="button" class="site-icon language" data-site="lang" aria-label="${t('切换到中文','Switch to English')}" title="${t('简体中文','English')}">${t('中','EN')}</button>
 <button class="site-icon" data-site="dark" aria-label="${t('Toggle dark mode','切换深色模式')}" title="${t('Change theme','切换主题')}">${icon(state.dark?'sun':'moon',19)}</button>
 <a href="#profile" class="site-avatar" aria-label="${t('Your profile','你的主页')}" title="${esc(state.name)}">${face}</a>`
}
function header(){
 const links=navLinks().map(([path,label])=>`<a href="#${path}" ${active===path||active==='trail'&&path==='trails'?'aria-current="page"':''}>${label}</a>`).join('');
 $('header').innerHTML=`<div class="wrap topbar">${brand()}<nav class="desktop-links" aria-label="${t('Main','主导航')}">${links}</nav>
 <div class="head-tools"><a class="btn play-button" href="#game">${icon('gamepad-2',21)} ${t('Play EZRyde','开始游戏')}</a><div class="desktop-tools">${tools()}</div>
 <button class="site-icon burger" data-site="menu" aria-label="${t('Navigation','菜单')}" aria-controls="sitenav" aria-expanded="false">${icon('menu',26)}</button></div></div>
 <div id="sitenav" hidden><div class="wrap"><nav>${links}<a href="#submit">${t('Add a route','添加路线')}</a><a href="#profile">${t('Your profile','你的主页')}</a></nav><div class="head-tools">${tools()}</div></div></div>`;
 $('skip').textContent=t('Skip to content','跳至正文');
 $('footer').innerHTML=`<div class="wrap"><div class="footer-top">${brand()}<nav>
 <a href="#about">${t('About','关于')}</a><a href="#submit">${t('Add a route','添加路线')}</a><a href="#profile?view=saved">${t('Saved trails','已收藏路线')}</a><a href="#game">${t('Play EZRyde','开始游戏')}</a></nav></div>
 <p>${icon('info',16)} ${t('Fictional demo. Sample trails, parks, riders and events are invented. Never use sample tracks for navigation.','虚构演示。路线、公园、骑手和活动均为示例。请勿将示例轨迹用于导航。')}</p></div>`;
}
function setTheme(){
 document.documentElement.dataset.theme=state.dark?'night':'day';
 document.documentElement.lang=t('en','zh-Hans');
}
function toggleMenu(force){
 menuOpen=force===undefined?!menuOpen:force;
 $('sitenav').hidden=!menuOpen;const b=$('header').querySelector('.burger');
 b.setAttribute('aria-expanded',String(menuOpen));b.innerHTML=icon(menuOpen?'x':'menu',26);
}
$('header').addEventListener('click',e=>{
 const item=e.target.closest('[data-site]');if(!item){if(menuOpen&&e.target.closest('a'))toggleMenu(false);return}
 const action=item.dataset.site;
 if(action==='menu'){toggleMenu();return}
 if(action==='dark'){state.dark=!state.dark;save();setTheme();header();menuOpen=false;return}
 if(action==='lang'){state.lang=t('zh','en');save();render(false)}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menuOpen){toggleMenu(false);$('header').querySelector('.burger').focus()}});
$('skip').addEventListener('click',e=>{e.preventDefault();main.focus()});
function trailCard(r){
 const p=findPark(r.parkId),on=state.saved.includes(r.id);
 const reviews=[...(state.reviews[r.id]||[]),...(r.reviews||[])].filter(i=>i.rating);
 const rating=reviews.length?(reviews.reduce((n,i)=>n+i.rating,0)/reviews.length).toFixed(1):'—';
 return `<article class="panel ride-card">
 <a href="#trail?id=${encodeURIComponent(r.id)}">
 <div class="ride-image"><img src="${art(r)}" alt="">${badge(r.difficulty)}</div>
 <div class="ride-body"><div class="ride-title"><h3>${esc(tr(r))}</h3><strong>${icon('star',16)} ${rating}</strong></div>
 <p>${icon('map-pin',15)} ${esc(tr(p))} · ${esc(tr(r,'region'))}</p>
 <div class="ride-meta"><span>${icon('route',17)}${r.distanceKm.toFixed(1)} km</span><span>${icon('trending-up',17)}${r.ascentM} m</span><span>${icon('clock',16)}${r.estimatedMinutes} ${t('min','分钟')}</span></div>
 </div></a><button class="save-button" data-save="${r.id}" aria-pressed="${on}" aria-label="${t('Save','收藏')} ${esc(tr(r))}">${icon('heart',19)}</button></article>`
}
const modeInfo=[['mtb','MTB'],['ebikes','Ebikes'],['downhill','Downhill'],['mx','MX']];
function previewStatus(id){
 if(id==='mtb')return icon('play',13)+t('Play now','开始游戏');
 return state.remind[id]?icon('bell-ring',13)+t('Reminder on','已开启提醒'):icon('lock-keyhole',13)+t('Coming soon','即将推出');
}
function posters(){
 return `<div class="teaser">${modeInfo.map(([id,name],i)=>`<article data-scene="${id}"><canvas aria-hidden="true"></canvas>
 ${i===0?'<a href="#game?mode=mtb">':'<button data-preview="'+i+'" aria-pressed="'+!!state.remind[id]+'" aria-label="'+name+' · '+t('Remind me','提醒我')+'">'}<span class="t-status">${previewStatus(id)}</span><strong>${name}</strong>${i===0?'</a>':'</button>'}</article>`).join('')}</div>`;
}
function mountPosters(){
 const clean=Posters.mount(main,!!(navigator.deviceMemory&&navigator.deviceMemory<=2));
 main.querySelectorAll('[data-preview]').forEach(b=>b.onclick=()=>{
   const id=modeInfo[+b.dataset.preview][0];state.remind[id]=!state.remind[id];
   b.setAttribute('aria-pressed',String(state.remind[id]));
   if(save())toast(state.remind[id]?t('Coming soon · Reminder saved on this device','即将推出，已在本设备保存提醒'):t('Reminder removed','提醒已取消'));
   b.querySelector('span').innerHTML=previewStatus(id)
 });
 return clean;
}
function home(){
 const picks=['needle-song','ochre-wave','blue-hour'].map(id=>trails.find(r=>r.id===id));
 const total=Math.round(originals.reduce((n,r)=>n+r.distanceKm,0));
 main.innerHTML=`<section class="home-hero"><div class="wrap hero-inside"><div class="hero-copy">
 <span class="kicker"><i></i>${t('Mountain bike trail guide','山地骑行指南')}</span>
 <h1>${t('Find your','发现你的')}<br><em>${t('next ride.','下一段骑行')}</em></h1>
 <p>${t('Explore 20 trails and four bike parks in a fictional mountain biking world.','在虚构的山地世界中探索 20 条路线和 4 座骑行公园。')}</p>
 <form id="search" class="hero-search" role="search">${icon('search',21)}
 <input id="q" name="q" maxlength="120" aria-label="${t('Search trails','查找路线')}" type="search" placeholder="${t('Search trails, parks or regions','搜索路线、公园或地区')}">
 <button class="btn">${t('Search','搜索')} ${icon('arrow-right',18)}</button></form>
 <div class="quick"><b>${t('Explore','探索')}</b><a href="#trails?tags=flow">${t('Flow','流畅')}</a><a href="#trails?tags=jumps">${t('Jumps','跳台')}</a><a href="#trails?type=downhill">${t('Downhill','速降')}</a><a href="#trails?difficulty=green">${t('Beginner','入门')}</a></div>
 </div><a class="play-caption" href="#game?ride=1"><span>${icon('play',21)}</span><div><small>${t('Downhill game','速降游戏')}</small><strong>${t('Quick ride','快速骑行')} ${icon('arrow-up-right',16)}</strong></div></a></div></section>
 <section class="wrap home-section">${heading('',t('Trending trails','热门路线'),'#trails',t('All trails','所有路线'))}
 <div class="ride-cards">${picks.map(trailCard).join('')}</div></section>
 <section class="home-game"><div class="wrap home-section">${heading(t('EZRyde arcade','EZRyde 游戏厅'),t('Take the controls','亲自上场'),'#game',t('Open game','打开游戏'))}${posters()}</div></section>
 <div class="wrap home-columns"><section>${heading('',t('Bike parks','骑行公园'),'#parks',t('All parks','全部公园'))}
 <div class="compact-parks">${parks.map(p=>`<a href="#parks?id=${p.id}" class="panel"><img loading="lazy" src="${art({parkId:p.id})}" alt=""><div><h3>${tr(p)}</h3><small>${tr(p,'region')} · 5 ${t('trails','条路线')}</small></div>${icon('arrow-up-right',18)}</a>`).join('')}</div></section>
 <section>${heading('',t('Upcoming events','近期活动'),'#events',t('Calendar','日历'))}${Calendar.shortList()}</section></div>
 <div class="wrap totals">${[[20,t('Sample trails','示例路线')],[total+' km',t('Mapped trails','路线长度')],[4,t('Bike parks','骑行公园')],[12,t('Events','活动')]].map(([n,l])=>`<div><strong>${n}</strong><span>${l}</span></div>`).join('')}</div>`;
 $('search').onsubmit=e=>{e.preventDefault();const q=$('q').value.trim();go('#trails'+(q?'?q='+encodeURIComponent(q):''))};
 main.querySelectorAll('[data-save]').forEach(b=>b.onclick=()=>{
   const id=b.dataset.save,on=state.saved.includes(id);
   state.saved=on?state.saved.filter(v=>v!==id):state.saved.concat([id]);b.setAttribute('aria-pressed',String(!on));
   if(save())toast(on?t('Removed from saved trails','已取消收藏'):t('Trail saved to your profile','路线已收藏至你的主页'));
 });
 return mountPosters()
}
function parksPage(q){
 const id=q.get('id'),p=parks.find(p=>p.id===id);
 const region=p?tr(p,'region'):t('Sample directory','示例目录');
 const opts=t({chairlift:'Chairlift',gondola:'Gondola',shuttle:'Shuttle',pedal:'Pedal access'},{chairlift:'吊椅缆车',gondola:'厢式缆车',shuttle:'接驳车',pedal:'骑行上山'});
 const fac=t({water:'Water',rentals:'Rentals',repairs:'Repairs',cafe:'Café',restrooms:'Restrooms',picnic:'Picnic tables',parking:'Parking',shade:'Shade','skills-area':'Skills area'},{water:'饮水',rentals:'租车',repairs:'维修',cafe:'咖啡馆',restrooms:'洗手间',picnic:'野餐桌',parking:'停车场',shade:'遮阳区','skills-area':'技巧区'});
 main.innerHTML=`<div class="wrap directory"><div class="section-heading"><div><div class="eyebrow">${region}</div><h1>${p?tr(p):t('Bike parks','骑行公园')}</h1></div>${p?buttonLink('#parks',t('All parks','全部公园'),'grid-2x2',true):''}</div>
 <div class="park-grid ${p?'one':''}">${(p?[p]:parks).map(park=>{
 const runs=trails.filter(a=>a.parkId===park.id);
 return `<article class="panel park"><a href="#parks?id=${park.id}" class="park-thumb"><img src="${art({parkId:park.id})}" alt=""><span class="difficulty">${icon('map-pin',14)} ${tr(park,'region')}</span></a>
 <div class="park-info"><div class="ride-title"><h2>${tr(park)}</h2><strong>${park.tickets.max?'$'+park.tickets.min+'–'+park.tickets.max:t('Free','免费')}</strong></div>
 <div class="quick"><span>${icon('clock',16)} ${tr(park,'hours')}</span><span>${icon('mountain',17)} ${opts[park.lift]}</span></div>
 <p>${tr(park,'access')}</p>
 <p class="facilities">${park.facilities.map(v=>fac[v]||v).join(' &nbsp; / &nbsp; ')}</p>
 <div class="park-count">${['green','blue','black','double-black'].map(d=>`<a href="#trails?parkId=${park.id}&difficulty=${d}">${badge(d)}<b>${runs.filter(a=>a.difficulty===d).length}</b></a>`).join('')}</div>
 <a class="text-link" href="#trails?parkId=${park.id}">${t('Explore trails','浏览路线')} ${icon('arrow-right',17)}</a></div></article>`
 }).join('')}</div>
 ${p?`<div class="home-section">${heading('',t('Park trails','园内路线'))}<div class="ride-cards">${trails.filter(a=>a.parkId===id).map(trailCard).join('')}</div></div>`:''}</div>`;
 main.querySelectorAll('[data-save]').forEach(b=>b.onclick=()=>{
   const id=b.dataset.save,on=state.saved.includes(id);
   state.saved=on?state.saved.filter(v=>v!==id):state.saved.concat([id]);b.setAttribute('aria-pressed',String(!on));
   if(save())toast(on?t('Removed from saved trails','已取消收藏'):t('Trail saved','已收藏'));
 })
}
function readScores(){
 let stored=[];
 try{stored=JSON.parse(localStorage.getItem('ezryde.solo.v3')||'{}').best||[]}catch(_){}
 const combined=Array.from({length:20},(_,i)=>{
   const a=state.results[i],b=stored[i];if(!a)return b;if(!b)return a;
   return {name:a.name,score:Math.max(a.score,b.score),stars:Math.max(a.stars,b.stars),time:Math.min(a.time,b.time)};
 });
 return combined.filter(v=>v&&Number.isFinite(v.time)&&Number.isFinite(v.score)&&Number.isFinite(v.stars));
}
function scoreRows(){
 const rows=readScores();
 return rows.length?rows.map(r=>`<div class="score-row"><strong>${esc(r.name)}</strong><span>${r.score} ${t('pts','分')}</span><span>${r.time.toFixed(2)}s</span><b>${'★'.repeat(Math.max(0,Math.min(3,r.stars)))}</b></div>`).join(''):`<p>${t('Finish a stage to record your best time, score and stars here.','完成关卡后，你的最佳时间、得分和星级将显示在这里。')}</p>`
}
function arcade(q){
 const src='game.html'+(q.has('ride')?'?ride=1':q.get('mode')==='mtb'?'?mode=mtb':'');
 const controls=[['W / S',t('Pedal and brake on dirt. In the air, do a No-Hander or Superman.','地面加速与刹车。空中双手离把或超人式。')],['A / D',t('Steer on dirt, whip in the air.','地面转向，空中甩尾。')],['← → / ↑ ↓',t('Spin, backflip or frontflip. Release before landing.','旋转、后空翻或前空翻。落地之前松开。')],['C · H · M',t('Camera, hints, sound.','切换镜头、提示和声音。')],['R · Esc',t('Restart, hold R to rewind, or pause with Esc.','重新开始，长按 R 回到检查点，Esc 暂停。')]];
 main.innerHTML=`<div class="wrap arcade">
 <div class="section-heading"><h1>EZRyde MTB</h1><div class="head-tools"><button class="btn alt" id="fullgame">${icon('maximize',18)} ${t('Full screen','全屏')}</button><a class="btn" href="${src}" target="_blank" rel="noopener">${t('Open game','打开游戏')} ${icon('arrow-up-right',18)}</a></div></div>
 <div class="player" id="player"><iframe id="gameplay" title="EZRyde MTB" src="${src}" allowfullscreen allow="fullscreen; autoplay"></iframe></div>
 <div class="game-below"><div><h2>${t('How to ride','骑行指南')}</h2>${controls.map(([a,b])=>`<p><kbd>${a}</kbd>${b}</p>`).join('')}</div><div><h2>${t('Personal bests','个人纪录')}</h2><div id="records">${scoreRows()}</div></div></div></div>`;
 const game=$('gameplay');
 $('fullgame').onclick=async()=>{
   try{if(!$('player').requestFullscreen)throw 0;await $('player').requestFullscreen();game.focus()}
   catch(_){toast(t('Use Open game for a full-window view.','使用“打开游戏”进入独立窗口。'))}
 };
 game.onload=()=>{try{game.focus()}catch(_){}};
 const receive=e=>{
   if(e.source!==game.contentWindow||!e.data||e.data.type!=='EZRyde-run'||!Array.isArray(e.data.best))return;
   state.results=e.data.best.slice(0,20).map(v=>v&&typeof v.name==='string'&&Number.isFinite(v.score)&&Number.isFinite(v.time)&&Number.isFinite(v.stars)?{name:v.name.slice(0,40),time:v.time,score:v.score,stars:v.stars}:null);
   save();$('records').innerHTML=scoreRows();
 };
 const refresh=()=>{$('records').innerHTML=scoreRows()};
 window.addEventListener('message',receive);window.addEventListener('storage',refresh);
 return ()=>{window.removeEventListener('message',receive);window.removeEventListener('storage',refresh)}
}
function about(){
 main.innerHTML=`<section class="wrap directory about"><div class="eyebrow">${t('About EZRyde','关于 EZRyde')}</div>
 <h1>${t('A fictional trail guide','虚构骑行指南')}</h1><p>${t('Explore an illustrated mountain biking world, plan a pretend park day or take on 20 downhill courses in EZRyde MTB. Every sample trail, rider, park and event is invented. Maps and GPX exports are for demonstration only.','探索插画山地世界，规划虚拟骑行，或在 EZRyde MTB 中挑战 20 条速降赛道。所有示例均为虚构，地图和 GPX 文件仅用于演示。')}</p>
 <p>${t('Your nickname, saves, RSVPs, reviews, photos and routes stay in this browser. Other people using this browser can see them. Clearing site data removes local changes. This demo sends no registrations, reports or reminders.','昵称、收藏、报名、评论、照片及路线仅保存在此浏览器中。其他使用同一浏览器的人也可以看到。清除网站数据会删除更改。本演示不会发送报名、举报或提醒。')}</p>
 <div class="quick">${buttonLink('#trails',t('Browse trails','浏览路线'))}${buttonLink('#game',t('Play game','开始游戏'),'gamepad-2',true)}</div></section>`
}
// Fictional rider journal. Only store the viewer's edits and compressed images.
const Social = (() => {
  const people = [
    ['sage', 'SageLoam', 'SL', 'fir-hollow'],
    ['ember', 'RedDust', 'RD', 'kiln-yard'],
    ['pine', 'PineMoth', 'PM', 'alder-ferry'],
    ['ash', 'RimRunner', 'RR', 'ember-step']
  ];
  const samples = [
    ['sage','needle-song',34,28,'The last dip sent me out of the trees with enough speed to clear the bend without a pedal stroke.','冲过最后一个低洼处，一脚都没蹬就滑过了林外的弯道。','pine','That last bend is my favorite.','我最喜欢最后那个弯。'],
    ['ember','ochre-wave',26,17,'Three laps before lunch. The rollers run best if I relax my elbows.','午饭前骑了三圈。放松手肘，过起伏路顺多了。','ash','The long rollers or the split line?','长起伏路还是分叉那段？'],
    ['pine','blue-hour',57,36,'Stopped above the lake for ten minutes. The wind died down and every tree had a twin in the water.','在湖边高处停了十分钟。风静下来，每棵树在湖里都有了倒影。','sage','I could stay up there all afternoon.','我能在那里待一整个下午。'],
    ['ash','night-orbit',45,23,'Took the longer loop around the rim and caught a sliver of moon over the mesa.','绕火山口走了大环线，看到台地上空的一弯新月。'],
    ['sage','pocket-berms',21,9,'Tried the higher line today. It opens up a much better view into turn two.','今天试了高线，第二个弯看得清多了。'],
    ['pine','reed-loop',19,14,'First ride on the rebuilt bike. Nothing rattled!','翻修后的车第一次上路，终于没有异响了！']
  ];
  const id = () => 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const person = key => people.find(p => p[0] === key);
  const name = key => key === 'me' ? state.name : person(key)?.[1] || t('Rider','车手');
  const riderLink = key => '#profile' + (key === 'me' ? '' : '?user=' + encodeURIComponent(key));
  const trailLink = key => '#trail?id=' + encodeURIComponent(key);
  const getTrail = key => trails.find(a => a.id === key) || state.submissions.find(a => a.id === key);
  const km = num => Number(num || 0).toFixed(1) + ' ' + t('km','公里');
  const mins = num => num + ' ' + t('min','分钟');
  const formatDate = (value, utc = false) => new Date(value).toLocaleDateString(t('en-US','zh-CN'), {month:'short',day:'numeric',timeZone:utc?'UTC':undefined});
  const temporary = () => t('Storage is unavailable. Changes last until reload.','存储空间不可用。更改仅保留到刷新页面。');
  const sample = () => '<span class="so-sample">' + t('Sample','示例') + '</span>';
  const myLabel = () => t('Only on this device','仅保存在此设备');
  const btn = (op, key, label, symbol, classes = 'so-icon', extra = '') =>
    '<button type="button" class="'+classes+'" data-act="'+op+'" data-key="'+esc(key)+'" aria-label="'+esc(label)+'" title="'+esc(label)+'" '+extra+'>' +
    (symbol ? icon(symbol,17) : '') + (classes.includes('so-icon') ? '' : esc(label)) + '</button>';
  const empty = (text, label='', link='') => '<div class="so-empty panel">' + icon('mountain',34) +
    '<p>' + text + '</p>' + (label ? '<a class="btn alt" href="'+link+'">' + label + '</a>' : '') + '</div>';
  function data() {
    const s = state.social || (state.social = {});
    for (const key of ['rides','comments','liked','following','hidden','reports']) {
      if (!Array.isArray(s[key])) s[key] = [];
    }
    return s;
  }
  function allRides(s) {
    return s.rides.concat(samples.map(([user,trail,minutes,likes,en,zh,replyBy,replyEn,replyZh],i)=>({
      user, trail, minutes, likes, id:'r'+i, caption:t(en,zh), sample:true,
      reply: replyBy && {id:'c'+i,user:replyBy,body:t(replyEn,replyZh)}
    })));
  }
  const visible = (s, item) => !s.hidden.includes(item.id) && !s.reports.includes(item.id);
  const picture = item => item.sample && getTrail(item.trail) ? art(getTrail(item.trail)) :
    typeof item.photo === 'string' && /^data:image\/jpeg;base64,\/9j\//.test(item.photo) ? item.photo : '';
  function avatar(user) {
    const info = person(user);
    return '<span aria-hidden="true" class="so-avatar so-' + (info ? info[0] : 'me') + '">' +
      esc(info ? info[2] : Array.from(state.name).slice(0,2).join('').toUpperCase()) + '</span>';
  }
  function follow(s, user) {
    const following = s.following.includes(user);
    return btn('follow',user,following ? t('Following','已关注') : t('Follow','关注'),
      following ? 'check':'user-plus', 'so-pill', 'aria-pressed="'+following+'"');
  }
  function rider(s, user) {
    const park = parks.find(a=>a.id === person(user)[3]);
    return '<div class="so-row"><a class="so-user" href="'+riderLink(user)+'">'+avatar(user)+'<span><b>'+
      esc(name(user))+'</b><small>'+esc(park ? tr(park) : '')+'</small></span></a>'+follow(s,user)+'</div>';
  }
  function stats(items) {
    const distance = items.reduce((sum,r)=>sum + (getTrail(r.trail)?.distanceKm || 0), 0);
    const minutes = items.reduce((sum,r)=>sum + r.minutes, 0);
    return '<div class="so-stats">' + [[items.length,t('Rides','骑行次数')],[km(distance),t('Distance','里程')],[mins(minutes),t('Ride time','骑行时长')]]
      .map(([n,k])=>'<div><b>'+n+'</b><small>'+k+'</small></div>').join('') + '</div>';
  }
  function achievements(items) {
    const regions = new Set(items.map(r=>getTrail(r.trail)?.region).filter(Boolean));
    const badges = [
      ['bike',t('First lap','第一圈'),items.length,1],
      ['camera',t('Trail lens','骑行镜头'),items.filter(r=>picture(r)).length,1],
      ['map-pin',t('Three regions','探索三区'),regions.size,3],
      ['mountain',t('High five','五次骑行'),items.length,5]
    ];
    return '<section class="panel so-inset"><h3>'+t('Badges','徽章')+'</h3><div class="so-badges">' +
      badges.map(([symbol,title,n,goal])=>'<div class="'+(n>=goal?'so-earned':'')+'"><span>'+icon(symbol,22)+
        '</span><b>'+title+'</b><small>'+(n>=goal?t('Earned','已获得'):n+' / '+goal)+'</small></div>').join('')+'</div></section>';
  }
  function actions(item) {
    return item.user === 'me' ? btn('remove',item.id,t('Delete','删除'),'trash-2') :
      btn('hide',item.id,t('Hide on this device','在此设备隐藏'),'eye-off') +
      btn('report',item.id,t('Report for local review','举报并本地审核'),'flag');
  }
  function post(s, r) {
    const route = getTrail(r.trail);
    const photo = picture(r);
    const liked = s.liked.includes(r.id);
    const replies = (r.reply?[r.reply]:[]).concat(s.comments.filter(c=>c.ride===r.id)).filter(c=>visible(s,c));
    const title = route ? esc(tr(route)) : t('Trail ride','山地骑行');
    const info = '<strong>'+title+'</strong><span>' + (route? km(route.distanceKm)+' · ':'')+mins(r.minutes)+'</span>';
    const text = '<span class="so-place">'+info+'</span>';
    return '<article class="panel so-post" data-ride="'+esc(r.id)+'"><div class="so-row so-pad"><a class="so-user" href="'+
      riderLink(r.user)+'">'+avatar(r.user)+'<span><b>'+esc(name(r.user))+'</b><small>'+(r.sample ? sample() : formatDate(r.created))+
      '</small></span></a><div class="so-controls">'+actions(r)+'</div></div>' +
      (route ? '<a class="so-cover'+(photo?'':' so-plain')+'" href="'+trailLink(route.id)+'">' +
        (photo?'<img loading="lazy" src="'+esc(photo)+'" alt="'+title+'">':'')+text+icon('arrow-up-right',24)+'</a>' : text) +
      (r.caption?'<p class="so-caption">'+esc(r.caption)+'</p>':'') +
      '<div class="so-bar"><button type="button" class="so-like" data-act="like" data-key="'+esc(r.id)+'" aria-pressed="'+liked+
      '" aria-label="'+t('Like this ride','给这次骑行点赞')+'">'+icon('heart',18)+' '+((r.likes || 0) + Number(liked))+'</button>' +
      '<button type="button" data-act="thread" data-key="'+esc(r.id)+'" aria-expanded="false">'+icon('message-circle',18)+' '+
      t('Comments','评论')+' ('+replies.length+')</button></div>' +
      '<div class="so-replies" hidden>'+replies.map(c=>
        '<div class="so-reply"><p><a href="'+riderLink(c.user)+'"><b>'+esc(name(c.user))+'</b></a> '+esc(c.body)+
        '</p><div class="so-controls">'+actions(c)+'</div></div>').join('')+
        '<form data-form="comment" data-id="'+esc(r.id)+'"><input aria-label="'+t('Comment','评论')+'" name="body" required maxlength="240" placeholder="'+
        t('Add a local comment…','添加本地评论…')+'"><button class="btn">'+t('Post','发布')+'</button></form></div></article>';
  }
  function compose() {
    return '<form class="so-compose panel so-inset" hidden data-form="ride"><div class="so-row"><h3>'+t('Log a ride','记录骑行')+
      '</h3>'+btn('compose','',t('Close','关闭'),'x')+'</div><div class="so-fields"><label>'+t('Trail','路线')+
      '<select name="trail" required>'+trails.map(a=>'<option value="'+esc(a.id)+'">'+esc(tr(a))+'</option>').join('')+'</select></label><label>'+
      t('Minutes','分钟')+'<input required type="number" min="1" max="1440" value="30" name="minutes"></label></div><label>'+
      t('Field notes','骑行笔记')+'<textarea rows="2" name="caption" maxlength="280" placeholder="'+
      t('How did the trail ride?','这次骑行感觉如何？')+'"></textarea></label><label>'+t('Optional photo · JPEG, PNG or WebP up to 2 MB','可选照片 · JPEG、PNG 或 WebP，最大 2 MB')+
      '<input type="file" name="photo" accept="image/jpeg,image/png,image/webp"></label><small>'+
      t('Keep names and locations private on shared devices.','共用设备上请勿填写真实姓名和位置。')+'</small><p role="status"></p><button class="btn">'+
      t('Save ride','保存骑行')+icon('check',18)+'</button></form>';
  }
  function tabs(list, base, current) {
    return '<nav aria-label="'+t('Sections','栏目')+'" class="so-tabs">'+list.map(([key,label])=>
      '<a href="#'+base+'?view='+key+'" '+(current===key?'aria-current="page"':'')+'>'+label+'</a>').join('')+'</nav>';
  }
  function layout(body,q,render) {
    main.innerHTML='<div class="wrap so-app">'+body+'</div>';
    const root = main.querySelector('.so-app');
    root.addEventListener('click',e=>handleClick(e,root,q,render));
    root.addEventListener('submit',e=>handleForm(e,root,q,render));
  }
  function community(q) {
    const s=data(), all=allRides(s).filter(r=>visible(s,r));
    const mine=all.filter(r=>r.user==='me');
    const filter=q.get('view') || 'feed';
    const one=q.get('post');
    const filtered=all.filter(r=>one?r.id===one:filter==='mine'?r.user==='me':filter==='following'?s.following.includes(r.user):true);
    const intro='<div class="so-heading"><div><p class="eyebrow">'+t('Community','骑行社区')+'</p><h1>'+t('Ride feed','骑行动态')+
      '</h1><p>'+t('Fictional riders and trails. Your posts and follows stay on this device.','车手和路线均为虚构。你的动态和关注仅保存在此设备。')+
      '</p></div>'+btn('compose','',t('Log a ride','记录骑行'),'plus','btn')+'</div>';
    const side='<aside class="so-side"><section class="panel so-inset"><a class="so-row" href="#profile"><span class="so-user">'+avatar('me')+
      '<span><b>'+esc(state.name)+'</b><small>'+t('My profile','个人主页')+'</small></span></span>'+icon('chevron-right')+'</a>'+
      stats(mine)+'</section><section class="panel so-inset"><h3>'+t('Sample riders','示例车手')+'</h3><div class="so-list">'+
      people.map(p=>rider(s,p[0])).join('')+'</div></section><a class="so-queue" href="#profile?view=review">'+icon('shield-check')+
      t('Local review','本地审核')+icon('chevron-right')+'</a></aside>';
    const menu=one?'<a class="btn alt" href="#community">'+t('Back to feed','返回动态')+'</a>':
      tabs([['feed',t('All rides','全部骑行')],['photos',t('Photos','照片')],['following',t('Following','已关注')],['mine',t('My rides','我的骑行')]],'community',filter);
    const photos=filtered.filter(picture);
    const gallery='<div class="so-gallery">'+photos.map(r=>'<a href="#community?post='+encodeURIComponent(r.id)+'"><img loading="lazy" src="'+
      esc(picture(r))+'" alt=""><span>'+esc(getTrail(r.trail)?tr(getTrail(r.trail)):name(r.user))+'<small>'+
      esc(name(r.user))+' · '+(r.sample?t('Sample','示例'):formatDate(r.created))+'</small></span></a>').join('')+'</div>';
    const content=filter==='photos'&& !one ? (photos.length?gallery:empty(t('Add a photo to a ride to start a gallery.','为骑行添加照片即可创建相册。'))) :
      filtered.length?filtered.map(r=>post(s,r)).join(''):empty(one?t('This post is hidden or unavailable.','此动态已隐藏或不可用。'):
        filter==='following'?t('Follow a sample rider to see their rides here.','关注示例车手后即可在此查看他们的骑行。'):
        t('Log your first ride to see it here.','记录第一次骑行后即可在此查看。'),t('All rides','全部骑行'),'#community');
    layout(intro+'<div class="so-grid"><div class="so-stack">'+compose()+menu+content+'</div>'+side+'</div>',q,community);
  }
  function savedItems() {
    const list=state.saved.map(getTrail).filter(Boolean);
    const attending=events.filter(event=>state.rsvps.includes(event.id));
    return '<section class="panel so-inset"><h3>'+t('Saved trails','已收藏路线')+'</h3><div class="so-list">'+
      (list.length?list.map(a=>'<div class="so-row"><a href="'+trailLink(a.id)+'" class="so-user"><img class="so-thumb" src="'+
        esc(art(a))+'" alt=""><span><b>'+esc(tr(a))+'</b><small>'+km(a.distanceKm)+' · '+esc(tr(a,'region'))+'</small></span></a>'+
        btn('unsave',a.id,t('Remove from saved','取消收藏'),'bookmark','so-icon so-marked')+'</div>').join('') :
        empty(t('Bookmark a trail for your next ride.','收藏路线，准备下一次骑行。'),t('Find a trail','查找路线'),'#trails'))+
      '</div></section><section class="panel so-inset"><h3>'+t('My events','我的活动')+'</h3><div class="so-list">'+
      (attending.length?attending.map(a=>'<div class="so-row"><a class="so-user" href="#events">'+icon('calendar')+'<span><b>'+
        esc(tr(a))+'</b><small>'+formatDate(a.start,true)+'</small></span></a>'+btn('leave',a.id,t('Cancel RSVP','取消报名'),'x')+'</div>').join(''):
        empty(t('RSVP to a sample event to add it here.','报名示例活动后即可在此查看。'),t('See events','查看活动'),'#events'))+'</div></section>';
  }
  function submissions() {
    const labels = {published:t('Published locally','已在本地发布'),pending:t('Pending','待审核'),rejected:t('Declined','已拒绝')};
    return '<section class="panel so-inset"><div class="so-row"><h3>'+t('My routes','我的路线')+'</h3><a class="btn alt" href="#submit">'+icon('plus',16)+
      t('Add route','添加路线')+'</a></div><p class="so-note">'+t('Review a route, then add it to the trail finder on this device.','审核路线后，将它添加到此设备的路线搜索中。')+
      '</p><div class="so-list">'+(state.submissions.length?state.submissions.map(a=>'<div class="so-row so-local"><a class="so-user" href="'+trailLink(a.id)+'">'+
        icon('route')+'<span><b>'+esc(tr(a))+'</b><small>'+km(a.distanceKm)+' · '+(labels[a.status] || labels.pending)+'</small></span></a>'+
        (a.status==='published'?btn('pending',a.id,t('Unpublish','取消发布'),'eye-off','so-pill'):
          '<div class="so-controls">'+btn('publish',a.id,t('Publish locally','本地发布'),'check','so-pill')+
          (a.status==='rejected'?'':btn('reject',a.id,t('Decline','拒绝'),'x','so-pill'))+'</div>')+'</div>').join(''):
        empty(t('Draw a route or import a GPX track.','绘制路线或导入 GPX 轨迹。')))+'</div></section>';
  }
  function moderation(s) {
    const rides=allRides(s), items=rides.concat(s.comments,rides.map(r=>r.reply).filter(Boolean));
    const list=[...s.reports,...s.hidden].map(key=>items.find(item=>item.id===key)).filter(Boolean);
    return '<section class="panel so-inset"><h3>'+t('Hidden & reported','隐藏与举报')+'</h3><p class="so-note">'+
      t('Reports are local to this browser. No messages are sent to other riders.','举报仅保存在此浏览器中，不会发送给其他车手。')+'</p><div class="so-list">'+
      (list.length?list.map(item=>'<div class="so-row so-local"><div><b>'+esc(name(item.user))+' · '+
        (s.reports.includes(item.id)?t('Reported','已举报'):t('Hidden','已隐藏'))+'</b><small>'+
        esc(item.body||item.caption||t('Ride photo','骑行照片'))+'</small></div><div class="so-controls">'+
        btn('restore',item.id,t('Restore','恢复'),'check','so-pill')+
        (s.reports.includes(item.id)?btn('hide',item.id,t('Keep hidden','保持隐藏'),'eye-off','so-pill'):'')+
        '</div></div>').join(''):empty(t('Nothing to review.','没有待审核内容。')))+'</div></section>';
  }
  function profile(q) {
    const other=person(q.get('user'));
    const user=other?other[0]:'me', own=!other;
    const s=data(), rides=allRides(s).filter(r=>r.user===user&&visible(s,r));
    const view=own?q.get('view') || 'rides':'rides';
    const head='<div class="so-profile"><div class="so-profline">'+avatar(user)+'<div><p class="eyebrow">'+
      (own?myLabel():t('Fictional rider','虚构车手'))+'</p><h1>'+esc(name(user))+'</h1></div>'+
      (own?btn('edit','',t('Edit nickname','修改昵称'),'pencil','so-pill'):follow(s,user))+'</div>'+
      (own?'<form hidden data-form="rename"><input name="nickname" required maxlength="24" autocomplete="off" aria-label="'+
        t('Nickname','昵称')+'" value="'+esc(state.name)+'"><button class="btn">'+t('Save','保存')+'</button></form>':'')+stats(rides)+'</div>';
    const nav=own?tabs([['rides',t('My rides','我的骑行')],['saved',t('Saved & events','收藏和活动')],['routes',t('My routes','我的路线')],['review',t('Local review','本地审核')]],'profile',view):
      '<a class="btn alt" href="#community">'+t('Back to community','返回社区')+'</a>';
    const followed=people.filter(p=>s.following.includes(p[0]));
    const sidebar='<aside class="so-side">'+achievements(rides)+(own?'<section class="panel so-inset"><h3>'+t('Following','已关注')+
      '</h3><div class="so-list">'+(followed.length?followed.map(p=>rider(s,p[0])).join(''):
        '<a class="so-queue" href="#community">'+t('Meet the riders','认识车手')+icon('chevron-right')+'</a>')+'</div></section>':'')+'</aside>';
    const content=view==='saved'?savedItems():view==='routes'?submissions():view==='review'?moderation(s)+submissions():
      (own?btn('compose','',t('Log a ride','记录骑行'),'plus','btn so-log')+compose():'')+
      (rides.length?rides.map(item=>post(s,item)).join(''):empty(t('No rides to show yet.','还没有可展示的骑行。')));
    layout(head+'<div class="so-grid"><div class="so-stack">'+nav+content+'</div>'+sidebar+'</div>',q,profile);
  }
  // Re-encode raster files to discard metadata and keep the local journal small.
  async function compress(file) {
    if (!file) return '';
    if (!['image/jpeg','image/png','image/webp'].includes(file.type) || !file.size || file.size>2000000) {
      throw new Error(t('Choose a JPEG, PNG or WebP up to 2 MB.','请选择不超过 2 MB 的 JPEG、PNG 或 WebP 文件。'));
    }
    const bad=t('Unable to read this image. Try a smaller photo.','图片读取失败，请尝试更小的照片。');
    const src=await new Promise((resolve,reject)=>{
      const reader=new FileReader();
      reader.onload=()=>resolve(reader.result);
      reader.onerror=()=>reject(new Error(bad));
      reader.readAsDataURL(file);
    });
    const image=new Image();
    await new Promise((resolve,reject)=>{
      image.onload=resolve;
      image.onerror=()=>reject(new Error(bad));
      image.src=src;
    });
    const w=image.naturalWidth,h=image.naturalHeight;
    if (!w || !h || w*h>20000000) throw new Error(bad);
    const canvas=document.createElement('canvas');
    try {
      for (const edge of [1024,720,480]) {
        const scale=Math.min(1,edge/Math.max(w,h));
        canvas.width=Math.max(1, Math.round(w*scale)); canvas.height=Math.max(1, Math.round(h*scale));
        const ctx=canvas.getContext('2d');
        ctx.fillStyle='#f5f3e5'; ctx.fillRect(0,0,canvas.width,canvas.height);
        ctx.drawImage(image,0,0,canvas.width,canvas.height);
        const url=canvas.toDataURL('image/jpeg',0.74);
        if (url.startsWith('data:image/jpeg;base64,')&&url.length<290000) return url;
      }
    } finally { canvas.width=canvas.height=0; }
    throw new Error(bad);
  }
  function toggle(list,key) {
    if (list.includes(key)) list.splice(list.indexOf(key),1);
    else list.push(key);
  }
  function showThread(card,open) {
    const section=card.querySelector('.so-replies');
    section.hidden=!open;
    card.querySelector('[data-act="thread"]').setAttribute('aria-expanded',String(open));
    if (open) section.querySelector('input').focus({preventScroll:true});
  }
  function redraw(root,q,render,anchor) {
    // Preserve the position of a comment thread when its contents change.
    const draft=root.querySelector?.('.so-compose:not([hidden])');
    const offset=anchor && anchor.getBoundingClientRect().top;
    const key=anchor?.dataset.ride;
    const open=anchor && !anchor.querySelector('.so-replies').hidden;
    render(q);
    if (draft) main.querySelector('.so-compose')?.replaceWith(draft);
    if (key) {
      const card=[...main.querySelectorAll('[data-ride]')].find(a=>a.dataset.ride===key);
      if (card && open) showThread(card,true);
      if (card) window.scrollBy(0,card.getBoundingClientRect().top - offset);
    }
  }
  function handleClick(event,root,q,render) {
    const button=event.target.closest('[data-act]');
    if (!button) return;
    const {act,key}=button.dataset, s=data(), anchor=button.closest('[data-ride]');
    let notice='';
    switch (act) {
      case 'compose':
      case 'edit': {
        const form=root.querySelector(act==='compose'?'.so-compose':'[data-form="rename"]');
        form.hidden=!form.hidden;
        if (!form.hidden) {
          form.scrollIntoView({block:'nearest'});
          form.querySelector('input,select').focus();
        } else root.querySelector('[data-act="'+act+'"]').focus();
        return;
      }
      case 'thread':
        showThread(anchor,anchor.querySelector('.so-replies').hidden);
        if (!anchor.querySelector('.so-replies').hidden) anchor.querySelector('.so-replies form').scrollIntoView({block:'nearest'});
        return;
      case 'follow': toggle(s.following,key); break;
      case 'like':
        toggle(s.liked,key);
        button.setAttribute('aria-pressed',String(s.liked.includes(key)));
        button.lastChild.textContent=' '+(Number(button.lastChild.textContent)+(s.liked.includes(key)?1:-1));
        if (save()===false) toast(temporary());
        return;
      case 'report':
        if (!s.reports.includes(key)) s.reports.unshift(key);
        notice=t('Hidden and added to local review.','已隐藏并加入本地审核。');
        break;
      case 'hide':
      case 'restore':
        s.reports=s.reports.filter(k=>k!==key);
        s.hidden=s.hidden.filter(k=>k!==key);
        if (act==='hide') s.hidden.unshift(key);
        notice=act==='hide'?t('Hidden. Restore it in your profile.','已隐藏。可在个人主页恢复。'):t('Restored.','已恢复。');
        break;
      case 'remove': {
        if (!window.confirm(t('Delete this entry from this device?','从此设备删除这条记录？'))) return;
        s.rides=s.rides.filter(r=>r.id!==key);
        s.comments=s.comments.filter(c=>c.ride!==key && c.id!==key);
        s.liked=s.liked.filter(k=>k!==key);
        break;
      }
      case 'unsave': state.saved=state.saved.filter(k=>k!==key); break;
      case 'leave': state.rsvps=state.rsvps.filter(k=>k!==key); break;
      case 'reject':
      case 'pending':
      case 'publish': {
        const item=state.submissions.find(a=>a.id===key);
        if (!item) return;
        item.status=act==='publish'?'published':act==='reject'?'rejected':'pending';
        notice=act==='publish'?t('Added to this device’s trail finder.','已加入此设备的路线列表。'):
          act==='reject'?t('Route declined.','路线已拒绝。'):t('Returned to local review.','已退回本地审核。');
        if (save()===false) notice=temporary();
        rerender(); toast(notice); return;
      }
      default: return;
    }
    if (save()===false) notice=temporary();
    redraw(root,q,render,anchor);
    if (notice) toast(notice);
  }
  async function handleForm(event,root,q,render) {
    event.preventDefault();
    const form=event.target, s=data(), fields=form.elements;
    const clean=value=>value.replace(/[\u0000-\u001F\u007F-\u009F\u202A-\u202E\u2066-\u2069]/g,' ').trim();
    switch (form.dataset.form) {
      case 'rename': {
        const val=clean(fields.nickname.value);
        if (!val || val.length>24 || /[<>]/.test(val)) return toast(t('Enter a nickname of up to 24 characters.','请输入最多 24 个字符的昵称。'));
        for (const entries of Object.values(state.reviews || {})) {
          if (Array.isArray(entries)) for (const entry of entries) if (entry.username===state.name) entry.username=val;
        }
        state.name=val;
        if (save()===false) toast(temporary());
        rerender(); return;
      }
      case 'comment': {
        const body=clean(fields.body.value).slice(0,240);
        if (!body) return toast(t('Type a comment first.','请先输入评论。'));
        s.comments.push({id:id(),user:'me',ride:form.dataset.id,body});
        if (save()===false) toast(temporary());
        redraw(root,q,render,form.closest('[data-ride]'));
        return;
      }
      case 'ride': {
        const trail=fields.trail.value, minutes=Number(fields.minutes.value);
        const caption=clean(fields.caption.value).slice(0,280);
        if (!getTrail(trail) || !Number.isInteger(minutes) || minutes<1 || minutes>1440) {
          return toast(t('Choose a trail and enter 1–1,440 minutes.','请选择路线并输入 1 至 1440 分钟。'));
        }
        const submit=form.querySelector('button.btn'), status=form.querySelector('[role="status"]');
        if (submit.disabled) return;
        submit.disabled=true;
        status.textContent=t('Saving…','正在保存…');
        try {
          const photo=await compress(fields.photo.files[0]);
          if (!root.isConnected || form.hidden) return;
          s.rides.unshift({id:id(),user:'me',created:Date.now(),photo,trail,minutes,caption});
          const saved=save();
          if (render===community && (q.has('post') || q.get('view')==='following' || (q.get('view')==='photos' && !photo))) go('#community');
          else render(q);
          toast(saved===false?temporary():t('Ride logged on this device.','已在此设备记录骑行。'));
        } catch (e) {
          status.textContent=e.message;
        } finally { submit.disabled=false; }
      }
    }
  }
  return {community,profile};
})();

const Calendar = (() => {
  const types = ['group-ride','race','clinic','trail-day'];
  const label = type => ({
    'group-ride':t('Group ride','团骑'), race:t('Race','比赛'),
    clinic:t('Clinic','训练课'), 'trail-day':t('Trail day','护径日')
  })[type];
  const park = e => parks.find(p=>p.id===e.parkId);
  const start = e => new Date(e.start);
  const end = e => e.end ? new Date(e.end) : new Date(+start(e) + e.durationMinutes*60000);
  const ordered = () => events.slice().sort((a,b)=>start(a)-start(b));
  const day = date => date.toISOString().slice(0,10);
  const month = date => day(date).slice(0,7);
  const fmt = (date,opts) => new Intl.DateTimeFormat(t('en-US','zh-CN'),{timeZone:'UTC',...opts}).format(date);
  const full = date => fmt(date, {weekday:'short',month:'long',day:'numeric',year:'numeric'});
  const clock = date => fmt(date,{hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  const saved = e => state.rsvps.includes(e.id);
  const toEvent = (e,q='') => '#events?id='+encodeURIComponent(e.id)+(q?'&amp;'+esc(q):'');
  const tag = e => '<span class="ev-tag ev-'+e.type+'">'+ label(e.type) +'</span>';
  const dateBadge = e => '<time class="ev-stamp" datetime="'+day(start(e))+'"><small>'+
    fmt(start(e),{month:'short'})+'</small><b>'+day(start(e)).slice(-2)+'</b></time>';
  const attend = e => '<button type="button" class="btn ev-attend'+(saved(e)?' alt':'')+
    '" data-rsvp="'+esc(e.id)+'" aria-pressed="'+saved(e)+'" aria-label="'+
    esc((saved(e)?t('Cancel RSVP for ','取消报名 '):t('RSVP for ','报名 '))+tr(e))+'">'+
    icon(saved(e)?'check':'plus',16)+(saved(e)?t('Going','已报名'):t('RSVP','报名'))+'</button>';
  const calendarButton = e => '<button type="button" class="btn alt ev-download" data-ics="'+esc(e.id)+
    '" aria-label="'+esc(t('Download calendar file for ','下载日历文件 ')+tr(e))+'">'+icon('download',16)+' .ics</button>';

  function shortList() {
    return '<div class="ev-short">'+ordered().slice(0,3).map(e=>
      '<a href="'+toEvent(e)+'">'+dateBadge(e)+'<span class="ev-copy"><b>'+esc(tr(e))+
      '</b><small>'+esc(tr(park(e)))+' · '+t('Sample','示例')+'</small></span>'+tag(e)+
      icon('chevron-right',18)+'</a>').join('')+'</div>';
  }
  // Fold by UTF-8 octets, including the space at the start of a continuation line.
  function fold(line) {
    const chunks=[];
    let current='',bytes=0;
    for (const ch of line) {
      const cp=ch.codePointAt(0), n=cp<128?1:cp<2048?2:cp<65536?3:4;
      if (bytes+n>75) { chunks.push(current);current=' ';bytes=1; }
      current+=ch; bytes+=n;
    }
    chunks.push(current);
    return chunks.join('\r\n');
  }
  function eventFile(e) {
    const stamp = date => date.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
    const text = s => s.replace(/([\\,;])/g,'\\$1').replace(/\r\n?|\n/g,'\\n');
    return [
      'BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//EZRyde//Sample Events//EN','CALSCALE:GREGORIAN',
      'BEGIN:VEVENT','UID:'+e.id+'-'+stamp(start(e))+'@ezryde.invalid','DTSTAMP:'+stamp(new Date()),
      'DTSTART:'+stamp(start(e)),'DTEND:'+stamp(end(e)),
      'SUMMARY:'+text(t('[SAMPLE] ','【示例】')+tr(e)),
      'LOCATION:'+text(tr(park(e))+' · '+tr(park(e),'region')),
      'DESCRIPTION:'+text(t('This event and its location are fictional. ','此活动和地点均为虚构。')+tr(e,'description')),
      'END:VEVENT','END:VCALENDAR',''
    ].map(fold).join('\r\n');
  }
  function download(e) {
    const blob=new Blob([eventFile(e)],{type:'text/calendar;charset=utf-8'});
    const link=document.createElement('a');
    link.href=URL.createObjectURL(blob); link.download='sample-'+e.id+'.ics';
    document.body.appendChild(link);
    link.click(); link.remove();
    setTimeout(()=>URL.revokeObjectURL(link.href),30000);
  }
  function calendar(list,shown,selected) {
    const first=new Date(shown+'-01T00:00:00Z');
    const y=first.getUTCFullYear(),m=first.getUTCMonth();
    const total=new Date(Date.UTC(y,m+1,0)).getUTCDate();
    const next=month(new Date(Date.UTC(y,m+1,1))), prev=month(new Date(Date.UTC(y,m-1,1)));
    const data=list.map(e=>day(start(e)));
    const nav=(target,symbol,title,inactive)=>'<button type="button" data-month="'+target+'" aria-label="'+title+'"'+
      (inactive?' disabled':'')+'>'+icon(symbol,18)+'</button>';
    let cells='<span></span>'.repeat((first.getUTCDay()+6)%7);
    for (let i=1; i<=total; i++) {
      const key=shown+'-'+String(i).padStart(2,'0');
      const count=data.filter(d=>d===key).length;
      const title=full(new Date(key+'T00:00:00Z'))+' · '+count+t(count===1?' event':' events',' 场活动');
      cells+='<button type="button" data-day="'+key+'" aria-label="'+esc(title)+'" title="'+esc(title)+
        '" aria-pressed="'+(selected===key)+'"'+(count?' class="ev-dot"':' disabled')+'>'+i+'</button>';
    }
    return '<div class="ev-cal panel"><div class="ev-switch">'+nav(prev,'chevron-left',t('Previous month','上个月'),!list.some(e=>month(start(e))<shown))+
      '<h3>'+fmt(first,{month:'long',year:'numeric'})+'</h3>'+nav(next,'chevron-right',t('Next month','下个月'),!list.some(e=>month(start(e))>shown))+
      '</div><div class="ev-days">'+t('Mo Tu We Th Fr Sa Su','一 二 三 四 五 六 日').split(' ').map(w=>'<b>'+w+'</b>').join('')+
      cells+'</div><p>'+t('Choose a marked date to filter rides. Times are in UTC.','选择带标记的日期查看活动。时间均为 UTC。')+'</p></div>';
  }
  const when = e => '<span>'+icon('clock',16)+clock(start(e))+'–'+clock(end(e))+' UTC</span>';
  const where = e => '<span>'+icon('map-pin',16)+esc(tr(park(e)))+'</span>';
  const example = () => t('All events are fictional. RSVPs stay on this device.','所有活动均为虚构。报名信息仅保存在此设备。');
  function card(e,query) {
    return '<article class="panel ev-card"><a class="ev-photo" href="'+toEvent(e,query)+'" aria-label="'+esc(tr(e))+'">'+
      '<img loading="lazy" alt="" src="'+esc(art(e))+'">'+dateBadge(e)+'</a><div class="ev-body">'+tag(e)+
      '<h2><a href="'+toEvent(e,query)+'">'+esc(tr(e))+' '+icon('arrow-up-right',18)+'</a></h2>'+
      '<div class="ev-meta">'+where(e)+when(e)+'</div><div class="ev-actions">'+attend(e)+calendarButton(e)+'</div></div></article>';
  }
  function detail(e,q) {
    const back=new URLSearchParams(q);
    back.delete('id');
    return '<a class="ev-back" href="#events'+(back.toString()?'?'+esc(back.toString()):'')+'">'+icon('chevron-left',18)+
      t('All events','全部活动')+'</a><article class="ev-feature panel"><img alt="" src="'+esc(art(e))+'">'+
      '<div class="ev-info">'+tag(e)+'<h1>'+esc(tr(e))+'</h1><p>'+esc(tr(e,'description'))+'</p>'+
      '<div class="ev-details"><span>'+icon('calendar',18)+full(start(e))+'</span>'+when(e)+where(e)+'</div>'+
      '<div class="ev-actions">'+attend(e)+calendarButton(e)+'</div><p class="ev-notice">'+example()+'</p>'+
      '<a class="ev-back" href="#trails?parkId='+encodeURIComponent(e.parkId)+'">'+t('Explore park trails','探索公园路线')+
      icon('arrow-up-right',18)+'</a></div></article>';
  }
  function page(query) {
    const q=new URLSearchParams(query);
    const focus=events.find(e=>e.id===q.get('id'));
    const opts=(rows,key,title)=>rows.map(a=>'<option value="'+esc(a.id)+'"'+(a.id===q.get(key)?' selected':'')+'>'+esc(title(a))+'</option>').join('');
    const all=ordered();
    let shown='';
    main.innerHTML='<div class="wrap ev-page">'+(focus?detail(focus,q):
      '<div class="ev-title"><p class="eyebrow">'+t('Sample calendar','示例日历')+'</p><h1>'+t('Events','骑行活动')+
      '</h1><p>'+example()+'</p></div><div class="ev-filters"><select aria-label="'+t('Event type','活动类型')+'" data-filter="type">'+
      '<option value="">'+t('All types','全部类型')+'</option>'+opts(types.map(id=>({id})),'type',a=>label(a.id))+'</select>'+
      '<select aria-label="'+t('Bike park','自行车公园')+'" data-filter="parkId"><option value="">'+t('All parks','全部公园')+
      '</option>'+opts(parks,'parkId',p=>tr(p))+'</select>'+
      '<label><input type="checkbox" data-filter="mine" '+(q.get('mine')==='1'?'checked':'')+'>'+t('My RSVPs','已报名')+'</label></div>'+
      '<div class="ev-grid"><aside></aside><div class="ev-list"></div></div>')+'</div>';
    const root=main.querySelector('.ev-page');
    function draw() {
      if (focus) { root.innerHTML=detail(focus,q); return; }
      const matches=all.filter(e=>(!q.get('type')||q.get('type')===e.type) &&
        (!q.get('parkId')||q.get('parkId')===e.parkId) && (q.get('mine')!=='1'||saved(e)));
      if (!matches.some(e=>day(start(e))===q.get('date'))) q.delete('date');
      const chosen=q.get('date');
      if (!shown) shown=chosen?chosen.slice(0,7):month(matches.length?start(matches[0]):new Date());
      const items=chosen?matches.filter(e=>day(start(e))===chosen):matches;
      const caption=chosen?full(start(items[0])):t('Upcoming events','即将举行的活动');
      root.querySelector('aside').innerHTML=calendar(matches,shown,chosen);
      root.querySelector('.ev-list').innerHTML='<div class="ev-summary" role="status"><b>'+caption+' · '+items.length+'</b>'+
        (chosen?'<button type="button" data-day="">'+t('All dates','全部日期')+icon('x',15)+'</button>':'')+'</div>'+
        (items.length?items.map(e=>card(e,q.toString())).join(''):'<div class="panel ev-empty">'+icon('calendar',30)+'<p>'+
          t('No events match these filters.','没有符合筛选条件的活动。')+'</p><button type="button" class="btn alt" data-reset>'+
          t('Clear filters','清空筛选')+'</button></div>');
    }
    if (!focus) draw();
    root.addEventListener('change',ev=>{
      const input=ev.target.closest('[data-filter]');
      if (!input) return;
      const key=input.dataset.filter, value=key==='mine'?(input.checked?'1':''):input.value;
      if (value) q.set(key,value); else q.delete(key);
      shown=''; q.delete('date');draw();
    });
    root.addEventListener('click',ev=>{
      const b=ev.target.closest('button');
      if (!b || b.disabled) return;
      const d=b.dataset;
      if ('reset' in d) return page(new URLSearchParams());
      if ('month' in d) {shown=d.month;q.delete('date');draw();return;}
      if ('day' in d) {
        if (!d.day || q.get('date')===d.day) q.delete('date'); else q.set('date',d.day);
        draw();
        const active=root.querySelector('[data-day="'+d.day+'"]');
        if (active) active.focus({preventScroll:true});
        return;
      }
      const e=all.find(item=>item.id===(d.ics||d.rsvp));
      if (!e) return;
      if (d.ics) { download(e);return; }
      if (saved(e)) state.rsvps=state.rsvps.filter(k=>k!==e.id);
      else state.rsvps.push(e.id);
      const persisted=save();
      draw();
      const active=root.querySelector('[data-rsvp="'+e.id+'"]');
      if (active) active.focus({preventScroll:true});
      toast(persisted===false?t('Storage unavailable. Changes last until reload.','存储不可用，更改仅保留到刷新页面。'):
        saved(e)?t('RSVP saved to your profile.','报名已保存在个人主页。'):t('RSVP canceled.','已取消报名。'));
    });
  }
  return {page,shortList};
})();

// Local field guide. Coordinates are always [longitude, latitude, elevation in meters].
const Trails = (() => {
  const E = s => esc(String(s ?? ''));
  const $ = s => main.querySelector(s);
  const difficulties = ['green','blue','black','double-black'];
  const types = ['xc','trail','enduro','downhill','freeride','bike-park'];
  const surfaces = ['dirt','rock','gravel','mixed','sand'];
  const tags = ['jumps','drops','flow','technical','family-friendly'];
  const colors = {green:'#267e3d',blue:'#2264be',black:'#26352b','double-black':'#8b3439'};
  const names = {
    green:['Green','绿色'],blue:['Blue','蓝色'],black:['Black','黑色'],'double-black':['Double black','双黑'],
    xc:['XC','越野'],trail:['Trail','林道'],enduro:['Enduro','耐力'],downhill:['Downhill','速降'],
    freeride:['Freeride','自由骑'],'bike-park':['Bike park','自行车公园'],
    dirt:['Dirt','泥土'],rock:['Rock','岩石'],gravel:['Gravel','砂石'],mixed:['Mixed','混合'],sand:['Sand','沙地'],
    jumps:['Jumps','跳台'],drops:['Drops','落差'],flow:['Flow','流畅'],technical:['Technical','技巧'],
    'family-friendly':['Family-friendly','亲子'],dry:['Dry','干燥'],muddy:['Muddy','泥泞'],tacky:['Tacky','抓地好']
  };
  const word = s => Object.prototype.hasOwnProperty.call(names,s) ? t(...names[s]) : s;
  const options = (rows, active, label=word) => rows.map(i => '<option value="'+E(i)+'"'+(i===active?' selected':'')+'>'+E(label(i))+'</option>').join('');
  const reviews = r => [...(state.reviews[r.id] || []), ...(r.reviews || [])].filter(x=>!x.hidden);
  function rating(r) {
    const a = reviews(r).filter(x=>Number.isFinite(x.rating));
    return a.length ? (a.reduce((n,x)=>n+x.rating,0)/a.length).toFixed(1) : '–';
  }
  const place = r => parks.find(p=>p.id===r.parkId);
  const point = r => r.route.coordinates;
  const pathTo = r => '#trail?id='+encodeURIComponent(r.id);
  const km = m => (Math.round(m*100)/100)+' km';
  const meters = n => n==null ? '—' : n+' m';
  const localName = r => tr(r) || r.name || '';
  function saveButton(r,full=false) {
    const on = state.saved.includes(r.id);
    const title = on?t('Saved','已收藏'):t('Save trail','收藏路线');
    return '<button type="button" class="tr-save'+(full?' btn alt':'')+'" data-tr-save="'+E(r.id)+'" aria-pressed="'+on+'" aria-label="'+title+'" title="'+title+'">'+icon('heart',18)+(full?' '+title:'')+'</button>';
  }
  function wireSaves(scope) {
    scope.querySelectorAll('[data-tr-save]').forEach(b => b.onclick=()=>{
      const id=b.dataset.trSave, on=state.saved.includes(id);
      if(on) state.saved=state.saved.filter(k=>k!==id);
      else state.saved.push(id);
      save();
      const label=on?t('Save trail','收藏路线'):t('Saved','已收藏');
      b.setAttribute('aria-pressed',String(!on));
      b.setAttribute('aria-label',label);
      b.title=label;
      if(b.classList.contains('btn')) b.innerHTML=icon('heart',18)+' '+label;
      toast(on?t('Removed from saved trails','已取消收藏'):t('Saved to your profile','已保存到个人资料'));
    });
  }

  // Draw the fictional terrain texture once. Actual tracks, distances and markers
  // use their own projection and remain aligned when the user pans or zooms.
  let paper;
  function terrainPaper() {
    if (paper) return paper;
    const c=document.createElement('canvas');
    c.width=1120; c.height=820;
    const g=c.getContext('2d');
    g.fillStyle='#e9edda';g.fillRect(0,0,c.width,c.height);
    let seed=362;
    const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
    // A tileable height field. Contours come from the same surface as the
    // shaded relief, so adjacent ridgelines never overlap.
    const shade=document.createElement('canvas'), dx=4, w=shade.width=c.width/dx, h=shade.height=c.height/dx;
    const ctx=shade.getContext('2d'), pixels=ctx.createImageData(w,h), z=new Float32Array((w+1)*(h+1));
    for(let y=0;y<=h;y++)for(let x=0;x<=w;x++) {
      const a=x*Math.PI*2/w, b=y*Math.PI*2/h;
      const u=a+.18*Math.sin(2*b+.3*Math.sin(4*a))+.05*Math.sin(b+5*a);
      const v=b+.18*Math.cos(2*a)+.04*Math.sin(4*b+a);
      z[y*(w+1)+x]=9*(.44*Math.sin(2*u)+.5*Math.sin(2*v)+.3*Math.sin(3*u-2*v)+.13*Math.cos(u+5*v)+.09*Math.sin(5*u-v));
    }
    for(let y=0;y<h;y++)for(let x=0;x<w;x++) {
      const k=y*(w+1)+x,i=4*(y*w+x);
      const shadow=Math.max(0,Math.min(1,(z[k]+6)/18+.32*(z[k+1]+z[k+w+1]-2*z[k])));
      pixels.data[i]=239-55*shadow;
      pixels.data[i+1]=239-29*shadow;
      pixels.data[i+2]=220-36*shadow;
      pixels.data[i+3]=255;
    }
    ctx.putImageData(pixels,0,0);g.drawImage(shade,0,0,c.width,c.height);
    const dirs=[0,1,w+2,w+1,0], ax=[0,1,1,0,0], ay=[0,0,1,1,0];
    for(let major=0;major<=1;major++){
      g.beginPath();
      for(let y=0;y<h;y++)for(let x=0;x<w;x++) {
        const k=y*(w+1)+x;
        const low=Math.min(z[k],z[k+1],z[k+w+1],z[k+w+2]);
        const high=Math.max(z[k],z[k+1],z[k+w+1],z[k+w+2]);
        for(let v=Math.floor(low)+1;v<=high;v++){
          if(Number(v%4===0)!==major)continue;
          let start=true;
          for(let j=0;j<4;j++){
            const a=z[k+dirs[j]],b=z[k+dirs[j+1]];
            if((a<v)===(b<v))continue;
            const f=(v-a)/(b-a), px=dx*(x+ax[j]+f*(ax[j+1]-ax[j])), py=dx*(y+ay[j]+f*(ay[j+1]-ay[j]));
            if(start)g.moveTo(px,py);else g.lineTo(px,py);
            start=!start;
          }
        }
      }
      g.strokeStyle=major?'rgba(83,112,69,.39)':'rgba(85,121,69,.30)';
      g.lineWidth=major?1.15:.75;g.stroke();
    }
    for(let i=0;i<360;i++) {
      const x=rand()*1120,y=rand()*820;
      if(z[Math.floor(y/dx)*(w+1)+Math.floor(x/dx)]<2) continue;
      g.fillStyle='rgba(68,119,86,.38)';g.beginPath();
      g.moveTo(x,y-4);g.lineTo(x+2.7,y+1);g.lineTo(x-2.7,y+1);g.fill();
    }
    g.beginPath();g.moveTo(756,-6);g.bezierCurveTo(747,150,945,168,842,244);
    g.bezierCurveTo(658,383,791,358,542,436);g.bezierCurveTo(421,490,749,532,756,826);
    g.strokeStyle='#add6d5';g.lineWidth=9;g.stroke();
    g.beginPath();g.moveTo(-5,384);g.bezierCurveTo(179,400,126,220,317,303);
    g.bezierCurveTo(458,376,371,625,564,548);g.bezierCurveTo(723,510,911,379,1125,384);
    g.strokeStyle='#d1cab2';g.lineWidth=8;g.stroke();g.strokeStyle='#fffdf2';g.lineWidth=5;g.stroke();
    g.strokeStyle='#cabb9b';g.lineWidth=1;g.setLineDash([9,5]);g.stroke();
    paper=c;
    return c;
  }

  function mapBox() {
    return '<div class="tr-map"><canvas tabindex="0" aria-label="'+t('Illustrated trail map. Use arrows to pan and + or − to zoom.','示意地图。方向键移动，+ 或 − 缩放。')+'"></canvas><div class="tr-pins"></div>'+
      '<div class="tr-tools"><button type="button" aria-label="'+t('Zoom in','放大')+'">'+icon('plus',18)+'</button><button type="button" aria-label="'+t('Zoom out','缩小')+'">'+icon('minus',18)+'</button><button type="button" aria-label="'+t('Fit all routes','显示完整路线')+'">'+icon('maximize-2',17)+'</button></div>'+
      '<span class="tr-north">▲<br>N</span><span class="tr-scale"></span><span class="tr-disclaimer">'+t('Illustration only · Do not navigate','仅为示意 · 请勿用于导航')+'</span></div>';
  }

  function mapView(host,rows,{single=false,onPoint,href=pathTo}={}) {
    const canvas=host.querySelector('canvas'), pins=host.querySelector('.tr-pins');
    const g=canvas.getContext('2d');
    const controls=host.querySelectorAll('.tr-tools button');
    let w=0,h=0,x=0,y=0,scale=1,min=1,max=1,lon=0,lat=0,stretch=1,focus='',drag,raf;
    const wrap = dl => ((dl+540)%360)-180;
    const planar = ([a,b]) => [wrap(a-lon)*stretch,(lat-b)*111200];
    const screen = ([a,b]) => [w/2+(a-x)*scale,h/2+(b-y)*scale];
    const origin = [-119.091,36.155];
    let routes=[],base=1,center=[0,0],cursor=null;
    function project() {
      const first=rows.length && point(rows[0])[0] || origin;
      lon=first[0];lat=first[1];stretch=111200*Math.max(.01,Math.cos(lat*Math.PI/180));
      routes=rows.filter(r=>point(r).length).map(r=>({r,xy:point(r).map(planar)}));
    }
    function fit(group=routes,initial=true) {
      let a=Infinity,b=Infinity,c=-Infinity,d=-Infinity;
      for(const row of group) for(const [px,py] of row.xy) {
        a=Math.min(a,px);b=Math.min(b,py);c=Math.max(c,px);d=Math.max(d,py);
      }
      x=group.length?(a+c)/2:0;y=group.length?(b+d)/2:0;
      const minRange=group.length && (a!==c || b!==d) ? 8 : 4000;
      scale=Math.min(Math.max(80,w-150)/Math.max(c-a,minRange), Math.max(90,h-144)/Math.max(d-b,minRange));
      if(initial) {
        min=scale/2;max=Math.max(5,scale*16);base=scale;
        center=[lon+x/stretch,lat-y/111200];
      }
      requestDraw();
    }
    function requestDraw() {
      if(!raf) raf=requestAnimationFrame(()=>{raf=0;draw()});
    }
    function zoom(f,u=w/2,v=h/2) {
      const next=Math.max(min,Math.min(max,scale*f));
      x+=(u-w/2)*(1/scale-1/next);y+=(v-h/2)*(1/scale-1/next);scale=next;
      requestDraw();
    }
    function reset(){
      w=host.clientWidth;h=host.clientHeight;
      const px=Math.min(1.5,window.devicePixelRatio||1);
      canvas.width=Math.round(w*px);canvas.height=Math.round(h*px);
      g.setTransform(px,0,0,px,0,0);fit();
    }
    function draw() {
      g.save();
      const tile=terrainPaper(),[tx,ty]=screen(planar(center));
      const size=Math.max(.6,Math.min(1.85,Math.pow(scale/base,.5)));
      const ox=(tx/size-624)%tile.width,oy=(ty/size-413)%tile.height;
      g.scale(size,size);g.translate(ox,oy);g.fillStyle=g.createPattern(tile,'repeat');g.fillRect(-ox,-oy,w/size,h/size);
      g.restore();
      const groups=[],sorted=routes.slice().sort((a,b)=>(a.r.id===focus)-(b.r.id===focus));
      for(const route of sorted) {
        const {r,xy}=route, isHot=focus===r.id;
        g.beginPath();
        for(const p of xy) {
          const [u,v]=screen(p);
          g.lineTo(u,v);
        }
        const sw=single||isHot?4.4:2.4;
        g.lineCap=g.lineJoin='round';g.strokeStyle='#fffef3';g.lineWidth=sw+3;g.stroke();
        g.strokeStyle=isHot||single?'#cb4724':colors[r.difficulty]||'#193e29';g.lineWidth=sw;g.stroke();
        const [mx,my]=screen(xy[0]);
        if(single) {
          const end=screen(xy[xy.length-1]);
          for(const a of [end,[mx,my]]) {
            g.fillStyle=a===end?'#d14624':'#133c2a';g.strokeStyle='white';g.lineWidth=3;
            g.beginPath();g.arc(a[0],a[1],8,0,Math.PI*2);g.fill();g.stroke();
          }
        } else {
          const near=groups.find(z=>Math.hypot(z.mx-mx,z.my-my)<42);
          if(near) near.rows.push(route);
          else groups.push({mx,my,rows:[route]});
        }
      }
      if(cursor) {
        const [px,py]=screen(planar(cursor));
        g.beginPath();g.arc(px,py,8,0,2*Math.PI);
        g.fillStyle='#c8ff62';g.strokeStyle='#152f24';g.lineWidth=3;g.fill();g.stroke();
      }
      pins.textContent='';
      for(const z of groups) {
        if(z.mx<0||z.mx>w||z.my<0||z.my>h) continue;
        const active=z.rows.find(a=>a.r.id===focus);
        const r=(active||z.rows[0]).r,group=z.rows.length>1;
        const el=document.createElement(group?'button':'a');
        el.className='tr-pin'+(group?' tr-group':'')+(active?' tr-active':'');
        el.style.left=z.mx+'px';el.style.top=z.my+'px';
        const park=place(r);
        const label=active||!group?localName(r):park&&z.rows.every(o=>place(o.r)===park)?localName(park):t('Trails','路线');
        el.title=group?label+' · '+z.rows.length:label;
        if(group) {
          el.type='button';
          el.onclick=()=>{
            if(scale>=max*.999 || z.rows.every(q=>Math.hypot(q.xy[0][0]-z.rows[0].xy[0][0],q.xy[0][1]-z.rows[0].xy[0][1])<.1)) {
              pins.innerHTML='<div class="tr-pick"><button type="button">'+t('Close','关闭')+' ×</button>'+z.rows.map(q=>'<a href="'+E(href(q.r))+'">'+E(localName(q.r))+'</a>').join('')+'</div>';
              pins.querySelector('button').onclick=requestDraw;
              return;
            }
            const before=scale;fit(z.rows,false);
            if(scale<before*1.5) {
              x=z.rows[0].xy[0][0];y=z.rows[0].xy[0][1];scale=Math.min(max,before*2.5);
            }
          };
        } else el.href=href(r);
        el.setAttribute('aria-label',el.title);
        el.innerHTML='<b>'+ (group?z.rows.length:icon('flag',14))+'</b><span>'+E(label)+'</span>';
        if(z.mx<80) el.classList.add('tr-left');
        if(z.mx>w-80) el.classList.add('tr-right');
        pins.appendChild(el);
      }
      const raw=82/scale,pow=Math.pow(10,Math.floor(Math.log10(raw)));
      const unit=pow*(raw/pow>=5?5:raw/pow>=2?2:1);
      const bar=host.querySelector('.tr-scale');
      bar.style.width=(unit*scale)+'px';bar.textContent=unit>=1000?unit/1000+' km':Number(unit.toFixed(2))+' m';
      controls[0].disabled=scale>=max;controls[1].disabled=scale<=min;
    }
    function add(u,v) {
      const a=wrap(lon+(x+(u-w/2)/scale)/stretch), b=lat-(y+(v-h/2)/scale)/111200;
      if(onPoint&&Math.abs(b)<=90) onPoint([+a.toFixed(6),+b.toFixed(6),null]);
    }
    canvas.style.cursor=onPoint?'crosshair':'grab';
    canvas.onpointerdown=e=>{
      if(e.button!==0||drag) return;
      canvas.setPointerCapture(e.pointerId);
      drag={u:e.clientX,v:e.clientY,x,y,id:e.pointerId,moved:false};
    };
    canvas.onpointermove=e=>{
      if(!drag||drag.id!==e.pointerId) return;
      const dx=e.clientX-drag.u,dy=e.clientY-drag.v;
      if(Math.hypot(dx,dy)>4) drag.moved=true;
      if(drag.moved) {x=drag.x-dx/scale;y=drag.y-dy/scale;requestDraw()}
    };
    canvas.onpointerup=e=>{
      if(!drag||drag.id!==e.pointerId) return;
      if(!drag.moved && onPoint) {
        const rect=canvas.getBoundingClientRect();
        add(e.clientX-rect.left,e.clientY-rect.top);
      }
      drag=null;
    };
    canvas.onlostpointercapture=canvas.onpointercancel=()=>{drag=null};
    canvas.onkeydown=e=>{
      if(e.key==='ArrowLeft') x-=42/scale;
      else if(e.key==='ArrowRight') x+=42/scale;
      else if(e.key==='ArrowUp') y-=42/scale;
      else if(e.key==='ArrowDown') y+=42/scale;
      else if(e.key==='+'||e.key==='=') zoom(1.75);
      else if(e.key==='-') zoom(1/1.75);
      else if(e.key==='Home') fit();
      else if(onPoint && e.key==='Enter') add(w/2,h/2);
      else return;
      e.preventDefault();requestDraw();
    };
    canvas.addEventListener('wheel',e=>{
      if(document.activeElement!==canvas || e.ctrlKey) return;
      e.preventDefault();
      const r=canvas.getBoundingClientRect();
      zoom(e.deltaY>0?.8:1.25,e.clientX-r.left,e.clientY-r.top);
    },{passive:false});
    controls[0].onclick=()=>zoom(2);
    controls[1].onclick=()=>zoom(.5);
    controls[2].onclick=()=>fit();
    project();reset();
    let obs;
    if(typeof ResizeObserver!=='undefined') {
      obs=new ResizeObserver(()=>{if(host.clientWidth!==w||host.clientHeight!==h)reset()});
      obs.observe(host);
    }
    return {
      highlight(id){focus=id;requestDraw()},
      trace(coords){cursor=coords;requestDraw()},
      update(next,refit=true) {
        const anchor=[lon+x/stretch,lat-y/111200];
        rows=next;focus='';project();
        if(refit) fit();
        else { [x,y]=planar(anchor);requestDraw() }
      },
      destroy(){if(obs)obs.disconnect();if(raf)cancelAnimationFrame(raf)}
    };
  }

  function finder(query=new URLSearchParams()) {
    const regions=[...new Set(trails.map(r=>r.region).filter(Boolean))];
    const select=(label,key,values,translate=word,none=t('Any','不限'))=>'<label>'+label+'<select name="'+key+'"><option value="">'+none+'</option>'+options(values,query.get(key),translate)+'</select></label>';
    const extra=['type','region','surface','parkId','tags','maxKm','maxGain','minKm','minGain','saved'].some(k=>query.get(k));
    const sorts={popular:t('Trending','热门'),rating:t('Top rated','最高评分'),length:t('Shortest first','最短优先'),climb:t('Most climbing','爬升最多'),name:t('By name','名称')};
    const selectedTags=query.getAll('tags').join(',').split(',');
    const bound=(key,label)=>'<label>'+label+'<input name="'+key+'" type="number" min="0" step="any" placeholder="—" value="'+E(query.get(key))+'"></label>';
    main.innerHTML='<div class="wrap tr-page"><div class="tr-top"><div><span class="eyebrow">'+t('Explore the atlas','探索地图')+'</span><h1>'+t('Trail finder','查找路线')+'</h1></div><a class="btn alt" href="#submit">'+icon('plus',17)+t('Add a route','添加路线')+'</a></div>'+
      '<form class="tr-search"><div class="tr-filters"><label class="tr-key">'+t('Search','搜索')+'<span>'+icon('search',18)+'<input type="search" name="q" value="'+E(query.get('q'))+'" maxlength="120" placeholder="'+t('Trail, park or region','路线、公园或地区')+'"></span></label>'+
      select(t('Difficulty','难度'),'difficulty',difficulties,word,t('All levels','所有难度'))+
      '<label>'+t('Sort by','排序')+'<select name="sort">'+options(Object.keys(sorts),query.get('sort'),s=>sorts[s])+'</select></label>'+
      '<button class="btn alt" id="tr-more" type="button" aria-expanded="'+extra+'">'+icon('sliders-horizontal',17)+t('Filters','筛选')+'</button></div>'+
      '<div id="tr-extra" class="panel" '+(extra?'':'hidden')+'><div class="tr-grid4">'+
      select(t('Type','类型'),'type',types)+select(t('Surface','路面'),'surface',surfaces)+
      select(t('Region','地区'),'region',regions,r=>tr(trails.find(v=>v.region===r),'region')||r)+
      select(t('Bike park','公园'),'parkId',parks.map(p=>p.id),id=>localName(parks.find(p=>p.id===id)))+
      bound('minKm',t('Min length (km)','最短距离 (km)'))+bound('maxKm',t('Max length (km)','最长距离 (km)'))+
      bound('minGain',t('Min climb (m)','最低爬升 (m)'))+bound('maxGain',t('Max climb (m)','最高爬升 (m)'))+'</div>'+
      '<div class="tr-chips">'+tags.map(s=>'<label><input type="checkbox" name="tags" value="'+s+'"'+(selectedTags.includes(s)?' checked':'')+'><span>'+word(s)+'</span></label>').join('')+
      '<label><input type="checkbox" name="saved" value="1"'+(query.get('saved')?' checked':'')+'><span>'+t('Saved only','仅收藏')+'</span></label></div></div></form>'+
      '<div class="tr-split"><section><div class="tr-count"><strong role="status" id="tr-total"></strong><button type="button" id="tr-clear">'+t('Clear all','清空筛选')+'</button></div><div id="tr-results"></div><div id="tr-pages"></div></section>'+
      '<div class="tr-side">'+mapBox()+'</div></div></div>';
    const form=$('.tr-search'), result=$('#tr-results');
    let page=1, matches=[], back='';
    const href=r=>pathTo(r)+(back?'&back='+encodeURIComponent(back):'');
    const map=mapView($('.tr-map'),[],{href});
    function showPage() {
      const slice=matches.slice((page-1)*6,page*6);
      result.innerHTML=slice.map(r=>{
        const p=place(r);
        return '<article class="panel tr-row" data-id="'+E(r.id)+'"><a class="tr-target" href="'+E(href(r))+'">'+
          '<img src="'+E(art(r))+'" alt="" loading="lazy"><div><div class="tr-sub">'+badge(r.difficulty)+' <span>'+E(word(r.type))+'</span></div><h3>'+E(localName(r))+'</h3><small>'+E(p?localName(p)+' · ':'')+E(tr(r,'region')||r.region)+'</small>'+
          '<div class="tr-mini"><span>'+icon('route',15)+km(r.distanceKm)+'</span><span>'+icon('trending-up',15)+meters(r.ascentM)+'</span><span>'+icon('star',15)+rating(r)+'</span></div></div></a>'+saveButton(r)+'</article>';
      }).join('')||'<div class="tr-empty panel">'+icon('search',28)+'<h3>'+t('No routes match','没有符合条件的路线')+'</h3><p>'+t('Try another region or clear your filters.','试试其他地区或清空筛选条件。')+'</p></div>';
      result.querySelectorAll('.tr-row').forEach(row=>{
        row.onmouseenter=row.onfocusin=()=>map.highlight(row.dataset.id);
        row.onmouseleave=row.onfocusout=()=>map.highlight('');
      });
      wireSaves(result);
      if(form.elements.saved.checked) result.querySelectorAll('[data-tr-save]').forEach(b=>b.addEventListener('click',run));
      const pages=Math.ceil(matches.length/6);
      $('#tr-pages').innerHTML=pages>1?'<button type="button" class="btn alt" aria-label="'+t('Previous','上一页')+'"'+(page<=1?' disabled':'')+'>'+icon('chevron-left',17)+'</button><span>'+page+' / '+pages+'</span><button type="button" class="btn alt" aria-label="'+t('Next','下一页')+'"'+(page>=pages?' disabled':'')+'>'+icon('chevron-right',17)+'</button>':'';
      $('#tr-pages').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
        page+=i?1:-1;showPage();map.highlight('');
        $('#tr-total').scrollIntoView({block:'center'});
      });
    }
    function run() {
      const f=new FormData(form), words=String(f.get('q')||'').trim().toLowerCase().split(/\s+/);
      const keys=['difficulty','type','region','surface','parkId'];
      const valid=(v,lo,hi)=>(!f.get(lo)||v!=null&&v>=Number(f.get(lo)))&&(!f.get(hi)||v!=null&&v<=Number(f.get(hi)));
      const url=new URLSearchParams();
      f.forEach((v,k)=>{if(v&&!(k==='sort'&&v==='popular'))url.append(k,v)});
      back=url.toString();
      matches=trails.filter(r=>{
        if(keys.some(k=>f.get(k)&&r[k]!==f.get(k)) || (f.get('saved')&&!state.saved.includes(r.id))) return false;
        if(!valid(r.distanceKm,'minKm','maxKm')||!valid(r.ascentM,'minGain','maxGain')) return false;
        if(f.getAll('tags').some(k=>!r.tags.includes(k)))return false;
        const park=place(r)||{};
        const hay=[r.name,r.nameZh,r.description,r.descriptionZh,r.region,r.regionZh,park.name,park.nameZh,r.type,r.surface,...r.tags,...r.tags.map(word),word(r.type)].join(' ').toLowerCase();
        return words.every(v=>hay.includes(v));
      });
      const sort=f.get('sort');
      matches.sort((a,b)=>sort==='rating'?(+rating(b)||0)-(+rating(a)||0):sort==='length'?a.distanceKm-b.distanceKm:
        sort==='climb'?(b.ascentM||0)-(a.ascentM||0):sort==='name'?localName(a).localeCompare(localName(b)):(b.rides||0)-(a.rides||0));
      $('#tr-total').textContent=matches.length+t(matches.length===1?' trail':' trails',' 条路线');
      page=1;showPage();map.update(matches);
    }
    form.addEventListener('submit',e=>{e.preventDefault();run()});
    form.addEventListener('input',run);
    $('#tr-clear').onclick=()=>{
      for(const el of form.elements) {
        if(el.tagName==='SELECT')el.selectedIndex=0;
        if(el.tagName==='INPUT'){if(el.type==='checkbox')el.checked=false;else el.value=''}
      }
      run();
    };
    $('#tr-more').onclick=()=>{
      const group=$('#tr-extra');group.hidden=!group.hidden;
      $('#tr-more').setAttribute('aria-expanded',String(!group.hidden));
    };
    run();return map.destroy;
  }

  function metrics(r) {
    const cells=[
      [t('Distance','距离'),km(r.distanceKm)],[t('Climb','爬升'),meters(r.ascentM)],
      [t('Descent','下降'),meters(r.descentM)],[t('Max grade','最大坡度'),r.maxGradePct==null?'—':r.maxGradePct+'%'],
      [t('Est. time','预计时间'),r.estimatedMinutes+t(' min',' 分钟')]
    ];
    return '<div class="tr-metrics">'+cells.map(([k,v])=>'<div><small>'+k+'</small><b>'+E(v)+'</b></div>').join('')+'</div>';
  }
  function profile(coords,distances=[0],interactive=false) {
    const measured=coords.filter(v=>Number.isFinite(v[2]));
    if(measured.length<2) return '<p class="tr-hint">'+t('No elevation data in this track.','此路线没有海拔数据。')+'</p>';
    const min=measured.reduce((a,v)=>Math.min(a,v[2]),Infinity), max=measured.reduce((a,v)=>Math.max(a,v[2]),-Infinity);
    for(let i=1;i<coords.length;i++) {
      const [lon,lat]=coords[i],p=coords[i-1];
      distances[i]=distances[i-1]+Math.hypot((((lon-p[0])+540)%360-180)*Math.cos(lat*Math.PI/180),lat-p[1]);
    }
    const len=distances[coords.length-1]||1;
    let path='',start=0,segment=false;
    for(let i=0;i<coords.length;i++){
      const v=coords[i],x=(distances[i]*700/len).toFixed(1);
      if(Number.isFinite(v[2])) {
        if(!segment){start=x;path+='M'+x+',122';segment=true}
        path+='L'+x+','+(116-((v[2]-min)/(max-min||1))*108).toFixed(1);
      }
      if(segment&&(i===coords.length-1||!Number.isFinite(coords[i+1][2]))) {
        path+='L'+x+',122L'+start+',122Z';segment=false;
      }
    }
    const ctl=interactive?'<label class="tr-trace">'+t('Trace the route','沿轨迹查看')+'<input aria-label="'+t('Position on route','路线位置')+'" type="range" value="0" id="tr-cursor" min="0" step="1" max="1000"><output id="tr-reading"></output></label>':'';
    return '<div class="tr-profile"><div><b>'+max+' m</b><b>'+min+' m</b></div><svg viewBox="0 0 700 124" preserveAspectRatio="none" aria-label="'+t('Elevation from start to finish','从起点到终点的海拔变化')+'" role="img"><path d="M0,8H700M0,62H700M0,116H700" stroke="currentColor" stroke-opacity=".24" stroke-dasharray="3,5"/><path d="'+path+'" fill="#89ad56" fill-opacity=".27" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke"/></svg></div>'+ctl;
  }
  function gpx(r) {
    const name=E((r.sample?'[SAMPLE] ':'')+r.name);
    const xml='<?xml version="1.0" encoding="UTF-8"?>\n<gpx xmlns="http://www.topografix.com/GPX/1/1" creator="EZRyde" version="1.1"><metadata><name>'+name+'</name><desc>Demo preview. Do not use for navigation.</desc></metadata><trk><name>'+name+'</name><trkseg>\n'+
      point(r).map(([a,b,h])=>'<trkpt lat="'+b+'" lon="'+a+'">'+(Number.isFinite(h)?'<ele>'+h+'</ele>':'')+'</trkpt>').join('\n')+'\n</trkseg></trk></gpx>';
    const url=URL.createObjectURL(new Blob([xml],{type:'application/gpx+xml'}));
    const a=document.createElement('a');a.href=url;a.download=r.id.replace(/[^a-z0-9_-]/gi,'')+'.gpx';
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),8000);
  }
  function detail(query=new URLSearchParams()) {
    const id=query.get('id'),r=trails.find(v=>v.id===id)||state.submissions.find(v=>v.id===id);
    if(!r){
      main.innerHTML='<div class="wrap tr-page"><h1>'+t('Trail unavailable','路线不可用')+'</h1><a class="btn" href="#trails">'+t('Find a trail','查找路线')+'</a></div>';
      return;
    }
    const distances=[0];
    const p=place(r),back=query.get('back')||'',local=!r.sample&&r.status!=='published';
    const returnHash=local?'#profile?view=routes':back?'#trails?'+new URLSearchParams(back).toString():'#trails';
    const returnText=local?t('Profile','个人资料'):t('All trails','所有路线');
    main.innerHTML='<div class="wrap tr-page"><a class="tr-back" href="'+E(returnHash)+'">'+icon('arrow-left',17)+returnText+'</a>'+
      '<section class="panel tr-hero"><div><div class="tr-sub">'+badge(r.difficulty)+'<span>'+E(word(r.type))+' · '+E(word(r.surface))+'</span></div>'+
      '<h1>'+E(localName(r))+'</h1><div class="tr-sub">'+icon('map-pin',17)+(p?'<a href="#trails?parkId='+encodeURIComponent(p.id)+'">'+E(localName(p))+'</a> · ':'')+E(tr(r,'region')||r.region)+'</div>'+
      '<p>'+E(tr(r,'description')||r.description)+'</p>'+
      '<div class="tr-sub">'+(r.tags||[]).map(k=>'<span class="tr-tag">'+E(word(k))+'</span>').join('')+'</div>'+
      '<div class="tr-actions">'+(!local?saveButton(r,true):'')+'<button class="btn" id="tr-gpx">'+icon('download',17)+t('Download GPX','下载 GPX')+'</button></div></div>'+
      '<figure><img src="'+E(art(r))+'" alt=""><figcaption>'+(r.sample?t('Sample trail · Illustration','示例路线 · 插图'):t('Local route · Illustration','本地路线 · 插图'))+'</figcaption></figure></section>'+
      '<section class="tr-track panel">'+metrics(r)+mapBox()+'<h2>'+t('Elevation','海拔变化')+'</h2>'+profile(point(r),distances,true)+
      '<p class="tr-hint">'+t('Green marks the start. The red dot marks a separate finish.','绿色为起点，若终点不同则标为红色。')+
      (r.season?' '+t('Best season','最佳季节')+' · '+E(tr(r,'season')||r.season):'')+'</p></section>'+
      '<div class="tr-comments"><section class="panel" id="tr-reviews"></section><form class="panel" id="tr-review"><h2>'+t('Rate this trail','为这条路线评分')+'</h2>'+
      '<p class="tr-hint">'+t('Your review stays on this device.','评价仅保存在本设备上。')+'</p>'+
      '<div class="tr-grid2"><label>'+t('Stars','星级')+'<select name="rating">'+options(['5','4','3','2','1'],'5',x=>x+' ★')+'</select></label>'+
      '<label>'+t('Conditions','路况')+'<select name="condition">'+options(['dry','tacky','muddy'])+'</select></label></div>'+
      '<label>'+t('Ride notes','骑行笔记')+'<textarea name="comment" maxlength="480" rows="3" placeholder="'+t('How was the surface?','路面状况如何？')+'"></textarea></label>'+
      '<button class="btn">'+icon('check',16)+t('Save review','保存评价')+'</button></form></div></div>';
    const map=mapView($('.tr-map'),[r],{single:true});
    const cursor=$('#tr-cursor');
    if(cursor && distances.length>1) {
      const trace=()=>{
        const f=Number(cursor.value)/1000;
        const d=f*distances[distances.length-1];
        let k=1;
        while(k<distances.length-1&&distances[k]<d)k++;
        const a=point(r)[k-1],b=point(r)[k];
        const q=(d-distances[k-1])/(distances[k]-distances[k-1]||1);
        const c=[a[0]+(((b[0]-a[0])+540)%360-180)*q,a[1]+(b[1]-a[1])*q];
        const z=a[2]===null||b[2]===null?null:Math.round(a[2]+(b[2]-a[2])*q);
        const text=km(f*r.distanceKm)+' · '+meters(z);
        $('#tr-reading').textContent=text;
        cursor.setAttribute('aria-valuetext',text);
        map.trace(f>0&&f<1?c:null);
      };
      cursor.oninput=trace;trace();
    }
    $('#tr-gpx').onclick=()=>gpx(r);wireSaves(main);
    const form=$('#tr-review');
    function showReviews(){
      const all=reviews(r);
      $('#tr-reviews').innerHTML='<h2>'+t('Trail reports','路线报告')+' · '+rating(r)+' ★</h2>'+
        (all.map(a=>'<article class="tr-report"><div><strong>'+E(a.username)+'</strong><small>'+(a.sample?t('Sample','示例'):t('Local','本地'))+'</small></div>'+
        '<span>'+E(a.rating)+' ★ · '+E(word(a.condition))+'</span><p>'+E(tr(a,'comment')||a.comment)+'</p></article>').join('')||
        '<p class="tr-hint">'+t('No reports yet.','暂无报告。')+'</p>');
    }
    const my=(state.reviews[id]||[])[0];
    if(my)for(const key of ['rating','condition','comment'])form.elements[key].value=my[key];
    form.onsubmit=e=>{
      e.preventDefault();
      const data=new FormData(form);
      state.reviews[id]=[{username:state.name,rating:Number(data.get('rating')),condition:data.get('condition'),comment:data.get('comment').trim().slice(0,480)}];
      save();showReviews();toast(t('Review saved on this device.','已在本设备保存评价。'));
    };
    showReviews();
    return map.destroy;
  }

  function parseGPX(xml) {
    const fail=()=>{throw new Error(t('Choose a GPX track or route with valid points.','请使用包含有效轨迹点的 GPX 文件。'))};
    if(/<!DOCTYPE|<!ENTITY/i.test(xml)) fail();
    const doc=new DOMParser().parseFromString(xml,'application/xml');
    if(doc.documentElement.localName!=='gpx'||doc.getElementsByTagName('parsererror').length)fail();
    const get=(node,name)=>node.getElementsByTagNameNS('*',name);
    const tracks=get(doc,'trkseg'),routes=get(doc,'rte');
    const source=tracks.length?tracks:routes;
    if(!source.length)fail();
    const points=get(source[0],tracks.length?'trkpt':'rtept');
    if(points.length<2)fail();
    if(points.length>25000)throw new Error(t('Simplify your track to 25,000 points or fewer.','请将轨迹精简到 25,000 个点以内。'));
    function read(s,min,max,k) {
      if(!s||!s.trim()||!Number.isFinite(+s)||+s<min||+s>max)fail();
      return Number(Number(s).toFixed(k));
    }
    const coords=Array.from(points,node=>{
      const ele=get(node,'ele')[0];
      return [read(node.getAttribute('lon'),-180,180,6),read(node.getAttribute('lat'),-90,90,6),ele?read(ele.textContent,-500,9000,1):null];
    });
    const parent=tracks.length?source[0].parentNode:source[0];
    const label=Array.from(parent.children).find(n=>n.localName==='name');
    return {coords,title:label?label.textContent.trim().slice(0,90):'',more:source.length>1};
  }
  function submit() {
    main.innerHTML='<div class="wrap tr-page"><div class="tr-top"><div><span class="eyebrow">'+t('Local route builder','本地路线编辑器')+'</span><h1>'+t('Add a route','添加路线')+'</h1></div></div>'+
      '<p class="tr-hint">'+t('This map is fictional. Keep private locations out of tracks. Submissions go to your profile for local review.','此图为虚构示意图。请勿提交私人地点。提交后可在个人资料中本地审核。')+'</p>'+
      '<div class="tr-build"><section class="panel tr-editor"><div class="tr-edits">'+
      '<button class="btn alt" type="button" id="tr-upload">'+icon('upload',17)+t('Import GPX','导入 GPX')+'</button>'+
      '<input hidden type="file" id="tr-file" accept=".gpx,application/gpx+xml">'+
      '<button id="tr-undo" type="button">'+icon('undo-2',16)+t('Undo','撤销')+'</button>'+
      '<button id="tr-reset" type="button">'+icon('trash-2',16)+t('Clear','清空')+'</button></div>'+
      '<p class="tr-hint">'+t('Click the map to add points or import a GPX file up to 2 MB. Drag to pan. Press Enter to mark the center.','点击地图添加轨迹点，或导入不超过 2 MB 的 GPX 文件。拖动平移，回车添加中心点。')+'</p>'+
      mapBox()+'<p class="tr-hint" role="status" id="tr-msg"></p><div id="tr-preview"></div></section>'+
      '<form class="panel tr-editor" id="tr-form"><h2>'+t('Route details','路线详情')+'</h2>'+
      '<label>'+t('Trail name','路线名称')+'<input required maxlength="90" name="title" placeholder="'+t('e.g. Sunrise Loop','例如日出环线')+'"></label>'+
      '<label>'+t('Region','地区')+'<input name="region" maxlength="70" required list="tr-regions" placeholder="'+t('Choose or type a region','选择或输入地区')+'"><datalist id="tr-regions">'+options([...new Set(trails.map(v=>v.region))])+'</datalist></label>'+
      '<div class="tr-grid2"><label>'+t('Difficulty','难度')+'<select name="difficulty">'+options(difficulties)+'</select></label>'+
      '<label>'+t('Type','类型')+'<select name="type">'+options(types)+'</select></label>'+
      '<label>'+t('Surface','路面')+'<select name="surface">'+options(surfaces)+'</select></label>'+
      '<label>'+t('Best season','最佳季节')+'<input name="season" maxlength="80" placeholder="'+t('Optional','可选')+'"></label></div>'+
      '<div class="tr-chips">'+tags.map(k=>'<label><input type="checkbox" name="tags" value="'+k+'"><span>'+word(k)+'</span></label>').join('')+'</div>'+
      '<label>'+t('Description','路线介绍')+'<textarea rows="3" name="description" maxlength="1200"></textarea></label>'+
      '<button class="btn" id="tr-submit">'+t('Submit for local review','提交至本地审核')+icon('arrow-right',18)+'</button></form></div></div>';
    let coords=[], version=0, note='';
    const form=$('#tr-form'), input=$('#tr-file'), msg=$('#tr-msg'), root=$('.tr-build');
    const map=mapView($('.tr-map'),[],{single:true,onPoint:p=>{
      if(coords.length>=25000){toast(t('Point limit reached.','已达点数上限。'));return}
      version++;coords.push(p);preview(false);
    }});
    function preview(fit) {
      const n=coords.length,stats=routeStats(coords);
      map.update(n?[{id:'draft',route:{coordinates:coords}}]:[],fit);
      msg.textContent=n+t(' points',' 个点')+(note?' · '+note:'');
      $('#tr-preview').innerHTML=n>1?metrics(stats)+profile(coords):'';
      $('#tr-reset').disabled=$('#tr-undo').disabled=!n;
      $('#tr-submit').disabled=n<2||stats.distanceKm<=0;
    }
    $('#tr-undo').onclick=()=>{version++;coords.pop();preview(!coords.length)};
    $('#tr-reset').onclick=()=>{version++;coords=[];note='';preview(true)};
    $('#tr-upload').onclick=()=>input.click();
    input.onchange=async()=>{
      const file=input.files[0];input.value='';
      if(!file)return;
      const stamp=++version;
      try {
        if(!/\.gpx$/i.test(file.name)||file.size>2000000)throw new Error(t('Choose a .gpx file up to 2 MB.','请选择不超过 2 MB 的 .gpx 文件。'));
        const text=await new Promise((resolve,reject)=>{
          const reader=new FileReader();
          reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(new Error(t('File could not be read.','无法读取文件。')));
          reader.readAsText(file);
        });
        if(!root.isConnected||stamp!==version)return;
        const parsed=parseGPX(text);
        if(!routeStats(parsed.coords).distanceKm)throw new Error(t('The points are too close together.','轨迹点过于接近。'));
        coords=parsed.coords;
        note=parsed.more?t('Only the first segment was loaded.','仅加载了第一段。'):t('GPX imported','已导入 GPX');
        if(!form.elements.title.value.trim())form.elements.title.value=parsed.title||file.name.replace(/\.gpx$/i,'').slice(0,90);
        preview(true);
      }catch(e){
        if(root.isConnected&&stamp===version){msg.textContent=e.message;toast(e.message)}
      }
    };
    form.onsubmit=e=>{
      e.preventDefault();
      const data=new FormData(form),name=data.get('title').trim(),region=data.get('region').trim();
      const stats=routeStats(coords);
      if(!name||!region||!stats.distanceKm) {toast(t('Give your route a name, a region and two distinct points.','请输入名称、地区并标记至少两个不同的点。'));return}
      const r={id:'local-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,6),name,region,parkId:null,sample:false,
        status:'pending',createdAt:new Date().toISOString(),location:coords[0].slice(0,2),route:{type:'LineString',coordinates:coords},...stats,
        reviews:[],rides:0,difficulty:data.get('difficulty'),type:data.get('type'),surface:data.get('surface'),
        tags:data.getAll('tags'),description:data.get('description').trim(),season:data.get('season').trim()};
      state.submissions.unshift(r);save();
      $('#tr-submit').disabled=true;
      go('#profile?view=routes');toast(t('Route ready for local review.','路线已提交至本地审核。'));
    };
    preview(true);return map.destroy;
  }
  return {finder,detail,submit};
})();

function render(top=true){
 if(typeof closeView==='function')closeView();closeView=null;
 const [path,query='']=location.hash.slice(1).split('?'),params=new URLSearchParams(query);
 sync();setTheme();
 const routes={home,trails:Trails.finder,trail:Trails.detail,parks:parksPage,events:Calendar.page,community:Social.community,profile:Social.profile,submit:Trails.submit,game:arcade,about};
 active=Object.prototype.hasOwnProperty.call(routes,path)?path:'home';
 header();menuOpen=false;
 const off=routes[active](params);
 if(typeof off==='function')closeView=off;
 const h=main.querySelector('h1');document.title=(active==='home'?t('Find your next ride','发现下一段骑行'):h?h.textContent:'MTB')+' · EZRyde';
 if(top)window.scrollTo(0,0);
}
window.addEventListener('hashchange',()=>render(true));
window.addEventListener('pageshow',ev=>{if(ev.persisted&&active!=='game')render(false)});
render();

})();
