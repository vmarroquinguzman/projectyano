// These are topic summaries and research prompts, not verified event-level datasets.
// Add reviewed facts, dates and source URLs before public release.
const topics = [
  
{
    id: 'deportation',
    number: '01',
    title: 'Deportation',
    color: '#426e34',

    intro: 'Explore the relationship between military service, immigration enforcement, and citizenship.',

    items: [
        [
            'Citizenship',
            'Military service can provide an expedited pathway to citizenship for eligible individuals, but enlistment does not automatically guarantee citizenship.'
        ],
        [
            'Military flights',
            'Our research examines how military aircraft and personnel have been involved in deportation operations.'
        ],
        [
            'Fort Bliss',
            'Explore the use of military facilities for immigration detention and the concerns surrounding detention conditions.'
        ],
        [
            'Military families',
            'Examine how immigration enforcement can affect veterans, active-duty service members, and their families.'
        ]
    ]
},
  {
    id: 'seizures',
    number: '02',
    title: 'Seizures',
    color: '#315a92',

    intro: 'Explore the relationship between military force, territorial control, and natural resources.',

    items: [
        [
            'Panama',
            'In December 1989, the United States launched Operation Just Cause in Panama. Explore the historical relationship between U.S. military intervention, Panamanian sovereignty, and the strategic importance of the Panama Canal.'
        ],
        [
            'Venezuela',
            'Explore the events discussed in our research concerning Venezuela, U.S. military activity, oil exports, and the relationship between natural resources and foreign policy.'
        ],
        [
            'Resources',
            'How do economic and strategic interests influence military decisions? Consider the relationship between military service, natural resources, and national sovereignty.'
        ]
    ]
},
  {id:'strikes',number:'03',title:'Strikes',color:'#a93e17',intro:'Learn about air operations overseas and their effects on civilian communities.',items:[['Somalia','Explore documented air operations and their humanitarian consequences.'],['Yemen','Examine reporting on military operations and civilian impacts.'],['Evidence','Compare sources, definitions and estimates before drawing conclusions from strike data.']]},
  {id:'invasions',number:'04',title:'U.S. Invasions',color:'#74368c',intro:'Explore domestic military deployments and the legal questions surrounding them.',items: [
    [
        'Los Angeles',
        'In June 2025, the Trump administration deployed National Guard troops to Los Angeles amid protests related to immigration enforcement. The deployment prompted legal challenges and debate over the military’s role in civilian law enforcement.'
    ],
    [
        'Portland',
        'In September 2025, the administration announced plans to deploy National Guard troops to Portland. Federal court proceedings challenged the authority and justification for the deployment.'
    ],
    [
        'Chicago',
        'In 2025, plans to use National Guard troops in Chicago faced legal challenges concerning federal authority and the military’s involvement in domestic law enforcement.'
    ]
]}
];
const root = document.querySelector('#topic-sections');
for (const topic of topics) {
  const section = document.createElement('section');
  section.className = 'topic-section';
  section.id = topic.id;
  section.style.setProperty('--accent', topic.color);
  section.innerHTML = `<div class="section"><p class="eyebrow">${topic.number} / ${topic.title}</p><h2>${topic.title}</h2><p class="lead">${topic.intro}</p><div class="detail-grid"><div class="interactive"><h3>Explore the topic</h3><p>Select an example to explore the evidence and learn more.</p><div class="tabs" role="group" aria-label="${topic.title} examples"></div><div class="panel" aria-live="polite"><h4></h4><p></p></div></div><div><div class="video-placeholder"><span aria-hidden="true">▷</span><strong>${topic.title}</strong><small>Educational video coming soon</small></div><!-- Replace the placeholder above with a video element when approved footage is available. --></div></div></div>`;
  const tabs = section.querySelector('.tabs');
  const panel = section.querySelector('.panel');
  function select(index) {
    tabs.querySelectorAll('button').forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
    panel.querySelector('h4').textContent = topic.items[index][0];
    panel.querySelector('p').textContent = topic.items[index][1];
  }
  topic.items.forEach(([label],index)=>{
    const button = document.createElement('button');
    button.type='button'; button.textContent=label;
    button.addEventListener('click',()=>select(index));
    tabs.append(button);
  });
  select(0); root.append(section);
}
const progress = document.createElement('div'); progress.className='progress'; progress.setAttribute('aria-hidden','true'); document.body.append(progress);
function updateProgress(){const total=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=`${total>0?Math.min(100,Math.max(0,window.scrollY/total*100)):0}%`;}
window.addEventListener('scroll',updateProgress,{passive:true});window.addEventListener('resize',updateProgress);updateProgress();
