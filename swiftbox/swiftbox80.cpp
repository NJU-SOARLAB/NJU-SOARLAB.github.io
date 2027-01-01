#include<algorithm>
#include<array>
#include<cmath>
#include<cstdint>
#include<cstring>
#include<limits>
#include<memory>
#include<numeric>
#include<stddef.h>
#include<utility>
#include<vector>
#define a float
#define an std::
#define ab for(int
#define t return
#define c int
#define q const
#define bG __attribute__((visibility("default")))
#define aD ;for(
#define O .data()
#define bT constexpr
#define v auto
#define T struct
#define D an max(
#define as ab i=0;i<
#define H an min(
#define ao )t false;
#define Y an abs(
#define aq .resize(
#define K score
#define ck .candidates
#define aB ab n=0;n<
#define z ;if(
#define cE false;
#define cl false
#define aP threshold
#define aJ inline
#define aV continue;
#define eI u.aW(),u.aW(),u.aW(),u.aW(
#define au ;i++)
#define R void
#define ad ){if(
#define bp sb_detector
#define bb sb_box
#define aX unsigned
#define V size
#define av .label
#define aE stride
#define at [b]
#define bc an sqrt(
#define aw .aK()
#define bh density
#define cF }namespace sb{
#define dv template<class
#define aY B.bq(f
#define J (b
#define bU sb_options
#define bV ab b=0;b<
#define Q b)
#define cG SB_MAX_PASSES
#define by .begin()
#define aF ae<a>
#define bd ;n++)
#define bW }else if(
#define bH uint32_t
#define cm c af,c ah,
#define aQ b[i]
#define ee q{aR u;as 8 au u.g[i]=g[i]
#define ef (c f,c k,c x,c y)
#define bX an copy_n
#define cn b.passes
#define cH =c(u.cI())
#define az bool
#define aC .5f
#define bz static
#define bY *(j+1)
#define co break;}}
#define cp .clear()
#define dw /((p+.02f)*e.
#define eg dv It,class eJ>aJ R
#define bZ (q dx&B
#define Z 1.f
#define bj .h at
#define fR ef q{v o=ii O+k bY,b=ii O+y bY;t J
#define ca .end()
#define cZ .push_back
#define eK ||af<1||af>65536||ah<1||ah>65536||
#define aS c d
#define aT );}}
#define br b[n]
#define bI [i+n]
#define ai d)
#define cq [k*j+f]
#define cr ;b[p+
#define cs ,k,x,y)
#define ct ((R)0)
#define cJ operator
#define cK ab k=0;k<
#define cL ab f=0;f<
#define da an fill_n
#define cM ;as ag au
#define cN ){b.V=
#define aZ )q{t
#define aj 0.f
#define dy x0,y0,x1,y1
#define dz SB_BALANCED
#define eL ca,[](q cu&W,q cu&r){t W.K>r
#define eM (q eN&C,q a*data,cO*eO,c A){
#define cP Y b.g[
#define eP ii aq(j+1)*(m+1));da(ii O,j+
#define db nullptr;
#define dc an array<
#define eh (It g,It e
#define ei c n=c(an floor(
#define ej .emplace_back(
#define eQ ab n=16;n<32 bd b bI=g bI
#define bk h[d
#define bA data
#define bl c b
#define ek ){cQ=cE t 0;}
#define cb );}aJ
#define dA SB_DETAIL
#define dB .first[i]
#define bs b ck
#define cR sizeof
#define cS size_t
#define dd M[i][n]
#define de SB_FAST
#define eR fR[x]-o[x])-J[f]-o[f]
#define bB true
#define aG aC)
#define aH bT c
#define dC an memcpy
#define dD aB ar bd
#define eS *int64_t J)/(4*ai),
#define bJ ax(f
#define bK g[3]
#define bL q bb
#define bM c l
#define df assign
#define dg ar==20
#define dh as A au
#define el aB A;n++ad
#define eT eh,It end,eJ dE){an
extern "C"{typedef T bp bp;typedef T{a dy;a K;c label;}bb;typedef T{c V;c candidates;c bh;a aP;a nms;c passes;}bU;enum sb_format{SB_BGR=0,SB_RGB=1,SB_BGRA=2,SB_RGBA=3};enum sb_preset{de=0,dz=1,dA=2,SB_QUALITY=3};enum{cG=18};cF eg fS eT partial_sort(g,e,end,dE);}eg cv eh,eJ dE){an sort(g,e,dE);}eg fT eT nth_element(g,e,end,dE);}dv It>aJ R cv eh){cv(g,e,[](v W,v r){t W<r;});}cF dv dF>using ae=an vector<dF>;using ak=aX char;aH di=4;aH fU=320;aJ c cc(c f,c Q{t D 0,H f,Q cb a cT(a f,a b,a ai{t D b,H d,f)cb a sq(a f){t f*f;}T bi{c dy;c j(aZ x1-x0;}c m(aZ y1-y0;}c aK(aZ j()*m(aT;aJ c eU(bi g,bi e){t D 0,H g.x1,e.x1)-D g.x0,e.x0))*D 0,H g.y1,e.y1)-D g.y0,e.y0)cb a gN(bi g,bi e){c i=eU(g,e);t a(i)/D 1,g aw+e aw-i);}T dG{ak e,B,u,U;};T eV{c g,e,h;};aJ eV eW(c i,bl,aS ad b>2*ai{t{c((4*i+1)eS c((4*i+3)eS 128};}a o=(i+aG*a J)/d-aC;ei o));t{cc(n,b-1),cc(n+1,b-1),c((o-n)*256+aG};}T fV{a U,W,r,fW;};T fX{a dj[8],dH[8];};T aL{a f,k;aL cJ+(aL g aZ{f+g.f,k+g.k};}aL cJ-(aL g aZ{f-g.f,k-g.k};}a bt(aZ f+k;}};T eX{T eY{a f,k,g,e;ak i,n;int8_t L,P;};bz aH bC=64,dI=2*bC+1;c dJ[511]{};eY eZ[dI*dI]{};bz c dK(bl ad b<=24)t b z b<=40)t 24+J-24)*2 z b<=56)t 56+J-40)*4;t 120+J-56)*17;}eX(){ab r=0;r<=255;r++){c i=0;while(i<bC&&2*r>dK(i)+dK(i+1))i++;dJ[255+r]=bC+i;dJ[255-r]=bC-i;}ab k=-bC;k<=bC;k++)ab f=-bC;f<=bC;f++){bM=dK(Y f)),p=dK(Y k));c s=D l,p),w=H l,p);a M=a(w)/D 1,s);a b=M*(2.54f-.54f*M)z p>l)b=4.f-b z(f<0)!=(k<0))b=8.f-b z k<0)b+=8.f;a bt=s+.375f*w;a bu=s<3?aj:Z/(Z+.005f*bt);aS=c J);a e=bt*bu*J-ai;eZ[(k+bC)*dI+f+bC]={l*bu,p*bu,bt*bu-e,e,ak(d&7),ak((d+1)&7),int8_t((d&8)?-1:1),int8_t(((d+1)&8)?-1:1)};}}q eY&cJ()(c f,c k aZ eZ[dJ[k+255]*dI+dJ[f+255]];}};T dx{c j=0,m=0;c aA=0,cd=0,bv=4;a sx=0,sy=0;ae<dG>dk;ae<eV>dl;ae<aL>ii;ae<fX>ce;ae<fV>dL;R fa(cm c V){bl=D af,ah);j=D 16,c(a(V)*af/(di*Q+aG);m=D 16,c(a(V)*ah/(di*Q+aG);aS=H j,m);bv=D di,(fU+d-1)/ai;sx=a(af)/j;sy=a(ah)/m;aA=j*bv;cd=m*bv;}R resize(q ak*d,cm c aE,bM,az p,c V){fa(af,ah,V);dk aq aA*cd);dl aq aA);cL aA;++f){dl[f]=eW(f,af,aA);dl[f].g*=l;dl[f].e*=l;}cK cd;++k){v r=eW(k,ah,cd);q ak*g=d+cS(r.g)*aE,*e=d+cS(r.e)*aE;dG*fY=dk O+k*aA;cL aA;++f){v P=dl[f];v dm=[&](c Q{c o=g[P.g+b]*(256-P.h)+g[P.e+b]*P.h;c N=e[P.g+b]*(256-P.h)+e[P.e+b]*P.h;t ak((o*(256-r.h)+N*r.h+32768)>>16);};ak s=dm(p?2:0),w=dm(1),G=dm(p?0:2);fY[f]={s,w,G,ak((G+2*w+s+2)>>2)};}}}R fZ(){bz q eX ga;ce.df(j*m,{});dL.df(j*m,{});eP 1,aL{});c cw=D 1,bv/di);ab d=0;d<m;d++){aL s{};ii[(d+1)bY]={};ab l=0;l<j;l++){c N=d*j+l;v&B=ce[N];c U=0,W=0,r=0,S=0;aL p{};ab w=0;w<bv;w++){c k=d*bv+w;q dG*o=dk O+k*aA;q dG*P=o-H k,cw)*aA,*e=o+H cd-1-k,cw)*aA;ab G=0;G<bv;G++){c f=l*bv+G;v C=o[f];U+=C.U;W+=C.u-C.B;r+=C.e-C.B;S+=D C.u,D C.e,C.B))-H C.u,H C.B,C.e));c aa=c(o[H aA-1,f+cw)].U)-o[D 0,f-cw)].U;c al=c(e[f].U)-P[f].U;q v&b=ga(aa,al);p.f+=b.f;p.k+=b.k;B.dj[b.i]+=b.g;B.dj[b.n]+=b.e;B.dH[b.i]+=b.g*b.L;B.dH[b.n]+=b.e*b.P;}}a M=Z/(bv*bv)z bv!=di)aB 8 bd{B.dj[n]*=16*M;B.dH[n]*=16*M;}dL[N]={U*M,W*M,r*M,S*M};s=s+aL{p.f*M,p.k*M};ii[(d+1)bY+l+1]=ii[d bY+l+1]+s;}}}R bw(q ak*b,cm c aE,aS,az l,c V,az p=cl){resize J,af,ah,aE,d,l,V)z p)cK cd;k++)an reverse(dk O+k*aA,dk O+(k+1)*aA);fZ();}aL bq eR aT;aH ar=80;aH gb=5;aH gO=8;aH fb=80;T bD{a f,k,x,y,gc;a j(aZ x-f;}a m(aZ y-k;}a aK(aZ j()*m(aT;aJ a dM(bD g,bD e){t D aj,H g.x,e.x)-D g.f,e.f))*D aj,H g.y,e.y)-D g.k,e.k));}T fc{a mu,aM,dn,gd,bE,ge,gf,gg;};using cO=dc a,ar>;T gh{c fd,label;a h[fb];};T gi{a bq=0,bu=0,be=-8,X=0,fe=0,dN=0;R add(a M,a j,a aI,a Q{a g=M*j;bq+=g;bu+=j z M>be){be=M;dN=b;}if(M>aI)X++;fe+=j*D M-.6f,aj);}R em(a*h,a M)q{h[0]=be;h[1]=M-be;h[2]=bq/(bu+.01f);h[3]=M-h[2];h[4]=fe/(bu+.75f);h[5]=bu;h[6]=X;h[7]=dN;}};T gj{ae<cO>M;ae<c>cx;ae<gh>cf;R en(q bD*ay,c A,q cO*aI,q fc*st,c G,a af,a ah,q a*cU,c aE){cf cp;M aq A)z A<1)t;cx aq A);a aa=1/af,al=1/ah;G=H A,G);cO be,ax{},s{};be.fill(-1000.f);dh{dD{a o=(aI[i][n]-st[n].mu)*st[n].aM;dd=o;be[n]=D o,be[n]);ax[n]+=o;s[n]+=o*o;}}dD{ax[n]/=A;s[n]=bc D.01f,s[n]/A-ax[n]*ax[n]));}bV ar;b++){an iota(cx by,cx ca,0);v gk=[&](c g,c e){t M[g]at>M[e]at;};fS(cx by,cx by+G,cx ca,gk);ab P=0;P<G;P++){c i=cx[P];a L=M[i]at;v e=ay[i];a aK=e aw;q v&l=st at;cf ej);v&aN=cf.back();aN.fd=i;aN av=b;a*h=aN.h;a N=-20,ba=-20,cy=0,dp=0;c dq=0;aB ar;n++ad n==Q aV N=D N,dd);ba=D ba,be[n]);cy+=dd;dp+=sq(dd);dq+=dd>L;}h[0]=L;h[1]=L-be at;h[2]=P;h[3]=L-N;h[4]=N;h[5]=cy;h[6]=dp;h[7]=L-ba;h[8]=dq;h[9]=ax at;h[10]=s at;h[11]=(L-ax at)/s at;h[12]=aI[i]at;h[13]=be at;h[14]=L-ax at;h[15]=e.gc;a dO=e.j()/(e.j()+e.m()),V=bc aK*aa*al);a bf=(e.k+e.y)*al-1,gl=(e.f+e.x)*aa-1;h[16]=V;h[17]=dO;h[18]=(dO-l.dn)*l.gd;h[19]=Y h[18]);h[20]=Y gl);h[21]=bf;h[22]=Y bf);h[23]=Y bf-l.gg);h[24]=l.gf;h[25]=(V-l.bE)*l.ge;h[26]=e.j()*aa;h[27]=e.m()*al;h[28]=(e.f<=.01f)+(e.x>=af-.01f)+(e.k<=.01f)+(e.y>=ah-.01f);h[29]=D h[26],h[27]);h[30]=l.bE;h[31]=l.dn;gi eo,bm,dP;a p=0,dQ=0,ff=0,fg=0,fh=0;a bn=-10.f;el i==n)aV v g=ay[n];a S=dM(g,e);a w=M[n]at z S<.02f*aK){bn=D bn,w);aV}a d=S/(aK+g aw-S)z d<.055f)aV a W=S/H aK,g aw)z W>.57f ad g aw<aK)eo.add(w,W*d,L,ai;else bm.add(w,W*d,L,ai;}if(d>.18f){dP.add(w,d*d,L,ai;a j=sq(D.0f,w-.15f))*d*d;p+=j;dQ+=j*((g.f+g.x)-(e.f+e.x));ff+=j*((g.k+g.y)-(e.k+e.y));fg+=j*g.j();fh+=j*g.m(aT eo.em(h+32,L);bm.em(h+40,L);dP.em(h+48,L);h[56]=eo.be-bm.be;h[57]=h[34]-h[42];h[58]=Y dQ)dw j());h[59]=Y ff)dw m());h[60]=fg dw j());h[61]=fh dw m());h[62]=p;h[63]=L-bn z cU){aH gm[]={9,10,11,12,19,26,33,40,41,42,43,44,45,46};aB 14 bd h[64+n]=cU[aE*i+gm[n]];}h[78]=L+2.f*V-.35f*be at;h[79]=L+.75f*(h[36]-h[44]aT}};T dR{ak dy;dR()=default;dR ef:x0(ak(f)),y0(ak(k)),x1(ak(x)),y1(ak(y)){}cJ bi(aZ{dy};}c aK(aZ bi(*this)aw;}};T cu:dR{a K;};T ep{c af=0,ah=0,fi=-1;ae<dR>ay;ae<an pair<c,c>>bF;R en(c j,c m,c bh ad j==af&&m==ah&&bh==fi)t;af=j;ah=m;fi=bh;ay cp;bz bT a s[]={.564f,.740f,.944f,1.217f,1.545f,1.927f};bF cp;a w=bh>0?4.75f:6.25f;a bE=bh>0?1.314f:1.375f aD a L=w;L<1.25f*bc a(j*m));L*=bE){for(a g:s){c x=c(L*g+aG,y=c(L/g+aG z x>j*1.17f||y>m*1.17f||x<3||y<3)aV bF ej H j,x),H m,y)aT bF ej j,m);cv(bF by,bF ca);bF.erase(an unique(bF by,bF ca),bF ca);a ac=bh>1?.165f:bh==1?.215f:.245f aD v[x,y]:bF){q bM=D 1,c(x*ac+aG),p=D 1,c(y*ac+aG);bl=(j-x+l-1)/l,d=(m-y+p-1)/p;ab n=0;n<=d bd{c k=(n*(m-y)+d/2)/D 1,ai;ab i=0;i<=b au{c f=(i*(j-x)+b/2)/D 1,Q;ay cZ({f,k,f+x,k+y}aT}}};aH aO=48;aJ R fj bZ,bi e,a*Q{c f=e.x0,k=e.y0,x=e.x1,y=e.y1;c j=x-f,m=y-k;aS=(j+5)/8,l=(m+5)/8;c U=H f,ai,u=H B.j-x,ai,P=H k,l),r=H B.m-y,l);aL ba=aY cs;a aK=a(j*m),bf=Z/aK;a ax=ba.bt()*bf;a aM=Z/(ax+5.f);a w=a(j)/B.j,G=a(m)/B.m;a bm=a(j)/(j+m);b[0]=w;b[1]=G;b[2]=w*G;b[3]=Y w-G);b[4]=Y a(x+f)/B.j-Z);b[5]=a(y+k)/B.m-Z;b[6]=Y b[5]);b[7]=bm;b[8]=Y bm-aG;b[9]=aM;b[10]=ax;b[11]=ba.f*bf*aM;a N=aj,S=aj,aa=10.f;v aU=[&](c p,aL g,aL bn,aL dO,a dP,a al,az aN){a h=Z/dP;a A=(aN?g.f:g.k)*h,C=(aN?g.k:g.f)*h;a s=al>0?dO.bt()/al:ax;a dp=(aN?bn.f:bn.k)*h;a dq=A/(2.f+dp*aC+C*.75f+ax*.25f);a dQ=(A-aC*s)/(5.f+s*aC+ax)cr 0]=A*aM cr 1]=C*aM cr 2]=dp*aM cr 3]=s*aM cr 4]=dq cr 5]=dQ cr 6]=al==0;N+=A;S+=s;aa=H aa,dq);};aU(12,aY,k,f+d,y),aY+d,k,f+2*d,y),aY-U,k,f,y),d*m,U*m,bB);aU(19,B.bq(x-d cs,B.bq(x-2*d,k,x-d,y),B.bq(x,k,x+u,y),d*m,u*m,bB);aU(26,aY,k,x,k+l),aY,k+l,x,k+2*l),aY,k-P,x,k),l*j,P*j,cl);aU(33,aY,y-l,x,y),aY,y-2*l,x,y-l),aY,y,x,y+r),l*j,r*j,cl);b[40]=N*aM;b[41]=S*aM;b[42]=aa;b[43]=(N+4.f)/(S+12.f);b[44]=aY+d,k+l,x-d,y-l).bt()/((j-2*ai*(m-2*l))*aM;b[45]=Y b[12]-b[19])+Y b[26]-b[33]);b[46]=H b[17],b[24])+H b[31],b[38]);b[47]=Z;}aH fk=96;T aR{a g[8];aR cJ+(q aR&e)ee+e.g[i];t u;}aR cJ-(q aR&e)ee-e.g[i];t u;}aR er(a Q ee*b;t u;}a bg(c Q q{t D aj,g[b+4]-sq(g at));}a cV(q aR&C aZ Y g[0]-C.g[0])+.75f*(Y g[1]-C.g[1])+Y g[2]-C.g[2])aT;T fl{c j=0,m=0;ae<aR>ii;R bw bZ){j=B.j;m=B.m;eP 1,aR{});cK m;k++){aR es{};ii[(k+1)bY]={};cL j;f++){v g=B.dL cq;a ce=0 aD a r:B.ce cq.dj)ce+=r*(Z/16.f);es=es+aR{{g.U,g.W,g.r,ce,sq(g.U),sq(g.W),sq(g.r),sq(ce)}};ii[(k+1)bY+f+1]=ii[k bY+f+1]+es;}}}aR aK eR);}aR ax ef q{t aK(f cs.er(Z/((y-k)*(x-f)));}R gn bZ,bi w,a*h)q{fj(B,w,h);c f=w.x0,k=w.y0,x=w.x1,y=w.y1;c p=(x-f+5)/8,s=(y-k+5)/8;c g=D 0,f-p*2),e=D 0,k-s*2);c G=H j,x+p*2),N=H m,y+s*2);v r=aK(f cs;v b=r.er(Z/w aw);v l=(aK(g,e,G,N)-r).er(Z/D 1,(G-g)*(N-e)-w aw));v bm=bJ+p,k+s,x-p,y-s);a S=bc b.bg(0)+aC*J.bg(1)+b.bg(2))+100.f);h[48]=b.bg(0);h[49]=b.bg(1)+b.bg(2);h[50]=b.bg(3)/sq(5+b.bK);h[51]=b.cV(l)/S;h[52]=cP 0]-l.g[0]);h[53]=cP 1]-l.g[1])+cP 2]-l.g[2]);h[54]=b.cV(bm)/S;h[55]=J.bK+3.f)/(l.bK+5.f);h[56]=J.bg(0)+200)/(l.bg(0)+400);h[57]=J.bg(3)+36)/(l.bg(3)+36);h[58]=cP 1])+cP 2]);h[59]=cP 0]-128);a aa=10.f,aN=aj,ba=aj,bf=aj;v dS=[&](aS,q aR&in,q aR&am,q aR&go){a al=in.cV(am);a bn=b.cV(am);a U=bc 100+in.bg(0)+am.bg(0));bk]=al/S;bk+1]=al/U;bk+2]=(bn-b.cV(in))/S;bk+3]=al/(go.cV(in)+10.f);bk+4]=Y in.g[0]-am.g[0])/(in.bK+am.bK+10);bk+5]=Y in.g[1]-am.g[1])+Y in.g[2]-am.g[2]);bk+6]=Y in.bK-am.bK)/J.bK+5);bk+7]=bc in.bg(3)+1)/(in.bK+5);aa=H aa,bk]);aN+=bk];ba+=bk+3];bf+=bk+2];};dS(60,bJ,k,f+p,y),f>g?ax(g,k,f,y):l,bJ+p,k,f+2*p,y));dS(68,ax(x-p cs,G>x?ax(x,k,G,y):l,ax(x-2*p,k,x-p,y));dS(76,bJ,k,x,k+s),k>e?bJ,e,x,k):l,bJ,k+s,x,k+2*s));dS(84,bJ,y-s,x,y),N>y?bJ,y,x,N):l,bJ,y-2*s,x,y-s));h[92]=aa;h[93]=aN;h[94]=ba;h[95]=bf;}};T gp{a dr[aO]{};a K bZ,bi u)q{c f=u.x0,k=u.y0,x=u.x1,y=u.y1;c j=x-f,m=y-k,b=(j+5)/8,d=(m+5)/8;aL s=aY cs;aL U=aY,k,f+b,y),g=B.bq(x-b cs;aL P=aY,k,x,k+ai,e=aY,y-d,x,y);a l=j/a(B.j),p=m/a(B.m);a N=(f+x)/a(B.j)-Z,w=(k+y)/a(B.m)-Z;a dn=a(j)/(j+m);v o=dr;a L=o[0]*l+o[1]*p+o[2]*l*p+o[3]*Y l-p)+o[4]*Y N)+o[5]*w+o[6]*Y w)+o[7]*dn+o[8]*Y dn-aG+o[47];a G=s.bt(),S=Z/(G+5.f*j*m);a aa=(U.f*(o[12]+o[40])+g.f*(o[19]+o[40])+U.k*o[13]+g.k*o[20]+o[45]*Y U.f-g.f))*j/b;a al=(P.k*(o[26]+o[40])+e.k*(o[33]+o[40])+P.f*o[27]+e.f*o[34]+o[45]*Y P.k-e.k))*m/d;t L+o[10]*G/(j*m)+(o[9]*j*m+o[11]*s.f+aa+al)*S;}R gq bZ,q ep&g,c A,ae<cu>&am)q{am cp;am.reserve(g.ay.V())aD v u:g.ay)am cZ({u,K(B,u)})z c(am.V())>A){fT(am by,am by+A,am eL.K;});am aq A aT};template<c gr>T fm{c bN=0,cg=0;a ch=0;ae<ak>et;aF fn,fo;dv dT>az dU(dT&u ad bN<1||bN>6||cg<1||cg>2048 ao ch=u.aW();et aq cg*bN)aD v&h:et){h=u.bO()z h>=gr ao}u.bP(fn,cg*bN);t u.bQ(fo,cg,1<<bN);}a fp(q a*h)q{a r=ch;ab i=0,n=0;i<cg au{bl=0;ab m=0;m<bN;m++,n++)b|=(h[et[n]]>fn[n])<<m;r+=fo[(i<<bN)+b];}t r*2.f;}a K(q a*h aZ Z/(Z+an exp(cT(-fp(h),-40.f,40.f))aT;T gs{gp fq;fm<fk>bR;a ch=aj,dm=aj;R K bZ,q ep&g,c bo,fl&dV,ae<cu>&fr)q{fq.gq(B,g,bo,fr);dV.bw(B)aD v&e:fr){a h[fk];dV.gn(B,e,h);e.K=bR.fp(h)+ch*(h[0]+h[1])+dm*e.K;}}bz R gt(ae<cu>&eu,ae<cu>&am,c A,a aP){am cp;cv(eu by,eu eL.K;})aD v&b:eu){c aK=b aw;az d=bB aD v&l:am ad eU J,l)*(1+aP)>aP*(aK+l aw)){d=cE co if(ai{am cZ J)z c(am.V())==A)co}};aH bx=24;aH cz=8*8*bx+aO;aH cW=(cz-aO)/2;T dW{a h[bx];};T ev{c j=0,m=0,ac=1;ae<dW>cX;ae<dW>ew;R bw bZ,c aE){ac=aE;j=(B.j+ac-1)/ac;m=(B.m+ac-1)/ac;ew aq 2*j);cX aq j*m);cK m;++k){cL j;++f){v&g=cX cq;g={};c A=0;ab n=k*ac;n<H(k+1)*ac,B.m);++n)ab i=f*ac;i<H(f+1)*ac,B.j);++i){v&W=B.ce[n*B.j+i];v p=B.dL[n*B.j+i];bV 8;++Q{g bj+=W.dj at;g.h[8+b]+=W.dH at;}g.h[16]+=p.U;g.h[17]+=p.W;g.h[18]+=p.r;g.h[19]+=p.fW;++A;}a M=Z/A;bV 20;++Q g bj*=M;bV 8;++Q g.h[20]+=g bj;}}cK m;k++){v*w=cX O+k*j;v*d=ew O+(k%2)*j;bX(w,j,ai;q v*N=k?ew O+((k+1)%2)*j:d,*S=k+1<m?w+j:d;cL j;f++){c U=f?f-1:f,u=f+1<j?f+1:f;a*h=w[f].h;v&o=d[f];v cy=[&](c Q{t(N[f]bj+S[f]bj+d[U]bj+d[u]bj)*.25f;};a bt=cy(20),s=o.h[20];a aM=Z/(.57f*s+.43f*bt+37.f);a l[16];bV 8;b++){a W=(.68f*o bj+.32f*cy J))*aM;a G=(.68f*o.h[b+8]+.32f*cy J+8))*aM;h at=bc H.50f,W)*.50f);l at=W+G;l[b+8]=W-G;}bV 8;b++){a r=(l[2*b]*2.f+l[2*b+1]+l[(2*b+15)&15])*.25f;h[b+8]=bc cT(r,0,aG*aG;}h[16]=(o.h[16]-128.f)*(Z/290.f);h[17]=cT(o.h[17]/137.f,-aC,aG;h[18]=cT(o.h[18]/137.f,-aC,aG;h[19]=H aC,o.h[19]/190.f);h[20]=s/(s+225.f)*aC;h[21]=cT((o.h[16]-cy(16))*.0065f,-aC,aG;h[22]=(s-bt)*aM*.22f;h[23]=.25f;}}}R ex(bi p,a*ai q{q a w=p.j()/(6.f*ac),G=p.m()/(6.f*ac);a x0=a(p.x0)/ac-aC-aC*w,y0=a(p.y0)/ac-aC-aC*G;c s[8],N[8];a S[8];as 8;++i){a f=x0+w*i;ei f));s[i]=cc(n,j-1);N[i]=cc(n+1,j-1);S[i]=f-n z f<-.55f||f>j-.45f)s[i]=-1;}as 8;++i){a k=y0+G*i z k<-.55f||k>m-.45f){da(d,bx*8,aj);d+=8*bx;aV}ei k));v o=cX O+cc(n,m-1)*j,aa=cX O+cc(n+1,m-1)*j;a h=k-n;ab l=0;l<8;++l,d+=bx){c U=s[l],u=N[l];a g=S[l]z U<0){da(d,bx,aj);aV}a W=(1-g)*(1-h),r=g*(1-h),P=(1-g)*h,L=g*h;bV bx;++Q d at=W*o[U]bj+r*o[u]bj+P*aa[U]bj+L*aa[u]bj;}}}};T fs{dc ev,4>ey;R bw bZ){as 4 au ey[i].bw(B,1<<i);}R ex(q dx&ds,bi e,a*Q q{c g=e aw;aS=(g>=100)+(g>=400)+(g>=1600);ey[d].ex(e,Q;fj(ds,e,b+8*8*bx aT;cF cF aH ft=4;aH cA=bx*ft*ft;aH ag=32;aJ c gu(c n){t n<8?(-n&7):(n<16?8+((4-n)&7):n cb R gv(q ev&dt,c f,c k,a*Q{ab n=-1;n<=2;++n){q v*o=dt.cX O+cc(k+n,dt.m-1)*dt.j z f>=1&&f+2<dt.j){dC J,o+f-1,4*cR(dW));}else{ab i=-1;i<=2 au dC J+(i+1)*bx,o+cc(f+i,dt.j-1),cR(dW));}b+=4*bx;}}T dX{c X=0;aF ez;aF eA,fu,eB;R set(q a*o,q a*d,q a*L,c Q{X=b;bM=cA+1;ez.df(o,o+l*ag);eA.df(d,d+b*ag);fu.df(L,L+b*ag);eB aq Q;aB b bd{a M=0 cM M+=sq(d[n*ag+i]);eB[n]=-aC*M;}}R gw(q a*d,a*Q q{bX(ez O,ag,Q;v*dr=ez O+ag;as cA;i++,dr+=ag){a f=d[i];aB ag bd br+=f*dr[n];}gx J);}bz R gx(a*Q{a d=aj cM d+=aQ*aQ;a bE=bc ag/(d+Z))cM aQ*=bE;}c gy(q a*r)q{v*C=eA O;a b=-1.e10f;aS=0;aB X;n++,C+=ag){a K=0 cM K+=r[i]*C[i];K+=eB[n]z K>Q{d=n;b=K;}}t d;}c bS(aZ X*ag*6;}};aJ R fv(a*r,c A){a bq=0;dh bq+=Y r[i]);a C=bc Z/(bq+1.e-6f));dh r[i]=an copysign(bc Y r[i]))*C,r[i]);}T fw{a first[ag];};T gz{c j,m,ac;ae<fw>bA;ae<uint16_t>eC;R bw(q ev&U,q dX&dY){j=D 0,U.j-1);m=D 0,U.m-1);ac=U.ac;bA aq j*m);eC aq j*m);a bu=a(ac);aH dF=1;cK m;k++){alignas(64)a l[dF][ag];cL j;f++){v r=l[f%dF];{alignas(64)a d[cA];gv(U,f,k,ai;dY.gw(d,r);}bl=dY.gy(r);eC cq=b*ag;v*ax=dY.eA O+b*ag,*p=dY.fu O+b*ag;fw&gA=bA cq cM{a g=(r[i]-ax[i])*p[i];gA dB=bu*g;}}}}R accumulate(bi e,bl,a*r)q{c U=e.x0/ac,P=e.y0/ac;c u=H j,(e.x1-1)/ac),d=H m,(e.y1-1)/ac);bM=(e.x0+e.x1)/(2*ac),p=(e.y0+e.y1)/(2*ac);q a aM=Z/ac z U>=u||P>=ai t;ab k=P;k<d;k++){ab f=U;f<u;f++){c s=eC cq;c w=2+(f>=l)+2*(k>=p);a*h=r+s,*L=h+b,*G=h+w*b;v&W=bA cq cM{h[i]+=W dB;a g=W dB*aM;L[i]+=ac*(g*g-Z);G[i]+=W dB;}}}}};T gB{dc gz,3>fx;R bw(q fs&ap,q dX&dZ){aB 3 bd fx[n].bw(ap.ey[n],dZ);}R bo(bi u,q dX&dZ,a*Q q{aS=dZ.X*ag;da J,dZ.bS(),aj)aD v&C:fx ad u aw>=C.ac*C.ac*12)C.accumulate(u,d,Q;}fv J,d*2);fv J+2*d,d*4 aT;cF static_assert(cR(a)==4&&an numeric_limits<a>::is_iec559,"32-bit IEEE floats required");T dT{q ak*o,*end;az cQ=bB;ak bO(ad o==end ek t*o++;}bH cI(ad end-o<4 ek bH g=bH(o[0])|(bH(o[1])<<8)|(bH(o[2])<<16)|(bH(o[3])<<24);o+=4;t g;}a aW(){aX W=bO();W|=aX(bO())<<8;t fy(W);}a fy(aX W){aX b=(W>>10)&31U,C=W&1023U z b==31U ek if(!Q t a(C)*((W&32768u)?-0x1p-24f:0x1p-24f);bH d=((W&32768u)<<16)|(J+112u)<<23)|(C<<13);a f;dC(&f,&d,4);t f;}R bP(a*r,c A){as A;++i)r[i]=aW();}R bP(aF&r,c A){r aq A);bP(r O,A);}az fz(ae<ak>&am,c A,c p ad p<1||p>8 ao aX C=1u<<p,d[257]{};ak s[4096]aD aX i=0;i<C au{aX X=4096-d[i]z i+1<C){X=bO();X+=aX(bO())<<8;}if(!X||X>4096-d[i]ao da(s+d[i],X,ak(i));d[i+1]=d[i]+X;}bT aX l=1u<<23;aX b=cI()z b<l||b>=(l<<8)ao am aq A)aD ak&r:am){aX P=b&4095;r=s[P];b=J>>12)*(d[r+1]-d[r])+P-d[r];while J<l ad o==end ao b=J<<8)|*o++;}}t cQ&&b==l;}az fA(aF&fB,bl,bM,aS,az s ad d<2||d>8 ao aF bE J);ae<ak>ea z s){c w=bO();c af=bO()z!fz(ea,b,af)ao as b au{aX m=ea[i]+w z m>=124 ao bE[i]=fy(bO()|(m<<8)aT else bP(bE O,Q z!fz(ea,b*l,ai ao fB aq b*l);as b*l au{c p=ea[i]-(1<<(d-1));fB[i]=(d==2?2*p+1:p)*bE[i/l];}t cQ;}az bQ(aF&r,bl,aS ad end-o<b*(2+ai ao aF h;bP(h,Q;r aq b*ai;as b*d au r[i]=h[i/d]*(bO()-128);t cQ;}};aJ c eb(c i,c aU,az Q{c o=i/24,f=o%(aU/2),k=o/(aU/2);aS=i%24;t 24*(aU*k+J?aU-1-f:f))+J?gu(ai:ai;}aJ a fC(a r,c i){t(i&16)?-r:r;}aJ az gC(dT&u,aF&o,aF&eD,aF&L,aF&gD,bl,aS,bM ad b%2||b<2||b>512 ao aF M;u.bP(o O,16)z!u.fA(M,ag,cA/2,d,cl)ao as cA/2 au aB ag bd{a r=M[n*(cA/2)+i];o[(eb(i,4,cl)+1)*ag+n]=r;o[(eb(i,4,bB)+1)*ag+n]=fC(r,n);}c aW=b*ag/2 z!u.bQ(M,b,ag)ao eD aq 2*aW);L aq 2*aW);as aW au{eD[i]=M[i];eD[i+aW]=fC(M[i],i);L[i]=L[i+aW]=M[i+aW];}t u.fA(gD,ar*(cW+6*aW)/64,64,l,bB cb R gE(q a*aI,a*b,aS){as cW au aQ=aI[eb(i,8,cl)]+aI[eb(i,8,bB)];bX(aI+cz-aO,aO,b+cW);aI+=cz;b+=cW+aO;c m=d*ag/2;ab P=0;P<6;P++){bM=P<2?P:P^1;v g=aI+P*(2*m);v e=aI+(l*2+1)*m;as m;i+=ag){aB 16 bd b bI=g bI+e bI z P==1)eQ+e bI;else eQ-e bI;}b+=m;}}T eN{gs cB;dX ci;aF aA;a ch[ar]{};fc fD[ar]{};fm<fb>bR;c bS=0;a fE[18]{};aF eE;az dU(q R*bA,cS bQ ad!bA||bQ<36||bQ>32u*1024*1024||an memcmp(bA,"SBX",3)!=0 ao v aI=static_cast<q ak*>(bA)z aI[3]!='7' ao dT u{aI+4,aI+bQ}z u.cI()!=bQ-12 ao v S=u.cI();bH d=2166136261U aD v l=u.o;l!=u.end;l++)d=(d^*l)*16777619U z d!=S||u.cI()!=(dg?1u:80u)ao bl cH,aa cH;bR.cg cH;bR.bN cH;aX p=u.cI()z(p&~143U)!=112U ao c s=c(p&15)z s<4||s>8||b<1||b>512 ao u.bP(cB.fq.dr,aO);cB.bR.cg cH;cB.bR.bN cH;cB.ch=u.aW()z!cB.bR.dU(u)ao aF o((cA+1)*ag),G,N,L z!gC(u,o,N,L,G,b,s,aa)ao ci.set(o O,N O,L O,Q;c cC=(cz-aO+ci.bS())/2;bS=cC+aO;v gF=[&](a*w){aF fF z!u.bQ(fF,aO,ar)){u.cQ=cE t;}bX(fF O,aO*ar,w);};{aA aq bS*ar);as cC au{a*w=aA O+(i<cW?i:i+aO)*ar;dD w[n]=G[n*cC+i];}gF(aA O+cW*ar);}u.bP(ch,ar)aD v&al:fD){al={eI),eI)};}if(!bR.dU(u)ao if(p&128){u.bP(fE,18)z!u.bQ(eE,dg?29:9,ar)ao}t u.cQ&&u.o==u.end;}};aJ bT v eF=[](bL&g,bL&e){t g.K>e.K;};aJ a du(bL&e){t(e.x1-e.x0)*(e.y1-e.y0 cb a fG(bL&o,bL&Q{t D aj,H o.x1,b.x1)-D o.x0,b.x0))*D aj,H o.y1,b.y1)-D o.y0,b.y0)cb a eG(bL&o,bL&Q{a d=fG(o,Q;t d/(du(o)+du J)-d+1.e-8f cb c gG(bL*ay,c X,a aP,bb*l){c A=0;as X au{v e=ay[i];a d=.7f;aB X bd{q v&b=ay[n]z b av==e av&&b.K>e.K)d=D d,fG(e,Q/H du(e),du J)));}e.K*=Z-1.5f*(d-.7f)z e.K>=aP)l[A++]=e;}t A;}T fH{dc bb,160>ay;c A,cw;};aJ c fI(q fH*G,c p,bb*cf,c bm,a aP,a nms,c aU,ae<bb>&bo){q az S=p>3;q a bn=aU?.60f:S?.65f:.83f;bo cp;bo.reserve(p*G[0].ay.V());ab r=0;r<p;r++){as G[r].A au{v b=G[r].ay[i];a V=aU?bc du J))/aU:0;a dN=aU?H.61f,.49f+.32f*V):S?.59f:.35f;a d=0,aa=0,f=0,k=0,x=0,y=0;ab n=-1;n<p;n++ad r==n)aV q v&al=G[n<0?r:n];a N=aU?H Z,V*al.cw/120.f):Z;aa+=N;a s=n<0?b.K:aj;bL*l=n<0?&b:db ab aN=0;n>=0&&aN<al.A;aN++){q v&w=al.ay[aN]z w.K<=s)break z w av!=b av)aV a ba=eG J,w)z ba<=dN)aV a g=w.K*H Z,ba*2.2f)z g>s){s=g;l=&w;}}if(l ad aU){N*=1+s;aa+=aC*N;}a j=s*N;d+=j;f+=l->x0*j;k+=l->y0*j;x+=l->x1*j;y+=l->y1*j;}}a K=S?d/aa:.32f*b.K+.68f*d/p;K=K/(K+(Z-K)*bn)z K>=aP&&d>aj)bo cZ({f/d,k/d,x/d,y/d,K,b av}aT cv(bo by,bo ca,eF);c A=0 aD v&b:bo){az bf=bB;el b av==cf[n]av&&eG J,cf[n])>nms){bf=cE co if(bf){cf[A++]=b z A>=bm)co t A;}cF aH cY=4;bz aJ R gH eM a cD[cY][ar];aB cY;++n)bX(C.ch,ar,cD[n]);bM=C.bS;bV l;++Q{q a*o=C.aA O+b*ar;aB cY;++n){a f=bA[n*l+b];ab d=0;d<ar;++ai cD[n][d]+=f*o[d];}}aB A;++n)bX(cD[n],ar,eO[n]O);}bz R gI eM gH(C,bA,eO,A);}T gJ{eN C;c ec=0;c ed[cG][2]{};dx B;fs ap;fl dV;gB fJ;gj fK;ep fL;aF aI,cC,cU;ae<cu>fM,eH;ae<bD>ay;ae<cO>cD;ae<bb>cj;c fN(q ak*bf,cm c aE,c format,q bU&s,bb*b,c bm,az aa=cl){B.bw(bf,af,ah,aE,3+(format>>1),format&1,s.V,aa);ed[ec][0]=B.aA;ed[ec++][1]=B.cd;ct;fL.en(B.j,B.m,s.bh);c bo=H 5600,D 360,10*s ck-150));C.cB.K(B,fL,bo,dV,fM);C.cB.gt(fM,eH,s ck,.55f);c A=c(eH.V())z!A)t 0;ct;ap.bw(B);fJ.bw(ap,C.ci);ct;ay aq A);cD aq A);cU aq A*aO);cC aq cY*C.bS);aI aq cz+C.ci.bS());as A;i+=cY){c al=H cY,A-i);aB al bd{v u=eH bI;ay bI={u.x0*B.sx,u.y0*B.sy,u.x1*B.sx,u.y1*B.sy,u.K};a*f=aI O;ap.ex(B,u,f);bX(f+cz-aO,aO,cU O+(i+n)*aO);fJ.bo(u,C.ci,f+cz);gE(f,cC O+n*C.bS,C.ci.X);}gI(C,cC O,cD O+i,al);}ct;fK.en(ay O,A,cD O,C.fD,gb,a(af),a(ah),cU O,aO);ct;cj cp aD v&N:fK.cf){a bn=C.bR.K(N.h);v e=ay[N.fd];cj cZ({e.f,e.k,H a(af),e.x),H a(ah),e.y),bn,N av});}ct;cv(cj by,cj ca,eF);c X=0 aD v&e:cj ad e.K<s.aP)break;az aN=bB;bD g{e.x0,e.y0,e.x1,e.y1,aj};as X au{v&w=aQ z w av!=e av)aV bD M{w.x0,w.y0,w.x1,w.y1,aj}z dM(g,M)*(Z+s.nms)>s.nms*(g aw+M aw)){aN=cE co if(aN){b[X++]=e z X==bm)co as X au{v&l=aQ;bD g{l.x0,l.y0,l.x1,l.y1,aj};a f=0,k=0,x=0,y=0,p=0 aD v&d:cj ad d av!=l av)aV bD e{d.x0,d.y0,d.x1,d.y1,aj}z dM(g,e)*1.31f<=.31f*(g aw+e aw))aV a j=d.K*bc d.K);p+=j;f+=d.x0*j;k+=d.y0*j;x+=d.x1*j;y+=d.y1*j;}if(p>1.e-18f){l.x0=f/p;l.y0=k/p;l.x1=H a(af),x/p);l.y1=H a(ah),y/p aT c G=0;as X au{bD g{aQ.x0,aQ.y0,aQ.x1,aQ.y1,0};az ba=cE aB G;n++ad br av!=aQ av)aV bD e{br.x0,br.y0,br.x1,br.y1,0};a S=dM(g,e),p=g aw+e aw z S*1.52f>.52f*p||(S>.94f*H g aw,e aw)&&S*1.30f>.30f*p)){ba=bB;co if(!ba)b[G++]=aQ;}ct z aa)aB G bd{a U=br.x0;br.x0=af-br.x1;br.x1=af-U;}t G;}c gK(bb*b,c A,cm q bU&N,bb*S,c aa){c X=0;dc bb,160>fO;cO fP{};if bT(dg)dh{v&r=fP[aQ av];r=D r,aQ.K);}dh{v e=aQ;a L=e.K;a j=(e.x1-e.x0)/af,m=(e.y1-e.y0)/ah,u=bc j*m),g=j/(j+m);a f=Y(e.x0+e.x1)*aC/af-aG,k=(e.y0+e.y1)*aC/ah;a d=0,G=0,p=0,s=0;el n==i)aV q v&l=br z l av==e av)d=D d,l.K);else{G=D G,l.K);p=D p,eG(e,l)*l.K);}s+=l.K;}a h[]={1,j,m,u,g,f,k,Y k-aG,j*m,Y g-aG,d,G,p,s,p/(L+.04f),s/(1+s),d/(L+.04f),a(L>ai};a al[]={1,u,g,k,f,p,s,d,L};a w=0;aB 18 bd w+=C.fE[n]*h[n];v M=C.eE O aD a r:al){w+=M[e av]*r;M+=ar;}if bT(dg)dD if(n!=e av)w+=M[e av*ar+n]*fP[n];e.K=L/(L+(1-L)*an exp(cT(-w,-16.f,16.f)))z e.K>=N.aP)fO[X++]=e;}X=gG(fO O,X,N.aP,Q;cv J,b+X,eF);X=H X,aa);bX J,X,S);t X;}c gL(q ak*G,c j,c m,c aE,c N,q bU&b,bb*p,c s){ec=0 z cn==1)t fN(G,j,m,aE,N,b,p,s);fH w[cG]{};as cn au{bU d=b;d.aP=.001f;d.nms=.37f;az S=i==1 z cn>3){bz bT uint16_t l[cG][3]={{352,210,0},{293,183,1},{488,354,0},{248,165,0},{392,260,1},{576,400,1},{324,200,2},{224,160,1},{496,360,1},{312,200,0},{408,272,0},{536,370,0},{640,440,0},{298,190,3},{704,510,1},{748,560,0},{304,385,4},{272,280,0}};d.V=an clamp J.V*l[i][0]/352,64,768);d ck=an clamp J ck*l[i][1]/210,1,1024);S=(l[i][2]&1)!=0;d.bh=D b.bh,l[i][2]>>1);bW i==1){d.V=D 64,b.V*5/6);d ck=D 1,bs*7/8);bW i==2){d.V=H 768,b.V*25/18);d ck=H 1024,bs*27/16);}v&r=w[i];r.cw=d.V;r.A=fN(G,j,m,aE,N,d,r.ay O,c(r.ay.V()),S);}if J.passes>3&&!C.eE.empty()){bb aa[160];q c A=fI(w,cn,aa,160,.003f,b.nms,D j,m),cj);t gK(aa,A,j,m,b,p,s);}t fI(w,cn,p,s,b.aP,b.nms,0,cj aT;}T bp:sb::gJ{};extern "C"{bG c sb_resolution(cm c V,c*j,c*m ad!j||!m eK V<64||V>768)t-1;sb::dx ds;ds.fa(af,ah,V);*j=ds.aA;*m=ds.cd;t 0;}bG c sb_last_resolution(q bp*m,bl,c*j,c*ah ad!m||!j||!ah||b<0||b>=m->ec)t-1;*j=m->ed at[0];*ah=m->ed at[1];t 0;}bG bp*sb_create(q R*gM,cS A){try{an unique_ptr<bp>m(new bp)z!m->C.dU(gM,A))t db t m.release();}catch(...){t db}}bG R sb_destroy(bp*m){delete m;}bG q char*sb_backend(q bp*m ad!m)t db t "portable";}bG q char*sb_label(c i){bz q char*q b[]={"person","bicycle","car","motorcycle","airplane","bus","train","truck","boat","traffic_light","fire_hydrant","stop_sign","parking_meter","bench","bird","cat","dog","horse","sheep","cow","elephant","bear","zebra","giraffe","backpack","umbrella","handbag","tie","suitcase","frisbee","skis","snowboard","sports_ball","kite","baseball_bat","baseball_glove","skateboard","surfboard","tennis_racket","bottle","wine_glass","cup","fork","knife","spoon","bowl","banana","apple","sandwich","orange","broccoli","carrot","hot_dog","pizza","donut","cake","chair","couch","potted_plant","bed","dining_table","toilet","tv","laptop","mouse","remote","keyboard","cell_phone","microwave","oven","toaster","sink","refrigerator","book","clock","vase","scissors","teddy_bear","hair_drier","toothbrush"};static_assert(cR J)/cR J[0])==sb::ar,"check label list");t i>=0&&i<sb::ar?aQ:db}bG bU sb_defaults(c Q{switch J){case de:t{192,72,0,.28f,.37f,1};case SB_QUALITY:t{352,210,0,.28f,.45f,cG};case dA:t{288,160,0,.28f,.38f,3};default:t{288,160,0,.28f,.37f,1};}}bG bU sb_settings(q bp*m,aS){v b=sb_defaults(ai z!m)t b;if bT(sb::dg ad m->C.ci.X<=8 ad d==de cN 160;bs=48;bW d==dz cN 208;bs=84;bW d==dA cN 240;bs=112;}bW m->C.ci.X<=16 ad d==de){bs=64;bW d==dz cN 240;bs=112;}bW d==de cN 224;bs=80;bW d==dA cN 352;bs=210;}}t b;}bG c sb_detect(bp*m,q aX char*l,cm c aE,aS,q bU*p,bb*s,c w ad!m||!l||!s||w<1 eK d<0||d>3||aE<af*(3+d/2)||cS(aE)>SIZE_MAX/cS(ah))t-1;v b=p?*p:sb_settings(m,dz);v fQ=[](a f){bH A=0;dC(&A,&f,cR(f));t(A&0x7f800000u)!=0x7f800000u;}z!fQ J.nms)||!fQ J.aP)||b.V<64||b.V>768||bs<1||bs>1024||b.bh<0||b.bh>2||cn<1||cn>cG||!J.nms>aj&&b.nms<=Z)||!J.aP>=aj&&b.aP<=Z))t-1;try{t m->gL(l,af,ah,aE,d,b,s,w);}catch(...){t-2;}}}
