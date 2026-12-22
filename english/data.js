// Lessons. m = choose (sentence|answer|other options;...|rule), w = write (sentence|word in brackets|accepted answers;...|rule)
// R = rule code: [hint, why]. _ marks the gap.
const SUBJECT={id:'english',title:'اللغة الإنجليزية',topic:'القواعد',lang:'en',dir:'ltr',voice:'en-US',
intro:'أنا فصيح، الجمل الوحيد الذي يفهم القواعد الإنجليزية… تقريبًا!',
ask:{m:'اختاري الإجابة الصحيحة',w:'اكتبي الشكل الصحيح للكلمة بين القوسين'},
parts:['الجزء الأول','الجزء الثاني'],
lessons:[
{id:'ps',badge:'-s',b:1,t:"Present simple",ar:"المضارع البسيط",
rows:[["I / We / You / They + play","الفعل كما هو في المصدر"],["He / She / It + plays","نضيف s للفعل"],["goes, watches, brushes, passes","نضيف es بعد ss, sh, ch, o, x, z"],["study → studies","حرف ساكن ثم y: نحذف y ونكتب ies"],["play → plays","حرف متحرك ثم y: نضيف s فقط"]],
tip:"حرف s يحب الوحدة: إذا كان الفاعل واحدًا جاء s ليجلس مع الفعل!",
R:{"s":["هل الفاعل شخص واحد أم أكثر؟ وماذا نضيف للفعل معه؟","الفاعل مفرد (he / she / it)، فنضيف s للفعل."],"p":["هل الفاعل واحد أم مجموعة؟ المجموعة لا تحتاج إلى إضافة.","الفاعل جمع، فيبقى الفعل في المصدر بدون s."],"we":["شخص + I يساوي أي ضمير؟ فكّري في كلمة «نحن».","My brother and I تساوي we، فيبقى الفعل في المصدر."],"es":["الفاعل مفرد، لكن انظري إلى آخر حرف في الفعل: o أو sh أو ch.","الفاعل مفرد والفعل ينتهي بـ o أو sh، فنضيف es."],"y":["الفاعل مفرد، والفعل ينتهي بـ y قبله حرف ساكن. ماذا يحدث لحرف y؟","نحوّل y إلى i ثم نضيف es."]},
m:`My aunt _ her car every weekend.|washes|wash;washing;is wash|es
The boys _ basketball in the yard after lunch.|play|plays;playing;is playing|p
Yara _ a glass of milk before bed.|drinks|drink;drinking;are drinking|s
My cousin and I _ stories on Thursday nights.|read|reads;reading;is reading|we
Dad _ dinner on Fridays.|makes|make;making;are making|s
Sarah _ some exercises in the garden.|does|do;doing;am doing|es
For breakfast, Sara _ orange juice.|drinks|drink;drunk;drinking|s
We _ our mother in the kitchen.|help|helps;helping;is helping|p
In the afternoon, they _ their homework.|do|doing;done;does|p
She _ to bed at 10:10 p.m.|goes|go;going;gone|es
Some children _ sports after school.|play|playing;plays;is playing|p
My brother and I _ TV in the evening.|watch|watches;watching;is watching|we
She _ her teeth every day.|brushes|brush;is brushing;brushed|es
The girl _ healthy food every day.|eats|eating;eat;is eating|s`,
w:`The baby _ when he is hungry.|cry|cries|y
Omar _ to the library after school.|go|goes|es
My friends _ in a tall building.|live|live|p
Nour _ her bag at night.|pack|packs|s
The bird _ over our house every morning.|fly|flies|y
Sami _ vitamins every morning.|take|takes|s
My brother and I _ TV in the evening.|watch|watch|we
My sister _ English every day.|study|studies|y
The nurse _ sick people.|help|helps|s
We _ sports after school.|play|play|p
Ali _ healthy food every day.|eat|eats|s
Sarah _ a hat every day.|wear|wears|s`},

{id:'af',badge:'100%',b:1,t:"Adverbs of frequency",ar:"ظروف التكرار",
rows:[["always 100%","دائمًا"],["usually 90%, often 70%","عادةً، غالبًا"],["sometimes 50%, rarely 20%","أحيانًا، نادرًا"],["never 0%","أبدًا"],["Bees usually make honey.","الظرف قبل الفعل الأساسي"],["My room is always tidy.","الظرف بعد am / is / are / was"]],
tip:"الظرف مؤدب: يمشي قبل الفعل العادي، لكنه يقول لـ am / is / are «تفضلوا أولًا»!",
R:{"b":["هل الفعل عادي أم am / is / are؟ الظرف يسبق الفعل العادي.","الظرف يأتي قبل الفعل الأساسي."],"be":["في الجملة فعل be. من يأتي أولًا: be أم الظرف؟","الظرف يأتي بعد فعل be."],"al":["كم مرة يحدث هذا؟ ابحثي عن دليل في الجملة على 100%.","الفعل يحدث كل مرة: always أي 100%."],"nv":["اقرئي الجملة الأخرى جيدًا: هل يحدث هذا ولو مرة واحدة؟","لا يحدث أبدًا: never أي 0%."],"so":["مرة هكذا ومرة هكذا… ما الظرف الذي نسبته 50%؟","مرات تفعل ومرات لا: sometimes."],"ra":["هو عادةً يلعب ليلًا، فكم مرة يلعب صباحًا؟ وتذكّري: الظرف قبل الفعل.","rarely أي نادرًا، ويأتي قبل الفعل."],"ok":["سؤال ماكر! ربما كان الترتيب بين القوسين صحيحًا أصلًا.","الترتيب كان صحيحًا من البداية، فنكتبه كما هو!"]},
m:`Grandpa _ drinks tea after dinner. He does it every single day.|always|never;rarely;sometimes|al
This desert is very hot. It _ snows here.|never|always;usually;often|nv
Nada _ late. She comes on time every day.|is never|never is;is always;always is|be
Monkeys _ bananas.|often eat|eat often;are often;often are|b
Some days Karim walks to school, and some days he takes the bus. He _ walks.|sometimes|always;never;is always|so
Camels _ store water in their bodies and never get thirsty.|always|never;rarely;sometimes|al
I _ happy to help you.|am always|always am;never am;sometimes am|be
My sister _ goes to school on Fridays. The school is closed.|never|sometimes;often;always|nv
Hana _ eats healthy snacks, and other times she eats chips and sweets.|sometimes|never;always;is always|so
Amgad _ football in the morning. He usually plays at night.|rarely plays|never plays;always plays;plays rarely|ra
Snakes _ small animals like mice.|often eat|eat never;eat rarely;eat always|b
She _ goes to the gym. She exercises there every day.|always|usually;never;often|al
Lions eat only meat. They _ eat grass.|never|usually;always;sometimes|nv
Lizards _ dangerous. Some of them are safe.|are sometimes|sometimes are;never are;are never|be
Desert animals _ food in the dry sand.|rarely find|find rarely;are rarely;rarely are|b
Tarek _ rides a bike. He can't ride it.|never|always;sometimes;often|nv
They _ late for school. They always arrive early.|are never|never are;always are;are always|be
I don't go to the club. I _ go there.|never|always;usually;often|nv
Adam _ helpful at home. He helps his mom and dad.|is usually|usually is;never is;is never|be
Big fish _ smaller fish.|often eat|eat often;are often;often are|b
We _ go to the beach in winter because it is cold.|never|always;usually;often|nv
Owls are active at night. They _ for food then.|usually hunt|hunt usually;never hunt;hunt never|b`,
w:`We _ our room on Saturdays.|clean usually|usually clean|b
My cat _ hungry.|always is|is always|be
The baby _ at night.|cries often|often cries|b
Our teacher _ kind to us.|is always|is always|ok
Sharks _ on land.|live never|never live|b
Desert animals _ food.|find rarely|rarely find|b
Tarek _ rides a bike. He can't ride it.|always|never|nv
Snakes _ kind. They can be dangerous sometimes.|always aren't|aren't always|be
They _ late for school.|never are|are never|be
I don't go to the club. I _ go there.|always|never|nv
Adam _ helpful at home. He helps his mom and dad.|usually is|is usually|be
Big fish _ smaller fish.|eat often|often eat|b
Food and water _ hard to find in the desert.|often are|are often|be
I _ to the park with my family on Sundays.|go sometimes|sometimes go|b
Some birds _ near the water to find food.|fly often|often fly|b
They _ busy working on the new project.|usually are|are usually|be
The Nile River _ important for Egypt.|always is|is always|be
Crocodiles _ larger animals.|hunt sometimes|sometimes hunt|b
Owls _ out at night to find food.|come usually|usually come|b
Camels _ thirsty because they store water.|rarely are|are rarely|be
Water weeds _ in shallow rivers.|often grow|often grow|ok
Tom _ selfish before he realized his mistake.|was always|was always|ok
The boy _ the tree when he grew up.|visited never|never visited|b
Koshari _ served with delicious red sauce.|usually is|is usually|be
We _ crispy onions on top of Koshari.|put always|always put|b
Lizards _ under rocks to stay cool.|hide often|often hide|b
Strong trees _ sweet fruit.|have sometimes|sometimes have|b
Nature _ in perfect balance.|is always|is always|ok
My friends _ healthy food.|eat rarely|rarely eat|b
Insects _ around colorful flowers.|fly usually|usually fly|b
The sun _ brightly in the desert.|shines always|always shines|b
Spices _ a strong flavor to Egyptian food.|give often|often give|b
Children _ crowns from tree leaves.|make sometimes|sometimes make|b
Small fish _ scary to humans.|are never|are never|ok`},

{id:'cu',badge:'a/an',b:1,t:"a / an / some / any",ar:"المعدود وغير المعدود",
rows:[["a banana","مفرد يبدأ بصوت ساكن"],["an orange","مفرد يبدأ بصوت متحرك a, e, i, o, u"],["some eggs, some rice","جمع أو غير معدود في الجملة المثبتة"],["I don’t have any milk.","any مع النفي"],["Do you have any stamps?","any مع السؤال"],["Would you like some cake?","some عند تقديم شيء أو عرضه"]],
tip:"any تظهر عندما ترى علامة ؟ أو كلمة not. وفي الجمل السعيدة المثبتة تأتي some!",
R:{"n":["هل ترين n’t أو not؟ ماذا نستخدم مع النفي؟","الجملة منفية، فنستخدم any."],"q":["انظري إلى آخر الجملة: هل هي سؤال؟","الجملة سؤال، فنستخدم any."],"o":["هذا ليس سؤالًا عاديًا، نحن نقدّم شيئًا بأدب: «هل تحب بعض…؟»","مع العرض Would you like نستخدم some."],"s":["الجملة مثبتة، والاسم جمع أو لا يُعد. ما الكلمة التي تعني «بعض»؟","جملة مثبتة مع جمع أو اسم لا يُعد: some."],"a":["شيء واحد فقط. انطقي الكلمة بعد الفراغ: هل أول صوت ساكن؟","مفرد يبدأ بصوت ساكن: a."],"an":["شيء واحد فقط. انطقي الكلمة بعد الفراغ: هل أول صوت متحرك؟","مفرد يبدأ بصوت متحرك: an."],"pl":["بعد some مع الأشياء المعدودة: هل نقول الاسم مفردًا أم جمعًا؟","بعد some يأتي المعدود جمعًا."],"ar":["الاسم بعد any جمع. هل نستخدم isn’t مع الجمع؟","الاسم جمع، فنقول aren’t."],"v1":["ما العادة غير الصحية: طبخ الطعام السريع أم تناوله كل يوم؟","Eating تعني تناول، وهذه هي العادة غير الصحية."],"v2":["ماذا تفعل أمك في الصباح الباكر وأنت نائمة؟","wake up تعني يوقظ."]},
m:`There is _ ant on my shoe!|an|a;some;any|an
We don't have _ bread at home.|any|a;an;some|n
Grandma put _ honey in the cake.|some|a;an;any|s
Mum bought some _ from the shop.|tomatoes|tomato;potato;carrot|pl
Is there _ cheese in the sandwich?|any|a;an;many|q
My father didn't buy _ fried food.|any|a;an;some|n
I have _ rice for lunch.|some|a;an;any|s
Hana found some _ in the kitchen.|oranges|orange;apple;grape|pl
Are there _ keys on the table?|any|some;a;an|q
I saw _ elephant in the zoo.|an|a;some;any|an
I don't have _ pencils in my bag.|any|some;a;an|n
Do you have _ soda?|any|an;in;a|q
Is there _ orange juice left in the fridge?|any|a;an;some|q
She bought _ bottle of water.|a|an;some;any|a
Omar will buy _ apples for the picnic.|some|a;any;an|s
Are there _ eggs in the fridge?|any|some;an;a|q
I like to drink _ tea.|some|a;any;an|s
We need _ eggs to make the cake.|some|a;an;any|s
They don't have _ rice in the kitchen.|any|an;a;some|n
_ fast food every day is an unhealthy habit.|Eating|Baking;Frying;Grilling|v1
My mother _ me up early every day.|wakes|makes;gives;drives|v2`,
w:`Hady has _ new kite.|an|a|a
Would you like _ dates?|any|some|o
There _ any buses today.|isn't|aren't|ar
I ate _ ice cream cone after lunch.|a|an|an
She can't find _ crayons in the box.|some|any|n
Omar will buy _ apples for the picnic.|any|some|s
Would you like _ orange juice?|any|some|o
I have _ water, I'm thirsty.|any|some|s
There is _ milk in the fridge.|a|some|s
There _ any chairs left.|isn't|aren't|ar
Did you see _ boys?|some|any|q
There isn't _ sugar in my tea.|some|any|n
I don't have _ sugar.|some|any|n
We saw _ beautiful flowers.|any|some|s
I would like _ orange juice.|an|some|s
Does she have _ glasses?|some|any|q
I eat _ banana every day.|some|a|a
She eats _ egg in the morning.|some|an|an
She drank _ water.|any|some|s
There aren't _ books.|some|any|n
Can I have _ glass of water?|an|a|a
Yasser needs _ umbrella.|a|an|an
She didn't find _ lemons at the market.|a|any|n
They saw _ octopus under the sea.|a|an|an
Do you have _ homework today?|an|any|q
There are _ trees in the garden.|any|some|s
We don't need _ apples.|some|any|n
Is there _ sugar in the tea?|some|any|q
The boy has _ bike.|an|a|a
We need _ games for the party.|any|some|s
Are there _ pens?|some|any|q
There are _ eggs in the kitchen.|any|some|s`},

{id:'pa',badge:'-ed',b:1,t:"Past simple 1",ar:"الماضي البسيط",
rows:[["visit → visited, use → used","نضيف ed أو d"],["study → studied, stop → stopped","ساكن + y تصبح ied، وبعض الأفعال نضاعف حرفها"],["go → went, see → saw, have → had","أفعال شاذة نحفظها"],["I / He / She / It was","We / You / They were"],["didn’t + go","النفي: بعد didn’t المصدر"],["Did you go?","السؤال: بعد Did المصدر"]],
tip:"did لصّ ظريف: عندما يدخل الجملة يسرق الماضي من الفعل ويعيده إلى المصدر!",
R:{"ed":["متى حدث هذا؟ الفعل منتظم، فماذا نضيف لآخره؟","حدث في الماضي والفعل منتظم: نضيف ed أو d أو ied."],"ir":["حدث في الماضي، والفعل شاذ لا يحب ed. ما تصريفه الثاني؟","فعل شاذ، نحفظ تصريفه الثاني."],"inf":["هل ترين did أو didn’t قبل الفراغ؟ إذن الفعل يرجع إلى…؟","بعد did و didn’t يأتي الفعل في المصدر."],"ws":["نحتاج فعل be في الماضي مع مفرد (أو I).","مع I والمفرد نقول was أو wasn’t."],"wr":["نحتاج فعل be في الماضي مع جمع أو you.","مع you والجمع نقول were أو weren’t."],"did":["الكلمة yesterday أو last تدل على الماضي، والفعل الأساسي في المصدر. ما المساعد؟","سؤال في الماضي بفعل عادي: نستخدم did."],"dn":["نفي في الماضي مع فعل عادي. ما المساعد؟","النفي في الماضي: didn’t ثم المصدر."]},
m:`Last night, the wind _ our tree.|broke|breaks;breaking;break|ir
Did Mum _ a cake for the party?|bake|baked;bakes;baking|inf
We _ very hungry after the match yesterday.|were|was;is;are|wr
Did he win the race? No, he _.|didn't|doesn't;wasn't;weren't|dn
The dog _ under the bed an hour ago.|was|were;is;are|ws
In the past, they _ water from the flood by building basins.|controlled|controls;controlling;control|ed
They _ the movie was funny, but it was boring.|thought|thinks;think;thinking|ir
Did you _ the internet to do your homework?|use|used;using;uses|inf
The Ancient Egyptians didn't _ modern tools to help them.|have|has;having;had|inf
Why _ you late yesterday?|were|was;is;are|wr
I saw on the news that there _ a terrible accident in the city center.|was|is;were;are|ws
Did she call you yesterday? No, she _.|didn't|doesn't;weren't;wasn't|dn
There _ any storms in our country last winter.|weren't|didn't;wasn't;isn't|wr
My friends _ happy and pleased in my birthday party last week.|were|did;are;have|wr
My mother didn't _ to the market yesterday.|go|went;goes;going|inf
Three months ago, they _ a new school in my city.|built|building;builds;build|ir
Yesterday, they went to the café and _ fresh juice.|drank|drinks;drink;drinking|ir`,
w:`I _ my grandmother last Friday.|help|helped|ed
Seif _ a letter two days ago.|write|wrote|ir
_ you hear that noise last night?|Do|did|did
They didn't _ the bus this morning.|caught|catch|inf
The baby _ all night yesterday.|cry|cried|ed
They _ the zoo last weekend.|visit|visited|ed
She _ sad because she lost her keys.|am|was|ws
_ there a lot of cars in your town in the past?|Was|were|wr
What _ you do yesterday?|do|did|did
_ the teacher give us homework last Monday?|Do|did|did
Why didn't you _ to school yesterday?|went|go|inf
The Ancient Egyptians _ modern machines to help them.|not have|didn't have|dn
How _ she go to the club yesterday?|does|did|did
We _ a nice animal yesterday.|see|saw|ir
I _ study English last night.|don't|didn't|dn
I _ so excited about my trip two days ago.|am|was|ws
_ you visit the library yesterday?|Do|did|did
I _ worried about my brother two hours ago.|am|was|ws
Where did Laila _ on her holiday?|went|go|inf
They _ a lot of photos on their trip last week.|take|took|ir
Were you at home yesterday? No, I _.|weren't|wasn't|ws
Three months ago, we _ to a new house.|move|moved|ed
_ your teacher explain the new lesson yesterday?|Is|did|did
My sister _ for the exams last week.|studying|studied|ed`},

{id:'pr',badge:'at',b:1,t:"at / in / on",ar:"حروف الجر للوقت",
rows:[["at 6 a.m., at lunchtime, at night","الساعة، أوقات الوجبات، الليل"],["in the morning, in July, in summer, in 2020","أجزاء اليوم، الشهور، الفصول، السنوات"],["on Friday, on January 8th","الأيام والتواريخ"]],
tip:"at نقطة صغيرة (الساعة)، on ورقة في التقويم (اليوم)، و in صندوق كبير (شهر أو سنة)!",
R:{"t":["هل هذا وقت محدد مثل الساعة أو وقت وجبة أو الليل؟","at مع الساعة وأوقات الوجبات و night."],"i":["هل هو صندوق كبير من الوقت: شهر، فصل، سنة، أو جزء من اليوم؟","in مع الشهور والفصول والسنوات وأجزاء اليوم."],"o":["هل هذا يوم من الأسبوع أو تاريخ فيه رقم يوم؟","on مع الأيام والتواريخ."]},
m:`Our school trip is _ Tuesday.|on|in;at;under|o
The birds come back _ spring.|in|on;at;beside|i
The film starts _ 7:30 p.m.|at|on;in;behind|t
We eat soup _ dinnertime.|at|on;in;off|t
My sister was born _ 2019.|in|on;at;under|i
I visit my grandparents _ Monday.|on|off;at;in|o
She always does her homework _ night.|at|beside;on;in|t
I have lunch with my family _ 2 p.m.|at|on;in;under|t
I travel to Aswan _ February.|in|on;at;behind|i
I really like Fridays. _ Fridays, I have breakfast with my family.|On|In|o
I have breakfast with my family _ the morning.|in|at|i
I meet my friends at the club _ lunchtime.|at|in|t
We usually play football _ 5 p.m.|at|on|t
I see them more _ summer.|in|on|i
I go to the beach _ July.|in|at|i
I celebrate my birthday _ August 14th.|on|in|o`,
w:`I brush my teeth _ the morning.|on|in|i
The stars shine _ night.|in|at|t
School starts _ September 20th.|in|on|o
We plant seeds _ March.|at|in|i
I tidy my desk _ Thursdays.|at|on|o
Ghada visited Alexandria _ July.|on|in|i
Let's meet _ 3 o'clock.|in|at|t
My birthday party is _ Friday.|at|on|o
I like to relax _ the evening.|at|in|i
I was born _ June 18th, 1985.|in|on|o
Salma was born _ December.|on|in|i
I prefer studying _ night.|in|at|t
The restaurant is very busy _ lunchtime.|on|at|t
My uncle moved to Alexandria _ 2022.|on|in|i
Mona likes walking on the beach _ the morning.|at|in|i`},

{id:'co',badge:'-er',b:1,t:"Comparatives",ar:"صفات المقارنة",
rows:[["cheap → cheaper than","صفة قصيرة: نضيف er"],["rare → rarer than","تنتهي بـ e: نضيف r"],["happy → happier than","ساكن + y: تصبح ier"],["big → bigger than","نضاعف الحرف الأخير"],["more / less expensive than","صفة طويلة: more أو less قبلها"],["good → better, bad → worse, many → more","صفات شاذة نحفظها"]],
tip:"الصفة القصيرة تلبس حذاء er في آخرها، والطويلة متعبة فتركب سيارة more!",
R:{"er":["الصفة قصيرة. ماذا نضيف في آخرها للمقارنة؟","صفة قصيرة: نضيف er."],"db":["صفة قصيرة تنتهي بحرف متحرك ثم ساكن. احذري في التهجئة!","نضاعف الحرف الأخير ثم نضيف er."],"y":["الصفة تنتهي بـ y قبله ساكن. ماذا يصبح y؟","نحوّل y إلى i ثم نضيف er."],"mo":["الصفة طويلة. ما الكلمة التي نضعها قبلها لتعني «أكثر»؟","صفة طويلة: more قبل الصفة."],"le":["فكّري في المعنى: هل هو أكثر أم أقل؟ وأين تقف الكلمة من الصفة؟","المعنى «أقل»: less قبل الصفة."],"g":["good صفة شاذة، لا نقول gooder!","good تصبح better."],"bd":["bad صفة شاذة، لا نقول badder!","bad تصبح worse."],"th":["ما الكلمة التي تعني «من» في المقارنة؟ انتبهي لحرف a.","في المقارنة نقول than، أما then فتعني «ثم»."],"mn":["many عندما نقارن تصبح كلمة واحدة شاذة تعني «أكثر».","many تصبح more."],"mm":["نقارن شيئين فقط. most للمقارنة بين كثيرين، فماذا عن اثنين؟","بين شيئين نستخدم more مع than."]},
m:`An elephant is _ than a mouse.|heavier|heavy;heavyer;more heavy|y
A lemon is _ than a peach.|smaller|small;more small;smallest|er
My soup is hotter _ yours.|than|then;that;the|th`,
w:`The sun is _ than the moon.|hot|hotter|db
A plane is _ than a train.|fast|faster|er
This puzzle is _ than that one.|difficult|more difficult;less difficult|mo
My drawing today is _ than yesterday's. I am so proud!|good|better|g
My cold is _ today than yesterday. I need a doctor.|bad|worse|bd
Snails are _ dangerous than lions.|more|less|le
I have _ marbles than you.|many|more|mn
The ship is _ than the boat.|big|bigger|db
Zainab is _ than Marwa.|young|younger|er
Nader is _ than Adel at math.|bad|worse|bd
Gold is _ than silver.|expensive|more expensive|mo
Books are _ than movies.|good|better|g
Mountains are higher _ hills.|the|than|th
His new bag is _ valuable than my bag.|most|more|mm
The Nile River is _ than the other rivers.|long|longer|er
Video games are _ than flying kites.|exciting less|less exciting|le
This garden has _ beautiful flowers than my garden.|many|more|mn
Beds are _ than chairs.|heavy|heavier|y
The film was _ interesting than I expected. I didn't like it.|more|less|le
Fresh fruits are healthier _ sweets.|then|than|th
Droughts are _ than floods.|bad|worse|bd
The orange tree is _ than the apple tree.|tall|taller|er
Copper is _ than diamond.|valuable|less valuable|le
He is _ at math than his sister.|bad|worse|bd
Ali is _ than Omar.|tall|taller|er
Winter is colder _ summer.|then|than|th
Copper is _ than gold.|useful|more useful;less useful|mo
My new tablet is _ than the old tablet.|good|better|g
She has _ books than her brother.|many|more|mn
Diamond is _ than gold.|valuable|more valuable|mo
Fatima is _ than Ahmed.|short|shorter|er
Bananas are _ than apples.|delicious|more delicious;less delicious|mo
The car is faster _ the bike.|then|than|th
The ring is _ than the bag.|expensive|more expensive;less expensive|mo`},

{id:'rp',badge:'who',b:2,t:"who / which / where",ar:"ضمائر الوصل",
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
The farmer _ sells eggs lives near us.|who|which;where;when|h
He is the man _ helped me.|who|when;which;where|h
This is the bag _ is very big.|which|when;where;who|w
I like Aswan _ my uncle lives.|where|who;when;which|r
The girl _ sings well is my sister.|who|where;when;which|h
I read a book _ is about animals.|which|when;who;where|w
That is the school _ I study.|where|when;which;who|r
Mona is the student _ speaks English well.|who|when;where;which|h
We saw a bird _ was very small.|which|where;when;who|w
This is the park _ we play football.|where|which;who;when|r
I have a cousin _ is a doctor.|who|which;where;when|h
He bought a car _ is very fast.|which|where;when;who|w
Sinai is the place _ mangrove trees grow.|where|when;who;which|r
The teacher _ teaches us science is kind.|who|when;which;where|h
I have a cat _ is white.|which|when;where;who|w
This is the house _ my grandma lives.|where|who;when;which|r`,
w:``},

{id:'lw',badge:'so',b:2,t:"and / but / because / so",ar:"أدوات الربط",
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
I can't play now _ I have an exam tomorrow.|because|so;but;and|c
I eat fruit _ vegetables every day.|and|so;because;but|a
I like tea, _ I don't like coffee.|but|and;so;because|b
He is tired _ he worked all day.|because|but;and;so|c
It was raining, _ we stayed at home.|so|because;but;and|s
We must sleep well _ our body needs rest.|because|but;so;and|c
Ali plays football _ basketball.|and|because;so;but|a
The bag was cheap, _ I bought it.|so|because;but;and|s
She was ill, _ she went to school.|but|so;because;and|b
I drink milk _ it is good for my bones.|because|and;so;but|c
The forest is big _ beautiful.|and|but;so;because|a
He ran very fast, _ he didn't win.|but|because;and;so|b
I was hungry, _ I ate a sandwich.|so|and;but;because|s
We protect the sea _ fish live in it.|because|and;so;but|c
My sister is short, _ I am tall.|but|because;so;and|b
The test was easy, _ I got full marks.|so|and;but;because|s`,
w:``},

{id:'mv',badge:'can',b:2,t:"will / can / might / must",ar:"الأفعال الناقصة",
rows:[["I will call you tonight.","will للمستقبل المؤكد"],["Ducks can swim.","can للقدرة: يستطيع"],["We might be late.","might للاحتمال: ربما"],["You must stop at a red light.","must للضرورة: يجب"],["must stop","بعدها المصدر بدون to"]],
tip:"might شخص متردد يقول دائمًا «ربما»، و must مثل ماما: «يجب يعني يجب»!",
R:{"mu":["هل هذا قانون أو شيء ضروري؟","شيء ضروري وواجب: must."],"ca":["هل نتحدث عن شيء يستطيعون فعله؟","قدرة: can."],"cn":["هل يستطيعون فعل هذا أم لا يستطيعون؟","لا يستطيعون: can’t."],"mi":["المتحدث غير متأكد. أي كلمة تعني «ربما»؟","احتمال غير مؤكد: might."],"wi":["كلام عن المستقبل، وهو أكيد أو وعد.","مستقبل مؤكد أو وعد: will."],"mn":["هل هذا الفعل آمن أم ممنوع؟","شيء ممنوع: must not."],"de":["بعد رحلة طويلة نحن شبه متأكدين أن الشخص متعب.","must هنا تعني «لا بد أنك متعب»."]},
m:`You _ wear a seat belt in the car. It is the law.|must|can't;won't;might|mu
A cheetah _ run very fast.|can|must;can't;might not|ca
I don't know yet. I _ have pizza or pasta.|might|must;can't;won't|mi
I promise I _ bring your book tomorrow.|will|can't;might not;must not|wi
Dogs _ climb trees like cats.|can't|must;will;might|cn
You _ touch the hot oven. It is dangerous.|must not|can;will;might|mn
Knock, knock! Who is it? I am not sure, it _ be Grandma.|might|can't;won't;must not|mi
My little brother is only one month old. He _ walk.|can't|can;must;will|cn
We _ fly to London next Monday. We have the tickets.|will|can't;must not;won't|wi
Salma _ count to 100 in English. She learned it last year.|can|can't;must not;won't|ca
You _ wear a helmet. It is the rule.|must|won't;can't;might|mu
Birds _ fly very high.|can|might not;don't;must|ca
I am not sure. I _ go to the club.|might|can;will not;must|mi
We _ travel to Aswan next week.|will|can't;must not;might not|wi
Fish _ live out of water.|can't|might;will;must|cn
You _ drink water every day.|must|won't;can't;might|mu
Take an umbrella. It _ rain.|might|must;doesn't;can't|mi
My brother _ speak three languages.|can|might;must;will not|ca
Look at the clouds! It _ be a storm.|might|can't;must not;doesn't|mi
We _ cut down the trees.|must not|can;will;might|mn
I promise I _ help you tomorrow.|will|can't;must not;might|wi
Baby birds _ fly yet.|can't|will;must;might|cn
You _ be tired after the long trip.|must|don't;won't;can't|de
She _ come, but I am not sure.|might|can't;won't;must|mi
Students _ listen to the teacher.|must|can't;won't;might|mu`,
w:``},

{id:'pb',badge:'did',b:2,t:"Past simple 2",ar:"الماضي البسيط (تدريب أكثر)",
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
The thief _ away last night.|ran|runs;running;run|ir
We _ to Aswan last week.|travelled|travels;travelling;travel|ed
She _ a beautiful photo yesterday.|took|takes;taking;take|ir
They _ go to school last Friday.|didn't|doesn't;aren't;don't|dn
_ you visit the museum yesterday?|Did|Does;Do;Are|did
The volcano _ many years ago.|erupted|erupting;erupts;erupt|ed
He _ his homework two hours ago.|did|do;doing;does|ir
I _ a lot of animals in the park.|saw|see;sees;seen|ir
We _ in a big balloon last month.|flew|flies;fly;flown|ir
My father _ me a new bike in 2024.|bought|buying;buys;buy|ir
She _ very tired after the long walk.|was|are;were;is|ws
They _ at the top of the mountain last Friday.|were|are;is;was|wr
I _ eat fish last night.|didn't|doesn't;don't;wasn't|dn
Where _ you go last summer?|did|do;does;are|did
The children _ in the sand for an hour.|played|plays;playing;play|ed
He _ the news on the internet yesterday.|found|finds;find;finding|ir`,
w:``},

{id:'pp',badge:'have',b:2,t:"Present perfect",ar:"المضارع التام",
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
I have known my best friend _ I was four.|since|for;ago;from|si
I _ visited Luxor twice.|have|having;has;had|hv
She _ eaten fish from the river.|has|are;having;have|hs
_ you ever climbed a mountain?|Have|Do;Did;Has|hv
We have _ to Aswan many times.|travelled|travels;travel;travelling|p3
He hasn't _ the pyramids yet.|seen|saw;see;sees|p3
They have _ here since 2010.|lived|living;lives;live|p3
I have _ finished my homework.|just|last week;ago;yesterday|ju
People have eaten fish _ thousands of years.|for|ago;from;since|fo
We have lived in Cairo _ 2015.|since|ago;for;from|si
She has _ a new camera.|bought|buy;buys;buying|p3
Have you _ your book yet?|read|reads;reading;to read|p3
He has _ been to Africa.|never|ago;last year;yesterday|nv
I have _ the film three times.|watched|watching;watch;watches|p3
They _ not visited the museum yet.|have|has;did;do|hv
_ she finished her work?|Has|Did;Do;Have|hs`,
w:``},

{id:'c1',badge:'will',b:2,t:"First conditional",ar:"الحالة الشرطية الأولى",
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
You _ cold if you forget your jacket.|will be|were;being;is|w
If we go to the museum, we _ dinosaur bones.|will see|seeing;saw;see|w
If it rains, I _ at home.|will stay|stayed;staying;stays|w
If you _ hard, you will pass.|study|will study;studying;studied|p
She will be happy if she _ the prize.|wins|winning;won;will win|ps
If we don't save water, we _ problems.|will have|had;having;has had|w
If I _ him, I will tell him the news.|see|saw;will see;seen|p
You will feel better if you _ well.|sleep|will sleep;sleeping;slept|p
If they use solar energy, they _ money.|will save|saving;saved;saves|w
We will go to the park if the weather _ fine.|is|being;will be;was|ps
If the ice melts, it _ water.|will become|become;becoming;became|w
If you heat the metal, it _ soft.|will get|getting;get;got|w
I _ you if I finish my work early.|will call|calling;called;calls|w
If he _ the bus, he will be late.|misses|missed;will miss;missing|ps
They will visit the mine if they _ time.|have|had;will have;having|p
If we cut down the trees, the birds _ homes.|will lose|losing;loses;lost|w`,
w:``},

{id:'c2',badge:'would',b:2,t:"Second conditional",ar:"الحالة الشرطية الثانية",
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
If you were the teacher, what _ you do?|would|will;are;did|w
If it snowed in October, I _ very surprised.|would be|am;will be;was|w
If I _ a bird, I would fly.|were|am;will be;being|we
She would travel the world if she _ rich.|were|is;will be;being|we
If I had a boat, I _ to the island.|would sail|will sail;sailing;sailed|w
If we _ on the moon, we would jump high.|lived|living;live;will live|p
He would buy a car if he _ enough money.|had|having;will have;has|p
If I were you, I _ study harder.|would|will;am;did|w
If animals could talk, they _ us a lot.|would tell|told;telling;will tell|w
If I _ a scientist, I would help people.|were|being;am;will be|we
We would visit the oasis if we _ a car.|had|have;will have;having|p
If the desert had water, plants _ there.|would grow|growing;grew;will grow|w
If she _ my address, she would write to me.|knew|knows;knowing;will know|p
I would be happy if I _ the competition.|won|winning;win;will win|p
If they _ harder, they would finish early.|worked|work;will work;working|p
If I found gold, I _ it to the museum.|would give|will give;gave;giving|w`,
w:``},

{id:'rs',badge:'“ ”',b:2,t:"Reported speech",ar:"الكلام غير المباشر",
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
"I need a pencil," said Omar. Omar said he _ a pencil.|needed|needs;needing;need|v
"I like science," said Ali. Ali said he _ science.|liked|will like;liking;likes|v
"I am tired," said Mona. Mona said she _ tired.|was|were;is;are|ws
"We are ready," they said. They said they _ ready.|were|will be;was;are|wr
"I can swim," said Sara. Sara said she _ swim.|could|can;will;would|c
"I will help you," he said. He said he _ help me.|would|will;could;can|w
"I have a new bike," said Adam. Adam said he _ a new bike.|had|having;has;have|v
Fares _ he liked going to the club.|said|told;says;say|sd
He _ me that the museum was closed.|told|tells;say;said|to
"I study every day," said Nour. Nour said she _ every day.|studied|study;studying;studies|v
"We go to school by bus," they said. They said they _ by bus.|went|going;go;goes|v
"I am a doctor," he said. He said he _ a doctor.|was|is;are;were|ws
"I don't like fish," said Hoda. Hoda said she _ like fish.|didn't|doesn't;don't;wasn't|dn
"I can play the guitar," said Ziad. Ziad said he _ play the guitar.|could|will;would;can|c`,
w:``},

{id:'qt',badge:'…?',b:2,t:"Question tags",ar:"الأسئلة المذيلة",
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
We will win, _ we?|won't|will;don't;aren't|neg
You live in Egypt, _ you?|don't|does;do;doesn't|d
He doesn't play well, _ he?|does|do;did;doesn't|pos
It is a good day, _ it?|isn't|doesn't;hasn't;aren't|neg
Carpenters use hammers, _ they?|don't|does;do;doesn't|d
You can speak English, _ you?|can't|aren't;can;don't|neg
Next week we will travel, _ we?|won't|aren't;don't;will|neg
She didn't have breakfast, _ she?|did|had;is;has|pos
It won't rain tomorrow, _ it?|will|does;can;won't|pos
Let's go out tomorrow, _?|shall we|may you;will you;don't we|sh
Elephants can't fly, _ they?|can|will;do;can't|pos
She can cook very well, _ she?|can't|doesn't;isn't;can|neg
Cars are made of metal, _?|aren't they|doesn't it;isn't it;don't they|neg
You don't like cats, _ you?|do|are;will;don't|pos
The weather is fine today, _ it?|isn't|does;is;can|neg
We will be in grade six next year, _ we?|won't|will;don't;aren't|neg`,
w:``}
]};
