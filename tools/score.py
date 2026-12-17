"""Original 8-bar instrumental, 96 BPM."""
import numpy as np, wave
rate=44100
N=rate*20
mix=np.zeros((N,2))
rng=np.random.default_rng(13)
def play(start,duration,note,level,kind,pan=0):
    index=int(rate*start)
    t=np.arange(min(N-index,int(rate*duration)))/rate
    phase=t*2*np.pi*440*2**((note-69)/12)
    if kind=='pad':
        s=sum(np.sin(phase*f) for f in [1,.997,1.003,.5,2.002])/5
        s*=np.minimum(1,t*2)*np.minimum(1,(duration-t)/1.5)
    if kind=='bell':
        s=np.sin(phase+.65*np.sin(phase*2.001)*np.exp(-3*t))*np.exp(-2.9*t)*np.minimum(1,t*150)
    if kind=='kick': s=np.sin(2*np.pi*(48*t+2.8*(1-np.exp(-38*t))))*np.exp(-10*t)
    if kind=='hat': s=np.diff(rng.normal(size=len(t)+1))*np.exp(-55*t)
    if kind=='bass': s=np.sin(phase)*np.minimum(1,t*14)*np.exp(-1.3*t)
    mix[index:index+len(t)]+=level*s[:,None]*np.array([1-pan,1+pan])
for bar,chord in enumerate([[50,53,57,60,64],[46,53,57,60,62],[41,48,55,57,60],[48,52,55,59,62]]*2):
    p=bar*2.5
    for j,n in enumerate(chord): play(p,4.2,n,.16,'pad',.26*(-1)**j)
    for k in range(8):
        u=p+k*.3125
        if k in (0,5): play(u,1.8,chord[0]-12,.25,'bass')
        if bar in range(2,7):
            if k in [0,4,7]: play(u,.55,36,.32,'kick')
            if k%2: play(u,.25,0,.044,'hat',.17)
        if k in ([0,2,3,6] if bar%2==0 else [1,4,6]):
            n=chord[[2,1,3,4,3,1,2,3][k]]+12
            for a in range(4):
                if u+.46875*a<20:play(u+.46875*a,2,n,.17*.4**a,'bell',.35*(-1)**(k+a))
t=np.arange(N)/rate
mix*=np.minimum(1,np.minimum(t*3,(20-t)/2))[:,None]
with wave.open('/tmp/afterglow.wav','wb') as out:
    out.setparams((2,2,rate,0,'NONE',''))
    out.writeframes((mix*30000/np.max(abs(mix))).astype('<i2').tobytes())
