/* shared data layer (localStorage, prefix ss_). All sample data is labelled. */
const SS=(()=>{const P='ss_';const g=(k,d)=>{try{const v=localStorage.getItem(P+k);return v?JSON.parse(v):d}catch(e){return d}};const s=(k,v)=>localStorage.setItem(P+k,JSON.stringify(v));
const WA='918810601942';
const PROGRAMS={day:{name:'Day Care',age:'6 months to 2 years',cap:24},pre:{name:'Preschool',age:'3 to 6 years',cap:40},after:{name:'After Care',age:'4 to 8 years',cap:20}};
const seed=()=>{if(g('seeded'))return;
s('children',[{id:'c1',name:'Aarav',age:'3 yrs',prog:'pre',parent:'Sample parent'},{id:'c2',name:'Myra',age:'1.5 yrs',prog:'day',parent:'Sample parent'},{id:'c3',name:'Kabir',age:'5 yrs',prog:'pre',parent:'Sample parent'},{id:'c4',name:'Anaya',age:'6 yrs',prog:'after',parent:'Sample parent'},{id:'c5',name:'Vivaan',age:'2 yrs',prog:'day',parent:'Sample parent'},{id:'c6',name:'Ira',age:'4 yrs',prog:'pre',parent:'Sample parent'}]);
s('apps',[{id:'SS-2026-0101',child:'Rohan (sample)',age:'3 years',prog:'pre',parent:'Sample parent',phone:'90000 00001',stage:'new',when:Date.now()-864e5*2,visit:''},{id:'SS-2026-0102',child:'Tara (sample)',age:'1 year',prog:'day',parent:'Sample parent',phone:'90000 00002',stage:'visit',when:Date.now()-864e5*4,visit:'Sat 10:30'},{id:'SS-2026-0103',child:'Dev (sample)',age:'5 years',prog:'after',parent:'Sample parent',phone:'90000 00003',stage:'offer',when:Date.now()-864e5*6,visit:''}]);
s('enq',[]);
s('updates',[{id:'u1',kid:'all',t:'09:10',icon:'sun',title:'Good morning, Small Seeds!',body:'Circle time: we sang the rhyme about the rainy day and talked about puddles.',by:'Ms. (sample teacher)'},{id:'u2',kid:'c1',t:'10:40',icon:'apple',title:'Snack time',body:'Ate all of the fruit bowl. Drank water twice.',by:'Ms. (sample teacher)'},{id:'u3',kid:'c1',t:'12:20',icon:'moon',title:'Nap',body:'Settled quickly, slept 1 h 15 min.',by:'Ms. (sample teacher)'}]);
s('notices',[{id:'n1',t:Date.now()-864e5,title:'Sample notice: Parent-teacher meet',body:'This is where centre announcements appear. Staff post them from the admin panel.'}]);
s('att',{});s('seeded',1)};
const reset=()=>{Object.keys(localStorage).filter(k=>k.startsWith(P)).forEach(k=>localStorage.removeItem(k));seed()};
seed();
const code=()=>'SS-2026-'+String(Math.floor(1000+Math.random()*9000));
const ico={sun:'AM',apple:'MEAL',moon:'REST',paint:'ART',book:'LEARN',play:'PLAY',drop:'CARE'};
const WAlink=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
return{g,s,PROGRAMS,reset,code,ico,WAlink,WA}})();

addEventListener('DOMContentLoaded',()=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>io.observe(el));setTimeout(()=>document.querySelectorAll('.reveal').forEach(e=>e.classList.add('in')),2500);
const b=document.querySelector('.burger');if(b)b.onclick=()=>document.querySelector('.nav').classList.toggle('open')});
