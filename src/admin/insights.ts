import './insights.css';

type Month = {month:string; requests:number; errors:number; active_users:number; signups:number};
type Monthly = {months:Month[]; loggingMode:string; generatedAt:string};
type Capacity = {connections:{active:number;max:number};throughput:{requests_minute:number;peak_requests_minute:number;errors_hour:number};databaseBytes:string;loggingMode:string};
type Deployment = {environment:string;deploymentUrl:string;deploymentId:string;commit:string;branch:string;commitMessage:string};
type EventRow = {id:number;eventType:string;method:string|null;path:string|null;status:number|null;message:string|null;createdAt:string};
type Events = {events:EventRow[];total:number;page:number;pageSize:number;truncated:boolean};
const screens = [['overview','Overview','◫'],['capacity','Capacity','◉'],['usage','Monthly usage','▥'],['deployment','Deployment','⌘'],['maintenance','Maintenance','⏻'],['preview','Storefront preview','▣'],['events','Event logs','≡'],['errors','Error logs','!']] as const;
const escape = (value:unknown) => String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
const number = (value:number) => value.toLocaleString();
const screen = () => location.pathname.split('/')[2] || 'overview';
const card = (label:string,value:string,_note:string) => `<article class="insight-card"><p>${label}</p><strong>${value}</strong></article>`;
const date = (value:string) => new Date(value).toLocaleString();
const plan = {storageBytes:1_000_000_000,computeHours:100,maxCU:2,source:'https://neon.com/pricing',checked:'November 28, 2026'};

function graph(rows:Month[],key:keyof Pick<Month,'requests'|'signups'|'active_users'>,title:string,color:string){
  const max=Math.max(1,...rows.map(r=>r[key]));
  return `<article class="insight-panel"><div class="insight-panel-title"><h2>${title}</h2><span>Last 12 months · UTC</span></div><div class="insight-chart" role="img" aria-label="${title}. Peak ${max}.">${rows.map(row=>`<div class="insight-bar"><span>${number(row[key])}</span><div><i style="height:${row[key]/max*100}%;background:${color}"></i></div><small>${escape(row.month.slice(2))}</small></div>`).join('')}</div><details><summary>View chart data</summary><div class="insight-table-wrap"><table><thead><tr><th>Month</th><th>${title}</th></tr></thead><tbody>${rows.map(row=>`<tr><td>${row.month}</td><td>${number(row[key])}</td></tr>`).join('')}</tbody></table></div></details></article>`;
}
function gauge(label:string,current:number,max:number,unit:string,note:string){
  const ratio=current/max,percentage=Math.round(ratio*100),color=ratio>=.9?'#d95040':ratio>=.7?'#c58516':'#007aff';
  return `<article class="insight-panel insight-gauge"><div class="insight-ring" style="--fill:${Math.min(100,percentage)}%;--accent:${color}"><span>${percentage}%<small>used</small></span></div><div><h2>${label}</h2><p class="insight-ratio">${current.toLocaleString(undefined,{maximumFractionDigits:1})} <span>/ ${max.toLocaleString()} ${unit}</span></p><progress value="${Math.min(current,max)}" max="${max}" aria-label="${label}"></progress></div></article>`;
}

