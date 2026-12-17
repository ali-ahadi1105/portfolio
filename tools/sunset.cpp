// A procedural sunset. g++ -O3 -fopenmp tools/sunset.cpp -o /tmp/sunset
#include <cmath>
#include <algorithm>
#include <cstdio>
using namespace std;
constexpr int W=1280,H=720;
unsigned char frame[H][W][3];
float rnd(int i,int j){unsigned n=unsigned(i)*1237411u+unsigned(j)*3281737u; n=(n^(n>>13))*1274126177u;return float(n^(n>>16))/4294967296.f;}
float mix(float a,float b,float f){return a+(b-a)*f;}
float smooth(float x){x=clamp(x,0.f,1.f);return x*x*(3-2*x);}
float noise(float x,float y){int a=floor(x),b=floor(y);float i=smooth(x-a),j=smooth(y-b);return mix(mix(rnd(a,b),rnd(a+1,b),i),mix(rnd(a,b+1),rnd(a+1,b+1),i),j);}
float fbm(float x,float y,int k=6){float p=.5,v=0;for(int l=0;l<k;l++,x*=2.09,y*=2.09,p*=.51)v+=p*noise(x,y);return v;}
int main(int argc,char**argv){
 int total=argc>1?1:480;
 for(int f=0;f<total;f++){
 float t=total==1?6:f/24.f;
 float ridge[6][W];
 for(int k=0;k<6;k++)for(int i=0;i<W;i++){
 float x=(i-640)/720.f;
 ridge[k][i]=.64f+k*.028f-(.15f+.65f*abs(x))*(.1f+.68f*fbm(x*4-k*41+11+t*.002f*k,34+k*15,9))+.085f*expf(-x*x*12);
 }
 #pragma omp parallel for
 for(int j=0;j<H;j++)for(int i=0;i<W;i++){
 float x=(i-640)/720.f,y=j/720.f,h=.646f,d=y-h;
 float v=0,gleam=0;
 if(d>0){float a=1/(d+.07f),b=fbm(x*a*6,a*6+t*.65,4)-.47f; y=h-d*(.88f+b*.75f)+b*.085f; x+=b*d*.49f;v=b;gleam=powf(max(0.f,b+.15f),3);}
 float r=hypotf(x,y-.433f-.044f*cosf(t*.27f));float sun=.201f+.015f*sinf(t*.22f);
 float light=1.23*y+.43f*expf(-r*3)-.18f*abs(x)+.085f*fbm(x*3+t*.042f,y*26);
 float R=18+255*smooth(light*1.3),G=9+115*powf(max(0.f,light),2),B=24+28*light;
 float star=rnd(i,j);if(star>.9989 && d<0){float s=160*smooth((.45-y)*4)*(.65+.35*sin(i+t*2));R+=s;G+=s;B+=s;}
 float halo=expf(-abs(r-sun)*12);R+=68*halo;G+=32*halo;
 if(r<sun){R=255; G=247-144*(y-.2f); B=190-295*(y-.2f);}
 for(int k=0;k<6;k++)if(y>ridge[k][i]){float a=(1-.18f*k)*expf(-abs(x)*2.3f);float haze=smooth(13*(y-ridge[k][i])); R=16+(215+70*haze)*a;G=9+(47+40*haze)*a;B=19+(19+15*haze)*a;}
 if(d>0){float reflection=smooth(1.f-abs(x)*4.5f+v*2)*(.6f+v*2.4f); R=R*.52+reflection*178+gleam*510;G=G*.47+reflection*55+gleam*205;B=B*.65+reflection*13+gleam*90;}
 float grain=(rnd(i+f*29,j)-.5f)*12,fade=smooth((20-t)*1.2f)*smooth(t*1.5f);
 auto channel=[&](float a){return (unsigned char)clamp((a+grain)*fade,0.f,255.f);};
 frame[j][i][0]=channel(R);frame[j][i][1]=channel(G);frame[j][i][2]=channel(B);
 }
 fwrite(frame,1,sizeof frame,stdout);
 }
}
