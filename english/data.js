// Lessons. m = choose (sentence|answer|other options;...|rule), w = write (sentence|word in brackets|accepted answers;...|rule)
// R = rule code: [hint, why]. _ marks the gap.
const T=[
{id:'ps',b:1,t:"Present simple",ar:"المضارع البسيط",
rows:[["I / We / You / They + play","الفعل كما هو في المصدر"],["He / She / It + plays","نضيف s للفعل"],["goes, watches, brushes, passes","نضيف es بعد ss, sh, ch, o, x, z"],["study → studies","حرف ساكن ثم y: نحذف y ونكتب ies"],["play → plays","حرف متحرك ثم y: نضيف s فقط"]],
tip:"حرف s يحب الوحدة: إذا كان الفاعل واحدًا جاء s ليجلس مع الفعل!",
R:{"s":["هل الفاعل شخص واحد أم أكثر؟ وماذا نضيف للفعل معه؟","الفاعل مفرد (he / she / it)، فنضيف s للفعل."],"p":["هل الفاعل واحد أم مجموعة؟ المجموعة لا تحتاج إلى إضافة.","الفاعل جمع، فيبقى الفعل في المصدر بدون s."],"we":["شخص + I يساوي أي ضمير؟ فكّري في كلمة «نحن».","My brother and I تساوي we، فيبقى الفعل في المصدر."],"es":["الفاعل مفرد، لكن انظري إلى آخر حرف في الفعل: o أو sh أو ch.","الفاعل مفرد والفعل ينتهي بـ o أو sh، فنضيف es."],"y":["الفاعل مفرد، والفعل ينتهي بـ y قبله حرف ساكن. ماذا يحدث لحرف y؟","نحوّل y إلى i ثم نضيف es."]},
m:`My aunt _ her car every weekend.|washes|wash;washing;is wash|es
The boys _ basketball in the yard after lunch.|play|plays;playing;is playing|p
Yara _ a glass of milk before bed.|drinks|drink;drinking;are drinking|s
My cousin and I _ stories on Thursday nights.|read|reads;reading;is reading|we
Dad _ dinner on Fridays.|makes|make;making;are making|s`,
w:`The baby _ when he is hungry.|cry|cries|y
Omar _ to the library after school.|go|goes|es
My friends _ in a tall building.|live|live|p
Nour _ her bag at night.|pack|packs|s
The bird _ over our house every morning.|fly|flies|y`},

{id:'af',b:1,t:"Adverbs of frequency",ar:"ظروف التكرار",
rows:[["always 100%","دائمًا"],["usually 90%, often 70%","عادةً، غالبًا"],["sometimes 50%, rarely 20%","أحيانًا، نادرًا"],["never 0%","أبدًا"],["Bees usually make honey.","الظرف قبل الفعل الأساسي"],["My room is always tidy.","الظرف بعد am / is / are / was"]],
tip:"الظرف مؤدب: يمشي قبل الفعل العادي، لكنه يقول لـ am / is / are «تفضلوا أولًا»!",
R:{"b":["هل الفعل عادي أم am / is / are؟ الظرف يسبق الفعل العادي.","الظرف يأتي قبل الفعل الأساسي."],"be":["في الجملة فعل be. من يأتي أولًا: be أم الظرف؟","الظرف يأتي بعد فعل be."],"al":["كم مرة يحدث هذا؟ ابحثي عن دليل في الجملة على 100%.","الفعل يحدث كل مرة: always أي 100%."],"nv":["اقرئي الجملة الأخرى جيدًا: هل يحدث هذا ولو مرة واحدة؟","لا يحدث أبدًا: never أي 0%."],"so":["مرة هكذا ومرة هكذا… ما الظرف الذي نسبته 50%؟","مرات تفعل ومرات لا: sometimes."],"ok":["سؤال ماكر! ربما كان الترتيب بين القوسين صحيحًا أصلًا.","الترتيب كان صحيحًا من البداية، فنكتبه كما هو!"]},
m:`Grandpa _ drinks tea after dinner. He does it every single day.|always|never;rarely;sometimes|al
This desert is very hot. It _ snows here.|never|always;usually;often|nv
Nada _ late. She comes on time every day.|is never|never is;is always;always is|be
Monkeys _ bananas.|often eat|eat often;are often;often are|b
Some days Karim walks to school, and some days he takes the bus. He _ walks.|sometimes|always;never;is always|so`,
w:`We _ our room on Saturdays.|clean usually|usually clean|b
My cat _ hungry.|always is|is always|be
The baby _ at night.|cries often|often cries|b
Our teacher _ kind to us.|is always|is always|ok
Sharks _ on land.|live never|never live|b`},

{id:'cu',b:1,t:"a / an / some / any",ar:"المعدود وغير المعدود",
rows:[["a banana","مفرد يبدأ بصوت ساكن"],["an orange","مفرد يبدأ بصوت متحرك a, e, i, o, u"],["some eggs, some rice","جمع أو غير معدود في الجملة المثبتة"],["I don’t have any milk.","any مع النفي"],["Do you have any stamps?","any مع السؤال"],["Would you like some cake?","some عند تقديم شيء أو عرضه"]],
tip:"any تظهر عندما ترى علامة ؟ أو كلمة not. وفي الجمل السعيدة المثبتة تأتي some!",
R:{"n":["هل ترين n’t أو not؟ ماذا نستخدم مع النفي؟","الجملة منفية، فنستخدم any."],"q":["انظري إلى آخر الجملة: هل هي سؤال؟","الجملة سؤال، فنستخدم any."],"o":["هذا ليس سؤالًا عاديًا، نحن نقدّم شيئًا بأدب: «هل تحب بعض…؟»","مع العرض Would you like نستخدم some."],"s":["الجملة مثبتة، والاسم جمع أو لا يُعد. ما الكلمة التي تعني «بعض»؟","جملة مثبتة مع جمع أو اسم لا يُعد: some."],"a":["شيء واحد فقط. انطقي الكلمة بعد الفراغ: هل أول صوت ساكن؟","مفرد يبدأ بصوت ساكن: a."],"an":["شيء واحد فقط. انطقي الكلمة بعد الفراغ: هل أول صوت متحرك؟","مفرد يبدأ بصوت متحرك: an."],"pl":["بعد some مع الأشياء المعدودة: هل نقول الاسم مفردًا أم جمعًا؟","بعد some يأتي المعدود جمعًا."],"ar":["الاسم بعد any جمع. هل نستخدم isn’t مع الجمع؟","الاسم جمع، فنقول aren’t."]},
m:`There is _ ant on my shoe!|an|a;some;any|an
We don't have _ bread at home.|any|a;an;some|n
Grandma put _ honey in the cake.|some|a;an;any|s
Mum bought some _ from the shop.|tomatoes|tomato;potato;carrot|pl
Is there _ cheese in the sandwich?|any|a;an;many|q`,
w:`Hady has _ new kite.|an|a|a
Would you like _ dates?|any|some|o
There _ any buses today.|isn't|aren't|ar
I ate _ ice cream cone after lunch.|a|an|an
She can't find _ crayons in the box.|some|any|n`},

{id:'pa',b:1,t:"Past simple 1",ar:"الماضي البسيط",
rows:[["visit → visited, use → used","نضيف ed أو d"],["study → studied, stop → stopped","ساكن + y تصبح ied، وبعض الأفعال نضاعف حرفها"],["go → went, see → saw, have → had","أفعال شاذة نحفظها"],["I / He / She / It was","We / You / They were"],["didn’t + go","النفي: بعد didn’t المصدر"],["Did you go?","السؤال: بعد Did المصدر"]],
tip:"did لصّ ظريف: عندما يدخل الجملة يسرق الماضي من الفعل ويعيده إلى المصدر!",
R:{"ed":["متى حدث هذا؟ الفعل منتظم، فماذا نضيف لآخره؟","حدث في الماضي والفعل منتظم: نضيف ed أو d أو ied."],"ir":["حدث في الماضي، والفعل شاذ لا يحب ed. ما تصريفه الثاني؟","فعل شاذ، نحفظ تصريفه الثاني."],"inf":["هل ترين did أو didn’t قبل الفراغ؟ إذن الفعل يرجع إلى…؟","بعد did و didn’t يأتي الفعل في المصدر."],"ws":["نحتاج فعل be في الماضي مع مفرد (أو I).","مع I والمفرد نقول was أو wasn’t."],"wr":["نحتاج فعل be في الماضي مع جمع أو you.","مع you والجمع نقول were أو weren’t."],"did":["الكلمة yesterday أو last تدل على الماضي، والفعل الأساسي في المصدر. ما المساعد؟","سؤال في الماضي بفعل عادي: نستخدم did."],"dn":["نفي في الماضي مع فعل عادي. ما المساعد؟","النفي في الماضي: didn’t ثم المصدر."]},
m:`Last night, the wind _ our tree.|broke|breaks;breaking;break|ir
Did Mum _ a cake for the party?|bake|baked;bakes;baking|inf
We _ very hungry after the match yesterday.|were|was;is;are|wr
Did he win the race? No, he _.|didn't|doesn't;wasn't;weren't|dn
The dog _ under the bed an hour ago.|was|were;is;are|ws`,
w:`I _ my grandmother last Friday.|help|helped|ed
Seif _ a letter two days ago.|write|wrote|ir
_ you hear that noise last night?|Do|did|did
They didn't _ the bus this morning.|caught|catch|inf
The baby _ all night yesterday.|cry|cried|ed`},

{id:'pr',b:1,t:"at / in / on",ar:"حروف الجر للوقت",
rows:[["at 6 a.m., at lunchtime, at night","الساعة، أوقات الوجبات، الليل"],["in the morning, in July, in summer, in 2020","أجزاء اليوم، الشهور، الفصول، السنوات"],["on Friday, on January 8th","الأيام والتواريخ"]],
tip:"at نقطة صغيرة (الساعة)، on ورقة في التقويم (اليوم)، و in صندوق كبير (شهر أو سنة)!",
R:{"t":["هل هذا وقت محدد مثل الساعة أو وقت وجبة أو الليل؟","at مع الساعة وأوقات الوجبات و night."],"i":["هل هو صندوق كبير من الوقت: شهر، فصل، سنة، أو جزء من اليوم؟","in مع الشهور والفصول والسنوات وأجزاء اليوم."],"o":["هل هذا يوم من الأسبوع أو تاريخ فيه رقم يوم؟","on مع الأيام والتواريخ."]},
m:`Our school trip is _ Tuesday.|on|in;at;under|o
The birds come back _ spring.|in|on;at;beside|i
The film starts _ 7:30 p.m.|at|on;in;behind|t
We eat soup _ dinnertime.|at|on;in;off|t
My sister was born _ 2019.|in|on;at;under|i`,
w:`I brush my teeth _ the morning.|on|in|i
The stars shine _ night.|in|at|t
School starts _ September 20th.|in|on|o
We plant seeds _ March.|at|in|i
I tidy my desk _ Thursdays.|at|on|o`},

{id:'co',b:1,t:"Comparatives",ar:"صفات المقارنة",
rows:[["cheap → cheaper than","صفة قصيرة: نضيف er"],["rare → rarer than","تنتهي بـ e: نضيف r"],["happy → happier than","ساكن + y: تصبح ier"],["big → bigger than","نضاعف الحرف الأخير"],["more / less expensive than","صفة طويلة: more أو less قبلها"],["good → better, bad → worse, many → more","صفات شاذة نحفظها"]],
tip:"الصفة القصيرة تلبس حذاء er في آخرها، والطويلة متعبة فتركب سيارة more!",
R:{"er":["الصفة قصيرة. ماذا نضيف في آخرها للمقارنة؟","صفة قصيرة: نضيف er."],"db":["صفة قصيرة تنتهي بحرف متحرك ثم ساكن. احذري في التهجئة!","نضاعف الحرف الأخير ثم نضيف er."],"y":["الصفة تنتهي بـ y قبله ساكن. ماذا يصبح y؟","نحوّل y إلى i ثم نضيف er."],"mo":["الصفة طويلة. ما الكلمة التي نضعها قبلها لتعني «أكثر»؟","صفة طويلة: more قبل الصفة."],"le":["فكّري في المعنى: هل هو أكثر أم أقل؟ وأين تقف الكلمة من الصفة؟","المعنى «أقل»: less قبل الصفة."],"g":["good صفة شاذة، لا نقول gooder!","good تصبح better."],"bd":["bad صفة شاذة، لا نقول badder!","bad تصبح worse."],"th":["ما الكلمة التي تعني «من» في المقارنة؟ انتبهي لحرف a.","في المقارنة نقول than، أما then فتعني «ثم»."],"mn":["many عندما نقارن تصبح كلمة واحدة شاذة تعني «أكثر».","many تصبح more."]},
m:`An elephant is _ than a mouse.|heavier|heavy;heavyer;more heavy|y
A lemon is _ than a peach.|smaller|small;more small;smallest|er
My soup is hotter _ yours.|than|then;that;the|th`,
w:`The sun is _ than the moon.|hot|hotter|db
A plane is _ than a train.|fast|faster|er
This puzzle is _ than that one.|difficult|more difficult;less difficult|mo
My drawing today is _ than yesterday's. I am so proud!|good|better|g
My cold is _ today than yesterday. I need a doctor.|bad|worse|bd
Snails are _ dangerous than lions.|more|less|le
I have _ marbles than you.|many|more|mn`},

{id:'rp',b:2,t:"who / which / where",ar:"ضمائر الوصل",
rows:[["a neighbour who has three dogs","who للأشخاص"],["a cake which has cherries","which للأشياء والحيوانات"],["the beach where we swim","where للأماكن"]],
tip:"انظري إلى الكلمة قبل الفراغ: إنسان؟ who. شيء أو حيوان؟ which. مكان يحدث فيه شيء؟ where.",
R:{"h":["من نصف هنا؟ هل الكلمة قبل الفراغ إنسان؟","الكلمة قبل الفراغ شخص: who."],"w":["هل الكلمة قبل الفراغ شيء أو حيوان؟","شيء أو حيوان: which."],"r":["هل هذا مكان يحدث فيه شيء؟","مكان يحدث فيه الفعل: where."]},
m:`The boy _ sits next to me is funny.|who|which;where;when|h
I lost the pen _ writes in gold.|which|who;where;when|w
This is the shop _ we buy bread.|where|who;which;when|r
The dentist _ checked my teeth was gentle.|who|which;where;when|h
We watched a turtle _ walked very slowly.|which|who;where;when|w
That is the garden _ we planted roses.|where|who;which;when|r
I know a girl _ can speak Turkish.|who|which;where;when|h
She wore a hat _ was too big for her.|which|who;where;when|w
The kitchen is the room _ we cook.|where|who;which;when|r
The farmer _ sells eggs lives near us.|who|which;where;when|h`,
w:``},

{id:'lw',b:2,t:"and / but / because / so",ar:"أدوات الربط",
rows:[["pens and pencils","and للإضافة: فكرتان متشابهتان"],["The shoes are nice, but they are small.","but للتضاد: فكرتان مختلفتان"],["I laughed because it was funny.","because يأتي بعدها السبب"],["I was late, so I ran.","so يأتي بعدها النتيجة"]],
tip:"اسألي نفسك: «لماذا؟» يعني because، و«وماذا حدث بعدها؟» يعني so.",
R:{"a":["هل الفكرتان متشابهتان ونضيف واحدة إلى الأخرى؟","إضافة فكرة مشابهة: and."],"b":["هل الجزء الثاني عكس ما توقعناه؟","فكرتان متضادتان: but."],"c":["الجزء الثاني يجيب عن سؤال «لماذا؟»","بعد الفراغ يأتي السبب: because."],"s":["ماذا حدث بسبب الجزء الأول؟ الجزء الثاني نتيجة.","بعد الفراغ تأتي النتيجة: so."]},
m:`I bought a ruler _ an eraser.|and|but;so;because|a
The room was dark, _ I turned on the light.|so|but;and;because|s
The puppy is tiny, _ it barks very loudly.|but|so;because;and|b
She took her coat _ it was cold outside.|because|so;but;and|c
My tooth hurt, _ I went to the dentist.|so|but;because;and|s
I called you three times, _ you didn't answer.|but|so;because;and|b
He is laughing _ the clown fell down.|because|so;but;and|c
My mum speaks Arabic _ French.|and|so;because;but|a
We missed the bus, _ we walked home.|so|because;but;and|s
I can't play now _ I have an exam tomorrow.|because|so;but;and|c`,
w:``},

{id:'mv',b:2,t:"will / can / might / must",ar:"الأفعال الناقصة",
rows:[["I will call you tonight.","will للمستقبل المؤكد"],["Ducks can swim.","can للقدرة: يستطيع"],["We might be late.","might للاحتمال: ربما"],["You must stop at a red light.","must للضرورة: يجب"],["must stop","بعدها المصدر بدون to"]],
tip:"might شخص متردد يقول دائمًا «ربما»، و must مثل ماما: «يجب يعني يجب»!",
R:{"mu":["هل هذا قانون أو شيء ضروري؟","شيء ضروري وواجب: must."],"ca":["هل نتحدث عن شيء يستطيعون فعله؟","قدرة: can."],"cn":["هل يستطيعون فعل هذا أم لا يستطيعون؟","لا يستطيعون: can’t."],"mi":["المتحدث غير متأكد. أي كلمة تعني «ربما»؟","احتمال غير مؤكد: might."],"wi":["كلام عن المستقبل، وهو أكيد أو وعد.","مستقبل مؤكد أو وعد: will."],"mn":["هل هذا الفعل آمن أم ممنوع؟","شيء ممنوع: must not."]},
m:`You _ wear a seat belt in the car. It is the law.|must|can't;won't;might|mu
A cheetah _ run very fast.|can|must;can't;might not|ca
I don't know yet. I _ have pizza or pasta.|might|must;can't;won't|mi
I promise I _ bring your book tomorrow.|will|can't;might not;must not|wi
Dogs _ climb trees like cats.|can't|must;will;might|cn
You _ touch the hot oven. It is dangerous.|must not|can;will;might|mn
Knock, knock! Who is it? I am not sure, it _ be Grandma.|might|can't;won't;must not|mi
My little brother is only one month old. He _ walk.|can't|can;must;will|cn
We _ fly to London next Monday. We have the tickets.|will|can't;must not;won't|wi
Salma _ count to 100 in English. She learned it last year.|can|can't;must not;won't|ca`,
w:``},

{id:'pb',b:2,t:"Past simple 2",ar:"الماضي البسيط (تدريب أكثر)",
rows:[["We painted the wall last month.","الفعل في التصريف الثاني"],["They didn’t sleep.","النفي: didn’t + المصدر"],["Did you see the rainbow?","السؤال: Did + الفاعل + المصدر"],["yesterday, last week, ago, in 2010","كلمات تدل على الماضي"]],
tip:"إذا رأيت yesterday أو last أو ago فاركبي آلة الزمن وارجعي إلى الماضي!",
R:{"ed":["ابحثي عن كلمة الوقت: هذا ماضٍ، والفعل منتظم.","ماضٍ بفعل منتظم: ينتهي بـ ed."],"ir":["هذا الدرس عن الماضي، والفعل شاذ. ما تصريفه الثاني؟","فعل شاذ في التصريف الثاني."],"did":["سؤال في الماضي بفعل عادي. ما المساعد؟","سؤال في الماضي: did."],"dn":["نفي في الماضي، والفعل بعده في المصدر.","نفي في الماضي: didn’t."],"ws":["فعل be في الماضي مع مفرد.","مع المفرد: was."],"wr":["فعل be في الماضي مع جمع.","مع الجمع: were."]},
m:`We _ our old bikes last weekend.|cleaned|cleans;cleaning;clean|ed
Mum _ a red scarf yesterday.|wore|wears;wearing;wear|ir
He _ finish his soup last night.|didn't|doesn't;isn't;don't|dn
_ they win the match last Sunday?|Did|Do;Does;Are|did
The rain _ two hours ago.|stopped|stops;stopping;stop|ed
I _ my keys in the park yesterday.|lost|loses;losing;lose|ir
The lights _ off last night.|were|was;are;is|wr
My first teacher _ from Aswan. I still miss her.|was|were;are;be|ws
What _ you eat for breakfast yesterday?|did|do;does;are|did
The thief _ away last night.|ran|runs;running;run|ir`,
w:``},

{id:'pp',b:2,t:"Present perfect",ar:"المضارع التام",
rows:[["I / You / We / They have + P.P.","have مع الجمع و I و you"],["He / She / It has + P.P.","has مع المفرد"],["ever, never, just, already, yet","كلمات تدل عليه"],["for 5 years","for + مدة"],["since 2015","since + نقطة بداية"]],
tip:"for = فترة، و since = Start. وبعد have أو has يأتي التصريف الثالث دائمًا.",
R:{"hv":["الفاعل I أو you أو جمع: have أم has؟","مع I / you / we / they نقول have."],"hs":["الفاعل مفرد (she): have أم has؟","مع he / she / it نقول has."],"p3":["قبل الفراغ have أو has، فأي تصريف نحتاج؟","بعد have أو has يأتي التصريف الثالث."],"ju":["ثلاث كلمات منها للماضي البسيط. أي كلمة تعني «للتو»؟","just تعني «للتو» وتأتي مع المضارع التام."],"nv":["ثلاث كلمات منها للماضي البسيط. أي كلمة تعني «أبدًا»؟","never تأتي مع المضارع التام."],"fo":["هل تستطيعين عدّها؟ هذه مدة أم نقطة بداية؟","مدة من الزمن: for."],"si":["هل هذه مدة أم نقطة بداية؟","نقطة بداية: since."]},
m:`I _ broken my pencil.|have|has;having;am|hv
Dad _ just washed the car.|has|have;is;having|hs
_ you ever ridden a camel?|Have|Has;Do;Did|hv
We have _ all the cookies!|eaten|ate;eat;eating|p3
She hasn't _ her homework yet.|done|did;do;does|p3
I have _ seen a real shark in my life.|never|yesterday;ago;last week|nv
Hassan has been ill _ three days.|for|since;ago;from|fo
We have had this cat _ last summer.|since|for;ago;from|si
The bus has _ left! We are too late.|just|yesterday;ago;last night|ju
I have known my best friend _ I was four.|since|for;ago;from|si`,
w:``},

{id:'c1',b:2,t:"First conditional",ar:"الحالة الشرطية الأولى",
rows:[["If + present simple, will + inf.","شيء ممكن أن يحدث"],["If you run, you will catch the bus.","نضع فاصلة إذا بدأنا بـ If"],["She will cry if you shout.","بدون فاصلة إذا جاءت if في الوسط"]],
tip:"if و will لا يحبان الجلوس في نصف واحد: بجانب if مضارع، و will في النصف الآخر!",
R:{"w":["أنت في النصف الذي ليس فيه if. ماذا يأتي هنا؟","النصف البعيد عن if يأخذ will + المصدر."],"p":["أنت بجانب if مباشرة. هل يأتي هنا will أم المضارع؟","بعد if يأتي المضارع البسيط."],"ps":["أنت بجانب if، والفاعل مفرد. لا تنسي ما يحتاجه المضارع مع المفرد!","بعد if مضارع بسيط، ومع المفرد s أو es أو is."]},
m:`If you eat too much candy, your tooth _.|will hurt|hurting;hurted;hurts not|w
If Ziad _ early, he will see the sunrise.|wakes up|will wake up;woke up;waking up|ps
We will play outside if it _ sunny.|is|will be;was;being|ps
If I save my money, I _ a new game.|will buy|bought;buying;buys|w
If you _ the plant, it will grow.|water|will water;watered;watering|p
Mum will be angry if we _ the vase.|break|will break;broke;breaking|p
If she feels sick, she _ to the doctor.|will go|went;going;go|w
I will lend you my pen if you _ it.|need|will need;needed;needing|p
If the cat _ the fish, Grandma will shout.|steals|will steal;stole;stealing|ps
You _ cold if you forget your jacket.|will be|were;being;is|w`,
w:``},

{id:'c2',b:2,t:"Second conditional",ar:"الحالة الشرطية الثانية",
rows:[["If + past simple, would + inf.","شيء خيالي أو مستحيل"],["If I were a cat, I would sleep all day.","were مع كل الضمائر"],["If dogs wore shoes, we would laugh.","would في النصف الآخر"]],
tip:"هذه حالة الأحلام: لو كنت طائرًا… لو كنت غنية… بعد if ماضٍ، وفي الحلم would!",
R:{"w":["أنت في النصف الذي ليس فيه if. ما صديقة will في عالم الخيال؟","النصف البعيد عن if يأخذ would + المصدر."],"p":["أنت بجانب if في جملة خيالية. أي زمن نستخدم؟","بعد if يأتي الماضي البسيط."],"we":["فعل be بعد if الخيالية له شكل واحد مع كل الضمائر.","بعد if الخيالية نقول were مع كل الضمائر."]},
m:`If I had wings, I _ to school.|would fly|will fly;flying;flew|w
If I _ invisible, I would play tricks.|were|am;will be;being|we
If fish _ on land, they would need shoes!|walked|walk;will walk;walking|p
He would sleep all day if he _ a panda.|were|is;will be;being|we
If it rained chocolate, we _ umbrellas!|wouldn't use|won't use;don't use;not using|w
If I _ a magic lamp, I would make three wishes.|found|find;will find;finding|p
If my cat could cook, it _ fish every day.|would make|will make;making;makes|w
I would buy a castle if I _ a million pounds.|had|have;will have;having|p
If we _ a robot, it would clean the house.|owned|own;will own;owning|p
If you were the teacher, what _ you do?|would|will;are;did|w`,
w:``},

{id:'rs',b:2,t:"Reported speech",ar:"الكلام غير المباشر",
rows:[["like → liked","المضارع يصبح ماضيًا"],["am / is → was, are → were","فعل be يرجع للماضي"],["will → would, can → could","الأفعال الناقصة ترجع أيضًا"],["I → he / she, my → his / her","الضمائر تتغير"],["She said (that)…, She told us (that)…","بعد told يأتي شخص، وبعد said لا يأتي شخص مباشرة"]],
tip:"عندما تنقلين كلام شخص، ارجعي بالفعل خطوة إلى الخلف… مثل جمل يرى قطة!",
R:{"v":["انظري إلى الفعل داخل علامات التنصيص، ثم ارجعي به خطوة إلى الماضي.","المضارع البسيط يصبح ماضيًا بسيطًا."],"ws":["am داخل علامات التنصيص. ما ماضيها مع المفرد؟","am / is تصبح was."],"wr":["are داخل علامات التنصيص. ما ماضيها؟","are تصبح were."],"c":["can ترجع خطوة إلى الخلف فتصبح…؟","can تصبح could."],"w":["will ترجع خطوة إلى الخلف فتصبح…؟","will تصبح would."],"sd":["هل يوجد شخص (me / him) بعد الفراغ مباشرة؟ لا.","لا يوجد مفعول بعد الفراغ: said."],"to":["انظري بعد الفراغ: توجد كلمة me!","بعد الفراغ شخص (me): told."],"dn":["don’t في المضارع. ما شكلها في الماضي؟","don’t تصبح didn’t."]},
m:`"I love mangoes," said Hala. Hala said she _ mangoes.|loved|loves;loving;will love|v
"I am hungry," said Tamer. Tamer said he _ hungry.|was|is;were;are|ws
"We are lost," they said. They said they _ lost.|were|are;was;is|wr
"I can whistle," said Farida. Farida said she _ whistle.|could|can;will;would|c
"I will clean the board," said Hady. Hady said he _ clean the board.|would|will;can;could|w
"I don't eat onions," said Salma. Salma said she _ eat onions.|didn't|don't;doesn't;wasn't|dn
Grandma _ us that dinner was ready.|told|said;say;says|to
Yesterday Karim _ that he was busy.|said|told;say;tell|sd
"We live near the sea," they said. They said they _ near the sea.|lived|live;lives;living|v
"I need a pencil," said Omar. Omar said he _ a pencil.|needed|needs;needing;need|v`,
w:``},

{id:'qt',b:2,t:"Question tags",ar:"الأسئلة المذيلة",
rows:[["Your cat can jump, can’t it?","جملة مثبتة: الذيل منفي"],["She isn’t angry, is she?","جملة منفية: الذيل مثبت"],["You play chess, don’t you?","لا يوجد مساعد: do / does / did"],["Let’s eat, shall we?","Let’s لها ذيل خاص"]],
tip:"الذيل يحب العناد: الجملة تقول نعم فيقول لا، والجملة تقول لا فيقول نعم!",
R:{"d":["الجملة مثبتة، والفعل عادي بدون مساعد. ما المساعد للجمع؟ وهل الذيل منفي؟","فعل عادي مع you / they: الذيل don’t."],"pos":["الجملة فيها n’t، إذن الذيل عكسها. خذي نفس المساعد بدون n’t.","الجملة منفية، فالذيل مثبت بنفس المساعد."],"neg":["ابحثي عن المساعد في الجملة. الجملة مثبتة، فماذا نضيف إليه في الذيل؟","الجملة مثبتة، فالذيل منفي بنفس المساعد."],"sh":["Let’s حالة خاصة، لها ذيل واحد نحفظه.","مع Let’s نقول دائمًا shall we."]},
m:`You like ice cream, _ you?|don't|do;doesn't;aren't|d
Your brother is tall, _ he?|isn't|is;doesn't;aren't|neg
They won't be late, _ they?|will|won't;do;are|pos
You can ride a bike, _ you?|can't|can;don't;aren't|neg
Let's make a sandwich, _?|shall we|will you;don't we;do we|sh
She doesn't eat meat, _ she?|does|doesn't;is;do|pos
Cats drink milk, _ they?|don't|do;doesn't;aren't|d
The shops were closed, _ they?|weren't|were;didn't;aren't|neg
Your parents aren't angry, _ they?|are|aren't;do;is|pos
We will win, _ we?|won't|will;don't;aren't|neg`,
w:``}
];
