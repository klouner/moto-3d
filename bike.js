// Геометрия мотоцикла. Единица = 100 мм. X вперёд, Y вверх, +Z — правая сторона.
function buildBike(){
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z),PI=Math.PI,S2=[-1,1];
const M=(c,m,r,o={})=>new THREE.MeshStandardMaterial({color:c,metalness:m,roughness:r,...o});
const mat={
 paint:new THREE.MeshPhysicalMaterial({color:0x9e1c14,metalness:.35,roughness:.35,clearcoat:1,clearcoatRoughness:.06}),
 frame:M(0x1e1f22,.4,.32),black:M(0x26272a,.3,.5),eng:M(0x4a4c50,.7,.45),alu:M(0xb4b6b8,.9,.38),fin:M(0x8d8f92,.9,.42),
 chrome:M(0xe4e6e8,1,.1),steel:M(0x9a9da1,1,.28),dark:M(0x45474a,.9,.4),rubber:M(0x18181a,0,.85),leather:M(0x6b3d24,0,.62),stitch:M(0xc9a37a,0,.8),
 gold:M(0xb48a3c,1,.32),copper:M(0xb5663a,1,.35),plastic:M(0x222326,0,.6),glass:new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:.04,metalness:0,transparent:true,opacity:.22,clearcoat:1}),
 lamp:M(0xf4f1e6,0,.3,{emissive:0xfff2d0,emissiveIntensity:0}),tail:M(0x9c0f0c,0,.3,{emissive:0xff1a10,emissiveIntensity:0}),
 sigL:M(0xd9780f,0,.3,{emissive:0xff8a00,emissiveIntensity:0}),sigR:M(0xd9780f,0,.3,{emissive:0xff8a00,emissiveIntensity:0}),
 plate:M(0xe9e7e0,0,.6),blue:M(0x2c5f9e,.3,.5),fender:null,liner:M(0xa9adb2,1,.22,{side:THREE.DoubleSide}),soot:new THREE.MeshBasicMaterial({color:0x0a0807,side:THREE.DoubleSide}),seal:M(0xc06a28,0,.6)};
mat.fender=mat.paint.clone();mat.coolb=M(0x8cc4a6,0,.36);mat.coolp=M(0x2a8a5c,0,.12,{emissive:0x06251a,emissiveIntensity:.3});mat.lid=M(0x303236,.55,.34);mat.fluid=M(0xc98a2c,0,.16,{emissive:0x5a3308,emissiveIntensity:.35});mat.pot=M(0xdcd8c8,0,.38);mat.mir=M(0xf4f6f8,1,.015);mat.refl=M(0xf2f3f4,1,.07,{side:THREE.DoubleSide});
// --- надписи и значки: одна текстура на всё, ячейки 8×4
const DEC=(()=>{const c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,1024,512);x.fillStyle=x.strokeStyle='#fff';x.lineWidth=9;x.lineCap=x.lineJoin='round';x.textAlign='center';x.textBaseline='middle';
 const at=(i,f)=>{x.save();x.translate(i%8*128+64,(i>>3)*128+64);f();x.restore()},L=(...p)=>{x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke()},arc=(a,b,q,e,g)=>{x.beginPath();x.arc(a,b,q,e??0,g??7);x.stroke()},tri=(...p)=>{x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.fill()};
 at(0,()=>{arc(0,0,38);L([-26,-26],[26,26]);L([26,-26],[-26,26])}); // стоп мотора
 at(1,()=>{x.beginPath();x.moveTo(0,-42);x.lineTo(44,34);x.lineTo(-44,34);x.closePath();x.stroke();x.beginPath();x.moveTo(0,-14);x.lineTo(20,20);x.lineTo(-20,20);x.closePath();x.stroke()}); // аварийка
 at(2,()=>{arc(0,0,38,-.9,4.6);tri([-6,-54],[-6,-22],[18,-38]);tri([6,-24],[-18,8],[-2,8],[-8,28],[16,-4],[0,-4])}); // стартер
 at(3,()=>{x.beginPath();x.arc(-4,0,30,Math.PI/2,Math.PI*1.5);x.closePath();x.moveTo(-4,-30);x.quadraticCurveTo(34,0,-4,30);x.stroke();for(const y of [-24,-8,8,24])L([-50,y],[-40,y])}); // дальний
 at(4,()=>{tri([-54,0],[-22,-28],[-22,28]);x.fillRect(-24,-10,18,20);tri([54,0],[22,-28],[22,28]);x.fillRect(6,-10,18,20)}); // поворотники
 at(5,()=>{L([-40,-12],[-22,-12],[14,-32],[14,32],[-22,12],[-40,12],[-40,-12]);arc(18,0,20,-.8,.8);arc(18,0,36,-.7,.7)}); // сигнал
 at(6,()=>{x.font='600 30px Oswald,Arial,sans-serif';x.fillText('ON',0,-24);x.fillText('OFF',0,22)});
 const T=(i,w,t,f)=>{x.font=f;x.fillText(t,(i%8)*128+64*w,(i>>3)*128+68)};T(8,2,'500','italic 700 118px Oswald,Arial,sans-serif');T(10,2,'DOHC','700 84px Oswald,Arial,sans-serif');T(12,2,'8 VALVE','600 62px Oswald,Arial,sans-serif');T(14,2,'B5 000147','600 48px monospace');
 T(16,2,'DOT 4','700 74px Oswald,Arial,sans-serif');T(18,2,'ABS','700 90px Oswald,Arial,sans-serif');T(20,2,'FUSE','700 74px Oswald,Arial,sans-serif');T(22,2,'FULL','600 56px Oswald,Arial,sans-serif');T(24,2,'LOW','600 56px Oswald,Arial,sans-serif');T(26,2,'10W-40','700 66px Oswald,Arial,sans-serif');
 const t=new THREE.CanvasTexture(c);t.anisotropy=8;return t})(),decal=(i,w,h,n=1)=>{const g=new THREE.PlaneGeometry(w,h),u=g.attributes.uv;for(let k=0;k<4;k++)u.setXY(k,(i%8+u.getX(k)*n)/8,1-((i>>3)+1-u.getY(k))/4);return g};
for(const [k,c] of [['decL',0xe9e6de],['decD',0x17181a]]){mat[k]=M(c,0,.55,{alphaMap:DEC,alphaTest:.45,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}
// --- примитивы
const cyl=(r,h,s=28,r2=r)=>{if(s<16)return new THREE.CylinderGeometry(r2,r,h,s);const c=Math.min(.022,h*.2,Math.min(r,r2)*.22);if(c<.003)return new THREE.CylinderGeometry(r2,r,h,s);return crease(new THREE.LatheGeometry([[0,-h/2],[r-c,-h/2],[r,-h/2+c],[r2,h/2-c],[r2-c,h/2],[0,h/2]].map(q=>new THREE.Vector2(...q)),s))};
const cz=(r,h,s=28,r2=r)=>cyl(r,h,s,r2).rotateX(PI/2);
const box=(x,y,z)=>new THREE.BoxGeometry(x,y,z);
const sph=(r,a=24,b=16)=>new THREE.SphereGeometry(r,a,b);
const tor=(r,t,a=10,b=40,arc=PI*2)=>new THREE.TorusGeometry(r,t,a,b,arc);
const capd=(g,c,r,seg)=>{ // торец трубы: скруглённая фаска и донышко
 const L=[g.toNonIndexed()];for(const u of [0,1]){const p=c.getPointAt(u),d=c.getTangentAt(u).multiplyScalar(u?1:-1),k=Math.min(r*.35,.04),q=new THREE.LatheGeometry([[r,0],[r*.97,k*.45],[r-k*.8,k*.95],[r-k,k],[0,k]].map(v=>new THREE.Vector2(...v)),seg);q.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d));q.translate(p.x,p.y,p.z);L.push(q.toNonIndexed())}
 const G=new THREE.BufferGeometry();for(const [k,w] of [['position',3],['normal',3],['uv',2]]){let n=0;L.forEach(q=>n+=q.attributes[k].array.length);const A=new Float32Array(n);let o=0;L.forEach(q=>{A.set(q.attributes[k].array,o);o+=q.attributes[k].array.length});G.setAttribute(k,new THREE.BufferAttribute(A,w))}return G};
const tubeO=(p,r,n=60,closed=false,t=.5)=>new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p,closed,'catmullrom',t),n,r,14,closed);
const tube=(p,r,n=60,closed=false,t=.5)=>{if(closed)return tubeO(p,r,n,closed,t);const c=new THREE.CatmullRomCurve3(p,false,'catmullrom',t);return capd(new THREE.TubeGeometry(c,n,r,r>.06?16:10),c,r,r>.06?16:10)};
const pipe=(p,r)=>{ // трубы с аккуратными гибами
 const c=new THREE.CurvePath();let a=p[0];
 for(let i=1;i<p.length;i++){if(i===p.length-1){c.add(new THREE.LineCurve3(a,p[i]));break}
  const b=p[i],n=p[i+1],d=Math.min(.7,a.distanceTo(b)*.45,b.distanceTo(n)*.45),s=b.clone().add(a.clone().sub(b).setLength(d)),e=b.clone().add(n.clone().sub(b).setLength(d));
  c.add(new THREE.LineCurve3(a,s));c.add(new THREE.QuadraticBezierCurve3(s,b,e));a=e}
 return capd(new THREE.TubeGeometry(c,p.length*20,r,20),c,r,20)};
const rod=(a,b,r,s=16,r2=r)=>{const d=b.clone().sub(a),g=cyl(r,d.length(),s,r2);g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()));const m=a.clone().add(b).multiplyScalar(.5);return g.translate(m.x,m.y,m.z)};
// труба вращения вдоль отрезка: [радиус, доля длины], стенки видны и снаружи, и внутри
const turn=(a,b,p,s=44)=>{const d=b.clone().sub(a),L=d.length(),g=new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(q[0],q[1]*L)),s);g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()));return g.translate(a.x,a.y,a.z)};
const shp=p=>{const s=new THREE.Shape();p.forEach((q,i)=>i?s.lineTo(q[0],q[1]):s.moveTo(q[0],q[1]));s.closePath();return s};
const crease=(g,cs=.62)=>{g=g.index?g.toNonIndexed():g;const P=g.attributes.position.array,n=P.length/9,F=new Float32Array(n*3),M=new Map();for(let i=0;i<n;i++){const o=i*9,ax=P[o+3]-P[o],ay=P[o+4]-P[o+1],az=P[o+5]-P[o+2],bx=P[o+6]-P[o],by=P[o+7]-P[o+1],bz=P[o+8]-P[o+2];F[i*3]=ay*bz-az*by;F[i*3+1]=az*bx-ax*bz;F[i*3+2]=ax*by-ay*bx;for(let k=0;k<3;k++){const q=o+k*3,h=Math.round(P[q]*4096)+','+Math.round(P[q+1]*4096)+','+Math.round(P[q+2]*4096);const a=M.get(h);a?a.push(i):M.set(h,[i])}}
 const N=new Float32Array(P.length),len=new Float32Array(n);for(let i=0;i<n;i++)len[i]=Math.hypot(F[i*3],F[i*3+1],F[i*3+2])||1e-9;M.forEach((L,h)=>{});for(let i=0;i<n;i++)for(let k=0;k<3;k++){const q=i*9+k*3,h=Math.round(P[q]*4096)+','+Math.round(P[q+1]*4096)+','+Math.round(P[q+2]*4096);let x=0,y=0,z=0;for(const j of M.get(h))if((F[i*3]*F[j*3]+F[i*3+1]*F[j*3+1]+F[i*3+2]*F[j*3+2])/(len[i]*len[j])>cs){x+=F[j*3];y+=F[j*3+1];z+=F[j*3+2]}const l=Math.hypot(x,y,z)||1;N[q]=x/l;N[q+1]=y/l;N[q+2]=z/l}g.setAttribute('normal',new THREE.BufferAttribute(N,3));return g};
const clean=s=>{const f=p=>{const o=[];for(const q of p){const l=o[o.length-1];if(!l||Math.hypot(q.x-l.x,q.y-l.y)>1e-3)o.push(q)}while(o.length>2&&Math.hypot(o[0].x-o[o.length-1].x,o[0].y-o[o.length-1].y)<=1e-3)o.pop();return o};const q=s.extractPoints(20),S=new THREE.Shape(f(q.shape));S.holes=q.holes.map(h=>new THREE.Path(f(h)));return S};
const ext=(s,d,b=.05,seg=3,cv=20)=>{const g=new THREE.ExtrudeGeometry(b>0?clean(s):s,{depth:d-2*b,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:seg,curveSegments:cv}).translate(0,0,-d/2+b);return b>0?crease(g):g};
const pot=(o,inn,z0,z1,b,cz1)=>{let g=ext(o,z1-z0+b,b,3).translate(0,0,(z1+z0-b)/2);const P=g.attributes.position,N=g.attributes.normal,p=[],n=[],q=(x,y,z,a,c,d)=>{p.push(x,y,z);n.push(a,c,d)};
 for(let i=0;i<P.count;i+=3){const z=[0,1,2].map(k=>Math.max(z0,P.getZ(i+k)));if(z.every(v=>v<=z0+1e-4))continue;for(let k=0;k<3;k++)q(P.getX(i+k),P.getY(i+k),z[k],N.getX(i+k),N.getY(i+k),N.getZ(i+k))}
 const I=clean(inn),O=clean(o),ip=I.extractPoints(20).shape;let A=0;for(let i=0;i<ip.length;i++){const a=ip[i],c=ip[(i+1)%ip.length];A+=a.x*c.y-c.x*a.y}if(A<0)ip.reverse();const f=Math.min(.03,(cz1-z0)*.3),cen=ip.reduce((a,v)=>a.add(v),new THREE.Vector2()).divideScalar(ip.length);
 const L=ip.length,nx=ip.map((v,i)=>{const a=ip[(i+L-1)%L],c=ip[(i+1)%L],l=Math.hypot(c.x-a.x,c.y-a.y)||1;return[-(c.y-a.y)/l,(c.x-a.x)/l]});
 for(let i=0;i<L;i++){const j=(i+1)%L,a=ip[i],c=ip[j],u=nx[i],w=nx[j];for(const [k,z,h] of [[a,z0,u],[a,cz1,u],[c,z0,w],[c,z0,w],[a,cz1,u],[c,cz1,w]])q(k.x,k.y,z,h[0],h[1],0)}
 const flat=(sh,z)=>{const g=new THREE.ShapeGeometry(sh,20).toNonIndexed(),a=g.attributes.position;for(let i=0;i<a.count;i+=3)for(const k of [0,2,1])q(a.getX(i+k),a.getY(i+k),z,0,0,-1)};
 flat(I,cz1);const R=new THREE.Shape(O.getPoints(20));R.holes=[new THREE.Path(ip.map(v=>v.clone()))];flat(R,z0);
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(p,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(p.length/3*2),2));return G};
const mirZ=g=>{g=g.index?g.toNonIndexed():g;for(const k of ['position','normal']){const a=g.attributes[k];for(let i=0;i<a.count;i++)a.setZ(i,-a.getZ(i));for(let i=0;i<a.count;i+=3)for(let c=0;c<3;c++){const t=a.array[(i+1)*3+c];a.array[(i+1)*3+c]=a.array[(i+2)*3+c];a.array[(i+2)*3+c]=t}}return g};
const ringS=(o,i)=>{const s=new THREE.Shape(o.getPoints(16));s.holes=[new THREE.Path(i.getPoints(16))];return s};
const rr=(w,h,r)=>{const s=new THREE.Shape(),x=w/2,y=h/2;s.moveTo(-x+r,-y);s.lineTo(x-r,-y);s.absarc(x-r,-y+r,r,-PI/2,0);s.lineTo(x,y-r);s.absarc(x-r,y-r,r,0,PI/2);s.lineTo(-x+r,y);s.absarc(-x+r,y-r,r,PI/2,PI);s.lineTo(-x,-y+r);s.absarc(-x+r,-y+r,r,PI,PI*1.5);return s};
const rb=(w,h,d,r=.1,b=.05)=>{r=Math.min(r,Math.min(w,h)*.48);b=Math.min(b,r*.9,d*.45);return r<=.06&&b<=.02?ext(rr(w,h,r),d,b,1,4):b<=.025?ext(rr(w,h,r),d,b,2,8):ext(rr(w,h,r),d,b)};
const hull=(x1,y1,r1,x2,y2,r2)=>{const s=new THREE.Shape(),f=Math.atan2(y2-y1,x2-x1),b=Math.acos((r1-r2)/Math.hypot(x2-x1,y2-y1));s.absarc(x1,y1,r1,f+b,f-b+2*PI);s.absarc(x2,y2,r2,f-b,f+b);return s};
const gearG=(r,n,w,hole=.1,h=.07)=>{const s=new THREE.Shape();for(let i=0;i<n;i++)[[0,r-h],[.25,r-h],[.38,r],[.62,r],[.75,r-h]].forEach(([k,q],j)=>{const a=(i+k)/n*2*PI;(i||j)?s.lineTo(q*Math.cos(a),q*Math.sin(a)):s.moveTo(q*Math.cos(a),q*Math.sin(a))});const p=new THREE.Path();p.absarc(0,0,hole,0,2*PI,true);s.holes.push(p);return ext(s,w,0)};
const holed=(R,r,w,rings)=>{const s=new THREE.Shape();s.absarc(0,0,R,0,2*PI);const p=new THREE.Path();p.absarc(0,0,r,0,2*PI,true);s.holes.push(p);rings.forEach(([q,n,h,o=0])=>{for(let i=0;i<n;i++){const a=(i+o)/n*2*PI,c=new THREE.Path();c.absarc(q*Math.cos(a),q*Math.sin(a),h,0,2*PI,true);s.holes.push(c)}});return new THREE.ExtrudeGeometry(s,{depth:w,bevelEnabled:false,curveSegments:R>1?16:10}).translate(0,0,-w/2)};
const bolt=(r=.07,h=.08)=>cz(r,h,6);
const lathe=(p,s=48)=>new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(q[0],q[1])),s);
const coil=(r,w,n,seg=26,rs=12)=>{ // c — доля высоты центра проволоки, o — вклад сечения; длина задаётся отдельно, поэтому проволока не сплющивается
 const N=Math.round(n*seg),p=[],nr=[],c=[],ix=[],dead=.9/n,cy=t=>{const e=x=>Math.max(0,Math.min(1,x)),a=e(t/dead),b=e((1-t)/dead),k=.10/n;return t<dead?k*a:t>1-dead?1-k*b:k+(1-2*k)*(t-dead)/(1-2*dead)};
 for(let i=0;i<=N;i++){const t=i/N,a=t*n*2*PI,C=Math.cos(a),S=Math.sin(a),ta=Math.min(1,Math.min(i,N-i)/3)*.45+.55;for(let j=0;j<=rs;j++){const q=j/rs*2*PI,x=Math.cos(q),y=Math.sin(q);p.push((r+x*w*ta)*C,y*w*ta,(r+x*w*ta)*S);nr.push(x*C,y,x*S);c.push(cy(t))}}
 for(let i=0;i<N;i++)for(let j=0;j<rs;j++){const a=i*(rs+1)+j,b=a+rs+1;ix.push(a,a+1,b,a+1,b+1,b)}
 for(const [k,f] of [[0,1],[N,0]]){const o=p.length/3,q=k*(rs+1),a=k/N*n*2*PI;p.push(r*Math.cos(a),0,r*Math.sin(a));nr.push(f?Math.sin(a):-Math.sin(a),0,f?-Math.cos(a):Math.cos(a));c.push(cy(k/N));for(let j=0;j<rs;j++)f?ix.push(o,q+j+1,q+j):ix.push(o,q+j,q+j+1)}
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(p,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(nr,3));G.setIndex(ix);return{G,c,o:p.filter((_,i)=>i%3===1)}};
const spring=(r,w,h,n)=>{const q=coil(r,w,n),a=q.G.attributes.position;for(let i=0;i<a.count;i++)a.setY(i,q.o[i]+w+q.c[i]*(h-2*w));return q.G};
const springD=(nd,r,w,n,m,x,y,z)=>{const q=coil(r,w,n),a=q.G.attributes.position,k=new THREE.Mesh(q.G,m);k.position.set(x,y,z);k.castShadow=k.receiveShadow=true;reg(k,nd.part);nd.g.add(k);let L0=-1;const set=L=>{if(Math.abs(L-L0)<.002)return;L0=L;for(let i=0;i<a.count;i++)a.setY(i,-L+q.o[i]+w+q.c[i]*(L-2*w));a.needsUpdate=true;q.G.computeBoundingSphere();q.G.computeBoundingBox()};set(1);return set};
const loft=(st,N=44,K=40,fx)=>{ // st: [x, полуширина, низ, верх, степень]
 const pos=[],ix=[],n=st.length-1,cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
 for(let k=0;k<=K;k++){const f=k/K*n,i=Math.min(n-1,f|0),t=f-i,g=j=>cr(st[Math.max(0,i-1)][j],st[i][j],st[i+1][j],st[Math.min(n,i+2)][j],t),[x,w,a,b,e]=[0,1,2,3,4].map(g);
  for(let q=0;q<N;q++){const u=q/N*2*PI,c=Math.cos(u),s=Math.sin(u),P=v=>Math.sign(v)*Math.abs(v)**(2/e);pos.push(x,(a+b)/2+(b-a)/2*P(s),Math.max(.01,w)*P(c))}}
 for(let k=0;k<K;k++)for(let q=0;q<N;q++){const a=k*N+q,b=k*N+(q+1)%N,c=a+N,d=b+N;ix.push(a,b,c,b,d,c)}
 for(const [k,f] of [[0,1],[K,0]]){const o=pos.length/3;let y=0;for(let q=0;q<N;q++)y+=pos[(k*N+q)*3+1]/N;pos.push(pos[k*N*3],y,0);for(let q=0;q<N;q++){const a=k*N+q,b=k*N+(q+1)%N;f?ix.push(o,b,a):ix.push(o,a,b)}}
 const up=st[n][0]>st[0][0];if(up)for(let i=0;i<ix.length;i+=3)[ix[i],ix[i+1]]=[ix[i+1],ix[i]];
 if(fx)for(let i=0;i<pos.length;i+=3){const y=fx(pos[i],pos[i+1],pos[i+2]);pos[i+1]=y}const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));G.setIndex(ix);G.computeVertexNormals();return G};
