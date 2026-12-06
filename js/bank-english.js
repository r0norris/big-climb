/* English: spelling, grammar, punctuation, vocabulary and reading. All questions and passages written for this app.
   In every line the first choice after the question is the right one. */
(function () {
  function lines(t) { return t.trim().split('\n').map(function (l) { return l.trim().split('|'); }); }
  function E(id, skill, items, make) { for (var k in items) if (typeof items[k] === 'string') items[k] = lines(items[k]); Bank.add({ id: 'e-' + id, subject: 'english', skill: skill, items: items, make: make }); }

  E('spell', 'Spelling', {
    1: `ship|shep|shipp
frog|frogg|frug
rain|rane|rayn
moon|mune|moone
green|grean|grene
jump|jumpp|jummp
said|sed|sayd
they|thay|thei
duck|duk|duc
night|nighte|nigt
play|plai|plae
farm|farme|farmm
book|buk|booc
chip|chipp|chep
light|lighte|liht
was|woz|wos`,
    2: `because|becos|becuse|becaus
people|peeple|poeple|peple
children|childeren|childran|chilldren
money|muny|monney|mony
beautiful|beutiful|beautifull|butiful
could|cood|culd|coud
write|ryte|wrighte|wriet
knee|neee|kne|knea
happily|happyly|happly|hapily
baby|babey|babby|babie
parents|perents|parants|parrents
bottle|bottel|botle|bottal
climb|climbe|climm|klimb
door|doar|doore|dore
sugar|shugar|suger|sugga
every|evry|evrey|everey
water|warter|worter|watter
Wednesday|Wensday|Wendsday|Wednesdey`,
    3: `believe|beleive|beleve|belive
bicycle|bycicle|bicicle|bicycel
different|diffrent|diferent|differant
favourite|favrite|favourit|faverite
interest|intrest|interrest|interist
island|iland|islend|eyeland
library|libary|librery|libarary
minute|minite|minnute|minuit
popular|populer|poppular|populour
question|questoin|quession|qestion
surprise|suprise|surprize|serprise
through|throgh|thruogh|thorugh
thought|thort|thougt|thouhgt
weight|wieght|waight|weihgt
caught|cort|caugt|cought
breakfast|brekfast|breckfast|breakfirst
enough|enuff|enouph|enogh
February|Febuary|Februry|Feburary`,
    4: `accidentally|accidentley|acidentally|accidentaly
disappear|dissappear|disapear|dissapear
experience|experiance|expirience|experence
government|goverment|governmant|govenment
knowledge|knowlege|nowledge|knowladge
mischievous|mischievious|mischeivous|mischivous
occasion|ocassion|occassion|ocasion
possession|posession|possesion|possetion
separate|seperate|separete|seprate
strength|strenth|strenghth|strengh
therefore|therefour|therfore|thereforr
calendar|calendur|calander|calandar
medicine|medisine|medicin|medecine
peculiar|peculier|perculiar|peculliar
address|adress|addres|addrress
business|buisness|busness|bussiness
sentence|sentance|sentense|sentince
probably|probly|probaly|probebly`,
    5: `accommodate|accomodate|acommodate|accommadate|acomodate
committee|commitee|comittee|committe|commitie
conscience|concience|consience|conscense|consciance
definite|definate|deffinite|definit|defenite
embarrass|embarass|embarras|imbarrass|embaress
environment|enviroment|enviornment|environmant|envirroment
excellent|excelent|excellant|exellent|excelant
familiar|familar|familier|fammiliar|familliar
immediately|immediatly|imediately|immedietely|imediatly
language|langauge|languege|langwage|languidge
necessary|neccessary|necesary|neccesary|necessery
parliament|parliment|parlament|parlaiment|parliamant
queue|que|queu|quue|quewe
restaurant|restaraunt|resturant|restaurent|restrant
rhyme|ryhme|rhime|rhym|ryme
stomach|stomache|stomac|stumach|stomack
temperature|temprature|tempreture|temperture|temperatur
yacht|yaht|yatch|yauht|yotch`,
    6: `conscientious|consientious|conscientous|concientious|conscienscious
exaggerate|exagerate|exaggarate|exxagerate|exagerrate
guarantee|garantee|guarentee|gaurantee|guarrantee
harass|harrass|haras|harras|herass
hindrance|hinderance|hindrence|hinderence|hindranse
manoeuvre|manouvre|manoeuver|manuvoeure|manoevre
miscellaneous|miscelaneous|miscellanious|misscellaneous|miscellanous
pronunciation|pronounciation|pronunsiation|prononciation|pronunceation
privilege|priviledge|privelege|privilage|privelige
rhythm|rythm|rhythem|rythym|rhythim
sincerely|sincerly|sinserely|sincearly|sincerley
nuisance|nusiance|nuisence|newsance|nuisanse
twelfth|twelth|twelvth|twelfeth|twelthf
vehicle|vehical|veicle|vehicel|vehickle
leisure|liesure|leasure|leizure|leisuer
occurred|occured|ocurred|occurrd|ocured
perseverance|perseverence|persaverance|perserverance|persevereance
unnecessary|unecessary|unneccessary|unnecesary|unneccesary`
  }, function (r, s, d, it) {
    var o = choose(r, s, it[0], r.shuffle(it.slice(1)));
    return { q: 'Which word is spelled correctly?', opts: o.opts, ans: o.ans, why: 'The correct spelling is **' + it[0] + '**. Cover it, write it, then check it.', hideRead: 1 };
  });

  E('gap', 'Grammar', {
    1: `The cat ___ on the mat.|sat|sit on|seat
I ___ six years old.|am|is|are
We ___ going to the park.|are|is|am
She ___ a red hat.|has|have|having
The dog ran ___ the hill.|up|at|of
I like jam ___ toast.|and|but|if
Two ___ swam in the pond.|ducks|duck|ducking
The sun ___ hot.|is|are|am
He can ___ very fast.|run|runs|running
Yesterday I ___ in the mud.|jumped|jump|jumping
___ is my book.|This|These|Them
Can I have ___ apple?|an|a|some of
The goat ___ my sock!|ate|eat|eated
One bus, two ___.|buses|bus|buss`,
    2: `The bird ___ into the tree yesterday.|flew|fly|flied|flown
I wanted to play, ___ it was raining.|but|or|because|so that
We took an umbrella ___ it was raining.|because|but|or|until
There are three ___ in the garden.|foxes|foxs|fox|foxies
Ben is ___ than his little brother.|taller|tallest|tall|more tall
That is the ___ mountain of them all.|highest|higher|high|more high
She ___ her homework last night.|did|done|do|doing
Would you like tea ___ juice?|or|but|if|because
The ___ tail was muddy.|dog's|dogs|dogs is|dog
They ___ playing football when it got dark.|were|was|is|are being
He spoke very ___.|quietly|quiet|quieter|quietness
I have ___ my lunch.|eaten|ate|eat|eated
All the ___ went home.|children|childs|childrens|child
The baby was ___ to walk.|unable|disable|able not|inable`,
    3: `It was ___ unusual sight.|an|a|and|the a
We stayed inside ___ the storm passed.|until|or|unless|but
The team has ___ every match this year.|won|win|winned|winning
I have lived here ___ 2021.|since|for|from when|during
Neither of them ___ ready.|was|were being|am|be
She ran ___ than anyone else.|faster|more fast|fastest|fastly
The bridge was ___ by the Romans.|built|build|builded|building
The boy ___ bike was stolen felt sad.|whose|who's|which|whom
Please be careful ___ you cross the road.|when|so|or|although
My cousin and ___ went fishing.|I|me|myself|mine
I have ___ that film before.|seen|saw|see|seeing
The cake was shared between my brother and ___.|me|I|my|mine
They had already ___ when we arrived.|left|leave|leaved|leaving
The glass was ___, so we swept it up.|broken|broke|break|breaking`,
    4: `The children put on ___ coats.|their|there|they're|them
___ a lovely day for a picnic.|It's|Its|Its'|It is been
The dog wagged ___ tail.|its|it's|its'|it is
Will you ___ my apology?|accept|except|expect|accepted
I should ___ brought a torch.|have|of|off|has
___ it was cold, we went swimming.|Although|Because|Unless|So
The ___ of the story surprised us all.|effect|affect|affected|effected
We have ___ apples than we need.|fewer|less|least|little
The flock of sheep ___ crossing the lane.|was|were being|am|be
He did the job ___, so we had to start again.|badly|bad|worse|worst
By the time we got there, the shop had ___.|shut|shutted|shuts|shutting
The man ___ lives next door is a pilot.|who|which|whom|whose
You must practise ___ you want to improve.|if|or|but|until
She ___ the ball and it broke the window.|threw|through|throwed|thrown`,
    5: `If I ___ taller, I could reach the shelf.|were|am|be|being|will be
The choir ___ been rehearsing since noon.|has|have being|are|is|having
He is the player ___ we all admire.|whom|which|whose|what|who's
Each of the girls ___ a locker.|has|have|are having|having|were
The medicine had no ___ on him.|effect|affect|affects|effects of|affected
___ having a cold, she sang beautifully.|Despite|Although|Because|However|Unless
The letter was ___ by a famous explorer.|written|wrote|writing|write|writ
I had never ___ so far before.|swum|swam|swim|swimmed|swimming
The answer was ___ to everyone except Tom.|obvious|obviously|obviousness|more obvious than|obviate
She asked whether he ___ help her.|could|can to|helps|helping|could to
You ___ have seen him; he is in France.|can't|must|should|needn't to|would
The path, ___ was steep, led to the castle.|which|who|whose|what|where
No sooner had we sat down ___ the bell rang.|than|then|when|that|as
We were ___ tired to argue.|too|to|two|so|very`,
    6: `Neither the captain nor the players ___ aware of the change.|were|was|is|has been|being
Had I ___ about the delay, I would have left later.|known|knew|know|knowing|been knew
The principal ___ she gave for leaving was the weather.|reason|reasons|reasoning|reasoned|reasonable
Scarcely had the play begun ___ the lights failed.|when|than|then|that|while
The committee, together with its guests, ___ arriving now.|is|am|be|were been|have
She would rather walk ___ wait for the bus.|than|then|that|to|and
The jewels were hidden ___ the floorboards.|beneath|among of|between of|besides|throughout
He insisted that the door ___ locked at all times.|be|is being|was|been|being
It was ___ who found the missing key.|she|her|hers|herself|them
The storm had ___ by morning.|abated|abate|abating|abates|been abate
Of the two routes, this is the ___.|shorter|shortest|short|most short|more shorter
The ice had ___, so the boat could pass.|shrunk|shrank|shrink|shrinked|shrinking
You may borrow it, ___ you return it tomorrow.|provided|despite|however|whereas|except
The scientist's findings ___ published last week.|were|was|is|has been|being`
  }, function (r, s, d, it) {
    var o = choose(r, s, it[1], r.shuffle(it.slice(2)));
    return { q: 'Which word best completes the sentence?\n' + it[0], opts: o.opts, ans: o.ans, why: 'Say it aloud: “' + it[0].replace('___', it[1]) + '”' };
  });

  E('punct', 'Punctuation', {
    1: `The dog is big.|the dog is big.|The dog is big
I am Sam.|i am Sam.|I am sam.
Can you see me?|Can you see me.|can you see me?
We went to London.|We went to london.|we went to London.
My cat is Tom.|my cat is Tom.|My cat is tom.
Where is my hat?|Where is my hat.|where is my hat?
It is hot today.|it is hot today.|It is hot today
Look at that frog!|look at that frog!|Look at that frog`,
    2: `I bought apples, pears and plums.|I bought apples pears, and plums.|I bought, apples pears and plums.|I, bought apples pears and plums.
What a huge spider!|What a huge spider?|What a huge, spider|what a huge spider!
I can't find my shoe.|I cant find my shoe.|I ca'nt find my shoe.|I cant' find my shoe.
The girl's coat is blue.|The girls coat is blue.|The girls coat' is blue.|The gir'ls coat is blue.
On Monday we saw Mrs Hill.|On monday we saw Mrs Hill.|On Monday we saw mrs hill.|on Monday we saw Mrs Hill.
Do you like peas, beans and corn?|Do you like peas beans and corn.|Do you like peas, beans and corn.|Do you, like peas beans and corn?
It's time to go home.|Its time to go home.|Its' time to go home.|it's time to go home.
We didn't see any sharks.|We didnt see any sharks.|We did'nt see any sharks.|We didnt' see any sharks.`,
    3: `“Come here,” said Dad.|“Come here, said Dad.”|Come here,” said Dad.|“Come here” said, Dad.
After lunch, we played chess.|After, lunch we played chess.|After lunch we, played chess.|After lunch we played, chess.
“Where are you going?” asked Mia.|“Where are you going”? asked Mia.|“Where are you going? asked Mia.”|Where are you going? “asked Mia.”
The three boys' bikes were muddy.|The three boy's bikes were muddy.|The three boys bike's were muddy.|The three boys bikes' were muddy.
You'll need a hat, a scarf and gloves.|You'll need a hat a scarf, and gloves.|Youll need a hat, a scarf and gloves.|You'll need, a hat a scarf and gloves.
Suddenly, the lights went out.|Suddenly the, lights went out.|Suddenly the lights, went out.|Suddenly the lights went, out.
“Stop!” shouted the guard.|“Stop”! shouted the guard.|“Stop! shouted the guard.”|Stop! “shouted the guard.”
The horse's mane was black.|The horses mane was black.|The horses' mane's was black.|The horse's mane was black`,
    4: `When the rain stopped, we went outside.|When, the rain stopped we went outside.|When the rain, stopped we went outside.|When the rain stopped we, went outside.
“I think,” said Leo, “that we are lost.”|“I think, said Leo, that we are lost.”|“I think” said Leo “that we are lost.”|“I think,” said Leo, that we are lost.
The children's coats hung by the door.|The childrens' coats hung by the door.|The childrens coats hung by the door.|The children's coats' hung by the door.
Mr Jones, our teacher, plays the drums.|Mr Jones our teacher, plays the drums.|Mr Jones, our teacher plays the drums.|Mr, Jones our teacher, plays the drums.
Let's eat, Grandma!|Lets eat, Grandma!|Let's, eat Grandma!|Lets' eat, Grandma!
Far below, the river glittered.|Far below the, river glittered.|Far, below the river glittered.|Far below the river, glittered.
“Who's there?” she whispered.|“Whose there?” she whispered.|“Who's there”? she whispered.|“Who's there?” She whispered.
The ladies' changing room is closed.|The ladie's changing room is closed.|The ladies changing room' is closed.|The ladys' changing room is closed.`,
    5: `We need the following: rope, a map and a torch.|We need the following, rope: a map and a torch.|We need: the following rope, a map and a torch.|We need the following rope: a map, and a torch.|We need the, following: rope a map and a torch.
My sister, who lives in Leeds, is a vet.|My sister who lives in Leeds, is a vet.|My sister, who lives in Leeds is a vet.|My sister who, lives in Leeds, is a vet.|My sister who lives, in Leeds is a vet.
If you are late, text me.|If, you are late text me.|If you are, late text me.|If you are late text, me.|If you, are late, text me.
The dog (a large poodle) barked loudly.|The dog (a large poodle barked) loudly.|The (dog a large poodle) barked loudly.|The dog a (large poodle) barked loudly.|The dog (a large poodle barked loudly).
The men's race begins at noon.|The mens' race begins at noon.|The mens race begins at noon.|The men's race begin's at noon.|The mens race' begins at noon.
“Hurry up,” called Priya, “or we'll miss it!”|“Hurry up, called Priya, or we'll miss it!”|“Hurry up,” called Priya, “or well miss it!”|“Hurry up” called Priya “or we'll miss it!”|“Hurry up,” called Priya, or we'll miss it!”
To my surprise, the door was open.|To, my surprise the door was open.|To my surprise the door, was open.|To my, surprise the door was open.|To my surprise the, door was open.
The foxes' den was hidden by brambles; there were four cubs inside.|The foxe's den was hidden by brambles; there were four cubs inside.|The foxes' den was hidden; by brambles there were four cubs inside.|The foxes den was hidden by brambles; there were four cubs inside.|The foxes' den was hidden by brambles there; were four cubs inside.`,
    6: `It was late; nevertheless, we carried on.|It was late, nevertheless; we carried on.|It was; late nevertheless, we carried on.|It was late nevertheless we; carried on.|It was late; nevertheless we carried, on.
The witness, however, had seen everything.|The witness however, had seen everything.|The witness, however had seen everything.|The, witness however, had seen everything.|The witness however had, seen everything.
There was only one problem: nobody had a key.|There was: only one problem nobody had a key.|There was only one: problem nobody had a key.|There was only one problem nobody: had a key.|There was only, one problem nobody had a key.
“If it's yours,” said Omar, “take it.”|“If its yours,” said Omar, “take it.”|“If it's yours” said Omar, “take it”.|“If it's your's,” said Omar, “take it.”|“If it's yours, said Omar, take it.”
Exhausted, hungry and cold, the climbers turned back.|Exhausted hungry, and cold the climbers turned back.|Exhausted, hungry and cold the climbers, turned back.|Exhausted, hungry, and, cold the climbers turned back.|Exhausted hungry and cold the climbers, turned back.
The twins' father is Mr Cross's brother.|The twin's father is Mr Crosses brother.|The twins father is Mr Cross's brother.|The twins' father is Mr Cros's brother.|The twins' father is Mr Crosss' brother.
The well-known author signed forty-two books.|The well known-author signed forty-two books.|The well-known author signed forty two-books.|The well-known-author signed fortytwo books.|The wellknown author signed forty-two books.
Having packed her bag, Ines left without a word.|Having packed, her bag Ines left without a word.|Having, packed her bag Ines left without a word.|Having packed her bag Ines, left without a word.|Having packed her bag Ines left, without a word.`
  }, function (r, s, d, it) {
    var o = choose(r, s, it[0], r.shuffle(it.slice(1)));
    return { q: s === 1 ? 'Which sentence is written the right way?' : 'Which sentence is punctuated correctly?', opts: o.opts, ans: o.ans, why: 'The right one is: ' + it[0], wide: 1, hideRead: 1 };
  });

  E('class', 'Grammar', {
    2: `verb|The frog **leapt** over the log.|leapt|frog|log|over
noun|The old castle fell down.|castle|old|fell|down
adjective|A tiny mouse ran past.|tiny|mouse|ran|past
verb|My granny bakes lovely bread.|bakes|granny|lovely|bread
adjective|The soup was hot.|hot|soup|was|the
noun|She quickly ate the pizza.|pizza|quickly|ate|she`,
    3: `adverb|The tortoise slowly crossed the road.|slowly|tortoise|crossed|road
conjunction|I was cold, so I wore a hat.|so|cold|wore|hat
preposition|The cat slept under the table.|under|slept|cat|the
adjective|The fierce wind shook the trees.|fierce|wind|shook|trees
pronoun|Anna knew that he was right.|he|Anna|knew|right
verb|The sleepy owl blinked twice.|blinked|sleepy|owl|twice`,
    4: `pronoun|Give the parcel to them tomorrow.|them|parcel|give|tomorrow
determiner|Every student passed easily.|Every|student|passed|easily
adverb|They often visit the old museum.|often|visit|old|museum
preposition|We walked through dark woods.|through|walked|dark|woods
conjunction|Stay here while I fetch help.|while|stay|here|fetch
adjective|The weary travellers finally rested.|weary|travellers|finally|rested`,
    5: `modal verb|You might need a warmer coat.|might|need|warmer|coat|you
relative pronoun|The house that Jack built is tall.|that|house|built|is|tall
adverb|She is extremely good at chess.|extremely|good|is|chess|at
abstract noun|His bravery amazed the crowd.|bravery|crowd|amazed|the|his
preposition|The treasure lay beyond the hills.|beyond|lay|treasure|hills|the
adverb|Perhaps the bus has broken down.|Perhaps|bus|has|broken|the`,
    6: `abstract noun|The judge praised the honesty of both men.|honesty|judge|praised|men|both
adverb|The rather elderly knight fell asleep.|rather|elderly|knight|fell|the
possessive pronoun|The blame was entirely hers.|hers|blame|entirely|was|the
collective noun|A swarm of angry bees chased him.|swarm|bees|angry|chased|him
conjunction|He smiled, although his heart ached.|although|smiled|heart|ached|his
adjective|They reached the remote village safely.|remote|village|safely|reached|they`
  }, function (r, s, d, it) {
    var o = choose(r, s, it[2], r.shuffle(it.slice(3)));
    return { q: 'Which word is ' + (/^[aeiou]/.test(it[0]) ? 'an ' : 'a ') + it[0] + ' in this sentence?\n' + it[1].replace(/\*/g, ''), opts: o.opts, ans: o.ans, why: { verb: 'A verb is a doing or being word.', noun: 'A noun names a person, place or thing.', adjective: 'An adjective describes a noun.', adverb: 'An adverb tells you how, when, how often or how much.', conjunction: 'A conjunction joins ideas together.', preposition: 'A preposition shows where or when something is.', pronoun: 'A pronoun stands in for a noun.', determiner: 'A determiner comes before a noun and says which or how many.', 'modal verb': 'A modal verb shows how possible or certain something is.', 'relative pronoun': 'A relative pronoun links extra information to a noun.', 'abstract noun': 'An abstract noun names an idea or feeling you cannot touch.', 'possessive pronoun': 'A possessive pronoun shows who something belongs to.', 'collective noun': 'A collective noun names a group.' }[it[0]] + ' Here it is **' + it[2] + '**.' };
  });

  E('vocab', 'Vocabulary', {
    1: `big|large|red|wet
happy|glad|sad|slow
fast|quick|soft|cold
small|little|loud|long
shut|close|open|jump
sad|unhappy|jolly|fast
start|begin|stop|eat
shout|yell|sit|hide
ill|sick|well|tall
smell|sniff|see|hop`,
    2: `angry|cross|kind|sleepy|tidy
scared|afraid|brave|hungry|clean
clever|smart|silly|heavy|late
shiny|sparkling|dull|broken|soft
tired|sleepy|awake|noisy|early
leap|jump|crawl|whisper|paint
rich|wealthy|poor|handsome|busy
sly|sneaky|honest|clumsy|warm
gift|present|shop|ribbon|party
speak|talk|listen|read|point
correct|right|wrong|neat|last
enormous|huge|tiny|round|old`,
    3: `ancient|very old|modern|hidden|broken
courage|bravery|anger|kindness|luck
damp|moist|dry|dark|crisp
fortunate|lucky|famous|wealthy|clever
vanish|disappear|arrive|paint|polish
feast|banquet|famine|snack|market
grumble|complain|laugh|whisper|admit
gloomy|dark|cheerful|quiet|narrow
assist|help|hinder|copy|follow
annual|yearly|daily|boring|special
drowsy|sleepy|thirsty|clumsy|grumpy
peculiar|strange|normal|pretty|proud`,
    4: `reluctant|unwilling|eager|relaxed|careless
abundant|plentiful|scarce|fragile|distant
conceal|hide|reveal|mend|collect
weary|exhausted|cautious|lively|suspicious
fragile|delicate|sturdy|valuable|fragrant
humorous|funny|damp|serious|generous
boast|brag|float|apologise|argue
hazardous|dangerous|safe|hazy|helpful
imitate|copy|annoy|invent|avoid
tranquil|peaceful|noisy|see-through|trembling
obstinate|stubborn|obedient|obvious|clumsy
feeble|weak|powerful|foolish|strict`,
    5: `candid|honest|secretive|sugary|brief|cautious
frugal|thrifty|wasteful|fragile|fruitful|friendly
diligent|hard-working|lazy|delicate|bright|gentle
lofty|high|empty|spacious|light|lucky
meagre|scanty|generous|unkind|eager|hungry
novice|beginner|expert|priest|author|neighbour
ponder|think|paddle|wander|delay|weigh
serene|calm|serious|frantic|royal|distant
vacant|empty|occupied|holiday|lazy|huge
wrath|anger|joy|decoration|fear|illness
zealous|enthusiastic|envious|bored|jealous|striped
obscure|unclear|famous|rude|obedient|obvious`,
    6: `benevolent|kind|violent|wealthy|cruel|cautious
superfluous|unnecessary|essential|excellent|fluent|watery
ominous|threatening|hopeful|huge|silent|forgetful
taciturn|quiet|talkative|polite|tactful|secret
alleviate|ease|worsen|lift|accuse|avoid
impartial|fair|biased|incomplete|impatient|broken
lucid|clear|lucky|confusing|shiny|slippery
ephemeral|short-lived|everlasting|feverish|feminine|ghostly
gregarious|sociable|shy|greedy|religious|hungry
jubilant|overjoyed|miserable|youthful|ancient|judging
meticulous|careful|sloppy|ridiculous|tiny|metallic
prudent|wise|rude|reckless|proud|old-fashioned`
  }, function (r, s, d, it) {
    var o = choose(r, s, it[1], r.shuffle(it.slice(2)));
    return { q: 'Which word means the same as **' + it[0] + '**?', opts: o.opts, ans: o.ans, why: '**' + it[0] + '** means ' + it[1] + '.' };
  });

  /* prompt|right|wrong... */
  E('forms', 'Word forms', {
    1: `One dog, two ___.|dogs|dog|doges
One cat, three ___.|cats|catz|cat
One box, two ___.|boxes|boxs|box
I jump. Yesterday I ___.|jumped|jump|jumpt
I play. Yesterday I ___.|played|plaid|play
I look. I am ___.|looking|looked|lookin
I sing. I am ___.|singing|singed|sings
Tall, taller, ___.|tallest|tallerer|tall
Not happy is ___.|unhappy|dishappy|nohappy
Not kind is ___.|unkind|diskind|kindless`,
    2: `One baby, two ___.|babies|babys|babyes|baby
One leaf, lots of ___.|leaves|leafs|leavs|leafes
One mouse, three ___.|mice|mouses|mices|mouse
One tooth, two ___.|teeth|tooths|teeths|toothes
I go. Yesterday I ___.|went|goed|gone|wented
I buy. Yesterday I ___.|bought|buyed|brought|boughted
“Do not” can be written as ___.|don't|do'nt|dont'|dont
“I will” can be written as ___.|I'll|Ill|I'l|Il'l
I hope. I am ___.|hoping|hopeing|hopping|hopein
I run. I am ___.|running|runing|runeing|runnin
Full of care is ___.|careful|carefull|careless|carful
Happy, happier, ___.|happiest|happyest|most happier|happyist
I ___ a noise.  (listened)|heard|herd|hard|hered
The wind ___ my hat off.|blew|blue|blow|blewed
I can ___ the sea.|see|sea|sew|cee
We went ___ the shop.|to|too|two|tow`,
    3: `One wolf, two ___.|wolves|wolfs|wolfes|wolve
One goose, two ___.|geese|gooses|geeses|goose
The opposite of “appear” is ___.|disappear|unappear|misappear|inappear
The opposite of “correct” is ___.|incorrect|uncorrect|discorrect|imcorrect
To spell wrongly is to ___.|misspell|unspell|dispell|mispell
To do again is to ___.|redo|undo|misdo|predo
I think. Yesterday I ___.|thought|thinked|thunk|though
I catch. Yesterday I ___.|caught|catched|cought|catch
I ate a ___ of cake.|piece|peace|peice|peas
I ate a juicy ___.|pear|pair|pare|peer
A knight may ride a horse at ___.|night|knight|nite|nigh
The ___ was sunny all week.|weather|whether|wether|whither
I ___ the ball hard.|threw|through|throw|thru
Do not ___ the plate!|break|brake|brick|breaks
“They are” can be written as ___.|they're|their|there|theyr'e
“Could not” can be written as ___.|couldn't|could'nt|couldnt|coudn't`,
    4: `The opposite of “legal” is ___.|illegal|unlegal|dislegal|inlegal
The opposite of “regular” is ___.|irregular|unregular|disregular|inregular
The opposite of “possible” is ___.|impossible|unpossible|inpossible|dispossible
The noun made from “invent” is ___.|invention|invential|inventing|inventive
The noun made from “decide” is ___.|decision|decidion|decisive|decidal
The adjective made from “danger” is ___.|dangerous|dangerful|dangery|endanger
The adjective made from “fame” is ___.|famous|fameous|famed up|fameful
The adverb made from “gentle” is ___.|gently|gentlely|gentley|gentleness
The adverb made from “angry” is ___.|angrily|angryly|angerly|anger
The opposite of “polite” is ___.|impolite|unpolite|dispolite|inpolite
The sailor tied a ___.|knot|not|nott|naught
The queen had a long ___.|reign|rain|rein|rayne
Please ___ a letter to Gran.|write|right|rite|wright
He was too ___ to lift the box.|weak|week|weke|weeck
We climbed to the ___ of the hill.|peak|peek|pique|peke
One thief, two ___.|thieves|thiefs|theives|thiefes`,
    5: `One cactus, two ___.|cacti|cactis|cactus's|cactae|cacties
The noun made from “explain” is ___.|explanation|explaination|explainment|explanatory|explaining
The noun made from “brave” is ___.|bravery|braveness of|bravity|bravement|bravely
The verb made from “strength” is ___.|strengthen|strengthise|strongify|enstrength|strong
The verb made from “simple” is ___.|simplify|simplise|simplen|simply|simplicity
The adjective made from “mystery” is ___.|mysterious|mysteryous|mystical of|mysterful|mystify
The adjective made from “benefit” is ___.|beneficial|benefitful|beneficious|benefited|benefiting
The ___ taught us for three years.  (head teacher)|principal|principle|principel|prinsipal|princeple
The ___ class went on the trip.|whole|hole|holl|wole|hool
He gave me good ___.  (a suggestion)|advice|advise|advize|adwice|advises
You must ___ the piano daily.|practise|practice|practiss|practize|practis
The ship lay ___ in the harbour.  (not moving)|stationary|stationery|stationry|stationarey|stationory
We walked down the church ___.|aisle|isle|I'll|aile|ile
The noun made from “choose” is ___.|choice|chose|choosal|choosing of|chosen
We had apple crumble for ___.|dessert|desert|desserte|dezert|deserts
The noun made from “arrive” is ___.|arrival|arrivement|arriving at|arrivation|arrived`,
    6: `One crisis, two ___.|crises|crisises|crisis's|crisi|crisies
One phenomenon, two ___.|phenomena|phenomenons of|phenomenas|phenomenae|phenomeni
The noun made from “persevere” is ___.|perseverance|perseveration of|perseverment|perseverity|persevering
The noun made from “generous” is ___.|generosity|generousity|generation|generousment|generously
The noun made from “anxious” is ___.|anxiety|anxiousity|anxiousment|anxiously|anxity
The adjective made from “controversy” is ___.|controversial|controversious|controversible|controversive|controverted
The adjective made from “courtesy” is ___.|courteous|courtesious|courtly of|courtesial|courtesyful
The verb made from “clear”, meaning to explain, is ___.|clarify|clearify|clarise|enclear|clarity
The verb made from “critic” is ___.|criticise|criticate|critify|critique of|critical
Her kind remark was a ___.  (praise)|compliment|complement|complament|complimint|complementary
The town ___ voted to build a library.|council|counsel|consul|counsil|councel
The film had little ___ on me.|effect|affect|effict|afect|affection
He wanted to ___ his guilt with a smile.|disguise|disgise|disgust|disguys|diguise
The road ahead was perfectly ___.|straight|strait|strate|straigt|strayed
The opposite of “mortal” is ___.|immortal|unmortal|dismortal|inmortal|mortality
The rider pulled on the ___.|reins|reigns|rains|rans|reighns`
  }, function (r, s, d, it) {
    var o = choose(r, s, it[1], r.shuffle(it.slice(2)));
    return { q: 'Choose the right word for the gap.\n' + it[0], opts: o.opts, ans: o.ans, why: 'The answer is **' + it[1] + '**.', hideRead: s > 1 };
  });

  /* ---------- reading ---------- */
  var P = {
    1: [{ t: 'The Goat on the Hill', x: 'Meg is a goat. She lives on a hill. Meg likes to eat grass, but best of all she likes to eat socks! One day, Meg ate a long red sock. “That was my sock!” said Dan. Meg gave a big burp.', q: ['What is Meg?|a goat|a dog|a girl', 'Where does Meg live?|on a hill|in a shed|by the sea', 'What does Meg like to eat best?|socks|grass|jam', 'What colour was the sock?|red|blue|green', 'What did Meg do at the end?|She burped.|She slept.|She ran away.'] },
      { t: 'Rain Day', x: 'It is raining. Drip, drop, drip! Zak puts on his yellow boots. He jumps in a big puddle. Splash! Now his sister Bea is wet too. Bea laughs and jumps in. Mum has two towels ready by the door.', q: ['What is the weather like?|rainy|sunny|snowy', 'What colour are the boots?|yellow|red|black', 'Who is Bea?|Zak\'s sister|Zak\'s mum|Zak\'s dog', 'How does Bea feel?|happy|cross|sleepy', 'Why does Mum have towels?|to dry them|to cook tea|to clean boots'] }],
    2: [{ t: 'The Lost Owl', x: 'Tess was walking home through the woods when she heard a small, sad hoot. A baby owl was sitting on the path, blinking its round orange eyes. It had fallen out of its nest.\nTess did not touch it. She knew that the ranger, Mr Finch, would know what to do, so she ran to his hut. He brought a ladder and a soft glove. Very gently, he lifted the owl back into the tree. That night, Tess heard two hoots from the woods. One was deep and one was tiny.', q: ['Why was the owl on the path?|It had fallen from its nest.|It was looking for food.|It was asleep.|It wanted to meet Tess.', 'What colour were the owl\'s eyes?|orange|yellow|brown|green', 'Who is Mr Finch?|a ranger|a teacher|a farmer|Tess\'s dad', 'Why did he wear a soft glove?|so he did not hurt the owl|because it was snowing|because he was cold|to climb the ladder', 'Who do you think made the deep hoot?|the owl\'s parent|Tess|Mr Finch|the baby owl'] },
      { t: 'How to Grow a Sunflower', x: 'Sunflowers are easy to grow. First, fill a small pot with soil. Next, push one seed into the soil, about as deep as your fingertip. Put the pot somewhere sunny and water it when the soil feels dry.\nAfter a week or two, a green shoot will pop up. When the plant is as tall as your hand, move it outside. Tie it to a stick so the wind does not knock it over. Some sunflowers grow taller than a grown-up!', q: ['What do you do first?|fill a pot with soil|water the seed|tie it to a stick|move it outside', 'How deep should the seed go?|as deep as a fingertip|as deep as your hand|on top of the soil|to the bottom of the pot', 'When should you water it?|when the soil is dry|every hour|only at night|when it is windy', 'Why do you need a stick?|to hold the plant up|to dig a hole|to measure the pot|to scare birds', 'What does this text do?|It tells you how to do something.|It tells a story.|It is a poem.|It sells you a plant.'] }],
    3: [{ t: 'The Lighthouse Keeper\'s Cat', x: 'Every evening, when the sky turned the colour of plums, old Captain Brack climbed the one hundred and twelve steps to light the lamp. Every evening, Biscuit the cat climbed with him, stopping on step sixty for a rest.\nOne stormy night the Captain slipped and hurt his ankle. He could not stand. Outside, the wind howled and a ship\'s horn sounded, closer than it should have been. Biscuit looked at the Captain. Then she raced up the stairs without stopping once and threw herself at the big brass switch. Light swept over the waves. The horn sounded again, but this time it was further away.', q: ['What time of day did the Captain light the lamp?|evening|morning|noon|midnight', 'What did Biscuit usually do on step sixty?|She rested.|She ate.|She slipped.|She turned back.', 'Why could the Captain not light the lamp that night?|He had hurt his ankle.|He had fallen asleep.|The lamp was broken.|He was on the ship.', 'Why was it important that the horn sounded “further away”?|The ship was now safe.|The ship had sunk.|The Captain was going deaf.|The storm was over.', 'Which word best describes Biscuit?|brave|lazy|grumpy|timid', 'What does “howled” tell you about the wind?|It was loud and strong.|It was gentle.|It was warm.|It had stopped.'] },
      { t: 'Hedgehogs at Night', x: 'Hedgehogs are nocturnal, which means they are awake at night and asleep during the day. An adult has about 5,000 spines. When it is frightened, it curls into a tight ball so that only the spines show.\nHedgehogs eat beetles, caterpillars and worms, which makes them popular with gardeners. They can walk over a kilometre in one night looking for food. In winter there is little to eat, so they hibernate in nests of leaves. If you want to help, leave a small gap under your fence, and always check a bonfire before it is lit.', q: ['What does “nocturnal” mean?|awake at night|covered in spines|asleep all winter|fond of gardens', 'What does a hedgehog do when it is frightened?|It curls into a ball.|It runs away.|It hisses and bites.|It digs a hole.', 'Why do gardeners like hedgehogs?|They eat insects and grubs.|They dig the soil.|They scare cats.|They plant seeds.', 'Why do hedgehogs hibernate in winter?|Food is hard to find.|The nights are too short.|They lose their spines.|They are frightened of snow.', 'Why should you check a bonfire before lighting it?|A hedgehog might be inside.|The wood might be wet.|It might be too large.|The leaves could blow away.', 'Why might a gap under a fence help?|Hedgehogs can travel to find food.|It lets water out.|It lets worms escape.|It keeps foxes out.'] }],
    4: [{ t: 'The Map in the Attic', x: 'Nobody had opened the trunk for forty years, or so Grandad claimed. Its lid groaned as Asha lifted it, releasing a smell of dust and old oranges. Inside lay a moth-eaten blanket, a chipped blue teacup and, rolled tight as a cigar, a map.\n“Ah,” said Grandad, a little too casually. “I wondered where that had got to.”\nAsha spread it across the floorboards. It showed their own village, but not quite as she knew it. Where the post office should have been, there was a pond. Where the pond should have been, someone had drawn a small red cross.\n“Grandad,” she said slowly, “what is under the pond?”\nHe polished his glasses for a very long time. “Fetch your wellingtons,” he said at last.', q: ['How long had the trunk supposedly been closed?|forty years|fourteen years|four years|a hundred years', 'What does “a little too casually” suggest about Grandad?|He knew more than he was saying.|He was bored by the map.|He was feeling ill.|He had never seen the map.', 'How was the map different from the real village?|The pond was in a different place.|The village was bigger.|The names were missing.|The roads were red.', 'Why might Grandad have polished his glasses “for a very long time”?|He was deciding what to say.|They were extremely dirty.|He could not see the map.|He was hoping she would leave.', 'What is likely to happen next?|They will go to the pond.|They will put the map away.|Grandad will go to sleep.|Asha will go to the post office.', 'Which phrase is a simile?|rolled tight as a cigar|a chipped blue teacup|a small red cross|a moth-eaten blanket'] },
      { t: 'The Great Stink', x: 'In the summer of 1858, London smelled so terrible that Parliament nearly had to move. For years, waste from homes and factories had poured straight into the River Thames. When a heatwave arrived, the river began to reek. Curtains in Parliament were soaked in chemicals to hide the smell, but it did little good.\nThe politicians could no longer ignore the problem. They asked an engineer named Joseph Bazalgette to design a new system of sewers. He worked out how wide the main tunnels needed to be and then made them larger than necessary, in case the city grew. It did. Parts of his brick-built network are still in use today, more than 150 years later.', q: ['What caused the smell?|waste in the river|broken chimneys|old curtains|rotting food in markets', 'Why did the smell become so much worse in 1858?|The weather was very hot.|Parliament moved.|New sewers were built.|The river flooded.', 'What does “reek” mean?|smell strongly|dry up|overflow|sparkle', 'Why did politicians finally act?|The smell affected them directly.|Bazalgette demanded it.|The city had stopped growing.|The curtains were ruined.', 'Why was it wise to build larger tunnels than necessary?|London\'s population increased.|They were cheaper to build.|They looked more impressive.|Bricks were too small.', 'What does the last sentence tell you about the sewers?|They were very well made.|They were soon replaced.|They were never finished.|They were made of metal.'] }],
    5: [{ t: 'Crossing the Ice', x: 'The lake had been frozen for eleven days when Tomas decided to cross it. His father had forbidden it, of course, but his father was on the far shore with a broken sledge and the medicine for Tomas\'s sister, and the road around would take until nightfall.\nHe tested each step before trusting it with his weight. Near the bank the ice was white and silent. Further out it darkened, and he could see black water sliding beneath, patient as a cat. Once, a crack ran past him with a sound like a whip, and he stood quite still, counting his own heartbeats until they slowed.\nHe thought of turning back. Then he thought of Lena\'s breathing, thin and quick as a bird\'s, and he lay down flat, spread his arms, and began to crawl.\nWhen at last his mittens touched frozen reeds, a lantern swung above him. His father said nothing at all. He only took off his own coat and wrapped it around his son.', q: ['Why did Tomas choose to cross the lake?|It was quicker than the road.|He wanted an adventure.|His father told him to.|The road was blocked.|He was lost.', 'What does “patient as a cat” suggest about the water?|It seemed to be waiting for him to fall.|It was warm and gentle.|It was completely still.|It made a purring noise.|It was friendly.', 'Why was darker ice more frightening?|It was thinner.|It was slippery.|It was older.|It was nearer the bank.|It was covered in snow.', 'Why did Tomas lie down flat?|to spread his weight|to rest|to hide|to look at the water|to keep warm', 'What made him decide to keep going?|the thought of his sister|the sound of a whip|the sight of the lantern|fear of his father|the cold', 'What does the father\'s silence most likely show?|He was overcome with feeling.|He had not noticed Tomas.|He was too angry ever to forgive him.|He had lost his voice.|He was bored.'] },
      { t: 'The Clever Crow', x: 'For centuries, people used “bird-brained” as an insult. Crows suggest we should think again. In laboratory tests, New Caledonian crows have bent pieces of wire into hooks to lift food from a tube, a skill that many young children find difficult. Others have dropped stones into a container of water, raising the level until a floating treat came within reach.\nCrows also have remarkable memories for faces. In one well-known American study, researchers wore a particular mask while catching and releasing crows. Years later, birds on the same campus still scolded anyone wearing that mask, including crows too young to have been there at the time. They had apparently learned the grudge from others.\nScientists are cautious about comparing animal minds with our own. Even so, the evidence suggests that a small brain, efficiently packed, can achieve surprising things.', q: ['Why does the writer mention the word “bird-brained”?|to show that people have underestimated birds|to insult crows|to explain where crows live|to prove that birds have no brains|to make a joke about scientists', 'How did dropping stones help the crows?|It raised the water level.|It broke the container.|It frightened other birds.|It made the treat sink.|It bent the wire.', 'What is surprising about the young crows in the mask study?|They scolded a mask they had never seen used.|They wore the masks.|They could not fly.|They liked the researchers.|They forgot the mask quickly.', 'What does “grudge” mean here?|a lasting feeling of dislike|a loud call|a type of nest|a clever trick|a small reward', 'What is the writer\'s view of crows?|impressed|frightened|bored|disgusted|jealous', 'What does “cautious” tell you about the scientists?|They avoid making claims too quickly.|They are afraid of crows.|They do not like experiments.|They disagree with the evidence.|They work slowly.'] }],
    6: [{ t: 'The Clockmaker\'s Apprentice', x: 'Mr Ferris did not believe in praise. In the eight months since Edith had come to work for him, he had offered her precisely one kind word, and that had been addressed to the kettle. So when he placed the Admiral\'s clock on her bench and said, “Yours, I think,” she assumed she had misheard.\nIt was a magnificent, disagreeable object. Its walnut case was as tall as her shoulder and its painted moon wore an expression of permanent disappointment. Three clockmakers had already pronounced it beyond repair.\nEdith worked through the afternoon and on into the lamplight, laying out each brass wheel in the order she removed it, as a general might arrange his troops. Nothing was broken. Nothing was even worn. It was well past ten when she noticed a single hair, finer than thread and quite white, wound around the smallest pinion of all.\nShe drew it out with tweezers and held her breath. The clock cleared its throat. Then, with the air of someone resuming an interrupted conversation, it began to tick.\n“Took me nine days,” said a voice from the doorway. Mr Ferris was holding two cups of tea. “When I was your age.” He set one down beside her, inspected the moon, and went to bed without another word. Edith noticed that he had given her the cup without the chip.', q: ['What does “that had been addressed to the kettle” tell the reader about Mr Ferris?|He had never actually praised Edith.|He talked to himself because he was lonely.|He was fond of making tea.|He was confused by old age.|He thought Edith was lazy.', 'Why did Edith assume she had misheard?|She did not expect to be trusted with such a job.|The shop was extremely noisy.|Mr Ferris spoke another language.|She had been asleep.|She knew the clock was his.', 'What stopped the clock from working?|a hair caught in the mechanism|a broken wheel|a worn spring|a missing pinion|damp in the walnut case', 'Which phrase makes the clock seem like a person?|The clock cleared its throat.|Its walnut case was as tall as her shoulder.|Nothing was even worn.|laying out each brass wheel|finer than thread', 'What does “Took me nine days” suggest?|Mr Ferris had once faced the same kind of test.|Mr Ferris thought Edith was slow.|The clock had been in the shop for nine days.|Edith had worked for nine days.|Mr Ferris could not mend clocks.', 'What is the significance of the cup without the chip?|It was a quiet sign of respect.|It proved the shop was wealthy.|It showed that he disliked tea.|It had been a gift from the Admiral.|It was the only clean one.', 'Which word is closest in meaning to “pronounced” as it is used here?|declared|whispered|pretended|spelled|demanded'] },
      { t: 'Salt', x: 'It sits on almost every table, costs next to nothing and is rarely given a second thought. Yet for most of human history salt was among the most valuable substances on Earth, and the search for it shaped roads, cities and even governments.\nIts importance lay in preservation. Before refrigeration, salting was one of the few dependable ways to stop meat and fish from spoiling. A town with salt could survive a hard winter; an army with salt could march. It is hardly surprising, then, that rulers saw an opportunity. In France, a deeply unpopular salt tax known as the gabelle endured for centuries. Its rates varied so wildly between regions that smuggling became a way of life, and even dogs were trained to carry salt across boundaries.\nThe substance has left its mark on our language, too. The word “salary” comes from the Latin for salt, although the popular tale that Roman soldiers were actually paid in it rests on remarkably little evidence. English place names ending in “wich”, such as Nantwich and Droitwich, are often associated with salt production.\nToday, most of the salt we produce never goes near food. It is used to make chemicals, to treat water and to clear ice from roads. Having once been guarded by soldiers, it is now scattered by lorries.', q: ['What is the main idea of the first paragraph?|Salt is ordinary now but was once precious.|Salt has always been cheap.|Salt is bad for your health.|Salt is difficult to find.|Salt is found on tables in every country.', 'Why was salt so important before refrigeration?|It kept food from going bad.|It made food taste pleasant.|It melted ice.|It was used as money everywhere.|It kept armies warm.', 'Why did smuggling become common in France?|Salt was taxed at very different rates in different areas.|Salt was illegal everywhere.|Dogs needed salt.|There was no salt in France.|Soldiers refused to guard it.', 'What is the writer\'s attitude to the story about Roman soldiers?|doubtful|convinced|amused and certain|angry|uninterested', 'What does “endured” mean in this passage?|lasted|suffered|improved|collapsed|spread', 'What is the effect of the final sentence?|It contrasts how salt was treated then and now.|It warns drivers about ice.|It explains how lorries work.|It suggests soldiers drive lorries.|It proves salt is still valuable.', 'Which is given as a modern use of salt?|treating water|paying wages|training dogs|building roads|naming towns'] },
      { t: 'The Last Ferry', x: 'By the time the Harrow children reached the quay, the ferry was already a smudge of light on the water.\n“That,” said Constance, setting down her suitcase with great care, “was entirely your fault.”\nWilf, who was nine and had only stopped to rescue a crab, said nothing. The crab, which was in his pocket, said nothing either.\nThe quay emptied quickly. A man in oilskins coiled a rope, glanced at them, seemed about to speak, and thought better of it. Gulls settled along the harbour wall like a disapproving jury. Beyond them the island lay low and dark, with a single lamp burning at its northern tip. Aunt Verity would be standing beneath it. Aunt Verity, they had been warned, did not care for lateness.\n“We could row,” said Wilf.\n“We could not.”\n“There\'s a boat.”\nThere was, in the sense that a collection of planks was holding a quantity of water off the sea bed. Constance regarded it. She thought of her new shoes, of the two miles of black water, and of her mother\'s face at the station, smiling so hard that it must have hurt. “Look after him, Connie.”\nShe sat down on the suitcase and, for the first time that day, moved over to make room.\n“Show me this crab, then,” she said.', q: ['Why did the children miss the ferry?|Wilf had stopped to help a crab.|Constance\'s suitcase was too heavy.|The ferry left early.|They went to the wrong quay.|Aunt Verity had delayed them.', 'What does the description of the gulls suggest?|The children felt they were being judged.|The gulls were hungry.|A trial was about to begin.|The gulls were frightened.|The harbour was cheerful.', 'What does the writer imply about the boat?|It was not fit to use.|It belonged to Aunt Verity.|It was brand new.|It was too large to row.|It had a hole for crabs.', 'How was their mother really feeling at the station?|upset but hiding it|delighted to be rid of them|bored with waiting|angry with Wilf|excited about the island', 'What does Constance\'s action at the end show?|Her feelings towards Wilf have softened.|She has decided to row.|She is too tired to stand.|She wants to keep the crab.|She has given up on reaching the island for ever.', 'Which word best describes the tone of “The crab, which was in his pocket, said nothing either”?|humorous|tragic|threatening|scientific|furious', 'What does “thought better of it” mean?|changed his mind|had a clever idea|felt healthier|remembered something|disliked the children'] }]
  };
  var items = {}; Bank.passages = {};
  Object.keys(P).forEach(function (s) {
    items[s] = []; Bank.passages[s] = [];
    P[s].forEach(function (p) { var b = []; p.q.forEach(function (l) { b.push(items[s].length); items[s].push({ p: p, l: l.split('|') }); }); Bank.passages[s].push(b); });
  });
  Bank.add({
    id: 'e-read', subject: 'english', skill: 'Reading', passage: 1, items: items, make: function (r, s, d, it) {
      var o = choose(r, s, it.l[1], r.shuffle(it.l.slice(2)));
      return { passage: { title: it.p.t, text: it.p.x }, q: it.l[0], opts: o.opts, ans: o.ans, why: 'The best answer is: ' + it.l[1] + (/[.!?]$/.test(it.l[1]) ? '' : '.') + ' Go back to the text and find the part that tells you.', wide: 1 };
    }
  });
})();
