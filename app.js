{
// Fill these before going live, once for both languages. Numbers: digits only with country code, e.g. 9715XXXXXXXX
// gtm: container id, e.g. GTM-XXXXXXX. Events: whatsapp_click, phone_click, lead_saved (thank-you page)
// offer: only real figures confirmed by the Azizi team. units = units left, ends = 'YYYY-MM-DD'. The strip drops the offer after that day.
const CONFIG={whatsapp:'',phone:'',leadEndpoint:'',gtm:'',offer:{units:0,ends:''}};
const ar=document.documentElement.lang==='ar',$=id=>document.getElementById(id);
const T=ar?{
 wa:'مرحبًا، أريد معرفة الأسعار والوحدات المتاحة في عزيزي فلورنس.',min:'دقيقة',alt:'صورة تصميمية من عزيزي فلورنس',
 name:'يرجى كتابة الاسم.',phone:'يرجى كتابة رقم هاتف صحيح.',sending:'جارٍ الإرسال...',thanks:'thank-you-ar.html',fail:'لم يتم إرسال طلبك. حاول مرة أخرى أو تواصل معنا عبر واتساب.',
 draftForm:'نسخة تجريبية: النموذج غير متصل بعد، ولم يتم إرسال شيء.',draftCta:'نسخة تجريبية: لم تتم إضافة الرقم بعد.',
 units:n=>`الوحدات المتبقية بهذا السعر: ${n}`,ends:d=>`ينتهي العرض في ${d}`,
 homes:[['فيلا 4 غرف','من 3,714 قدم مربعة على أرض 3,363 قدم مربعة.'],['فيلا 5 غرف','من 4,629 قدم مربعة على أرض 3,767 قدم مربعة.'],['فيلا 6 غرف','من 4,930 قدم مربعة على أرض 4,843 قدم مربعة.'],['تاون هاوس 3 غرف','من 2,224 قدم مربعة على أرض 1,615 قدم مربعة.'],['تاون هاوس 4 غرف','من 2,660 قدم مربعة على أرض 1,938 قدم مربعة.']],
 pics:[['حديقة عزيزي بارديني','32 منطقة خضراء و16 وجهة للمطاعم.'],['ألعاب ومناطق مائية','مساحات خارجية للأطفال وحديقة مائية.'],['فعاليات وسهرات','نوافير راقصة وسوق أسبوعي وسينما.'],['نوادٍ وصالات رياضية','مسابح وصالات رياضية وساونا وبخار.'],['احتياجات كل يوم','مول بمساحة 700 ألف قدم مربعة ومسجدان ومدرسة تتسع لـ1,000 طالب.']],
 drive:['سيتي سنتر الزاهية','مطار الشارقة الدولي','مستشفى الجامعة بالشارقة','مدارس مويلح','المنطقة الحرة لمطار الشارقة','مطار دبي الدولي']
}:{
 wa:'Hello, I would like prices and availability for Azizi Florence.',min:'min',alt:'Azizi Florence render',
 name:'Please enter your name.',phone:'Please enter a valid mobile number.',sending:'Sending...',thanks:'thank-you.html',fail:'Your request was not sent. Please try again or contact us on WhatsApp.',
 draftForm:'Draft: the form is not connected yet, so nothing was sent.',draftCta:'Draft: the number is not added yet.',
 units:n=>`Units left at this price: ${n}`,ends:d=>`Offer ends ${d}`,
 homes:[['4 bedroom villa','From 3,714 sq. ft. on a 3,363 sq. ft. plot.'],['5 bedroom villa','From 4,629 sq. ft. on a 3,767 sq. ft. plot.'],['6 bedroom villa','From 4,930 sq. ft. on a 4,843 sq. ft. plot.'],['3 bedroom townhouse','From 2,224 sq. ft. on a 1,615 sq. ft. plot.'],['4 bedroom townhouse','From 2,660 sq. ft. on a 1,938 sq. ft. plot.']],
 pics:[['Azizi Bardini Park','32 landscaped zones and 16 dining destinations.'],['Play and water areas','Outdoor space for children, and a water park.'],['Events and evenings out','Dancing fountains, a weekend market and a cinema.'],['Clubhouses and gyms','Pools, gyms, sauna and steam.'],['Daily needs','A 700,000 sq. ft. mall, two mosques and a school for 1,000 students.']],
 drive:['City Centre Al Zahia','Sharjah International Airport','University Hospital Sharjah','Muwaileh schools','SAIF Zone','Dubai International Airport']
};
const push=e=>(window.dataLayer=window.dataLayer||[]).push(e);
if(/^GTM-\w+$/.test(CONFIG.gtm)){push({'gtm.start':Date.now(),event:'gtm.js'});const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+CONFIG.gtm;document.head.append(s)}

const icon={phone:'M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24 11.36 11.36 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02z',
 whatsapp:'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z'};
const links={whatsapp:CONFIG.whatsapp&&`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(T.wa)}`,phone:CONFIG.phone&&`tel:+${CONFIG.phone}`};
document.querySelectorAll('[data-cta]').forEach(a=>{const k=a.dataset.cta;
 a.insertAdjacentHTML('afterbegin',`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icon[k]}"/></svg>`);
 if(links[k]){a.href=links[k];if(k==='whatsapp'){a.target='_blank';a.rel='noopener'}}
 a.addEventListener('click',e=>{
  if(links[k])return push({event:k+'_click'});
  const box=a.closest('dialog');if(box)e.preventDefault();
  (box||document).querySelector('.msg').textContent=T.draftCta})});

if($('lead-form')){
const cards=(id,files)=>$(id).innerHTML=T[id].map(([t,d],i)=>`<figure><img loading="lazy" src="img/${files[i]}.webp" alt="${t}, ${T.alt}"><h3>${t}</h3><p>${d}</p></figure>`).join('');
cards('homes',['villa4','villa5','villa6','townhouse3','townhouse4']);
cards('pics',['park','play','events','clubhouse','daily']);
$('drive').innerHTML=[11,12,12,12,12,25].map((m,i)=>`<div><dt>${T.drive[i]}</dt><dd>${m} ${T.min}</dd><i style="width:${m*4}%"></i></div>`).join('');

const {units,ends}=CONFIG.offer,last=ends&&new Date(ends+'T23:59:59');
if((units||ends)&&(!last||last>new Date()))$('urgent').textContent=[units&&T.units(units),last&&T.ends(last.toLocaleDateString(ar?'ar-AE-u-nu-latn':'en-GB',{day:'numeric',month:'long'}))].filter(Boolean).join(ar?'، ':'. ');

const first=$('lead-form'),pop=$('welcome');
document.querySelector('.lang').search=location.search; // keep the ad click id when switching language
addEventListener('pageshow',e=>{if(e.persisted)location.reload()}); // Back from the thank-you page: fresh form
const clone=(id,to)=>{const c=first.cloneNode(true);c.id=id;c.querySelectorAll('[id],[for]').forEach(e=>{e.removeAttribute('id');e.removeAttribute('for')});to.append(c);return c};
const end=clone('lead-form-end',$('register')),inPop=clone('lead-form-popup',pop);
inPop.hidden=true;
$('popup-register').addEventListener('click',()=>{pop.querySelector('.choose').hidden=true;inPop.hidden=false;inPop.elements.name.focus()});
pop.querySelector('.x').addEventListener('click',()=>pop.close());
pop.addEventListener('click',e=>{if(e.target===pop)pop.close()});
if(!document.referrer.startsWith(location.origin))pop.showModal(); // not again after a language switch or the thank-you page

// Reminder: the popup returns after 2.5 screens further down and 25 seconds, once scrolling stops.
// Never over a form on screen, a half-filled form, or after a WhatsApp or phone click.
const remind={screens:2.5,seconds:25};
let seenY=scrollY,seenAt=Date.now(),contacted=false,still;
pop.addEventListener('close',()=>{seenY=scrollY;seenAt=Date.now()});
document.querySelectorAll('[data-cta]').forEach(a=>a.addEventListener('click',()=>{if(links[a.dataset.cta])contacted=true}));
const onScreen=f=>{const r=f.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight};
addEventListener('scroll',()=>{clearTimeout(still);still=setTimeout(()=>{
 if(pop.open||contacted||scrollY-seenY<innerHeight*remind.screens||Date.now()-seenAt<remind.seconds*1000)return;
 if([first,end].some(onScreen)||[first,end,inPop].some(f=>f.elements.name.value||f.elements.phone.value))return;
 pop.querySelector('.choose').hidden=false;inPop.hidden=true;pop.showModal()},400)},{passive:true});

[first,end,inPop].forEach(form=>form.addEventListener('submit',async e=>{
 e.preventDefault();
 const msg=form.querySelector('.msg'),btn=form.querySelector('button'),{name,phone}=form.elements;
 const d=Object.fromEntries(new FormData(form));d.name=d.name.trim();
 const digits=d.phone.replace(/\D/g,'').length;
 if(d.name.length<2){msg.textContent=T.name;name.focus();return}
 if(digits<9||digits>15||/[^\d\s()+-]/.test(d.phone)){msg.textContent=T.phone;phone.focus();return}
 if(!CONFIG.leadEndpoint){msg.textContent=T.draftForm;return}
 d.gclid=new URLSearchParams(location.search).get('gclid')||'';
 btn.disabled=true;msg.textContent=T.sending;
 try{const r=await fetch(CONFIG.leadEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)});
  if(!r.ok)throw 0;
  try{sessionStorage.setItem('lead','1')}catch{} // the thank-you page counts this lead once
  location.href=T.thanks;return}
 catch{msg.textContent=T.fail}
 btn.disabled=false}));
}else try{if(sessionStorage.getItem('lead')){sessionStorage.removeItem('lead');push({event:'lead_saved'})}}catch{}
}