const fender=(R,w,a0,a1,h)=>{const A=64,B=22,TH=.035,BD=.042,pr=[];
 // профиль поперёк: купол, вертикальные борта, край завальцован в круглый кант
 const out=t=>{const u=Math.abs(t),k=Math.pow(u,2.6);return[Math.sign(t)*w*Math.min(1,Math.pow(Math.sin(Math.min(1,u*1.12)*PI/2),.92)),-h*(k*.62+Math.pow(u,9)*.9)]};
 const O=[];for(let j=0;j<=B;j++)O.push(out(j/B*2-1));const nrm=j=>{const a=O[Math.max(0,j-1)],b=O[Math.min(B,j+1)],x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y);return[-y/l,x/l]};
 for(let j=0;j<=B;j++)pr.push([...O[j],...nrm(j)]);const kant=(s)=>{const e=O[s>0?B:0],cx=e[0]-s*BD*.4,cy=e[1]-BD*.55,L=[];for(let q=0;q<=10;q++){const a=s>0?PI*.42-q/10*PI*1.35:PI*.58-PI*1.35+q/10*PI*1.35+0;L.push([cx+BD*Math.cos(a),cy+BD*Math.sin(a),Math.cos(a),Math.sin(a)])}return s>0?L:L.map((_,q)=>{const a=PI*1.93-q/10*PI*1.35;return[cx+BD*Math.cos(a),cy+BD*Math.sin(a),Math.cos(a),Math.sin(a)]})};
 pr.push(...kant(1));for(let j=B;j>=0;j--){const n=nrm(j);pr.push([O[j][0]-n[0]*TH,O[j][1]-n[1]*TH,-n[0],-n[1]])}pr.push(...kant(-1).slice(0));pr.push(pr[0].slice());
 const M_=pr.length,pos=[],nor=[],ix=[],sec=(i,out_)=>{const f=i/A,a=a0+(a1-a0)*f,d=Math.min(i,A-i)/A*(a1-a0)*R,e=Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,1-d/.55),2))),ws=.80+.20*e,dr=0;for(const q of pr){const rr=R+q[1]+dr;pos.push(rr*Math.cos(a),rr*Math.sin(a),q[0]*ws);nor.push(q[3]*Math.cos(a),q[3]*Math.sin(a),q[2])}};
 for(let i=0;i<=A;i++)sec(i);for(let i=0;i<A;i++)for(let j=0;j<M_-1;j++){const a=i*M_+j,c=a+M_;ix.push(a,c,a+1,a+1,c,c+1)}
 const L=[];{const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));G.setIndex(ix);L.push(G.toNonIndexed())}
 // торцы: такой же кант по дуге, он закрывает стык
 for(const i of [0,A]){const p=[];for(let j=0;j<=B;j++){const q=i*M_+j;p.push(V(pos[q*3]*(1-TH*.5/R),pos[q*3+1]*(1-TH*.5/R),pos[q*3+2]))}L.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p),50,BD,10).toNonIndexed())}
 const G=new THREE.BufferGeometry();for(const k of ['position','normal']){let n=0;L.forEach(q=>n+=q.attributes[k].array.length);const D=new Float32Array(n);let o=0;L.forEach(q=>{D.set(q.attributes[k].array,o);o+=q.attributes[k].array.length});G.setAttribute(k,new THREE.BufferAttribute(D,3))}return G};
// --- узлы: геометрия копится по материалам и сливается
const nodes=[],parts=[];
function node(parent,part){const n={g:new THREE.Group(),b:new Map(),part:part||parent.part};(parent.g||parent).add(n.g);nodes.push(n);
 n.a=(geo,m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{if(rx||ry||rz)geo.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx,ry,rz)));geo.translate(x,y,z);if(!n.b.has(m))n.b.set(m,[]);n.b.get(m).push(geo);return n};return n}
function part(parent,sys,name,desc,ev,shell){const p={name,sys,desc,ev:V(...ev),shell:!!shell,meshes:[]};const h=node(parent,p);p.h=h.g;const n=node(h,p);n.p=p;p.n=n;parts.push(p);return n}
function bake(){for(const n of nodes)for(const [m,gs] of n.b){let c=0;const L=gs.map(g=>{const q=g.index?g.toNonIndexed():g;c+=q.attributes.position.count;return q});
 const P=new Float32Array(c*3),N=new Float32Array(c*3),U=new Float32Array(c*2);let o=0;for(const g of L){P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);if(g.attributes.uv)U.set(g.attributes.uv.array,o*2);o+=g.attributes.position.count}
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));G.setAttribute('uv',new THREE.BufferAttribute(U,2));
 const k=new THREE.Mesh(G,m);k.castShadow=m!==mat.glass;k.receiveShadow=true;reg(k,n.part);n.g.add(k)}}
const reg=(k,p)=>{k.userData.part=p;k.userData.mat=k.material;p&&p.meshes.push(k)};
const root=new THREE.Group(),body=node(root);body.part=null;
const X={mat,parts,root,body:body.g,V};

// ================= РАМА =================
let n=part(body,'Рама','Рама','Двойная люлька из стальных труб. Держит мотор снизу и спереди, связывает рулевую колонку с осью маятника.',[0,0,0]);
n.a(rod(V(3.91,8.86),V(4.57,7.72),.36,28),mat.frame);
n.a(rod(V(3.9,8.88),V(3.86,8.95),.42,28),mat.steel).a(rod(V(4.58,7.7),V(4.62,7.63),.42,28),mat.steel);
n.a(pipe([V(4.1,8.45),V(1.2,7.75),V(-2.6,7.3)],.24),mat.frame);
for(const z of S2){n.a(pipe([V(4.3,8.15,z*.25),V(3.95,6.9,z*.95),V(3.0,2.05,z*.95),V(-1.9,2.0,z*.90),V(-2.55,3.2,z*.70),V(-2.6,5.4,z*.70),V(-2.6,7.25,z*.72)],.165),mat.frame);
 n.a(pipe([V(-2.0,7.4,z*.3),V(-2.9,7.05,z*1.15),V(-5.25,6.95,z*1.2)],.14),mat.frame);n.a(rod(V(-2.6,4.6,z*.84),V(-5.0,6.95,z*1.30),.12),mat.frame);
 n.a(rod(V(4.1,7.5,z*.6),V(2.6,8.05,z*.1),.1),mat.frame);
 n.a(ext(hull(-2.4,3.8,.42,-2.55,4.6,.2),.16),mat.frame,0,0,z*.72);n.a(cz(.2,.12,6),mat.steel,-2.4,3.8,z*1.62);
 n.a(cz(.18,.3),mat.frame,-5.0,6.95,z*1.35)}
for(const z of S2){const wd=(p,d,r)=>{const g=tor(r,.03,6,24),q=new THREE.Quaternion().setFromUnitVectors(V(0,0,1),d.clone().normalize());g.applyQuaternion(q);n.a(g,mat.frame,p.x,p.y,p.z)};wd(V(-5.0,6.95,z*1.30).lerp(V(-2.6,4.6,z*.84),.05),V(2.4,2.35,z*.46),.125);wd(V(-2.6,4.6,z*.84).lerp(V(-5.0,6.95,z*1.30),.07),V(2.4,2.35,z*.46),.125);wd(V(-2.6,5.6,z*.54),V(0,0,1),.125);wd(V(-1.9,2.0,z*.79),V(0,0,1),.105);wd(V(3.0,2.05,z*.79),V(0,0,1),.105);wd(V(-5,6.95,z*1.33),V(0,0,1),.19)}
n.a(rb(1.5,1.72,.06,.08,.02).rotateX(PI/2),mat.frame,-3.32,5.64,0);n.a(cz(.12,1.4),mat.frame,-2.6,5.6,0).a(cz(.1,1.9),mat.frame,-1.9,2.0,0).a(cz(.1,1.9),mat.frame,3.0,2.05,0).a(cz(.12,3.2),mat.steel,-2.4,3.8,0);
for(const z of S2){n.a(ext(shp([[1.7,2.1],[2.35,2.1],[2.3,2.5],[1.85,2.5]]),.1,.03),mat.frame,0,0,z*.84)}

// ================= ДВИГАТЕЛЬ =================
const C=V(.9,3.6),LEAN=.26,E=node(body),T=node(E);E.g.position.copy(C);T.g.rotation.z=-LEAN;
const tw=(x,y,z)=>V(C.x+x*Math.cos(LEAN)+y*Math.sin(LEAN),C.y-x*Math.sin(LEAN)+y*Math.cos(LEAN),z);
const SY='Двигатель',CZ=[-.42,.42];
n=part(E,SY,'Картер','Силовой корпус мотора из алюминия. Внутри вращаются коленвал и шестерни коробки, снизу собирается масло.',[0,-1.2,0],1);
CZ.forEach(z=>{const p=V(.98*Math.sin(LEAN)+.02,1.012,z);n.a(cyl(.37,.03,36),mat.soot,p.x,p.y,p.z).a(tor(.39,.03,8,40).rotateX(PI/2),mat.steel,p.x,p.y+.005,p.z)});
const cs=shp([[1.35,-.95],[1.5,.2],[1.25,1.0],[-.8,1.0],[-1.6,1.25],[-2.7,1.1],[-3.0,.4],[-2.75,-.85],[-1.5,-1.15],[1.0,-1.15]]);
{const h=(z0,z1,H,side)=>{const g=ext(H?ringS(cs,H):cs,z1-z0+.12,.12);return g},R=hull(-1.15,.2,.90,.62,-.02,.60),Lh=new THREE.Shape();Lh.absarc(0,0,.63,0,2*PI);
 // две половины: наружная фаска только с внешней стороны
 const half=(H,z0,z1)=>{const g=pot(cs,shp([[1.18,-.82],[1.33,.18],[1.10,.86],[-.82,.86],[-1.62,1.10],[-2.60,.97],[-2.85,.38],[-2.62,-.74],[-1.48,-1.01],[.94,-1.01]]),z0,z1,.12,z1-.13);
  // вырез окна: стенка выбрасывается, на её место встаёт кольцо
  const P=g.attributes.position,N=g.attributes.normal,p=[],n=[];for(let i=0;i<P.count;i+=3){const f=N.getZ(i),z=P.getZ(i);if(Math.abs(f)>.99&&(Math.abs(z-z1)<1e-3||Math.abs(z-z1+.13)<1e-3)&&Math.abs(P.getZ(i+1)-z)<1e-3&&Math.abs(P.getZ(i+2)-z)<1e-3)continue;for(let k=0;k<3;k++){p.push(P.getX(i+k),P.getY(i+k),P.getZ(i+k));n.push(N.getX(i+k),N.getY(i+k),N.getZ(i+k))}}
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(p,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(p.length/3*2),2));return G};
 const inset=shp([[1.23,-.85],[1.38,.19],[1.15,.89],[-.81,.89],[-1.61,1.13],[-2.62,1.0],[-2.88,.39],[-2.65,-.77],[-1.485,-1.04],[.96,-1.04]]);
 n.a(half(R,.14,1.09),mat.eng).a(ext(ringS(inset,R),.13,0),mat.eng,0,0,1.025);n.a(mirZ(half(Lh,-.14,.81)),mat.eng).a(ext(ringS(inset,Lh),.13,0),mat.eng,0,0,-.745);
 n.a(ext(inset,.05,0),mat.eng,0,0,.14);for(const z of [.14])for(const e of S2){for(const [x,y,q] of [[0,0,.30],[-1.15,.25,.24],[-2.4,.1,.24],[.783,-.04,.17]])n.a(holed(q,q*.60,.09,[]),mat.steel,x,y,z+e*.06).a(tor(q+.02,.03,8,30),mat.eng,x,y,z+e*.035).a(cz(q*.6,.02,24),mat.dark,x,y,z+e*.04);
  for(const [x,y,l,a] of [[-.58,.12,.62,.2],[-1.78,.17,.72,.12],[.40,-.5,.55,.9],[-.5,-.62,.6,-.7],[-1.7,-.55,.7,.5],[-2.0,.68,.5,1.2],[.2,.55,.45,1.4]])n.a(rb(l,.05,.12,.02,.015),mat.eng,x,y,z+e*.07,0,0,a)}}
