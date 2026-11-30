import{ler as S,gravar as N}from"./planilha.js";const E="J3:K14",v="CONTAS",C=["JANEIRO","FEVEREIRO","MAR\xC7O","ABRIL","MAIO","JUNHO","JULHO","AGOSTO","SETEMBRO","OUTUBRO","NOVEMBRO","DEZEMBRO"],p=a=>a.toLocaleString("pt-BR",{style:"currency",currency:"BRL"}),g=(a=new Date)=>`${C[a.getMonth()]}/${a.getFullYear()}`,b=a=>a.charAt(0)+a.slice(1).toLowerCase().replace("/"," de ");function O(a){let t=String(a).replace(/[R$\s]/g,"");t.includes(",")&&(t=t.replace(/\./g,"").replace(",","."));const o=Number(t);return Number.isFinite(o)&&o>=0?Math.round(o*100)/100:null}function A(a,t){a.classList.add("adc"),a.innerHTML=`
    <form class="adc-form" novalidate>
      <label>M\xEAs<select name="mes"></select></label>
      <label>Valor do adicional
        <input name="valor" inputmode="decimal" autocomplete="off" placeholder="0,00"></label>
      <p class="adc-atual" aria-live="polite"></p>
      <button type="submit">Salvar na planilha</button>
      <p class="adc-msg" role="status"></p>
    </form>
    <h3 class="adc-tit">Na planilha <button type="button" class="adc-rec" aria-label="Recarregar">\u21BB</button></h3>
    <ul class="adc-lista"></ul>`;const o=a.querySelector("form"),c=o.mes,u=o.valor,h=a.querySelector(".adc-atual"),r=a.querySelector(".adc-msg"),y=a.querySelector(".adc-lista"),x=o.querySelector("button");let d=[];const f=()=>{const l=d.find(e=>e.mes===c.value);h.textContent=l?`Hoje na planilha: ${p(l.valor)}`:""},w=()=>{const l=c.value||(d.some(e=>e.mes===g())?g():d[0]?.mes);c.replaceChildren(...d.map(e=>new Option(b(e.mes),e.mes))),l&&(c.value=l),y.replaceChildren(...d.map(e=>{const s=document.createElement("li");s.className=e.mes===g()?"agora":"";const n=document.createElement("span");n.textContent=b(e.mes);const m=document.createElement("strong");return m.textContent=p(e.valor),e.valor||(m.className="zero"),s.append(n,m),s.onclick=()=>{c.value=e.mes,f(),u.focus()},s})),f()},i=async()=>{r.textContent="Lendo a planilha\u2026",r.className="adc-msg";try{d=await t.ler(),w(),r.textContent=""}catch(l){r.textContent=`N\xE3o consegui ler a planilha (${l.message}).`,r.className="adc-msg erro"}};return c.onchange=f,a.querySelector(".adc-rec").onclick=i,o.onsubmit=async l=>{l.preventDefault();const e=O(u.value);if(e===null){r.textContent="Digite um valor v\xE1lido, por exemplo 1.262,15.",r.className="adc-msg erro";return}const s=d.find(n=>n.mes===c.value);x.disabled=!0,r.textContent="Salvando\u2026",r.className="adc-msg";try{const n=(await t.ler()).find(m=>m.linha===s.linha);if(n&&n.mes!==s.mes)throw new Error("os meses da planilha mudaram, recarregue");if(n&&n.valor!==s.valor&&!confirm(`Na planilha j\xE1 mudou para ${p(n.valor)}. Substituir por ${p(e)}?`)){await i();return}await t.gravar(s.linha,e),u.value="",await i(),r.textContent=`Salvo: ${b(s.mes)} = ${p(e)}.`,r.className="adc-msg ok"}catch(n){r.textContent=`N\xE3o salvou (${n.message}).`,r.className="adc-msg erro"}finally{x.disabled=!1}},i(),{recarregar:i}}const R={async ler(){const{values:a,text:t}=await S(v,E);return a.map((o,c)=>({linha:3+c,mes:String(t&&t[c]&&t[c][0]||o[0]||"").trim().toUpperCase(),valor:Number(o[1])||0})).filter(o=>o.mes)},async gravar(a,t){if(a<3||a>14)throw new Error("linha fora de K3:K14");await N(v,`K${a}`,[[t]])}},$=`.adc{--adc-borda:#d9dde3;--adc-texto:#1d232b;--adc-fraco:#6b7480;--adc-acento:#0f7b5f;--adc-erro:#b3261e;--adc-fundo:#fff;
  font:16px/1.4 system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--adc-texto);max-width:480px;margin:0 auto;padding:16px}
@media (prefers-color-scheme:dark){.adc{--adc-borda:#38404a;--adc-texto:#e8ebef;--adc-fraco:#9aa3ae;--adc-acento:#4cc39d;--adc-erro:#f2a199;--adc-fundo:#1a1f25}}
.adc-form{display:grid;gap:12px}
.adc label{display:grid;gap:4px;font-size:14px;color:var(--adc-fraco)}
.adc select,.adc input{font:inherit;font-size:20px;padding:12px;border:1px solid var(--adc-borda);border-radius:10px;background:var(--adc-fundo);color:var(--adc-texto);width:100%;box-sizing:border-box}
.adc button[type=submit]{font:inherit;font-weight:600;padding:14px;border:0;border-radius:10px;background:var(--adc-acento);color:#fff}
.adc button:disabled{opacity:.6}
.adc-atual{margin:0;font-size:14px;color:var(--adc-fraco)}
.adc-msg{margin:0;min-height:1.4em;font-size:14px}.adc-msg.ok{color:var(--adc-acento)}.adc-msg.erro{color:var(--adc-erro)}
.adc-tit{display:flex;justify-content:space-between;align-items:center;font-size:15px;margin:24px 0 8px}
.adc-rec{font-size:18px;background:none;border:1px solid var(--adc-borda);border-radius:8px;color:var(--adc-texto);padding:4px 10px}
.adc-lista{list-style:none;margin:0;padding:0;border:1px solid var(--adc-borda);border-radius:10px}
.adc-lista li{display:flex;justify-content:space-between;padding:12px;border-top:1px solid var(--adc-borda);cursor:pointer}
.adc-lista li:first-child{border-top:0}.adc-lista li.agora{font-weight:600}
.adc-lista strong.zero{color:var(--adc-fraco);font-weight:400}
`;function M(){if(document.getElementById("adc-css"))return;const a=document.createElement("style");a.id="adc-css",a.textContent=$,document.head.append(a)}var k={id:"salario",titulo:"Adicional",icone:"\u{1F4B0}",async render(a){M(),A(a,R)}};export{k as default,O as paraNumero};
