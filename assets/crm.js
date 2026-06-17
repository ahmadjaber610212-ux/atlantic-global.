const WORKFLOW=["Lead Received","Qualified","Sourcing","Quotation Sent","Negotiating","Order Confirmed","Deposit Received","Production","Inspection","Consolidation","Loading","Shipped","Delivered"];
const MARKETS=["Brazil","UAE","Senegal","Mali","Congo","United Kingdom"];
const MODULES={
  dashboard:{label:"Dashboard",icon:"▦"},
  leads:{label:"Leads",icon:"◎"},
  quotations:{label:"Quotations",icon:"▤"},
  orders:{label:"Orders",icon:"▣"},
  representatives:{label:"Representatives",icon:"◇"},
  suppliers:{label:"Suppliers",icon:"⌂"}
};
const SAMPLE={
  leads:[
    {id:"L-1001",name:"Carlos Mendes",company:"Mendes Home",country:"Brazil",contact:"+55 11 90000 1122",product:"Kitchen storage",value:18500,status:"Quotation Sent",owner:"Ahmad",updated:"2026-06-12"},
    {id:"L-1002",name:"Amina Diallo",company:"Sahel Distribution",country:"Mali",contact:"+223 70 00 00 20",product:"Solar lighting",value:32000,status:"Sourcing",owner:"Ibrahim",updated:"2026-06-11"},
    {id:"L-1003",name:"Omar Al Mansoori",company:"Gulf Retail LLC",country:"UAE",contact:"+971 50 000 2311",product:"Beauty accessories",value:24750,status:"Negotiating",owner:"Ahmad",updated:"2026-06-10"},
    {id:"L-1004",name:"Fatou Ndiaye",company:"Dakar Wholesale",country:"Senegal",contact:"+221 77 000 1040",product:"Hardware tools",value:41000,status:"Qualified",owner:"Mamadou",updated:"2026-06-09"}
  ],
  quotations:[
    {id:"Q-2026-018",client:"Mendes Home",country:"Brazil",product:"Kitchen storage",amount:18500,status:"Sent",date:"2026-06-12",validUntil:"2026-06-27"},
    {id:"Q-2026-017",client:"Gulf Retail LLC",country:"UAE",product:"Beauty accessories",amount:24750,status:"Negotiating",date:"2026-06-10",validUntil:"2026-06-25"},
    {id:"Q-2026-016",client:"Congo Trade SARL",country:"Congo",product:"Electrical accessories",amount:36800,status:"Accepted",date:"2026-06-05",validUntil:"2026-06-20"}
  ],
  orders:[
    {id:"O-2026-011",client:"Congo Trade SARL",country:"Congo",product:"Electrical accessories",amount:36800,status:"Production",supplier:"Ningbo Bright Co.",shipMode:"Sea Freight",delivery:"2026-07-28"},
    {id:"O-2026-010",client:"Britannia Imports",country:"United Kingdom",product:"Fashion accessories",amount:12900,status:"Inspection",supplier:"Yiwu Style Factory",shipMode:"Air Freight",delivery:"2026-06-24"},
    {id:"O-2026-009",client:"Bamako Market",country:"Mali",product:"Household goods",amount:44200,status:"Shipped",supplier:"Guangzhou Home Ltd.",shipMode:"Sea Freight",delivery:"2026-07-12"}
  ],
  representatives:[
    {id:"R-01",name:"Ahmad Jaber",market:"China / Global",phone:"+86 131 6096 4899",email:"ahmad.jaber212@hotmail.com",active:"Active"},
    {id:"R-02",name:"Mamadou Traore",market:"Senegal / Mali",phone:"+223 76 00 10 20",email:"mamadou@example.com",active:"Active"},
    {id:"R-03",name:"Ibrahim Diallo",market:"West Africa",phone:"+221 77 000 3400",email:"ibrahim@example.com",active:"Active"}
  ],
  suppliers:[
    {id:"S-101",name:"Ningbo Bright Co.",city:"Ningbo",category:"Electrical & Lighting",contact:"Ms. Li",phone:"+86 574 0000 2211",rating:"Verified"},
    {id:"S-102",name:"Yiwu Style Factory",city:"Yiwu",category:"Fashion Accessories",contact:"Mr. Chen",phone:"+86 579 0000 8821",rating:"Verified"},
    {id:"S-103",name:"Guangzhou Home Ltd.",city:"Guangzhou",category:"Home & Kitchen",contact:"Ms. Wang",phone:"+86 20 0000 9472",rating:"Approved"}
  ]
};
const SCHEMAS={
  leads:[
    ["name","Contact name","text",true],["company","Company","text",true],["country","Market","select",true,MARKETS],["contact","Phone / WhatsApp","text",false],["product","Product needed","text",true],["value","Estimated value (USD)","number",false],["status","Workflow stage","select",true,WORKFLOW],["owner","Representative","text",false]
  ],
  quotations:[
    ["client","Client / company","text",true],["country","Market","select",true,MARKETS],["product","Product","text",true],["amount","Amount (USD)","number",true],["status","Status","select",true,["Draft","Sent","Negotiating","Accepted","Declined"]],["date","Quotation date","date",true],["validUntil","Valid until","date",false]
  ],
  orders:[
    ["client","Client / company","text",true],["country","Market","select",true,MARKETS],["product","Product","text",true],["amount","Order amount (USD)","number",true],["status","Workflow stage","select",true,WORKFLOW.slice(5)],["supplier","Supplier","text",false],["shipMode","Shipping mode","select",true,["Sea Freight","Air Freight","Door to Door"]],["delivery","Expected delivery","date",false]
  ],
  representatives:[
    ["name","Full name","text",true],["market","Market / region","text",true],["phone","Phone / WhatsApp","text",false],["email","Email","email",false],["active","Status","select",true,["Active","Inactive"]]
  ],
  suppliers:[
    ["name","Supplier name","text",true],["city","City","text",true],["category","Product category","text",true],["contact","Contact person","text",false],["phone","Phone / WeChat","text",false],["rating","Verification","select",true,["New","Pending Verification","Verified","Approved"]]
  ]
};
const state={module:"dashboard",search:"",data:loadData()};
function loadData(){try{return JSON.parse(localStorage.getItem("atlantic-crm-data"))||structuredClone(SAMPLE)}catch{return structuredClone(SAMPLE)}}
function saveData(){localStorage.setItem("atlantic-crm-data",JSON.stringify(state.data))}
function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function money(v){return new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(Number(v)||0)}
function slug(v){return String(v).toLowerCase().replace(/\s+/g,"-")}
function nextId(module){const prefix={leads:"L",quotations:"Q",orders:"O",representatives:"R",suppliers:"S"}[module];return `${prefix}-${Date.now().toString().slice(-6)}`}
function appShell(){
  return `<div class="crm-shell">
    <aside class="sidebar" id="sidebar">
      <div class="crm-brand"><img src="assets/atlantic-logo-mark.png" alt=""><span><strong>ATLANTIC CRM</strong><small>Global import & export</small></span></div>
      <nav class="side-nav">${Object.entries(MODULES).map(([key,m])=>`<button class="nav-button ${state.module===key?"active":""}" data-module="${key}"><span class="nav-icon">${m.icon}</span>${m.label}</button>`).join("")}</nav>
      <div class="sidebar-foot"><strong>Atlantic Global Import & Export</strong>Yiwu, China · Version 1</div>
    </aside>
    <main class="main">
      <header class="top-header">
        <button class="mobile-menu" id="mobile-menu" aria-label="Open menu">☰</button>
        <div class="page-title"><h1>${MODULES[state.module].label}</h1><p>${subtitle()}</p></div>
        <div class="header-actions"><div class="search-box"><span>⌕</span><input id="global-search" value="${esc(state.search)}" placeholder="Search ${MODULES[state.module].label.toLowerCase()}"></div><button class="btn btn-gold install-app hidden" id="install-app">Install App</button><div class="avatar" title="Ahmad Jaber">AJ</div></div>
      </header>
      <div class="content" id="content">${renderModule()}</div>
    </main>
    <nav class="bottom-nav" aria-label="Mobile navigation">
      ${["dashboard","leads","quotations","orders"].map(key=>`<button class="${state.module===key?"active":""}" data-module="${key}"><span>${MODULES[key].icon}</span>${MODULES[key].label}</button>`).join("")}
      <button data-mobile-more><span>+</span>More</button>
    </nav>
  </div>`;
}
function subtitle(){return state.module==="dashboard"?"A simple view of your sales and shipment activity":`Manage Atlantic ${MODULES[state.module].label.toLowerCase()}`}
function renderModule(){return state.module==="dashboard"?dashboard():modulePage(state.module)}
function dashboard(){
  const leads=state.data.leads,orders=state.data.orders,quotes=state.data.quotations;
  const pipeline=WORKFLOW.map(stage=>({stage,count:leads.filter(x=>x.status===stage).length+orders.filter(x=>x.status===stage).length})).filter(x=>x.count);
  const max=Math.max(...pipeline.map(x=>x.count),1);
  const total=orders.reduce((a,b)=>a+Number(b.amount||0),0);
  return `<div class="kpi-grid">
    ${kpi("◎","Open Leads",leads.filter(x=>x.status!=="Delivered").length,"Across 6 target markets")}
    ${kpi("▤","Active Quotations",quotes.filter(x=>!["Accepted","Declined"].includes(x.status)).length,"Follow up this week")}
    ${kpi("▣","Active Orders",orders.filter(x=>x.status!=="Delivered").length,"Production to delivery")}
    ${kpi("$","Order Value",money(total),"Current order pipeline")}
  </div>
  <div class="dashboard-grid">
    <section class="panel"><div class="panel-head"><h3>Workflow Pipeline</h3><button class="btn btn-light btn-sm" data-module="leads">View leads</button></div><div class="panel-body pipeline">${pipeline.length?pipeline.map(x=>`<div class="pipe-row"><span>${x.stage}</span><div class="pipe-track"><div class="pipe-fill" style="width:${Math.max(8,x.count/max*100)}%"></div></div><strong>${x.count}</strong></div>`).join(""):'<div class="empty">No pipeline records yet.</div>'}</div></section>
    <section class="panel"><div class="panel-head"><h3>Target Markets</h3></div><div class="panel-body"><div class="market-chips">${MARKETS.map(m=>`<span class="chip">${m}</span>`).join("")}</div><h3 style="margin-top:25px">Recent Activity</h3><div class="activity-list">${[
      ["✓","Quotation sent to Mendes Home","Today"],
      ["▣","Britannia order moved to inspection","Yesterday"],
      ["➜","Bamako Market shipment departed","2 days ago"]
    ].map(x=>`<div class="activity"><span class="activity-icon">${x[0]}</span><div><p>${x[1]}</p><time>${x[2]}</time></div></div>`).join("")}</div></div></section>
  </div>
  <section class="panel" style="margin-top:20px"><div class="panel-head"><h3>Quick Workflow</h3></div><div class="panel-body"><div class="workflow-bar">${WORKFLOW.map(x=>`<span class="workflow-step">${x}</span>`).join("")}</div></div></section>`;
}
function kpi(icon,label,value,note){return `<article class="kpi"><div class="kpi-top"><span class="kpi-label">${label}</span><span class="kpi-icon">${icon}</span></div><strong>${value}</strong><div class="kpi-note">${note}</div></article>`}
function modulePage(module){
  const rows=filtered(module);
  return `<div class="toolbar"><div class="toolbar-copy"><h2>${MODULES[module].label}</h2><p>${rows.length} record${rows.length===1?"":"s"} shown</p></div><button class="btn btn-gold" data-add="${module}">+ Add ${singular(module)}</button></div>
  ${module==="leads"||module==="orders"?`<div class="workflow-bar">${WORKFLOW.map(x=>`<span class="workflow-step">${x}</span>`).join("")}</div>`:""}
  <div class="table-panel"><div class="table-scroll">${rows.length?table(module,rows):'<div class="empty">No matching records. Add the first one using the button above.</div>'}</div></div>`;
}
function singular(m){return({leads:"Lead",quotations:"Quotation",orders:"Order",representatives:"Representative",suppliers:"Supplier"})[m]}
function filtered(module){const q=state.search.toLowerCase().trim();return q?state.data[module].filter(row=>Object.values(row).some(v=>String(v).toLowerCase().includes(q))):state.data[module]}
function table(module,rows){
  const configs={
    leads:[["id","ID"],["name","Contact"],["company","Company"],["country","Market"],["product","Product"],["value","Value"],["status","Stage"],["owner","Owner"]],
    quotations:[["id","Quote"],["client","Client"],["country","Market"],["product","Product"],["amount","Amount"],["status","Status"],["date","Date"],["validUntil","Valid Until"]],
    orders:[["id","Order"],["client","Client"],["country","Market"],["product","Product"],["amount","Amount"],["status","Stage"],["shipMode","Shipping"],["delivery","Delivery"]],
    representatives:[["id","ID"],["name","Name"],["market","Market"],["phone","Phone"],["email","Email"],["active","Status"]],
    suppliers:[["id","ID"],["name","Supplier"],["city","City"],["category","Category"],["contact","Contact"],["phone","Phone"],["rating","Verification"]]
  }[module];
  return `<table><thead><tr>${configs.map(x=>`<th>${x[1]}</th>`).join("")}<th>Actions</th></tr></thead><tbody>${rows.map(row=>`<tr>${configs.map(([key])=>`<td>${cell(key,row[key],row)}</td>`).join("")}<td><div class="action-row">${(module==="leads"||module==="orders")&&row.status!=="Delivered"?`<button class="btn btn-light btn-sm" data-advance="${module}" data-id="${row.id}">Next stage</button>`:""}<button class="btn btn-light btn-sm" data-edit="${module}" data-id="${row.id}">Edit</button><button class="btn btn-danger btn-sm" data-delete="${module}" data-id="${row.id}">Delete</button></div></td></tr>`).join("")}</tbody></table>`;
}
function cell(key,value,row){
  if(["amount","value"].includes(key))return money(value);
  if(["status","rating","active"].includes(key))return `<span class="status ${slug(value)}">${esc(value)}</span>`;
  if(["name","client"].includes(key))return `<div class="name-cell"><strong>${esc(value)}</strong>${key==="name"&&row.company?`<span>${esc(row.company)}</span>`:""}</div>`;
  return esc(value);
}
function modal(module,id){
  const current=id?state.data[module].find(x=>x.id===id):{};
  const fields=SCHEMAS[module].map(([key,label,type,required,options])=>{
    const val=current?.[key]??(key==="status"?(module==="leads"?"Lead Received":module==="orders"?"Order Confirmed":""):"");
    const input=type==="select"?`<select name="${key}" ${required?"required":""}>${options.map(o=>`<option ${o===val?"selected":""}>${o}</option>`).join("")}</select>`:`<input name="${key}" type="${type}" value="${esc(val)}" ${required?"required":""}>`;
    return `<div class="field ${key==="product"?"full":""}"><label>${label}${required?" *":""}</label>${input}</div>`;
  }).join("");
  document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop" id="modal"><div class="modal"><div class="modal-head"><h2>${id?"Edit":"Add"} ${singular(module)}</h2><button class="close-button" data-close>×</button></div><form class="modal-body" id="record-form" data-module="${module}" data-id="${id||""}"><div class="form-grid">${fields}</div><div class="modal-actions"><button class="btn btn-light" type="button" data-close>Cancel</button><button class="btn btn-primary" type="submit">Save ${singular(module)}</button></div></form></div></div>`);
}
function render(){document.getElementById("crm-app").innerHTML=appShell();bind()}
function bind(){
  document.querySelectorAll("[data-module]").forEach(b=>b.addEventListener("click",()=>{state.module=b.dataset.module;state.search="";render()}));
  document.getElementById("mobile-menu")?.addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
  document.querySelector("[data-mobile-more]")?.addEventListener("click",()=>document.getElementById("sidebar").classList.add("open"));
  document.getElementById("global-search")?.addEventListener("input",e=>{state.search=e.target.value;document.getElementById("content").innerHTML=renderModule();bindContent()});
  setupInstallButton();
  bindContent();
}
function bindContent(){
  document.querySelectorAll("[data-add]").forEach(b=>b.addEventListener("click",()=>modal(b.dataset.add)));
  document.querySelectorAll("[data-edit]").forEach(b=>b.addEventListener("click",()=>modal(b.dataset.edit,b.dataset.id)));
  document.querySelectorAll("[data-delete]").forEach(b=>b.addEventListener("click",()=>remove(b.dataset.delete,b.dataset.id)));
  document.querySelectorAll("[data-advance]").forEach(b=>b.addEventListener("click",()=>advance(b.dataset.advance,b.dataset.id)));
}
function closeModal(){document.getElementById("modal")?.remove()}
function remove(module,id){if(!confirm(`Delete this ${singular(module).toLowerCase()}?`))return;state.data[module]=state.data[module].filter(x=>x.id!==id);saveData();render();toast("Record deleted")}
function advance(module,id){const row=state.data[module].find(x=>x.id===id);const index=WORKFLOW.indexOf(row.status);if(index<WORKFLOW.length-1)row.status=WORKFLOW[index+1];saveData();render();toast(`Moved to ${row.status}`)}
function toast(message){document.body.insertAdjacentHTML("beforeend",`<div class="toast">${message}</div>`);setTimeout(()=>document.querySelector(".toast")?.remove(),2200)}
document.addEventListener("click",e=>{if(e.target.matches("[data-close]")||e.target.classList.contains("modal-backdrop"))closeModal()});
document.addEventListener("submit",e=>{
  if(e.target.id!=="record-form")return;
  e.preventDefault();
  const module=e.target.dataset.module,id=e.target.dataset.id;
  const obj=Object.fromEntries(new FormData(e.target).entries());
  ["value","amount"].forEach(k=>{if(k in obj)obj[k]=Number(obj[k]||0)});
  if(id){Object.assign(state.data[module].find(x=>x.id===id),obj)}
  else{obj.id=nextId(module);if(module==="leads")obj.updated=new Date().toISOString().slice(0,10);state.data[module].unshift(obj)}
  saveData();closeModal();render();toast(`${singular(module)} saved`);
});
let deferredInstallPrompt;
window.addEventListener("beforeinstallprompt",event=>{
  event.preventDefault();
  deferredInstallPrompt=event;
  document.getElementById("install-app")?.classList.remove("hidden");
});
function setupInstallButton(){
  const button=document.getElementById("install-app");
  if(deferredInstallPrompt)button?.classList.remove("hidden");
  button?.addEventListener("click",async()=>{
    if(!deferredInstallPrompt)return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt=null;
    button.classList.add("hidden");
  });
}
window.addEventListener("appinstalled",()=>toast("Atlantic CRM installed"));
window.addEventListener("load",()=>{
  setTimeout(()=>document.getElementById("app-splash")?.classList.add("hide"),450);
  if("serviceWorker" in navigator&&location.protocol!=="file:"){
    navigator.serviceWorker.register("./service-worker.js").catch(()=>{});
  }
});
render();