n.a(rb(2.5,.012,1.02,.004,.002),mat.soot,-.5,-1.153,.05);
for(let i=0;i<9;i++)n.a(box(.05,1.5,.05),mat.eng,1.47-.02*Math.abs(i-4)*.2,-.3,-.65+i*.2);
n.a(ext(ringS(rr(4.44,1.97,.10),rr(4.20,1.74,.06)),.13,.02).rotateX(PI/2),mat.eng,-.74,-.05,.155).a(ext(ringS(rr(4.46,1.985,.10),rr(4.22,1.76,.06)),.022,0).rotateX(PI/2),mat.dark,-.74,-.05,.155);[-2.6,-1.6,-.6,.5,1.2].forEach(x=>S2.forEach(z=>(x<-2&&z<0)||n.a(cyl(.115,.24,20),mat.eng,x,-.05,.14+z*1.0).a(cyl(.075,.09,6),mat.steel,x,.10,.14+z*1.0).a(cyl(.10,.02,18),mat.steel,x,.075,.14+z*1.0)));
// литые рёбра, заглушки каналов, площадка с номером, крышка сапуна
for(const [x,y,h] of [[-1.12,.62,.62],[-1.36,.66,.56],[-1.60,.74,.50],[-1.84,.80,.44]])n.a(rb(.05,h,.10,.02,.015),mat.eng,x,y,-.83);for(let i=0;i<4;i++)n.a(rb(.05,.62,.10,.02,.015),mat.eng,-1.05-i*.24,-.62,-.83);
n.a(rb(1.0,.05,.10,.02,.015),mat.eng,-1.42,-.32,-.83);for(const [x,y] of [[-1.80,-.90],[1.05,-.72]])n.a(cz(.13,.06,24),mat.eng,x,y,-.84).a(cz(.08,.05,6),mat.steel,x,y,-.89);
n.a(rb(.62,.17,.05,.03,.012),mat.fin,-2.42,.72,-.825).a(decal(14,.54,.27,2).rotateY(PI),mat.decD,-2.42,.72,-.8515);
{const L=.135,a=[-2.15,1.205];n.a(rb(.72,.62,.07,.10,.02).rotateX(PI/2),mat.eng,a[0],a[1],.10,0,0,L);S2.forEach(x=>S2.forEach(z=>n.a(cyl(.045,.05,6),mat.steel,a[0]+x*.28,a[1]+.05+x*.28*L,.10+z*.23)));n.a(cyl(.10,.10,20),mat.eng,a[0],a[1]+.07,.10).a(tube([V(a[0],1.30,.10),V(a[0]-.02,1.50,.10),V(a[0]-.22,1.72,.06),V(a[0]-.26,2.06,.02)],.062,30),mat.rubber).a(tor(.066,.014,8,24).rotateX(PI/2),mat.steel,a[0],1.36,.10)}
for(let i=0;i<6;i++)n.a(rb(.06,.05,1.5,.02,.012),mat.eng,1.27-i*.045,.97-.0*i,.14);
n=part(E,SY,'Поддон масла','Хранит моторное масло. Внизу пробка для слива, сбоку смотровое окно уровня.',[0,-3,0],1);
n.a(pot(rr(3.0,1.36,.16),rr(2.84,1.20,.12),0,.55,.08,.49).rotateX(PI/2),mat.eng,-.5,-1.045,.03);for(let i=0;i<4;i++)n.a(rb(.035,.05,1.14,.01,.006),mat.eng,-1.35+i*.56,-1.52,.03);for(let i=0;i<8;i++)n.a(box(2.6,.06,.04),mat.eng,-.5,-1.5+i*.05,.705);n.a(cyl(.19,.05,24),mat.eng,-.9,-1.60,.1).a(cyl(.15,.02,24),mat.copper,-.9,-1.63,.1).a(cyl(.13,.1,6),mat.steel,-.9,-1.68,.1);for(const x of [-1.85,-1.2,-.5,.2,.85])S2.forEach(z=>n.a(cyl(.07,.10,18),mat.eng,x,-1.09,.03+z*.655).a(cyl(.045,.04,6),mat.steel,x,-1.155,.03+z*.70));
n=part(E,SY,'Масляный фильтр','Очищает масло от металлической пыли. Меняется вместе с маслом.',[3.2,-1.6,0]);
n.a(cz(.33,.50).rotateY(PI/2),mat.black,1.69,-.45,-.15);n.a(tor(.32,.03,8,30).rotateY(PI/2),mat.steel,1.93,-.45,-.15);for(let i=0;i<14;i++){const a=i*PI/7;n.a(box(.16,.022,.05),mat.black,1.86,-.45+.325*Math.sin(a),-.15+.325*Math.cos(a),a,0,0)}n.a(cz(.09,.06,6).rotateY(PI/2),mat.steel,1.965,-.45,-.15);
n=part(E,SY,'Крышка сцепления','Правая крышка мотора. Закрывает корзину сцепления и моторную передачу.',[0,0,4.2],1);
{const O=(a,b)=>hull(-1.15,.2,a,.62,-.02,b);n.a(pot(O(1.0,.70),O(.905,.605),1.07,1.47,.12,1.445),mat.eng).a(ext(O(.72,.44),.12,.05),mat.fin,0,0,1.48).a(ext(ringS(O(1.035,.735),O(.905,.605)),.07,0),mat.eng,0,0,1.107);
// изнутри: рёбра жёсткости, опоры валов, прокладка по кромке
n.a(ext(ringS(O(1.0,.70),O(.93,.63)),.012,0),mat.seal,0,0,1.066);for(let i=0;i<8;i++){const a=i*PI/4+.3;n.a(rb(.42,.03,.05,.01,.008),mat.eng,-1.15+.62*Math.cos(a),.2+.62*Math.sin(a),1.425,0,0,a)}n.a(holed(.24,.15,.06,[]),mat.steel,-1.15,.25,1.42).a(tor(.27,.03,8,30),mat.eng,-1.15,.25,1.43);for(const [x,y] of [[0,0],[.783,-.04]])n.a(holed(.17,.09,.08,[]),mat.steel,x,y,1.41).a(tor(.19,.025,8,26),mat.eng,x,y,1.43);
n.a(tor(.5,.025,8,40),mat.dark,-1.15,.2,1.54).a(cz(.30,.06,36),mat.eng,-1.15,.2,1.56).a(tor(.26,.02,8,36),mat.dark,-1.15,.2,1.585);for(let i=0;i<10;i++){const a=i*PI/5+.2;n.a(rb(.15,.035,.05,.014,.01),mat.fin,-1.15+.39*Math.cos(a),.2+.39*Math.sin(a),1.548,0,0,a)}
n.a(decal(8,.80,.40,2),mat.decD,-.12,.16,1.5415);
// заливная пробка и глазок уровня масла
n.a(cz(.155,.10,32),mat.black,.74,.10,1.55).a(rb(.25,.06,.07,.025,.015),mat.black,.74,.10,1.62,0,0,.6);n.a(cz(.125,.05,32),mat.steel,.56,-.24,1.545).a(cz(.10,.012,32),mat.fluid,.56,-.24,1.572).a(tor(.105,.016,8,30),mat.steel,.56,-.24,1.572);
const W=O(.955,.655).getSpacedPoints(12);for(let i=0;i<12;i++){const c=W[i];n.a(cz(.105,.34,20),mat.eng,c.x+0,c.y,1.255).a(cz(.09,.018,18),mat.steel,c.x,c.y,1.43).a(bolt(.06,.08),mat.steel,c.x,c.y,1.465)}}
n=part(E,SY,'Крышка генератора','Левая крышка мотора. Под ней генератор, который питает бортовую сеть.',[0,0,-3.8],1);
n.a(crease(lathe([[0,-1.32],[.72,-1.32],[.80,-1.235],[.84,-1.22],[.86,-1.19],[.86,-.81],[.735,-.81],[.735,-1.17],[.70,-1.20],[0,-1.20]],64)).rotateX(PI/2),mat.eng).a(ext(ringS((()=>{const q=new THREE.Shape();q.absarc(0,0,.86,0,2*PI);return q})(),(()=>{const q=new THREE.Shape();q.absarc(0,0,.79,0,2*PI);return q})()),.012,0),mat.seal,0,0,-.806).a(tor(.20,.04,8,30),mat.eng,0,0,-1.195);for(let i=0;i<6;i++){const a=i*PI/3;n.a(rb(.42,.035,.04,.012,.008),mat.eng,.46*Math.cos(a),.46*Math.sin(a),-1.185,0,0,a)}n.a(cz(.5,.05,40),mat.fin,0,0,-1.33);n.a(cz(.12,.06,6),mat.steel,0,0,-1.37);n.a(tor(.52,.02,8,44),mat.dark,0,0,-1.33).a(decal(10,.44,.22,2).rotateY(PI),mat.decD,0,.27,-1.3565).a(decal(12,.44,.22,2).rotateY(PI),mat.decD,0,-.27,-1.3565);for(let i=0;i<16;i++){const a=(i+.5)*PI/8;n.a(rb(.17,.035,.05,.014,.01),mat.eng,.635*Math.cos(a),.635*Math.sin(a),-1.325,0,0,a)}n.a(cz(.11,.09,20),mat.rubber,-.62,-.62,-.93).a(tube([V(-.62,-.62,-.96),V(-.80,-.70,-1.0),V(-1.05,-.45,-.93),V(-1.18,.05,-.90)],.04,24),mat.black);
for(let i=0;i<8;i++)n.a(cz(.11,.40,20),mat.eng,.80*Math.cos(i*PI/4),.80*Math.sin(i*PI/4),-1.05).a(cz(.09,.018,18),mat.steel,.80*Math.cos(i*PI/4),.80*Math.sin(i*PI/4),-1.255).a(bolt(.06,.08),mat.steel,.80*Math.cos(i*PI/4),.80*Math.sin(i*PI/4),-1.29);
n=part(E,SY,'Генератор','Ротор с магнитами крутится вокруг медных катушек и вырабатывает ток для зажигания, света и зарядки.',[0,0,-2.6]);
X.rotor=node(n);X.rotor.a(tor(.6,.07,10,44),mat.steel,0,0,-.98).a(holed(.66,.13,.05,[[.40,6,.105]]),mat.dark,0,0,-.88).a(holed(.22,.13,.12,[]),mat.steel,0,0,-.90);
for(let i=0;i<12;i++){const a=i*PI/6;n.a(rb(.24,.12,.16,.03,.02),mat.copper,.4*Math.cos(a),.4*Math.sin(a),-1.03,0,0,a)}
n=part(T,SY,'Блок цилиндров','Два цилиндра в ряд, рабочий объём около 500 см³. Вокруг гильз проходит охлаждающая жидкость, рёбра добавляют площадь охлаждения.',[1.2,3.2,0],1);
const bore=(w,d,h,R,b)=>{const s=rr(w,d,R);CZ.forEach(z=>{const p=new THREE.Path();p.absarc(0,-(z-.1),.355,0,2*PI,true);s.holes.push(p)});return ext(s,h,b).rotateX(-PI/2)};
n.a(bore(1.5,2.0,1.35,.18,.03),mat.eng,0,1.55,.1);for(let i=0;i<7;i++)n.a(bore(1.78,2.24,.06,.1,.012),mat.fin,0,1.05+i*.17,.1);
n.a(rb(1.0,.012,.13,.004,.002),mat.soot,0,2.228,.98).a(rb(.8,.012,.13,.004,.002),mat.soot,0,.872,.98);
// колодец цепи, фланец, натяжитель
n.a(rb(.98,1.30,.10,.14,.03),mat.eng,0,1.55,1.215).a(bore(1.66,2.12,.09,.14,.02),mat.eng,0,.925,.1);for(const [x,z] of [[-.74,-.86],[.74,-.86],[-.74,1.06],[.74,1.06]])n.a(cyl(.055,.07,6),mat.steel,x,1.00,z);
n.a(rb(.09,.30,.30,.06,.02),mat.eng,-.92,1.55,.72).a(cz(.075,.12,6).rotateY(PI/2),mat.steel,-1.0,1.55,.72);S2.forEach(q=>n.a(cz(.035,.05,6).rotateY(PI/2),mat.steel,-.985,1.55+q*.11,.72+q*.10));
CZ.forEach(z=>n.a(new THREE.CylinderGeometry(.352,.352,1.36,40,1,true),mat.liner,0,1.55,z));
X.stub=node(n);X.stub.a(holed(.2,.12,.18,[]),mat.steel,0,1.0,0).a(rb(.15,1.1,.12,.05,.02),mat.steel,0,.42,0,0,0,.12).a(rb(.13,.3,.1,.03,.02),mat.dark,.12,-.12,0,0,0,-.7);X.stub.g.position.set(.10,1.22,.62);X.stub.g.rotation.set(1.2,0,-.25);X.stub.g.visible=false;
n=part(T,SY,'Прокладка головки','Уплотняет стык блока и головки: держит давление сгорания и не пускает антифриз в цилиндры.',[1.5,4.3,0]);
{const s=rr(1.55,2.1,.15);CZ.forEach(z=>{const h=new THREE.Path();h.absarc(0,z-.1,.36,0,2*PI,true);s.holes.push(h)});n.a(ext(s,.05,0),mat.copper,0,2.22,.1,PI/2)}
n=part(T,SY,'Головка блока','Здесь каналы впуска и выпуска, камеры сгорания и восемь клапанов.',[2,5.6,0],1);
n.a(mirZ(pot(rr(1.55,2.1,.16),rr(1.38,1.93,.12),-.45,.45,.05,.07)).rotateX(-PI/2),mat.eng,0,2.7,.1);for(const z of [-.78,0,.80])for(const x of S2)n.a(rb(.34,.42,.09,.03,.015),mat.eng,x*.38,3.02,z).a(cz(.095,.10,24),mat.dark,x*.38,3.245,z);CZ.forEach(z=>{n.a(cyl(.14,.42,28),mat.eng,0,2.98,z).a(cyl(.105,.01,24),mat.soot,0,3.192,z);for(const x of S2)for(const d of S2)n.a(tor(.11,.018,8,24).rotateX(PI/2),mat.steel,x*.18,2.236,z+d*.18)});n.a(rb(1.0,.012,.13,.004,.002),mat.soot,0,2.775,.98);for(let i=0;i<4;i++)n.a(rb(1.74,.05,2.24,.024,.01),mat.fin,0,2.4+i*.17,.1);
for(const z of CZ){n.a(cz(.27,.3).rotateY(PI/2),mat.eng,.85,2.65,z).a(cz(.27,.35).rotateY(PI/2),mat.eng,-.88,2.8,z);}
for(const z of CZ){n.a(cyl(.33,.02,32),mat.soot,0,2.245,z).a(cz(.19,.02,24).rotateY(PI/2),mat.soot,1.005,2.65,z).a(cz(.19,.02,24).rotateY(PI/2),mat.soot,-1.06,2.8,z)}
n.a(rb(.98,.80,.09,.14,.03),mat.eng,0,2.70,1.215);for(const q of S2)n.a(cz(.06,.05,6),mat.steel,q*.36,2.42,1.275).a(cz(.06,.05,6),mat.steel,q*.36,2.98,1.275);
n.a(cz(.08,.10,6),mat.gold,.42,2.95,-.99).a(cz(.05,.12,16),mat.black,.42,2.95,-1.08); // датчик температуры
n=part(T,SY,'Клапанная крышка','Закрывает распредвалы сверху и удерживает масло в головке.',[2.6,8.4,0],1);
n.a(pot(rr(1.5,2.05,.2),rr(1.42,1.97,.17),0,.50,.12,.465).rotateX(-PI/2),mat.eng,0,3.17,.1).a(rb(.5,.1,1.7,.04,.03),mat.fin,0,3.69,.1);S2.forEach(x=>S2.forEach(z=>n.a(cyl(.135,.06,24),mat.eng,x*.55,3.665,.1+z*.8).a(cyl(.115,.03,22),mat.rubber,x*.55,3.705,.1+z*.8).a(cyl(.08,.07,6),mat.steel,x*.55,3.745,.1+z*.8)));n.a(ext(ringS(rr(1.53,2.08,.2),rr(1.42,1.97,.17)),.035,0).rotateX(PI/2),mat.rubber,0,3.172,.1);S2.forEach(x=>S2.forEach(e=>n.a(cz(.23,.05,32),mat.fin,x*.38,3.40,.1+e*1.045).a(cz(.07,.04,6),mat.steel,x*.38,3.40,.1+e*1.08)));
for(let i=0;i<5;i++)S2.forEach(x=>n.a(box(.04,.05,1.5),mat.eng,x*(.38+i*.0),3.68,.1));
n=part(T,SY,'Распредвалы','Два вала с кулачками. Крутятся вдвое медленнее коленвала и открывают клапаны.',[2.3,7.2,0]);
X.cams=S2.map(s=>{const c=node(n);c.g.position.set(s*.38,3.33,0);c.a(cz(.09,2.0,20),mat.steel,0,0,.1).a(gearG(.29,28,.07,.08,.035),mat.gold,0,0,.98);CZ.forEach((z,k)=>S2.forEach(d=>{const a=k?PI*.75:0;c.a(ext(hull(0,0,.13,0,-.15,.06),.12,.01),mat.dark,0,0,z+d*.18,0,0,a)}));return c.g});
X.E=E.g;X.T=T.g;n=part(T,SY,'Цепь ГРМ','Связывает коленвал с распредвалами, чтобы клапаны открывались в нужный момент.',[2.3,3.5,3]);
{const cv=new THREE.CatmullRomCurve3([V(.19,.0,.98),V(.27,1.2,.98),V(.60,2.9,.98),V(.665,3.33,.98),V(.38,3.61,.98),V(-.38,3.61,.98),V(-.665,3.33,.98),V(-.60,2.9,.98),V(-.27,1.2,.98),V(-.19,.0,.98),V(0,-.2,.98)],true,'catmullrom',.4);X.tcv=cv;X.tcp=cv.getSpacedPoints(400);X.TN=92;
 const lk=mergeSimple([box(.10,.045,.018).translate(0,0,.035),box(.10,.045,.018).translate(0,0,-.035),cz(.02,.09,8).translate(.05,0,0)]);X.tch=new THREE.InstancedMesh(lk,mat.steel,X.TN);X.tch.frustumCulled=false;reg(X.tch,n.p);n.g.add(X.tch);
 n.a(tube([V(.33,.5,.98),V(.40,1.5,.98),V(.655,2.7,.98)],.035,30),mat.gold).a(tube([V(-.36,.4,.98),V(-.42,1.5,.98),V(-.66,2.7,.98)],.035,30),mat.gold)}
