// Casa Brasa — interações, movimento e acessibilidade.
document.addEventListener("DOMContentLoaded",()=>{
 const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>[...root.querySelectorAll(s)];
 const year=$("#year"); if(year) year.textContent=new Date().getFullYear();
 // jQuery enhancement: consistent focus/hover state for menu cards.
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
  const observer=new IntersectionObserver((entries,obs)=>entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add("is-visible");obs.unobserve(entry.target);}
  }),{threshold:.12,rootMargin:"0px 0px -35px 0px"});
  reveal.forEach(el=>observer.observe(el));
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
 // Rolagem suave sem quebrar o colapso do Bootstrap.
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
 // Glow e tilt somente em ponteiros precisos (desktop).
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
 // Pause marquee when page is backgrounded to save resources.
 const marquee=$(".cb-marquee-track");
 document.addEventListener("visibilitychange",()=>{if(marquee)marquee.style.animationPlayState=document.hidden?"paused":"running";});
 // Chart.js: a conceptual brand graphic, deliberately not presented as business statistics.
 const chartCanvas=$("#essenceChart");
 if(chartCanvas&&window.Chart){
  new Chart(chartCanvas,{type:"doughnut",data:{labels:["Fogo & sabor","Cuidado no preparo","Encontro à mesa"],datasets:[{data:[1,1,1],backgroundColor:["#f47735","#ffb078","#8d4528"],borderColor:"#15100c",borderWidth:5,hoverOffset:9,spacing:4}]},options:{responsive:true,maintainAspectRatio:true,cutout:"72%",plugins:{legend:{display:false},tooltip:{enabled:false}}}});
 }
 // GSAP + ScrollTrigger add a second, lightweight layer of editorial motion.
 if(window.gsap&&!reduce){
  if(window.ScrollTrigger)gsap.registerPlugin(ScrollTrigger);
  gsap.fromTo(".hero-copy .eyebrow",{y:18,opacity:0},{y:0,opacity:1,duration:.8,ease:"power3.out",delay:.12});
  gsap.fromTo(".hero-copy h1",{y:32,opacity:0},{y:0,opacity:1,duration:1,ease:"power3.out",delay:.22});
  gsap.fromTo(".hero-visual",{y:28,opacity:0,scale:.985},{y:0,opacity:1,scale:1,duration:1.1,ease:"power3.out",delay:.35});
  if(window.ScrollTrigger){
   gsap.utils.toArray(".ritual-step,.brand-chart-card,.experience-tile,.menu-card").forEach((el,i)=>{
    gsap.fromTo(el,{y:26,opacity:0},{y:0,opacity:1,duration:.75,ease:"power2.out",delay:(i%3)*.08,scrollTrigger:{trigger:el,start:"top 88%",once:true}});
   });
  }
 }
});