'use strict';
const services = [
  {id:'tv',category:'wall',name:'تی‌وی وال',image:'tv.webp',subtitle:'دیوار تلویزیون و ترکیب متریال',description:'طراحی دیوار تلویزیون با توجه به ابعاد فضا، چیدمان مبلمان، مسیر کابل‌کشی و ترکیب متریال‌های مناسب.',tips:['جایگاه و ابعاد تلویزیون','هماهنگی چوب، سنگ و نورپردازی','فضای دسترسی به کابل‌ها و تجهیزات']},
  {id:'parquet',category:'floor',name:'پارکت و کف‌پوش',image:'parquet.webp',subtitle:'طرح چوب، رنگ و بافت',description:'انتخاب کف‌پوش با توجه به میزان رفت‌وآمد، نور محیط، رنگ مبلمان و شرایط نگهداری.',tips:['نوع کف‌پوش متناسب با کاربری','رنگ و جهت اجرای طرح','آماده‌سازی زیرکار و نحوه نگهداری']},
  {id:'wallpaint',category:'wall',name:'رنگ و طراحی دیوار',image:'wallpaint.webp',subtitle:'بافت دیوار و رنگ‌آمیزی',description:'طراحی و انتخاب رنگ و بافت دیوار متناسب با نور، ابعاد و سبک دکوراسیون فضای شما.',tips:['بررسی نور طبیعی و مصنوعی','هماهنگی رنگ‌ها با کف و مبلمان','شرایط دیوار و نوع زیرسازی']},
  {id:'wallpaper',category:'wall',name:'کاغذ دیواری',image:'wallpaper.webp',subtitle:'طرح، بافت و پوشش دیوار',description:'از طرح‌های آرام و خنثی تا بافت‌های برجسته‌تر؛ انتخاب کاغذ دیواری با توجه به مقیاس فضا و رنگ‌های موجود.',tips:['الگو و مقیاس طرح','نوع پوشش و قابلیت نظافت','هماهنگی زمینه با نور و رنگ مبلمان']},
  {id:'mirror',category:'detail',name:'آینه‌کاری',image:'mirror.webp',subtitle:'آینه‌های دکوراتیو و دیواری',description:'انتخاب آینه برای هدایت نور، ایجاد عمق بصری و هماهنگی با جزئیات معماری.',tips:['محل نصب و بازتاب‌های قابل مشاهده','ابعاد، فرم و نوع لبه','زیرکار مناسب و اجرای ایمن']},
  {id:'blind',category:'detail',name:'پرده و شید',image:'blind.webp',subtitle:'کنترل نور و حریم خصوصی',description:'انتخاب پوشش پنجره برای تنظیم نور، حفظ حریم خصوصی و تکمیل سبک فضای داخلی.',tips:['میزان عبور نور از پارچه','ابعاد و نوع بازشو پنجره','شیوه نصب و سهولت نظافت']},
  {id:'coffee',category:'detail',name:'کافی‌بار خانگی',image:'coffee.webp',subtitle:'قفسه، میز کار و فضای قهوه',description:'طراحی فضای قهوه در خانه بر اساس تجهیزات، محل استقرار، سطوح کار و جای نگهداری وسایل.',tips:['ابعاد دستگاه‌ها و تجهیزات','دسترسی برق و نور مناسب','انتخاب سطح قابل نظافت و مقاوم']},
  {id:'marble',category:'wall',name:'ماربل شیت',image:'marble.webp',subtitle:'پوشش دیوار با طرح سنگ',description:'بررسی پوشش‌های طرح سنگ برای ایجاد ظاهر یکپارچه و هماهنگ با متریال‌های دیگر فضا.',tips:['طرح، رنگ و جهت رگه‌ها','شرایط سطح و محل نصب','نحوه اتصال ورق‌ها و قرنیز']},
  {id:'thermowood',category:'wall',name:'ترمووود و PVC',image:'thermowood.webp',subtitle:'پوشش چوبی و دکوراتیو',description:'انتخاب پوشش مناسب دیوار با توجه به شرایط محیطی، نوع متریال و ظاهر مورد نظر. تصویر مرجع، پوشش چوبی را نشان می‌دهد.',tips:['انتخاب جنس متناسب با محل اجرا','فاصله و جهت خطوط و قطعات','بررسی زیرسازی و نگهداری']}
];
const q = (selector, root=document) => root.querySelector(selector);
const qa = (selector, root=document) => [...root.querySelectorAll(selector)];
const getService = id => services.find(s => s.id === id);
const categoryNames = {wall:'پوشش و طراحی دیوار',floor:'کف‌پوش',detail:'جزئیات دکوراسیون'};
const chosen = new Set();
const grid = q('#service-grid');
const menu = q('#menu');
const nav = q('#navigation');
const serviceDialog = q('#service-dialog');
const roomDialog = q('#room-dialog');
let currentFilter='all', activeService=null, dialogOrigin=null, toastTimer;
const config = window.TIKDECOR_CONFIG || {};
const international = value => String(value||'').replace(/[^0-9]/g,'');
const phone = international(config.phone);
const whatsapp = international(config.whatsapp);
const validPhone = v => /^\d{10,15}$/.test(v);