n=part(T,SY,'Клапаны','По два впускных и два выпускных на цилиндр. Впускают смесь и выпускают газы, назад их возвращают пружины.',[2.2,6.6,0]);
X.valves=[];CZ.forEach((z,k)=>S2.forEach(s=>S2.forEach(d=>{const v=node(n),r=-s*.2;v.g.position.set(s*.2,2.35,z+d*.18);v.g.rotation.z=r;v.a(cyl(.15,.04,24,.05),mat.steel,0,0,0).a(cyl(.03,.85,10),mat.steel,0,.42,0).a(cyl(.1,.05,16),mat.dark,0,.84,0);const f=node(n);f.g.position.copy(v.g.position);f.g.rotation.z=r;f.a(spring(.085,.016,.4,5),s>0?mat.copper:mat.steel,0,.42,0);X.valves.push({g:v.g,b:v.g.position.clone(),r,s,k})})));
n=part(T,SY,'Свечи зажигания','Искра поджигает сжатую смесь. В рентгене видно вспышку в момент рабочего хода.',[1.2,9.6,0]);
CZ.forEach(z=>n.a(cyl(.05,.3,12),mat.steel,0,2.42,z).a(cyl(.1,.14,6),mat.steel,0,2.62,z).a(cyl(.06,.4,14),mat.plate,0,2.88,z));
n=part(T,'Электрика','Катушки зажигания','Поднимают 12 В до десятков тысяч вольт для искры. Сидят прямо на свечах.',[.2,11,0]);
CZ.forEach(z=>n.a(cyl(.09,.75,16),mat.black,0,3.4,z).a(rb(.35,.2,.3,.05,.03),mat.black,0,3.86,z).a(box(.14,.12,.12),mat.blue,-.22,3.86,z));
n=part(T,SY,'Поршни','Давление газов толкает их вниз. Ходят в противофазе: один поднимается, другой опускается.',[1.6,3.9,0]);
X.pist=CZ.map(z=>{const p=node(n);p.a(crease(lathe([[0,.27],[.27,.27],[.295,.24],[.30,-.07],[.335,-.07],[.335,.335],[.322,.35],[0,.35]],44)),mat.alu,0,0,z);for(const q of S2)p.a(cz(.13,.12,24),mat.alu,0,0,z+q*.235);[.2,.26,.31].forEach(y=>p.a(tor(.333,.014,6,40).rotateX(PI/2),mat.dark,0,y,z));p.a(cz(.08,.5),mat.steel,0,0,z);return p.g});
n=part(T,SY,'Шатуны','Превращают движение поршня вверх-вниз во вращение коленвала.',[3.0,1.6,0]);
X.rods=CZ.map(z=>{const p=node(n);p.a(holed(.2,.12,.18,[]),mat.steel,0,0,z).a(holed(.14,.08,.18,[]),mat.steel,0,1.45,z).a(rb(.15,1.15,.05,.03,.012),mat.steel,0,.76,z).a(rb(.05,1.15,.13,.02,.01),mat.steel,.055,.76,z).a(rb(.05,1.15,.13,.02,.01),mat.steel,-.055,.76,z).a(holed(.135,.12,.19,[]),mat.copper,0,0,z);for(const x of S2)p.a(cyl(.035,.34,8),mat.dark,x*.18,-.02,z).a(cyl(.055,.07,6),mat.steel,x*.18,-.2,z);return p.g});
// обломки для поломки «шатун»: верхняя половина висит на поршне, на шейке осталась только крышка, в поддоне стружка
{const z=CZ[1];X.rodUp=node(n);X.rodUp.a(holed(.14,.08,.18,[]),mat.steel,0,0,z).a(rb(.15,.42,.05,.03,.012),mat.steel,0,-.33,z).a(rb(.05,.36,.13,.02,.01),mat.steel,.055,-.30,z).a(rb(.05,.46,.13,.02,.01),mat.steel,-.055,-.35,z).a(rb(.05,.14,.1,.02,.01),mat.steel,-.03,-.60,z,0,0,.5);X.rodUp.g.visible=false;
 X.rodCap=node(n);X.rodCap.a(tor(.16,.045,8,20,PI*.9),mat.steel,0,0,z,0,0,PI*1.05).a(cyl(.055,.07,6),mat.steel,.18,-.2,z);X.rodCap.g.visible=false;
 X.chips=node(n);let sd=7;const rq=()=>(sd=(sd*16807)%2147483647)/2147483647;for(let i=0;i<22;i++){const x=-1.7+2.4*rq(),y=-1.50+.05*rq(),r=.035+.06*rq();X.chips.a(new THREE.DodecahedronGeometry(r,0).scale(1.5,.6,1),i%3?mat.steel:mat.alu,x*Math.cos(LEAN)-y*Math.sin(LEAN),x*Math.sin(LEAN)+y*Math.cos(LEAN),-.45+1.1*rq(),rq()*3,rq()*3,rq()*3)}X.chips.g.visible=false;
 // куски оборванного шатуна: летят наружу при поломке и лежат по порядку на разборе. [узел, x, y, z, поворот, полуразмеры]
 const F=(x,y,dz,a,e,f)=>{const q=node(n);f(q);q.g.visible=false;return{n:q,g:q.g,x,y,z:z+1.35+dz,a,e}};X.rodF=[
 F(.02,1.22,0,.10,V(.16,.5,.1),q=>q.a(holed(.14,.08,.18,[]),mat.alu,0,.36,0).a(rb(.15,.50,.05,.03,.012),mat.alu,0,.0,0).a(rb(.05,.44,.13,.02,.01),mat.alu,.055,.03,0).a(rb(.05,.54,.13,.02,.01),mat.alu,-.055,-.02,0).a(rb(.05,.16,.1,.02,.01),mat.alu,-.02,-.29,0,0,0,.55)),
 F(-.06,.36,0,-.30,V(.24,.4,.1),q=>q.a(rb(.14,.40,.05,.03,.012),mat.alu,.02,.20,0,0,0,-.14).a(rb(.05,.44,.13,.02,.01),mat.alu,.075,.20,0,0,0,-.14).a(rb(.05,.34,.13,.02,.01),mat.alu,-.03,.16,0,0,0,-.14).a(ext((()=>{const h=new THREE.Shape();h.absarc(0,0,.21,0,PI,false);h.absarc(0,0,.135,PI,0,true);return h})(),.18,.014),mat.alu,0,-.18,0).a(rb(.10,.10,.18,.02,.012),mat.alu,.19,-.14,0).a(rb(.10,.10,.18,.02,.012),mat.alu,-.19,-.14,0)),
 F(.10,-.22,0,.42,V(.24,.13,.1),q=>q.a(ext((()=>{const h=new THREE.Shape();h.absarc(0,0,.21,PI,2*PI,false);h.absarc(0,0,.135,2*PI,PI,true);return h})(),.18,.014),mat.alu,0,.08,0).a(rb(.10,.12,.18,.02,.012),mat.alu,.19,.03,0).a(rb(.10,.12,.18,.02,.012),mat.alu,-.19,.03,0)),
 F(.50,.10,.05,.9,V(.15,.08,.1),q=>q.a(ext((()=>{const h=new THREE.Shape();h.absarc(0,0,.137,PI,2*PI,false);h.absarc(0,0,.118,2*PI,PI,true);return h})(),.18,.004),mat.copper,0,.06,0)),
 F(-.48,.02,.05,.5,V(.055,.2,.055),q=>q.a(cyl(.035,.34,14),mat.steel,0,.02,0).a(cyl(.06,.07,6),mat.alu,0,-.17,0)),
 F(.46,-.42,-.05,-.7,V(.055,.12,.055),q=>q.a(cyl(.035,.17,14),mat.steel,0,.02,0).a(cyl(.06,.07,6),mat.alu,0,-.09,0)),
 F(.30,.80,0,.4,V(.07,.05,.05),q=>q.a(new THREE.DodecahedronGeometry(.065,0).scale(1.6,.6,1),mat.alu)),F(-.28,.74,.08,1.2,V(.06,.04,.05),q=>q.a(new THREE.DodecahedronGeometry(.05,0).scale(1.4,.7,1),mat.alu)),F(.20,.62,-.1,2.1,V(.05,.04,.04),q=>q.a(new THREE.DodecahedronGeometry(.042,0).scale(1.5,.7,1),mat.alu))]}
n=part(T,SY,'Коленчатый вал','Собирает усилие обоих поршней и передаёт его на сцепление. Шатунные шейки разведены на 180°.',[3.4,.2,0]);
X.crank=node(n);X.crank.a(cz(.17,2.3,24),mat.steel,0,0,.05).a(gearG(.427,26,.14,.1),mat.steel,0,0,1.14);
X.crank.a(gearG(.18,14,.07,.05,.04),mat.gold,0,0,.98);[-.8,0,.8].forEach(z=>n.a(holed(.27,.175,.13,[]),mat.copper,0,0,z).a(holed(.33,.27,.10,[]),mat.steel,0,0,z));
CZ.forEach((z,k)=>{const s=k?-1:1;X.crank.a(cz(.12,.34),mat.steel,0,s*.334,z);S2.forEach(d=>X.crank.a(ext(hull(0,-s*.12,.46,0,s*.36,.2),.1,.02),mat.dark,0,0,z+d*.2))});
X.spark=CZ.map(z=>{const m=new THREE.Mesh(sph(.24,14,10),new THREE.MeshBasicMaterial({color:0xffa53a,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}));m.position.set(0,2.2,z);m.scale.y=.5;m.raycast=()=>{};T.g.add(m);return m});
n=part(E,SY,'Балансирный вал','Грузик крутится навстречу коленвалу с той же скоростью и гасит вибрацию поршней.',[4.2,.9,0]);
X.bal=node(n);X.bal.g.position.set(.783,-.04,0);X.bal.a(cz(.07,2.1,16),mat.steel,0,0,.1).a(gearG(.427,26,.12,.12),mat.steel,0,0,1.14);for(const z of [-.42,.42])X.bal.a(ext((()=>{const q=new THREE.Shape();q.absarc(0,0,.19,-.3,PI+.3);q.closePath();return q})(),.26,.01),mat.dark,0,0,z);
n=part(E,SY,'Масляный насос','Засасывает масло через сетку в поддоне и гонит его под давлением через фильтр к валам.',[.6,-2.6,2.2]);
X.pump=node(n);X.pump.g.position.set(-.12,-.98,.66);X.pump.a(gearG(.17,9,.14,.05,.05),mat.gold);X.pum2=node(n);X.pum2.g.position.set(.2,-.98,.66);X.pum2.a(gearG(.17,9,.14,.05,.05),mat.steel);n.a(tubeO([V(-.5,-1.44,.1),V(-.47,-1.2,.2),V(-.34,-1.02,.45),V(-.24,-.98,.60)],.055,30),mat.steel).a(rb(.62,.42,.05,.12,.02),mat.alu,.04,-.98,.56).a(cyl(.24,.05,28),mat.dark,-.5,-1.46,.1).a(cyl(.22,.02,28),mat.gold,-.5,-1.49,.1);
n=part(E,SY,'Барабан и вилки переключения','Лапка поворачивает барабан. Пальцы вилок идут по его кривым пазам и сдвигают муфты вдоль вала.',[-2.0,3.0,1.2]);
{const DC=V(-1.72,1.12),ST=50*PI/180,RL_=V(-2.02,1.13),TZ=[-.50,0,.50];
 // ход вилки по положению барабана: 1, N, 2, 3, 4, 5, 6. Сначала муфта выходит, потом входит следующая
 const key=[[-1,0,1,0,0,0,0],[0,0,0,-1,1,0,0],[0,0,0,0,0,-1,1]];X.fk=(i,p)=>{p=Math.max(0,Math.min(6,p));const a=Math.min(5,p|0),f=p-a,e=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};return .052*(key[i][a]*(1-e(f/.45))+key[i][a+1]*e((f-.55)/.45))};X.dst=ST;
 X.drum=node(n);X.drum.g.position.copy(DC);X.drum.a(cz(.105,1.6,30),mat.alu,0,0,0).a(cz(.045,1.9),mat.steel,0,0,.02);
 TZ.forEach((z,i)=>{const p=[];for(let k=0;k<=110;k++){const q=-.25+6.5*k/110,A=PI+q*ST;p.push(V(.105*Math.cos(A),.105*Math.sin(A),z+X.fk(i,q)))}X.drum.a(tube(p,.02,150),mat.black)});
 X.drum.a(holed(.15,.045,.05,[]),mat.steel,0,0,.87);for(let k=0;k<7;k++){const A=PI/2+k*ST;X.drum.a(cz(.018,.09,8),mat.gold,.115*Math.cos(A),.115*Math.sin(A),.92)}
 n.a(cz(.035,1.7,14),mat.steel,RL_.x,RL_.y,0);
 X.forks=TZ.map((z,i)=>{const f=node(n);f.g.position.set(0,0,z);const c=V(-2.4,.1),d=Math.atan2(RL_.y-c.y,RL_.x-c.x),R=.285;f.a(cz(.065,.15,18),mat.gold,RL_.x,RL_.y,0).a(rod(V(RL_.x,RL_.y),V(DC.x-.09,DC.y),.022),mat.steel).a(rod(V(RL_.x,RL_.y-.03),V(c.x+R*Math.cos(d),c.y+R*Math.sin(d)),.042),mat.gold).a(tor(R,.03,8,28,PI*1.05),mat.gold,c.x,c.y,0,0,0,d-PI*.525);return f.g})}
n=part(E,SY,'Сцепление','Пакет дисков в масле. Разъединяет мотор и коробку, чтобы трогаться и переключать передачи.',[0,0,3]);
X.clutch=node(n);X.clutch.g.position.set(-1.15,.25,0);X.clutch.a(gearG(.82,52,.14,.2),mat.steel,0,0,1.14).a(holed(.62,.5,.21,[]),mat.alu,0,0,1.285);for(let i=0;i<8;i++)X.clutch.a(rb(.05,.14,.21,.02,.01),mat.dark,.6*Math.cos(i*PI/4),.6*Math.sin(i*PI/4),1.29,0,0,i*PI/4-PI/2);
X.hub=node(n);X.hub.g.position.set(-1.15,.25,0);for(let i=0;i<5;i++)X.hub.a(cz(.5,.025,36),i%2?mat.copper:mat.steel,0,0,1.215+i*.036);for(let i=0;i<5;i++)X.hub.a(cz(.08,.05,14),mat.gold,.30*Math.cos(i*1.257),.30*Math.sin(i*1.257),1.385);
n=part(E,SY,'Коробка передач','Шесть пар шестерён, все постоянно в зацеплении. На выходном валу они крутятся вхолостую, пока муфта не сцепит одну из них с валом.',[-3.4,-1.4,0]);
X.gA=node(n);X.gB=node(n);X.gA.g.position.set(-1.15,.25,0);X.gB.g.position.set(-2.4,.1,0);
X.gA.a(cz(.13,1.9),mat.steel,0,0,.2);X.gB.a(cz(.11,1.95),mat.steel,0,0,-.05);for(let i=0;i<8;i++)X.gB.a(box(.03,.03,1.3),mat.dark,.115*Math.cos(i*PI/4),.115*Math.sin(i*PI/4),0,0,0,i*PI/4);
X.GZ=[[13,42,-.66],[18,38,-.34],[21,34,-.16],[24,31,.16],[26,30,.34],[28,28,.66]].map(([a,b,z])=>({a,b,z,ra:1.259*a/(a+b),rb:1.259*b/(a+b)}));
X.gF=X.GZ.map((g,i)=>{const m=i%2?mat.alu:mat.steel;X.gA.a(gearG(g.ra+.035,g.a,.13,.12),m,0,0,g.z);const f=node(n);f.g.position.set(-2.4,.1,g.z);const s=i%2?-1:1;f.a(gearG(g.rb+.035,g.b,.13,.125),m).a(holed(g.rb*.84,g.rb*.62,.145,[]),mat.dark).a(holed(.24,.125,.03,[]),mat.copper,0,0,s*.07);for(let k=0;k<6;k++)f.a(box(.055,.05,.05),mat.steel,.2*Math.cos(k*PI/3),.2*Math.sin(k*PI/3),s*.09,0,0,k*PI/3);return f.g});
X.dog=[-.5,0,.5].map(z=>{const d=node(n);d.g.position.set(-2.4,.1,z);d.a(holed(.27,.12,.07,[]),mat.gold).a(holed(.255,.12,.085,[]),mat.gold);for(let k=0;k<6;k++)d.a(box(.055,.05,.13),mat.gold,.2*Math.cos((k+.5)*PI/3),.2*Math.sin((k+.5)*PI/3),0,0,0,(k+.5)*PI/3);return d.g});
n=part(E,'Электрика','Стартер','Электромотор, который раскручивает коленвал при пуске.',[-1.5,2.2,-2]);
n.a(cz(.255,.86,40),mat.black,-1.35,1.52,-.05).a(cz(.268,.13,40),mat.alu,-1.35,1.52,-.50).a(cz(.268,.14,40),mat.alu,-1.35,1.52,.40).a(cz(.19,.12,32),mat.alu,-1.35,1.52,.52).a(cz(.12,.10,28),mat.steel,-1.35,1.52,.62).a(cz(.16,.05,30),mat.alu,-1.35,1.52,-.58);
for(let i=0;i<3;i++){const a=.5+i*2.094,x=-1.35+.272*Math.cos(a),y=1.52+.272*Math.sin(a);n.a(cz(.022,.92,10),mat.steel,x,y,-.05).a(cz(.045,.05,6),mat.steel,x,y,-.58)}
for(const q of S2)n.a(rb(.20,.13,.10,.05,.015),mat.alu,-1.35+q*.30,1.40,.42).a(cz(.045,.05,6),mat.steel,-1.35+q*.33,1.40,.50);
n.a(cyl(.075,.07,20),mat.black,-1.35,1.79,-.2).a(cyl(.035,.16,12),mat.copper,-1.35,1.86,-.2).a(cyl(.065,.05,6),mat.copper,-1.35,1.86,-.2);

