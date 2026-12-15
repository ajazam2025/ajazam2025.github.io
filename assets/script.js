const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');if(toggle){toggle.addEventListener('click',()=>nav.classList.toggle('open'));}document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
/* Contact form: send via FormSubmit without leaving the page */
const cform=document.getElementById('contact-form');
if(cform){
  cform.addEventListener('submit',async e=>{
    e.preventDefault();
    const btn=cform.querySelector('button'),st=cform.querySelector('.form-status');
    btn.disabled=true;btn.textContent='Sending…';st.className='form-status';st.textContent='';
    try{
      const url=cform.action.replace('formsubmit.co/','formsubmit.co/ajax/');
      const r=await fetch(url,{method:'POST',headers:{'Accept':'application/json'},body:new FormData(cform)});
      const d=await r.json().catch(()=>({}));
      if(!r.ok||d.success==='false'||d.success===false) throw new Error(d.message||'Failed');
      st.className='form-status ok';st.textContent='Thank you! Your message has been sent. I will get back to you soon.';
      cform.reset();
    }catch(err){
      st.className='form-status err';st.textContent='Sorry, the message could not be sent. Please email me directly at the address shown.';
    }finally{btn.disabled=false;btn.textContent='Send message';}
  });
}
