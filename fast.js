// Ускорение без потери картинки: на собранном мотоцикле сотни деталей рисуются пачками по материалам,
// а для теней и отражения в лужах берутся облегчённые копии тех же форм.
function makeFast(o){const {X,parts,INN,FRAG,DYN,BAR,MIR,swap,damaged}=o,I4=new THREE.Matrix4();
 // одинаковые вершины объединяются: видеокарта считает каждую один раз
 const table=n=>{let c=1024;while(c<n*2)c*=2;return{t:new Int32Array(c).fill(-1),m:c-1}},fb=new Float32Array(1),ib=new Int32Array(fb.buffer);
 const weld=(g,uv)=>{const P=g.attributes.position.array,N=g.attributes.normal.array,U=uv?g.attributes.uv.array:null,n=P.length/3,ip=new Int32Array(P.buffer,P.byteOffset,P.length),{t,m}=table(n),ix=new Uint32Array(n),src=new Uint32Array(n);let k=0;
  for(let i=0;i<n;i++){const a=i*3,nx=Math.round(N[a]*500),ny=Math.round(N[a+1]*500),nz=Math.round(N[a+2]*500);let h=(ip[a]*73856093^ip[a+1]*19349663^ip[a+2]*83492791^nx*15485863^ny*32452843^nz*49979687)>>>0;h=(h^h>>>15)&m;
   for(;;){const j=t[h];if(j<0){t[h]=k;src[k]=i;ix[i]=k++;break}const q=src[j],b=q*3;if(P[a]===P[b]&&P[a+1]===P[b+1]&&P[a+2]===P[b+2]&&nx===Math.round(N[b]*500)&&ny===Math.round(N[b+1]*500)&&nz===Math.round(N[b+2]*500)&&(!U||U[i*2]===U[q*2]&&U[i*2+1]===U[q*2+1])){ix[i]=j;break}h=h+1&m}}
  const p=new Float32Array(k*3),nn=new Float32Array(k*3),u=U?new Float32Array(k*2):null;for(let j=0;j<k;j++){const i=src[j];for(let c=0;c<3;c++){p[j*3+c]=P[i*3+c];nn[j*3+c]=N[i*3+c]}if(u){u[j*2]=U[i*2];u[j*2+1]=U[i*2+1]}}
  return mk(p,nn,u,ix)};
 const mk=(p,n,u,ix)=>{const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(p,3));if(n)G.setAttribute('normal',new THREE.BufferAttribute(n,3));if(u)G.setAttribute('uv',new THREE.BufferAttribute(u,2));G.setIndex(new THREE.BufferAttribute(p.length/3<65536?new Uint16Array(ix):ix,1));return G};
 // облегчённая копия: вершины сводятся к сетке с шагом c (1 = 100 мм), мелочь меньше шага исчезает
 const thin=(g,c,nrm)=>{const P=g.attributes.position.array,N=g.attributes.normal.array,X_=g.index.array,n=P.length/3,{t,m}=table(n),mp=new Uint32Array(n),src=[],K=[];
  for(let i=0;i<n;i++){const a=i*3,x=Math.round(P[a]/c),y=Math.round(P[a+1]/c),z=Math.round(P[a+2]/c);let d=0;if(nrm){const ax=N[a],ay=N[a+1],az=N[a+2];d=(ax>.38?2:ax<-.38?0:1)*9+(ay>.38?2:ay<-.38?0:1)*3+(az>.38?2:az<-.38?0:1)}let h=(x*73856093^y*19349663^z*83492791^d*15485863)>>>0;h=(h^h>>>13)&m;
   for(;;){const j=t[h];if(j<0){t[h]=src.length;mp[i]=src.length;src.push(i);K.push(x,y,z,d);break}const b=j*4;if(K[b]===x&&K[b+1]===y&&K[b+2]===z&&K[b+3]===d){mp[i]=j;break}h=h+1&m}}
  // нормаль и место берутся от самых крупных граней, поэтому большие плоскости освещены как в оригинале
  const Wn=nrm?new Float32Array(src.length*3):null;if(nrm){const Wv=new Float32Array(n);for(let i=0;i<X_.length;i+=3){const a=X_[i]*3,b=X_[i+1]*3,d=X_[i+2]*3,x=P[b]-P[a],y=P[b+1]-P[a+1],z=P[b+2]-P[a+2],X1=P[d]-P[a],Y1=P[d+1]-P[a+1],Z1=P[d+2]-P[a+2],s=Math.hypot(y*Z1-z*Y1,z*X1-x*Z1,x*Y1-y*X1);Wv[X_[i]]+=s;Wv[X_[i+1]]+=s;Wv[X_[i+2]]+=s}
   const best=new Float32Array(src.length).fill(-1);for(let i=0;i<n;i++){const j=mp[i],w=Wv[i];Wn[j*3]+=N[i*3]*w;Wn[j*3+1]+=N[i*3+1]*w;Wn[j*3+2]+=N[i*3+2]*w;if(w>best[j]){best[j]=w;src[j]=i}}}
  const ix=[],same=(a,b)=>K[a*4]===K[b*4]&&K[a*4+1]===K[b*4+1]&&K[a*4+2]===K[b*4+2];for(let i=0;i<X_.length;i+=3){const a=mp[X_[i]],b=mp[X_[i+1]],d=mp[X_[i+2]];if(!same(a,b)&&!same(b,d)&&!same(a,d))ix.push(a,b,d)}
  const p=new Float32Array(src.length*3),q=new Float32Array(src.length*3),U=g.attributes.uv,u=nrm&&U?new Float32Array(src.length*2):null;src.forEach((i,j)=>{for(let c=0;c<3;c++){p[j*3+c]=P[i*3+c];q[j*3+c]=N[i*3+c]}if(Wn){const l=Math.hypot(Wn[j*3],Wn[j*3+1],Wn[j*3+2]);if(l>1e-12)for(let c=0;c<3;c++)q[j*3+c]=Wn[j*3+c]/l}if(u){u[j*2]=U.array[i*2];u[j*2+1]=U.array[i*2+1]}});return mk(p,nrm?q:null,u,new Uint32Array(ix))};
 const merge=L=>{let v=0,t=0;const hu=L.some(([g])=>g.attributes.uv),hn=!!L[0][0].attributes.normal;L.forEach(([g])=>{v+=g.attributes.position.count;t+=g.index.count});const p=new Float32Array(v*3),n=hn?new Float32Array(v*3):null,u=hu?new Float32Array(v*2):null,ix=new Uint32Array(t);let a=0,b=0;
  for(const [g0,M] of L){const g=M.equals(I4)?g0:g0.clone().applyMatrix4(M);p.set(g.attributes.position.array,a*3);if(n)n.set(g.attributes.normal.array,a*3);if(u&&g.attributes.uv)u.set(g.attributes.uv.array,a*2);const q=g.index.array;for(let i=0;i<q.length;i++)ix[b+i]=q[i]+a;a+=g.attributes.position.count;b+=q.length}return mk(p,n,u,ix)};
 const bar=new THREE.Group(),mir=new THREE.Group();X.steer.add(bar,mir);const frames=[X.body,X.E,X.T,X.swing,X.steer,X.fork],B=[],SW=[],PX=[],FP=[],main=new Map(),shF=new Map(),pm=new THREE.MeshBasicMaterial(),px=(g,par)=>{const m=new THREE.Mesh(g,pm);m.userData.prx=1;m.castShadow=true;m.visible=false;m.raycast=()=>{};m.matrixAutoUpdate=false;par.add(m);return m};
 for(const p of parts){const fr=p.h.parent,st=frames.includes(fr)&&!DYN.includes(p.n.g),fg=FRAG.includes(p.name),by=new Map();p.n.g.updateMatrix();
  for(const k of p.meshes){if(k.isInstancedMesh||k.geometry.index||!k.geometry.attributes.normal)continue;const m=k.userData.mat;k.geometry=weld(k.geometry,!!(m.map||m.alphaMap||m.bumpMap));k.userData.lods=[k.geometry,thin(k.geometry,.018,true),thin(k.geometry,.05,true)];SW.push(k);
   if(k.userData.cs!==false&&!m.transparent&&!m.alphaTest){k.userData.px=1;k.castShadow=false;const e=by.get(k.parent)||[];e.push([thin(k.geometry,.045,false),I4,k]);by.set(k.parent,e)}
   if(st&&k.parent===p.n.g&&!INN.includes(p.name)&&!m.transparent){const par=BAR.includes(p.name)?bar:MIR.includes(p.name)?mir:fr,M=swap(m),key=par.uuid+M.uuid+(fg?p.name:''),e=main.get(key)||{par,M,L:[],Y:[],Z:[],part:fg?p.name:null};e.L.push([k.geometry,p.n.g.matrix]);e.Y.push([k.userData.lods[1],p.n.g.matrix]);e.Z.push([k.userData.lods[2],p.n.g.matrix]);main.set(key,e);k.userData.bt=1}}
  for(const [g,L] of by){const c=st&&g===p.n.g&&!fg&&!INN.includes(p.name),q=px(L.length>1?merge(L):L[0][0],g);PX.push({q,L:L.map(e=>e[2]),st:c});if(c){const par=BAR.includes(p.name)?bar:MIR.includes(p.name)?mir:fr,e=shF.get(par)||[];e.push([q.geometry,p.n.g.matrix]);shF.set(par,e)}}}
 for(const e of main.values()){const g0=merge(e.L),m=new THREE.Mesh(g0,e.M);m.receiveShadow=true;m.castShadow=false;m.raycast=()=>{};m.visible=false;m.userData.lods=[g0,merge(e.Y),merge(e.Z)];m.matrixAutoUpdate=false;e.par.add(m);B.push({m,part:e.part});SW.push(m)}
 for(const [par,L] of shF)FP.push(px(merge(L),par));
 let on=false,cur_=0;const ctr=new THREE.Vector3(0,5,0);return{bar,mir,B,PX,FP,
  // act — мотоцикл собран и ничего не выделено: рисуем пачками
  sync(act){on=act;for(const b of B)b.m.visible=act&&!(b.part&&damaged(b.part));for(const p of PX)p.on=p.L.some(k=>k.userData.vis&&k.userData.cs);if(act)for(const k of SW)if(k.userData.bt&&!damaged(k.userData.part.name))k.visible=false},
  shadow(v){for(const f of FP)f.visible=v&&on;for(const p of PX)p.q.visible=v&&p.on&&!(on&&p.st)},
  // детализация по расстоянию: копия берётся, только когда её отличие меньше половины точки экрана
  lod:0,mg:10.5,tol:1,set(l){if(l===cur_)return;cur_=l;for(const k of SW)k.geometry=k.userData.lods[l]},
  pick(cam,h){const d=Math.max(1,ctr.distanceTo(cam.position)-this.mg),ppu=h*cam.projectionMatrix.elements[5]*.5/d,h_=this.lod;const e=x=>x*.5*ppu;this.lod=e(.05)<(h_===2?.55:.45)*this.tol?2:e(.018)<(h_>=1?.55:.45)*this.tol?1:0;return this.lod},
  refl(v){this.set(v?2:this.lod)}}}