// ================= ОХЛАЖДЕНИЕ =================
const RA=-.218,OX='Охлаждение';
n=part(body,OX,'Радиатор','Отдаёт тепло антифриза встречному воздуху.',[4.2,-2.2,0]);
n.a(rb(.24,2.3,1.75,.04,.02),mat.black,4.12,5.75,0,0,0,RA);
{const g=new THREE.Group();for(let i=0;i<30;i++)n.a(box(.03,.022,1.6).translate(.135,-1.02+i*.07,0),mat.fin,4.12,5.75,0,0,0,RA).a(box(.03,.022,1.6).translate(-.135,-1.02+i*.07,0),mat.fin,4.12,5.75,0,0,0,RA);for(const s of S2)n.a(rb(.3,2.4,.16,.05,.03).translate(0,0,s*.93),mat.eng,4.12,5.75,0,0,0,RA);}
X.cap=node(n);X.cap.a(cyl(.16,.2,20),mat.steel,4.35,6.98,.7);X.cap0=new THREE.Object3D();X.cap0.position.set(4.35,6.98,.7);n.g.add(X.cap0);
n=part(body,OX,'Вентилятор','Включается, когда мотоцикл стоит и воздуха не хватает.',[2.6,-3.4,0]);
X.fan=node(n);X.fan.g.position.set(3.72,5.85,0);X.fan.g.rotation.z=RA;for(let i=0;i<7;i++)X.fan.a(box(.03,.5,.2).rotateY(.5).translate(0,.4,0),mat.plastic,0,0,0,i*2*PI/7);X.fan.a(cz(.17,.16).rotateY(PI/2),mat.black);
n.a(tor(.72,.05,8,40).rotateY(PI/2),mat.plastic,3.72,5.85,0,0,0,RA);
n=part(body,OX,'Патрубки охлаждения','Шланги, по которым антифриз ходит между мотором и радиатором.',[1.2,-1.5,-3]);
X.hoseA=[V(4.2,6.75,-.55),V(3.6,6.98,-.58),V(2.72,6.84,-1.03),tw(.3,2.7,-1.0)];X.hoseB=[V(3.75,4.75,-.62),V(3.15,4.35,-.66),V(2.4,4.1,-1.1),V(1.8,4.35,-.85)];
n.a(tube(X.hoseA,.12),mat.rubber).a(tube(X.hoseB,.12),mat.rubber);
for(const [h,t] of [[X.hoseA,.10],[X.hoseA,.90],[X.hoseB,.10],[X.hoseB,.90]]){const c=new THREE.CatmullRomCurve3(h),p=c.getPointAt(t),g=tor(.13,.025,6,20);g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0,0,1),c.getTangentAt(t)));n.a(g,mat.steel,p.x,p.y,p.z)}
n=part(E,OX,'Водяной насос','Гонит антифриз по кругу. Вращается от мотора.',[1.5,-.5,-4]);
n.a(crease(lathe([[0,-1.10],[.31,-1.10],[.33,-1.08],[.33,-.80],[.275,-.80],[.275,-1.03],[0,-1.03]],44)).rotateX(PI/2),mat.eng,.95,.62,0).a(cz(.07,.20,20),mat.steel,.95,.62,-.93).a(cz(.22,.02,30),mat.alu,.95,.62,-.985);for(let i=0;i<6;i++){const a=i*PI/3;n.a(rb(.16,.022,.10,.008,.005),mat.alu,.95+.14*Math.cos(a),.62+.14*Math.sin(a),-.93,0,0,a+.5)}n.a(cz(.2,.12),mat.fin,.95,.62,-1.14);for(let i=0;i<3;i++)n.a(bolt(.045,.08),mat.steel,.95+.27*Math.cos(i*2.1),.62+.27*Math.sin(i*2.1),-1.12);

// ================= ВПУСК И ТОПЛИВО =================
const FU='Впуск и топливо';
n=part(body,FU,'Топливный бак','Около 12 литров бензина. Стальной, стоит на раме сверху через резиновые опоры.',[0,4.6,0],1);
X.tank=n;n.a(loft([[3.30,.34,8.16,8.74,2.2],[2.85,.90,7.98,9.28,2.4],[1.9,1.24,7.82,9.62,2.5],[.5,1.2,7.72,9.42,2.5],[-.75,.76,7.69,8.79,2.3],[-1.66,.13,7.80,8.10,2.0]],120,64,(x,y,z)=>{const b=(x>1.2?7.75+(x-1.2)*.2414:7.75+(x-1.2)*.1184)+.31,a=Math.abs(z);if(y>b||a>.42||y>8.6)return y;const k=a<.30?1:1-((a-.30)/.12)**2*(3-2*(a-.30)/.12);return y+(b-y)*k}),mat.paint);
n.a(tube([V(3.28,8.70,.0),V(2.80,9.31,0),V(1.9,9.65,0),V(.5,9.45,0),V(-.75,8.82,0),V(-1.3,8.41,0),V(-1.64,8.14,0)],.035),mat.chrome);
// коленные накладки повторяют форму бака: берём точку на его поверхности и отступаем наружу
{const st=[[3.30,.34,8.16,8.74,2.2],[2.85,.90,7.98,9.28,2.4],[1.9,1.24,7.82,9.62,2.5],[.5,1.2,7.72,9.42,2.5],[-.75,.76,7.69,8.79,2.3],[-1.66,.13,7.80,8.10,2.0]],cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
 const at=(f,u)=>{const i=Math.min(4,Math.floor(f)),t=f-i,[x,w,a,b,e]=[0,1,2,3,4].map(j=>cr(st[Math.max(0,i-1)][j],st[i][j],st[i+1][j],st[Math.min(5,i+2)][j],t)),P=v=>Math.sign(v)*Math.abs(v)**(2/e);return V(x,(a+b)/2+(b-a)/2*P(Math.sin(u)),w*P(Math.cos(u)))};
 X.tankAt=at;for(const z of S2){const pos=[],ix=[],NR=22,NA=64;for(let i=0;i<=NR;i++)for(let j=0;j<=NA;j++){const q=i/NR,a=j/NA*2*PI,c=Math.cos(a),d=Math.sin(a),sq=v=>Math.sign(v)*Math.abs(v)**.62,p=q*sq(c),h=q*sq(d),f=3.18+.72*p,u=-.02+.50*h*(1-.16*p),o=at(f,u),e=.01,n=at(f+e,u).sub(o).cross(at(f,u+e).sub(o)).normalize();if(n.z<0)n.negate();const k=.085*Math.pow(1-Math.pow(q,7),.6)-.012-.016*Math.pow(Math.max(0,Math.sin(h*21)),6)*(q<.86?1:0);o.addScaledVector(n,k);pos.push(o.x,o.y,o.z*z)}
  for(let i=0;i<NR;i++)for(let j=0;j<NA;j++){const a=i*(NA+1)+j,b=a+1,c=a+NA+1,d=c+1;z>0?ix.push(a,b,c,b,d,c):ix.push(a,c,b,b,c,d)}
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));G.setIndex(ix);G.computeVertexNormals();if(G.attributes.normal.getZ(NR*(NA+1)>>1)*z<0){for(let q=0;q<ix.length;q+=3)[ix[q],ix[q+1]]=[ix[q+1],ix[q]];G.setIndex(ix);G.computeVertexNormals()}n.a(G,mat.rubber)}}
n=part(body,FU,'Крышка бака','Запирается ключом. Внутри клапан, который пускает воздух по мере расхода топлива.',[0,6.4,0]);
n.a(cyl(.42,.1,40),mat.chrome,1.7,9.68,0).a(cyl(.3,.06,40),mat.steel,1.7,9.75,0).a(box(.24,.02,.05),mat.dark,1.7,9.79,0);
n=part(body,FU,'Топливный насос','Стоит в баке и подаёт бензин к форсункам под давлением около 3 бар.',[1.2,3.2,-2.2]);
n.a(cyl(.38,.08,28),mat.steel,.9,7.86,-.55).a(cyl(.2,.75,20),mat.black,.9,8.25,-.55).a(cyl(.27,.07,28),mat.plate,.9,7.93,-.55);
n=part(body,FU,'Корпус воздушного фильтра','Чистит воздух от пыли и сглаживает его пульсации перед мотором.',[-2.6,2.4,-3],1);
n.a(rb(1.25,1.45,1.5,.2,.1),mat.plastic,-1.5,6.35,0);for(let i=0;i<5;i++)n.a(box(.8,.04,1.53),mat.plastic,-1.5,6.0+i*.18,0);n.a(crease(lathe([[.255,.70],[.30,.70],[.30,.98],[.285,1.0],[.265,1.0],[.25,.98],[.25,.72],[.255,.70]],44)).rotateX(PI/2).scale(1,1,1),mat.plastic,-1.5,6.5,0).a(cz(.25,.012,36),mat.soot,-1.5,6.5,.765);for(let i=-3;i<=3;i++){const l=2*Math.sqrt(.25**2-(i*.07)**2);n.a(box(l,.012,.012),mat.steel,-1.5,6.5+i*.07,.95).a(box(.012,l,.012),mat.steel,-1.5+i*.07,6.5,.955)}n.a(ext(ringS(rr(1.29,1.54,.2),rr(1.20,1.45,.17)),.05,.01).rotateX(PI/2),mat.plastic,-1.5,6.80,0);for(const x of S2)for(const z of S2)n.a(rb(.10,.22,.03,.02,.008),mat.steel,-1.5+x*.36,6.80,z*.785);
n=part(body,FU,'Воздушный фильтр','Бумажный элемент в корпусе. Забитый фильтр душит мотор.',[-2.6,3.8,-3]);
n.a(rb(.9,.35,1.15,.05,.02),mat.seal,-1.5,6.4,0);for(let i=0;i<14;i++)n.a(box(.88,.37,.02),mat.plate,-1.5,6.4,-.5+i*.077);
n=part(body,FU,'Дроссельные узлы','Заслонки, которыми управляет ручка газа: чем шире открыты, тем больше воздуха попадает в мотор.',[-1.2,3.2,3.2]);
X.thr=[];CZ.forEach(z=>{const a=tw(-1.0,2.82,z),b=V(-.9,6.45,z);n.a(rod(a.clone().lerp(b,.04),a.clone().lerp(b,.96),.24,28),mat.alu);n.a(rod(a.clone().lerp(b,.0),a.clone().lerp(b,.25),.28),mat.rubber)
 .a(rod(a.clone().lerp(b,.8),b,.29),mat.rubber).a(rod(a.clone().lerp(b,-.004),a.clone().lerp(b,.01),.205,28),mat.soot).a(rod(b.clone().lerp(a,-.004),b.clone().lerp(a,.01),.205,28),mat.soot)});n.a(cz(.05,1.7),mat.steel,-.1,6.5,0).a(cz(.2,.12),mat.steel,-.1,6.5,.84);
n=part(body,FU,'Форсунки и рампа','Впрыскивают бензин во впускной канал. Дозу рассчитывает блок управления.',[-.6,4.6,3.2]);
CZ.forEach(z=>n.a(rod(V(.15,6.62,z),V(.0,7.12,z),.09),mat.black).a(rod(V(.1,6.8,z),V(.06,6.92,z),.12),mat.blue));n.a(cz(.09,1.3),mat.alu,-.02,7.14,0);n.a(tube([V(-.02,7.14,-.65),V(.2,7.4,-.95),V(.7,7.6,-.85),V(.9,7.85,-.55)],.05),mat.rubber);

// ================= ВЫПУСК =================
const EXS='Выпуск',pA=tw(.95,2.65,.42),pB=tw(.95,2.65,-.42);
n=part(body,EXS,'Выпускные коллекторы','По трубе на каждый цилиндр. Отводят горячие газы из головки к глушителям.',[1.6,-1.4,3]);
X.exh=[[pA,V(2.95,5.75,.45),V(3.02,4.7,.55),V(2.75,3.7,1.0),V(2.0,3.0,1.72),V(0,2.72,1.95),V(-2.2,2.86,2.05)],[pB,V(2.95,5.75,-.4),V(3.02,4.4,-.25),V(2.8,3.1,.5),V(2.05,2.3,1.6),V(0,2.02,1.9),V(-2.2,2.12,2.05)]];
n.a(tubeO([pA,V(2.95,5.75,.45),V(3.02,4.7,.55),V(2.75,3.7,1.0),V(2.0,3.0,1.72),V(0,2.72,1.95),V(-2.2,2.86,2.05)],.18,120),mat.chrome).a(tubeO([pB,V(2.95,5.75,-.4),V(3.02,4.4,-.25),V(2.8,3.1,.5),V(2.05,2.3,1.6),V(0,2.02,1.9),V(-2.2,2.12,2.05)],.18,120),mat.chrome);
[pA,pB].forEach(p=>{n.a(holed(.3,.175,.08,[]).rotateY(PI/2),mat.steel,p.x,p.y,p.z,0,0,-LEAN);S2.forEach(s=>n.a(cz(.06,.14,6).rotateY(PI/2),mat.gold,p.x+.05,p.y+s*.3,p.z))});
n=part(body,EXS,'Хомуты выпуска','Стягивают стыки труб и глушителей, чтобы газы не выходили раньше времени.',[-1.2,-2.7,5.4]);
for(const [y0,y1] of [[2.86,2.72],[2.12,2.02]]){const a=V(-2.03,y0,2.045),b=V(-2.16,y0+.0,2.05);n.a(crease(turn(a,b,[[.186,0],[.208,0],[.214,.12],[.208,.24],[.208,.76],[.214,.88],[.208,1],[.186,1],[.186,0]],40)),mat.steel);for(const q of S2)n.a(rb(.12,.13,.035,.02,.008),mat.steel,-2.095,y0-.25,2.05+q*.045);n.a(cz(.026,.20,12),mat.steel,-2.095,y0-.265,2.05).a(cz(.045,.04,6),mat.steel,-2.095,y0-.265,2.14).a(cz(.045,.04,6),mat.steel,-2.095,y0-.265,1.96)}
n=part(body,EXS,'Глушители','Гасят звук выхлопа. Внутри перегородки и катализатор.',[-2.4,-1.4,4],1);
const mu=[[V(-2.2,2.86,2.05),V(-7.3,3.42,2.2)],[V(-2.2,2.12,2.05),V(-7.3,2.5,2.2)]];X.tips=[];
X.mufA=mu;X.muf=[];X.muc=[];mu.forEach(([a,b])=>{const at=t=>a.clone().lerp(b,t),h=node(n);X.muf.push(h);h.a(turn(a,b,[[.165,.05],[.165,0],[.19,0],[.205,.01],[.30,.09],[.36,.14]]),mat.chrome).a(turn(a,b,[[.36,.14],[.36,.94]]),mat.black).a(turn(a,b,[[.36,.94],[.352,.955],[.30,.985],[.285,1.0],[.285,1.022],[.275,1.03],[.255,1.03],[.243,1.022],[.24,.99]]),mat.chrome).a(turn(a,b,[[.24,.992],[.235,.95],[.20,.90],[.17,.74],[.001,.74]]),mat.soot).a(turn(a,b,[[.001,.10],[.165,.10],[.165,.0]].reverse().map(q=>q)),mat.soot).a(turn(a,b,[[.355,.14],[.385,.14],[.385,.16],[.355,.16]]),mat.chrome).a(turn(a,b,[[.355,.92],[.385,.92],[.385,.94],[.355,.94]]),mat.chrome);X.tips.push(at(1.02))});
n.a(rod(V(-5.4,3.4,1.9),V(-5.4,2.5,1.85),.06),mat.steel);
n=part(body,EXS,'Сердцевина глушителя','Перфорированная труба и перегородки, на которых звук теряет силу.',[-2.4,-3.2,4]);
mu.forEach(([a,b])=>{const h=node(n);X.muc.push(h);h.a(turn(a,b,[[.115,.10],[.115,.10],[.14,.10],[.14,.93],[.115,.93],[.115,.10]]),mat.dark);[.3,.5,.7].forEach(t=>h.a(rod(a.clone().lerp(b,t),a.clone().lerp(b,t+.01),.33,28),mat.steel))});
n=part(body,EXS,'Теплозащита','Перфорированный экран, чтобы не обжечь ногу о трубу.',[-.6,-.4,6]);
{const a=V(1.0,2.86,1.86),b=V(-1.9,2.86,2.05),d=b.clone().sub(a),L=d.length(),R=.262,t=.028,g=crease(new THREE.LatheGeometry([[R-t,0],[R,0],[R,L],[R-t,L],[R-t,0]].map(q=>new THREE.Vector2(...q)),36,-PI*.62,PI*1.24)),fr=new THREE.Matrix4(),y=d.clone().normalize(),x=V(0,1,0).cross(y).normalize(),z=V(0,.12,1);z.addScaledVector(y,-z.dot(y)).normalize();x.crossVectors(y,z);fr.makeBasis(x,y,z).setPosition(a);n.a(g.applyMatrix4(fr),mat.black);
 for(let k=0;k<9;k++)for(const w of [-.62,0,.62]){const s0=sph(1,14,8).scale(.045,.105,.012).applyMatrix4(new THREE.Matrix4().makeRotationY(w).multiply(new THREE.Matrix4().makeTranslation(0,.32+k*.285,R-.002)));n.a(s0.applyMatrix4(fr),mat.soot)}
 for(const k of [.12,L-.12])n.a(tor(R+.004,.018,6,30,PI*1.2).rotateZ(PI*.9).rotateX(PI/2).translate(0,k,0).applyMatrix4(fr),mat.steel)}
n=part(body,EXS,'Лямбда-зонд','Измеряет кислород в выхлопе, по нему блок управления подстраивает смесь.',[2.6,1.0,4]);
n.a(rod(V(2.2,3.25,1.6),V(2.32,3.55,1.9),.08),mat.steel).a(tube([V(2.32,3.55,1.9),V(2.32,4.2,1.74),V(2.0,5.0,1.50),V(1.45,6.1,1.46),V(.9,6.9,1.2),V(.2,7.3,.5)],.03),mat.black);

