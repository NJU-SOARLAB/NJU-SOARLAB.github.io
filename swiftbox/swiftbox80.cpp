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
#define O(e,l)for(int e=0;e<l;e++)
#define aG(e,l)for(int e=0;e<l;++e)
#define a float
#define al std::
#define t return
#define q const
#define c int
#define bF __attribute__((visibility("default")))
#define P .data()
#define bP constexpr
#define z auto
#define S struct
#define K score
#define ch .candidates
#define D al max(
#define J al min(
#define ao )t false;
#define X al abs(
#define aq .resize(
#define x ;if(
#define aH false
#define aM threshold
#define ax inline
#define aT continue;
#define eJ u.aU(),u.aU(),u.aU(),u.aU(
#define R void
#define bt ;for(
#define bl sb_detector
#define aZ sb_box
#define aV unsigned
#define U size
#define at .label
#define am ){if(
#define aC stride
#define ar [b]
#define ba al sqrt(
#define bQ for(c
#define G (b
#define au .aI()
#define be density
#define cA }namespace sb{
#define dt template<class
#define aW B.bm(h
#define bR sb_options
#define cB SB_MAX_PASSES
#define bu .begin()
#define ed )q{aN u;O(e,8)u.g[e]=g[e]
#define cC ;O(e,ae)
#define bS }else if(
#define bG uint32_t
#define ci c af,c ag,
#define aO ad<a>
#define aP b[e]
#define ee (c h,c k,c w,c y)
#define bT al copy_n
#define cD =c(u.cE())
#define az .5f
#define aA bool
#define bv static
#define bU *(j+1)
#define cj break;}}
#define ck .clear()
#define cT O(l,as)
#define du /((p+.02f)*f.
#define ef dt It,class eK>ax R
#define bV (q dv&B
#define cF b.passes
#define Y 1.f
#define fQ ee q{z o=ii P+k bU,b=ii P+y bU;t G
#define bg .i ar
#define aa b)
#define bW .end()
#define cU O(e,A)
#define cV .push_back
#define eL ||af<1||af>65536||ag<1||ag>65536||
#define aQ c d
#define aR );}}
#define bH [e+l]
#define cl [k*j+h]
#define cm ;b[p+
#define cn ,k,w,y)
#define co ((R)0)
#define cG operator
#define cW al fill_n
#define cH ){b.U=
#define dw O(e,ab){
#define aX )q{t
#define bX b[l].
#define bw bt z&
#define ah 0.f
#define dx x0,y0,x1,y1
#define dy SB_BALANCED
#define an d)
#define eM bW,[](q cp&W,q cp&s){t W.K>s
#define eN (q eO&C,q a*data,cI*eP,c A){
#define cJ X b.g[
#define cX );}ax a
#define bx bt c
#define eQ ii aq(j+1)*(n+1));cW(ii P,j+
#define eR bQ l=16;l<32;l++)b bH=g bH
#define cY al array<
#define eg (It g,It f
#define eh c l=c(al floor(
#define ei ;O(l,A){if
#define ej .emplace_back(
#define bh i[d
#define dz SB_DETAIL
#define dA .first[e]
#define bn b ch
#define cK sizeof
#define cL size_t
#define cZ M[e][l]
#define da nullptr
#define db SB_FAST
#define ek ;O(h,j){
#define eS fQ[w]-o[w])-G[h]-o[h]
#define by true
#define bz data
#define bA c b
#define aD az)
#define aE bP c
#define dB al memcpy
#define dC bx e=0;e
#define eT *int64_t G)/(4*an),
#define bI av(h
#define bJ g[3]
#define bK c m
#define bL q aZ
#define dc assign
#define dd as==20
#define el {de=aH;t 0;
#define em O(k,n)
#define eU eg,It end,eK dD){al
extern "C"{typedef S bl bl;typedef S{a dx;a K;c label;}aZ;typedef S{c U;c candidates;c be;a aM;a nms;c passes;}bR;enum sb_format{SB_BGR=0,SB_RGB=1,SB_BGRA=2,SB_RGBA=3};enum sb_preset{db=0,dy=1,dz=2,SB_QUALITY=3};enum{cB=18};cA ef fR eU partial_sort(g,f,end,dD);}ef cq eg,eK dD){al sort(g,f,dD);}ef fS eU nth_element(g,f,end,dD);}dt It>ax R cq eg){cq(g,f,[](z W,z s){t W<s;});}cA dt dE>using ad=al vector<dE>;using ai=aV char;aE df=4;aE fT=320;ax c bY(c h,c aa{t D 0,J h,aa cX cM(a h,a b,a an{t D b,J d,h)cX sq(a h){t h*h;}S bf{c dx;c j(aX x1-x0;}c n(aX y1-y0;}c aI(aX j()*n(aR;ax c eV(bf g,bf f){t D 0,J g.x1,f.x1)-D g.x0,f.x0))*D 0,J g.y1,f.y1)-D g.y0,f.y0)cX gM(bf g,bf f){c e=eV(g,f);t a(e)/D 1,g au+f au-e);}S dF{ai f,B,u,T;};S eW{c g,f,i;};ax eW eX(c e,bA,aQ am b>2*an{t{c((4*e+1)eT c((4*e+3)eT 128};}a o=(e+aD*a G)/d-az;eh o));t{bY(l,b-1),bY(l+1,b-1),c((o-l)*256+aD};}S fU{a T,W,s,fV;};S fW{a dg[8],dG[8];};S aJ{a h,k;aJ cG+(aJ g aX{h+g.h,k+g.k};}aJ cG-(aJ g aX{h-g.h,k-g.k};}a bo(aX h+k;}};S eY{S eZ{a h,k,g,f;ai e,l;int8_t L,V;};bv aE bB=64,dH=2*bB+1;c dI[511]{};eZ fa[dH*dH]{};bv c dJ(bA am b<=24)t b x b<=40)t 24+G-24)*2 x b<=56)t 56+G-40)*4;t 120+G-56)*17;}eY(){bQ s=0;s<=255;s++){c e=0;while(e<bB&&2*s>dJ(e)+dJ(e+1))e++;dI[255+s]=bB+e;dI[255-s]=bB-e;}bQ k=-bB;k<=bB;k++)bQ h=-bB;h<=bB;h++){bK=dJ(X h)),p=dJ(X k));c r=D m,p),v=J m,p);a M=a(v)/D 1,r);a b=M*(2.54f-.54f*M)x p>m)b=4.f-b x(h<0)!=(k<0))b=8.f-b x k<0)b+=8.f;a bo=r+.375f*v;a bp=r<3?ah:Y/(Y+.005f*bo);aQ=c G);a f=bo*bp*G-an;fa[(k+bB)*dH+h+bB]={m*bp,p*bp,bo*bp-f,f,ai(d&7),ai((d+1)&7),int8_t((d&8)?-1:1),int8_t(((d+1)&8)?-1:1)};}}q eZ&cG()(c h,c k aX fa[dI[k+255]*dH+dI[h+255]];}};S dv{c j=0,n=0;c ay=0,bZ=0,bq=4;a sx=0,sy=0;ad<dF>dh;ad<eW>di;ad<aJ>ii;ad<fW>ca;ad<fU>dK;R fb(ci c U){bA=D af,ag);j=D 16,c(a(U)*af/(df*aa+aD);n=D 16,c(a(U)*ag/(df*aa+aD);aQ=J j,n);bq=D df,(fT+d-1)/an;sx=a(af)/j;sy=a(ag)/n;ay=j*bq;bZ=n*bq;}R resize(q ai*d,ci c aC,bK,aA p,c U){fb(af,ag,U);dh aq ay*bZ);di aq ay);aG(h,ay){di[h]=eX(h,af,ay);di[h].g*=m;di[h].f*=m;}aG(k,bZ){z s=eX(k,ag,bZ);q ai*g=d+cL(s.g)*aC,*f=d+cL(s.f)*aC;dF*fX=dh P+k*ay;aG(h,ay){z V=di[h];z dj=[&](c aa{c o=g[V.g+b]*(256-V.i)+g[V.f+b]*V.i;c N=f[V.g+b]*(256-V.i)+f[V.f+b]*V.i;t ai((o*(256-s.i)+N*s.i+32768)>>16);};ai r=dj(p?2:0),v=dj(1),H=dj(p?0:2);fX[h]={r,v,H,ai((H+2*v+r+2)>>2)};}}}R fY(){bv q eY fZ;ca.dc(j*n,{});dK.dc(j*n,{});eQ 1,aJ{});c cr=D 1,bq/df);O(d,n){aJ r{};ii[(d+1)bU]={};O(m,j){c N=d*j+m;z&B=ca[N];c T=0,W=0,s=0,Q=0;aJ p{};O(v,bq){c k=d*bq+v;q dF*o=dh P+k*ay;q dF*V=o-J k,cr)*ay,*f=o+J bZ-1-k,cr)*ay;O(H,bq){c h=m*bq+H;z C=o[h];T+=C.T;W+=C.u-C.B;s+=C.f-C.B;Q+=D C.u,D C.f,C.B))-J C.u,J C.B,C.f));c Z=c(o[J ay-1,h+cr)].T)-o[D 0,h-cr)].T;c aj=c(f[h].T)-V[h].T;q z&b=fZ(Z,aj);p.h+=b.h;p.k+=b.k;B.dg[b.e]+=b.g;B.dg[b.l]+=b.f;B.dG[b.e]+=b.g*b.L;B.dG[b.l]+=b.f*b.V;}}a M=Y/(bq*bq)x bq!=df)O(l,8){B.dg[l]*=16*M;B.dG[l]*=16*M;}dK[N]={T*M,W*M,s*M,Q*M};r=r+aJ{p.h*M,p.k*M};ii[(d+1)bU+m+1]=ii[d bU+m+1]+r;}}}R br(q ai*b,ci c aC,aQ,aA m,c U,aA p=aH){resize G,af,ag,aC,d,m,U)x p)O(k,bZ)al reverse(dh P+k*ay,dh P+(k+1)*ay);fY();}aJ bm eS aR;aE as=80;aE ga=5;aE gN=8;aE fc=80;S bC{a h,k,w,y,gb;a j(aX w-h;}a n(aX y-k;}a aI(aX j()*n(aR;ax a dL(bC g,bC f){t D ah,J g.w,f.w)-D g.h,f.h))*D ah,J g.y,f.y)-D g.k,f.k));}S fd{a mu,aK,dk,gc,bD,gd,ge,gf;};using cI=cY a,as>;S gg{c fe,label;a i[fc];};S gh{a bm=0,bp=0,bb=-8,ab=0,ff=0,dM=0;R add(a M,a j,a aF,a aa{a g=M*j;bm+=g;bp+=j x M>bb){bb=M;dM=b;}if(M>aF)ab++;ff+=j*D M-.6f,ah);}R en(a*i,a M)q{i[0]=bb;i[1]=M-bb;i[2]=bm/(bp+.01f);i[3]=M-i[2];i[4]=ff/(bp+.75f);i[5]=bp;i[6]=ab;i[7]=dM;}};S gi{ad<cI>M;ad<c>cs;ad<gg>cb;R eo(q bC*aw,c A,q cI*aF,q fd*st,c H,a af,a ag,q a*cN,c aC){cb ck;M aq A)x A<1)t;cs aq A);a Z=1/af,aj=1/ag;H=J A,H);cI bb,av{},r{};bb.fill(-1000.f);cU{cT{a o=(aF[e][l]-st[l].mu)*st[l].aK;cZ=o;bb[l]=D o,bb[l]);av[l]+=o;r[l]+=o*o;}}cT{av[l]/=A;r[l]=ba D.01f,r[l]/A-av[l]*av[l]));}O(b,as){al iota(cs bu,cs bW,0);z gj=[&](c g,c f){t M[g]ar>M[f]ar;};fR(cs bu,cs bu+H,cs bW,gj);O(V,H){c e=cs[V];a L=M[e]ar;z f=aw[e];a aI=f au;q z&m=st ar;cb ej);z&aB=cb.back();aB.fe=e;aB at=b;a*i=aB.i;a N=-20,aY=-20,ct=0,dl=0;c dm=0;cT{if(l==aa aT N=D N,cZ);aY=D aY,bb[l]);ct+=cZ;dl+=sq(cZ);dm+=cZ>L;}i[0]=L;i[1]=L-bb ar;i[2]=V;i[3]=L-N;i[4]=N;i[5]=ct;i[6]=dl;i[7]=L-aY;i[8]=dm;i[9]=av ar;i[10]=r ar;i[11]=(L-av ar)/r ar;i[12]=aF[e]ar;i[13]=bb ar;i[14]=L-av ar;i[15]=f.gb;a dN=f.j()/(f.j()+f.n()),U=ba aI*Z*aj);a bc=(f.k+f.y)*aj-1,gk=(f.h+f.w)*Z-1;i[16]=U;i[17]=dN;i[18]=(dN-m.dk)*m.gc;i[19]=X i[18]);i[20]=X gk);i[21]=bc;i[22]=X bc);i[23]=X bc-m.gf);i[24]=m.ge;i[25]=(U-m.bD)*m.gd;i[26]=f.j()*Z;i[27]=f.n()*aj;i[28]=(f.h<=.01f)+(f.w>=af-.01f)+(f.k<=.01f)+(f.y>=ag-.01f);i[29]=D i[26],i[27]);i[30]=m.bD;i[31]=m.dk;gh ep,bi,dO;a p=0,dP=0,fg=0,fh=0,fi=0;a bj=-10.f ei(e==l)aT z g=aw[l];a Q=dL(g,f);a v=M[l]ar x Q<.02f*aI){bj=D bj,v);aT}a d=Q/(aI+g au-Q)x d<.055f)aT a W=Q/J aI,g au)x W>.57f am g au<aI)ep.add(v,W*d,L,an;else bi.add(v,W*d,L,an;}if(d>.18f){dO.add(v,d*d,L,an;a j=sq(D.0f,v-.15f))*d*d;p+=j;dP+=j*((g.h+g.w)-(f.h+f.w));fg+=j*((g.k+g.y)-(f.k+f.y));fh+=j*g.j();fi+=j*g.n(aR ep.en(i+32,L);bi.en(i+40,L);dO.en(i+48,L);i[56]=ep.bb-bi.bb;i[57]=i[34]-i[42];i[58]=X dP)du j());i[59]=X fg)du n());i[60]=fh du j());i[61]=fi du n());i[62]=p;i[63]=L-bj x cN){aE gl[]={9,10,11,12,19,26,33,40,41,42,43,44,45,46};O(l,14)i[64+l]=cN[aC*e+gl[l]];}i[78]=L+2.f*U-.35f*bb ar;i[79]=L+.75f*(i[36]-i[44]aR}};S dQ{ai dx;dQ()=default;dQ ee:x0(ai(h)),y0(ai(k)),x1(ai(w)),y1(ai(y)){}cG bf(aX{dx};}c aI(aX bf(*this)au;}};S cp:dQ{a K;};S er{c af=0,ag=0,fj=-1;ad<dQ>aw;ad<al pair<c,c>>bE;R eo(c j,c n,c be am j==af&&n==ag&&be==fj)t;af=j;ag=n;fj=be;aw ck;bv bP a r[]={.564f,.740f,.944f,1.217f,1.545f,1.927f};bE ck;a v=be>0?4.75f:6.25f;a bD=be>0?1.314f:1.375f bt a L=v;L<1.25f*ba a(j*n));L*=bD){for(a g:r){c w=c(L*g+aD,y=c(L/g+aD x w>j*1.17f||y>n*1.17f||w<3||y<3)aT bE ej J j,w),J n,y)aR bE ej j,n);cq(bE bu,bE bW);bE.erase(al unique(bE bu,bE bW),bE bW);a ac=be>1?.165f:be==1?.215f:.245f bt z[w,y]:bE){q bK=D 1,c(w*ac+aD),p=D 1,c(y*ac+aD);bA=(j-w+m-1)/m,d=(n-y+p-1)/p bx l=0;l<=d;l++){c k=(l*(n-y)+d/2)/D 1,an dC<=b;e++){c h=(e*(j-w)+b/2)/D 1,aa;aw cV({h,k,h+w,k+y}aR}}};aE aL=48;ax R fk bV,bf f,a*aa{c h=f.x0,k=f.y0,w=f.x1,y=f.y1;c j=w-h,n=y-k;aQ=(j+5)/8,m=(n+5)/8;c T=J h,an,u=J B.j-w,an,V=J k,m),s=J B.n-y,m);aJ aY=aW cn;a aI=a(j*n),bc=Y/aI;a av=aY.bo()*bc;a aK=Y/(av+5.f);a v=a(j)/B.j,H=a(n)/B.n;a bi=a(j)/(j+n);b[0]=v;b[1]=H;b[2]=v*H;b[3]=X v-H);b[4]=X a(w+h)/B.j-Y);b[5]=a(y+k)/B.n-Y;b[6]=X b[5]);b[7]=bi;b[8]=X bi-aD;b[9]=aK;b[10]=av;b[11]=aY.h*bc*aK;a N=ah,Q=ah,Z=10.f;z aS=[&](c p,aJ g,aJ bj,aJ dN,a dO,a aj,aA aB){a i=Y/dO;a A=(aB?g.h:g.k)*i,C=(aB?g.k:g.h)*i;a r=aj>0?dN.bo()/aj:av;a dl=(aB?bj.h:bj.k)*i;a dm=A/(2.f+dl*az+C*.75f+av*.25f);a dP=(A-az*r)/(5.f+r*az+av)cm 0]=A*aK cm 1]=C*aK cm 2]=dl*aK cm 3]=r*aK cm 4]=dm cm 5]=dP cm 6]=aj==0;N+=A;Q+=r;Z=J Z,dm);};aS(12,aW,k,h+d,y),aW+d,k,h+2*d,y),aW-T,k,h,y),d*n,T*n,by);aS(19,B.bm(w-d cn,B.bm(w-2*d,k,w-d,y),B.bm(w,k,w+u,y),d*n,u*n,by);aS(26,aW,k,w,k+m),aW,k+m,w,k+2*m),aW,k-V,w,k),m*j,V*j,aH);aS(33,aW,y-m,w,y),aW,y-2*m,w,y-m),aW,y,w,y+s),m*j,s*j,aH);b[40]=N*aK;b[41]=Q*aK;b[42]=Z;b[43]=(N+4.f)/(Q+12.f);b[44]=aW+d,k+m,w-d,y-m).bo()/((j-2*an*(n-2*m))*aK;b[45]=X b[12]-b[19])+X b[26]-b[33]);b[46]=J b[17],b[24])+J b[31],b[38]);b[47]=Y;}aE fl=96;S aN{a g[8];aN cG+(q aN&f ed+f.g[e];t u;}aN cG-(q aN&f ed-f.g[e];t u;}aN es(a b ed*b;t u;}a bd(c aa q{t D ah,g[b+4]-sq(g ar));}a cO(q aN&C aX X g[0]-C.g[0])+.75f*(X g[1]-C.g[1])+X g[2]-C.g[2])aR;S fm{c j=0,n=0;ad<aN>ii;R br bV){j=B.j;n=B.n;eQ 1,aN{});em{aN et{};ii[(k+1)bU]={}ek z g=B.dK cl;a ca=0 bt a s:B.ca cl.dg)ca+=s*(Y/16.f);et=et+aN{{g.T,g.W,g.s,ca,sq(g.T),sq(g.W),sq(g.s),sq(ca)}};ii[(k+1)bU+h+1]=ii[k bU+h+1]+et;}}}aN aI eS);}aN av ee q{t aI(h cn.es(Y/((y-k)*(w-h)));}R gm bV,bf v,a*i)q{fk(B,v,i);c h=v.x0,k=v.y0,w=v.x1,y=v.y1;c p=(w-h+5)/8,r=(y-k+5)/8;c g=D 0,h-p*2),f=D 0,k-r*2);c H=J j,w+p*2),N=J n,y+r*2);z s=aI(h cn;z b=s.es(Y/v au);z m=(aI(g,f,H,N)-s).es(Y/D 1,(H-g)*(N-f)-v au));z bi=bI+p,k+r,w-p,y-r);a Q=ba b.bd(0)+az*G.bd(1)+b.bd(2))+100.f);i[48]=b.bd(0);i[49]=b.bd(1)+b.bd(2);i[50]=b.bd(3)/sq(5+b.bJ);i[51]=b.cO(m)/Q;i[52]=cJ 0]-m.g[0]);i[53]=cJ 1]-m.g[1])+cJ 2]-m.g[2]);i[54]=b.cO(bi)/Q;i[55]=G.bJ+3.f)/(m.bJ+5.f);i[56]=G.bd(0)+200)/(m.bd(0)+400);i[57]=G.bd(3)+36)/(m.bd(3)+36);i[58]=cJ 1])+cJ 2]);i[59]=cJ 0]-128);a Z=10.f,aB=ah,aY=ah,bc=ah;z dR=[&](aQ,q aN&in,q aN&ak,q aN&gn){a aj=in.cO(ak);a bj=b.cO(ak);a T=ba 100+in.bd(0)+ak.bd(0));bh]=aj/Q;bh+1]=aj/T;bh+2]=(bj-b.cO(in))/Q;bh+3]=aj/(gn.cO(in)+10.f);bh+4]=X in.g[0]-ak.g[0])/(in.bJ+ak.bJ+10);bh+5]=X in.g[1]-ak.g[1])+X in.g[2]-ak.g[2]);bh+6]=X in.bJ-ak.bJ)/G.bJ+5);bh+7]=ba in.bd(3)+1)/(in.bJ+5);Z=J Z,bh]);aB+=bh];aY+=bh+3];bc+=bh+2];};dR(60,bI,k,h+p,y),h>g?av(g,k,h,y):m,bI+p,k,h+2*p,y));dR(68,av(w-p cn,H>w?av(w,k,H,y):m,av(w-2*p,k,w-p,y));dR(76,bI,k,w,k+r),k>f?bI,f,w,k):m,bI,k+r,w,k+2*r));dR(84,bI,y-r,w,y),N>y?bI,y,w,N):m,bI,y-2*r,w,y-r));i[92]=Z;i[93]=aB;i[94]=aY;i[95]=bc;}};S go{a dn[aL]{};a K bV,bf u)q{c h=u.x0,k=u.y0,w=u.x1,y=u.y1;c j=w-h,n=y-k,b=(j+5)/8,d=(n+5)/8;aJ r=aW cn;aJ T=aW,k,h+b,y),g=B.bm(w-b cn;aJ V=aW,k,w,k+an,f=aW,y-d,w,y);a m=j/a(B.j),p=n/a(B.n);a N=(h+w)/a(B.j)-Y,v=(k+y)/a(B.n)-Y;a dk=a(j)/(j+n);z o=dn;a L=o[0]*m+o[1]*p+o[2]*m*p+o[3]*X m-p)+o[4]*X N)+o[5]*v+o[6]*X v)+o[7]*dk+o[8]*X dk-aD+o[47];a H=r.bo(),Q=Y/(H+5.f*j*n);a Z=(T.h*(o[12]+o[40])+g.h*(o[19]+o[40])+T.k*o[13]+g.k*o[20]+o[45]*X T.h-g.h))*j/b;a aj=(V.k*(o[26]+o[40])+f.k*(o[33]+o[40])+V.h*o[27]+f.h*o[34]+o[45]*X V.k-f.k))*n/d;t L+o[10]*H/(j*n)+(o[9]*j*n+o[11]*r.h+Z+aj)*Q;}R gp bV,q er&g,c A,ad<cp>&ak)q{ak ck;ak.reserve(g.aw.U())bt z u:g.aw)ak cV({u,K(B,u)})x c(ak.U())>A){fS(ak bu,ak bu+A,ak eM.K;});ak aq A aR};template<c gq>S fn{c bM=0,cc=0;a cd=0;ad<ai>eu;aO fo,fp;dt dS>aA dT(dS&u am bM<1||bM>6||cc<1||cc>2048 ao cd=u.aU();eu aq cc*bM)bw i:eu){i=u.ce()x i>=gq ao}u.cf(fo,cc*bM);t u.cP(fp,cc,1<<bM,6,aH);}a fq(q a*i)q{a s=cd bx e=0,l=0;e<cc;e++){bA=0 bx n=0;n<bM;n++,l++)b|=(i[eu[l]]>fo[l])<<n;s+=fp[(e<<bM)+b];}t s*2.f;}a K(q a*i aX Y/(Y+al exp(cM(-fq(i),-40.f,40.f))aR;S gr{go fr;fn<fl>bN;a cd=ah,dj=ah;R K bV,q er&g,c bk,fm&dU,ad<cp>&fs)q{fr.gp(B,g,bk,fs);dU.br(B)bw f:fs){a i[fl];dU.gm(B,f,i);f.K=bN.fq(i)+cd*(i[0]+i[1])+dj*f.K;}}bv R gs(ad<cp>&ev,ad<cp>&ak,c A,a aM){ak ck;cq(ev bu,ev eM.K;})bw b:ev){c aI=b au;aA d=by bw m:ak am eV G,m)*(1+aM)>aM*(aI+m au)){d=aH;cj if(an{ak cV G)x c(ak.U())==A)cj}};aE bs=24;aE cu=8*8*bs+aL;aE cQ=(cu-aL)/2;S dV{a i[bs];};S ew{c j=0,n=0,ac=1;ad<dV>cR;ad<dV>ex;R br bV,c aC){ac=aC;j=(B.j+ac-1)/ac;n=(B.n+ac-1)/ac;ex aq 2*j);cR aq j*n);aG(k,n){aG(h,j){z&g=cR cl;g={};c A=0 bx l=k*ac;l<J(k+1)*ac,B.n);++l)bQ e=h*ac;e<J(h+1)*ac,B.j);++e){z&W=B.ca[l*B.j+e];z p=B.dK[l*B.j+e];aG(b,8){g bg+=W.dg ar;g.i[8+b]+=W.dG ar;}g.i[16]+=p.T;g.i[17]+=p.W;g.i[18]+=p.s;g.i[19]+=p.fV;++A;}a M=Y/A;aG(b,20)g bg*=M;aG(b,8)g.i[20]+=g bg;}}em{z*v=cR P+k*j;z*d=ex P+(k%2)*j;bT(v,j,an;q z*N=k?ex P+((k+1)%2)*j:d,*Q=k+1<n?v+j:d ek c T=h?h-1:h,u=h+1<j?h+1:h;a*i=v[h].i;z&o=d[h];z ct=[&](c aa{t(N[h]bg+Q[h]bg+d[T]bg+d[u]bg)*.25f;};a bo=ct(20),r=o.i[20];a aK=Y/(.57f*r+.43f*bo+37.f);a m[16];O(b,8){a W=(.68f*o bg+.32f*ct G))*aK;a H=(.68f*o.i[b+8]+.32f*ct G+8))*aK;i ar=ba J.50f,W)*.50f);m ar=W+H;m[b+8]=W-H;}O(b,8){a s=(m[2*b]*2.f+m[2*b+1]+m[(2*b+15)&15])*.25f;i[b+8]=ba cM(s,0,aD*aD;}i[16]=(o.i[16]-128.f)*(Y/290.f);i[17]=cM(o.i[17]/137.f,-az,aD;i[18]=cM(o.i[18]/137.f,-az,aD;i[19]=J az,o.i[19]/190.f);i[20]=r/(r+225.f)*az;i[21]=cM((o.i[16]-ct(16))*.0065f,-az,aD;i[22]=(r-bo)*aK*.22f;i[23]=.25f;}}}R ey(bf p,a*an q{q a v=p.j()/(6.f*ac),H=p.n()/(6.f*ac);a x0=a(p.x0)/ac-az-az*v,y0=a(p.y0)/ac-az-az*H;c r[8],N[8];a Q[8];aG(e,8){a h=x0+v*e;eh h));r[e]=bY(l,j-1);N[e]=bY(l+1,j-1);Q[e]=h-l x h<-.55f||h>j-.45f)r[e]=-1;}aG(e,8){a k=y0+H*e x k<-.55f||k>n-.45f){cW(d,bs*8,ah);d+=8*bs;aT}eh k));z o=cR P+bY(l,n-1)*j,Z=cR P+bY(l+1,n-1)*j;a i=k-l bx m=0;m<8;++m,d+=bs){c T=r[m],u=N[m];a g=Q[m]x T<0){cW(d,bs,ah);aT}a W=(1-g)*(1-i),s=g*(1-i),V=(1-g)*i,L=g*i;aG(b,bs)d ar=W*o[T]bg+s*o[u]bg+V*Z[T]bg+L*Z[u]bg;}}}};S ft{cY ew,4>ez;R br bV){O(e,4)ez[e].br(B,1<<e);}R ey(q dv&dp,bf f,a*aa q{c g=f au;aQ=(g>=100)+(g>=400)+(g>=1600);ez[d].ey(f,aa;fk(dp,f,b+8*8*bs aR;cA cA aE fu=4;aE cv=bs*fu*fu;aE ae=32;ax c gt(c l){t l<8?(-l&7):(l<16?8+((4-l)&7):l);}ax R gu(q ew&dq,c h,c k,a*aa{bQ l=-1;l<=2;++l){q z*o=dq.cR P+bY(k+l,dq.n-1)*dq.j x h>=1&&h+2<dq.j){dB G,o+h-1,4*cK(dV));}else{bQ e=-1;e<=2;e++)dB G+(e+1)*bs,o+bY(h+e,dq.j-1),cK(dV));}b+=4*bs;}}S dW{c ab=0;aO eA;aO eB,fv,eC;R set(q a*o,q a*d,q a*L,c aa{ab=b;bK=cv+1;eA.dc(o,o+m*ae);eB.dc(d,d+b*ae);fv.dc(L,L+b*ae);eC aq aa;O(l,b){a M=0 cC M+=sq(d[l*ae+e]);eC[l]=-az*M;}}R gv(q a*d,a*aa q{bT(eA P,ae,aa;z*dn=eA P+ae dC<cv;e++,dn+=ae){a h=d[e];O(l,ae)b[l]+=h*dn[l];}gw G);}bv R gw(a*aa{a d=ah cC d+=aP*aP;a bD=ba ae/(d+Y))cC aP*=bD;}c gx(q a*s)q{z*C=eB P;a b=-1.e10f;aQ=0 bx l=0;l<ab;l++,C+=ae){a K=0 cC K+=s[e]*C[e];K+=eC[l]x K>aa{d=l;b=K;}}t d;}c bO(aX ab*ae*6;}};ax R fw(a*s,c A){a bm=0;cU bm+=X s[e]);a C=ba Y/(bm+1.e-6f));cU s[e]=al copysign(ba X s[e]))*C,s[e]);}S fx{a first[ae];};S gy{c j,n,ac;ad<fx>bz;ad<uint16_t>eD;R br(q ew&T,q dW&dX){j=D 0,T.j-1);n=D 0,T.n-1);ac=T.ac;bz aq j*n);eD aq j*n);a bp=a(ac);aE dE=1;em{alignas(64)a m[dE][ae]ek z s=m[h%dE];{alignas(64)a d[cv];gu(T,h,k,an;dX.gv(d,s);}bA=dX.gx(s);eD cl=b*ae;z*av=dX.eB P+b*ae,*p=dX.fv P+b*ae;fx&gz=bz cl cC{a g=(s[e]-av[e])*p[e];gz dA=bp*g;}}}}R accumulate(bf f,bA,a*s)q{c T=f.x0/ac,V=f.y0/ac;c u=J j,(f.x1-1)/ac),d=J n,(f.y1-1)/ac);bK=(f.x0+f.x1)/(2*ac),p=(f.y0+f.y1)/(2*ac);q a aK=Y/ac x T>=u||V>=an t bx k=V;k<d;k++){bQ h=T;h<u;h++){c r=eD cl;c v=2+(h>=m)+2*(k>=p);a*i=s+r,*L=i+b,*H=i+v*b;z&W=bz cl cC{i[e]+=W dA;a g=W dA*aK;L[e]+=ac*(g*g-Y);H[e]+=W dA;}}}}};S gA{cY gy,3>fy;R br(q ft&ap,q dW&dY){O(l,3)fy[l].br(ap.ez[l],dY);}R bk(bf u,q dW&dY,a*aa q{aQ=dY.ab*ae;cW G,dY.bO(),ah)bw C:fy am u au>=C.ac*C.ac*12)C.accumulate(u,d,aa;}fw G,d*2);fw G+2*d,d*4 aR;cA static_assert(cK(a)==4&&al numeric_limits<a>::is_iec559,"32-bit IEEE floats required");S dS{q ai*o,*end;aA de=by;ai ce(am o==end)el}t*o++;}bG cE(am end-o<4)el}bG g=bG(o[0])|(bG(o[1])<<8)|(bG(o[2])<<16)|(bG(o[3])<<24);o+=4;t g;}a aU(){aV W=ce();W|=aV(ce())<<8;t fz(W);}a fz(aV W){aV b=(W>>10)&31U,C=W&1023U x b==31U)el}if(!aa t a(C)*((W&32768u)?-0x1p-24f:0x1p-24f);bG d=((W&32768u)<<16)|(G+112u)<<23)|(C<<13);a h;dB(&h,&d,4);t h;}R cf(a*s,c A){aG(e,A)s[e]=aU();}R cf(aO&s,c A){s aq A);cf(s P,A);}aA fA(ad<ai>&ak,c A,c p am p<1||p>8 ao aV C=1u<<p,d[257]{};ai r[4096]bt aV e=0;e<C;e++){aV ab=4096-d[e]x e+1<C){ab=ce();ab+=aV(ce())<<8;}if(!ab||ab>4096-d[e]ao cW(r+d[e],ab,ai(e));d[e+1]=d[e]+ab;}bP aV m=1u<<23;aV b=cE()x b<m||b>=(m<<8)ao ak aq A)bt ai&s:ak){aV V=b&4095;s=r[V];b=G>>12)*(d[s+1]-d[s])+V-d[s];while G<m am o==end ao b=G<<8)|*o++;}}t de&&b==m;}aA cP(aO&fB,bA,bK,aQ,aA r am d<2||d>8 ao aO bD G);ad<ai>dZ x r){c v=ce();c af=ce()x!fA(dZ,b,af)ao O(e,b){aV n=dZ[e]+v x n>=124 ao bD[e]=fz(ce()|(n<<8)aR else cf(bD P,aa x!fA(dZ,b*m,an ao fB aq b*m);O(e,b*m){c p=dZ[e]-(1<<(d-1));fB[e]=(d==2?2*p+1:p)*bD[e/m];}t de;}};ax c ea(c e,c aS,aA aa{c o=e/24,h=o%(aS/2),k=o/(aS/2);aQ=e%24;t 24*(aS*k+G?aS-1-h:h))+G?gt(an:an;}ax a fC(a s,c e){t(e&16)?-s:s;}ax aA gB(dS&u,aO&o,aO&eE,aO&L,aO&gC,bA,aQ,bK am b%2||b<2||b>512 ao aO M;u.cf(o P,16)x!u.cP(M,ae,cv/2,d,aH)ao O(e,cv/2)O(l,ae){a s=M[l*(cv/2)+e];o[(ea(e,4,aH)+1)*ae+l]=s;o[(ea(e,4,by)+1)*ae+l]=fC(s,l);}c aU=b*ae/2 x!u.cP(M,b,ae,6,aH)ao eE aq 2*aU);L aq 2*aU);O(e,aU){eE[e]=M[e];eE[e+aU]=fC(M[e],e);L[e]=L[e+aU]=M[e+aU];}t u.cP(gC,as*(cQ+6*aU)/64,64,m,by);}ax R gD(q a*aF,a*b,aQ){O(e,cQ)aP=aF[ea(e,8,aH)]+aF[ea(e,8,by)];bT(aF+cu-aL,aL,b+cQ);aF+=cu;b+=cQ+aL;c n=d*ae/2;O(V,6){bK=V<2?V:V^1;z g=aF+V*(2*n);z f=aF+(m*2+1)*n dC<n;e+=ae){O(l,16)b bH=g bH+f bH x V==1)eR+f bH;else eR-f bH;}b+=n;}}S eO{gr cw;dW cx;aO ay;a cd[as]{};fd fD[as]{};fn<fc>bN;c bO=0;a fE[18]{};aO eF;aA dT(q R*bz,cL b am!bz||b<36||b>32u*1024*1024||al memcmp(bz,"SBX",3)!=0 ao z aF=static_cast<q ai*>(bz)x aF[3]!='8' ao dS u{aF+4,aF+b}x u.cE()!=b-12 ao z Z=u.cE();bG m=2166136261U bt z p=u.o;p!=u.end;p++)m=(m^*p)*16777619U x m!=Z||u.cE()!=(dd?1u:80u)ao aQ cD,aj cD;bN.cc cD;bN.bM cD;aV r=u.cE()x(r&~143U)!=112U ao c v=c(r&15)x v<4||v>8||d<1||d>512 ao u.cf(cw.fr.dn,aL);cw.bN.cc cD;cw.bN.bM cD;cw.cd=u.aU()x!cw.bN.dT(u)ao aO o((cv+1)*ae),N,Q,L x!gB(u,o,Q,L,N,d,v,aj)ao cx.set(o P,Q P,L P,an;c cy=(cu-aL+cx.bO())/2;bO=cy+aL;z gE=[&](a*H){aO fF x!u.cP(fF,aL,as,6,aH)){u.de=aH;t;}bT(fF P,aL*as,H);};{ay aq bO*as);O(e,cy){a*H=ay P+(e<cQ?e:e+aL)*as;cT H[l]=N[l*cy+e];}gE(ay P+cQ*as);}u.cf(cd,as)bw aB:fD){aB={eJ),eJ)};}if(!bN.dT(u)ao if(r&128){u.cf(fE,18)x!u.cP(eF,dd?29:9,as,6,aH)ao}t u.de&&u.o==u.end;}};ax bP z eG=[](bL&g,bL&f){t g.K>f.K;};ax a dr(bL&f){t(f.x1-f.x0)*(f.y1-f.y0 cX fG(bL&o,bL&aa{t D ah,J o.x1,b.x1)-D o.x0,b.x0))*D ah,J o.y1,b.y1)-D o.y0,b.y0)cX eH(bL&o,bL&aa{a d=fG(o,aa;t d/(dr(o)+dr G)-d+1.e-8f);}ax c gF(bL*aw,c ab,a aM,aZ*m){c A=0;dw z f=aw[e];a d=.7f;O(l,ab){q z&b=aw[l]x b at==f at&&b.K>f.K)d=D d,fG(f,aa/J dr(f),dr G)));}f.K*=Y-1.5f*(d-.7f)x f.K>=aM)m[A++]=f;}t A;}S fH{cY aZ,160>aw;c A,cr;};ax c fI(q fH*H,c p,aZ*cb,c bi,a aM,a nms,c aS,ad<aZ>&bk){q aA Q=p>3;q a bj=aS?.60f:Q?.65f:.83f;bk ck;bk.reserve(p*H[0].aw.U());O(s,p){O(e,H[s].A){z b=H[s].aw[e];a U=aS?ba dr G))/aS:0;a dM=aS?J.61f,.49f+.32f*U):Q?.59f:.35f;a d=0,Z=0,h=0,k=0,w=0,y=0 bx l=-1;l<p;l++am s==l)aT q z&aj=H[l<0?s:l];a N=aS?J Y,U*aj.cr/120.f):Y;Z+=N;a r=l<0?b.K:ah;bL*m=l<0?&b:da bx aB=0;l>=0&&aB<aj.A;aB++){q z&v=aj.aw[aB]x v.K<=r)break x v at!=b at)aT a aY=eH G,v)x aY<=dM)aT a g=v.K*J Y,aY*2.2f)x g>r){r=g;m=&v;}}if(m am aS){N*=1+r;Z+=az*N;}a j=r*N;d+=j;h+=m->x0*j;k+=m->y0*j;w+=m->x1*j;y+=m->y1*j;}}a K=Q?d/Z:.32f*b.K+.68f*d/p;K=K/(K+(Y-K)*bj)x K>=aM&&d>ah)bk cV({h/d,k/d,w/d,y/d,K,b at}aR cq(bk bu,bk bW,eG);c A=0 bw b:bk){aA bc=by ei G at==cb[l]at&&eH G,cb[l])>nms){bc=aH;cj if(bc){cb[A++]=b x A>=bi)cj t A;}cA aE cS=4;bv ax R gG eN a cz[cS][as];aG(l,cS)bT(C.cd,as,cz[l]);bK=C.bO;aG(b,m){q a*o=C.ay P+b*as;aG(l,cS){a h=bz[l*m+b];aG(d,as)cz[l][d]+=h*o[d];}}aG(l,A)bT(cz[l],as,eP[l]P);}bv R gH eN gG(C,bz,eP,A);}S gI{eO C;c eb=0;c ec[cB][2]{};dv B;ft ap;fm dU;gA ds;gi fJ;er fK;aO aF,cy,cN;ad<cp>fL,eI;ad<bC>aw;ad<cI>cz;ad<aZ>cg;c fM(q ai*bc,ci c aC,c format,q bR&r,aZ*b,c bi,aA Z=aH){B.br(bc,af,ag,aC,3+(format>>1),format&1,r.U,Z);ec[eb][0]=B.ay;ec[eb++][1]=B.bZ;co;fK.eo(B.j,B.n,r.be);c bk=J 5600,D 360,10*r ch-150));C.cw.K(B,fK,bk,dU,fL);C.cw.gs(fL,eI,r ch,.55f);c A=c(eI.U())x!A)t 0;co;ap.br(B);ds.br(ap,C.cx);co;aw aq A);cz aq A);cN aq A*aL);cy aq cS*C.bO);aF aq cu+C.cx.bO())dC<A;e+=cS){c aj=J cS,A-e);O(l,aj){z u=eI bH;aw bH={u.x0*B.sx,u.y0*B.sy,u.x1*B.sx,u.y1*B.sy,u.K};a*h=aF P;ap.ey(B,u,h);bT(h+cu-aL,aL,cN P+(e+l)*aL);ds.bk(u,C.cx,h+cu);gD(h,cy P+l*C.bO,C.cx.ab);}gH(C,cy P,cz P+e,aj);}co;fJ.eo(aw P,A,cz P,C.fD,ga,a(af),a(ag),cN P,aL);co;cg ck bw N:fJ.cb){a bj=C.bN.K(N.i);z f=aw[N.fe];cg cV({f.h,f.k,J a(af),f.w),J a(ag),f.y),bj,N at});}co;cq(cg bu,cg bW,eG);c ab=0 bw f:cg am f.K<r.aM)break;aA aB=by;bC g{f.x0,f.y0,f.x1,f.y1,ah};dw z&v=aP x v at!=f at)aT bC M{v.x0,v.y0,v.x1,v.y1,ah}x dL(g,M)*(Y+r.nms)>r.nms*(g au+M au)){aB=aH;cj if(aB){b[ab++]=f x ab==bi)cj dw z&m=aP;bC g{m.x0,m.y0,m.x1,m.y1,ah};a h=0,k=0,w=0,y=0,p=0 bw d:cg am d at!=m at)aT bC f{d.x0,d.y0,d.x1,d.y1,ah}x dL(g,f)*1.31f<=.31f*(g au+f au))aT a j=d.K*ba d.K);p+=j;h+=d.x0*j;k+=d.y0*j;w+=d.x1*j;y+=d.y1*j;}if(p>1.e-18f){m.x0=h/p;m.y0=k/p;m.x1=J a(af),w/p);m.y1=J a(ag),y/p aR c H=0;dw bC g{aP.x0,aP.y0,aP.x1,aP.y1,0};aA aY=aH;O(l,H){if G[l]at!=aP at)aT bC f{bX x0,bX y0,bX x1,bX y1,0};a Q=dL(g,f),p=g au+f au x Q*1.52f>.52f*p||(Q>.94f*J g au,f au)&&Q*1.30f>.30f*p)){aY=by;cj if(!aY)b[H++]=aP;}co x Z)O(l,H){a T=bX x0;bX x0=af-bX x1;bX x1=af-T;}t H;}c gJ(aZ*b,c A,ci q bR&N,aZ*Q,c Z){c ab=0;cY aZ,160>fN;cI fO{};if bP(dd)cU{z&s=fO[aP at];s=D s,aP.K);}cU{z f=aP;a L=f.K;a j=(f.x1-f.x0)/af,n=(f.y1-f.y0)/ag,u=ba j*n),g=j/(j+n);a h=X(f.x0+f.x1)*az/af-aD,k=(f.y0+f.y1)*az/ag;a d=0,H=0,p=0,r=0 ei(l==e)aT q z&m=b[l]x m at==f at)d=D d,m.K);else{H=D H,m.K);p=D p,eH(f,m)*m.K);}r+=m.K;}a i[]={1,j,n,u,g,h,k,X k-aD,j*n,X g-aD,d,H,p,r,p/(L+.04f),r/(1+r),d/(L+.04f),a(L>an};a aj[]={1,u,g,k,h,p,r,d,L};a v=0;O(l,18)v+=C.fE[l]*i[l];z M=C.eF P bt a s:aj){v+=M[f at]*s;M+=as;}if bP(dd)cT if(l!=f at)v+=M[f at*as+l]*fO[l];f.K=L/(L+(1-L)*al exp(cM(-v,-16.f,16.f)))x f.K>=N.aM)fN[ab++]=f;}ab=gF(fN P,ab,N.aM,aa;cq G,b+ab,eG);ab=J ab,Z);bT G,ab,Q);t ab;}c gK(q ai*H,c j,c n,c aC,c N,q bR&b,aZ*p,c r){eb=0 x cF==1)t fM(H,j,n,aC,N,b,p,r);fH v[cB]{};O(e,b.passes){bR d=b;d.aM=.001f;d.nms=.37f;aA Q=e==1 x cF>3){bv bP uint16_t m[cB][3]={{352,210,0},{293,183,1},{488,354,0},{248,165,0},{392,260,1},{576,400,1},{324,200,2},{224,160,1},{496,360,1},{312,200,0},{408,272,0},{536,370,0},{640,440,0},{298,190,3},{704,510,1},{748,560,0},{304,385,4},{272,280,0}};d.U=al clamp G.U*m[e][0]/352,64,768);d ch=al clamp G ch*m[e][1]/210,1,1024);Q=(m[e][2]&1)!=0;d.be=D b.be,m[e][2]>>1);bS e==1){d.U=D 64,b.U*5/6);d ch=D 1,bn*7/8);bS e==2){d.U=J 768,b.U*25/18);d ch=J 1024,bn*27/16);}z&s=v[e];s.cr=d.U;s.A=fM(H,j,n,aC,N,d,s.aw P,c(s.aw.U()),Q);}if G.passes>3&&!C.eF.empty()){aZ Z[160];q c A=fI(v,cF,Z,160,.003f,b.nms,D j,n),cg);t gJ(Z,A,j,n,b,p,r);}t fI(v,cF,p,r,b.aM,b.nms,0,cg aR;}S bl:sb::gI{};extern "C"{bF c sb_resolution(ci c U,c*j,c*n am!j||!n eL U<64||U>768)t-1;sb::dv dp;dp.fb(af,ag,U);*j=dp.ay;*n=dp.bZ;t 0;}bF c sb_last_resolution(q bl*n,bA,c*j,c*ag am!n||!j||!ag||b<0||b>=n->eb)t-1;*j=n->ec ar[0];*ag=n->ec ar[1];t 0;}bF bl*sb_create(q R*gL,cL A){try{al unique_ptr<bl>n(new bl)x!n->C.dT(gL,A))t da;t n.release();}catch(...){t da;}}bF R sb_destroy(bl*n){delete n;}bF q char*sb_backend(q bl*n am!n)t da;t "portable";}bF q char*sb_label(c e){bv q char*q b[]={"person","bicycle","car","motorcycle","airplane","bus","train","truck","boat","traffic_light","fire_hydrant","stop_sign","parking_meter","bench","bird","cat","dog","horse","sheep","cow","elephant","bear","zebra","giraffe","backpack","umbrella","handbag","tie","suitcase","frisbee","skis","snowboard","sports_ball","kite","baseball_bat","baseball_glove","skateboard","surfboard","tennis_racket","bottle","wine_glass","cup","fork","knife","spoon","bowl","banana","apple","sandwich","orange","broccoli","carrot","hot_dog","pizza","donut","cake","chair","couch","potted_plant","bed","dining_table","toilet","tv","laptop","mouse","remote","keyboard","cell_phone","microwave","oven","toaster","sink","refrigerator","book","clock","vase","scissors","teddy_bear","hair_drier","toothbrush"};static_assert(cK G)/cK G[0])==sb::as,"check label list");t e>=0&&e<sb::as?aP:da;}bF bR sb_defaults(c aa{switch G){case db:t{192,72,0,.28f,.37f,1};case SB_QUALITY:t{352,210,0,.28f,.45f,cB};case dz:t{288,160,0,.28f,.38f,3};default:t{288,160,0,.28f,.37f,1};}}bF bR sb_settings(q bl*n,aQ){z b=sb_defaults(an x!n)t b;if bP(sb::dd){c ds=n->C.cx.ab x ds<=8 am d==db cH 160;bn=48;bS d==dy cH 208;bn=84;bS d==dz cH 240;bn=112;}bS ds<=16 am d==db){bn=64;bS d==dy cH 240;bn=112;}bS d==db cH 224;bn=80;bS d==dz cH 352;bn=210;}}t b;}bF c sb_detect(bl*n,q aV char*m,ci c aC,aQ,q bR*p,aZ*r,c v am!n||!m||!r||v<1 eL d<0||d>3||aC<af*(3+d/2)||cL(aC)>SIZE_MAX/cL(ag))t-1;z b=p?*p:sb_settings(n,dy);z fP=[](a h){bG A=0;dB(&A,&h,cK(h));t(A&0x7f800000u)!=0x7f800000u;}x!fP G.nms)||!fP G.aM)||b.U<64||b.U>768||bn<1||bn>1024||b.be<0||b.be>2||cF<1||cF>cB||!G.nms>ah&&b.nms<=Y)||!G.aM>=ah&&b.aM<=Y))t-1;try{t n->gK(m,af,ag,aC,d,b,r,v);}catch(...){t-2;}}}
