// Звук мотора из физики, а не из записи: давление в двух цилиндрах, выпускные клапаны, волны в трубах.
// Один и тот же код работает в AudioWorklet и, если его нет, в ScriptProcessor.
class EngineCore{
 constructor(sr){this.sr=sr;this.t=0;this.ph=0;this.rpm=0;this.thr=0;this.pops=[];this.seed=12345;this.kick=0;const L=[.74,.83];this.c=[0,.25].map((o,k)=>{const n=Math.round(L[k]/520*sr);return{o,P:1,ch:1,lit:0,fw:new Float32Array(n),bw:new Float32Array(n),n,i:0,lp:0,lp2:0,pv:0,q:0,nz:0,burn:0}});
  this.dc=0;this.tk=[0,0,0];this.te=0;this.n1=0;this.n0=0;this.n3=0;this.kn=1-Math.exp(-2*Math.PI*1100/sr);this.n2=0;this.w=0;this.st=0;this.wu=0;this.sp=0;this.il=0;this.lope=0;this.sk=[0,1,2].map(()=>({a:0,b:0}));this.sf=1;this.pk=[0,0,0];this.d1=0;this.p={rpm:0,thr:0,on:0,cut:0,start:0,open:0,skid:0,knock:0}}
 r(){let x=this.seed|0;x^=x<<13;x^=x>>>17;x^=x<<5;this.seed=x;return x/2147483648}
 pop(g){this.pops.push({k:Math.abs(this.r())<.5?0:1,t:0,g})}
 // out: выпуск (в свёртку), dry: механика, впуск, шина
 run(out,dry){const p=this.p,sr=this.sr,dt=1/sr,N=out.length,G=1.33,R=10.7,a1=1-Math.exp(-2*Math.PI*2600/sr),aT=1-Math.exp(-2*Math.PI*(p.open?5200:3000)/sr);
  for(let j=0;j<N;j++){this.rpm+=(p.rpm-this.rpm)*.0016*48000/sr;this.thr+=(p.thr-this.thr)*.002*48000/sr;const rp=Math.max(0,this.rpm),run=rp>30;
   // неравномерность хода: на холостых вал заметно «дышит» от вспышки к вспышке
   const sl=Math.max(0,1-rp/3200),wob=1+sl*.13*Math.sin(2*Math.PI*(this.ph*2)+1.1)+this.lope+.012*(this.jit||0);this.ph+=rp*wob/120*dt;if(this.ph>=1){this.ph-=1;this.lope=this.r()*sl*.035}
   let x=0,inn=0;const n0=this.r();this.n1+=(n0-this.n1)*.35;this.n2+=(n0-this.n2)*.045;this.n0+=(n0-this.n0)*this.kn;this.n3+=(this.n0-this.n3)*this.kn;
   for(const c of this.c){let q=this.ph-c.o;if(q<0)q+=1;const th=q*4*Math.PI,cs=Math.cos(th),V=1+.5*(R-1)*(1-cs+.12*Math.sin(th)**2),dV=c.V?V-c.V:0;c.V=V;let P=c.P;
    if(run){P*=1-G*dV/V;
     if(q>.5&&q<.79){const pm=.32+.68*Math.min(1,this.thr*1.15+.06*(p.on?1:0)),e=Math.sin((q-.5)/.29*Math.PI),k=Math.min(.5,e*rp*.000030*48000/sr*2+.004),d=pm-P;P+=d*k;inn+=d*e*(1+.8*this.n1);c.lit=0}
     else if(q>=.97||q<.09){if(!c.lit&&q>=.97){c.lit=1;this.jit=this.r();const cy=1+this.r()*(.15+.12*sl+.06*(1-this.thr));c.burn=p.on&&!p.cut&&(this.thr>.03||rp<2300)?cy*(.45+.55*this.wu)*(this.thr<.05?.55:.55+.62*this.thr):(p.on&&this.thr<.03&&this.r()>.86?.35:0)}
      if(c.burn&&c.lit){const u=q>=.97?q-.97:q+.03,du=rp*wob/120*dt/.12;if(u<.12)P+=c.burn*34*du*6*(u/.12)*(1-u/.12)*Math.max(.4,P/9>1?1:.7)*R/V*.55}}}
    // выпускной клапан и труба
    const b=c.bw[c.i];let A=0;if(q>.175&&q<.53){const u=(q-.175)/.355;A=Math.sin(Math.PI*u);A*=A*(u<.5?1.25:1)}
    let pv=1+b*1.9,fl=0;if(A>0&&run){const d=P-pv,s=Math.abs(d);fl=(d<0?-1:1)*Math.min(.62*Math.max(P,pv),Math.sqrt(s*(s+.12)*1.4))*A;const lim=.42*s*V/9;let dm=fl*2100*dt*(9.5/V)*1.7;if(Math.abs(dm)>s*.6)dm=Math.sign(dm)*s*.6;P-=dm}
    if(!(P>.05))P=.05;if(P>90)P=90;c.P=P;c.q+=(fl-c.q)*a1;const aq=Math.abs(c.q),turb=c.q*this.n3*5.2*Math.min(1,aq*aq*5);
    let into=c.q*.52+turb*.55+b*(.86-.5*A);
    for(let m=this.pops.length;m--;){const o=this.pops[m];if(this.c[o.k]!==c)continue;o.t+=dt;const e=o.t/.0021;into+=o.g*(2.6*e*Math.exp(1-e)*(1+.5*this.n1)-1.1*Math.exp(-o.t/.012)*(1-Math.exp(-e))+this.n1*1.2*Math.exp(-o.t/.02));if(o.t>.12)this.pops.splice(m,1)}
    // крутизна фронта: сильная волна в трубе догоняет сама себя
    into=into/(1+.10*Math.abs(into));const f=c.fw[c.i]+0;c.fw[c.i]=into;const y=f+.06*f*Math.abs(f);
    c.lp+=(y-c.lp)*aT;c.lp2+=(c.lp-c.lp2)*(p.open?.6:.32);c.bw[c.i]=-(p.open?.62:.46)*c.lp;if(++c.i>=c.n)c.i=0;x+=(p.open?.55*y+.45*c.lp:c.lp2+.55*(y-c.lp2))}
   this.dc+=(x-this.dc)*.0009;x-=this.dc;
   // механика: клапаны, цепь ГРМ, шестерни
   let m=0;if(run){const c4=(this.ph*8)%1;if(c4<this.te){this.pk[1]=(.7+.5*Math.abs(n0))*.42*Math.max(0,1-rp/3000)*Math.max(0,1-this.thr*2);this.pk[2]=0}this.te=c4;this.pk[1]*=Math.exp(-dt/.0011);this.pk[2]+=dt;m+=this.pk[1]*(Math.sin(this.pk[2]*2*Math.PI*2150)+.45*Math.sin(this.pk[2]*2*Math.PI*3380))*.045}
   if(p.knock){const k2=(this.ph*2)%1;if(k2<this.tk[0])this.tk[1]=1;this.tk[0]=k2;this.tk[1]*=Math.exp(-dt/.006);this.tk[2]+=dt;m+=p.knock*this.tk[1]*(Math.sin(this.tk[2]*2*Math.PI*1130)*.5+Math.sin(this.tk[2]*2*Math.PI*2470)*.3+this.n1*.5)}
   // стартёр: вой редуктора проседает на каждом сжатии
   this.st+=((p.start?1:0)-this.st)*(p.start?.00035:.0009);if(this.st>.002){let ld=0;for(const o of [0,.25]){let q=this.ph-o;if(q<0)q+=1;const w=Math.max(0,Math.cos(2*Math.PI*(q-.93)));ld+=w*w*w}
    this.sf2=(this.sf2||0)+(this.r()-(this.sf2||0))*.0006;this.sp+=(148-44*ld)*(1+this.sf2*3)*(.35+.65*this.st)*dt;const f=2*Math.PI*this.sp;this.sn=(this.sn||0)+((this.n2)*(1+.5*Math.sin(f))-(this.sn||0))*.12;m+=this.st*((.050+.045*ld)*(.8*Math.sin(f)+.62*Math.sin(2*f+.7)+.30*Math.sin(3.02*f)+this.sn*8)+this.n2*ld*ld*.75)}
   this.wu+=((p.on?1:0)-this.wu)*.00005*48000/sr;
   // впуск: глухой всасывающий рык под нагрузкой
   this.il+=(inn-this.il)*.07;m+=this.il*.34*(.25+this.thr);
   // шина: срывы сцепления гуляют по частоте и бьют по трём резонансам, под ними шорох
   if(p.skid>.01){if((j&63)===0)this.sf+=(1+this.r()*.16-this.sf)*.05;let e=0;for(let i=0;i<3;i++){const s=this.sk[i],w=2*Math.PI*[610,935,1490][i]*this.sf*dt,ex=n0*.5+(this.n1*this.n2*9);s.b+=w*s.a;s.a+=-w*s.b-s.a*w*.075+ex*w*.12;e+=s.a*[1,.75,.4][i]}m+=p.skid*(Math.tanh(e*1.1)*.30+(this.n1*.30+this.n2*.9)*.55)}
   out[j]=x;dry[j]=m}}
}
if(typeof registerProcessor==='function')registerProcessor('moto-engine',class extends AudioWorkletProcessor{constructor(){super();this.e=new EngineCore(sampleRate);this.d=new Float32Array(128);this.port.onmessage=v=>{const m=v.data;if(m.pop)this.e.pop(m.pop);else Object.assign(this.e.p,m)}}process(_,o){const a=o[0][0],b=o[1][0];if(a)this.e.run(a,b||this.d);return true}});
if(typeof module!=='undefined')module.exports=EngineCore;
