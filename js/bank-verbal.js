/* Verbal reasoning: meanings, word-building, codes, sequences and logic. */
(function () {
  function lines(t) { return t.trim().split('\n').map(function (l) { return l.trim().split('|'); }); }
  function V(id, skill, items, make) { for (var k in items) items[k] = lines(items[k]); Bank.add({ id: 'v-' + id, subject: 'verbal', skill: skill, items: items, make: make }); }
  function G(id, skill, stages, make) { Bank.add({ id: 'v-' + id, subject: 'verbal', skill: skill, stages: stages, make: make }); }
  var AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  V('opp', 'Opposites', {
    1: `hot|cold|red|big
up|down|left|on
big|small|tall|wet
wet|dry|rain|blue
day|night|sun|week
in|out|at|box
fast|slow|run|car
happy|sad|kind|funny
open|shut|door|big
old|new|cold|red`,
    2: `empty|full|box|light|clean
early|late|soon|clock|quick
heavy|light|big|strong|dark
noisy|quiet|loud|drum|busy
push|pull|shove|door|throw
smooth|rough|soft|flat|shiny
asleep|awake|tired|bed|dream
find|lose|look|keep|hide
laugh|cry|smile|joke|shout
deep|shallow|wide|water|long
thick|thin|fat|heavy|round
brave|cowardly|strong|bold|kind`,
    3: `arrive|depart|reach|travel|wait
ancient|modern|old|dusty|famous
victory|defeat|prize|battle|success
polite|rude|kind|quiet|proud
expand|shrink|stretch|grow|explode
generous|selfish|giving|rich|friendly
guilty|innocent|sorry|criminal|judge
increase|decrease|more|improve|add
rare|common|unusual|raw|special
borrow|lend|take|steal|buy
bitter|sweet|sour|sharp|cold
accept|refuse|agree|receive|give`,
    4: `maximum|minimum|most|medium|total
permanent|temporary|lasting|fixed|solid
flexible|rigid|bendy|strong|soft
praise|criticise|applaud|pray|thank
seldom|often|rarely|never|once
artificial|natural|false|plastic|clever
transparent|opaque|clear|glassy|thin
plentiful|scarce|many|full|useful
advance|retreat|progress|attack|arrive
ally|enemy|friend|street|partner
humble|boastful|modest|poor|shy
ascend|descend|climb|mount|approve`,
    5: `hostile|friendly|angry|foreign|warlike|unkind
optimistic|pessimistic|hopeful|visual|cheerful|perfect
voluntary|compulsory|willing|charitable|free|optional
trivial|important|minor|silly|puzzling|tiny
contract|expand|agreement|sign|shrink|reduce
barren|fertile|empty|dry|desert|noble
amateur|professional|beginner|sporting|unpaid|keen
coarse|fine|rough|rude|path|direction
deny|admit|refuse|argue|lie|forbid
solemn|cheerful|serious|calm|holy|tired
timid|bold|shy|quiet|nervous|mild
vague|precise|unclear|foggy|tired|fashionable`,
    6: `conspicuous|hidden|obvious|suspicious|bright|noticeable
verbose|concise|wordy|spoken|fluent|noisy
frivolous|serious|playful|generous|fruity|silly
lethargic|energetic|sleepy|deadly|slow|metallic
novel|familiar|book|new|written|original
abhor|adore|detest|avoid|fear|board
turbulent|calm|stormy|violent|cloudy|rapid
dearth|abundance|shortage|death|expense|affection
clandestine|open|secret|destined|illegal|silent
credulous|sceptical|trusting|honest|believable|foolish
arid|humid|parched|sandy|hot|barren
mitigate|aggravate|lessen|soothe|migrate|confuse`
  }, function (r, s, d, it) {
    var o = choose(r, s, it[1], r.shuffle(it.slice(2)));
    return { q: 'Which word is the opposite of **' + it[0] + '**?', opts: o.opts, ans: o.ans, why: 'The opposite of **' + it[0] + '** is **' + it[1] + '**.' };
  });

  /* a,b,c|d,e,f|a+d : one word from each set */
  function pair(qs, why) {
    return function (r, s, d, it) {
      var ans = it[2].split('+'), A = it[0].split(','), B = it[1].split(',');
      if (s < 5) { A = [ans[0]].concat(A.filter(function (x) { return x !== ans[0]; })).slice(0, s < 3 ? 2 : 3); B = [ans[1]].concat(B.filter(function (x) { return x !== ans[1]; })).slice(0, s < 3 ? 2 : 3); }
      A = r.shuffle(A); B = r.shuffle(B);
      return { q: qs, opts: A.concat(B), split: A.length, ans: [A.indexOf(ans[0]), A.length + B.indexOf(ans[1])], why: why(ans) };
    };
  }
  V('join', 'Building words', {
    1: `sun,cat|set,leg|sun+set
foot,red|ball,cup|foot+ball
rain,dog|bow,leg|rain+bow
bed,fish|room,sky|bed+room
star,hen|fish,mud|star+fish
cup,sun|cake,log|cup+cake
snow,cat|man,pig|snow+man
tooth,hat|brush,sky|tooth+brush`,
    2: `butter,milk|fly,run|butter+fly
lady,queen|bird,fish|lady+bird
pan,pot|cake,bread|pan+cake
tea,milk|pot,bowl|tea+pot
sea,mud|side,edge|sea+side
jelly,jam|fish,bird|jelly+fish
hand,arm|bag,box|hand+bag
pop,bang|corn,seed|pop+corn`,
    3: `key,lock,door|hole,gap,dig|key+hole
grand,big,tall|father,cousin,boy|grand+father
wheel,tyre,car|barrow,digger,cart|wheel+barrow
earth,soil,mud|quake,shake,wobble|earth+quake
hedge,lawn,tree|hog,pig,cow|hedge+hog
lip,mouth,nose|stick,pen,glue|lip+stick
tooth,gum,tongue|ache,hurt,sore|tooth+ache
thunder,fog,mist|storm,cloudy,gust|thunder+storm`,
    4: `car,van,bus|pet,dog,cat|car+pet
for,to,by|get,take,have|for+get
pass,fail,try|port,harbour,dock|pass+port
cart,wagon,truck|wheel,horse,ride|cart+wheel
no,yes,maybe|where,why,what|no+where
pat,tap,hit|tern,gull,duck|pat+tern
can,may,will|did,do,does|can+did`,
    5: `par,bogey,tee|don,doff,wear|par+don
mar,spoil,ruin|ket,kit,kin|mar+ket
pal,mate,chum|ace,king,ten|pal+ace
leg,arm,toe|end,stop,halt|leg+end
bar,rod,pole|gain,win,lose|bar+gain
tar,pitch,road|get,grab,fetch|tar+get
off,on,out|ice,snow,frost|off+ice
kid,child,boy|nap,sleep,doze|kid+nap
sea,lake,pond|son,girl,niece|sea+son
man,lad,guy|age,year,era|man+age`,
    6: `imp,elf,troll|lore,tale,myth|imp+lore
cur,dog,hound|rent,lease,hire|cur+rent
not,never,nor|ice,water,steam|not+ice
dam,wall,weir|age,old,time|dam+age
fat,thin,slim|her,him,them|fat+her
hat,cap,bonnet|red,blue,pink|hat+red
gene,cell,atom|rate,speed,pace|gene+rate
war,fight,duel|den,lair,nest|war+den
per,each,all|form,shape,size|per+form
rot,decay,mould|ate,fed,dined|rot+ate
disc,ring,hoop|over,under,above|disc+over
car,bus,lorry|nation,country,state|car+nation`
  }, pair('Choose one word from each group to make one new word. The word from the first group comes first.', function (a) { return a[0] + ' + ' + a[1] + ' = **' + a[0] + a[1] + '**.'; }));

  V('near', 'Word meanings', {
    3: `quick,tall,loud|rapid,short,heavy|quick+rapid
hide,jump,mend|repair,seek,land|mend+repair
road,tree,cup|mug,leaf,car|cup+mug
evil,holy,ugly|wicked,clean,pretty|evil+wicked
rest,work,play|relax,lunch,test|rest+relax
silent,angry,muddy|furious,golden,empty|angry+furious
simple,tricky,new|easy,tiny,fair|simple+easy
shop,farm,ship|boat,barn,money|ship+boat`,
    4: `halt,walk,climb|stop,crawl,ladder|halt+stop
brief,loud,kind|short,letter,gentleman|brief+short
error,pencil,test|mistake,pupil,marker|error+mistake
fracture,bandage,doctor|break,ward,pill|fracture+break
summit,valley,river|peak,bridge,slope|summit+peak
cunning,bold,gentle|crafty,weak,cold|cunning+crafty
aroma,flavour,colour|smell,red,tongue|aroma+smell
seize,drop,throw|grab,smile,kick|seize+grab`,
    5: `elude,allow,deny|permit,chase,crash|allow+permit
abandon,rescue,gather|desert,forest,jungle|abandon+desert
compel,invite,delay|force,guest,party|compel+force
idle,eager,icy|lazy,melted,busy|idle+lazy
purchase,sell,owe|buy,shop,customer|purchase+buy
rival,partner,coach|opponent,team,judge|rival+opponent
stern,bow,mast|strict,sail,cabin|stern+strict
novel,poem,verse|new,page,chapter|novel+new
minute,hour,second|tiny,clock,week|minute+tiny
sufficient,lonely,extra|enough,crowded,less|sufficient+enough`,
    6: `grave,coffin,funeral|serious,cheerful,flowery|grave+serious
refrain,verse,tune|abstain,paint,dance|refrain+abstain
content,empty,bored|satisfied,yawning,angry|content+satisfied
emulate,annoy,exclude|imitate,please,include|emulate+imitate
resilient,brittle,dull|tough,sharp,fluid|resilient+tough
impede,insist,hasten|obstruct,walk,suggest|impede+obstruct
console,game,confuse|comfort,play,explain|console+comfort
entrance,corridor,ceiling|delight,window,floor|entrance+delight
shrewd,spiteful,tame|astute,wild,generous|shrewd+astute
futile,fertile,future|pointless,past,productive|futile+pointless
wane,wax,wince|diminish,applaud,laugh|wane+diminish
arduous,ardent,arid|difficult,wintry,humid|arduous+difficult`
  }, pair('Choose two words, one from each group, that are closest in meaning.', function (a) { return '**' + a[0] + '** and **' + a[1] + '** can mean the same thing.'; }));

  V('anal', 'Linking ideas', {
    1: `Bird is to nest as dog is to…|kennel|bone|cat
Hat is to head as sock is to…|foot|hand|shoe
Cow is to moo as duck is to…|quack|pond|swim
Sun is to day as moon is to…|night|star|sky
Cat is to kitten as dog is to…|puppy|bark|kennel
Bee is to buzz as snake is to…|hiss|grass|long
One is to two as three is to…|four|five|nine
Glove is to hand as boot is to…|foot|leg|rain`,
    2: `Hot is to cold as up is to…|down|high|over|warm
Fish is to swim as bird is to…|fly|nest|wing|sing
Eye is to see as ear is to…|hear|head|noise|ring
Sheep is to lamb as cow is to…|calf|bull|milk|field
Pen is to write as knife is to…|cut|fork|sharp|spoon
Bread is to baker as meat is to…|butcher|cow|shop|sausage
Finger is to hand as toe is to…|foot|leg|nail|shoe
Apple is to fruit as carrot is to…|vegetable|orange|rabbit|soup`,
    3: `Author is to book as artist is to…|painting|brush|museum|colour
Week is to day as year is to…|month|birthday|clock|season ticket
Fur is to bear as feathers are to…|eagle|pillow|wing|nest
Petal is to flower as page is to…|book|writer|paper|word
Captain is to ship as pilot is to…|plane|airport|cloud|uniform
Den is to fox as hive is to…|bee|honey|sting|flower
Hungry is to eat as tired is to…|sleep|yawn|bed|night
Thermometer is to temperature as clock is to…|time|hands|wall|tick`,
    4: `Chapter is to novel as scene is to…|play|actor|stage|curtain
Caterpillar is to butterfly as tadpole is to…|frog|pond|fish|newt egg
Paris is to France as Rome is to…|Italy|Spain|Europe|pizza
Teacher is to school as surgeon is to…|hospital|patient|scalpel|ambulance
Triangle is to three as hexagon is to…|six|five|eight|shape
Kilometre is to distance as litre is to…|volume|water|weight|bottle
Seldom is to rarely as often is to…|frequently|never|once|usual
Deer is to herd as wolf is to…|pack|cub|howl|forest`,
    5: `Archipelago is to islands as constellation is to…|stars|planets|space|telescope|sky
Drought is to rain as famine is to…|food|hunger|farmers|crops fail|war
Botanist is to plants as geologist is to…|rocks|maps|gems shop|weather|countries
Tepid is to hot as dim is to…|bright|dark|stupid|light bulb|cool
Conductor is to orchestra as coach is to…|team|bus|whistle|football|driver
Mare is to stallion as ewe is to…|ram|lamb|sheep|wool|billy
Skin is to human as bark is to…|tree|dog|wood|leaf|shout
Prologue is to beginning as epilogue is to…|end|middle|author|chapter|play`,
    6: `Cacophony is to sound as stench is to…|smell|noise|taste|silence|rubbish
Miser is to generosity as coward is to…|courage|fear|money|danger|running
Ornithologist is to birds as entomologist is to…|insects|words|fish|fossils|teeth
Apex is to summit as nadir is to…|lowest point|highest point|north|mountain|side
Equine is to horse as bovine is to…|cow|pig|sheep|dog|goat
Anonymous is to name as bankrupt is to…|money|bank|debt|business|fame
Pen is to swan as vixen is to…|fox|badger|wolf|deer|hare
Thaw is to ice as evaporate is to…|water|steam|cloud|heat|snow`
  }, function (r, s, d, it) { var o = choose(r, s, it[1], r.shuffle(it.slice(2))); return { q: it[0], opts: o.opts, ans: o.ans, why: 'Work out how the first pair go together, then match it: ' + it[0].replace('…', ' **' + it[1] + '**.') }; });

  V('best', 'Word meanings', {
    2: `The ___ puppy chewed every shoe in the house.|naughty|sleepy|paper|square
Put on your coat because it is ___ outside.|chilly|boiling|tasty|empty
The ___ old bridge shook as we crossed it.|wobbly|hungry|sleepy|yummy
We whispered so we would not ___ the baby.|wake|paint|climb|buy
The snail moved ___ along the wall.|slowly|loudly|angrily|quickly
I was so ___ that I ate three sandwiches.|hungry|full|tidy|tall`,
    3: `The ___ crowd cheered when the goal went in.|delighted|silent|bored|empty
The detective searched for ___ at the scene.|clues|jokes|meals|clouds
The desert was so ___ that nothing could grow.|dry|crowded|rainy|noisy
She ___ the heavy box across the floor.|dragged|whispered|sipped|folded
The king wore a ___ crown covered in jewels.|splendid|shabby|sleepy|invisible
We made a ___ to meet at noon.|plan|mistake|puddle|noise`,
    4: `The ___ vase had to be wrapped in soft cloth.|delicate|sturdy|worthless|rubbery
The explorers had to ___ their water because little was left.|ration|waste|paint|spill
His ___ answer told us nothing useful.|vague|detailed|clear|honest
The ___ soldier refused to leave his friend behind.|loyal|cowardly|careless|lazy
The thick fog ___ our view of the mountains.|obscured|improved|painted|heard
The judge listened to both sides so as to be ___.|fair|late|loud|famous`,
    5: `The ___ instructions left everybody puzzled.|ambiguous|straightforward|helpful|legible|simple
After days of rain, the river was in danger of ___ its banks.|bursting|painting|climbing|freezing|drying
The ___ traveller had visited over sixty countries.|seasoned|inexperienced|reluctant|homesick|anxious
Her ___ remarks hurt his feelings deeply.|spiteful|flattering|soothing|grateful|silent
The scientist made a ___ that changed medicine for ever.|breakthrough|blunder|complaint|sandwich|promise
The castle's ___ walls had withstood many attacks.|formidable|flimsy|crumbling|paper|temporary`,
    6: `The witness gave a ___ account, so the jury believed every word.|credible|dubious|contradictory|fanciful|garbled
The ___ heat made even the lizards seek shade.|oppressive|mild|welcome|feeble|gentle
Having lost twice already, the team remained ___ and trained harder.|undeterred|discouraged|defeated|indifferent|idle
The museum's ___ collection took three days to see properly.|extensive|meagre|modest|sparse|limited
Because the evidence was ___, the case was dismissed.|insufficient|overwhelming|conclusive|abundant|compelling
He apologised in a ___ manner that convinced nobody.|half-hearted|sincere|heartfelt|genuine|moving`
  }, function (r, s, d, it) { var o = choose(r, s, it[1], r.shuffle(it.slice(2))); return { q: 'Choose the word that best completes the sentence.\n' + it[0], opts: o.opts, ans: o.ans, why: 'Look for the clue in the sentence. “' + it[0].replace('___', it[1]) + '”' }; });

  /* ---- odd ones out: groups chosen so that no word fits two of them ---- */
  var CAT = {
    easy: { animals: 'cat,dog,pig,cow,hen,fox', colours: 'red,blue,green,pink,black', food: 'bread,cheese,jam,soup,cake', clothes: 'hat,coat,sock,scarf,vest', toys: 'doll,kite,yo-yo,teddy,puzzle' },
    mid: { instruments: 'drum,violin,flute,trumpet,piano,harp', transport: 'bus,train,tram,lorry,ferry,van', weather: 'rain,snow,fog,hail,sleet', furniture: 'table,chair,sofa,wardrobe,bookcase', fruit: 'apple,pear,plum,mango,grape', 'parts of the body': 'elbow,knee,ankle,wrist,shoulder' },
    hard: { trees: 'oak,beech,willow,birch,sycamore,elm', metals: 'iron,copper,tin,zinc,aluminium', 'types of poem': 'sonnet,limerick,haiku,ballad,ode', birds: 'heron,sparrow,wren,magpie,thrush', 'units of measurement': 'metre,gram,litre,mile,ounce', 'kinds of boat': 'canoe,yacht,dinghy,barge,kayak', jobs: 'plumber,surgeon,architect,barrister,chef' }
  };
  G('odd', 'Odd ones out', [1, 2, 3, 4, 5, 6], function (r, s) {
    var C = CAT[s < 3 ? 'easy' : s < 5 ? 'mid' : 'hard'], k = r.some(Object.keys(C), 3), a = r.some(C[k[0]].split(','), 3), two = s >= 4;
    if (two) { var w = [r.pick(C[k[1]].split(',')), r.pick(C[k[2]].split(','))], l = r.shuffle(a.concat(w)); return { q: 'Three of these words are linked in some way.\nChoose the **two** odd ones out.', opts: l, ans: w.map(function (x) { return l.indexOf(x); }), why: a.join(', ') + ' all belong to the group “' + k[0] + '”.' }; }
    if (s === 1) a = a.slice(0, 3); var o = r.pick(C[k[1]].split(',')), m = r.shuffle(a.concat([o]));
    return { q: 'Which is the odd one out?', opts: m, ans: [m.indexOf(o)], why: a.join(', ') + ' all belong to the group “' + k[0] + '”. ' + o + ' does not.' };
  });

  /* ---- letters and codes ---- */
  function alpha() { return '<p class="alpha" aria-label="The alphabet">' + AZ.split('').join(' ') + '</p>'; }
  G('lseq', 'Letter patterns', [1, 2, 3, 4, 5, 6], function (r, s, d) {
    if (s === 1) { var i = r.int(0, 20), n = AZ[i + 3]; return { q: 'What letter comes next?\n' + AZ[i] + ', ' + AZ[i + 1] + ', ' + AZ[i + 2] + ', ?', opts: null, why: 'Say the alphabet: ' + AZ.slice(i, i + 4).split('').join(', ') + '.', ...choose(r, s, n, r.shuffle([AZ[i + 4], AZ[i + 5] || 'A', AZ[i + 1]])) }; }
    if (s < 4) { var st = s === 2 ? (d < .5 ? 1 : 2) : r.pick([2, 3, -1, -2]), a = st > 0 ? r.int(0, 25 - 4 * st) : r.int(-4 * st, 25), L = [0, 1, 2, 3, 4].map(function (j) { return AZ[a + j * st]; }), e = a + 4 * st; return Object.assign({ q: 'What letter comes next?\n' + L.slice(0, 4).join(', ') + ', ?', fig: alpha(), why: 'The letters move ' + (st > 0 ? 'forward' : 'back') + ' ' + Math.abs(st) + ' each time. Next is ' + L[4] + '.' }, choose(r, s, L[4], ([e + 1, e - 1, e + 2, e - 2, e + 3, e - 3, e + 4, e - 4].filter(function (x) { return x >= 0 && x < 26; }).map(function (x) { return AZ[x]; })))); }
    var p = r.pick([1, 2, 3]), m = r.pick([-1, -2, -3, 2, 3]), A = r.int(0, 25 - 4 * p), B = m > 0 ? r.int(0, 25 - 4 * m) : r.int(-4 * m, 25), g = s === 6 && r.chance(.5);
    var off = g ? [0, 1, 3, 6, 10] : [0, 1, 2, 3, 4].map(function (x) { return x * p; }); if (g) A = r.int(0, 15);
    var S = off.map(function (x, j) { return AZ[A + x] + AZ[B + j * m]; }), x = A + off[4], y = B + 4 * m, w = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [-2, 0], [0, 2], [2, 0], [0, -2]].map(function (v) { return (AZ[x + v[0]] || '') + (AZ[y + v[1]] || ''); }).filter(function (z) { return z.length === 2; });
    return Object.assign({ q: 'What comes next in the sequence?\n' + S.slice(0, 4).join(', ') + ', ?', fig: alpha(), why: 'Look at each letter separately. The first letters move forward ' + (g ? '1, 2, 3, then 4' : p + ' each time') + '. The second letters move ' + (m > 0 ? 'forward ' : 'back ') + Math.abs(m) + ' each time. Next is ' + S[4] + '.' }, choose(r, s, S[4], r.shuffle(w)));
  });
  var WORDS = { 3: 'CAT,DOG,SUN,HEN,BOX,JAM,PIG,MAP,CUP,FIN'.split(','), 4: 'FROG,LAMP,SHIP,TREE,BIRD,MILK,GOAT,DESK,HAND,COLD'.split(','), 5: 'TIGER,PLANT,BREAD,CLOUD,STONE,RIVER,HORSE,LEMON'.split(','), 6: 'CASTLE,BRIDGE,GARDEN,WINTER,PLANET,MARKET,SILVER,ROCKET'.split(',') };
  G('code', 'Codes', [3, 4, 5, 6], function (r, s, d) {
    var w = r.some(WORDS[s], 2), sh = s === 3 ? [1] : s === 4 ? [r.pick([1, 2, -1])] : s === 5 ? r.pick([[2], [-2], [1, -1], [3]]) : r.pick([[1, -1], [2, -2], [1, 2, 3], [-1, 1], [3, -1]]);
    function enc(t, k) { return t.split('').map(function (c, i) { return AZ[(AZ.indexOf(c) + k[i % k.length] + 26) % 26]; }).join(''); }
    var a = enc(w[1], sh), bad = [enc(w[1], sh.map(function (x) { return -x; })), enc(w[1], sh.map(function (x) { return x + 1; })), enc(w[1], sh.map(function (x) { return x - 1; })), a.slice(0, -1) + AZ[(AZ.indexOf(a.slice(-1)) + 1) % 26], AZ[(AZ.indexOf(a[0]) + 25) % 26] + a.slice(1), a[0] + AZ[(AZ.indexOf(a[1]) + 1) % 26] + a.slice(2)];
    var desc = sh.length > 1 ? 'The letters move by ' + sh.map(function (x) { return (x > 0 ? '+' : '−') + Math.abs(x); }).join(', ') + ', then repeat.' : 'Each letter moves ' + (sh[0] > 0 ? 'forward ' : 'back ') + Math.abs(sh[0]) + '.';
    if (s > 3 && r.chance(.4)) { var others = r.shuffle(WORDS[s].filter(function (x) { return w.indexOf(x) < 0; })); return Object.assign({ q: 'In a secret code, **' + w[0] + '** is written **' + enc(w[0], sh) + '**.\nWhat word does **' + a + '** stand for?', fig: alpha(), why: desc + ' Go the other way to undo it: ' + w[1] + '.' }, choose(r, s, w[1], others)); }
    return Object.assign({ q: 'In a secret code, **' + w[0] + '** is written **' + enc(w[0], sh) + '**.\nHow would you write **' + w[1] + '** in the same code?', fig: alpha(), why: desc + ' So ' + w[1] + ' becomes ' + a + '.' }, choose(r, s, a, r.shuffle(bad)));
  });
  G('lettersum', 'Codes', [2, 3, 5, 6], function (r, s, d) {
    var v = r.some(s < 4 ? [1, 2, 3, 4, 5, 6] : [2, 3, 4, 5, 6, 8, 10, 12], 5), L = 'ABCDE'.split(''), i = r.some([0, 1, 2, 3, 4], 3), t, txt;
    if (s === 2) { t = v[i[0]] + v[i[1]]; txt = L[i[0]] + ' + ' + L[i[1]]; } else if (s === 3) { t = v[i[0]] + v[i[1]] + v[i[2]]; txt = L[i[0]] + ' + ' + L[i[1]] + ' + ' + L[i[2]]; } else { t = v[i[0]] * v[i[1]] - v[i[2]]; txt = L[i[0]] + ' × ' + L[i[1]] + ' − ' + L[i[2]]; if (t < 0) { t = v[i[0]] * v[i[1]] + v[i[2]]; txt = txt.replace('−', '+'); } }
    var key = v.map(function (x, j) { return L[j] + ' = ' + x; }).join(',  ');
    return Object.assign({ q: 'Each letter stands for a number.\n**' + key + '**\nWhat is ' + txt + '?', why: 'Swap each letter for its number, then work it out: ' + t + '.' }, numOpts(r, s, t, [t + 1, t - 1, t + 2, t + v[i[0]]]));
  });
  G('numrel', 'Number logic', [4, 5, 6], function (r, s, d) {
    var R = s === 4 ? r.pick([['a+b', function (a, b) { return a + b; }, 'Add the outside numbers'], ['a*b', function (a, b) { return a * b; }, 'Multiply the outside numbers']]) : r.pick([['', function (a, b) { return a * b; }, 'Multiply the outside numbers'], ['', function (a, b) { return 2 * (a + b); }, 'Add the outside numbers, then double'], ['', function (a, b) { return a * b - 1; }, 'Multiply the outside numbers, then take away 1'], ['', function (a, b) { return a * b + a; }, 'Multiply the outside numbers, then add the first']]);
    function tri() { var a = r.int(3, 9), b = r.int(2, 9); while (b === a) b = r.int(2, 9); return [a, R[1](a, b), b]; }
    var x = tri(), y = tri(), z = tri(), f = function (t, h) { return t[0] + '  [' + (h ? '?' : t[1]) + ']  ' + t[2]; }, a = z[1];
    return Object.assign({ q: 'The middle number is made from the outside numbers in the same way each time. Find the missing number.\n**' + f(x) + '**\n**' + f(y) + '**\n**' + f(z, 1) + '**', why: R[2] + ': ' + a + '.' }, numOpts(r, s, a, [z[0] + z[2], z[0] * z[2], a + 1, a - 1, a + 2].filter(function (n) { return n !== a; })));
  });

  /* ---- logic ---- */
  var N = ['Amy', 'Bilal', 'Cara', 'Dan', 'Eve', 'Finn'];
  G('order', 'Logic puzzles', [1, 2, 3, 4, 5, 6], function (r, s, d) {
    var T = r.pick([['taller than', 'tallest', 'shortest'], ['older than', 'oldest', 'youngest'], ['faster than', 'fastest', 'slowest']]), n = s === 1 ? 2 : s < 4 ? 3 : s < 6 ? 4 : 5, p = r.some(N, n), c = [];
    if (s === 1) { var top = r.chance(.5); return { q: p[0] + ' is ' + T[0] + ' ' + p[1] + '. Who is the ' + (top ? T[0].replace(' than', '') : { tallest: 'shorter', oldest: 'younger', fastest: 'slower' }[T[1]]) + ' one?', opts: p, ans: [top ? 0 : 1], why: p[0] + ' is ' + T[0] + ' ' + p[1] + '.' }; }
    var rev = { 'taller than': 'shorter than', 'older than': 'younger than', 'faster than': 'slower than' }[T[0]];
    for (var i = 0; i < n - 1; i++) c.push(s > 3 && r.chance(.5) ? p[i + 1] + ' is ' + rev + ' ' + p[i] + '.' : p[i] + ' is ' + T[0] + ' ' + p[i + 1] + '.');
    var w = n === 3 ? r.pick([0, 2]) : r.int(0, n - 1), ord = ['', 'second ', 'third ', 'fourth '], lab = w === 0 ? T[1] : w === n - 1 ? T[2] : ord[w] + T[1], o = r.shuffle(p);
    return { q: r.shuffle(c).join(' ') + '\nWho is the ' + lab + '?', opts: o, ans: [o.indexOf(p[w])], why: 'Write them in order: ' + p.join(', then ') + '. The ' + lab + ' is ' + p[w] + '.' };
  });
  var DAY = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], MON = 'January,February,March,April,May,June,July,August,September,October,November,December'.split(',');
  G('days', 'Logic puzzles', [2, 3, 4, 5], function (r, s, d) {
    var t = r.int(0, 6), k = s === 2 ? r.pick([1, -1]) : s === 3 ? r.pick([2, 3, -2]) : r.int(8, 20), a = (t + k + 70) % 7, q = s === 2 ? 'Today is ' + DAY[t] + '. What day ' + (k > 0 ? 'is it tomorrow?' : 'was it yesterday?') : s === 5 ? 'The day before yesterday was ' + DAY[(t + 5) % 7] + '. What day will it be in ' + k + ' days\' time?' : 'Today is ' + DAY[t] + '. What day ' + (k > 0 ? 'will it be in ' + k + ' days?' : 'was it ' + -k + ' days ago?');
    return Object.assign({ q: q, why: (s === 5 ? 'Today must be ' + DAY[t] + '. ' : '') + (k > 7 ? 'Every 7 days it is the same day again, so count on ' + k % 7 + ' from ' + DAY[t] + ': ' : 'Count along the days: ') + DAY[a] + '.' }, choose(r, s, DAY[a], r.shuffle(DAY.filter(function (_, i) { return i !== a; }))));
  });
  G('sched', 'Logic puzzles', [5, 6], function (r, s, d) { // multi-step, month based
    var V = r.some(['peas', 'beans', 'beetroot', 'leeks', 'carrots', 'onions'], 4), m = r.int(3, 6), off = [0, 1, 2, 3], O = off.map(function (x) { return m + x; }), w = r.int(1, 2), who = r.pick(['Farah', 'Mr Lowe', 'Ivy']);
    var cl = [who + ' picks each crop in a different month and sells it ' + ['the month after', 'two months after'][w - 1] + ' picking it.', 'The ' + V[1] + ' are picked in ' + MON[O[1]] + '.', 'The ' + V[0] + ' are picked one month before the ' + V[1] + '.', 'The ' + V[3] + ' are picked one month after the ' + V[2] + '.', 'The ' + V[2] + ' are picked one month after the ' + V[1] + '.'];
    var i = r.pick([0, 2, 3]), sell = MON[O[i] + w], opts = r.shuffle(V.concat(['none of these']).slice(0, 5));
    return { q: cl[0] + '\n' + r.shuffle(cl.slice(1)).join('\n') + '\nWhich crop is sold in ' + sell + '?', opts: opts, ans: [opts.indexOf(V[i])], why: 'Crops sold in ' + sell + ' were picked in ' + MON[O[i]] + '. The order of picking is ' + V.map(function (x, j) { return x + ' (' + MON[O[j]] + ')'; }).join(', ') + '.' };
  });
  G('yesno', 'Logic puzzles', [4, 5, 6], function (r, s, d) { // who likes what: exactly one thing fits
    var A = r.some(['tennis', 'chess', 'judo', 'drama', 'rugby', 'coding'], 4), p = r.some(N, 4);
    // p0 likes A0,A1; p1 A0,A2; p2 A0,A1,A3; p3 A0? -> count
    var has = [[0, 1], [0, 2], [1, 2, 3], [0, 3]], cnt = [0, 1, 2, 3].map(function (k) { return has.filter(function (h) { return h.indexOf(k) >= 0; }).length; });
    var most = r.chance(.5), txt = has.map(function (h, i) { return p[i] + ' does ' + h.map(function (k) { return A[k]; }).join(', ').replace(/, ([^,]*)$/, ' and $1') + '.'; });
    if (most) { var o = r.shuffle(A); return { q: r.shuffle(txt).join(' ') + '\nWhich club is the most popular with these children?', opts: o, ans: [o.indexOf(A[0])], why: A.map(function (a, i) { return a + ' ' + cnt[i]; }).join(', ') + '. The most popular is ' + A[0] + '.' }; }
    var P = r.shuffle(p); return { q: r.shuffle(txt).join(' ') + '\nWho does not do ' + A[0] + '?', opts: P, ans: [P.indexOf(p[2])], why: p[2] + ' is the only one whose list leaves out ' + A[0] + '.' };
  });
})();
