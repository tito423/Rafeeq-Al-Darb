const f1=n=>n.toFixed(1);
const scal=(cx,cy,rx,ry,n,b,a0=0,a1=360)=>{let d='';for(let k=0;k<=n;k++){const t=(a0+(a1-a0)*k/n)*Math.PI/180,x=cx+rx*Math.sin(t),y=cy-ry*Math.cos(t);if(!k){d+=`M${f1(x)} ${f1(y)}`;continue}const tm=(a0+(a1-a0)*(k-.5)/n)*Math.PI/180;d+=`Q${f1(cx+rx*b*Math.sin(tm))} ${f1(cy-ry*b*Math.cos(tm))} ${f1(x)} ${f1(y)}`}return d};
const petal=(cx,cy,r0,r1,w)=>`M${cx} ${cy-r0}C${cx+w} ${cy-r0-(r1-r0)*.35} ${cx+w*.8} ${cy-r1+(r1-r0)*.25} ${cx} ${cy-r1}C${cx-w*.8} ${cy-r1+(r1-r0)*.25} ${cx-w} ${cy-r0-(r1-r0)*.35} ${cx} ${cy-r0}Z`;
const drop=(x,y,dir)=>{const s=dir;return `M${x} ${y}C${x+7} ${y+s*5} ${x+7} ${y+s*13} ${x} ${y+s*19}C${x-7} ${y+s*13} ${x-7} ${y+s*5} ${x} ${y}Z`};
const cover=(m,i)=>{const id='c'+i,G=`url(#${id}g)`,cx=95,cy=128;
const corners=[[22,22,1,1],[168,22,-1,1],[22,248,1,-1],[168,248,-1,-1]].map(([x,y,sx,sy])=>{const q=(R,n)=>{let d=`M${x} ${y}`;for(let k=0;k<=n;k++){const a=k/n*Math.PI/2,px=x+sx*R*Math.cos(a),py=y+sy*R*Math.sin(a);if(!k){d+=`L${f1(px)} ${f1(py)}`;continue}const am=(k-.5)/n*Math.PI/2;d+=`Q${f1(x+sx*R*1.18*Math.cos(am))} ${f1(y+sy*R*1.18*Math.sin(am))} ${f1(px)} ${f1(py)}`}return d+'Z'};return `<path d="${q(30,5)}" fill="${G}" fill-opacity=".22" stroke="${G}" stroke-width=".9"/><path d="${q(18,3)}" fill="none" stroke="${G}" stroke-width=".7"/><circle cx="${x+sx*7}" cy="${y+sy*7}" r="2" fill="${G}"/>`}).join('');
const pet=Array.from({length:16},(_,k)=>`<path transform="rotate(${k*22.5} ${cx} ${cy})" d="${petal(cx,cy,26,43,6)}"/>`).join('');
const pet2=Array.from({length:16},(_,k)=>`<path transform="rotate(${k*22.5+11.25} ${cx} ${cy})" d="${petal(cx,cy,30,38,3)}" fill="${G}" fill-opacity=".5"/>`).join('');
const dots=Array.from({length:24},(_,k)=>{const a=k/24*2*Math.PI;return `<circle cx="${f1(cx+51*Math.sin(a))}" cy="${f1(cy-72*Math.cos(a))}" r="1.1"/>`}).join('');
return `<svg viewBox="0 0 190 270" aria-hidden="true"><defs>
<linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8C6A2C"/><stop offset=".28" stop-color="#F6E2A6"/><stop offset=".5" stop-color="#B98C3F"/><stop offset=".72" stop-color="#F3D88E"/><stop offset="1" stop-color="#7E5E24"/></linearGradient>
<radialGradient id="${id}l" cx="35%" cy="25%" r="85%"><stop offset="0" stop-color="${m.c}"/><stop offset="1" stop-color="${m.c2}"/></radialGradient>
<linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".14"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></linearGradient>
<pattern id="${id}b" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M5 0L10 5 5 10 0 5Z" fill="none" stroke="${G}" stroke-width=".7"/><circle cx="5" cy="5" r="1.2" fill="${G}"/><circle cx="0" cy="0" r=".9" fill="${G}"/><circle cx="10" cy="0" r=".9" fill="${G}"/><circle cx="0" cy="10" r=".9" fill="${G}"/><circle cx="10" cy="10" r=".9" fill="${G}"/></pattern>
<pattern id="${id}n" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".35" fill="#fff" fill-opacity=".07"/><circle cx="3" cy="2.6" r=".3" fill="#000" fill-opacity=".18"/></pattern>
</defs>
<rect width="190" height="270" fill="url(#${id}l)"/><rect width="190" height="270" fill="url(#${id}n)"/>
<rect x="9" y="9" width="172" height="252" fill="url(#${id}b)"/><rect x="18" y="18" width="154" height="234" fill="url(#${id}l)"/><rect x="18" y="18" width="154" height="234" fill="url(#${id}n)"/>
<g fill="none" stroke="${G}"><rect x="7" y="7" width="176" height="256" stroke-width="1.2"/><rect x="9.5" y="9.5" width="171" height="251" stroke-width=".5"/><rect x="18" y="18" width="154" height="234" stroke-width="1"/><rect x="21" y="21" width="148" height="228" stroke-width=".4"/></g>
${corners}
<path d="${drop(cx,cy-74,-1)}" fill="${G}" fill-opacity=".35" stroke="${G}" stroke-width=".8"/><circle cx="${cx}" cy="${cy-97}" r="2.4" fill="${G}"/><path d="M${cx} ${cy-99}V${cy-104}" stroke="${G}" stroke-width="1"/>
<path d="${drop(cx,cy+74,1)}" fill="${G}" fill-opacity=".35" stroke="${G}" stroke-width=".8"/><circle cx="${cx}" cy="${cy+97}" r="2.4" fill="${G}"/><path d="M${cx} ${cy+99}V${cy+104}" stroke="${G}" stroke-width="1"/>
<path d="${scal(cx,cy,56,78,28,1.1)}Z" fill="${G}" fill-opacity=".16" stroke="${G}" stroke-width="1.2"/>
<path d="${scal(cx,cy,48,70,24,1.08)}Z" fill="${m.c2}" fill-opacity=".55" stroke="${G}" stroke-width=".7"/>
<g fill="${G}">${dots}</g>
<g fill="none" stroke="${G}" stroke-width=".9">${pet}</g>${pet2}
<circle cx="${cx}" cy="${cy}" r="25" fill="${m.c2}" stroke="${G}" stroke-width="1.4"/><circle cx="${cx}" cy="${cy}" r="21.5" fill="none" stroke="${G}" stroke-width=".5"/>
<text x="${cx}" y="${cy-2}" text-anchor="middle" font-family="Amiri,serif" font-weight="700" font-size="11.5" fill="${G}">القرآن</text><text x="${cx}" y="${cy+12}" text-anchor="middle" font-family="Amiri,serif" font-weight="700" font-size="11.5" fill="${G}">الكريم</text>
<text x="${cx}" y="241" text-anchor="middle" font-family="Amiri,serif" font-size="8.5" fill="${G}">${esc(m.r.split(' · ')[0])}</text>
<rect width="190" height="270" fill="url(#${id}s)"/><rect x="0" y="0" width="10" height="270" fill="#000" fill-opacity=".28"/><rect x="10" y="0" width="1" height="270" fill="#fff" fill-opacity=".08"/></svg>`};