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
 const reveal=$(".reveal");
 if("IntersectionObserver" in window&&!reduce){
  try{
   const observer=new IntersectionObserver((entries,obs)=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add("is-visible");obs.unobserve(entry.target);}
   }),{threshold:.08,rootMargin:"0px 0px -24px 0px"});
   reveal.forEach(el=>observer.observe(el));
   document.documentElement.classList.add("js-motion");
  }catch(error){
   reveal.forEach(el=>el.classList.add("is-visible"));
  }
 }else reveal.forEach(el=>el.classList.add("is-visible"));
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
  if(window.ScrollTrigger)gsap.registerPlugin(ScrollTrigger);
  gsap.fromTo(".hero-copy .eyebrow",{y:18},{y:0,duration:.7,ease:"power3.out",delay:.08,clearProps:"transform"});
  gsap.fromTo(".hero-copy h1",{y:24},{y:0,duration:.9,ease:"power3.out",delay:.16,clearProps:"transform"});
  gsap.fromTo(".hero-copy .hero-lead, .hero-copy .hero-location",{y:16},{y:0,duration:.75,ease:"power2.out",delay:.28,stagger:.08,clearProps:"transform"});
  gsap.fromTo(".hero-visual",{y:22},{y:0,duration:1,ease:"power3.out",delay:.2,clearProps:"transform"});
  if(window.ScrollTrigger){
   gsap.utils.toArray(".ritual-step, .experience-tile, .menu-card, .brand-chart-card, .contact-card").forEach((element,index)=>{
    gsap.fromTo(element,{y:34,scale:.985},{y:0,scale:1,duration:.85,ease:"power3.out",delay:(index%3)*.06,scrollTrigger:{trigger:element,start:"top 88%",once:true},clearProps:"transform"});
   });
  }
 }
});