export async function mountInsights(){
  const root=document.querySelector<HTMLElement>('#app')!;
  document.body.classList.add('insights-body');
  let revision=0,controller:AbortController|undefined,polling=false,busy=false,enabled=false;
  let logPage=1,logMonth=new Date().toISOString().slice(0,7);
  async function api<T>(path:string,options:RequestInit={}):Promise<T>{
    const response=await fetch(`/api/developer/${path}`,{credentials:'same-origin',...options});
    if(response.status===401&&path!=='login'&&path!=='session'){login();throw new Error('Session expired. Please sign in again.');}
    const body=await response.json();if(!response.ok)throw new Error(body.error || 'Unable to load data');return body;
  }
  function login(){
    revision++;controller?.abort();polling=false;
    root.innerHTML='<main class="insights-login"><section><p class="insight-eyebrow">YOURS CAYCI / INSIGHTS</p><h1>Sign in</h1><form><label>Developer passcode<input name="passcode" type="password" autocomplete="current-password" required></label><button class="insight-primary">Sign in</button><p role="alert"></p></form><a href="/">Storefront</a></section></main>';
    root.querySelector('form')!.onsubmit=async event=>{event.preventDefault();const form=event.currentTarget as HTMLFormElement,button=form.querySelector('button')!;button.disabled=true;try{await api('login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({passcode:new FormData(form).get('passcode')})});shell();}catch(error){form.querySelector('[role=alert]')!.textContent=(error as Error).message;button.disabled=false;}};
  }
  function shell(){
    controller?.abort();revision++;busy=false;
    const key=screen(),current=screens.find(s=>s[0]===key);
    root.innerHTML=`<div class="insights-app"><aside class="insight-sidebar"><a class="insight-brand" href="/developer/overview" data-insight-route><span>Yours CayCi<small>Insights</small></span></a><nav aria-label="Developer navigation">${screens.map(([route,label,icon])=>`<a data-insight-route href="/developer/${route}" ${key===route?'aria-current="page"':''}><span aria-hidden="true">${icon}</span>${label}</a>`).join('')}</nav><div class="insight-sidebar-foot">Neon Free<a href="/" target="_blank" rel="noopener">Storefront ↗</a></div></aside><main class="insight-main"><div class="insight-topbar"><span>${current?.[1] || 'Page not found'}</span><button id="insight-signout">Sign out</button></div><div class="insight-page-heading"><div><p class="insight-eyebrow">YOURS CAYCI</p><h1>${current?.[1] || 'Page not found'}</h1></div><div class="insight-actions">${['overview','capacity','usage'].includes(key)?`<label class="insight-live"><input id="insight-auto" type="checkbox" ${polling?'checked':''}> Live</label>`:''}<button id="insight-refresh">↻ Refresh</button></div></div><p id="insight-status" role="status"></p><section id="insight-content" aria-busy="true"><div class="insight-skeleton">Loading…</div></section><footer class="insight-footer">Yours CayCi Insights</footer></main></div>`;
    root.querySelectorAll<HTMLAnchorElement>('[data-insight-route]').forEach(a=>a.onclick=event=>{if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();history.pushState({},'',a.pathname);logPage=1;shell();window.scrollTo(0,0);});
    root.querySelector('#insight-refresh')!.addEventListener('click',()=>load());
    root.querySelector<HTMLInputElement>('#insight-auto')?.addEventListener('change',event=>{polling=(event.target as HTMLInputElement).checked;});
    root.querySelector('#insight-signout')!.addEventListener('click',async()=>{try{await api('logout',{method:'POST'});login();}catch(error){status((error as Error).message);}});
    void load();
  }
  function status(message:string){const target=root.querySelector('#insight-status');if(target)target.textContent=message;}
  async function load(){
    if(busy)return;busy=true;const id=revision,key=screen();controller=new AbortController();const options={signal:controller.signal};
    const target=root.querySelector<HTMLElement>('#insight-content');if(!target){busy=false;return;}
    target.setAttribute('aria-busy','true');status('Updating…');
    try{
      let html='';
      if(key==='overview'||key==='usage'){
        const data=await api<Monthly>('monthly',options),last=data.months[data.months.length-1];
        html=`<div class="insight-kpis">${card('New customers',number(last.signups),'This calendar month')}${card('Recorded account activity',number(last.active_users),'Distinct account IDs this month')}${card('Recorded API requests',number(last.requests),'This calendar month')}${card('Server error events',number(last.errors),'This calendar month')}</div><p class="insight-note">${data.loggingMode==='full'?'Activity reflects retained request logs.':'Full request logging is off; activity totals are incomplete.'} Deleted or unrecorded requests cannot be counted. Account activity is based on logged IDs, not unique visitors.</p><div class="insight-charts">${graph(data.months,'requests','Monthly API activity','#007aff')}${graph(data.months,'signups','New customers','#37a878')}${graph(data.months,'active_users','Monthly account activity','#9469d8')}</div>`;
        if(key==='usage')html+=`<article class="insight-panel"><h2>Neon monthly allowance</h2><div class="insight-kpis">${card('Compute','— / 100 CU-hours','Billed usage is available in Neon Console')}${card('Compute size','Up to 2 CU','Provider allowance; current size not connected')}</div><a href="https://console.neon.tech" target="_blank" rel="noopener">View billed usage in Neon Console ↗</a><p class="insight-note">API request counts are application usage, not Neon billing consumption.</p></article>`;
      }else if(key==='capacity'){
        const data=await api<Capacity>('capacity',options);
        html=`<div class="insight-plan-banner"><div><p class="insight-eyebrow">YOUR DATABASE PLAN</p><h2>Neon Free</h2><p>Fixed plan allowances. No threshold setup needed.</p></div><span class="insight-badge">$0 / month</span></div><div class="insight-charts">${gauge('Database storage',Number(data.databaseBytes)/1e6,plan.storageBytes/1e6,'MB','Current database size / 1 GB project allowance. Other branches and databases may use additional storage.')}${gauge('Database connections',data.connections.active,data.connections.max,'connections','Connections to this database / server connection setting. Includes idle connections; other databases and reserved slots reduce available capacity.')}</div><div class="insight-kpis">${card('Current requests / minute',data.loggingMode==='full'?number(data.throughput.requests_minute):'Not measured','No fixed requests/minute allowance on this plan')}${card('Observed peak / minute',data.loggingMode==='full'?number(data.throughput.peak_requests_minute):'Not measured','Busiest recorded minute in the last hour')}${card('Compute this month','— / 100 CU-hours','Usage not connected · view Neon Console')}${card('Maximum compute','2 CU','Published Free plan size allowance')}</div><article class="insight-panel"><h2>Capacity, explained</h2><p>Storage and compute allowances come from the Neon Free plan. Safe concurrent shoppers depend on query speed and hosting resources; this site has not been load tested.</p><p>Storage is a local estimate, not authoritative project billing usage.</p><a href="${plan.source}" target="_blank" rel="noopener">Neon pricing ↗</a> · <a href="https://console.neon.tech" target="_blank" rel="noopener">View actual project usage ↗</a><p class="insight-note">Plan reference checked ${plan.checked}.</p></article>`;
      }else if(key==='maintenance'){
        const data=await api<{enabled:boolean}>('maintenance',options);enabled=data.enabled;
        html=`<article class="insight-panel insight-maintenance"><div class="insight-state-icon ${enabled?'paused':''}">${enabled?'Ⅱ':'✓'}</div><span class="insight-badge">${enabled?'MAINTENANCE ACTIVE':'STOREFRONT ACTIVE'}</span><h2>${enabled?'Taking a short break.':'Open for business.'}</h2><p>${enabled?'Customers see the maintenance screen. Resume the store when you are ready.':'Customers can browse and place orders. Pause the store to show the maintenance screen.'}</p><button class="insight-primary" id="insight-maintenance">${enabled?'Resume storefront':'Pause for maintenance'}</button><p class="insight-note">Developer and admin access remain available.</p></article>`;
      }else if(key==='deployment'){
        const data=await api<Deployment>('deployment',options);
        const commit=data.commit?escape(data.commit.slice(0,12)):'Unavailable';
        html=`<div class="insight-kpis">${card('Environment',escape(data.environment),'Current hosting environment')}${card('Commit',commit,'Release identifier')}${card('Branch',escape(data.branch||'Unavailable'),'Source branch')}${card('Deployment ID',escape(data.deploymentId||'Unavailable'),'Hosting deployment')}</div><article class="insight-panel deployment-panel"><div class="insight-panel-title"><div><h2>Deployment details</h2><p>Safe release metadata from the hosting provider.</p></div>${data.deploymentUrl?`<a href="${escape(data.deploymentUrl)}" target="_blank" rel="noopener">Open deployment ↗</a>`:''}</div><dl class="deployment-details"><div><dt>Public URL</dt><dd>${data.deploymentUrl?`<a href="${escape(data.deploymentUrl)}" target="_blank" rel="noopener">${escape(data.deploymentUrl)}</a>`:'Unavailable'}</dd></div><div><dt>Commit SHA</dt><dd class="deployment-mono">${data.commit?escape(data.commit):'Unavailable'}</dd></div><div><dt>Commit message</dt><dd>${escape(data.commitMessage||'Unavailable')}</dd></div></dl><p class="insight-note">Commit and deployment values depend on provider environment variables. Local development may show unavailable metadata.</p></article>`;
      }else if(key==='preview'){
        html='<article class="insight-panel"><div class="insight-panel-title"><div><h2>Live storefront</h2><p>Uses your browser’s customer session. Checkout and other actions are real.</p></div><div class="insight-actions"><button data-preview="mobile">Mobile</button><button data-preview="desktop">Desktop</button><a href="/" target="_blank" rel="noopener">Open ↗</a></div></div><p class="insight-note">When maintenance is active, the preview shows the public maintenance page.</p><div class="insight-preview"><iframe title="Live storefront preview" src="/" sandbox="allow-same-origin allow-scripts allow-forms allow-popups"></iframe></div></article>';
      }else if(key==='events'||key==='errors'){
        const data=await api<Events>(`events?type=${key==='errors'?'error':'all'}&month=${logMonth}&page=${logPage}`,options);
        html=`<article class="insight-panel"><div class="insight-panel-title"><label>Month (UTC)<input id="insight-log-month" type="month" value="${logMonth}"></label><button id="insight-export">Export ${key==='errors'?'errors':'events'} · JSON</button></div><p>${number(data.total)} records · page ${logPage} of ${Math.max(1,Math.ceil(data.total/50))}</p><div class="insight-table-wrap"><table><thead><tr><th>Time</th><th>Event</th><th>Request</th><th>Status</th><th>Message</th></tr></thead><tbody>${data.events.map(e=>`<tr><td>${escape(date(e.createdAt))}</td><td><span class="insight-badge ${e.eventType==='error'?'error':''}">${escape(e.eventType)}</span></td><td>${escape(e.method)} ${escape(e.path)}</td><td>${e.status ?? '—'}</td><td>${escape(e.message || '—')}</td></tr>`).join('')||'<tr><td colspan="5">No records for this month.</td></tr>'}</tbody></table></div><div class="insight-pagination"><button id="insight-prev" ${logPage<=1?'disabled':''}>Previous</button><button id="insight-next" ${logPage*50>=data.total?'disabled':''}>Next</button></div><p class="insight-note">Export includes up to 5,000 newest matching records in the selected month. Export metadata reports any truncation.</p></article>`;
      }else html='<article class="insight-panel"><h2>Screen not found</h2><a href="/developer/overview">Return to overview</a></article>';
      if(id!==revision)return;
      target.innerHTML=html;status(`Updated ${new Date().toLocaleTimeString()}${polling?' · Live refresh every 30 seconds':''}`);
      root.querySelector('#insight-maintenance')?.addEventListener('click',async event=>{
        if(!confirm(enabled?'Resume the storefront for all customers?':'Pause browsing and ordering for all customers?'))return;
        const button=event.currentTarget as HTMLButtonElement;button.disabled=true;
        try{await api('maintenance',{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({enabled:!enabled})});await load();}catch(error){status((error as Error).message);button.disabled=false;}
      });
      root.querySelectorAll<HTMLButtonElement>('[data-preview]').forEach(button=>button.onclick=()=>root.querySelector('.insight-preview')?.classList.toggle('mobile',button.dataset.preview==='mobile'));
      root.querySelector<HTMLInputElement>('#insight-log-month')?.addEventListener('change',event=>{const value=(event.target as HTMLInputElement).value;if(/^20\d{2}-(0[1-9]|1[0-2])$/.test(value)){logMonth=value;logPage=1;void load();}});
      root.querySelector('#insight-prev')?.addEventListener('click',()=>{logPage--;void load();});
      root.querySelector('#insight-next')?.addEventListener('click',()=>{logPage++;void load();});
      root.querySelector('#insight-export')?.addEventListener('click',async event=>{
        const button=event.currentTarget as HTMLButtonElement;button.disabled=true;
        try{const data=await api<Events>(`events?type=${key==='errors'?'error':'all'}&month=${logMonth}&export=1`);const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=`yourscayci-${key}-${logMonth}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);status(data.truncated?'Exported 5,000 records. Additional records exist; see export metadata.':'Export downloaded.');}catch(error){status((error as Error).message);}finally{button.disabled=false;}
      });
    }catch(error){if(id===revision&&(error as Error).name!=='AbortError'){status(`Could not refresh: ${(error as Error).message}. Use Refresh to retry.`);if(target.querySelector('.insight-skeleton'))target.innerHTML='<p class="insight-empty">Data is currently unavailable.</p>';}}
    finally{if(id===revision){busy=false;target.setAttribute('aria-busy','false');}}
  }
  window.addEventListener('popstate',()=>{if(location.pathname==='/developer'||location.pathname.startsWith('/developer/'))shell();});
  window.setInterval(()=>{if(polling&&!document.hidden&&['overview','capacity','usage'].includes(screen()))void load();},30000);
  root.innerHTML='<main class="insights-login"><p role="status">Opening your workspace…</p></main>';
  try{const session=await api<{authenticated:boolean}>('session');if(session.authenticated)shell();else login();}catch(error){login();root.querySelector('[role=alert]')!.textContent=(error as Error).message;}
}
