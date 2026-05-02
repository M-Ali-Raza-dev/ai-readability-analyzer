function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1500);}
function copy(text){navigator.clipboard.writeText(text).then(()=>toast('Copied!'));}
function syllables(w){ w=w.toLowerCase(); if(w.length<=3) return 1; w=w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)\$/,''); w=w.replace(/^y/,''); return (w.match(/[aeiouy]{1,2}/g)||[]).length||1; }
document.getElementById('go').onclick = () => {
  const t = document.getElementById('text').value.trim();
  if(!t) return toast('Enter text');
  const words = t.split(/\s+/);
  const sentences = t.split(/[.!?]+/).filter(s=>s.trim()).length || 1;
  const syl = words.reduce((s,w)=>s+syllables(w.replace(/[^a-z]/gi,'')),0);
  const flesch = 206.835 - 1.015*(words.length/sentences) - 84.6*(syl/words.length);
  const grade = 0.39*(words.length/sentences) + 11.8*(syl/words.length) - 15.59;
  const minutes = (words.length / 200).toFixed(1);
  let label = 'Average';
  if (flesch >= 80) label = 'Very easy (5th grade)';
  else if (flesch >= 60) label = 'Easy (8-9th grade)';
  else if (flesch >= 50) label = 'Fairly difficult (high school)';
  else if (flesch >= 30) label = 'Difficult (college)';
  else label = 'Very confusing (graduate)';
  document.getElementById('stats').innerHTML = \<div class="stat"><div class="stat-value">\</div><div class="stat-label">Words</div></div><div class="stat"><div class="stat-value">\</div><div class="stat-label">Sentences</div></div><div class="stat"><div class="stat-value">\</div><div class="stat-label">Flesch ease</div></div><div class="stat"><div class="stat-value">\</div><div class="stat-label">Grade level</div></div><div class="stat"><div class="stat-value">\m</div><div class="stat-label">Reading time</div></div>\;
  document.getElementById('grade').textContent = label;
};