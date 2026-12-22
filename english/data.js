// Lessons. m = choose (sentence|answer|other options;...|rule), w = write (sentence|word in brackets|accepted answers;...|rule)
// R = rule code: [hint, why]. _ marks the gap.
const SUBJECT={id:"english",
title:"English",
topic:"Grammar",
lang:"en",
dir:"ltr",
voice:"en-US",
intro:"أنا فصيح، الجمل الوحيد اللي بيفهم جرامر إنجليزي… يعني، تقريبًا!",
ask:{"m":"Choose the correct answer","w":"Write the correct form of the word in brackets"},
parts:["Connect","Connect Plus"],
lessons:[
{id:'ps',late:[5,5],badge:"-s",b:1,t:"Present simple",ar:"المضارع البسيط",
rows:[["I / We / You / They + play","الفعل زي ما هو في المصدر"],["He / She / It + plays","بنزوّد s للفعل"],["goes, watches, brushes, passes","بنزوّد es بعد ss, sh, ch, o, x, z"],["study → studies","حرف ساكن وبعده y: نشيل y ونكتب ies"],["play → plays","حرف متحرك وبعده y: نزوّد s بس"]],
tip:"حرف s بيحب الوحدة: لو الفاعل واحد بس، يجري s يقعد جنب الفعل!",
R:{"s":["الفاعل ده واحد ولا كتير؟ وبنزوّد إيه للفعل معاه؟","الفاعل مفرد (he / she / it)، فبنزوّد s للفعل."],"p":["الفاعل واحد ولا مجموعة؟ المجموعة مش محتاجة أي زيادة.","الفاعل جمع، فالفعل بيفضل في المصدر من غير s."],"we":["حد + I يبقوا أنهي ضمير؟ فكّري في كلمة «إحنا».","حد + I يعني we، فالفعل بيفضل في المصدر."],"es":["الفاعل مفرد، بس بصّي على آخر الفعل: o ولا sh ولا ch؟","الفاعل مفرد والفعل آخره o أو sh، فبنزوّد es."],"y":["الفاعل مفرد، والفعل آخره y وقبلها حرف ساكن. الـ y بيحصل لها إيه؟","بنقلب y لـ i وبعدين نزوّد es."]},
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
e:`He play football.|He plays football.
They goes home.|They go home.`,
x:`My brother [go] to school by bus.|goes|going;gone|es
The girls [plays] in the garden every day.|play|playing;is playing|p
My sister [studys] maths every night.|studies|study;studying|y`,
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

{id:'af',late:[5,5],badge:"100%",b:1,t:"Adverbs of frequency",ar:"ظروف التكرار",
rows:[["always 100%","دايمًا"],["usually 90%, often 70%","عادةً، وغالبًا"],["sometimes 50%, rarely 20%","أحيانًا، ونادرًا"],["never 0%","أبدًا، ولا مرة"],["Bees usually make honey.","الظرف قبل الفعل الأساسي"],["My room is always tidy.","الظرف بعد am / is / are / was"]],
tip:"الظرف مؤدب: بيمشي قبل الفعل العادي، بس يقول لـ am / is / are «اتفضلوا إنتوا الأول»!",
R:{"b":["الفعل عادي ولا am / is / are؟ الظرف بيسبق الفعل العادي.","الظرف بييجي قبل الفعل الأساسي."],"be":["الجملة فيها فعل be. مين ييجي الأول: be ولا الظرف؟","الظرف بييجي بعد فعل be."],"al":["ده بيحصل كام مرة؟ دوّري في الجملة على دليل إنه 100%.","بيحصل كل مرة: always يعني 100%."],"nv":["اقري الجملة كلها كويس: ده بيحصل ولو مرة واحدة؟","مش بيحصل خالص: never يعني 0%."],"so":["مرة كده ومرة كده… أنهي ظرف نسبته 50%؟","ساعات آه وساعات لأ: sometimes."],"ra":["هو عادةً بيلعب بالليل، يبقى بيلعب الصبح كتير ولا قليل؟ وافتكري: الظرف قبل الفعل.","rarely يعني نادرًا، وبييجي قبل الفعل."],"ok":["سؤال مكّار! يمكن الترتيب اللي بين القوسين صح أصلًا.","الترتيب كان صح من الأول، فبنكتبه زي ما هو!"]},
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
e:`I drink always milk.|I always drink milk.
She never is late.|She is never late.`,
x:`We [go always] to the beach in summer.|always go|are always go;going always|b
Dina [always is] happy.|is always|always are;are always|be
Fish [always] walk on land.|never|usually;often|nv`,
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

{id:'cu',late:[5,5],badge:"a/an",b:1,t:"a / an / some / any",ar:"المعدود وغير المعدود",
rows:[["a banana","مفرد وأوله صوت ساكن"],["an orange","مفرد وأوله صوت متحرك a, e, i, o, u"],["some eggs, some rice","جمع أو حاجة ماتتعدّش، في الجملة المثبتة"],["I don’t have any milk.","any مع النفي"],["Do you have any stamps?","any مع السؤال"],["Would you like some cake?","some لما نعزم على حد بحاجة"]],
tip:"any بتظهر أول ما تشوف علامة ؟ أو كلمة not. وفي الجمل المثبتة الرايقة بتيجي some!",
R:{"n":["شايفة n’t أو not؟ بنستخدم إيه مع النفي؟","الجملة منفية، فبنستخدم any."],"q":["بصّي على آخر الجملة: ده سؤال؟","الجملة سؤال، فبنستخدم any."],"o":["ده مش سؤال عادي، ده إحنا بنعزم بذوق: «تحب شوية…؟»","مع العزومة Would you like بنستخدم some."],"s":["الجملة مثبتة، والاسم جمع أو مابيتعدّش. أنهي كلمة معناها «شوية»؟","جملة مثبتة مع جمع أو حاجة ماتتعدّش: some."],"a":["حاجة واحدة بس. انطقي الكلمة اللي بعد الفراغ: أول صوت فيها ساكن؟","مفرد وأوله صوت ساكن: a."],"an":["حاجة واحدة بس. انطقي الكلمة اللي بعد الفراغ: أول صوت فيها متحرك؟","مفرد وأوله صوت متحرك: an."],"pl":["بعد some مع الحاجات اللي بتتعد: نقول الاسم مفرد ولا جمع؟","بعد some الحاجة اللي بتتعد بتيجي جمع."],"ar":["الاسم اللي بعد any جمع. ينفع نقول isn’t مع الجمع؟","الاسم جمع، فبنقول aren’t."],"v1":["إيه العادة اللي مش صحية: طبخ الأكل السريع ولا أكله كل يوم؟","Eating يعني أكل، وهي دي العادة اللي مش صحية."],"v2":["ماما بتعمل إيه الصبح بدري وإنتي نايمة؟","wake up يعني يصحّي حد من النوم."]},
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
e:`I have a apple.|I have an apple.
I don't want some tea.|I don't want any tea.`,
x:`I ate [a] orange.|an|many;any|an
She doesn't have [some] milk.|any|a;an|n
We bought [a] apples.|some|an;any|s`,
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

{id:'pa',late:[5,5],badge:"-ed",b:1,t:"Past simple 1",ar:"الماضي البسيط",
rows:[["visit → visited, use → used","بنزوّد ed أو d"],["study → studied, stop → stopped","ساكن + y بتبقى ied، وفي أفعال بنكرر آخر حرف فيها"],["go → went, see → saw, have → had","أفعال شاذة بنحفظها"],["I / He / She / It was","We / You / They were"],["didn’t + go","النفي: بعد didn’t المصدر"],["Did you go?","السؤال: بعد Did المصدر"]],
tip:"did حرامي ظريف: أول ما يدخل الجملة يسرق الماضي من الفعل ويرجّعه للمصدر!",
R:{"ed":["ده حصل إمتى؟ الفعل منتظم، فبنزوّد إيه في آخره؟","حصل في الماضي والفعل منتظم: بنزوّد ed أو d أو ied."],"ir":["حصل في الماضي، والفعل شاذ ومابيحبش ed. إيه التصريف التاني بتاعه؟","ده فعل شاذ، بنحفظ التصريف التاني بتاعه."],"inf":["شايفة did أو didn’t قبل الفراغ؟ يبقى الفعل يرجع لإيه؟","بعد did و didn’t الفعل بييجي في المصدر."],"ws":["محتاجين فعل be في الماضي مع مفرد (أو I).","مع I والمفرد بنقول was أو wasn’t."],"wr":["محتاجين فعل be في الماضي مع جمع أو you.","مع you والجمع بنقول were أو weren’t."],"did":["كلمة زي yesterday أو last معناها ماضي، والفعل الأساسي في المصدر. إيه المساعد؟","سؤال في الماضي بفعل عادي: بنستخدم did."],"dn":["نفي في الماضي مع فعل عادي. إيه المساعد؟","النفي في الماضي: didn’t وبعدها المصدر."]},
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
e:`I didn't went.|I didn't go.
She eated rice.|She ate rice.`,
x:`They [goed] to the zoo yesterday.|went|go;goes|ir
Did you [saw] the moon last night?|see|seen;seeing|inf
We [was] at home last night.|were|is;are|wr`,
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

{id:'pr',late:[5,5],badge:"at",b:1,t:"at / in / on",ar:"حروف الجر للوقت",
rows:[["at 6 a.m., at lunchtime, at night","الساعة، ومواعيد الأكل، والليل"],["in the morning, in July, in summer, in 2020","أجزاء اليوم، والشهور، والفصول، والسنين"],["on Friday, on January 8th","الأيام والتواريخ"]],
tip:"at نقطة صغيرة (الساعة)، و on ورقة في النتيجة (اليوم)، و in صندوق كبير (شهر أو سنة)!",
R:{"t":["ده وقت محدد زي الساعة أو ميعاد أكل أو الليل؟","at مع الساعة ومواعيد الأكل و night."],"i":["ده صندوق وقت كبير: شهر، أو فصل، أو سنة، أو جزء من اليوم؟","in مع الشهور والفصول والسنين وأجزاء اليوم."],"o":["ده يوم من أيام الأسبوع، أو تاريخ فيه رقم اليوم؟","on مع الأيام والتواريخ."]},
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
e:`on the morning|in the morning
in Monday|on Monday`,
x:`My party is [in] Friday.|on|at;under|o
I wake up [on] 7 o'clock.|at|in;under|t
It is cold [at] winter.|in|on;under|i`,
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

{id:'co',late:[3,7],badge:"-er",b:1,t:"Comparatives",ar:"صفات المقارنة",
rows:[["cheap → cheaper than","صفة قصيرة: بنزوّد er"],["rare → rarer than","آخرها e: بنزوّد r بس"],["happy → happier than","ساكن + y: بتبقى ier"],["big → bigger than","بنكرر آخر حرف"],["more / less expensive than","صفة طويلة: more أو less قبلها"],["good → better, bad → worse, many → more","صفات شاذة بنحفظها"]],
tip:"الصفة القصيرة بتلبس كوتشي er في آخرها، والطويلة تعبانة فبتركب عربية more!",
R:{"er":["الصفة قصيرة. بنزوّد إيه في آخرها وإحنا بنقارن؟","صفة قصيرة: بنزوّد er."],"db":["صفة قصيرة آخرها حرف متحرك وبعده ساكن. خلّي بالك من الهجاء!","بنكرر آخر حرف وبعدين نزوّد er."],"y":["الصفة آخرها y وقبلها حرف ساكن. الـ y هتبقى إيه؟","بنقلب y لـ i وبعدين نزوّد er."],"mo":["الصفة طويلة. إيه الكلمة اللي بنحطها قبلها ومعناها «أكتر»؟","صفة طويلة: more قبل الصفة."],"le":["فكّري في المعنى: ده أكتر ولا أقل؟ والكلمة دي تقف فين من الصفة؟","المعنى «أقل»: less قبل الصفة."],"g":["good صفة شاذة، مافيش حاجة اسمها gooder!","good بتبقى better."],"bd":["bad صفة شاذة، مافيش حاجة اسمها badder!","bad بتبقى worse."],"th":["إيه الكلمة اللي معناها «من» وإحنا بنقارن؟ خلّي بالك من حرف a.","في المقارنة بنقول than، لكن then معناها «بعدين»."],"mn":["many لما نقارن بيها بتبقى كلمة واحدة شاذة معناها «أكتر».","many بتبقى more."],"mm":["إحنا بنقارن حاجتين بس. most للمقارنة بين كتير، طب والاتنين؟","بين حاجتين بنستخدم more مع than."]},
m:`An elephant is _ than a mouse.|heavier|heavy;heavyer;more heavy|y
A lemon is _ than a peach.|smaller|small;more small;smallest|er
My soup is hotter _ yours.|than|then;that;the|th`,
e:`more big|bigger
better then me|better than me`,
x:`A horse is [biger] than a dog.|bigger|big;more big|db
This bag is [expensiver] than that one.|more expensive|expensive;most expensive|mo
Your drawing is [gooder] than mine.|better|good;more good|g`,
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

{id:'rp',late:[10,0],badge:"who",b:2,t:"who / which / where",ar:"ضمائر الوصل",
rows:[["a neighbour who has three dogs","who للناس"],["a cake which has cherries","which للحاجات والحيوانات"],["the beach where we swim","where للأماكن"]],
tip:"بصّي على الكلمة اللي قبل الفراغ: بني آدم؟ who. حاجة أو حيوان؟ which. مكان بيحصل فيه حاجة؟ where.",
R:{"h":["بنوصف مين هنا؟ الكلمة اللي قبل الفراغ بني آدم؟","الكلمة اللي قبل الفراغ شخص: who."],"w":["الكلمة اللي قبل الفراغ حاجة أو حيوان؟","حاجة أو حيوان: which."],"r":["ده مكان بيحصل فيه حاجة؟","مكان بيحصل فيه الفعل: where."]},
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
e:`the boy which runs|the boy who runs
the city which I live|the city where I live`,
x:`The man [which] drives the bus is kind.|who|where;when|h
I have a toy [who] makes noise.|which|where;when|w
This is the room [which] we sleep.|where|who;what|r`,
w:``},

{id:'lw',late:[10,0],badge:"so",b:2,t:"and / but / because / so",ar:"أدوات الربط",
rows:[["pens and pencils","and للإضافة: فكرتين شبه بعض"],["The shoes are nice, but they are small.","but للتضاد: فكرتين عكس بعض"],["I laughed because it was funny.","because بييجي بعدها السبب"],["I was late, so I ran.","so بييجي بعدها النتيجة"]],
tip:"اسألي نفسك: «ليه؟» يبقى because، و«طب وبعدين حصل إيه؟» يبقى so.",
R:{"a":["الفكرتين شبه بعض وبنزوّد واحدة على التانية؟","بنزوّد فكرة شبه الأولى: and."],"b":["الجزء التاني عكس اللي كنا متوقعينه؟","فكرتين عكس بعض: but."],"c":["الجزء التاني بيرد على سؤال «ليه؟»","بعد الفراغ فيه السبب: because."],"s":["إيه اللي حصل بسبب الجزء الأول؟ الجزء التاني نتيجة.","بعد الفراغ فيه النتيجة: so."]},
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
e:`It rained, because I got wet.|It rained, so I got wet.
I ran so I was late.|I ran because I was late.`,
x:`I was very thirsty, [because] I drank water.|so|but;or|s
I like cats, [so] I don't like snakes.|but|because;or|b
She is crying [so] she lost her doll.|because|but;or|c`,
w:``},

{id:'mv',late:[10,0],badge:"can",b:2,t:"will / can / might / must",ar:"الأفعال الناقصة",
rows:[["I will call you tonight.","will للمستقبل الأكيد"],["Ducks can swim.","can للقدرة: يقدر"],["We might be late.","might للاحتمال: يمكن"],["You must stop at a red light.","must للضرورة: لازم"],["must stop","بعدها المصدر من غير to"]],
tip:"might واحد متردد دايمًا يقول «يمكن»، و must زي ماما: «لازم يعني لازم»!",
R:{"bs":["الفعل ده ورا can أو must. ييجي بشكله العادي ولا بزيادة؟", "بعد can و must الفعل بييجي في المصدر، من غير s ومن غير to."],"mu":["ده قانون أو حاجة ضرورية؟","حاجة ضرورية ولازم تتعمل: must."],"ca":["بنتكلم عن حاجة يقدروا يعملوها؟","قدرة: can."],"cn":["يقدروا يعملوا كده ولا مايقدروش؟","مايقدروش: can’t."],"mi":["اللي بيتكلم مش متأكد. أنهي كلمة معناها «يمكن»؟","احتمال مش أكيد: might."],"wi":["كلام عن المستقبل، وهو أكيد أو وعد.","مستقبل أكيد أو وعد: will."],"mn":["ده حاجة تنفع ولا ممنوعة؟","حاجة ممنوعة: must not."],"de":["بعد رحلة طويلة إحنا شبه متأكدين إن الواحد تعبان.","must هنا معناها «أكيد إنت تعبان»."]},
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
e:`She can to swim.|She can swim.
He musts go.|He must go.`,
x:`He can [swims] very fast.|swim|swimming;to swim|bs
You must [to listen] to your teacher.|listen|listens;listening|bs
Babies [must] drive cars.|can't|will;might|cn`,
w:``},

{id:'pb',late:[10,0],badge:"did",b:2,t:"Past simple 2",ar:"الماضي البسيط 2",
rows:[["We painted the wall last month.","الفعل في التصريف التاني"],["They didn’t sleep.","النفي: didn’t + المصدر"],["Did you see the rainbow?","السؤال: Did + الفاعل + المصدر"],["yesterday, last week, ago, in 2010","كلمات بتقول إن ده ماضي"]],
tip:"لو شفتي yesterday أو last أو ago، اركبي آلة الزمن وارجعي للماضي!",
R:{"in":["قبل الفعل فيه didn’t. الفعل يرجع لإيه؟", "بعد didn’t الفعل بييجي في المصدر."],"ed":["دوّري على كلمة الوقت: ده ماضي، والفعل منتظم.","ماضي بفعل منتظم: آخره ed."],"ir":["الدرس ده عن الماضي، والفعل شاذ. إيه التصريف التاني بتاعه؟","فعل شاذ في التصريف التاني."],"did":["سؤال في الماضي بفعل عادي. إيه المساعد؟","سؤال في الماضي: did."],"dn":["نفي في الماضي، والفعل اللي بعده في المصدر.","نفي في الماضي: didn’t."],"ws":["فعل be في الماضي مع مفرد.","مع المفرد: was."],"wr":["فعل be في الماضي مع جمع.","مع الجمع: were."]},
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
e:`Did you went?|Did you go?
He taked my pen.|He took my pen.`,
x:`She didn't [came] to the party.|come|comes;coming|in
I [buyed] a ball last week.|bought|buy;buys|ir
Where [do] you go last night?|did|does;are|did`,
w:``},

{id:'pp',late:[10,0],badge:"have",b:2,t:"Present perfect",ar:"المضارع التام",
rows:[["I / You / We / They have + P.P.","have مع الجمع و I و you"],["He / She / It has + P.P.","has مع المفرد"],["ever, never, just, already, yet","كلمات بتدل عليه"],["for 5 years","for + مدة"],["since 2015","since + نقطة بداية"]],
tip:"for = فترة، و since = Start. وبعد have أو has دايمًا التصريف التالت.",
R:{"hv":["الفاعل I أو you أو جمع: have ولا has؟","مع I / you / we / they بنقول have."],"hs":["الفاعل مفرد: have ولا has؟","مع he / she / it بنقول has."],"p3":["قبل الفراغ فيه have أو has، يبقى محتاجين أنهي تصريف؟","بعد have أو has بييجي التصريف التالت."],"ju":["تلات كلمات منهم للماضي البسيط. أنهي كلمة معناها «لسه حالًا»؟","just معناها «لسه حالًا» وبتيجي مع المضارع التام."],"nv":["تلات كلمات منهم للماضي البسيط. أنهي كلمة معناها «عمره ما…»؟","never بتيجي مع المضارع التام."],"fo":["تقدري تعدّيها؟ دي مدة ولا نقطة بداية؟","مدة من الزمن: for."],"si":["دي مدة ولا نقطة بداية؟","نقطة بداية: since."]},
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
e:`She have gone.|She has gone.
since two hours|for two hours`,
x:`She [have] finished her lunch.|has|having;is|hs
I have [ate] my sandwich.|eaten|eat;eating|p3
We have lived here [since] ten years.|for|ago;from|fo`,
w:``},

{id:'c1',late:[10,0],badge:"will",b:2,t:"First conditional",ar:"الحالة الشرطية الأولى",
rows:[["If + present simple, will + inf.","حاجة ممكن تحصل"],["If you run, you will catch the bus.","بنحط فاصلة لو بدأنا بـ If"],["She will cry if you shout.","من غير فاصلة لو if في النص"]],
tip:"if و will مابيحبوش يقعدوا في نص واحد: جنب if مضارع، و will في النص التاني!",
R:{"w":["إنتي في النص اللي مافيهوش if. ييجي إيه هنا؟","النص البعيد عن if بياخد will + المصدر."],"p":["إنتي جنب if على طول. هنا ييجي will ولا المضارع؟","بعد if بييجي المضارع البسيط."],"ps":["إنتي جنب if، والفاعل مفرد. ماتنسيش اللي المضارع بيحتاجه مع المفرد!","بعد if مضارع بسيط، ومع المفرد s أو es أو is."]},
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
e:`If it will rain, we…|If it rains, we…
If I win, I call you.|If I win, I will call you.`,
x:`If it [will rain], we will stay at home.|rains|rained;raining|ps
If you study, you [passed] the exam.|will pass|passing;passes|w
If she [come] early, we will play.|comes|came;coming|ps`,
w:``},

{id:'c2',late:[10,0],badge:"would",b:2,t:"Second conditional",ar:"الحالة الشرطية الثانية",
rows:[["If + past simple, would + inf.","حاجة خيالية أو مستحيلة"],["If I were a cat, I would sleep all day.","were مع كل الضمائر"],["If dogs wore shoes, we would laugh.","would في النص التاني"]],
tip:"دي حالة الأحلام: لو كنت عصفورة… لو معايا مليون جنيه… بعد if ماضي، وفي الحلم would!",
R:{"w":["إنتي في النص اللي مافيهوش if. مين صاحبة will في عالم الخيال؟","النص البعيد عن if بياخد would + المصدر."],"p":["إنتي جنب if في جملة خيالية. نستخدم أنهي زمن؟","بعد if بييجي الماضي البسيط."],"we":["فعل be بعد if الخيالية ليه شكل واحد مع كل الضمائر.","بعد if الخيالية بنقول were مع كل الضمائر."]},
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
e:`If I am a bird, I would…|If I were a bird, I would…
If I had time, I will…|If I had time, I would…`,
x:`If I [am] a fish, I would live in the sea.|were|be;will be|we
If I had a million pounds, I [will buy] a ship.|would buy|buying;buys|w
If he [has] wings, he would fly.|had|have;having|p`,
w:``},

{id:'rs',late:[10,0],badge:"“ ”",b:2,t:"Reported speech",ar:"الكلام غير المباشر",
rows:[["like → liked","المضارع بيبقى ماضي"],["am / is → was, are → were","فعل be بيرجع للماضي"],["will → would, can → could","الأفعال الناقصة بترجع كمان"],["I → he / she, my → his / her","الضمائر بتتغيّر"],["She said (that)…, She told us (that)…","بعد told بييجي شخص، وبعد said مابيجيش شخص على طول"]],
tip:"وإنتي بتنقلي كلام حد، ارجعي بالفعل خطوة لورا… زي جمل شاف قطة!",
R:{"v":["بصّي على الفعل اللي جوه علامات التنصيص، وارجعي بيه خطوة للماضي.","المضارع البسيط بيبقى ماضي بسيط."],"ws":["جوه علامات التنصيص فيه am. إيه الماضي بتاعها مع المفرد؟","am / is بتبقى was."],"wr":["جوه علامات التنصيص فيه are. إيه الماضي بتاعها؟","are بتبقى were."],"c":["can ترجع خطوة لورا تبقى إيه؟","can بتبقى could."],"w":["will ترجع خطوة لورا تبقى إيه؟","will بتبقى would."],"sd":["فيه شخص (me / him) بعد الفراغ على طول؟ لأ.","مافيش شخص بعد الفراغ: said."],"to":["بصّي بعد الفراغ على طول: فيه شخص!","بعد الفراغ شخص (me / us): told."],"dn":["don’t في المضارع. شكلها إيه في الماضي؟","don’t بتبقى didn’t."]},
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
e:`He said me that…|He told me that…
She said she is tired.|She said she was tired.`,
x:`Ali said he [is] hungry.|was|are;were|ws
Mona [said] me that she was ill.|told|says;say|to
Omar said he [can] swim.|could|will;is|c`,
w:``},

{id:'qt',late:[10,0],badge:"…?",b:2,t:"Question tags",ar:"الأسئلة المذيلة",
rows:[["Your cat can jump, can’t it?","جملة مثبتة: الديل منفي"],["She isn’t angry, is she?","جملة منفية: الديل مثبت"],["You play chess, don’t you?","مافيش مساعد: do / does / did"],["Let’s eat, shall we?","Let’s ليها ديل لوحدها"]],
tip:"الديل بيحب يعاند: الجملة تقول آه يقول لأ، والجملة تقول لأ يقول آه!",
R:{"d":["الجملة مثبتة، والفعل عادي من غير مساعد. إيه المساعد مع الجمع؟ والديل يبقى منفي؟","فعل عادي مع you / they: الديل don’t."],"pos":["الجملة فيها n’t، يبقى الديل عكسها. خدي نفس المساعد من غير n’t.","الجملة منفية، فالديل مثبت بنفس المساعد."],"neg":["دوّري على المساعد في الجملة. الجملة مثبتة، يبقى نزوّد عليه إيه في الديل؟","الجملة مثبتة، فالديل منفي بنفس المساعد."],"sh":["Let’s حالة خاصة، ليها ديل واحد بنحفظه.","مع Let’s بنقول دايمًا shall we."]},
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
e:`You like it, isn't it?|You like it, don't you?
He can't go, can't he?|He can't go, can he?`,
x:`She is clever, [is] she?|isn't|doesn't;hasn't|neg
You like tea, [aren't] you?|don't|isn't;doesn't|d
He can't swim, [can't] he?|can|does;is|pos`,
w:``}
]};
