import React,{useEffect,useMemo,useRef,useState}from'react';import{Canvas,useFrame}from'@react-three/fiber';import*as THREE from'three';import gsap from'gsap';import{ScrollTrigger}from'gsap/ScrollTrigger';import Lenis from'lenis';gsap.registerPlugin(ScrollTrigger);
const HER_NAME='Ranad';
const WORDS=[['I love you','English'],['Je t’aime','French'],['Te amo','Spanish'],['Ti amo','Italian'],['Ich liebe dich','German'],['Seni seviyorum','Turkish'],['Я тебя люблю','Russian'],['愛してる','Japanese'],['사랑해','Korean'],['Eu te amo','Portuguese'],['أنا بحبك','Arabic'],['Σ’ αγαπώ','Greek'],['我爱你','Chinese'],['আমি তোমায় ভালোবাসি','Bengali'],['मैं तुमसे प्यार करता हूँ','Hindi'],['Ik hou van jou','Dutch'],['Kocham cię','Polish'],['Te iubesc','Romanian'],['Volim te','Croatian'],['Jeg elsker deg','Norwegian'],['Aš tave myliu','Lithuanian'],['Mahal kita','Filipino'],['Nakupenda','Swahili'],['ฉันรักคุณ','Thai'],['Обичам те','Bulgarian'],['אני אוהב אותך','Hebrew'],['T’estimo','Catalan'],['Ma armastan sind','Estonian'],['Ljubim te','Slovenian'],['Jeg elsker dig','Danish'],['Miluji tě','Czech'],['Szeretlek','Hungarian'],['Mi amas vin','Esperanto'],['Te sakam','Macedonian'],['Amo-te','Portuguese'],['愛してる','Japanese'],['Te quiero','Spanish'],['Люблю тебя','Russian'],['사랑해요','Korean'],['我爱你','Chinese'],['Aşkım','Turkish'],['Mon amour','French'],['Amore mio','Italian'],['Mein Schatz','German'],['Meu amor','Portuguese'],['حبيبي','Arabic'],['Te iubesc','Romanian'],['Mahal kita','Filipino'],['Nakupenda','Swahili'],['I adore you','English'],['You are my world','English'],['Forever yours','English']];
function Stars(){const ref=useRef();const pos=useMemo(()=>{const a=new Float32Array(1300*3);for(let i=0;i<1300;i++){a[i*3]=(Math.random()-.5)*18;a[i*3+1]=(Math.random()-.5)*18;a[i*3+2]=(Math.random()-.5)*8-2;}return a;},[]);useFrame(s=>{if(ref.current)ref.current.rotation.y=s.clock.elapsedTime*.009});return <points ref={ref}><bufferGeometry><bufferAttribute attach="attributes-position" count={pos.length/3} array={pos} itemSize={3}/></bufferGeometry><pointsMaterial color="#dca6bb" size={.014} transparent opacity={.7}/></points>}
function Scene(){return <Canvas camera={{position:[0,0,5.6],fov:42}} dpr={[1,1.6]} gl={{alpha:true,antialias:true}}><ambientLight intensity={1}/><Stars/></Canvas>}
function ParticleHeart(){
 const canvasRef=useRef(null);
 useEffect(()=>{
  const canvas=canvasRef.current,ctx=canvas.getContext('2d',{alpha:true});
  const count=850,particles=[];
  let w=0,h=0,progress={value:0},frame=0;
  const rand=n=>{const v=Math.sin((n+1)*78.233)*43758.5453;return v-Math.floor(v)};
  const resize=()=>{const r=canvas.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,1.5);w=r.width;h=r.height;canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);draw()};
  for(let i=0;i<count;i++){
   const t=i/count*Math.PI*2,fill=.12+.88*Math.sqrt(rand(i*3));
   const x=16*Math.pow(Math.sin(t),3)*fill;
   const y=(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*fill;
   particles.push({sx:(rand(i*5)-.5)*1.4,sy:(rand(i*7)-.5)*1.4,x,y,z:(rand(i*11)-.5)*2,r:.65+rand(i*13)*1.25,a:.4+rand(i*17)*.55});
  }
  function draw(){
   if(!w||!h)return;
   ctx.clearRect(0,0,w,h);
   const p=progress.value,e=p*p*(3-2*p),unit=Math.min(14.5,w*.032),cx=w/2,cy=h/2;
   for(const q of particles){
    const x=(q.sx*w*(1-e)+q.x*unit*e)+cx;
    const y=(q.sy*h*(1-e)-q.y*unit*e)+cy;
    const depth=1+q.z*.16,alpha=q.a*(.12+.88*e);
    ctx.beginPath();ctx.arc(x,y,Math.max(.35,q.r*depth),0,Math.PI*2);
    ctx.fillStyle='rgba(255,205,224,'+alpha+')';ctx.fill();
   }
  }
  const st=ScrollTrigger.create({trigger:'.heart-scroll-space',start:'top top',end:'bottom bottom',scrub:.12,onUpdate:self=>{progress.value=self.progress;draw()}});
  resize();window.addEventListener('resize',resize,{passive:true});
  return()=>{st.kill();window.removeEventListener('resize',resize);cancelAnimationFrame(frame)};
 },[]);
 return <canvas className="heart-particle-canvas" ref={canvasRef}/>;
}
function HomePage(){const audio=useRef(null),root=useRef(null),[music,setMusic]=useState(false),[letter,setLetter]=useState(false);useEffect(()=>{const lenis=new Lenis({lerp:.14});let raf;const loop=t=>{lenis.raf(t);raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);lenis.on('scroll',ScrollTrigger.update);const ctx=gsap.context(()=>{gsap.from('.eyebrow',{y:14,opacity:0,duration:1,delay:.25});gsap.from('.hero-name',{y:50,opacity:0,duration:1.5,delay:.5,ease:'power4.out'});gsap.from('.hero-sub',{y:15,opacity:0,duration:1,delay:1});gsap.to('.hero-content',{opacity:0,y:-65,scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom 45%',scrub:true}});gsap.fromTo('.heart-caption',{opacity:0,y:24},{opacity:1,y:0,scrollTrigger:{trigger:'.heart-section',start:'center 45%',end:'bottom 55%',scrub:true}})},root);return()=>{ctx.revert();lenis.destroy();cancelAnimationFrame(raf)}},[]);const toggle=()=>{if(!audio.current)return;if(music)audio.current.pause();else audio.current.play().catch(()=>{});setMusic(!music)};return <main ref={root}><audio ref={audio} loop src="https://cdn.pixabay.com/audio/2022/10/25/audio_946b1a7f7e.mp3"/><div className="grain"/><div className="scene"><Scene/></div><button className="music" onClick={toggle}><span className={music?'bars playing':'bars'}><i/><i/><i/><i/></span>{music?'Music on':'Play music'}</button><button className="flower-tab" onClick={()=>{window.location.href="/flower"}}>A flower for you <span>✿</span></button>
<section className="hero"><div className="hero-content"><p className="eyebrow">A LITTLE UNIVERSE, MADE FOR YOU</p><h1 className="hero-name">{HER_NAME}<b>.</b></h1><p className="hero-sub">Some feelings deserve their own universe.</p></div><div className="scroll-cue"><i/>SCROLL TO ENTER</div><span className="index">01 — INFINITE FEELING</span></section>
<section className="words"><header><p className="eyebrow">A THOUSAND WAYS</p><h2>One feeling.<br/><em>Every language.</em></h2><p>Across every border, every alphabet, every little corner of this world — the meaning stays the same.</p></header><div className="word-grid">{WORDS.slice(0,36).map(([w,l],i)=><div className="word" key={l+i} style={{'--i':i}}><span>{w}</span><small>{l}</small></div>)}</div><p className="footnote">KEEP SCROLLING. WATCH EVERY WORD FIND ITS PLACE.</p></section>
<section className="heart-section"><div className="heart-scroll-space"><div className="heart-stage"><div className="heart-stage-inner"><ParticleHeart/></div></div></div><div className="heart-caption"><p className="eyebrow">EVERY LITTLE WORD, FINDING ITS WAY TO YOU</p><h2>All these words.<br/><em>One heart.</em></h2><p>Different languages. One feeling.<br/>And somehow, every single one spells your name.</p></div><span className="heart-note">MADE OF LOVE · HELD BY YOU</span></section>
<section className="final"><div><p className="eyebrow">IF I HAD EVERY LIFE TO LIVE</p><h2>In every universe,<br/><em>I’d find you.</em></h2><div className="rule"/><p className="final-copy">And in every version of every story,<br/>you would still be my favorite part.</p><button className="letter-button" onClick={()=>setLetter(true)}>One last thing <span>♡</span></button></div><footer>MADE WITH ALL MY HEART <b>✳</b> JUST FOR {HER_NAME.toUpperCase()}</footer></section>
{letter&&<div className="overlay" onClick={()=>setLetter(false)}><article className="letter" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setLetter(false)}>×</button><p className="eyebrow">A NOTE FOR YOU</p><div className="letter-heart">♡</div><h2>My favorite<br/><em>human.</em></h2><p>I don't need a thousand languages to tell you what you mean to me. I just need you to know that, in this big and beautiful universe, you're the part I'd choose every time.</p><strong>Always yours. ♡</strong></article></div>}
</main>}

function FlowerModel({groupRef,dragging}) {
  const petals = Array.from({length:10},(_,i)=>i);
  useFrame((state,delta)=>{if(groupRef.current&&!dragging.current)groupRef.current.rotation.y += delta*.12;});
  return <group ref={groupRef} rotation={[.08,0,0]}>
    <mesh position={[0,-1.12,0]}><cylinderGeometry args={[.035,.055,1.9,16]}/><meshStandardMaterial color="#477b55" roughness={.7}/></mesh>
    <mesh position={[-.27,-1.08,.02]} rotation={[0,0,.55]} scale={[.42,.12,.2]}><sphereGeometry args={[1,24,16]}/><meshStandardMaterial color="#76a96d" roughness={.55}/></mesh>
    <mesh position={[.28,-1.42,.02]} rotation={[0,0,2.55]} scale={[.4,.11,.18]}><sphereGeometry args={[1,24,16]}/><meshStandardMaterial color="#5d965e" roughness={.55}/></mesh>
    {petals.map(i=>{const a=i*Math.PI*2/10;return <mesh key={i} position={[Math.cos(a)*.48,.28+Math.sin(a)*.48,.02]} rotation={[0,0,a]} scale={[.36,.67,.19]}><sphereGeometry args={[1,32,24]}/><meshPhysicalMaterial color={i%2?"#e98eaf":"#f7b6ce"} roughness={.34} clearcoat={.8} clearcoatRoughness={.2}/></mesh>})}
    <mesh position={[0,.28,.22]} scale={[.28,.28,.17]}><sphereGeometry args={[1,32,24]}/><meshStandardMaterial color="#e9b85c" roughness={.45}/></mesh>
    {Array.from({length:45},(_,i)=>{const a=i*2.4,r=.08+(i%5)*.035;return <mesh key={i} position={[Math.cos(a)*r,.28+Math.sin(a)*r,.37]} scale={.018}><sphereGeometry args={[1,8,8]}/><meshStandardMaterial color="#8f5b2d"/></mesh>})}
  </group>;
}
function FlowerPage(){
  const groupRef=useRef(null),dragging=useRef(false),last=useRef({x:0,y:0});
  const onDown=e=>{dragging.current=true;last.current={x:e.clientX,y:e.clientY};e.currentTarget.setPointerCapture(e.pointerId)};
  const onMove=e=>{if(!dragging.current||!groupRef.current)return;const dx=e.clientX-last.current.x,dy=e.clientY-last.current.y;groupRef.current.rotation.y+=dx*.009;groupRef.current.rotation.x=Math.max(-.85,Math.min(.85,groupRef.current.rotation.x+dy*.009));last.current={x:e.clientX,y:e.clientY}};
  const onUp=()=>{dragging.current=false};
  return <main className="flower-page">
    <div className="flower-page-grain"/>
    <a className="flower-back" href="/">← Back to our universe</a>
    <div className="flower-page-heading"><p className="eyebrow">A LITTLE GARDEN, JUST FOR YOU</p><h1>A flower that<br/><em>you can hold.</em></h1><p>Made of pixels, a little bit of magic, and a whole lot of admiration.</p></div>
    <div className="flower-3d-wrap">
      <Canvas camera={{position:[0,0,5.2],fov:38}} dpr={[1,1.7]} gl={{alpha:true,antialias:true}} style={{pointerEvents:"none"}}>
        <ambientLight intensity={1.15}/><directionalLight position={[3,4,5]} intensity={2.1}/><pointLight position={[-3,1,2]} color="#f18aaf" intensity={1.3}/>
        <FlowerModel groupRef={groupRef} dragging={dragging}/>
      </Canvas>
      <div className="flower-drag-surface" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} aria-label="Drag the flower to rotate it"/>
      <span className="drag-hint">✧ DRAG THE FLOWER TO TURN IT ✧</span>
    </div>
    <section className="flower-page-copy"><p className="eyebrow">A FEW THINGS I ADORE ABOUT YOU</p><h2>More than<br/><em>just beautiful.</em></h2><div className="flower-page-compliments">
      <article><b>Radiance</b><p>You have a way of making everything around you feel a little brighter.</p></article>
      <article><b>Grace</b><p>There is something effortlessly elegant about the way you are.</p></article>
      <article><b>Warmth</b><p>Your presence feels like the softest kind of sunshine.</p></article>
      <article><b>Magic</b><p>You make ordinary moments feel like memories worth keeping.</p></article>
      <article><b>Beauty</b><p>Not just the kind people see — the kind that lives in the little things you do.</p></article>
      <article><b>Wonder</b><p>There will never be a flower quite as lovely as the universe you carry within you.</p></article>
    </div><p className="flower-page-signoff">You are, quite simply, my favorite kind of beautiful. ♡</p></section>
  </main>;
}
export default function App(){return window.location.pathname.startsWith("/flower")?<FlowerPage/>:<HomePage/>;}


