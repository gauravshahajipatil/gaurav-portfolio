(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const base = structuredClone(window.PORTFOLIO_DATA || {});
  let data = structuredClone(base);
  try { const saved = localStorage.getItem("gauravPortfolioDraft"); if (saved) data = {...data, ...JSON.parse(saved)}; } catch {}
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const save = () => localStorage.setItem("gauravPortfolioDraft", JSON.stringify(data));
  function renderSkills() {
    $("#skillsGrid").innerHTML = data.skills.map((g,i)=>`<article class="skill-card tilt"><div class="skill-card-top"><span>0${i+1}</span><i>✳</i></div><h3>${esc(g.category)}</h3><div class="skill-pills">${g.items.map(x=>`<span>${esc(x)}</span>`).join("")}</div></article>`).join("");
  }
  function renderProjects() {
    $("#projectsGrid").innerHTML = data.projects.map((p,i)=>`<article class="project-card tilt"><div class="project-card-top"><span>PROJECT / 0${i+1}</span><span class="project-status">${esc(p.status)}</span></div><h3>${esc(p.name)}</h3><h4>${esc(p.subtitle || "")}</h4><p>${esc(p.description)}</p><div class="project-tags">${(p.tech||[]).map(t=>`<span>${esc(t)}</span>`).join("")}</div>${p.note?`<p class="project-note">${esc(p.note)}</p>`:""}${p.url?`<a class="project-link" href="${esc(p.url)}" target="_blank" rel="noopener">View project ↗</a>`:""}</article>`).join("");
  }
  function renderContact() {
    const links = [];
    if(data.email) links.push(`<a href="mailto:${esc(data.email)}">Email ↗<small>${esc(data.email)}</small></a>`);
    if(data.linkedin) links.push(`<a href="${esc(data.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗<small>Professional profile</small></a>`);
    if(data.github) links.push(`<a href="${esc(data.github)}" target="_blank" rel="noopener">GitHub ↗<small>Code & repositories</small></a>`);
    $("#contactLinks").innerHTML = links.length ? links.join("") : `<p class="contact-empty">Add your email and LinkedIn URL using <b>Edit portfolio</b>. GitHub: ${esc(data.github || "not added")}</p>`;
    $("#resumeLink").href = data.resume || "#contact";
    $("#resumeLink").textContent = data.resume ? "View resume ↗" : "Resume coming soon";
  }
  function render() { renderSkills(); renderProjects(); renderContact(); $("#year").textContent = new Date().getFullYear(); renderEditorLists(); }
  function renderEditorLists() {
    $("#projectEditorList").innerHTML = data.projects.map((p,i)=>`<div class="editor-row"><div><b>${esc(p.name)}</b><small>${esc(p.status)}</small></div><button class="remove-btn" data-remove-project="${i}">Remove</button></div>`).join("");
    $("#skillEditorList").innerHTML = data.skills.map((g,i)=>`<div class="editor-row"><div><b>${esc(g.category)}</b><small>${g.items.map(esc).join(" · ")}</small></div><button class="remove-btn" data-remove-skill="${i}">Remove group</button></div>`).join("");
    $("#editEmail").value=data.email||""; $("#editLinkedin").value=data.linkedin||""; $("#editGithub").value=data.github||""; $("#editResume").value=data.resume||"";
  }
  $("#menuToggle").addEventListener("click",()=>$("#nav").classList.toggle("open"));
  $$("#nav a").forEach(a=>a.addEventListener("click",()=>$("#nav").classList.remove("open")));
  $("#editTrigger").addEventListener("click",()=>$("#editor").showModal());
  $("#closeEditor").addEventListener("click",()=>$("#editor").close());
  $$(".tab").forEach(t=>t.addEventListener("click",()=>{$$(".tab,.tab-panel").forEach(x=>x.classList.remove("active"));t.classList.add("active");$("#"+t.dataset.tab).classList.add("active");}));
  $("#addProject").addEventListener("click",()=>{
    const name=$("#newProjectName").value.trim(), desc=$("#newProjectDesc").value.trim();
    if(!name||!desc){alert("Please enter a project name and description.");return;}
    data.projects.push({name,subtitle:"",status:$("#newProjectStatus").value.trim()||"IN DEVELOPMENT",description:desc,tech:$("#newProjectTech").value.split(",").map(x=>x.trim()).filter(Boolean),url:$("#newProjectUrl").value.trim(),note:""});
    ["newProjectName","newProjectStatus","newProjectDesc","newProjectTech","newProjectUrl"].forEach(id=>$("#"+id).value=""); save(); render();
  });
  $("#addSkill").addEventListener("click",()=>{
    const name=$("#newSkillName").value.trim(), cat=$("#newSkillCategory").value.trim()||"Additional skills";
    if(!name){alert("Enter a skill name.");return;}
    let group=data.skills.find(g=>g.category.toLowerCase()===cat.toLowerCase());
    if(!group){group={category:cat,items:[]};data.skills.push(group);}
    if(!group.items.includes(name)) group.items.push(name);
    $("#newSkillName").value="";$("#newSkillCategory").value="";save();render();
  });
  document.addEventListener("click",e=>{
    if(e.target.dataset.removeProject!==undefined){data.projects.splice(Number(e.target.dataset.removeProject),1);save();render();}
    if(e.target.dataset.removeSkill!==undefined){data.skills.splice(Number(e.target.dataset.removeSkill),1);save();render();}
  });
  $("#saveProfile").addEventListener("click",()=>{data.email=$("#editEmail").value.trim();data.linkedin=$("#editLinkedin").value.trim();data.github=$("#editGithub").value.trim();data.resume=$("#editResume").value.trim();save();render();alert("Profile details saved in this browser.");});
  $("#resetData").addEventListener("click",()=>{if(confirm("Discard browser edits and restore the original portfolio data?")){localStorage.removeItem("gauravPortfolioDraft");data=structuredClone(base);render();}});
  $("#exportData").addEventListener("click",()=>{
    const js="/* Generated by the portfolio editor. Commit this file to publish your changes. */\nwindow.PORTFOLIO_DATA = "+JSON.stringify(data,null,2)+";\n";
    const blob=new Blob([js],{type:"text/javascript"}),url=URL.createObjectURL(blob),a=document.createElement("a");
    a.href=url;a.download="portfolio-data.js";a.click();URL.revokeObjectURL(url);
  });
  // Subtle pointer tilt; disabled for touch and reduced-motion users.
  if(matchMedia("(pointer:fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches){
    document.addEventListener("pointermove",e=>{const el=e.target.closest(".tilt");if(!el)return;const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(900px) rotateX(${-y*5}deg) rotateY(${x*6}deg) translateY(-3px)`;});
    document.addEventListener("pointerout",e=>{const el=e.target.closest(".tilt");if(el)el.style.transform="";});
  }
  render();
})();