// ================= ЗАДНЯЯ ПОДВЕСКА И КОЛЕСО =================
const SU='Подвеска',WH='Колёса и тормоза',PV=V(-2.4,3.8),RAX=V(-4.8,-.6); // ось относительно оси маятника
const SW=node(body);SW.g.position.copy(PV);X.swing=SW.g;X.PV=PV;X.RAX=RAX;
n=part(SW,SU,'Маятник','Стальная вилка, на которой заднее колесо ходит вверх и вниз.',[-2.2,0,0]);
for(const z of S2){n.a(pipe([V(0,0,z*1.12),V(-1.3,-.12,z*1.3),V(-4.95,-.62,z*1.3)],.2),mat.frame);n.a(rb(.7,.42,.12,.08,.03),mat.alu,-4.85,-.6,z*1.42);n.a(rod(V(-4.4,-.55,z*1.42),V(-5.3,-.66,z*1.42),.05),mat.steel);n.a(cz(.12,.2),mat.steel,-4.0,-.12,z*1.42).a(ext(shp([[-4.25,-.45],[-3.75,-.4],[-3.92,0],[-4.08,0]]),.1,.02),mat.frame,0,0,z*1.3)}
n.a(cz(.27,1.1),mat.frame).a(cz(.16,2.5),mat.frame,-1.15,-.12,0);for(const z of S2){n.a(cz(.25,.24),mat.frame,0,0,z*1.22);n.a(rod(V(-.1,-.02,z*.42),V(-1.15,-.12,z*.55),.13),mat.frame);n.a(rod(V(-1.15,-.05,z*.42),V(-1.95,1.30,z*.42),.05),mat.black)}n.a(cz(.05,.9),mat.black,-1.95,1.30,0);
const RW=part(SW,WH,'Заднее колесо','Обод на стальных спицах. Через него мотор толкает мотоцикл.',[-4,0,0]);
RW.p.n.g.position.copy(RAX);X.rw=RW.g;
const tread=(()=>{const c=document.createElement('canvas');c.width=128;c.height=256;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,128,256);x.strokeStyle='#000';x.lineCap='round';x.lineWidth=7;for(const s of [0,1]){x.save();if(s){x.translate(0,256);x.scale(1,-1)}for(const o of [-128,0,128]){x.beginPath();x.moveTo(10,o+20+s*60);x.quadraticCurveTo(60,o+30+s*60,110,o+90+s*60);x.stroke()}x.restore()}x.fillStyle='#000';x.fillRect(0,124,128,8);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(22,1);t.anisotropy=4;return t})();
mat.tyre=M(0x232325,0,.88,{bumpMap:tread,bumpScale:.03});
const tyre=(R,rim,w)=>{const p=[];for(let i=0;i<=30;i++){const a=PI*i/30,s=Math.sin(a),c=-Math.cos(a);p.push([rim-.05+(R-rim+.05)*s**.75,w*Math.sign(c)*Math.abs(c)**.85*(1+.12*Math.sin(2*a)**2)])}p.unshift([rim+.05,-w*.77]);p.push([rim+.05,w*.77]);const T_=.13,q=[];for(let i=p.length-1;i>=0;i--){const a=p[Math.max(0,i-1)],b=p[Math.min(p.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;q.push([Math.max(rim+.05,p[i][0]-dy/l*T_),Math.max(-w,Math.min(w,p[i][1]+dx/l*T_))])}p.push(...q,p[0].slice());const g=lathe(p,72);return g.rotateX(PI/2)};
function wheel(w,rim,ww,hub){w.a(lathe([[rim+.08,-ww*.8],[rim+.1,-ww*.72],[rim-.08,-ww*.62],[rim-.2,-ww*.25],[rim-.2,ww*.25],[rim-.08,ww*.62],[rim+.1,ww*.72],[rim+.08,ww*.8]],72).rotateX(PI/2),mat.rimm);
 w.a(cz(.34,hub*2*.62,30),mat.alu).a(cz(.52,.08,30),mat.alu,0,0,-hub*.62).a(cz(.52,.08,30),mat.alu,0,0,hub*.62);
 for(let i=0;i<40;i++){const s=i%2?1:-1,a=i/40*2*PI,d=(i%4<2?1:-1)*.62,r=rim-.17;w.a(rod(V(.46*Math.cos(a+d),.46*Math.sin(a+d),s*hub*.62),V(r*Math.cos(a),r*Math.sin(a),s*.04),.022,6),mat.chrome);w.a(rod(V(r*Math.cos(a),r*Math.sin(a),s*.04),V((r-.16)*Math.cos(a+d*.04),(r-.16)*Math.sin(a+d*.04),s*.07),.04,6),mat.gold)}
 w.a(rod(V((rim-.2),0,.12),V(rim-.55,0,.16),.035,8),mat.black)}
mat.rimm=M(0x1f2022,.8,.3,{side:THREE.DoubleSide});
wheel(RW,2.1,.72,.85);
n=part(SW,WH,'Задняя шина','Широкая и мягкая по профилю, обеспечивает сцепление при разгоне.',[-9.9,0,0]);n.g.position.copy(RAX);X.rt=n.g;n.a(tyre(3.2,2.1,.74),mat.tyre);
n=part(SW,WH,'Задний тормозной диск','Стальной диск с отверстиями, через них уходят тепло, вода и грязь.',[-4,0,2.6]);n.g.position.copy(RAX);X.rd=n.g;
n.a(holed(1.2,.88,.05,[[1.12,24,.035],[.98,24,.035,.5]]),mat.steel,0,0,.94).a(holed(.93,.3,.05,[[.62,6,.2]]),mat.black,0,0,.93);for(let i=0;i<6;i++)n.a(bolt(),mat.steel,.42*Math.cos(i*PI/3+.5),.42*Math.sin(i*PI/3+.5),.99);
n=part(SW,WH,'Задний суппорт','Прижимает колодки к диску, когда нажимают педаль тормоза.',[-3,1.4,4]);
{const p=(g,m,x,y,z)=>n.a(g.translate(x,y,z),m,-3.95,0,0,0,0,.6);p(rb(.64,.52,.15,.12,.04),mat.gold,.03,0,1.105);p(rb(.64,.50,.07,.12,.02),mat.gold,.03,0,.812);p(rb(.17,.50,.42,.05,.03),mat.gold,.285,0,.98);
 p(cz(.17,.03,36),mat.gold,-.04,0,1.185);p(cz(.115,.03,32),mat.steel,-.04,0,1.20);for(const q of S2){p(cz(.045,.05,6),mat.steel,.28,q*.17,1.19);p(cz(.024,.40,12),mat.steel,-.20,q*.13,.99)}
 for(const [z0,z1] of [[.988,1.020],[.892,.860]]){p(rb(.34,.40,.045,.04,.008),mat.dark,-.02,0,z0);p(rb(.38,.44,.02,.04,.004),mat.steel,-.02,0,z1)}
 p(cyl(.026,.12,12),mat.steel,.20,.31,1.10);p(cyl(.038,.07,14),mat.rubber,.20,.37,1.10);p(cz(.062,.05,6),mat.steel,.06,.205,1.20)}n.a(rod(V(-4.75,-.45,1.12),V(-4.05,-.1,1.12),.1),mat.black).a(tube([V(-3.8,.15,1.15),V(-3,.35,1.35),V(-1.4,.15,1.5),V(-.2,.2,1.35)],.035),mat.black);
n=part(SW,WH,'Задняя ось','Стальной болт, на котором вращается колесо. По меткам на маятнике ставят натяжку цепи.',[-4,0,-5]);
n.a(cz(.12,3.2),mat.steel,-4.8,-.6,0).a(cz(.24,.14,6),mat.steel,-4.8,-.6,1.56).a(cz(.24,.14,6),mat.steel,-4.8,-.6,-1.56);
n=part(SW,'Кузов','Заднее крыло','Закрывает от воды и грязи. Закреплено на маятнике и движется вместе с колесом.',[-3.0,5.4,0]);X.rf=n;
n.a(fender(3.42,.96,.52,2.62,.38),mat.fender,-4.8,-.6);for(const z of S2){const e=(a,d=0)=>V(-4.8+2.98*Math.cos(a),-.6+2.98*Math.sin(a),z*(1.0+d));[1.63,2.2].forEach(a=>{const q=e(a);n.a(rod(V(-4.8,-.45,z*1.38),q,.05),mat.chrome).a(sph(.075,16,10),mat.chrome,q.x,q.y,q.z).a(cz(.07,.05,6),mat.steel,q.x,q.y,q.z+z*.07)})}
n=part(SW,'Электрика','Задний фонарь','Габарит и стоп-сигнал.',[-5.4,4.4,0]);
{const a=2.42,x=-4.8+3.48*Math.cos(a),y=-.6+3.48*Math.sin(a);n.a(cz(.27,.2,30).rotateY(PI/2),mat.black,x-.02,y,0,0,0,-.72).a(sph(.235,30,16).scale(.42,1,1),mat.tail,x-.105,y+.07,0,0,0,-.72).a(tor(.25,.022,8,36).rotateY(PI/2),mat.chrome,x-.10,y+.068,0,0,0,-.72)}
n=part(SW,'Кузов','Рамка номера','Кронштейн номерного знака с подсветкой.',[-5.6,2.4,0]);
{const x=-8.09,y=1.02;n.a(rb(1.3,.9,.05,.08,.01).rotateY(PI/2),mat.plate,x,y,0,0,0,-.2).a(rb(1.36,.96,.04,.08,.01).rotateY(PI/2),mat.black,x+.05,y,0,0,0,-.2);n.a(rod(V(-7.68,1.22,0),V(-8.02,1.1,0),.07),mat.black)}
for(const z of S2){n=part(SW,'Электрика',z<0?'Задний левый поворотник':'Задний правый поворотник','Показывает направление манёвра.',[-5,3.6,z*2.4]);const x=-7.21,y=1.63;n.a(rod(V(x+.02,y+.06,z*.5),V(x-.15,y,z*1.5),.06),mat.black).a(cz(.19,.26,24).rotateY(PI/2),mat.black,x-.15,y,z*1.5).a(sph(.165,20,12),z<0?mat.sigL:mat.sigR,x-.27,y,z*1.5)}
// амортизаторы
X.shocks=S2.map(z=>{n=part(body,SU,z<0?'Левый амортизатор':'Правый амортизатор','Пружина держит вес, масляный цилиндр гасит раскачку. Преднатяг пружины регулируется.',[-2.4,2.2,z*3.4]);
 n.g.position.set(-5.0,6.95,z*1.6);n.a(cz(.2,.22),mat.black).a(cyl(.23,.95,24),mat.black,0,-.6).a(cyl(.31,.1,24),mat.alu,0,-.28);const l=node(n);l.a(cz(.18,.22),mat.black).a(cyl(.07,1.9,14),mat.chrome,0,1.15).a(cyl(.31,.14,24),mat.alu,0,.42).a(cyl(.2,.4,20),mat.black,0,.25);const s=node(n);return{g:n.g,l:l.g,s:s.g,z,set:springD(s,.272,.05,8.5,mat.chrome,0,0,0)}});
// звёзды и цепь
n=part(body,'Трансмиссия','Ведущая звезда','15 зубьев. Стоит на выходном валу коробки.',[-1.2,-1.0,-3.4]);X.fs=node(n);X.fs.g.position.set(-1.5,3.7,-.98);X.fs.a(gearG(.42,15,.08,.12,.09),mat.steel).a(cz(.14,.2,6),mat.dark);
n=part(SW,'Трансмиссия','Ведомая звезда','41 зуб. Крутится вместе с задним колесом.',[-4,0,-2.6]);n.g.position.copy(RAX);X.rs=n.g;
n.a(gearG(1.14,41,.08,.4,.09),mat.dark,0,0,-.98);for(let i=0;i<6;i++)n.a(bolt(),mat.steel,.56*Math.cos(i*PI/3),.56*Math.sin(i*PI/3),-1.05);
n=part(body,'Трансмиссия','Приводная цепь','Передаёт тягу от коробки к колесу. Требует смазки и регулировки натяжения.',[-1.6,-1.2,-5]);
{const o=ext((()=>{const s=new THREE.Shape();s.absarc(-.08,0,.062,PI/2,PI*1.5);s.absarc(.08,0,.062,-PI/2,PI/2);return s})(),.02,0,1,5),G=mergeSimple([o.clone().translate(0,0,.06),o.clone().translate(0,0,-.06),cz(.045,.12,8).translate(.08,0,0)]);
 X.NL=102;X.chain=new THREE.InstancedMesh(G,mat.gold,X.NL);X.chain.castShadow=true;X.chain.frustumCulled=false;reg(X.chain,n.p);n.g.add(X.chain)}
function mergeSimple(a){a=a.map(g=>g.index?g.toNonIndexed():g);const G=new THREE.BufferGeometry();for(const k of ['position','normal']){const L=[];a.forEach(g=>L.push(...g.attributes[k].array));G.setAttribute(k,new THREE.Float32BufferAttribute(L,3))}return G}
n=part(SW,'Трансмиссия','Защита цепи','Не даёт одежде и обуви попасть в цепь. Закреплена на маятнике и ходит вместе с ним.',[-1.4,1.6,-5]);
{const P=o=>{const p=[];for(let i=0;i<=8;i++){const x=.45-i*.61;p.push([x,.28+(.9-x)*.0386+.062+o])}for(let i=1;i<=7;i++){const a=PI/2+.03+i*.13,R=1.162+o;p.push([-4.8+R*Math.cos(a),-.6+R*Math.sin(a)])}return p},band=(a,b)=>shp([...P(a),...P(b).reverse()]);
 n.a(ext(band(.12,.165),.24,.012),mat.black,0,0,-1.02).a(ext(band(-.13,.150),.035,.012),mat.black,0,0,-1.125);
 for(const [x,y,b] of [[-1.3,.36,.06],[-3.5,.43,-.32]])n.a(rod(V(x,y,-1.135),V(x,b,-1.24),.045),mat.black).a(cz(.07,.05,6),mat.steel,x,y,-1.155)}

// ================= ПЕРЕД: вилка, руль =================
const ST=node(body),HC=V(4.24,8.29);ST.g.position.copy(HC);ST.g.rotation.z=PI/6;const H=node(ST);X.steer=H.g;const CT='Управление';
n=part(H,SU,'Траверсы','Две алюминиевые плиты, которые держат перья вилки и поворачиваются в рулевой колонке.',[2.6,1.4,0]);
[[.85,.26],[-.85,.36]].forEach(([y,h])=>{n.a(ext((()=>{const s=new THREE.Shape();s.moveTo(-.42,-.4);s.quadraticCurveTo(.1,-1.0,.3,-1.38);s.lineTo(.72,-1.38);s.quadraticCurveTo(.86,-.8,.7,0);s.quadraticCurveTo(.86,.8,.72,1.38);s.lineTo(.3,1.38);s.quadraticCurveTo(.1,1.0,-.42,.4);s.closePath();return s})(),h,.05).rotateX(PI/2),mat.alu,0,y,0)});
n.a(cyl(.13,2.1,20),mat.steel,0,0,0).a(cyl(.24,.12,6),mat.chrome,0,1.05,0);S2.forEach(z=>n.a(cyl(.2,.1,24),mat.chrome,.5,1.05,z*1.05));
n=part(H,SU,'Трубы вилки','Хромированные трубы диаметром 41 мм, по которым скользят нижние стаканы.',[3.2,-.4,0]);S2.forEach(z=>n.a(cyl(.205,5.4,28),mat.chrome,.5,-1.7,z*1.05));
const FL=node(H);X.fork=FL.g;
n=part(FL,SU,'Нижние стаканы вилки','Подвижная часть вилки. Внутри пружина и масло, которые гасят удары.',[3.6,-2.9,0],1);
S2.forEach(z=>{n.a(cyl(.25,3.4,30,.29),mat.black,.5,-4.4,z*1.05).a(cyl(.31,.14,30),mat.rubber,.5,-2.66,z*1.05).a(rb(.5,.6,.42,.15,.06),mat.black,.5,-6.0,z*1.05)});
n=part(H,SU,'Пружины вилки','Стоят внутри перьев и держат передок.',[4.6,2,0]);X.fsp=node(n);X.fsp.g.position.y=-.4;X.fset=S2.map(z=>springD(X.fsp,.13,.022,20,mat.steel,.5,0,z*1.05));
n=part(H,SU,'Пыльники вилки','Резиновые гофры берегут хром и сальники от песка.',[3.2,.8,0]);S2.forEach(z=>{for(let i=0;i<7;i++)n.a(tor(.25,.06,8,28).rotateX(PI/2),mat.rubber,.5,-2.5+i*.13,z*1.05)});
const FX=V(.5,-6.05,0);
const FW=part(FL,WH,'Переднее колесо','Диаметр обода больше заднего, чтобы мотоцикл устойчиво держал прямую.',[5.6,-4.4,0]);FW.g.position.copy(FX);X.fw=FW.g;wheel(FW,2.38,.56,.7);
n=part(FL,WH,'Передняя шина','Узкий круглый профиль, легко входит в поворот. На неё приходится большая часть торможения.',[10.9,-7.5,0]);n.g.position.copy(FX);X.ft=n.g;n.a(tyre(3.3,2.38,.58),mat.tyre);
n=part(FL,WH,'Передний тормозной диск','Большой плавающий диск, главный тормоз мотоцикла.',[5.6,-4.4,-2.6]);n.g.position.copy(FX);X.fd=n.g;
n.a(holed(1.5,1.12,.05,[[1.42,30,.035],[1.31,30,.035,.33],[1.2,30,.035,.66]]),mat.steel,0,0,-.69).a(holed(1.1,.32,.05,[[.72,8,.21]]),mat.black,0,0,-.67);for(let i=0;i<8;i++)n.a(cz(.07,.08,16),mat.gold,1.11*Math.cos(i*PI/4),1.11*Math.sin(i*PI/4),-.69);for(let i=0;i<5;i++)n.a(bolt(),mat.steel,.43*Math.cos(i*1.257),.43*Math.sin(i*1.257),-.74);
n=part(FL,'Электрика','Датчик ABS','Считает обороты колеса по зубчатому кольцу. Если колесо блокируется, система сбрасывает давление в тормозе.',[4.4,-4.2,3]);
n.a(holed(.6,.5,.03,[[.55,36,.02]]),mat.steel,.5,-6.05,.62).a(rb(.16,.34,.14,.04,.02),mat.black,.5,-5.48,.72).a(tube([V(.45,-5.3,.76),V(.2,-4.4,.9),V(.13,-3.3,1.0),V(.22,-3.0,1.03)],.025),mat.black);
n=part(FL,WH,'Передний суппорт','Четыре поршня сжимают диск, когда тянут рычаг на руле.',[3.6,-2.4,-4]);
n.a(cz(.062,.05,6),mat.steel,-.55,-5.0,-.95);{const p=(g,m,x,y,z)=>n.a(g.translate(x,y,z),m,-.62,-5.45,0,0,0,-.25);p(rb(.58,1.06,.14,.14,.045),mat.gold,-.05,0,-.868);p(rb(.58,1.02,.06,.14,.02),mat.gold,-.05,0,-.568);p(rb(.15,1.02,.38,.05,.03),mat.gold,-.345,0,-.735);
 for(const q of S2){p(cz(.17,.03,36),mat.gold,.0,q*.24,-.943);p(tor(.13,.012,8,32),mat.dark,.0,q*.24,-.960);p(cz(.11,.02,30),mat.steel,.0,q*.24,-.958);p(cz(.048,.05,6),mat.steel,-.27,q*.43,-.95);p(cz(.024,.38,12),mat.steel,.17,q*.10,-.74)}
 for(const [z0,z1] of [[-.740,-.772],[-.640,-.608]]){p(rb(.36,.84,.045,.05,.008),mat.dark,.0,0,z0);p(rb(.40,.88,.02,.05,.004),mat.steel,.0,0,z1)}
 p(cyl(.028,.13,12),mat.steel,-.16,.57,-.87);p(cyl(.042,.08,14),mat.rubber,-.16,.64,-.87)}n.a(tube([V(.06,-2.75,-1.02),V(.06,-3.6,-1.02),V(.04,-4.3,-1.02),V(-.3,-4.75,-.95),V(-.55,-5.0,-.78)],.046,50),mat.black).a(cz(.07,.1),mat.steel,.06,-4.1,-1.02);n.a(rod(V(.35,-5.2,-1.0),V(-.5,-5.2,-.9),.09),mat.black).a(rod(V(.35,-5.8,-1.0),V(-.5,-5.65,-.9),.09),mat.black);
n=part(FL,WH,'Передняя ось','Стягивает перья вилки и держит колесо.',[5.6,-4.4,5]);n.a(cz(.12,2.7),mat.steel,.5,-6.05,0).a(cz(.2,.12,6),mat.steel,.5,-6.05,1.33).a(cz(.2,.12,6),mat.steel,.5,-6.05,-1.33);
n=part(FL,'Кузов','Переднее крыло','Короткое стальное крыло, ездит вместе с колесом.',[5,-.6,0]);
n.a(fender(3.6,.67,.25,1.75,.34),mat.fender,.5,-6.05).a(tube(Array.from({length:9},(_,i)=>{const a=.3+i*.175;return V(.5+3.62*Math.cos(a),-6.05+3.62*Math.sin(a),0)}),.02),mat.chrome);for(const z of S2)[[V(.5,-5.65,z*.86),.7,.045],[V(.5,-3.2,z*.785),1.5,.05]].forEach(([a,g,q])=>{const b=V(.5+3.2*Math.cos(g),-6.05+3.2*Math.sin(g),z*.715);n.a(rod(a,b,q),mat.chrome).a(sph(q*1.45,16,10),mat.chrome,b.x,b.y,b.z).a(cz(.065,.05,6),mat.steel,b.x,b.y,b.z+z*.065)});
// руль
const bar=[V(-1.75,2.55,-3.9),V(-.85,2.75,-2.5),V(-.15,2.3,-1.6),V(.12,1.42,-.75),V(.12,1.42,.75),V(-.15,2.3,1.6),V(-.85,2.75,2.5),V(-1.75,2.55,3.9)];
n=part(H,CT,'Руль','Широкий стальной руль на двух стойках. Рычаг управления и опора для рук.',[1,3.6,0]);n.a(pipe(bar,.11),mat.chrome);S2.forEach(z=>n.a(rb(.42,.62,.3,.1,.05),mat.alu,.12,1.24,z*.45).a(cyl(.05,.08,6),mat.steel,.26,1.58,z*.45).a(cyl(.05,.08,6),mat.steel,-.02,1.58,z*.45));
const dirR=V(-.9,-.2,1.4).normalize(),at=(t,z)=>{const p=V(-1.75,2.55,3.9).addScaledVector(dirR,-t);p.z*=z;return p};
const grip=(q,z)=>{q.a(rod(at(1.25,z),at(.02,z),.165,24),mat.rubber);for(let i=0;i<9;i++)q.a(rod(at(1.15-i*.13,z),at(1.11-i*.13,z),.18,24),mat.rubber);q.a(rod(at(0,z),at(-.18,z),.17,24,.13),mat.chrome).a(rod(at(1.3,z),at(1.24,z),.24,24),mat.black)};
n=part(H,CT,'Ручка газа','Поворачивается на себя, тянет тросик и открывает дроссели.',[0,4.4,3]);{const o=at(.6,1);X.grip=node(n);X.grip.g.position.copy(o);const q=node(X.grip);q.g.position.copy(o).negate();grip(q,1);X.gax=dirR.clone()}
n=part(H,CT,'Левая ручка','Неподвижная рукоятка.',[0,4.4,-3]);grip(n,-1);
const lever=(q,z)=>{const a=at(1.55,z),b=a.clone().add(V(.38,-.05,0));q.a(rod(a.clone().add(V(-.05,0,0)),b,.13),mat.black);const g=node(q);g.g.position.copy(b);const e=at(.05,z).sub(b).add(V(.42,-.05,0)),m=e.clone().multiplyScalar(.45).add(V(.12,0,0));g.a(tube([V(0,0,0),m,e],.055,30),mat.alu).a(sph(.085,14,10),mat.alu,e.x,e.y,e.z);return g.g};
n=part(H,CT,'Рычаг переднего тормоза','Главный тормоз. Давит на жидкость в бачке, а она сжимает суппорт.',[2.2,4.2,3.4]);X.lb=lever(n,1);
// главный цилиндр: литой корпус вдоль руля, хомут, бачок под крышкой на двух винтах, окошко уровня, штуцер шланга
const MC=(()=>{const x=V(.405,0,-.835).normalize(),y=V(0,1,0),w=x.clone().cross(y),m=new THREE.Matrix4().makeRotationZ(-PI/6).multiply(new THREE.Matrix4().makeBasis(x,y,w));m.setPosition(at(1.55,1).add(V(.38,-.05,0)));return m})(),mc=(x,y,z)=>V(x,y,z).applyMatrix4(MC);
{const p=(g,m,x=0,y=0,z=0)=>n.a(g.translate(x,y,z).applyMatrix4(MC),m),X_=g=>g.rotateZ(PI/2),slab=(w,d,h,r,b)=>rb(w,d,h,r,b).rotateX(PI/2);
 p(X_(cyl(.115,.86,28)),mat.black,.47);p(X_(cyl(.14,.10,28)),mat.black,.10);p(X_(cyl(.14,.08,28)),mat.black,.86);p(slab(.36,.30,.26,.12,.03),mat.black,0,0,.01);p(cyl(.055,.34,20),mat.chrome,0,.01,.03);p(cyl(.085,.05,6),mat.steel,0,-.15,.03);
 p(slab(.40,.24,.16,.08,.03),mat.black,.46,.12);p(slab(.70,.42,.24,.12,.035),mat.black,.46,.29);p(slab(.76,.48,.05,.14,.015),mat.black,.46,.415);p(slab(.735,.455,.02,.13,.004),mat.rubber,.46,.448);p(slab(.76,.48,.055,.14,.018),mat.lid,.46,.484);p(slab(.44,.26,.022,.07,.008),mat.lid,.46,.520);p(decal(16,.30,.15,2).rotateX(-PI/2).rotateY(PI),mat.decL,.46,.5325);
 for(const k of [-1,1]){p(cyl(.042,.022,20),mat.steel,.46+k*.295,.520);p(box(.055,.006,.011),mat.dark,.46+k*.295,.531);p(box(.011,.006,.055),mat.dark,.46+k*.295,.531)}
 const g=(R,a,b)=>new THREE.CircleGeometry(R,36,a,b).rotateY(PI);p(tor(.078,.016,10,36),mat.steel,.46,.285,-.212);p(g(.075,PI*1.06,PI*.88),mat.fluid,.46,.285,-.2125);p(g(.075,0,PI*2),mat.dark,.46,.285,-.2115);
 // хомут на руле и лапа к корпусу
 const C=new THREE.CatmullRomCurve3(bar);let u=.8,bd=9;const T=mc(.50,0,0);for(let i=0;i<=200;i++){const q=.6+.4*i/200,d=C.getPointAt(q).distanceTo(T);if(d<bd){bd=d;u=q}}const c=C.getPointAt(u),t=C.getTangentAt(u),o=T.clone().sub(c).normalize(),sd=t.clone().cross(o).normalize();
 n.a(rod(c.clone().addScaledVector(t,-.11),c.clone().addScaledVector(t,.11),.165,28),mat.black).a(rod(c.clone().addScaledVector(o,.08),T,.105,24),mat.black);for(const k of [-1,1]){const q=c.clone().addScaledVector(sd,k*.175);n.a(rod(q.clone().addScaledVector(o,-.10),q.clone().addScaledVector(o,.14),.05,18),mat.black).a(rod(q.clone().addScaledVector(o,-.135),q.clone().addScaledVector(o,-.09),.038,6),mat.steel)}
 // штуцер
 p(X_(cyl(.05,.16,18)),mat.steel,.97);p(X_(cyl(.082,.055,6)),mat.steel,1.045);p(X_(cyl(.085,.05,24)),mat.alu,.965)}
n=part(H,CT,'Рычаг сцепления','Выжимают при трогании и переключении передач.',[2.2,4.2,-3.4]);X.lc=lever(n,-1);
for(const z of S2){n=part(H,CT,z>0?'Правый пульт':'Левый пульт',z>0?'Кнопка стартера, аварийный выключатель и аварийка.':'Свет, поворотники и сигнал.',[.4,5.4,z*2.2]);const a=at(1.6,z);n.a(rod(at(1.42,z),at(1.74,z),.24,24),mat.black).a(rb(.3,.42,.3,.06,.04),mat.black,a.x-.12,a.y-.02,a.z);const f=(y,m)=>n.a(rb(.06,.09,.12,.02,.01),m,a.x-.29,a.y+y,a.z);f(.12,z>0?mat.tail:mat.plate);f(-.02,mat.sigL);f(-.15,mat.steel);const ic=(y,i,m)=>n.a(decal(i,.088,.088).rotateY(-PI/2),m,a.x-.3225,a.y+y,a.z);if(z>0){ic(.12,0,mat.decL);ic(-.02,1,mat.decD);ic(-.15,2,mat.decD)}else{ic(.12,3,mat.decD);ic(-.02,4,mat.decD);ic(-.15,5,mat.decD)}for(const q of S2)n.a(cz(.022,.02,12),mat.steel,a.x-.12,a.y+.13*q,a.z+.155).a(cz(.022,.02,12),mat.steel,a.x-.12,a.y+.13*q,a.z-.155);n.a(tube([V(a.x-.02,a.y-.2,a.z),V(a.x+.10,a.y-.42,a.z-z*.12),V(a.x+.42,a.y-.62,a.z-z*.55)],.035,24),mat.black)}
for(const z of S2){n=part(H,CT,z>0?'Правое зеркало':'Левое зеркало','Обзор назад.',[-.4,5.6,z*3.2]);const a=at(1.75,z),b=V(a.x+.75,a.y+1.45,a.z+z*.55);n.a(tube([a,V(a.x+.45,a.y+.55,a.z+z*.05),b],.05),mat.chrome).a(cyl(.5,.1,40).rotateZ(PI/2),mat.black,b.x,b.y+.1,b.z,0,0,-.5).a(cyl(.46,.02,40).rotateZ(PI/2),mat.mir,b.x-.0545,b.y+.1298,b.z,0,0,-.5).a(tor(.475,.028,8,44).rotateY(PI/2),mat.black,b.x-.044,b.y+.124,b.z,0,0,-.5)}
n=part(H,'Электрика','Приборная панель','Обороты, скорость, передача и контрольные лампы.',[1.4,5,0]);
{const r=.62;n.a(cyl(.68,.3,44,.7),mat.black,.42,1.95,0,0,0,.25).a(tor(.68,.05,10,48).rotateX(PI/2),mat.chrome,.38,2.1,0,0,0,.25);n.a(rod(V(.2,1.35,0),V(.44,1.85,0),.1),mat.black);const c=document.createElement('canvas');c.width=c.height=256;X.gc=c;X.gt=new THREE.CanvasTexture(c);X.gt.encoding=THREE.sRGBEncoding;const k=new THREE.Mesh(new THREE.CircleGeometry(r,48),new THREE.MeshBasicMaterial({map:X.gt,toneMapped:false}));k.position.set(.375,2.12,0);k.rotation.set(-PI/2,0,0);const w=new THREE.Group();w.add(k);k.position.set(0,0,0);k.rotation.set(-PI/2,0,-PI/2);w.position.set(.375,2.12,0);w.rotation.z=.25;n.g.add(w);reg(k,n.p)}
n=part(H,'Электрика','Фара','Светодиодная фара в стальном корпусе: ближний и дальний свет.',[4.8,1.4,0]);const hq=[1.55,.15,-PI/6];
{const p=(g,m,x)=>n.a(g.translate(x,0,0),m,hq[0],hq[1],0,0,0,hq[2]);p(lathe([[.01,-.75],[.4,-.68],[.68,-.4],[.8,0],[.82,.18]],48).rotateZ(-PI/2),mat.paint,0);p(tor(.82,.06,12,56).rotateY(PI/2),mat.chrome,.18);{const q=[];for(let i=0;i<=16;i++){const u=i/16;q.push([.10+.665*u,-.40+.55*u*u])}p(lathe(q,56).rotateZ(-PI/2),mat.refl,0)}p(tor(.765,.03,10,56).rotateY(PI/2),mat.dark,.155);p(cz(.09,.16,24).rotateY(PI/2),mat.steel,-.36);p(sph(.125,24,16).scale(1.25,1,1),mat.lamp,-.20);p(cz(.10,.03,24).rotateY(PI/2),mat.chrome,-.02);S2.forEach(z=>p(rod(V(-.38,0,z*.16),V(-.02,0,z*.09),.012,8),mat.steel,0));p(tor(.70,.016,8,64).rotateY(PI/2),mat.lamp,.125);p(sph(.8,40,20).scale(.22,1,1),mat.glass,.16);S2.forEach(z=>n.a(rod(V(.62,-.1,z*1.05),V(1.5,.12,z*.8),.08),mat.black))}
for(const z of S2){n=part(H,'Электрика',z<0?'Передний левый поворотник':'Передний правый поворотник','Показывает направление манёвра.',[4,1,z*2.6]);n.a(rod(V(.6,-.5,z*1.1),V(.9,-.45,z*1.8),.05),mat.black).a(cz(.19,.28,24).rotateY(PI/2),mat.black,.95,-.45,z*1.92,0,0,-PI/6).a(sph(.165,20,12),z<0?mat.sigL:mat.sigR,1.07,-.52,z*1.92)}
n=part(H,CT,'Тросы и шланги','Трос газа, трос сцепления и тормозной шланг.',[2.4,3.2,0]);
{const a=at(1.6,1),b=at(1.6,-1);n.a(rod(mc(.965,0,.05),mc(.965,.0,.24),.052,18),mat.steel).a(tube([mc(.965,.0,.18),mc(.98,-.02,.36),V(1.0,1.9,.75),V(.98,1.55,.25),V(1.0,1.42,-.45),V(1.02,.75,-1.05),V(1.0,-.1,-1.18),V(.98,-.9,-1.28),V(.74,-1.5,-1.48),V(.25,-1.78,-1.40),V(.06,-2.2,-1.08),V(.06,-2.9,-1.02),V(.06,-3.9,-1.02)],.04,130),mat.black);for(const [q,z,e] of [[a,1,V(-.4,.1,.55)],[b,-1,V(-.35,-.1,-.55)]])n.a(tube([V(q.x+.1,q.y-.15,q.z-z*.2),V(.2,1.95,z*1.5),V(-.36,1.2,z*1.0),V(-.5,.5,z*.76),e],.035,60),mat.black)}
n=part(body,'Электрика','Звуковой сигнал','Электромагнитный гудок на передней части рамы.',[2.6,-.2,-4.6]);n.a(crease(lathe([[0,-.15],[.17,-.15],[.20,-.11],[.33,-.07],[.37,-.02],[.37,.03],[.33,.045],[.29,.02],[.13,-.02],[.11,.03],[0,.03]],44)).rotateZ(-PI/2),mat.black,4.12,6.0,-1.44).a(tor(.345,.028,10,44).rotateY(PI/2),mat.chrome,4.16,6.0,-1.44).a(tor(.24,.010,8,40).rotateY(PI/2),mat.steel,4.137,6.0,-1.44).a(tor(.18,.010,8,40).rotateY(PI/2),mat.steel,4.125,6.0,-1.44).a(cz(.05,.04,6).rotateY(PI/2),mat.steel,4.165,6.0,-1.44);for(const q of S2)n.a(box(.09,.05,.012),mat.steel,3.94,6.0+q*.06,-1.50);n.a(tube([V(3.92,6.03,-1.50),V(3.74,6.2,-1.36),V(3.72,6.6,-1.20)],.03,24),mat.black).a(rod(V(4.02,6.0,-1.44),V(3.80,6.05,-1.02),.05),mat.steel);

// ================= ПОСАДКА, ЭЛЕКТРИКА =================
n=part(body,'Кузов','Седло','Одноместное кожаное седло. Высота посадки около 780 мм.',[-1.6,3.6,0]);
{const st=[[-1.70,.03,8.03,8.07,2],[-1.75,.15,7.98,8.11,2],[-1.93,.29,7.93,8.13,2.2],[-2.3,.5,7.76,8.10,2.3],[-3.2,.95,7.56,8.0,2.4],[-4.2,1.36,7.5,8.05,2.5],[-5.0,1.38,7.55,8.28,2.4],[-5.42,1.10,7.68,8.38,2.3],[-5.68,.74,7.82,8.38,2.2],[-5.82,.36,7.96,8.30,2],[-5.86,.04,8.09,8.17,2]],n0=st.length-1,cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t),at=(f,z)=>{const i=Math.min(n0-1,Math.floor(f)),t=f-i,[x,w,a,b]=[0,1,2,3].map(j=>cr(st[Math.max(0,i-1)][j],st[i][j],st[i+1][j],st[Math.min(n0,i+2)][j],t));return V(x,(a+b)/2,z*Math.max(.01,w))};
 n.a(loft(st,64,90),mat.leather);const p=[];for(let i=0;i<=44;i++)p.push(at(.12+(n0-.2)*i/44,1));for(let i=44;i>=0;i--)p.push(at(.12+(n0-.2)*i/44,-1));n.a(tube(p,.034,260,true),mat.stitch);
 // поддон снизу: стальная чаша, на которую натянута кожа
 n.a(rb(2.5,1.5,.05,.4,.02).rotateX(PI/2),mat.frame,-4.15,7.545,0)}
n=part(body,'Кузов','Пружины седла','Дополнительно смягчают посадку.',[-1.6,2.2,0]);S2.forEach(z=>n.a(spring(.2,.034,.55,4.5),mat.chrome,-4.75,7.09,z*.72).a(cyl(.26,.05,24),mat.steel,-4.75,7.075,z*.72));n.a(rod(V(-4.75,7.0,-1.15),V(-4.75,7.0,1.15),.07),mat.black).a(rod(V(-2.3,7.35,0),V(-2.3,7.75,0),.1),mat.steel);
const EL='Электрика';
n=part(body,EL,'Аккумулятор','12 В. Питает стартер, бортовую сеть и блок управления.',[-2,1.4,3.4]);n.a(rb(1.0,1.05,1.35,.06,.03),mat.black,-3.4,6.2,0).a(cyl(.08,.1,12),mat.copper,-3.1,6.78,.4).a(cyl(.08,.1,12),mat.steel,-3.1,6.78,-.4).a(box(1.02,.3,1.37),mat.blue,-3.4,6.3,0).a(tube([V(-3.1,6.84,.4),V(-2.70,6.82,.3),V(-2.40,6.2,.3),V(-2.36,5.5,.35),V(-1.9,5.36,.4),V(-1.2,5.46,.4),V(-.47,5.48,-.2)],.045),mat.tail);
n=part(body,EL,'Блок управления','Компьютер мотора. Рассчитывает впрыск и момент искры по датчикам.',[-3.4,1.0,-3.4]);n.a(rb(.8,.6,.16,.06,.03),mat.alu,-3.35,5.35,-.45);for(let i=0;i<6;i++)n.a(box(.7,.03,.05),mat.alu,-3.35,5.14+i*.085,-.55);n.a(box(.5,.14,.14),mat.black,-3.35,5.0,-.45);
n=part(body,EL,'Регулятор напряжения','Выравнивает ток генератора и заряжает аккумулятор.',[-3.4,-.6,3]);n.a(rb(.65,.5,.2,.05,.03),mat.black,-3.35,5.37,.5);for(let i=0;i<8;i++)n.a(box(.025,.46,.14),mat.alu,-3.6+i*.075,5.37,.64);
n=part(body,EL,'Проводка','Жгут, который соединяет все приборы.',[0,2.2,-1.8]);n.a(tube([V(3.0,7.58,-.42),V(1.9,7.52,-.42),V(.5,7.36,-.42),V(-1.3,7.24,-.42),V(-2.1,7.17,-.42),V(-2.5,6.96,-.44),V(-3.2,6.83,-.5),V(-4.9,6.83,-.6)],.06,90),mat.black).a(tube([V(-2.24,7.09,-.42),V(-2.36,6.2,-.35),V(-2.38,5.5,-.35),V(-2.95,5.3,-.42)],.045),mat.black).a(tube([V(1.8,7.51,-.42),V(1.95,7.4,-.42),V(1.82,7.33,-.42)],.035),mat.black).a(tube([V(-.4,7.28,-.43),V(-.6,5.6,-.95),V(.2,4.4,-1.05)],.035),mat.black);
for(const z of S2){n=part(body,'Кузов',z>0?'Правая боковая крышка':'Левая боковая крышка','Закрывает аккумулятор и электронику под седлом.',[-1.4,.2,z*4.6]);{const S=k=>{const s=new THREE.Shape(),X_=x=>-3.25+(x+3.25)*k,Y=y=>6.05+(y-6.05)*k;s.moveTo(X_(-2.75),Y(6.75));s.quadraticCurveTo(X_(-3.6),Y(6.95),X_(-4.3),Y(6.6));s.quadraticCurveTo(X_(-3.9),Y(5.7),X_(-3.0),Y(5.1));s.quadraticCurveTo(X_(-2.65),Y(5.0),X_(-2.65),Y(5.5));s.closePath();return s},g=pot(S(1),S(.93),1.14,1.38,.05,1.345);n.a(z>0?g:mirZ(g),mat.paint)}n.a(bolt(.07,.06),mat.chrome,-3.1,6.4,z*1.38).a(bolt(.07,.06),mat.chrome,-2.95,5.45,z*1.38);for(const y of [5.55,6.5])n.a(cz(.05,.42),mat.black,-2.74,y,z*.98)}
// подножки
for(const z of S2){n=part(body,CT,z>0?'Правая подножка':'Левая подножка','Складная опора для ноги с резиновой накладкой.',[0,-.6,z*3.4]);const x=-1.55,y=3.35,o=z>0?1.35:1.2;n.a(rod(V(-2.35,3.6,z*.80),V(x,y,z*(o+.15)),.1),mat.black).a(rod(V(x,y,z*(o+.05)),V(x,y,z*(o+1.35)),.13,20),mat.rubber);for(let i=0;i<8;i++)n.a(rod(V(x,y,z*(o+.35+i*.12)),V(x,y,z*(o+.39+i*.12)),.155,18),mat.rubber);n.a(rod(V(x,y,z*(o+1.35)),V(x,y,z*(o+1.4)),.15,18),mat.chrome)}
n=part(body,CT,'Педаль заднего тормоза','Нажимают правой ногой.',[1.4,-.8,4.4]);X.pb=node(n);X.pb.g.position.set(-1.55,3.35,1.62);X.pb.a(tube([V(0,-.02,0),V(.7,-.05,.08),V(1.4,.12,.15)],.07),mat.alu).a(rb(.32,.1,.4,.04,.03),mat.rubber,1.45,.18,.22);
n=part(body,CT,'Рычаг коробки передач','Первая вниз, остальные вверх. Нажимают левой ногой.',[1.4,-.8,-4.4]);X.gl=node(n);X.gl.g.position.set(-1.55,3.35,-1.5);X.gl.a(tube([V(0,0,0),V(.7,-.02,-.08),V(1.45,.12,-.15)],.07),mat.alu).a(cz(.11,.42),mat.rubber,1.45,.12,-.38).a(rod(V(.85,-.01,-.09),V(.97,.52,.08),.045),mat.steel).a(rod(V(.97,.52,.02),V(.97,.52,.76),.075),mat.steel);
n=part(body,CT,'Тросы газа и сцепления','Идут от рулевой колонки вдоль рамы: один к дросселям, другой к рычагу сцепления на картере.',[1.4,2.6,-1.6]);
n.a(tube([V(3.86,8.17,.55),V(3.1,7.9,.62),V(1.6,7.5,1.08),V(.5,7.08,1.16),V(.05,6.70,.98),V(-.1,6.52,.9)],.035,80),mat.black).a(tube([V(3.99,8.03,-.55),V(3.2,7.75,-.75),V(1.9,7.3,-1.05),V(.3,6.6,-1.3),V(-.55,5.7,-1.05),V(-.75,5.05,-.6)],.035,80),mat.black);
n.a(cyl(.11,.24,18),mat.steel,-.95,4.92,-.45).a(rod(V(-.95,5.03,-.45),V(-.72,5.05,-.62),.05),mat.alu);
n=part(body,WH,'Главный цилиндр заднего тормоза','Педаль толкает поршень, и жидкость по шлангу сжимает задний суппорт.',[-.6,1.6,4.8]);
n.a(cyl(.115,.46,24),mat.alu,-2.5,4.42,1.36).a(cyl(.15,.07,24),mat.alu,-2.5,4.62,1.36).a(cyl(.085,.06,6),mat.steel,-2.5,4.68,1.36).a(cyl(.045,.12,16),mat.steel,-2.5,4.74,1.36);for(let i=0;i<4;i++)n.a(cyl(.125-.012*i,.035,24),mat.rubber,-2.5,4.185-.04*i,1.36);
n.a(rb(.3,.36,.62,.05,.03),mat.frame,-2.5,4.40,1.0).a(tube([V(-2.5,4.10,1.36),V(-2.42,4.02,1.42),V(-2.1,3.96,1.52),V(-1.72,3.5,1.62)],.04),mat.steel);
{const x=-2.26,y=5.06,z=1.22;n.a(cyl(.150,.20,32,.158),mat.fluid,x,y-.06,z).a(cyl(.158,.10,32,.162),mat.pot,x,y+.09,z).a(cyl(.150,.05,32,.150),mat.pot,x,y-.175,z);for(const q of [-.10,.045])n.a(tor(.159,.006,6,36).rotateX(PI/2),mat.pot,x,y+q,z);
 n.a(cyl(.185,.11,32),mat.plastic,x,y+.19,z).a(cyl(.12,.03,28),mat.plastic,x,y+.255,z);for(let i=0;i<20;i++){const a=i*PI/10;n.a(cyl(.014,.10,8),mat.plastic,x+.185*Math.cos(a),y+.19,z+.185*Math.sin(a))}
 n.a(cyl(.05,.10,16),mat.pot,x,y-.24,z).a(tube([V(x,y-.25,z),V(x,y-.40,z+.03),V(-2.33,4.60,1.40),V(-2.40,4.55,1.37)],.042),mat.rubber).a(tor(.052,.012,8,24).rotateX(PI/2),mat.steel,x,y-.27,z);
 n.a(rod(V(-2.6,5.02,.90),V(x-.02,5.02,1.09),.045),mat.frame).a(rod(V(x,5.02,1.04),V(x,5.02,1.10),.075),mat.steel)}
n=part(body,CT,'Боковой упор','На нём мотоцикл стоит с наклоном влево. Если упор опущен, на передаче мотор глохнет.',[.4,-1.6,-3]);X.stand=node(n);X.stand.g.position.set(.2,2.05,-1.12);X.stand.a(rod(V(0,0,0),V(.4,-1.72,-1.78),.1),mat.black).a(rb(.5,.08,.36,.03,.02),mat.black,.42,-1.75,-1.82,-.1).a(cz(.16,.2),mat.steel).a(rod(V(-.15,.1,-.1),V(.12,-.85,-.95),.05),mat.steel);
// ================= МЕЛОЧИ, БЕЗ КОТОРЫХ НЕ ПОЕДЕТ =================
n=part(H,EL,'Замок зажигания','Поворот ключа подаёт питание на мотор и приборы. В положении LOCK блокирует руль.',[5.0,3.4,0]);
n.a(cyl(.165,.20,32),mat.black,.60,1.06,0).a(cyl(.18,.03,36),mat.steel,.60,1.165,0).a(cyl(.085,.05,24),mat.alu,.60,1.195,0).a(rb(.02,.16,.075,.008,.004),mat.steel,.60,1.28,0).a(rb(.05,.18,.20,.02,.014),mat.rubber,.60,1.44,0).a(tor(.055,.009,6,24).rotateY(PI/2),mat.steel,.60,1.56,0).a(decal(6,.10,.10).rotateX(-PI/2),mat.decL,.60,1.1825,.125);
n=part(body,OX,'Расширительный бачок','Антифриз при нагреве расширяется, излишек уходит сюда, а при остывании возвращается в радиатор.',[2.6,2.6,3.4]);
{const x=3.08,y=7.02,z=.40;n.a(rb(.46,.50,.34,.08,.05),mat.pot,x,y,z).a(rb(.466,.25,.346,.075,.05),mat.coolb,x,y-.128,z).a(rb(.40,.03,.36,.012,.01),mat.pot,x,y+.10,z).a(cyl(.075,.08,24),mat.pot,x-.08,y+.28,z).a(cyl(.10,.07,20),mat.blue,x-.08,y+.33,z);for(let i=0;i<10;i++){const a=i*PI/5;n.a(cyl(.012,.06,6),mat.blue,x-.08+.10*Math.cos(a),y+.33,z+.10*Math.sin(a))}
 n.a(decal(22,.20,.10,2),mat.decD,x+.06,y+.10,z+.1715).a(decal(24,.20,.10,2),mat.decD,x+.06,y-.13,z+.1715).a(box(.12,.012,.01),mat.dark,x-.12,y+.06,z+.171).a(box(.12,.012,.01),mat.dark,x-.12,y-.17,z+.171);
 n.a(tube([V(x+.22,y+.14,z),V(x+.42,y+.17,z+.06),V(x+.80,y+.10,z+.18),V(x+1.10,y-.06,z+.27)],.035,34),mat.rubber).a(rb(.07,.24,.03,.02,.008),mat.black,x+.14,y+.34,z-.10).a(cz(.035,.05,6),mat.steel,x+.14,y+.40,z-.07)}
n=part(body,'Колёса и тормоза','Блок ABS','Насос и восемь клапанов. Сбрасывает и возвращает давление в тормозах, если датчик видит, что колесо блокируется.',[-3.2,3.6,-4.2]);
{const x=-1.56,y=5.10,z=-.52;n.a(rb(.42,.34,.24,.04,.02),mat.alu,x,y,z-.08).a(rb(.40,.33,.16,.04,.02),mat.black,x,y,z+.12).a(cz(.13,.16,30).rotateY(PI/2),mat.steel,x+.28,y-.02,z-.08).a(cz(.10,.04,28).rotateY(PI/2),mat.black,x+.37,y-.02,z-.08).a(decal(18,.26,.13,2).rotateY(PI),mat.decD,x,y,z-.2015);
 for(let i=0;i<4;i++){const q=x-.15+i*.10;n.a(cyl(.034,.06,6),mat.steel,q,y+.195,z-.08);const w=V(q,y+.21,z-.08);n.a(i<2?tube([w,V(q,y+.32,z-.16),V(-1.72+i*.06,5.66,-.84),V(-1.62+i*.07,6.9,-.845),V(-1.1,7.16+i*.055,-.74),V(.4,7.42+i*.055,-.60),V(2.4,7.62+i*.05,-.56),V(3.45,7.78+i*.05,-.50)],.018,110):tube([w,V(q+.02,y+.30,z-.02+i*.02),V(-1.95-i*.03,5.24,-.20),V(-2.16,5.05+i*.03,.45),V(-2.26,4.72+i*.04,1.05),V(-2.40,4.63,1.24+(i-2)*.03)],.018,70),mat.steel)}
 n.a(rb(.52,.40,.03,.05,.008).rotateX(PI/2),mat.black,x,y-.19,z).a(rod(V(x-.18,y-.20,z),V(x-.18,4.78,z),.03),mat.black).a(rod(V(x+.18,y-.20,z),V(x+.18,4.78,z),.03),mat.black)}
n=part(body,EL,'Предохранители и реле стартера','Предохранители сгорают первыми и спасают проводку. Реле пропускает к стартеру большой ток по команде маленькой кнопки.',[-3.2,3.4,2.2]);
{const x=-2.34,y=6.48,z=.02;n.a(rb(.24,.40,.30,.04,.02),mat.black,x,y,z).a(rb(.26,.12,.32,.04,.015),mat.plastic,x,y+.17,z).a(decal(20,.22,.11,2).rotateY(PI/2),mat.decL,x+.1225,y-.02,z);
 const fc=[mat.tail,mat.blue,mat.sigR,mat.plate];for(let i=0;i<4;i++)n.a(rb(.05,.09,.035,.012,.006),fc[i],x-.13,y-.02,z-.105+i*.07);
 n.a(cyl(.115,.24,28),mat.black,x,y-.42,z).a(cyl(.122,.03,28),mat.steel,x,y-.53,z);for(const q of S2)n.a(cyl(.026,.08,12),mat.copper,x,y-.27,z+q*.06).a(cyl(.045,.03,6),mat.steel,x,y-.26,z+q*.06);n.a(rb(.03,.80,.10,.012,.008),mat.frame,x-.13,y-.22,z-.16)}
bake();
return X}