function closeMenu(){
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded','false');
  menu.setAttribute('aria-label','باز کردن منو');
}
menu.addEventListener('click',()=>{
  const open=menu.getAttribute('aria-expanded')==='true';
  if(open) closeMenu();else{nav.classList.add('open');menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','بستن منو')}
});
qa('nav a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!menu.contains(e.target))closeMenu()});
const sectionIds=['main','services','details','consultation'];
let scrollQueued=false;
function refreshNavigation(){
  let current='main';
  for(const id of sectionIds){if(document.getElementById(id).getBoundingClientRect().top<=Math.min(190,innerHeight*.28))current=id}
  qa('.nav-link').forEach(a=>a.classList.toggle('current',a.getAttribute('href')==='#'+current));
  scrollQueued=false
}
window.addEventListener('scroll',()=>{if(!scrollQueued){scrollQueued=true;requestAnimationFrame(refreshNavigation)}},{passive:true});
refreshNavigation();

function makeCard(s){
  const b=document.createElement('button');
  b.type='button'; b.className='service-card'+(chosen.has(s.id)?' selected':'');
  b.dataset.id=s.id;b.setAttribute('aria-label','جزئیات '+s.name);
  b.innerHTML='<div class="card-image"><img width="720" height="540" loading="lazy" decoding="async" alt=""><span class="card-arrow" aria-hidden="true"></span></div><div class="card-caption"><h3></h3><p></p></div>';
  const img=q('img',b); img.src='assets/images/'+s.image;img.alt='تصویر مفهومی '+s.name;
  q('.card-arrow',b).textContent=chosen.has(s.id)?'✓':'↖';
  q('h3',b).textContent=s.name;q('p',b).textContent=s.subtitle;
  b.addEventListener('click',()=>openService(s.id,b));return b
}
function renderCards(){
  const visible=services.filter(s=>currentFilter==='all'||s.category===currentFilter);
  grid.replaceChildren(...visible.map(makeCard));
}
qa('.filter').forEach(b=>b.addEventListener('click',()=>{
  currentFilter=b.dataset.filter;
  qa('.filter').forEach(f=>{const on=f===b;f.classList.toggle('active',on);f.setAttribute('aria-pressed',String(on))});
  renderCards()
}));
renderCards();

function showToast(message){
  const t=q('#toast');t.textContent=message;t.hidden=false;
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>{t.hidden=true},2600)
}
function updateSelected(){
  const box=q('#chosen-services');
  box.replaceChildren();
  if(!chosen.size){
    const p=document.createElement('p');p.className='chosen-empty';p.textContent='هنوز خدماتی انتخاب نشده است.';box.append(p);
  }else{
    services.filter(s=>chosen.has(s.id)).forEach(s=>{
      const chip=document.createElement('button');chip.type='button';chip.className='selected-chip';chip.setAttribute('aria-label','حذف '+s.name);
      chip.append(document.createTextNode(s.name+' '));const x=document.createElement('span');x.textContent='×';x.setAttribute('aria-hidden','true');chip.append(x);
      chip.addEventListener('click',()=>{chosen.delete(s.id);updateSelected();showToast(s.name+' حذف شد.')});box.append(chip);
    })
  }
  qa('.service-card').forEach(b=>{const marked=chosen.has(b.dataset.id);b.classList.toggle('selected',marked);q('.card-arrow',b).textContent=marked?'✓':'↖'});
  if(activeService)q('#select-service').innerHTML=chosen.has(activeService.id)?'حذف از درخواست <span aria-hidden="true">−</span>':'افزودن به درخواست <span aria-hidden="true">+</span>';
  q('#request-result').hidden=true
}
updateSelected();
function openService(id,origin){
  const s=getService(id);if(!s)return;
  if(roomDialog.open)roomDialog.close();
  dialogOrigin=origin;activeService=s;
  q('#dialog-image').src='assets/images/'+s.image;q('#dialog-image').alt='تصویر مفهومی '+s.name;
  q('#dialog-category').textContent=categoryNames[s.category];q('#dialog-title').textContent=s.name;
  q('#dialog-description').textContent=s.description;
  q('#dialog-tips').replaceChildren(...s.tips.map(t=>{const li=document.createElement('li');li.textContent=t;return li}));
  q('#select-service').innerHTML=chosen.has(s.id)?'حذف از درخواست <span aria-hidden="true">−</span>':'افزودن به درخواست <span aria-hidden="true">+</span>';
  if(!serviceDialog.open)serviceDialog.showModal();document.body.style.overflow='hidden';
  serviceDialog.scrollTop=0; q('.dialog-close',serviceDialog).focus()
}
q('#select-service').addEventListener('click',()=>{
  if(!activeService)return;
  if(chosen.has(activeService.id)){chosen.delete(activeService.id);showToast(activeService.name+' حذف شد.')}
  else{chosen.add(activeService.id);showToast(activeService.name+' به درخواست اضافه شد.')}
  updateSelected()
});
q('#back-catalog').addEventListener('click',()=>{serviceDialog.close();document.getElementById('services').scrollIntoView()});
qa('.dialog').forEach(d=>{
  q('.dialog-close',d).addEventListener('click',()=>d.close());
  d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});
  d.addEventListener('close',()=>{if(!qa('dialog[open]').length)document.body.style.overflow='';if(d===serviceDialog&&dialogOrigin?.isConnected&&!roomDialog.open&&dialogOrigin.getBoundingClientRect().width)dialogOrigin.focus({preventScroll:true})});
});
const openRoom = ()=>{roomDialog.showModal();document.body.style.overflow='hidden';q('.dialog-close',roomDialog).focus()};
q('#open-room').addEventListener('click',openRoom);q('#open-room-secondary').addEventListener('click',openRoom);
const roomIds=['tv','parquet','blind','thermowood'];
roomIds.forEach(id=>{const b=document.createElement('button');b.type='button';b.textContent=getService(id).name;b.addEventListener('click',()=>openService(id,q('#open-room')));q('#room-materials').append(b)});
qa('.pin').forEach(b=>b.addEventListener('click',()=>openService(b.dataset.room,q('#open-room'))));
q('#choose-more').addEventListener('click',()=>document.getElementById('services').scrollIntoView());

