/* Reusable, local-only cost-per-play widget. No analytics or requests.
   <play-cost locale="ru" price="12000"></play-cost> */
(() => {
 if(customElements.get('play-cost'))return;
 const texts={
  ru:{title:'Сколько стоит партия?',price:'Цена игры, ֏',count:'Сколько сыграно',session:'Партий',hour:'Часов',each:'за партию',perHour:'за час',total:'Стоимость',hint:'Цена ÷ число партий или часов'},
  en:{title:'Cost per play',price:'Game price, ֏',count:'Played',session:'Sessions',hour:'Hours',each:'per session',perHour:'per hour',total:'Cost',hint:'Price ÷ sessions or hours'},
  hy:{title:'Մեկ խաղի արժեքը',price:'Գինը, ֏',count:'Խաղացած',session:'Խաղեր',hour:'Ժամեր',each:'մեկ խաղի համար',perHour:'մեկ ժամի համար',total:'Արժեքը',hint:'Գին ÷ խաղերի կամ ժամերի քանակ'}
 };
 class PlayCost extends HTMLElement{
  static get observedAttributes(){return ['price','locale','currency'];}
  constructor(){super();this.attachShadow({mode:'open'});}
  connectedCallback(){this.render();}
  attributeChangedCallback(){if(this.isConnected)this.render();}
  render(){
   const t=texts[this.getAttribute('locale')]||texts.ru,usd=this.getAttribute('currency')==='USD',symbol=usd?'$':'֏';
   const style=document.createElement('style');style.textContent=`:host{display:block;font:inherit;color:var(--cost-text,#f1f3f6);isolation:isolate}*{box-sizing:border-box}.wrap{display:flex;flex-direction:column;gap:9px;background:var(--cost-bg,rgba(20,24,37,.85));border:1px solid var(--cost-border,rgba(175,183,223,.24));border-radius:11px;padding:11px}.title{font-weight:700;font-size:14px;text-wrap:balance}.fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.field{display:flex;flex-direction:column;gap:4px;min-width:0}label{font-size:10px;color:var(--cost-muted,#b5bac8);line-height:1.2}input,select{width:100%;min-width:0;color:inherit;font:inherit;font-size:12px;background:rgba(8,10,17,.65);border:1px solid var(--cost-border,rgba(175,183,223,.24));border-radius:6px;padding:7px 5px;outline:none}input:focus,select:focus{border-color:var(--cost-accent,#8b94ff)}select{padding:7px 5px}.result{display:flex;align-items:baseline;gap:4px;flex-wrap:wrap}.number{font-weight:750;font-size:clamp(19px,2vw,26px);color:var(--cost-accent,#91e3b0)}.unit{font-size:11px;color:var(--cost-muted,#b5bac8)}.hint{font-size:10px;color:var(--cost-muted,#b5bac8);line-height:1.3}@media(max-width:450px){.fields{grid-template-columns:1fr}.wrap{padding:9px}}`;
   const wrap=document.createElement('section');wrap.className='wrap';wrap.setAttribute('aria-label',t.title);
   const title=document.createElement('div');title.className='title';title.textContent=t.title;
   const fields=document.createElement('div');fields.className='fields';
   function field(label,id,placeholder){const f=document.createElement('div');f.className='field';const l=document.createElement('label');l.htmlFor=id;l.textContent=label;const input=document.createElement('input');input.id=id;input.type='number';input.min='0';input.step='any';input.inputMode='decimal';input.placeholder=placeholder;f.append(l,input);fields.append(f);return input;}
   const price=field(t.price.replace('֏',symbol),'pc-price',usd?'35':'12000'),count=field(t.count,'pc-count','10');count.min='0.01';
   const raw=Number(this.getAttribute('price'));if(Number.isFinite(raw)&&raw>0)price.value=raw;
   const select=document.createElement('select');select.setAttribute('aria-label',t.count);
   for(const [value,label] of [['game',t.session],['hour',t.hour]]){const opt=document.createElement('option');opt.value=value;opt.textContent=label;select.append(opt);}
   const result=document.createElement('div');result.className='result';result.setAttribute('aria-live','polite');
   const number=document.createElement('span');number.className='number';const unit=document.createElement('span');unit.className='unit';result.append(number,unit);
   const hint=document.createElement('div');hint.className='hint';hint.textContent=t.hint;
   const update=()=>{const p=Number(price.value),n=Number(count.value);number.textContent=price.value!==''&&count.value!==''&&Number.isFinite(p)&&Number.isFinite(n)&&p>=0&&n>0?(usd?'$'+(p/n).toFixed(2):Math.round(p/n*10)/10+' ֏'):'— '+symbol;unit.textContent=select.value==='hour'?t.perHour:t.each;};
   price.addEventListener('input',update);count.addEventListener('input',update);select.addEventListener('change',update);wrap.append(title,fields,select,result,hint);this.shadowRoot.replaceChildren(style,wrap);update();
  }
 }
 customElements.define('play-cost',PlayCost);
})();
