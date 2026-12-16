document.addEventListener("DOMContentLoaded",()=>{
 const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>[...root.querySelectorAll(s)];
 const year=$("#year"); if(year) year.textContent=new Date().getFullYear();
 if(window.jQuery){
  $(".menu-card").on("mouseenter focusin",function(){$(this).addClass("is-interacting");})
   .on("mouseleave focusout",function(){$(this).removeClass("is-interacting");});
 }
 const header=$(".site-header"), back=$(".back-to-top"), reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const progress=document.createElement("div");progress.className="cb-progress";progress.setAttribute("aria-hidden","true");document.body.append(progress);
 let scheduled=false;
 const updateScroll=()=>{
  const max=document.documentElement.scrollHeight-innerHeight;
  progress.style.transform="scaleX("+ (max>0?Math.min(1,scrollY/max):0) +")";
  header?.classList.toggle("is-scrolled",scrollY>24);back?.classList.toggle("visible",scrollY>520);scheduled=false;
 };
 addEventListener("scroll",()=>{if(!scheduled){requestAnimationFrame(updateScroll);scheduled=true;}},{passive:true});
 addEventListener("resize",updateScroll,{passive:true});updateScroll();
 const reveal=$$(".reveal");
 if("IntersectionObserver" in window&&!reduce){
  try{
   const observer=new IntersectionObserver((entries,obs)=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add("is-visible");obs.unobserve(entry.target);}
   }),{threshold:.08,rootMargin:"0px 0px -24px 0px"});
   reveal.forEach(el=>observer.observe(el));
   document.documentElement.classList.add("js-motion");
  }catch{
   document.documentElement.classList.remove("js-motion");
   reveal.forEach(el=>el.classList.add("is-visible"));
  }
 }else reveal.forEach(el=>el.classList.add("is-visible"));
 const emberCanvas=$(".ember-canvas");
 if(emberCanvas&&!reduce){
  const ctx=emberCanvas.getContext("2d");
  if(ctx){
   let width=0,height=0,embers=[],raf=0;
   const resizeEmbers=()=>{
    const rect=emberCanvas.getBoundingClientRect();
    width=rect.width;height=rect.height;
    const dpr=Math.min(devicePixelRatio||1,1.5);
    emberCanvas.width=Math.round(width*dpr);emberCanvas.height=Math.round(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    const amount=innerWidth<768?13:25;
    embers=Array.from({length:amount},()=>({x:Math.random()*width,y:Math.random()*height,r:1+Math.random()*2.2,v:.18+Math.random()*.48,drift:(Math.random()-.5)*.35,a:.15+Math.random()*.5,phase:Math.random()*6}));
   };
   const drawEmbers=()=>{
    ctx.clearRect(0,0,width,height);
    embers.forEach(p=>{
     p.y-=p.v;p.x+=p.drift+Math.sin(p.phase+=.012)*.16;
     if(p.y<-8){p.y=height+8;p.x=Math.random()*width;}
     if(p.x<-8)p.x=width+8;if(p.x>width+8)p.x=-8;
     ctx.beginPath();ctx.fillStyle="rgba(255,137,75,"+p.a+")";ctx.shadowColor="#f47735";ctx.shadowBlur=12;ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();
    });
    ctx.shadowBlur=0;
    if(!document.hidden)raf=requestAnimationFrame(drawEmbers);
   };
   resizeEmbers();drawEmbers();
   addEventListener("resize",()=>{cancelAnimationFrame(raf);resizeEmbers();drawEmbers();},{passive:true});
   document.addEventListener("visibilitychange",()=>{cancelAnimationFrame(raf);if(!document.hidden)drawEmbers();});
  }
 }
 const storySection=$("#brasa-story"),storyImages=$(".story-image"),storyChapters=$(".story-chapter");
 if(storySection&&storyImages.length&&storyChapters.length){
  const activateStory=index=>{
   storyImages.forEach((image,i)=>image.classList.toggle("is-active",i===index));
   storyChapters.forEach((chapter,i)=>chapter.classList.toggle("is-active",i===index));
   const count=$("#brasa-story .story-counter b");
   if(count)count.textContent=String(index+1).padStart(2,"0");
  };
  if(window.gsap&&window.ScrollTrigger&&!reduce){
   try{
    gsap.registerPlugin(ScrollTrigger);
    const storyTimeline=gsap.timeline({scrollTrigger:{trigger:".story-stage",start:"top top+=90",end:()=>"+="+(storyChapters.length*window.innerHeight*.82),scrub:1,pin:".story-visual",pinSpacing:true,invalidateOnRefresh:true}});
    storyChapters.forEach((chapter,index)=>{
     storyTimeline.call(()=>activateStory(index),null,index===0?0:">");
     if(index<storyImages.length)storyTimeline.to(storyImages[index],{scale:1,duration:1,ease:"none"},index===0?0:">");
     if(index>0)storyTimeline.to(storyImages[index-1],{scale:1.12,duration:.5,opacity:0,ease:"none"},"<");
    });
    ScrollTrigger.refresh();
   }catch{
    const storyObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)activateStory(Number(entry.target.dataset.story));}),{threshold:.55});
    storyChapters.forEach(chapter=>storyObserver.observe(chapter));
   }
  }else{
   const storyObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)activateStory(Number(entry.target.dataset.story));}),{threshold:.55});
   storyChapters.forEach(chapter=>storyObserver.observe(chapter));
  }
 }
 const nav=$("#mainNav"), toggler=$(".menu-toggle");
 nav?.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  if(innerWidth<992&&nav.classList.contains("show")&&window.bootstrap)bootstrap.Collapse.getOrCreateInstance(nav).hide();
 }));
 nav?.addEventListener("hidden.bs.collapse",()=>toggler?.setAttribute("aria-expanded","false"));
 nav?.addEventListener("shown.bs.collapse",()=>toggler?.setAttribute("aria-expanded","true"));
 const sections=$$("main section[id]"), links=$$('.navbar-nav a[href^="#"]');
 if("IntersectionObserver" in window){
  const sectionObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(!entry.isIntersecting)return;
   links.forEach(link=>{
    const active=link.getAttribute("href")==="#"+entry.target.id;
    link.classList.toggle("active",active);
    if(active)link.setAttribute("aria-current","location");else link.removeAttribute("aria-current");
   });
  }),{rootMargin:"-30% 0px -60% 0px"});
  sections.forEach(section=>sectionObserver.observe(section));
 }
 $$('a[href^="#"]').forEach(link=>link.addEventListener("click",event=>{
  const target=$(link.getAttribute("href"));if(!target)return;
  event.preventDefault();target.scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"});
 }));
 const carouselEl=$("#foodCarousel");
 if(carouselEl&&window.bootstrap){
  const carousel=bootstrap.Carousel.getOrCreateInstance(carouselEl);
  document.addEventListener("visibilitychange",()=>document.hidden?carousel.pause():carousel.cycle());
  const count=$$(".carousel-item",carouselEl).length, indicator=$(".visual-caption span:first-child");
  carouselEl.addEventListener("slid.bs.carousel",event=>{
   if(indicator)indicator.textContent=String(event.to+1).padStart(2,"0")+" / "+String(count).padStart(2,"0");
  });
 }
 if(matchMedia("(hover:hover) and (pointer:fine)").matches&&!reduce){
  const glow=document.createElement("div");glow.className="cb-cursor-glow";glow.setAttribute("aria-hidden","true");document.body.append(glow);
  let frame=0,x=0,y=0;
  addEventListener("pointermove",event=>{
   x=event.clientX;y=event.clientY;
   if(!frame)frame=requestAnimationFrame(()=>{glow.style.left=x+"px";glow.style.top=y+"px";frame=0;});
  },{passive:true});
  $$(".menu-card").forEach(card=>{
   card.addEventListener("pointermove",event=>{
    const r=card.getBoundingClientRect(),px=(event.clientX-r.left)/r.width-.5,py=(event.clientY-r.top)/r.height-.5;
    card.style.transform="translateY(-8px) perspective(900px) rotateX("+(-py*2.2)+"deg) rotateY("+(px*2.2)+"deg)";
   });
   card.addEventListener("pointerleave",()=>card.style.removeProperty("transform"));
  });
 }
 const marquee=$(".cb-marquee-track");
 document.addEventListener("visibilitychange",()=>{if(marquee)marquee.style.animationPlayState=document.hidden?"paused":"running";});
 const chartCanvas=$("#essenceChart");
 if(chartCanvas&&window.Chart){
  new Chart(chartCanvas,{type:"doughnut",data:{labels:["Fogo & sabor","Cuidado no preparo","Encontro à mesa"],datasets:[{data:[1,1,1],backgroundColor:["#f47735","#ffb078","#8d4528"],borderColor:"#15100c",borderWidth:5,hoverOffset:9,spacing:4}]},options:{responsive:true,maintainAspectRatio:true,cutout:"72%",plugins:{legend:{display:false},tooltip:{enabled:false}}}});
 }
 if(window.gsap&&!reduce){
  try{
   if(window.ScrollTrigger)gsap.registerPlugin(ScrollTrigger);
   const intro=gsap.timeline({defaults:{ease:"power3.out"}});
   intro.from(".hero-copy .eyebrow",{y:18,opacity:0,duration:.65,delay:.08})
    .from(".hero-copy h1",{y:30,opacity:0,duration:.85},"-=.38")
    .from(".hero-copy .hero-lead, .hero-copy .hero-location",{y:18,opacity:0,duration:.65,stagger:.12},"-=.48")
    .from(".hero-copy .hero-actions, .hero-copy .hero-note",{y:14,opacity:0,duration:.6,stagger:.1},"-=.35")
    .from(".hero-visual",{y:26,opacity:0,scale:.985,duration:1},"-=.7")
    .from(".floating-stamp",{scale:.65,rotation:-18,opacity:0,duration:.8,ease:"back.out(1.7)"},"-=.45")
    .from(".visual-caption",{y:12,opacity:0,duration:.55},"-=.35");
   gsap.to(".floating-stamp",{y:-9,rotation:3,duration:2.8,repeat:-1,yoyo:true,ease:"sine.inOut",delay:1.2});
   gsap.to(".hero-orbit.orbit-one",{rotation:360,duration:32,repeat:-1,ease:"none"});
   gsap.to(".hero-orbit.orbit-two",{rotation:-360,duration:42,repeat:-1,ease:"none"});
   if(window.ScrollTrigger){
    gsap.utils.toArray(".ritual-step, .experience-tile, .menu-card, .brand-chart-card, .contact-card").forEach((element,index)=>{
     gsap.fromTo(element,{y:38,opacity:0,scale:.985},{y:0,opacity:1,scale:1,duration:.9,ease:"power3.out",delay:(index%3)*.07,scrollTrigger:{trigger:element,start:"top 88%",once:true}});
    });
    gsap.from(".ritual-line",{scaleX:0,transformOrigin:"left center",duration:1.2,ease:"power2.inOut",scrollTrigger:{trigger:".ritual-visual",start:"top 78%",once:true}});
   }
  }catch{
   document.documentElement.classList.remove("js-motion");
   reveal.forEach(el=>el.classList.add("is-visible"));
  }
 }
});