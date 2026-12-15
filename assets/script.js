const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');if(toggle){toggle.addEventListener('click',()=>nav.classList.toggle('open'));}document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
/* Contact form: send via Web3Forms without leaving the page */
const cform=document.getElementById('contact-form');
if(cform){
  cform.addEventListener('submit',async e=>{
    e.preventDefault();
    const btn=cform.querySelector('button'),st=cform.querySelector('.form-status');
    btn.disabled=true;btn.textContent='Sending…';st.className='form-status';st.textContent='';
    const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),20000);
    try{
      const fd=new FormData(cform);
      if(fd.get('email')) fd.append('replyto',fd.get('email'));
      const r=await fetch(cform.action,{method:'POST',headers:{'Accept':'application/json'},body:fd,signal:ctrl.signal});
      const d=await r.json().catch(()=>({}));
      if(!r.ok||!d.success) throw new Error(d.message||'Failed');
      st.className='form-status ok';st.textContent='Thank you! Your message has been sent. I will get back to you soon.';
      cform.reset();
    }catch(err){
      st.className='form-status err';st.textContent='Sorry, the message could not be sent right now. Please email me directly at gid.ajaz@gmail.com.';
    }finally{clearTimeout(timer);btn.disabled=false;btn.textContent='Send message';}
  });
}
