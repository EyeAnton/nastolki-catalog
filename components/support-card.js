/* Reusable, self-contained, link-only voluntary-support component.
   Usage: <eye-support locale="ru" project="Boardex"></eye-support>
   No accounts, scripts, tracking, payment data, or amount collection. */
(() => {
 if(customElements.get('eye-support'))return;
 const links=[
  {provider:'Gumroad',currency:'USD',icon:'$',href:'https://leritosha.gumroad.com/coffee'},
  {provider:'Ko-fi',currency:'USD',icon:'$',href:'https://ko-fi.com/eyeanton'},
  {provider:'Т-Банк',currency:'RUB',icon:'₽',href:'https://t.tb.ru/pm_short/1wgNX6paN8T'}
 ];
 const labels={
  ru:{title:'Поддержать проект',body:'Если сервис оказался полезным, можно поддержать его развитие.',provider:'Т-Банк'},
  en:{title:'Support the project',body:'If you found this useful, you can support its development.',provider:'T-Bank'},
  hy:{title:'Աջակցել նախագծին',body:'Եթե ծառայությունն օգտակար է, կարող եք աջակցել դրա զարգացմանը։',provider:'T-Bank'}
 };
 class EyeSupport extends HTMLElement{
  static get observedAttributes(){return ['locale','project'];}
  constructor(){super();this.attachShadow({mode:'open'});}
  connectedCallback(){this.render();}
  attributeChangedCallback(){if(this.isConnected)this.render();}
  render(){
   const loc=this.getAttribute('locale')||'ru',t=labels[loc]||labels.ru;
   const style=document.createElement('style');
   style.textContent=`:host{display:block;color:var(--support-text,#f2f3f5);font:inherit;isolation:isolate}:host *{box-sizing:border-box}.wrap{border:1px solid var(--support-border,rgba(170,178,220,.25));border-radius:12px;background:var(--support-bg,rgba(12,15,27,.76));padding:12px;text-align:left;display:flex;flex-direction:column;gap:8px;backdrop-filter:blur(5px)}.title{font-size:14px;font-weight:720;text-wrap:balance}.body{font-size:11px;color:var(--support-muted,#adb2bd);line-height:1.45;text-wrap:pretty}.links{display:flex;flex-wrap:wrap;gap:5px}a{display:flex;align-items:center;gap:5px;flex:1 1 78px;padding:7px 6px;border:1px solid var(--support-border,rgba(170,178,220,.25));border-radius:7px;color:inherit;text-decoration:none;font-size:10px;font-weight:650;line-height:1.15;transition:border-color .15s,background .15s}a:hover,a:focus-visible{border-color:var(--support-accent,#858dff);background:rgba(130,143,255,.12)}.icon{display:grid;place-items:center;flex-shrink:0;width:17px;height:17px;border-radius:50%;background:var(--support-accent,#5865f2);color:white;font:700 11px/1 Inter,Arial,sans-serif}.label{display:flex;flex-direction:column;gap:2px}.currency{color:var(--support-muted,#adb2bd);font-size:9px;font-weight:500}`;
   const box=document.createElement('section');box.className='wrap';box.setAttribute('aria-label',t.title);
   const title=document.createElement('div');title.className='title';title.textContent=t.title;
   const body=document.createElement('div');body.className='body';body.textContent=t.body;
   const line=document.createElement('div');line.className='links';
   links.forEach(x=>{
    const a=document.createElement('a');a.href=x.href;a.target='_blank';a.rel='noopener noreferrer';
    const icon=document.createElement('span');icon.className='icon';icon.textContent=x.icon;
    const label=document.createElement('span');label.className='label';label.textContent=x.provider==='Т-Банк'?t.provider:x.provider;
    const currency=document.createElement('span');currency.className='currency';currency.textContent=x.currency+' ↗';
    label.append(currency);a.append(icon,label);line.append(a);
   });
   box.append(title,body,line);this.shadowRoot.replaceChildren(style,box);
  }
 }
 customElements.define('eye-support',EyeSupport);
})();
