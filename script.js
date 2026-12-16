// Casa Brasa — experiência interativa, acessível e responsiva.
document.addEventListener("DOMContentLoaded", () => {
 const year=document.querySelector("#year");
 if(year) year.textContent=new Date().getFullYear();
 const header=document.querySelector(".site-header");
 const back=document.querySelector(".back-to-top");
 const progress=document.createElement("div");
 progress.className="cb-progress";
 progress.setAttribute("aria-hidden","true");
 document.body.appendChild(progress);
 let ticking=false;
 const update=()=>{
  const max=document.documentElement.scrollHeight-window.innerHeight;
  const ratio=max>0?window.scrollY/max:0;
  progress.style.transform=`scaleX(${Math.min(1,Math.max(0,ratio))})`;
  header?.classList.toggle("is-scrolled",window.scrollY>24);
  back?.classList.toggle("visible",window.scrollY>520);
  ticking=false;
 };
 window.addEventListener("scroll",()=>{if(!ticking){requestAnimationFrame(update);ticking=true;}},{passive:true});
 window.addEventListener("resize",update,{passive:true});update();

 const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 const reveal=document.querySelectorAll(".reveal");
 if("IntersectionObserver" in window&&!reduce){
  const observer=new IntersectionObserver((entries,obs)=>{
   entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");obs.unobserve(entry.target);}});
  },{threshold:.12,rootMargin:"0px 0px -35px 0px"});
  reveal.forEach(el=>observer.observe(el));
 }else reveal.forEach(el=>el.classList.add("is-visible"));

 const nav=document.querySelector("#mainNav");
 const toggler=document.querySelector(".menu-toggle");
 nav?.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  if(window.innerWidth<992&&nav.classList.contains("show")&&window.bootstrap) bootstrap.Collapse.getOrCreateInstance(nav).hide();
 }));
 nav?.addEventListener("hidden.bs.collapse",()=>toggler?.setAttribute("aria-expanded","false"));
 nav?.addEventListener("shown.bs.collapse",()=>toggler?.setAttribute("aria-expanded","true"));

 const sections=[...document.querySelectorAll("main section[id]")];
 const links=[...document.querySelectorAll('.navbar-nav a[href^="#"]')];
 if("IntersectionObserver" in window&&sections.length&&links.length){
  const sectionObserver=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{
    if(!entry.isIntersecting)return;
    links.forEach(link=>{
     const active=link.getAttribute("href")===`#${entry.target.id}`;
     link.classList.toggle("active",active);
     if(active)link.setAttribute("aria-current","location");else link.removeAttribute("aria-current");
    });
   });
  },{rootMargin:"-30% 0px -60% 0px"});
  sections.forEach(section=>sectionObserver.observe(section));
 }

 const carouselEl=document.querySelector("#foodCarousel");
 if(carouselEl&&window.bootstrap){
  const carousel=bootstrap.Carousel.getOrCreateInstance(carouselEl);
  document.addEventListener("visibilitychange",()=>document.hidden?carousel.pause():carousel.cycle());
 }
 // Brilho ambiental acompanha o mouse apenas em computadores com ponteiro preciso.
 if(window.matchMedia("(hover:hover) and (pointer:fine)").matches&&!reduce){
  const glow=document.createElement("div");
  glow.className="cb-cursor-glow";glow.setAttribute("aria-hidden","true");document.body.appendChild(glow);
  let frame=0,lastX=0,lastY=0;
  window.addEventListener("pointermove",event=>{
   lastX=event.clientX;lastY=event.clientY;
   if(!frame)frame=requestAnimationFrame(()=>{
    glow.style.left=lastX+"px";glow.style.top=lastY+"px";frame=0;
   });
  },{passive:true});
 }
 // Microinteração de inclinação muito sutil em cards, somente desktop.
 if(window.matchMedia("(hover:hover) and (pointer:fine)").matches&&!reduce){
  document.querySelectorAll(".menu-card").forEach(card=>{
   card.addEventListener("pointermove",event=>{
    const rect=card.getBoundingClientRect();
    const x=(event.clientX-rect.left)/rect.width-.5;
    const y=(event.clientY-rect.top)/rect.height-.5;
    card.style.transform=`translateY(-8px) perspective(900px) rotateX(${-y*2.2}deg) rotateY(${x*2.2}deg)`;
   });
   card.addEventListener("pointerleave",()=>card.style.removeProperty("transform"));
  });
 }
 // Links internos: rolagem suave sem interferir no menu do Bootstrap.
 document.querySelectorAll('a[href^="#"]').forEach(link=>{
  link.addEventListener("click",event=>{
   const target=document.querySelector(link.getAttribute("href"));
   if(!target)return;
   event.preventDefault();
   target.scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"});
  });
 });
});