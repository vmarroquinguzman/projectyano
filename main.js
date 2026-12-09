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

    intro: 'Explore historical and contemporary examples of military intervention and its relationship to national sovereignty, strategic interests, and natural resources.',

    items: [
        [
            'Panama',
            'On December 20, 1989, the United States invaded Panama during Operation Just Cause. The Bush administration stated that its objectives included protecting American lives, restoring democracy, apprehending Manuel Noriega, and safeguarding the Panama Canal treaties. The intervention raises questions about the relationship between military power, strategic interests, and national sovereignty.'
        ],
        [
            'Venezuela',
            'Following the U.S. capture of Nicolás Maduro in January 2026, changes in U.S. oil policy affected Venezuelan oil exports. According to Reuters, exports increased from approximately 498,000 barrels per day in December 2025 to 800,000 in January 2026. These events illustrate the relationship between military intervention, economic policy, and natural resources.'
        ],
        [
            'Resources',
            'Natural resources and strategic infrastructure can influence foreign policy decisions. The Panama Canal and Venezuelan oil represent two different examples of economically significant resources. When examining military interventions, it is important to consider their stated objectives, economic interests, and consequences for national sovereignty.'
        ]
    ]
},
  
{
    id: 'strikes',
    number: '03',
    title: 'Strikes',
    color: '#a93e17',

    intro: 'Explore the increase in U.S. air operations overseas, their effects on civilian communities, and the responsibilities associated with military service.',

    items: [
        [
            'Somalia',
            'According to AFRICOM figures reported by Military Times, U.S. airstrikes in Somalia increased from 10 in 2024 to 124 in 2025. By June 22, 2026, 68 strikes had been reported for that year. While AFRICOM describes these operations as efforts to counter militant groups, independent organizations such as Airwars have documented allegations of civilian harm.'
        ],
        [
            'Yemen',
            'In April 2025, U.S. airstrikes damaged the Ras Issa Port in Yemen, an important entry point for humanitarian aid. Human Rights Watch documented civilian casualties and damage to infrastructure. Amnesty International also investigated a separate strike on a migrant detention center, raising concerns about civilian protection and international humanitarian law.'
        ],
        [
            'Evidence',
            'Military reports and independent monitoring organizations provide different perspectives on air operations and civilian harm. The chart below measures reported strikes in Somalia, not civilian casualties. Differences in reporting methods, definitions, and time periods should be considered when interpreting these figures.'
        ]
    ]
},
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
