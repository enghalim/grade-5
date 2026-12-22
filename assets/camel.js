// Faseeh the camel. m = idle | happy | sad, gifts = how many accessories are won (0 to 5)
function camel(m='idle',gifts=0){const h=i=>gifts>i;
return `<svg class="camel" viewBox="0 0 200 200" role="img" aria-label="الجمل فصيح">
<path d="M62 200Q70 150 66 110H134Q130 150 142 200Z" fill="#c98a4b"/><path d="M112 110H134Q130 150 142 200H118Q110 150 112 110Z" fill="#a96d33"/>
<ellipse cx="42" cy="56" rx="19" ry="10" transform="rotate(24 42 56)" fill="#c98a4b"/><ellipse cx="158" cy="56" rx="19" ry="10" transform="rotate(-24 158 56)" fill="#a96d33"/><ellipse cx="43" cy="57" rx="11" ry="5" transform="rotate(24 43 57)" fill="#f0b9a0"/>
<path d="M54 74Q54 30 100 30T146 74Q146 112 100 114T54 74Z" fill="#dba15f"/><path d="M118 33Q146 42 146 74Q146 112 100 114Q132 100 118 33Z" fill="#c98a4b"/>
${h(2)||h(4)?'':'<path d="M78 36Q74 14 90 24Q94 6 104 22Q118 8 116 26Q130 20 122 38Q100 26 78 36Z" fill="#7a4a20"/>'}
<g class="jaw"><ellipse cx="100" cy="118" rx="46" ry="30" fill="#efc78f"/>${m=='happy'?'<path d="M70 120Q100 160 130 120Z" fill="#7b1530"/><path d="M80 121H120V129H80Z" fill="#fff"/><path d="M100 121V129" stroke="#c9b9a0" stroke-width="2"/>':m=='sad'?'<path d="M76 134Q100 116 124 134" fill="none" stroke="#6b3b17" stroke-width="4" stroke-linecap="round"/><path d="M108 124h14v14a7 7 0 0 1-14 0Z" fill="#ef6a8a"/>':'<path d="M74 124Q100 142 126 122" fill="none" stroke="#6b3b17" stroke-width="4" stroke-linecap="round"/>'}</g>
<ellipse cx="86" cy="103" rx="5" ry="3.5" fill="#6b3b17"/><ellipse cx="114" cy="103" rx="5" ry="3.5" fill="#6b3b17"/>
<circle cx="78" cy="68" r="14" fill="#fff"/><circle cx="122" cy="68" r="14" fill="#fff"/><circle cx="${m=='sad'?85:80}" cy="71" r="6.5" fill="#2a1608"/><circle cx="${m=='sad'?115:124}" cy="71" r="6.5" fill="#2a1608"/>
${m=='happy'?'':'<path d="M63 66A15 15 0 0 1 93 66Z" fill="#b87b3d"/><path d="M107 66A15 15 0 0 1 137 66Z" fill="#a96d33"/>'}
<path d="M64 60L56 54M70 54L65 46M136 60L144 54M130 54L135 46" stroke="#3a2010" stroke-width="3" stroke-linecap="round"/>
${h(0)?'<g transform="translate(0 '+(m=='happy'?-20:0)+')"><path d="M60 58H96V70Q94 86 78 86T60 70ZM104 58H140V70Q138 86 122 86T104 70Z" fill="#1b1b2b"/><path d="M50 58H150" stroke="#d4145f" stroke-width="6" stroke-linecap="round"/><path d="M68 64L76 64L68 74Z" fill="#fff8"/></g>':''}
${h(1)?'<path d="M100 172L68 156V190ZM100 172L132 156V190Z" fill="#d4145f"/><circle cx="100" cy="172" r="8" fill="#9c0d45"/>':''}
${h(4)?'<path d="M64 38L58 2L80 20L100 -2L120 20L142 2L136 38Q100 28 64 38Z" fill="#ffd23f"/><circle cx="100" cy="24" r="5" fill="#d4145f"/>':h(2)?'<path d="M72 38L78 4H122L128 38Q100 28 72 38Z" fill="#c21f2f"/><path d="M100 5Q130 2 134 26" fill="none" stroke="#2a1608" stroke-width="3"/><path d="M130 24H138L140 36H128Z" fill="#2a1608"/>':''}
${h(3)?'<path d="M46 74Q40 16 100 16T154 74" fill="none" stroke="#1a7f9c" stroke-width="7"/><rect x="36" y="64" width="18" height="30" rx="8" fill="#24b3d8"/><rect x="146" y="64" width="18" height="30" rx="8" fill="#24b3d8"/>':''}</svg>`}
