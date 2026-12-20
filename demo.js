class TapCounter extends HTMLElement {
  value=0;
  add=()=>this.querySelector('button').textContent=String(++this.value);
  connectedCallback(){
    if(!this.firstElementChild)this.append(document.createElement('button'));
    this.firstElementChild.textContent=String(this.value);
    this.firstElementChild.addEventListener('click',this.add);
  }
  disconnectedCallback(){this.firstElementChild.removeEventListener('click',this.add)}
}
customElements.define('tap-counter',TapCounter);
const el=document.querySelector('tap-counter');
const host=el.parentNode;
el.remove();
el.firstElementChild.click();
host.append(el);
el.firstElementChild.click();
document.querySelector('#result').textContent=el.value===1?'Passed':'Failed';
