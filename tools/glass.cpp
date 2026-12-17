// Offline rendering of layered, curved optical profiles. No browser runtime required.
// g++ -O3 tools/glass.cpp -l:libwebp.so.7 -o /tmp/glass && /tmp/glass > assets/glass.webp
#include <algorithm>
#include <cmath>
#include <cstdio>
#include <cstdint>
#include <vector>
using namespace std;
extern "C" size_t WebPEncodeRGB(const uint8_t*,int,int,int,float,uint8_t**);
struct Color {
 double r,g,b;
 Color operator+(Color c)const{return {r+c.r,g+c.g,b+c.b};}
 Color operator*(double s)const{return {r*s,g*s,b*s};}
};
double sq(double a){return a*a;}
double glow(double x,double width){return exp(-sq(x/width));}
const Color blue{18,54,244}, ice{148,208,255},silver{245,249,255}, violet{105,82,240};
Color shade(double x,double y){
 const double a=.4-x,b=.68-x;
 Color c=Color{6,10,22}+Color{13,25,52}*glow(y-.22,.54)+blue*(.24*glow(a,.23)*glow(y-.27,.23));
 // Warped coordinates make the thickness and inclination change along each fold.
 double p=y-.39+.59*(x-.5)+.15*sin(5.45*x-1.16)-.09*sin(9*x-1.22);
 double q=y-.35+.88*(x-.5)+.15*sin(5.1*x+1.7)-.13*sin(7*x-.38);
 double s=y-.83+.65*x-.105*sin(7*x-.77);
 auto layer=[&](double d,double w,double light,double power,double phase){
  double u=d/w;
  const double r=.45+.32*sin(9*x+phase)+.19*sin(22*x+2*phase);
  const double f=glow(u,.65);
  c=c+blue*(glow(u,.8)*light*.32);
  if(u<0)return;
  double t=sqrt(u);
  double z=t+.24*sin(6*x+phase)+.055*sin(12*x+phase);
  Color body=blue*(.16+.83*glow(z-.39,.4))+violet*(.4*glow(z-.76,.23));
  body=body+ice*(.7*glow(z-.28,.09)+.23*glow(z-.52,.11));
  body=body+silver*(.48*glow(z-.23,.026)+.51*glow(z-.58,.011));
  double ripple=cos(265*t+phase*4+14*sin(5*x+phase));
  body=body+ice*(glow(z-.53,.22)*(.065+.065*ripple));
  body=body+ice*(.58*glow(t,.19))+silver*(.64*glow(t,.055));
  c=c*(1-power*glow(u,.87))+body*(power*light*f);
  c=c+ice*(r*glow(d,.0016)*light)+silver*(glow(d,.00062)*light);
 };
 layer(q+.105,.25+.14*sin(6*x),.18+.68*glow(a,.17),.94,4.2);
 layer(p+.015,.14+.09*cos(7*x),.16+.66*glow(x-.63,.31),.78,3.4);
 layer(q-.028,.16+.12*cos(8*x-1),.17+.85*glow(b,.21),.88,1.7);
 layer(s,.18+.13*cos(7*x-.32),.1+.76*glow(x-.61,.32),.94,2.4);
 layer(s-.13+.08*sin(6*x+.8),.27+.19*sin(7*x),.21+.48*glow(x-.73,.18),.82,1.5);
 return c;
}
int main(){
 constexpr int W=2560,H=1600;
 vector<uint8_t> pixels(W*H*3);
 for(int j=0;j<H;j++) for(int i=0;i<W;i++){
  Color c={};
  for(double dy:{.25,.75}) for(double dx:{.25,.75}) c=c+shade((i+dx)/W,(j+dy)/H)*.25;
  int k=3*(j*W+i);
  for(double v:{c.r,c.g,c.b})pixels[k++]=uint8_t(clamp(v+.5,0.,255.));
 }
 uint8_t* data=nullptr;
 size_t size=WebPEncodeRGB(pixels.data(),W,H,W*3,94,&data);
 if(!size)return 1;
 fwrite(data,1,size,stdout);
}
