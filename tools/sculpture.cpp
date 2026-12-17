// Stacked, bevelled rings on a torus knot. Orthographic projection and ambient occlusion.
#include <algorithm>
#include <cmath>
#include <cstdio>
#include <vector>
using namespace std;
struct V{
 double x,y,z;
 V operator+(V b)const{return{x+b.x,y+b.y,z+b.z};}
 V operator-(V b)const{return{x-b.x,y-b.y,z-b.z};}
 V operator*(double f)const{return{x*f,y*f,z*f};}
 double dot(V b)const{return x*b.x+y*b.y+z*b.z;}
 V cross(V b)const{return{y*b.z-z*b.y,z*b.x-x*b.z,x*b.y-y*b.x};}
 double len()const{return sqrt(dot(*this));}
 V norm()const{return *this*(1/len());}
 V rot(double a)const{return {x*cos(a)-y*sin(a),x*sin(a)+y*cos(a),z};}
 V pitch(double a)const{return{x,y*cos(a)-z*sin(a),z*cos(a)+y*sin(a)};}
};
constexpr double pi=M_PI;
const int W=2400,H=2100;
float zb[H][W];unsigned char pic[H][W][4];
V curve(double t){return V{sin(t)+2*sin(t*2),cos(t)-2*cos(t*2),-1.24*sin(t*3)}.pitch(-.29).rot(.34);}
struct Vertex{V p,c;};
void triangle(Vertex a,Vertex b,Vertex c){
 V e=b.p-a.p, f=c.p-a.p; double det=e.x*f.y-e.y*f.x;
 if(abs(det)<1e-6)return;
 for(int y=max(0,(int)min({a.p.y,b.p.y,c.p.y}));y<=min(H-1,(int)max({a.p.y,b.p.y,c.p.y}));y++)for(int x=max(0,(int)min({a.p.x,b.p.x,c.p.x}));x<=min(W-1,(int)max({a.p.x,b.p.x,c.p.x}));x++){
 double u=((x-a.p.x)*f.y-(y-a.p.y)*f.x)/det, v=((y-a.p.y)*e.x-(x-a.p.x)*e.y)/det;
 if(u<0||v<0||u+v>1)continue;
 double z=a.p.z+u*e.z+v*f.z;if(z<=zb[y][x])continue;zb[y][x]=z;
 V s=a.c+(b.c-a.c)*u+(c.c-a.c)*v;auto channel=[](double x){return (unsigned char)clamp(x,0.,255.);};
 auto pixel=pic[y][x];pixel[0]=channel(s.x);pixel[1]=channel(s.y);pixel[2]=channel(s.z);pixel[3]=255;
 }}
int main(int argc,char**argv){
 const int samples=15000, rings=216, seg=180; const double radius=.76;
 double dist[samples+1]={0};for(int i=1;i<=samples;i++)dist[i]=dist[i-1]+(curve(2*pi*i/samples)-curve(2*pi*(i-1)/samples)).len();
 V points[rings];for(int i=0;i<rings;i++)points[i]=curve(2*pi*(lower_bound(dist,dist+samples,dist[samples]*i/rings)-dist)/samples);
 V lo={9,9,9},hi={-9,-9,-9};for(V p:points){lo.x=min(lo.x,p.x);hi.x=max(hi.x,p.x);lo.y=min(lo.y,p.y);hi.y=max(hi.y,p.y);}
 double scale=min(W/(hi.x-lo.x+1.65),H/(hi.y-lo.y+1.65));V center=V{W/2,H/2,1500}-(hi+lo)*(.5*scale);
 for(int i=0;i<rings;i++){
 V p=points[i],t=(points[(i+1)%rings]-points[(i+rings-1)%rings]).norm(),a=t.cross({0,0,1}).norm(),b=a.cross(t);
 bool orange=(i>=29&&i<51);
 Vertex prev[seg+1],curr[seg+1];
 for(int j=0;j<=seg;j++){
 double theta=2*pi*j/seg;V r=a*cos(theta)+b*sin(theta);V edge=p+r*radius;
 double occl=0;for(int k=0;k<rings;k+=3){V d=points[k]-edge;double len=d.len();occl+=max(0.,d.dot(r)+radius*.9)*.10/(len*len*len*len);}
 double ao=exp(-occl*2.1);
 for(int l=0;l<=12;l++){
 double ang=clamp((l-6)*pi/10.,-pi/2,pi/2);V n=r*cos(ang)+t*sin(ang);
 V world=p+r*((l==0||l==12)?.03:radius-.037+.037*cos(ang))+t*(sin(ang)*.057);
 V light=V{-.55,-.9,.68}.norm();double spec=pow(max(0.,n.dot((light+V{0,0,1}).norm())),22);
 double rim=pow(max(0.,n.dot(V{.85,-.4,.37}.norm())),14);
 double diff=.48+.53*n.dot(light)+.26*max(0.,n.x);
 double gain=(l==0||l==12)?.23:(.46+.54*cos(ang));
 double glint=(spec*67+rim*108+pow(1-max(0.,n.z),4)*42)*gain;
 V c=orange?V{290*sqrt(max(0.,diff)),93*diff,12*diff}+V{1,.8,.6}*(glint*.47):V{1,1.015,1.05}*(diff*77+glint);
 c=c*(ao*gain)+V{6,6,7};curr[l]={world*scale+center,c};
 if(j&&l){triangle(prev[l-1],prev[l],curr[l]);triangle(prev[l-1],curr[l-1],curr[l]);}
 }copy(curr,curr+13,prev);
 }}fwrite(pic,1,sizeof pic,stdout);
}
