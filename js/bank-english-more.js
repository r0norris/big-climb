/* More English. Each list is added to the end of the matching one in bank-english.js, in the same format:
   the first choice is the right one. Only ever add to the end, so saved questions keep pointing at the same item. */
(function () {
  function more(id, sets) {
    var t = Bank.byId['e-' + id];
    Object.keys(sets).forEach(function (s) { t.items[s] = t.items[s].concat(sets[s].trim().split('\n').map(function (l) { return l.trim().split('|'); })); });
  }

  more('spell', {
    1: `fish|fich|fesh
tree|trea|trei
boat|boate|boet
snow|snoe|snoa
milk|millk|melk
black|blak|blac
sing|singg|seng
thing|fing|thinng
went|wennt|whent
star|starr|stah
coat|coate|coet
bell|bele|behl
like|liek|lyke
home|hoam|hoem
my|mie|mye
have|hav|havv
come|komm|kome
some|somm|soem`,
    2: `friend|frend|freind|friende
school|skool|scool|shcool
would|woold|woud|wuld
kitchen|kichen|kitchin|citchen
giant|jiant|gient|gyant
squirrel|squirel|skwirrel|squirrle
pencil|pensil|pencle|pencill
monkey|munkey|monky|monkie
grandfather|granfather|grandfarther|grandfarver
whole|hwole|hoal|wholl
clothes|cloaths|cloathes|clowthes
busy|bizzy|buzy|bussy
again|agenn|agian|agane
laugh|larf|laff|laught
castle|cassle|castel|carstle
animal|animel|annimal|aminal
magic|majic|magick|madgic
eye|iye|eiy|eey`,
    3: `answer|anser|answar|ansewer
appear|apear|appeer|apeer
centre|sentre|centar|centrer
century|centuary|sentury|centurey
circle|cercle|sircle|circel
decide|deside|decied|dicide
difficult|dificult|difficalt|diffucult
earth|erth|eurth|earthe
eighth|eigth|eightth|eighf
exercise|excercise|exersise|exercize
famous|famus|faymous|famouse
forward|forwerd|foreward|forwud
grammar|grammer|gramar|grammor
guard|gard|gaurd|gurd
heart|harrt|haert|hearte
history|histry|histery|historey
learn|lern|learne|lurn
remember|rember|remeber|rimember`,
    4: `actually|actualy|actully|acctually
although|allthough|althogh|allthogh
breathe|breethe|breith|breave
complete|compleet|complette|complet
consider|concider|considder|considor
continue|contineu|continiue|contunue
describe|discribe|describ|descripe
guide|giude|gyde|guidde
extreme|extream|extreem|exstreme
height|hieght|hight|heighth
imagine|immagine|imagin|imajine
naughty|norty|naugty|nawghty
opposite|oposite|oppisite|opposit
ordinary|ordinery|ordinry|ordenary
particular|perticular|particuler|paticular
purpose|perpose|purpus|purpouse
quarter|quater|quartar|qwarter
regular|reguler|regullar|regualar`,
    5: `achieve|acheive|achive|atchieve|acheve
aggressive|agressive|aggresive|agresive|aggressiv
amateur|amature|amatuer|amater|ammateur
ancient|anceint|ancent|anchient|aincient
apparent|apparant|aparent|apperent|apparrent
average|avrage|averige|avarage|averege
bargain|bargin|bargen|bargian|barggain
bruise|bruse|briuse|bruize|brewise
category|catagory|categorey|cattegory|catergory
cemetery|cemetary|cematery|semetery|cemetry
community|comunity|communitty|comunitty|commuinity
competition|compitition|competision|competetion|compertition
curiosity|curiousity|curiosety|curriosity|curiossity
disastrous|disasterous|disastrus|dissastrous|disastorous
foreign|foriegn|foregn|forein|forrein
forty|fourty|fortey|fourtey|forrty
lightning|lightenning|lightnin|lightnning|litening
vegetable|vegtable|vegetible|vegitable|vegatable`,
    6: `acquaintance|aquaintance|acquaintence|acquantance|aquantance
bureaucracy|beaurocracy|bureacracy|burocracy|bureaucrasy
camouflage|camoflage|camouflague|camaflage|cammouflage
catastrophe|catastrophy|catastrofe|catastraphe|cattastrophe
colleague|collegue|coleague|colleage|collaegue
deceive|decieve|deseive|deceve|diceive
exhilarate|exhilerate|exilarate|exhillarate|exhilirate
fluorescent|flourescent|fluoresent|florescant|fluorecent
handkerchief|hankerchief|handkerchef|handkercheif|hankercheif
independent|independant|indipendent|indapendent|independdent
liaison|liason|laison|liaision|liasion
maintenance|maintainance|maintenence|maintanence|maintainence
millennium|millenium|milennium|milenium|millenniam
parallel|paralel|parrallel|parallell|paralell
questionnaire|questionaire|questionnair|questionairre|questionnare
reservoir|resevoir|reservior|resorvoir|reservoire
surveillance|surveilance|survaillance|surveillence|serveillance
thorough|thourough|thurough|thorogh|thorrough`
  });

  more('gap', {
    1: `I can see ___ owl.|an|a|two
The frog ___ green.|is|are|am
My feet ___ wet.|are|is|am
Mum ___ a cake last night.|made|make|making
We sat ___ the bench.|on|of|to
He lost ___ hat.|his|he|him
She is ___ a book.|reading|read|reads
I went to bed ___ I was tired.|because|or|but
Dad and I ___ to the shop yesterday.|went|go|goes
The ball is ___ the box.|in|off of|and`,
    2: `My sister ___ the piano every day.|plays|play|playing|played it
The car was ___ than the bus.|faster|fast|fastest|more fast
I ___ my leg when I fell.|hurt|hurted|hurting|hurts
If you are hungry, ___ an apple.|eat|eats|eaten|ate
The boys ___ their coats on.|had|has|having|was
I have never ___ a whale.|seen|saw|see|seed
The rabbit hid ___ the fox had gone.|until|or|so that|if
She sang the song ___.|beautifully|beautiful|beauty|more beautiful
There ___ five eggs in the nest.|are|is|am|be
We ___ a den in the woods last week.|built|build|builded|building`,
    3: `The twins have ___ their tickets.|lost|lose|losed|losing
She has worked there ___ ten years.|for|since|from|until
It was the ___ day of the year.|coldest|colder|most cold|cold
There isn't ___ milk left.|any|no|none|some of
I will call you ___ I get home.|when|but|or|although
A crowd ___ gathering outside.|was|were being|be|am
He ___ the answer, but he kept quiet.|knew|know|knowed|known
The plane flew ___ the clouds.|above|onto|among of|during
He was so tired ___ he fell asleep.|that|than|then|as
The kite was ___ away by the wind.|blown|blew|blow|blowed`,
    4: `Those are ___ shoes over there.|our|are|us|hour
___ going to be late if we don't hurry.|We're|Were|Where|Wear
I would go, ___ I have no money.|but|or|unless|so
She sings ___ than I do.|better|gooder|best|more good
The rope was not ___ enough.|long|longer|longest|length
There was ___ left in the jar.|nothing|anything|no|any
The vase had ___ onto the floor.|fallen|fell|fall|falled
Please ___ the books on the shelf.|lay|lie|lain|lying
We won the match ___ we had only ten players.|even though|because|unless|in case
This is the town ___ I was born.|where|which|who|when`,
    5: `He behaved as though nothing ___ happened.|had|has being|have|is|having
The news ___ better than we expected.|was|were|are|be|have been
I look forward to ___ you.|seeing|see|saw|seen|be seeing
She is one of those people who ___ complain.|never|ever not|no|none|nothing
The road was closed ___ the flood.|because of|because|although|so|in spite
I'd rather you ___ touch that.|didn't|don't to|not|won't to|hadn't to
Not only was he late, ___ he had also lost the map.|but|and|or|so|because
They ___ for an hour before the bus came.|had waited|has waited|are waiting|waits|have been wait
The twins are similar ___ each other.|to|than|as|by|at
Whoever broke it ___ own up.|should|should to|ought|have|need`,
    6: `Were it not ___ your help, we would have failed.|for|by|with|to|of
The data was checked lest an error ___ missed.|be|are|was being|been|being
He is responsible ___ the whole department.|for|of|to|at|with
The number of visitors ___ risen sharply.|has|have|are|were|having
She denied ___ taken the money.|having|to have|have|had|has
By next June, they ___ the bridge.|will have finished|have finished|had finished|finished|are finished
___ of the two answers is correct.|Neither|Both|Nor|No|Every
Rarely ___ such a fine performance.|have I seen|I have seen|I saw|I had seen|seen I have
The plan differs ___ the original in two ways.|from|with|by|at|on
Try as he ___, he could not open the lid.|might|must|should to|ought|need`
  });

  more('punct', {
    1: `The sun is hot.|the sun is hot.|The sun is hot
Is it raining?|Is it raining.|is it raining?
I like Ben.|i like Ben.|I like ben.
We swim on Friday.|We swim on friday.|we swim on Friday.
Stop that!|stop that!|Stop that
How old are you?|How old are you.|how old are you?
Anna has a fish.|anna has a fish.|Anna has a fish
Sam and I ran home.|Sam and i ran home.|sam and I ran home.`,
    2: `How cold it is today!|How cold it is today?|how cold it is today!|How, cold it is today!
Where is Tom's bag?|Where is Toms bag?|Where is Tom's bag.|where is Tom's bag?
She won't share her sweets.|She wont share her sweets.|She wo'nt share her sweets.|She wont' share her sweets.
We saw lions, tigers and bears.|We saw lions tigers and, bears.|We saw, lions tigers and bears.|We saw lions, tigers, and, bears.
I'm going to Wales in June.|Im going to Wales in June.|I'm going to wales in June.|I'm going to Wales in june.
The cat's bowl is empty.|The cats bowl is empty.|The cats bowl' is empty.|The ca'ts bowl is empty.`,
    3: `“I'm hungry,” said Finn.|“Im hungry,” said Finn.|“I'm hungry, said Finn.”|I'm hungry,” said Finn.
Last night, we heard an owl.|Last, night we heard an owl.|Last night we, heard an owl.|Last night we heard, an owl.
Ella said, “It's my turn.”|Ella said, “Its my turn.”|Ella, said “It's my turn.”|Ella said, It's my “turn.”
The bird's wing was hurt.|The birds wing was hurt.|The bird's wing was hurt|The birds wing' was hurt.
In the morning, the snow had gone.|In the, morning the snow had gone.|In the morning the snow, had gone.|In, the morning the snow had gone.
“What a goal!” cried Amir.|“What a goal”! cried Amir.|“What a goal! cried Amir.”|What a goal! “cried Amir.”`,
    4: `Although it was dark, we found the path.|Although, it was dark we found the path.|Although it was dark we, found the path.|Although it was, dark we found the path.
My dog, Biscuit, loves the snow.|My dog Biscuit, loves the snow.|My dog, Biscuit loves the, snow.|My, dog Biscuit, loves the snow.
The teachers' room was full of teachers.|The teacher's' room was full of teachers.|The teachers room was full of teachers.|The teachers' room was full of teacher's.
“Sit down,” said Mum, “and eat your tea.”|“Sit down, said Mum, and eat your tea.”|“Sit down” said Mum “and eat your tea.”|“Sit down,” said Mum, and eat your tea.”
Without a sound, the fox crept away.|Without, a sound the fox crept away.|Without a sound the fox, crept away.|Without a sound the fox crept, away.
They're sure the women's team will win.|Theyre sure the women's team will win.|They're sure the womens' team will win.|They're sure the womens team will win.`,
    5: `The lake was frozen; nobody dared to cross.|The lake was; frozen nobody dared to cross.|The lake was frozen nobody; dared to cross.|The lake; was frozen nobody dared to cross.|The lake was frozen nobody dared; to cross.
Running for the bus, Kai dropped his lunch.|Running, for the bus Kai dropped his lunch.|Running for the bus Kai, dropped his lunch.|Running for, the bus Kai dropped his lunch.|Running for the bus Kai dropped, his lunch.
Bring three things: a pen, a ruler and a rubber.|Bring three things, a pen: a ruler and a rubber.|Bring: three things a pen, a ruler and a rubber.|Bring three things a pen: a ruler, and a rubber.|Bring three: things, a pen a ruler and a rubber.
“Is it true,” asked Beth, “that you can juggle?”|“Is it true, asked Beth, that you can juggle?”|“Is it true” asked Beth “that you can juggle?”|“Is it true,” asked Beth, “that you can juggle”?|“Is it true,” asked Beth, that you can juggle?”
The babies' toys were everywhere.|The baby's' toys were everywhere.|The babies toys were everywhere.|The babies toys' were everywhere.|The babie's toys were everywhere.
Mount Etna, a volcano in Sicily, erupted again.|Mount Etna a volcano in Sicily, erupted again.|Mount Etna, a volcano in Sicily erupted again.|Mount, Etna a volcano in Sicily, erupted again.|Mount Etna a volcano, in Sicily erupted again.`,
    6: `He had one aim: to reach the summit.|He had: one aim to reach the summit.|He had one aim to: reach the summit.|He had one; aim to reach the summit.|He had one aim to reach: the summit.
The house, which had stood empty for years, was sold.|The house which had stood empty for years, was sold.|The house, which had stood empty for years was sold.|The house, which had stood, empty for years was sold.|The house which, had stood empty for years, was sold.
“We've lost,” he sighed. “Let's go home.”|“We've lost, he sighed. Let's go home.”|“Weve lost,” he sighed. “Lets go home.”|“We've lost” he sighed. “Let's go home”.|“We've lost,” he sighed. Let's go home.”
Some people like heat; others prefer the cold.|Some people like; heat others prefer the cold.|Some people like heat others; prefer the cold.|Some people; like heat others prefer the cold.|Some people like heat others prefer; the cold.
The geese's feathers lay beside the farmer's gate.|The geeses' feathers lay beside the farmer's gate.|The geese's feathers lay beside the farmers gate.|The geeses feathers lay beside the farmer's gate.|The geese's feather's lay beside the farmer's gate.
Unless I'm mistaken, that's the last train.|Unless, I'm mistaken that's the last train.|Unless Im mistaken, that's the last train.|Unless I'm mistaken, thats the last train.|Unless I'm mistaken that's, the last train.`
  });

  more('class', {
    2: `verb|The boy kicked a red ball.|kicked|boy|red|ball
noun|A small spider hid there.|spider|small|hid|there
adjective|Dad wore new shoes.|new|wore|Dad|shoes
verb|Two ducks swam away.|swam|two|ducks|away
noun|The happy baby giggled.|baby|happy|giggled|the
adjective|The brave knight fought.|brave|knight|fought|the
verb|Grandad grows big onions.|grows|Grandad|big|onions
adjective|We climbed a steep hill.|steep|climbed|hill|we`,
    3: `adverb|The choir sang loudly.|loudly|choir|sang|the
conjunction|We ran because we were late.|because|ran|were|late
preposition|A spider hung above the door.|above|spider|hung|door
noun|The greedy seagull stole chips.|seagull|greedy|stole|the
verb|The tall giant snored.|snored|tall|giant|the
pronoun|Jack gave it away.|it|Jack|gave|away
adverb|Mum drove carefully home from work.|carefully|Mum|drove|work
adjective|The muddy puppy barked.|muddy|puppy|barked|the`,
    4: `preposition|The ball rolled beneath the sofa.|beneath|ball|rolled|sofa
adverb|The train finally arrived.|finally|train|arrived|the
pronoun|The winner thanked us warmly.|us|winner|thanked|warmly
conjunction|I will wait until you return.|until|wait|will|return
determiner|Several birds flew past quickly.|Several|birds|flew|quickly
adjective|An ancient oak shaded the pond.|ancient|oak|shaded|pond
verb|The frightened deer bolted.|bolted|frightened|deer|the
preposition|She leaned against the cold wall.|against|leaned|cold|wall`,
    5: `modal verb|They should arrive before dark.|should|arrive|before|dark|they
abstract noun|Her patience impressed the coach.|patience|coach|impressed|the|her
adverb|The boat drifted aimlessly downstream with them.|aimlessly|boat|drifted|them|the
relative pronoun|The man who called was angry.|who|man|called|was|angry
conjunction|We left, though the party continued.|though|left|party|continued|the
preposition|He walked towards the old mill.|towards|walked|old|mill|he
adjective|The crowd suddenly fell silent.|silent|crowd|fell|the|suddenly
modal verb|Nobody could hear the bell.|could|hear|nobody|bell|the`,
    6: `abstract noun|The king feared the hatred of his people.|hatred|king|people|feared|his
collective noun|The fleet sailed before the sailors woke.|fleet|sailors|sailed|woke|before
possessive pronoun|The final decision is yours.|yours|final|decision|is|the
adverb|He had almost reached the gate.|almost|reached|had|gate|he
adjective|The path seemed endless to her.|endless|path|seemed|her|to
preposition|Everyone except Dan enjoyed it.|except|everyone|Dan|enjoyed|it
conjunction|Whereas Tim was calm, Jo panicked.|Whereas|Tim|was|calm|panicked
modal verb|She must have forgotten the key.|must|have|forgotten|key|the`
  });

  more('vocab', {
    1: `hop|jump|sleep|eat
look|see|run|hug
mum|mother|baby|sister
nice|kind|bad|hard
cold|chilly|hot|dry
rock|stone|leaf|boat
hat|cap|sock|coat
cry|weep|laugh|clap
road|street|river|hill
cut|snip|stick|lift
boat|ship|bus|bike
bunny|rabbit|puppy|lamb`,
    2: `repair|mend|break|throw|buy
finish|end|start|wait|carry
chilly|cold|hot|windy|spicy
tug|pull|push|drop|float
simple|easy|hard|long|quiet
hurry|rush|rest|hide|trip
tiny|very small|very big|very old|very loud
grin|smile|frown|shout|blink
yummy|tasty|horrid|hungry|round
woods|forest|beach|field|stream
chat|talk|fight|sleep|walk
filthy|dirty|clean|wet|torn
shove|push|pull|catch|hold
bright|shining|gloomy|quiet|small`,
    3: `injure|hurt|heal|carry|scare
silent|quiet|noisy|lonely|hungry
difficult|hard|easy|angry|different
odd|strange|usual|even|equal
gather|collect|scatter|grow|count
tale|story|song|animal|picture
summit|top|bottom|cave|path
wicked|evil|good|clever|burning
reply|answer|ask|repeat|write
nervous|worried|calm|brave|bored
rapid|fast|slow|wild|deep
treasure|riches|rubbish|map|island
wander|roam|stay|wonder|march
gleam|shine|fade|clean|float`,
    4: `ascend|climb|descend|agree|finish
blunder|mistake|success|storm|blanket
compel|force|allow|compete|finish
dwelling|home|well|garden|journey
famished|very hungry|very thirsty|very famous|very tired
hoax|trick|truth|spell|horse
invade|attack|defend|escape|invite
jovial|cheerful|gloomy|royal|youthful
loathe|hate|love|load|fear
modest|humble|boastful|modern|tidy
nimble|agile|clumsy|narrow|hungry
omit|leave out|put in|give up|take over
ruthless|cruel|merciful|careless|truthful
summon|call for|send away|add up|give in`,
    5: `adversary|opponent|ally|advert|adviser|judge
baffled|puzzled|certain|beaten|deaf|bored
coax|persuade|forbid|trick|cover|drive
dejected|downcast|delighted|thrown|expected|refused
eloquent|well-spoken|tongue-tied|elegant|equal|loud
futile|pointless|useful|future|fertile|brief
hostile|unfriendly|welcoming|hospitable|hungry|hasty
inquisitive|curious|uninterested|polite|quiet|clever
lament|mourn|celebrate|limp|argue|repair
mimic|copy|invent|laugh|hide|shrink
opulent|luxurious|shabby|open|see-through|lazy
placid|calm|stormy|plastic|pleasant|flat
remorse|guilt|pride|distance|memory|silence
steadfast|loyal|fickle|speedy|stiff|slow`,
    6: `arduous|difficult|effortless|passionate|dry|lengthy
belligerent|aggressive|peaceful|bell-shaped|generous|bold
clandestine|secret|open|doomed|family|ancient
deride|mock|praise|dismount|receive|remove
enigma|mystery|solution|enemy|machine|illness
fastidious|fussy|easy-going|rapid|fashionable|hungry
impetuous|rash|cautious|rude|poor|important
laconic|brief in speech|long-winded|lazy|milky|musical
nonchalant|unconcerned|anxious|foreign|silent|foolish
opaque|not see-through|transparent|precious|shiny|sharp
penury|poverty|wealth|punishment|stationery|prison
querulous|complaining|contented|questioning|strange|trembling
resilient|able to recover|easily broken|shining|silent|resentful
vindicate|clear of blame|accuse|take revenge|punish|celebrate`
  });

  /* spot the mistake: one misspelling hidden among words that are right */
  var sp = Bank.byId['e-spell'].items;
  Bank.add({
    id: 'e-spot', subject: 'english', skill: 'Spelling', stages: [2, 3, 4, 5, 6], make: function (r, s) {
      var ws = r.shuffle(sp[s].slice()), bad = ws[0], wrong = r.shuffle(bad.slice(1).filter(function (w) { return w.indexOf(' ') < 0 && w.indexOf("'") < 0; }))[0];
      var o = choose(r, s, wrong, ws.slice(1, 6).map(function (w) { return w[0]; }));
      return { q: 'Which word is spelled **wrongly**?', opts: o.opts, ans: o.ans, why: '“' + wrong + '” should be **' + bad[0] + '**.', hideRead: 1 };
    }
  });

  var P = {
    1: [{ t: 'The Big Red Bus', x: 'Ravi and Gran get on a big red bus. They sit at the top, at the front. Ravi can see a park, a pond and six ducks. The bus stops at the zoo. “This is our stop!” says Gran. Ravi waves to the driver.', q: ['What colour is the bus?|red|blue|yellow', 'Who is with Ravi?|Gran|Mum|Dad', 'Where do they sit?|at the top|at the back|by the door', 'How many ducks are there?|six|two|ten', 'Where are they going?|the zoo|the shop|the beach'] },
      { t: 'Pip Plants a Bean', x: 'Pip put a bean in a pot of soil. She gave it some water and put it in the sun. Day after day, she looked. Nothing! Then, one morning, she saw a tiny green shoot. “Hello, bean!” said Pip.', q: ['What did Pip plant?|a bean|a tree|a rose', 'Where did she put the pot?|in the sun|in a box|under her bed', 'What colour was the shoot?|green|brown|red', 'When did she see the shoot?|in the morning|at night|at lunch', 'How did Pip feel at the end?|pleased|cross|scared'] }],
    2: [{ t: 'The Wobbly Tooth', x: 'Oscar had a wobbly tooth. He wobbled it at breakfast. He wobbled it in the car. He wobbled it all through maths, until Miss Lane asked him to stop.\nAt lunchtime Oscar bit into a crunchy apple. Something felt strange. He looked at the apple, and there was his tooth, sticking out like a little white flag! Everyone cheered. Miss Lane gave him a tiny envelope to carry it home in. Oscar put it in his pocket and checked it was still there eleven times before home time.', q: ['What made the tooth come out?|biting an apple|a fall|a toffee|Miss Lane', 'Who is Miss Lane?|Oscar\'s teacher|Oscar\'s mum|a dentist|Oscar\'s sister', 'What is the tooth compared to?|a little white flag|an apple|an envelope|a pocket', 'What was the envelope for?|carrying the tooth|a birthday card|a letter home|holding the apple', 'Why did Oscar keep checking his pocket?|He did not want to lose the tooth.|He was looking for a snack.|He was cold.|He had lost his money.'] }],
    3: [{ t: 'The Boy Who Sold the Wind', x: 'Long ago, in a village by the sea, lived a boy called Ilo who owned nothing but a sack. One still, hot day, when no boat could sail, he walked along the harbour calling, “Wind for sale!”\nThe fishermen laughed. “Show us,” they said.\n“If I open the sack, it will escape,” said Ilo. “Pay me only if the wind comes by morning.” They agreed, for they had nothing to lose.\nThat evening Ilo watched the swallows flying low and the clouds gathering in the west, just as his grandmother had taught him. By dawn the sails were full. The fishermen paid him gladly, and not one of them ever asked to look inside the sack.', q: ['Why could the boats not sail?|There was no wind.|They were broken.|The sea was too rough.|The fishermen were ill.', 'Why did the fishermen agree to the deal?|They would only pay if it worked.|They felt sorry for Ilo.|They had seen inside the sack.|They were afraid of him.', 'How did Ilo know that the wind was coming?|He read the signs in nature.|He heard it in the sack.|A fisherman told him.|He guessed.', 'Who taught Ilo about the weather?|his grandmother|the fishermen|his father|a sailor', 'What was most likely in the sack?|nothing|the wind|fish|gold', 'Which word best describes Ilo?|clever|lazy|cruel|timid'] }],
    4: [{ t: 'Honeybees', x: 'A honeybee colony may hold fifty thousand bees, yet it runs without anyone giving orders. Most of them are workers, and all the workers are female. A worker changes jobs as she ages. At first she cleans the cells and feeds the young. Later she builds wax comb and guards the entrance. Only in the last weeks of her life does she fly out to gather nectar.\nWhen a worker finds a good patch of flowers, she returns and performs a “waggle dance” on the comb. The angle of her dance shows the direction of the flowers compared with the sun, and the length of each waggle shows how far away they are.\nIn her whole life, one summer worker makes only about a twelfth of a teaspoon of honey. A jar on the breakfast table is the work of a great many bees.', q: ['What is a worker\'s first job?|cleaning cells|gathering nectar|guarding the entrance|building comb', 'When does a worker collect nectar?|near the end of her life|as soon as she hatches|only in winter|when the queen tells her', 'What does the angle of the dance show?|the direction of the flowers|the distance to the flowers|the type of flower|the time of day', 'What does the length of each waggle show?|how far away the flowers are|how old the bee is|how much honey there is|where the sun is', 'Why does the writer mention a twelfth of a teaspoon?|to show how little one bee makes|to explain a recipe|to show that bees are lazy|to show that honey is heavy', 'What kind of text is this?|information|a story|a poem|a set of instructions'] }],
    5: [{ t: 'The Understudy', x: 'For eleven weeks Nadia had known every line of a part that was not hers. She had sat in the third row with the script shut on her knee, mouthing the words while Phoebe Carr said them aloud.\nNow Phoebe had lost her voice, and Mr Adeyemi was looking at Nadia over the top of his glasses.\n“Well?” he said. “Can you do it?”\nShe had imagined this moment so often that it felt worn, like a coin. In her imagination she had always said yes at once, rather grandly. What came out was a sort of squeak.\n“I shall take that as agreement,” said Mr Adeyemi.\nFrom the wings, the stage looked enormous. Someone touched her sleeve. It was Phoebe, wrapped in a scarf, holding out a scrap of paper. On it she had written: “The second step creaks. Miss it out. You\'ll be brilliant.”', q: ['What is an understudy?|someone who learns a part in case they are needed|someone who writes plays|someone who sells tickets|someone who paints scenery|someone who teaches drama', 'Why was the script shut on Nadia\'s knee?|She already knew the words.|She was bored.|She had lost her place.|It was too dark to read.|She could not read it.', 'Why did the moment feel “worn, like a coin”?|She had pictured it so many times.|She was very old.|She was holding money.|She was tired of acting.|Her costume was old.', 'What does the squeak suggest?|Nadia was nervous.|Nadia was ill.|The floor was creaky.|Nadia was angry.|A mouse was on stage.', 'Why did Phoebe write a note?|She had lost her voice.|She was too cross to speak.|She was not allowed backstage.|She wanted to keep a secret.|She was practising her writing.', 'Which word best describes Phoebe?|generous|jealous|forgetful|boastful|timid'] }],
    6: [{ t: 'The Longitude Problem', x: 'For centuries, sailors could work out how far north or south they were with reasonable ease, by measuring the height of the sun or of certain stars. How far east or west they had travelled was another matter. This measurement, longitude, defeated the finest minds in Europe, and the cost of getting it wrong was terrible. In 1707 four British warships struck rocks off the Isles of Scilly, and well over a thousand men were drowned.\nIn 1714 Parliament offered a prize of up to £20,000, an immense fortune, for a practical solution. In principle the answer was simple. The Earth turns fifteen degrees every hour, so a navigator who knew both the local time and the time at home could calculate the distance between them. The difficulty was that no clock of the age could keep good time on a rolling, damp, ever-changing sea.\nMost astronomers favoured looking to the heavens instead. It was John Harrison, a carpenter\'s son from Yorkshire with little formal schooling, who devoted his life to building such a clock. His first three were large and ingenious. His fourth looked like an oversized pocket watch, and on a voyage to Jamaica it lost only a few seconds.\nEven so, the judges were slow to be convinced, and kept demanding further proof. Harrison was eighty before he received the last of the money.', q: ['What does longitude measure?|how far east or west something is|how far north or south something is|how deep the sea is|the height of the sun|the speed of a ship', 'Why does the writer mention the 1707 disaster?|to show how serious the problem was|to show that the ships were badly built|to blame the sailors|to describe the Isles of Scilly|to explain how clocks work', 'How far does the Earth turn in two hours?|thirty degrees|fifteen degrees|two degrees|sixty degrees|twenty degrees', 'Why were ordinary clocks no use at sea?|The conditions stopped them keeping good time.|They were too expensive.|Sailors could not read them.|They were banned by Parliament.|They were too small.', 'What does “favoured” mean in this passage?|preferred|disliked|rewarded|invented|ignored', 'What was different about Harrison\'s fourth clock?|It was much smaller.|It was the largest.|It was made of wood.|It used the stars.|It did not work.', 'What does the final paragraph suggest about the judges?|They were reluctant to reward him.|They were generous.|They were close friends of his.|They had forgotten the prize.|They were clockmakers.', 'Which word best describes Harrison?|persistent|careless|privileged|impatient|idle'] },
      { t: 'The Orchard Wall', x: 'It was understood, without ever being said, that nobody climbed the orchard wall. It was not especially high. Its bricks had softened with age and offered a foothold every few inches, as if the wall itself were in favour of the idea. But beyond it lived old Mr Thackeray, and about Mr Thackeray the village children were well informed. He had a dog the size of a calf. He had once been a pirate, or a spy. He had not smiled since the war.\nRosalind, who had lived in the village for only nine days, was informed of none of this. When her kite came down among the apple trees, she simply went up one side of the wall and down the other.\nThe dog was the first to arrive. It was roughly the size of a teapot, and it sat on her foot.\n“He does that,” said a voice. A tall man was holding her kite as carefully as if it had been a bird. “I\'m afraid the tail is torn. I have some ribbon indoors, if you can wait.” He hesitated. “Nobody has ever come over before. I had begun to think the wall was higher than it looked.”\nOn the far side, six children stood in a row with their ears pressed against the bricks. They heard, quite distinctly, somebody laugh. They could not agree, afterwards, on who it had been.', q: ['Why did nobody climb the wall?|They were afraid of Mr Thackeray.|It was too high.|It was about to fall down.|There was a sign forbidding it.|There was nothing beyond it.', 'What does “as if the wall itself were in favour of the idea” suggest?|The wall was easy to climb.|The wall could speak.|The wall was dangerous.|The wall was newly built.|The wall was too smooth.', 'Why did Rosalind climb over so readily?|She had not heard the stories.|She was braver than anyone.|She had been dared to.|She wanted an apple.|She knew Mr Thackeray.', 'What was surprising about the dog?|It was tiny.|It was fierce.|It was enormous.|It was invisible.|It could climb.', 'What does the way he held the kite tell us about Mr Thackeray?|He was gentle.|He was angry.|He was weak.|He was a thief.|He disliked toys.', 'What did he mean by “the wall was higher than it looked”?|He wondered why people stayed away.|He had measured it wrongly.|He wanted to build it higher.|He could not see over it.|He thought Rosalind was very tall.', 'What does “distinctly” mean?|clearly|distantly|faintly|suddenly|nervously', 'What is the main message of the story?|Rumours can be unfair.|Kites are dangerous.|Never climb walls.|Dogs make good guards.|Always obey your elders.'] }]
  };
  var items = Bank.byId['e-read'].items;
  Object.keys(P).forEach(function (s) {
    P[s].forEach(function (p) { var b = []; p.q.forEach(function (l) { b.push(items[s].length); items[s].push({ p: p, l: l.split('|') }); }); Bank.passages[s].push(b); });
  });
})();
