#include<algorithm>
#include<array>
#include<chrono>
#include<cmath>
#include<cstdint>
#include<cstring>
#include<limits>
#include<memory>
#include<numeric>
#include<stddef.h>
#include<utility>
#include<vector>
#define C float
#define D std::
#define G for(int
#define J return
#define K const
#define L __attribute__((visibility("default")))
#define M ;for(
#define O Buffer<
#define Q constexpr int
#define R .data()
#define S }namespace sb{
#define U (int
#define V constexpr
#define Z ,int
#define aa sb_detector
#define ab .candidates
#define ac .resize(
#define ad struct
#define ae int
#define af i=0;i<
#define ag score
#define ai r.number(),r.number()
#define aj false;
#define ak inner.variance(
#define al auto
#define am total
#define an .variance(
#define ao false
#define aq .area()
#define ar continue;
#define as ;if(
#define at unsigned
#define au inner.
#define av j=0;j<
#define az inline
#define aA threshold
#define aB sb_options
#define aC out[
#define aD sb_box
#define aE data
#define aF ;i++)
#define aG count
#define aH ){if(
#define aI max(
#define aJ void
#define aK .begin()
#define aL g.sum(x
#define aM .label
#define aN min(
#define aO number()
#define aP }else if(preset==
#define aQ template<class
#define aR area
#define aS .size
#define aT size
#define aU density
#define aV SB_MAX_PASSES
#define aW ;j++)
#define aX .clear();
#define aY .push_back(
#define aZ abs(
#define ba uint32_t
#define bb create(
#define bc outer
#define bd break;}}
#define be D aI
#define bf Z Z35 Z Z34 Z Z36 Z
#define bg D aN
#define bh Z35 Z Z34 Z
#define bi ]=D aZ
#define bj ;G af
#define bk )J aj
#define bl D sqrt(
#define bm D aZ
#define bn =ae(r.u32())
#define bo G af
#define bp D copy_n(
#define bq U x Z y Z X Z Y)
#define br .end()
#define bs step
#define bt aQ It,class Less>az aJ
#define bu ){keep=aj bd if(keep){
#define bv HALF_ROOT
#define bw ;G k=0;k<
#define bx mean
#define by o.passes
#define bz start
#define bA weight
#define bB byte
#define bC shapes
#define bD operator
#define bE (K Z2&g,
#define bF D fill_n(
#define bG tile_index(i,
#define bH /((am+.02f)*b
#define bI aW dst[i+j]=a[i+j]
#define bJ weights
#define bK other
#define bL G av
#define bM static
#define bN *(w+1)
#define bO /color_sd;f[
#define bP .5f)
#define bQ ae j=ae(D floor(
#define bR ;G x=0;x<w;x++){
#define bS G y=0;y<
#define bT ((aJ)0);
#define bU order(
#define bV ++){ae
#define bW bool
#define bX halves(
#define bY [y*w+x]
#define bZ ,y,X,Y)
#define ca *inv;aC
#define cb rows*cols
#define cc D memcpy(
#define cd ,aD*out Z
#define ce x0,y0,x1,y1
#define cf SB_BALANCED
#define cg ;if U(out aS())
#define ch O C>
#define ci size_t
#define cj preset
#define ck prefix
#define cl aC j].
#define cm scale
#define cn bytes
#define co reflect_value(
#define cp 8 aF r.a[i]=a[
#define cq .emplace_back(
#define cr bj Z48 aF
#define cs )K{Z25 r bj cp i]
#define ct ){Z71=aj J 0;}
#define cu other_peak
#define cv adjustment
#define cw Z74 U(box[
#define cz .Z61 aS())
#define cA sizeof(
#define cB orient[
#define cC aJ bb K
#define cD Z35,Z34
#define cE D array<
#define cF );ae
#define cG views
#define cH state
#define cI depth
#define cJ M al&
#define cK ()K{J
#define cL bW keep=true;
#define cM ,Less less){D
#define cN bits
#define cO 1.f/
#define cP pixels R+
#define cQ constants
#define cR be 0.f,bg
#define cS bL Z41 aW
#define cT SB_DETAIL
#define cU It a,It b
#define cV .first[i]
#define cW tiles R+Z74(
#define cX sb_settings(
#define cY decode_half(
#define cZ ,o,out,cap);
#define da trees
#define db get()
#define dc };ad
#define dd peak
#define de );}}
#define df z[i][j]
#define dg nullptr
#define dh Z41==20
#define di SB_FAST
#define dj );}az C
#define dk o ab
#define dl sb_defaults
#define dm spread
#define dp m.dict
#define dq out
#define dr theta
#define ds plane
#define dt ac n)
#define du aC i]
#define dv .f[k]
#define dw minratio
#define dz exterior
#define dA best_far
#define dB a[1])+bm
#define dC pool
extern "C"{typedef ad aa aa;typedef ad{C ce;C ag;ae label;}aD;typedef ad{ae aT;ae candidates;ae aU;C aA;C nms;ae passes;}aB;enum sb_format{SB_BGR=0,SB_RGB=1,SB_BGRA=2,SB_RGBA=3};enum sb_preset{di=0,cf=1,cT=2,SB_QUALITY=3};enum{aV=18};L ae sb_resolution U bh aT Z*Z57 Z*Z58);L ae sb_last_resolution(K aa*Z67 Z pass Z*Z35 Z*Z34);L aa*sb_create(K aJ*model,ci cn);L aJ sb_destroy(aa*Z67);L K char*sb_backend(K aa*Z67);L K char*sb_label U category);L aB dl U cj);L aB cX K aa*Z67 Z cj);L ae sb_detect(aa*Z67,K at char*image bf Z37,K aB*options cd Z38);S bt top(cU,It end cM partial_sort(a,b,end,less);}bt bU cU cM sort(a,b,less);}bt trim(cU,It end cM nth_element(a,b,end,less);}aQ It>az aJ bU cU){bU a,b,[](al u,al v){J u<v;});}S aQ T>using Buffer=D vector<T>;S using bB=at char;Q CELL=4;Q MIN_SHORT_SIDE=320;az ae Z74 U x Z high){J be 0,bg x,high)dj Z75(C x,C lo,C hi){J be lo,bg hi,x)dj sq(C x){J x*x;}ad Z1{ae ce;ae w cK x1-x0;}ae h cK y1-y0;}ae aR cK w()*h(de;az ae inter(Z1 a,Z1 b){J be 0,bg a.x1,b.x1)-be a.x0,b.x0))*be 0,bg a.y1,b.y1)-be a.y0,b.y0)dj Z30(Z1 a,Z1 b){ae i=inter(a,b);J C(i)/be 1,a aq+b aq-i);}ad Z10{bB b,g,r,l;dc Z14{ae a,b,f;};az Z14 tap U i Z src Z dst aH src>2*dst){J{ae((4*i+1)*int64_t(src)/(4*dst))Z((4*i+3)*int64_t(src)/(4*dst)),128};}C p=(i+bP*C(src)/dst-.5f;bQ p));J{Z74(j,src-1),Z74(j+1,src-1)Z((p-j)*256+bP};}ad Z11{C l,u,v,chroma;dc Z12{C bins[8],Z50[8];dc Z13{C x,y;Z13 bD+(Z13 a)K{J{x+a.x,y+a.y};}Z13 bD-(Z13 a)K{J{x-a.x,y-a.y};}C mag cK x+y;}dc Z9{ad Vote{C x,y,a,b;bB i,j;int8_t s,t;};bM Q Max=64,N=2*Max+1;ae Z51[511]{};Vote Z54[N*N]{};bM ae Z66 U q aH q<=24)J q as q<=40)J 24+(q-24)*2 as q<=56)J 56+(q-40)*4;J 120+(q-56)*17;}Z9(){G v=0;v<=255;v bV i=0;while(i<Max&&2*v>Z66(i)+Z66(i+1))i++;Z51[255+v]=Max+i;Z51[255-v]=Max-i;}G y=-Max;y<=Max;y++)G x=-Max;x<=Max;x bV ax=Z66(bm x)),ay=Z66(bm y)cF big=be ax,ay),small=bg ax,ay);C z=C(small)/be 1,big);C dr=z*(2.54f-.54f*z)as ay>ax)dr=4.f-dr as(x<0)!=(y<0))dr=8.f-dr as y<0)dr+=8.f;C mag=big+.375f*small;C bA=big<3?0.f:cO(1.f+.005f*mag cF k=ae(dr);C b=mag*bA*(dr-k);Z54[(y+Max)*N+x+Max]={ax*bA,ay*bA,mag*bA-b,b,bB(k&7),bB((k+1)&7),int8_t((k&8)?-1:1),int8_t(((k+1)&8)?-1:1)};}}K Vote&bD()U x Z y)K{J Z54[Z51[y+255]*N+Z51[x+255]];}dc Z2{ae w=0,h=0;ae W=0,H=0,cell=4;C sx=0,sy=0;O Z10>pixels;O Z14>xmap;O Z13>ii;O Z12>grad;O Z11>col;aJ Z65 U bh aT){ae longest=be cD);w=be 16 Z(C(aT)*Z35/(CELL*longest)+bP);h=be 16 Z(C(aT)*Z34/(CELL*longest)+bP cF small=bg w,h);cell=be CELL,(MIN_SHORT_SIDE+small-1)/small);sx=C(Z35)/w;sy=C(Z34)/h;W=w*cell;H=h*cell;}aJ resize(K bB*src bf nc,bW rgb Z aT){Z65(cD,aT);pixels ac W*H);xmap ac W);G x=0;x<W;++x){xmap[x]=tap(x,Z35,W);xmap[x].a*=nc;xmap[x].b*=nc;}bS H;++y){al v=tap(y,Z34,H);K bB*a=src+ci(v.a)*Z36,*b=src+ci(v.b)*Z36;Z10*dst=cP y*W;G x=0;x<W;++x){al t=xmap[x];al mix=[&]U k){ae p=a[t.a+k]*(256-t.f)+a[t.b+k]*t.f;ae q=b[t.a+k]*(256-t.f)+b[t.b+k]*t.f;J bB((p*(256-v.f)+q*v.f+32768)>>16);};bB blue=mix(rgb?2:0),green=mix(1),red=mix(rgb?0:2);dst[x]={blue,green,red,bB((red+2*green+blue+2)>>2)};}}}aJ Z69(){bM K Z9 lut;grad.assign(w*h,{});col.assign(w*h,{});ii ac(w+1)*(h+1));bF ii R,w+1,Z13{}cF span=be 1,cell/CELL);G cy=0;cy<h;cy++){Z13 ck{};ii[(cy+1)bN]={};G cx=0;cx<w;cx bV idx=cy*w+cx;al&g=grad[idx];ae l=0,u=0,v=0,c=0;Z13 e{};G dy=0;dy<cell;dy bV y=cy*cell+dy;K Z10*p=cP y*W;K Z10*t=p-bg y,span)*W,*b=p+bg H-1-y,span)*W;G dx=0;dx<cell;dx bV x=cx*cell+dx;al m=p[x];l+=m.l;u+=m.r-m.g;v+=m.b-m.g;c+=be m.r,be m.b,m.g))-bg m.r,bg m.g,m.b)cF gx=ae(p[bg W-1,x+span)].l)-p[be 0,x-span)].l;ae gy=ae(b[x].l)-t[x].l;K al&v0=lut(gx,gy);e.x+=v0 .x;e.y+=v0 .y;g.bins[v0 .i]+=v0 .a;g.bins[v0 .j]+=v0 .b;g.Z50[v0 .i]+=v0 .a*v0 .s;g.Z50[v0 .j]+=v0 .b*v0 .t;}}C z=cO(cell*cell)as cell!=CELL)bL 8 aW{g.bins[j]*=16*z;g.Z50[j]*=16*z;}col[idx]={l*z,u*z,v*z,c*z};ck=ck+Z13{e.x*z,e.y*z};ii[(cy+1)bN+cx+1]=ii[cy bN+cx+1]+ck;}}}cC bB*src bf nc,bW rgb Z aT,bW flip=ao){resize(src,cD,Z36,nc,rgb,aT)as flip)bS H;y++)D reverse(cP y*W,cP(y+1)*W);Z69();}Z13 sum bq K{al p=ii R+y bN,q=ii R+Y bN;J(q[X]-p[X])-(q[x]-p[x]);}Z1 from_pixels(K C*box)K{ae x=cw 0]/sx+bP,w-1),y=cw 1]/sy+bP,h-1);J{x,y,be x+1,cw 2]/sx+bP,w)),be y+1,cw 3]/sy+bP,h))};}};S Q Z41=80;Q Z49=5;Q NSTAT=8;Q Z43=80;ad Z22{C x,y,X,Y,rank;C w cK X-x;}C h cK Y-y;}C aR cK w()*h(de;az C Z29(Z22 a,Z22 b){J cR a.X,b.X)-be a.x,b.x))*cR a.Y,b.Y)-be a.y,b.y));}ad Z20{C mu,inv,ratio,ratio_inv,cm,scale_inv,prior,ydist;};using Z23=cE C,Z41>;ad Z21{ae region,label;C f[Z43];dc Neighborhood{C sum=0,bA=0,dd=-8,aG=0,pos=0,match=0;aJ add(C z,C w,C raw,C ov){C a=z*w;sum+=a;bA+=w as z>dd){dd=z;match=ov;}if(z>raw)aG++;pos+=w*be z-.6f,0.f);}aJ write(C*f,C z)K{f[0]=dd;f[1]=z-dd;f[2]=sum/(bA+.01f);f[3]=z-f[2];f[4]=pos/(bA+.75f);f[5]=bA;f[6]=aG;f[7]=match;}dc Z24{O Z23>z;O ae>ids;O Z21>Z53;aJ build(K Z22*Z61 Z n,K Z23*raw,K Z20*st Z k,C Z35,C Z34,K C*edges Z Z36){Z53 aX z dt as n<1)J;ids dt;C invw=1/Z35,invh=1/Z34;k=bg n,k);Z23 dd,bx{},dm{};dd.fill(-1000.f)bj n aF{cS{C p=(raw[i][j]-st[j].mu)*st[j].inv;df=p;dd[j]=be p,dd[j]);bx[j]+=p;dm[j]+=p*p;}}cS{bx[j]/=n;dm[j]=bl be.01f,dm[j]/n-bx[j]*bx[j]));}G c=0;c<Z41;c++){D iota(ids aK,ids br,0);al cmp=[&]U a Z b){J z[a][c]>z[b][c];};top(ids aK,ids aK+k,ids br,cmp);G t=0;t<k;t bV i=ids[t];C s=z[i][c];al b=Z61[i];C aR=b aq;K al&P=st[c];Z53 cq);al&row=Z53 .back();row.region=i;row aM=c;C*f=row.f;C bK=-20,cu=-20,avg=0,sqsum=0;ae better=0;bL Z41;j++aH j==c)ar bK=be bK,df);cu=be cu,dd[j]);avg+=df;sqsum+=sq(df);better+=df>s;}f[0]=s;f[1]=s-dd[c];f[2]=t;f[3]=s-bK;f[4]=bK;f[5]=avg;f[6]=sqsum;f[7]=s-cu;f[8]=better;f[9]=bx[c];f[10]=dm[c];f[11]=(s-bx[c])/dm[c];f[12]=raw[i][c];f[13]=dd[c];f[14]=s-bx[c];f[15]=b.rank;C Z56=b.w()/(b.w()+b.h()),aT=bl aR*invw*invh);C dy=(b.y+b.Y)*invh-1,dx=(b.x+b.X)*invw-1;f[16]=aT;f[17]=Z56;f[18]=(Z56-P.ratio)*P.ratio_inv;f[19 bi f[18]);f[20 bi dx);f[21]=dy;f[22 bi dy);f[23 bi dy-P.ydist);f[24]=P.prior;f[25]=(aT-P.cm)*P.scale_inv;f[26]=b.w()*invw;f[27]=b.h()*invh;f[28]=(b.x<=.01f)+(b.X>=Z35-.01f)+(b.y<=.01f)+(b.Y>=Z34-.01f);f[29]=be f[26],f[27]);f[30]=P.cm;f[31]=P.ratio;Neighborhood inner,bc,near;C am=0,center_x=0,center_y=0,w_vote=0,h_vote=0;C dA=-10.f;bL n;j++aH i==j)ar al a=Z61[j];C o=Z29(a,b);C q=z[j][c]as o<.02f*aR){dA=be dA,q);ar}C ov=o/(aR+a aq-o)as ov<.055f)ar C u=o/bg aR,a aq)as u>.57f aH a aq<aR)au add(q,u*ov,s,ov);else bc.add(q,u*ov,s,ov);}if(ov>.18f){near.add(q,ov*ov,s,ov);C w=sq(be.0f,q-.15f))*ov*ov;am+=w;center_x+=w*((a.x+a.X)-(b.x+b.X));center_y+=w*((a.y+a.Y)-(b.y+b.Y));w_vote+=w*a.w();h_vote+=w*a.h(de au write(f+32,s);bc.write(f+40,s);near.write(f+48,s);f[56]=au dd-bc.dd;f[57]=f[34]-f[42];f[58 bi center_x)bH.w());f[59 bi center_y)bH.h());f[60]=w_vote bH.w());f[61]=h_vote bH.h());f[62]=am;f[63]=s-dA as edges){Q indices[]={9,10,11,12,19,26,33,40,41,42,43,44,45,46};bL 14 aW f[64+j]=edges[Z36*i+indices[j]];}f[78]=s+2.f*aT-.35f*dd[c];f[79]=s+.75f*(f[36]-f[44]de}};S ad Z0{bB ce;Z0()=default;Z0 bq:x0(bB(x)),y0(bB(y)),x1(bB(X)),y1(bB(Y)){}bD Z1 cK{ce};}ae aR cK Z1(*this)aq;}dc Z5:Z0{C ag;dc Z6{ae Z35=0,Z34=0,mode=-1;O Z0>Z61;O D pair<ae Z>>bC;aJ build U w Z h Z aU aH w==Z35&&h==Z34&&aU==mode)J;Z35=w;Z34=h;mode=aU;Z61 aX bM V C aspects[]={.564f,.740f,.944f,1.217f,1.545f,1.927f};bC aX C base=aU>0?4.75f:6.25f;C cm=aU>0?1.314f:1.375f M C s=base;s<1.25f*bl C(w*h));s*=cm){for(C a:aspects){ae X=ae(s*a+bP,Y=ae(s/a+bP as X>w*1.17f||Y>h*1.17f||X<3||Y<3)ar bC cq bg w,X),bg h,Y)de bC cq w,h);bU bC aK,bC br);bC.erase(D unique(bC aK,bC br),bC br);C bs=aU>1?.165f:aU==1?.215f:.245f M al[X,Y]:bC){K ae dx=be 1 Z(X*bs+bP),dy=be 1 Z(Y*bs+bP cF nx=(w-X+dx-1)/dx,ny=(h-Y+dy-1)/dy;G j=0;j<=ny aW{ae y=(j*(h-Y)+ny/2)/be 1,ny);G i=0;i<=nx aF{ae x=(i*(w-X)+nx/2)/be 1,nx);Z61 aY{x,y,x+X,y+Y}de}}};Q Z42=48;az aJ Z76 bE Z1 b,C*dq){ae x=b.x0,y=b.y0,X=b.x1,Y=b.y1;ae w=X-x,h=Y-y;ae dx=(w+5)/8,dy=(h+5)/8;ae l=bg x,dx),r=bg g.w-X,dx),t=bg y,dy),v=bg g.h-Y,dy);Z13 am=aL bZ;C aR=C(w*h),area_inv=cO aR;C bx=am.mag()*area_inv;C inv=cO(bx+5.f);C pw=C(w)/g.w,ph=C(h)/g.h;C Z56=C(w)/(w+h);aC 0]=pw;aC 1]=ph;aC 2]=pw*ph;aC 3 bi pw-ph);aC 4 bi C(X+x)/g.w-1.f);aC 5]=C(Y+y)/g.h-1.f;aC 6 bi aC 5]);aC 7]=Z56;aC 8 bi Z56-bP;aC 9]=inv;aC 10]=bx;aC 11]=am.x*area_inv*inv;C bound=0.f,dz=0.f,dw=10.f;al side=[&]U k,Z13 a,Z13 inside,Z13 c,C a_size,C c_size,bW Z70){C f=cO a_size;C n=(Z70?a.x:a.y)*f,m=(Z70?a.y:a.x)*f;C bc=c_size>0?c.mag()/c_size:bx;C inner=(Z70?inside.x:inside.y)*f;C align=n/(2.f+inner*.5f+m*.75f+bx*.25f);C contrast=(n-.5f*bc)/(5.f+bc*.5f+bx);aC k+0]=n ca k+1]=m ca k+2]=inner ca k+3]=bc ca k+4]=align;aC k+5]=contrast;aC k+6]=c_size==0;bound+=n;dz+=bc;dw=bg dw,align);};side(12,aL,y,x+dx,Y),aL+dx,y,x+2*dx,Y),aL-l,y,x,Y),dx*h,l*h,true);side(19,g.sum(X-dx bZ,g.sum(X-2*dx,y,X-dx,Y),g.sum(X,y,X+r,Y),dx*h,r*h,true);side(26,aL,y,X,y+dy),aL,y+dy,X,y+2*dy),aL,y-t,X,y),dy*w,t*w,ao);side(33,aL,Y-dy,X,Y),aL,Y-2*dy,X,Y-dy),aL,Y,X,Y+v),dy*w,v*w,ao);aC 40]=bound ca 41]=dz ca 42]=dw;aC 43]=(bound+4.f)/(dz+12.f);aC 44]=aL+dx,y+dy,X-dx,Y-dy).mag()/((w-2*dx)*(h-2*dy))ca 45 bi aC 12]-aC 19])+bm aC 26]-aC 33]);aC 46]=bg aC 17],aC 24])+bg aC 31],aC 38]);aC 47]=1.f;}ad Z4{C bJ[Z42]{};C bD()bE Z1 r)K{C f[Z42];Z76(g,r,f);C s=0 bj Z42;++i)s+=bJ[i]*f[i];J s;}};az aJ propose bE K Z6&a,K Z4&m Z n,C iou,O Z5>&buf,O Z5>&dq){buf aX dq aX buf.reserve(a cz M al r:a.Z61)buf aY{r,m(g,r)});al cmp=[](K Z5&p,K Z5&q){J p.ag>q.ag;};al bz=buf aK;while(bz!=buf br&&ae(dq aS())<n){al stop=bz+D min<ci>(be 32,n*4),buf br-bz)as stop!=buf br)trim(bz,stop,buf br,cmp);bU bz,stop,cmp)M al i=bz;i!=stop;++i){cL ae aR=i->aR()M K al&prev:dq aH inter(*i,prev)*(1+iou)>iou*(aR+prev aq)bu dq aY*i)cg==n)bd bz=stop;}}S Q Z46=96;Q ROI_DIM=Z46+2;ad Z25{C a[8];Z25 bD+(K Z25&b cs+b.a[i];J r;}Z25 bD-(K Z25&b cs-b.a[i];J r;}Z25 mul(C k cs*k;J r;}C variance U k)K{J be 0.f,a[k+4]-sq(a[k]));}C diff(K Z25&m)K{J bm a[0]-m.a[0])+.75f*(bm a[1]-m.dB a[2]-m.a[2]));}dc Z8{ae w=0,h=0;O Z25>ii;cC Z2&g){w=g.w;h=g.h;ii ac(w+1)*(h+1));bF ii R,w+1,Z25{});bS h;y++){Z25 ck{};ii[(y+1)bN]={}bR al a=g.col bY;C grad=0 M C v:g.grad bY.bins)grad+=v*(cO 16.f);ck=ck+Z25{{a.l,a.u,a.v,grad,sq(a.l),sq(a.u),sq(a.v),sq(grad)}};ii[(y+1)bN+x+1]=ii[y bN+x+1]+ck;}}}Z25 aR bq K{al p=ii R+y bN,q=ii R+Y bN;J(q[X]-p[X])-(q[x]-p[x]);}Z25 bx bq K{J aR(x bZ.mul(cO((Y-y)*(X-x)));}aJ describe bE Z1 box,C*f)K{Z76(g,box,f cF x=box.x0,y=box.y0,X=box.x1,Y=box.y1;ae dx=(X-x+5)/8,dy=(Y-y+5)/8;ae a=be 0,x-dx*2),b=be 0,y-dy*2 cF A=bg w,X+dx*2),B=bg h,Y+dy*2);al v=aR(x bZ;al inner=v.mul(cO box aq);al bc=(aR(a,b,A,B)-v).mul(cO be 1,(A-a)*(B-b)-box aq));al centre=bx(x+dx,y+dy,X-dx,Y-dy);C color_sd=bl ak 0)+.5f*(ak 1)+ak 2))+100.f);f[48]=ak 0);f[49]=ak 1)+ak 2);f[50]=ak 3)/sq(5+au a[3]);f[51]=au diff(bc)bO 52 bi au a[0]-bc.a[0]);f[53 bi au a[1]-bc.dB au a[2]-bc.a[2]);f[54]=au diff(centre)bO 55]=(au a[3]+3.f)/(bc.a[3]+5.f);f[56]=(ak 0)+200)/(bc an 0)+400);f[57]=(ak 3)+36)/(bc an 3)+36);f[58 bi au dB au a[2]);f[59 bi au a[0]-128);C mn=10.f,am=0.f,cost=0.f,outside=0.f;al edge=[&]U q,K Z25&in,K Z25&dq,K Z25&left){C d=in.diff(dq);C ext=au diff(dq);C l=bl 100+in an 0)+dq an 0));f[q]=d bO q+1]=d/l;f[q+2]=(ext-au diff(in))bO q+3]=d/(left.diff(in)+10.f);f[q+4 bi in.a[0]-dq.a[0])/(in.a[3]+dq.a[3]+10);f[q+5 bi in.a[1]-dq.dB in.a[2]-dq.a[2]);f[q+6 bi in.a[3]-dq.a[3])/(au a[3]+5);f[q+7]=bl in an 3)+1)/(in.a[3]+5);mn=bg mn,f[q]);am+=f[q];cost+=f[q+3];outside+=f[q+2];};edge(60,bx(x,y,x+dx,Y),x>a?bx(a,y,x,Y):bc,bx(x+dx,y,x+2*dx,Y));edge(68,bx(X-dx bZ,A>X?bx(X,y,A,Y):bc,bx(X-2*dx,y,X-dx,Y));edge(76,bx(x,y,X,y+dy),y>b?bx(x,b,X,y):bc,bx(x,y+dy,X,y+2*dy));edge(84,bx(x,Y-dy,X,Y),B>Y?bx(x,Y,X,B):bc,bx(x,Y-2*dy,X,Y-dy));f[92]=mn;f[93]=am;f[94]=cost;f[95]=outside;}dc Z3{C bJ[Z42]{};C ag bE Z1 r)K{ae x=r.x0,y=r.y0,X=r.x1,Y=r.y1;ae w=X-x,h=Y-y,dx=(w+5)/8,dy=(h+5)/8;Z13 am=aL bZ;Z13 l=aL,y,x+dx,Y),a=g.sum(X-dx bZ;Z13 t=aL,y,X,y+dy),b=aL,Y-dy,X,Y);C aw=w/C(g.w),ah=h/C(g.h);C cx=(x+X)/C(g.w)-1.f,cy=(y+Y)/C(g.h)-1.f;C ratio=C(w)/(w+h);al p=bJ;C s=p[0]*aw+p[1]*ah+p[2]*aw*ah+p[3]*bm aw-ah)+p[4]*bm cx)+p[5]*cy+p[6]*bm cy)+p[7]*ratio+p[8]*bm ratio-bP+p[47];C ma=am.mag(),iw=cO(ma+5.f*w*h);C ax=(l.x*(p[12]+p[40])+a.x*(p[19]+p[40])+l.y*p[13]+a.y*p[20]+p[45]*bm l.x-a.x))*w/dx;C ay=(t.y*(p[26]+p[40])+b.y*(p[33]+p[40])+t.x*p[27]+b.x*p[34]+p[45]*bm t.y-b.y))*h/dy;J s+p[10]*ma/(w*h)+(p[9]*w*h+p[11]*am.x+ax+ay)*iw;}aJ shortlist bE K Z6&a Z n,O Z5>&dq)K{dq aX dq.reserve(a cz M al r:a.Z61)dq aY{r,ag(g,r)})cg>n){trim(dq aK,dq aK+n,dq br,[](K Z5&u,K Z5&v){J u.ag>v.ag;});dq ac n de};S template<ae DIM>ad Z28{ae cI=0,da=0;C bias=0;O bB>feat;ch splits,leaf;aQ Z27>bW load(Z27&r aH cI<1||cI>6||da<1||da>2048 bk bias=r.aO;feat ac da*cI)cJ f:feat){f=r.db as f>=DIM bk}r.bX splits,da*cI);J r.cn(leaf,da,1<<cI);}C logit(K C*f)K{C v=bias;G i=0,j=0;i<da aF{ae code=0;G h=0;h<cI;h++,j++)code|=(f[feat[j]]>splits[j])<<h;v+=leaf[(i<<cI)+code];}J v*2.f;}C ag(K C*f)K{J cO(1.f+D exp(Z75(-logit(f),-40.f,40.f))de;S ad Z7{Z3 gate;Z28<Z46>head;C bias=0.f,mix=0.f;aJ ag bE K Z6&a Z dC,Z8&color,O Z5>&options)K{gate.shortlist(g,a,dC,options);color.bb g)cJ b:options){C f[Z46];color.describe(g,b,f);b.ag=head.logit(f)+bias*(f[0]+f[1])+mix*b.ag;}}bM aJ choose(O Z5>&Z55,O Z5>&dq Z n,C aA){dq aX bU Z55 aK,Z55 br,[](K Z5&u,K Z5&v){J u.ag>v.ag;})cJ c:Z55){ae aR=c aq;bW accept=true cJ bK:dq aH inter(c,bK)*(1+aA)>aA*(aR+bK aq)){accept=aj bd if(accept){dq aY c)cg==n)bd}};S Q Z47=24;Q Z44=8*8*Z47+Z42;Q bv=(Z44-Z42)/2;ad Z19{C f[Z47];dc Level{ae w=0,h=0,bs=1;O Z19>tiles;O Z19>tmp;cC Z2&g Z Z36){bs=Z36;w=(g.w+bs-1)/bs;h=(g.h+bs-1)/bs;tmp ac 2*w);tiles ac w*h);bS h;++y){G x=0;x<w;++x){al&a=tiles bY;a={};ae n=0;G j=y*bs;j<bg(y+1)*bs,g.h);++j)G i=x*bs;i<bg(x+1)*bs,g.w);++i){al&u=g.grad[j*g.w+i];al c=g.col[j*g.w+i]bw 8;++k){a dv+=u.bins[k];a.f[8+k]+=u.Z50[k];}a.f[16]+=c.l;a.f[17]+=c.u;a.f[18]+=c.v;a.f[19]+=c.chroma;++n;}C z=cO n bw 20;++k)a dv*=z bw 8;++k)a.f[20]+=a dv;}}bS h;y++){al*dq=tiles R+y*w;al*row=tmp R+(y%2)*w;bp dq,w,row);K al*up=y?tmp R+((y+1)%2)*w:row,*dn=y+1<h?dq+w:row bR ae l=x?x-1:x,r=x+1<w?x+1:x;C*f=aC x].f;al&p=row[x];al avg=[&]U k){J(up[x]dv+dn[x]dv+row[l]dv+row[r]dv)*.25f;};C mag=avg(20),base=p.f[20];C inv=cO(.57f*base+.43f*mag+37.f);C cB 16]bw 8;k++){C u=(.68f*p dv+.32f*avg(k))*inv;C signed_sum=(.68f*p.f[k+8]+.32f*avg(k+8))*inv;f[k]=bl bg.50f,u)*.50f);cB k]=u+signed_sum;cB k+8]=u-signed_sum;}G k=0;k<8;k++){C v=(cB 2*k]*2.f+cB 2*k+1]+cB(2*k+15)&15])*.25f;f[k+8]=bl Z75(v,0,bP*bP;}f[16]=(p.f[16]-128.f)*(cO 290.f);f[17]=Z75(p.f[17]/137.f,-.5f,bP;f[18]=Z75(p.f[18]/137.f,-.5f,bP;f[19]=bg.5f,p.f[19]/190.f);f[20]=base/(base+225.f)*.5f;f[21]=Z75((p.f[16]-avg(16))*.0065f,-.5f,bP;f[22]=(base-mag)*inv*.22f;f[23]=.25f;}}}aJ root(Z1 box,C*dq)K{K C dx=box.w()/(6.f*bs),dy=box.h()/(6.f*bs);C x0=C(box.x0)/bs-.5f-.5f*dx,y0=C(box.y0)/bs-.5f-.5f*dy;ae ix[8],rx[8];C ax[8]bj 8;++i){C x=x0+dx*i;bQ x));ix[i]=Z74(j,w-1);rx[i]=Z74(j+1,w-1);ax[i]=x-j as x<-.55f||x>w-.45f)ix[i]=-1;}bo 8;++i){C y=y0+dy*i as y<-.55f||y>h-.45f){bF dq,Z47*8,0.f);dq+=8*Z47;ar}bQ y));al p=cW j,h-1)*w,q=cW j+1,h-1)*w;C f=y-j bw 8;++k,dq+=Z47){ae l=ix[k],r=rx[k];C a=ax[k]as l<0){bF dq,Z47,0.f);ar}C u=(1-a)*(1-f),v=a*(1-f),t=(1-a)*f,s=a*f;G d=0;d<Z47;++d)aC d]=u*p[l].f[d]+v*p[r].f[d]+t*q[l].f[d]+s*q[r].f[d];}}}dc Z18{cE Level,4>levels;cC Z2&g){bo 4 aF levels[i].bb g,1<<i);}aJ root(K Z2&grid,Z1 b,C*dq)K{ae a=b aq;ae k=(a>=100)+(a>=400)+(a>=1600);levels[k].root(b,dq);Z76(grid,b,dq+8*8*Z47 de;S S Q PATCH_SIDE=4;Q Z45=Z47*PATCH_SIDE*PATCH_SIDE;Q Z48=32;az aJ patch(K Level&map Z x Z y,C*dq){G j=-1;j<=2;++j){K al*p=map.cW y+j,map.h-1)*map.w as x>=1&&x+2<map.w){cc dq,p+x-1,4*cA Z19));}else{G i=-1;i<=2 aF cc dq+(i+1)*Z47,p+Z74(x+i,map.w-1),cA Z19));}dq+=4*Z47;}}ad Z17{ae aG=0;ch pca;ch means,invstd,cQ;aJ set(K C*p,K C*c,K C*s Z k){aG=k;ae rows=Z45+1;pca.assign(p,p+rows*Z48);means.assign(c,c+k*Z48);invstd.assign(s,s+k*Z48);cQ ac k);bL k aW{C z=0 cr z+=sq(c[j*Z48+i]);cQ[j]=-.5f*z;}}aJ project(K C*input,C*vec)K{bp pca R,Z48,vec);al*bJ=pca R+Z48 bj Z45;i++,bJ+=Z48){C x=input[i];bL Z48 aW vec[j]+=x*bJ[j];}normalize(vec);}bM aJ normalize(C*vec){C norm=0.f cr norm+=vec[i]*vec[i];C cm=bl Z48/(norm+1.f))cr vec[i]*=cm;}ae closest(K C*v)K{al*m=means R;C best=-1.e10f;ae id=0;bL aG;j++,m+=Z48){C ag=0 cr ag+=v[i]*m[i];ag+=cQ[j]as ag>best){id=j;best=ag;}}J id;}ae dim cK aG*Z48*6;}};az aJ power_norm(C*v Z n){C sum=0 bj n aF sum+=bm v[i]);C m=bl cO(sum+1.e-6f))bj n aF v[i]=D copysign(bl bm v[i]))*m,v[i]);}ad Z16{C first[Z48];dc Z15{ae w,h,bs;O Z16>aE;O uint16_t>keys;cC Level&l,K Z17&book){w=be 0,l.w-1);h=be 0,l.h-1);bs=l.bs;aE ac w*h);keys ac w*h);C bA=C(bs);Q T=1;bS h;y++){alignas(64)C block[T][Z48]bR al v=block[x%T];{alignas(64)C input[Z45];patch(l,x,y,input);book.project(input,v);}ae key=book.closest(v);keys bY=key*Z48;al*bx=book.means R+key*Z48,*stddev=book.invstd R+key*Z48;Z16&item=aE bY cr{C a=(v[i]-bx[i])*stddev[i];item cV=bA*a;}}}}aJ accumulate(Z1 b Z ds,C*v)K{ae l=b.x0/bs,t=b.y0/bs;ae r=bg w,(b.x1-1)/bs),d=bg h,(b.y1-1)/bs cF midx=(b.x0+b.x1)/(2*bs),midy=(b.y0+b.y1)/(2*bs);K C inv=cO bs as l>=r||t>=d)J;G y=t;y<d;y++){G x=l;x<r;x bV key=keys bY;ae q=2+(x>=midx)+2*(y>=midy);C*f=v+key,*s=f+ds,*local=f+q*ds;al&u=aE bY cr{f[i]+=u cV;C a=u cV*inv;s[i]+=bs*(a*a-1.f);local[i]+=u cV;}}}}dc Words{cE Z15,3>maps;cC Z18&ap,K Z17&d){bL 3 aW maps[j].bb ap.levels[j],d);}aJ dC(Z1 r,K Z17&d,C*dq)K{ae ds=d.aG*Z48;bF dq,d.dim(),0.f)cJ m:maps aH r aq>=m.bs*m.bs*12)m.accumulate(r,ds,dq);}power_norm(dq,ds*2);power_norm(dq+2*ds,ds*4 de;S S static_assert(cA C)==4&&D numeric_limits<C>::is_iec559,"32-bit IEEE floats required");ad Z27{K bB*p,*end;bW Z71=true;bB get(aH p==end ct J*p++;}ba u32(aH end-p<4 ct ba a=ba(p[0])|(ba(p[1])<<8)|(ba(p[2])<<16)|(ba(p[3])<<24);p+=4;J a;}C aO{ba raw=u32()as(raw&0x7fffffffU)>0x49742400U){Z71=aj J 0.f;}C f;cc&f,&raw,4);J f;}aJ read(C*v Z n){bo n aF v[i]=aO;}aJ read(ch&v Z n){v dt;read(v R,n);}C half(){at u=db;u|=at(db)<<8;J cY u);}C cY at u){at e=(u>>10)&31U,m=u&1023U as e==31U ct if(!e)J C(m)*((u&32768u)?-0x1p-24f:0x1p-24f);ba cN=((u&32768u)<<16)|((e+112u)<<23)|(m<<13);C x;cc&x,&cN,4);J x;}aJ bX C*v Z n){bo n;++i)v[i]=half();}aJ bX ch&v Z n){v dt;bX v R,n);}bW Z64(O bB>&dq Z n Z cN aH cN<1||cN>8 bk at m=1u<<cN,bz[257]{};bB Z68[4096]M at af m aF{at aG=4096-bz[i]as i+1<m){aG=db;aG+=at(db)<<8;}if(!aG||aG>4096-bz[i]bk bF Z68+bz[i],aG,bB(i));bz[i+1]=bz[i]+aG;}V at init=1u<<23;at cH=u32()as cH<init||cH>=(init<<8)bk dq dt M bB&v:dq){at t=cH&4095;v=Z68[t];cH=(cH>>12)*(bz[v+1]-bz[v])+t-bz[v];while(cH<init aH p==end bk cH=(cH<<8)|*p++;}}J Z71&&cH==init;}bW Z60(ch&dest Z rows Z cols Z cN,bW part aH cN<2||cN>8 bk ch cm(rows);O bB>code as part){ae shift=get(cF Z35=db as!Z64(code,rows,Z35)bk bo rows aF{at h=code[i]+shift as h>=124 bk cm[i]=cY db|(h<<8)de else bX cm R,rows)as!Z64(code,cb,cN)bk dest ac cb)bj cb aF{ae q=code[i]-(1<<(cN-1));dest[i]=(cN==2?2*q+1:q)*cm[i/cols];}J Z71;}bW cn(ch&v Z rows Z cols aH end-p<rows*(2+cols)bk ch f;bX f,rows);v ac cb)bj cb aF v[i]=f[i/cols]*(db-128);J Z71;}};S az ae reflect_channel U j){J j<8?(-j&7):(j<16?8+((4-j)&7):j);}az ae tile_index U i Z side,bW right){ae p=i/24,x=p%(side/2),y=p/(side/2 cF k=i%24;J 24*(side*y+(right?side-1-x:x))+(right?reflect_channel(k):k dj co C v Z i){J(i&16)?-v:v;}az bW paired_model(Z27&r,ch&p,ch&c,ch&s,ch&q Z k Z Z59 Z cN aH k%2||k<2||k>512 bk ch z;r.read(p R,16)as!r.Z60(z,Z48,Z45/2,Z59,ao)bk bo Z45/2 aF bL Z48 aW{C v=z[j*(Z45/2)+i];p[(bG 4,ao)+1)*Z48+j]=v;p[(bG 4,true)+1)*Z48+j]=co v,j);}ae half=k*Z48/2 as!r.cn(z,k,Z48)bk c ac 2*half);s ac 2*half)bj half aF{c[i]=z[i];c[i+half]=co z[i],i);s[i]=s[i+half]=z[i+half];}J r.Z60(q,Z41*(bv+6*half)/64,64,cN,true);}az aJ fold(K C*raw,C*dst Z k){bo bv aF dst[i]=raw[bG 8,ao)]+raw[bG 8,true)];bp raw+Z44-Z42,Z42,dst+bv);raw+=Z44;dst+=bv+Z42;ae h=k*Z48/2;G t=0;t<6;t bV bK=t<2?t:t^1;al a=raw+t*(2*h);al b=raw+(bK*2+1)*h bj h;i+=Z48){bL 16 bI+b[i+j]as t==1)G j=16;j<32 bI+b[i+j];else G j=16;j<32 bI-b[i+j];}dst+=h;}}S ad Model{Z7 Z31;Z17 dict;ch W;C bias[Z41]{};Z20 Z63[Z41]{};Z28<Z43>head;ae dim=0;C shared[18]{};ch cv;bW load(K aJ*aE,ci cn aH!aE||cn<36||cn>32u*1024*1024||D memcmp(aE,"SBX",3)!=0 bk al raw=static_cast<K bB*>(aE)as raw[3]!='6' bk Z27 r{raw+4,raw+cn}as r.u32()!=cn-12 bk al expected=r.u32();ba hash=2166136261U M al ptr=r.p;ptr!=r.end;ptr++)hash=(hash^*ptr)*16777619U as hash!=expected||r.u32()!=(dh?1u:80u)bk ae k bn,cN bn;head.da bn;head.cI bn;at flags=r.u32()as(flags&~143U)!=112U bk ae Z59=ae(flags&15)as Z59<4||Z59>8||k<1||k>512 bk r.read(Z31 .gate.bJ,Z42);Z31 .head.da bn;Z31 .head.cI bn;Z31 .bias=r.aO as!Z31 .head.load(r)bk ch p((Z45+1)*Z48),q,c,s as!paired_model(r,p,c,s,q,k,Z59,cN)bk dict.set(p R,c R,s R,k cF desc=(Z44-Z42+dict.dim())/2;dim=desc+Z42;al geometry=[&](C*dst){ch geom as!r.cn(geom,Z42,Z41)){r.Z71=aj J;}bp geom R,Z42*Z41,dst);};{W ac dim*Z41)bj desc aF{C*dst=W R+(i<bv?i:i+Z42)*Z41;cS dst[j]=q[j*desc+i];}geometry(W R+bv*Z41);}r.read(bias,Z41)cJ st:Z63){st={ai,ai,ai,ai};}if(!head.load(r)bk if(flags&128){r.bX shared,18)as!r.cn(cv,dh?29:9,Z41)bk}J r.Z71&&r.p==r.end;}};S az C box_area(K aD&b){J(b.x1-b.x0)*(b.y1-b.y0 dj box_iou(K aD&p,K aD&q){C in=cR p.x1,q.x1)-be p.x0,q.x0))*cR p.y1,q.y1)-be p.y0,q.y0));J in/(box_area(p)+box_area(q)-in+1.e-8f);}ad View{cE aD,160>Z61;ae n;};az ae fuse(K View*cG Z num,aD*Z53 Z limit,C aA,C nms,C match,C mix,C correction,C location,O aD>&dC){dC aX dC.reserve(num*cG[0]cz;G v=0;v<num;v++){bo cG[v].n aF{al c=cG[v].Z61[i];C s=c.ag,am=c.ag;C x=c.x0*am,y=c.y0*am,X=c.x1*am,Y=c.y1*am;bL num;j++aH v==j)ar C best=0.f;K aD*vote=dg bw cG[j].n;k++){K al&q=cG[j].Z61[k]as q.ag<=best)break as q aM!=c aM)ar C ov=box_iou(c,q)as ov<=match)ar C a=q.ag*bg 1.f,ov*2.2f)as a>best){best=a;vote=&q;}}if(vote){s+=best;C w=best*location;am+=w;x+=vote->x0*w;y+=vote->y0*w;X+=vote->x1*w;Y+=vote->y1*w;}}C ag=(1.f-mix)*c.ag+mix*s/num;ag=ag/(ag+(1.f-ag)*correction)as ag>=aA&&am>0.f)dC aY{x/am,y/am,X/am,Y/am,ag,c aM}de bU dC aK,dC br,[](K aD&a,K aD&b){J a.ag>b.ag;}cF n=0 cJ c:dC){cL bL n;j++aH c aM==Z53[j]aM&&box_iou(c,Z53[j])>nms bu Z53[n++]=c as n>=limit)bd J n;}S Q BLOCK=4;bM az aJ Z39(K Model&m,K C*aE,Z23*pred Z n){C Z62[BLOCK][Z41];bL BLOCK;++j)bp m.bias,Z41,Z62[j]cF len=m.dim bw len;++k){K C*p=m.W R+k*Z41;bL BLOCK;++j){C x=aE[j*len+k];G c=0;c<Z41;++c)Z62[j][c]+=x*p[c];}}bL n;++j)bp Z62[j],Z41,pred[j]R);}bM aJ Z40(K Model&m,K C*aE,Z23*pred Z n){Z39(m,aE,pred,n);}ad Z26{Model m;ae Z73=0;ae Z72[aV][2]{};Z2 g;Z18 ap;Z8 color;Words words;Z24 ctx;Z6 Z33;ch raw,desc,edges;O Z5>all,Z32;O Z22>Z61;O Z23>Z62;O aD>hits;ae run(K bB*image bf Z37,K aB&o cd Z38,bW flip=ao){g.bb image,cD,Z36,3+(Z37>>1),Z37&1,o aS,flip);Z72[Z73][0]=g.W;Z72[Z73++][1]=g.H;bT Z33 .build(g.w,g.h,o.aU cF dC=bg 5600,be 360,10*dk-150));m.Z31 .ag(g,Z33,dC,color,all);m.Z31 .choose(all,Z32,dk,.55f cF n=ae(Z32 aS())as!n)J 0;bT ap.bb g);words.bb ap,dp);bT Z61 dt;Z62 dt;edges ac n*Z42);desc ac BLOCK*m.dim);raw ac Z44+dp.dim())bj n;i+=BLOCK){ae num=bg BLOCK,n-i);bL num aW{al r=Z32[i+j];Z61[i+j]={r.x0*g.sx,r.y0*g.sy,r.x1*g.sx,r.y1*g.sy,r.ag};C*x=raw R;ap.root(g,r,x);bp x+Z44-Z42,Z42,edges R+(i+j)*Z42);words.dC(r,dp,x+Z44);fold(x,desc R+j*m.dim,dp.aG);}Z40(m,desc R,Z62 R+i,num);}bT ctx.build(Z61 R,n,Z62 R,m.Z63,Z49,C(Z35),C(Z34),edges R,Z42);bT hits.clear()cJ row:ctx.Z53){C prob=m.head.ag(row.f);al b=Z61[row.region];hits aY{b.x,b.y,bg C(Z35),b.X),bg C(Z34),b.Y),prob,row aM});}bT bU hits aK,hits br,[](K aD&a,K aD&b){J a.ag>b.ag;}cF aG=0 cJ b:hits aH b.ag<o.aA)break;cL Z22 a{b.x0,b.y0,b.x1,b.y1,0.f}bj aG aF{al&prev=du as prev aM!=b aM)ar Z22 z{prev.x0,prev.y0,prev.x1,prev.y1,0.f}as Z29(a,z)*(1.f+o.nms)>o.nms*(a aq+z aq)bu aC aG++]=b as aG==Z38)bd bo aG aF{al&box=du;Z22 a{box.x0,box.y0,box.x1,box.y1,0.f};C x=0,y=0,X=0,Y=0,am=0 cJ q:hits aH q aM!=box aM)ar Z22 b{q.x0,q.y0,q.x1,q.y1,0.f}as Z29(a,b)*1.31f<=.31f*(a aq+b aq))ar C w=q.ag*bl q.ag);am+=w;x+=q.x0*w;y+=q.y0*w;X+=q.x1*w;Y+=q.y1*w;}if(am>1.e-18f){box.x0=x/am;box.y0=y/am;box.x1=bg C(Z35),X/am);box.y1=bg C(Z34),Y/am de ae kept=0 bj aG aF{Z22 a{du.x0,du.y0,du.x1,du.y1,0};bW duplicate=aj bL kept;j++aH aC j]aM!=du aM)ar Z22 b{cl x0,cl y0,cl x1,cl y1,0};C in=Z29(a,b),am=a aq+b aq as in*1.52f>.52f*am||(in>.94f*bg a aq,b aq)&&in*1.30f>.30f*am)){duplicate=true;bd if(!duplicate)aC kept++]=du;}((aJ)0)as flip)bL kept aW{C l=cl x0;cl x0=Z35-cl x1;cl x1=Z35-l;}J kept;}ae adjust(K aD*found Z n Z Z35 Z Z34,K aB&o cd cap){ae aG=0;cE aD,160>sorted;Z23 presence{};if V(dh)bo n aF{al&v=presence[found[i]aM];v=be v,found[i].ag);}bo n aF{al b=found[i];C s=b.ag;C w=(b.x1-b.x0)/Z35,h=(b.y1-b.y0)/Z34,r=bl w*h),a=w/(w+h);C x=bm(b.x0+b.x1)*.5f/Z35-bP,y=(b.y0+b.y1)*.5f/Z34;C same=0,bK=0,rival=0,am=0;bL n;j++aH j==i)ar K al&q=found[j]as q aM==b aM)same=be same,q.ag);else{bK=be bK,q.ag);rival=be rival,box_iou(b,q)*q.ag);}am+=q.ag;}C f[]={1,w,h,r,a,x,y,bm y-bP,w*h,bm a-bP,same,bK,rival,am,rival/(s+.04f),am/(1+am),same/(s+.04f),C(s>same)};C local[]={1,r,a,y,x,rival,am,same,s};C delta=0;bL 18 aW delta+=m.shared[j]*f[j];al z=m.cv R M C v:local){delta+=z[b aM]*v;z+=Z41;}if V(dh)cS if(j!=b aM)delta+=z[b aM*Z41+j]*presence[j];b.ag=s/(s+(1-s)*D exp(Z75(-delta,-16.f,16.f)))as b.ag>=o.aA)sorted[aG++]=b;}bU sorted aK,sorted aK+aG,[](K aD&x,K aD&y){J x.ag>y.ag;});aG=bg aG,cap);bp sorted R,aG,dq);J aG;}ae dispatch(K bB*image Z w Z h Z Z36 Z fmt,K aB&o cd cap){Z73=0 as by==1)J run(image,w,h,Z36,fmt cZ View cG[aV]{}bj by aF{aB sub=o;sub.aA=.001f;sub.nms=.37f;bW reflect=i==1 as by>3){bM Q plan[aV][3]={{352,210,0},{293,183,1},{488,354,0},{248,165,0},{392,260,1},{576,400,1},{324,200,2},{224,160,1},{496,360,1},{312,200,0},{408,272,0},{536,370,0},{640,440,0},{298,190,3},{704,510,1},{748,560,0},{304,385,4},{272,280,0}};sub aS=D clamp(o aS*plan[i][0]/352,64,768);sub ab=D clamp(dk*plan[i][1]/210,1,1024);reflect=(plan[i][2]&1)!=0;sub.aU=be o.aU,plan[i][2]>>1);}else if(i==1){sub aS=be 64,o aS*5/6);sub ab=be 1,dk*7/8);}else if(i==2){sub aS=bg 768,o aS*25/18);sub ab=bg 1024,dk*27/16);}al&v=cG[i];v.n=run(image,w,h,Z36,fmt,sub,v.Z61 R Z(v cz,reflect);}K bW Z52=by>3 as Z52&&!m.cv.empty()){aD detected[160];K ae n=fuse(cG,by,detected,160,.003f,o.nms,.59f,1.f,.65f,1.f,hits);J adjust(detected,n,w,h cZ}J fuse(cG,by,dq,cap,o.aA,o.nms,Z52?.59f:.35f,Z52?1.f:.68f,Z52?.65f:.83f,1.f,hits de;}ad aa:sb::Z26{};extern "C"{ae sb_resolution U bh aT Z*w Z*h aH!w||!h||Z35<1||Z35>65536||Z34<1||Z34>65536||aT<64||aT>768)J-1;sb::Z2 grid;grid.Z65(cD,aT);*w=grid.W;*h=grid.H;J 0;}ae sb_last_resolution(K aa*h Z pass Z*w Z*Z34 aH!h||!w||!Z34||pass<0||pass>=h->Z73)J-1;*w=h->Z72[pass][0];*Z34=h->Z72[pass][1];J 0;}aa*sb_create(K aJ*model,ci n){try{D unique_ptr<aa>h(new aa)as!h->m.load(model,n))J dg;J h.release();}catch(...){J dg;}}aJ sb_destroy(aa*h){delete h;}K char*sb_backend(K aa*h aH!h)J dg;J "portable";}K char*sb_label U i){bM K char*K names[]={"person","bicycle","car","motorcycle","airplane","bus","train","truck","boat","traffic_light","fire_hydrant","stop_sign","parking_meter","bench","bird","cat","dog","horse","sheep","cow","elephant","bear","zebra","giraffe","backpack","umbrella","handbag","tie","suitcase","frisbee","skis","snowboard","sports_ball","kite","baseball_bat","baseball_glove","skateboard","surfboard","tennis_racket","bottle","wine_glass","cup","fork","knife","spoon","bowl","banana","apple","sandwich","orange","broccoli","carrot","hot_dog","pizza","donut","cake","chair","couch","potted_plant","bed","dining_table","toilet","tv","laptop","mouse","remote","keyboard","cell_phone","microwave","oven","toaster","sink","refrigerator","book","clock","vase","scissors","teddy_bear","hair_drier","toothbrush"};static_assert(cA names)/cA names[0])==sb::Z41,"check label list");J i>=0&&i<sb::Z41?names[i]:dg;}aB dl U cj){switch(cj){case di:J{192,72,0,.28f,.37f,1};case SB_QUALITY:J{352,210,0,.28f,.45f,aV};case cT:J{288,160,0,.28f,.38f,3};default:J{288,160,0,.28f,.37f,1};}}aB cX K aa*h Z cj){al o=dl(cj)as!h)J o;if V(sb::dh aH h->dp.aG<=8 aH cj==di){o aS=160;dk=48;aP cf){o aS=208;dk=84;aP cT){o aS=240;dk=112;}}else if(h->dp.aG<=16 aH cj==di){dk=64;aP cf){o aS=240;dk=112;}aP di){o aS=224;dk=80;aP cT){o aS=352;dk=210;}}J o;}ae sb_detect(aa*h,K at char*src bf fmt,K aB*opt cd cap aH!h||!src||!dq||cap<1||Z35<1||Z35>65536||Z34<1||Z34>65536||fmt<0||fmt>3||Z36<Z35*(3+fmt/2)||ci(Z36)>SIZE_MAX/ci(Z34))J-1;al o=opt?*opt:cX h,cf);al finite=[](C x){ba n=0;cc&n,&x,cA x));J(n&0x7f800000u)!=0x7f800000u;}as!finite(o.nms)||!finite(o.aA)||o aS<64||o aS>768||dk<1||dk>1024||o.aU<0||o.aU>2||by<1||by>aV||!(o.nms>0.f&&o.nms<=1.f)||!(o.aA>=0.f&&o.aA<=1.f))J-1;try{J h->dispatch(src,cD,Z36,fmt cZ}catch(...){J-2;}}}