const contactLinks=q('#contact-links');
if(validPhone(phone)){
  const a=document.createElement('a');a.href='tel:+'+phone;
  const label=document.createElement('span');label.textContent='تماس مستقیم';
  const num=document.createElement('b');num.textContent='+'+phone;
  a.append(label,num);contactLinks.append(a)
}
if(validPhone(whatsapp)){
  const a=document.createElement('a');a.href='https://wa.me/'+whatsapp;a.target='_blank';a.rel='noopener noreferrer';a.textContent='گفت‌وگو در واتساپ ↖';contactLinks.append(a);
  q('#form-help').textContent='متن درخواست آماده می‌شود؛ برای ارسال، گزینه واتساپ را انتخاب کنید. اطلاعات در وب‌سایت ذخیره نمی‌شود.'
}
if(/^https:\/\/www\.instagram\.com\/[A-Za-z0-9_.]+\/?$/.test(config.instagram||'')){
  const a=document.createElement('a');a.href=config.instagram;a.target='_blank';a.rel='noopener noreferrer';a.textContent='اینستاگرام ↖';contactLinks.append(a)
}
const form=q('#consult-form'),result=q('#request-result'),requestText=q('#request-text'),send=q('#send-whatsapp');
form.addEventListener('input',()=>{result.hidden=true});
form.addEventListener('submit',e=>{
  e.preventDefault();const f=new FormData(form);
  const title=String(f.get('name')||'').trim();if(!title){q('input[name=name]').focus();return}
  const text=[
    'سلام، وقت بخیر. برای مشاوره تیک دکور پیام می‌دهم.',
    'نام: '+title,
    ...(String(f.get('phone')||'').trim()?['شماره تماس: '+String(f.get('phone')).trim()]:[]),
    'خدمات: '+(services.filter(s=>chosen.has(s.id)).map(s=>s.name).join('، ')||'مشاوره عمومی'),
    'توضیحات: '+(String(f.get('details')||'').trim()||'—')
  ].join('\n');
  requestText.textContent=text;result.hidden=false;q('#form-status').textContent='';
  send.hidden=!validPhone(whatsapp);if(validPhone(whatsapp))send.href='https://wa.me/'+whatsapp+'?text='+encodeURIComponent(text);
  q('#copy-request').focus({preventScroll:true});result.scrollIntoView({block:'nearest'});
});
q('#copy-request').addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText(requestText.textContent);q('#form-status').textContent='متن درخواست کپی شد.'}
  catch{const range=document.createRange();range.selectNodeContents(requestText);const selection=getSelection();selection.removeAllRanges();selection.addRange(range);q('#form-status').textContent='متن انتخاب شد؛ لطفاً آن را کپی کنید.'}
});
