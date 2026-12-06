/* More written questions for English and verbal reasoning, added to the end of the lists in the other files.
   Same formats as there. Only ever add to the end, so saved questions keep pointing at the same item. */
(function () {
  function lines(t) { return t.trim().split('\n').map(function (l) { return l.trim().split('|'); }); }
  function more(id, sets) { var t = Bank.byId[id]; Object.keys(sets).forEach(function (s) { t.items[s] = (t.items[s] || []).concat(lines(sets[s])); }); }

  /* ---------- verbal reasoning ---------- */
  more('v-opp', {
    1: `top|bottom|side|hat
hard|soft|rock|blue
full|empty|cup|red
long|short|rope|wet
good|bad|nice|fun
first|last|one|next
over|under|at|by
stop|go|red|car
yes|no|may|is
clean|dirty|soap|new
loud|quiet|drum|big
near|far|by|road`,
    2: `begin|finish|start|school|first
strong|weak|big|arm|tough
sink|float|bath|swim|drop
tidy|messy|clean|bedroom|small
above|below|over|sky|beside
remember|forget|think|know|learn
dangerous|safe|scary|wild|risky
winter|summer|snow|cold|autumn
sharp|blunt|pointy|knife|hard
whisper|shout|talk|secret|hum
cheap|expensive|shop|poor|free
straight|bent|line|long|flat`,
    3: `attack|defend|fight|army|charge
include|exclude|add|contain|join
narrow|wide|thin|tight|lane
forwards|backwards|onwards|sideways|ahead
tame|wild|pet|gentle|calm
major|minor|main|army|large
entrance|exit|door|gate|hall
gentle|rough|soft|kind|mild
alive|dead|living|awake|well
combine|separate|mix|join|blend
question|answer|ask|quiz|doubt
poverty|wealth|hunger|need|coins`,
    4: `cautious|reckless|careful|slow|worried
genuine|fake|real|honest|clever
visible|unseen|clear|bright|obvious
exterior|interior|outside|wall|surface
dull|vivid|grey|boring|plain
hinder|help|block|delay|behind
sorrow|joy|grief|pity|tears
vacant|occupied|empty|open|missing
former|latter|earlier|farmer|old
obey|defy|follow|listen|command
stale|fresh|old|bread|dry
majority|minority|most|crowd|total`,
    5: `scarcity|plenty|lack|fear|rarity|danger
exhausted|refreshed|weary|drained|empty|breathless
inferior|superior|lower|poorer|interior|equal
conceal|reveal|hide|cover|seal|bury
obstinate|flexible|stubborn|fixed|rude|dull
cease|continue|stop|end|pause|finish
dense|sparse|thick|heavy|crowded|solid
diminish|increase|shrink|fade|lessen|finish
gradual|sudden|slow|steady|gentle|graded
legible|unreadable|clear|neat|lawful|printed
ignorant|informed|rude|unaware|foolish|proud
reluctant|eager|unwilling|hesitant|slow|relaxed`,
    6: `affluent|impoverished|wealthy|flowing|fluent|comfortable
benign|harmful|gentle|kindly|harmless|mild
candour|dishonesty|frankness|openness|sweetness|brightness
placate|provoke|calm|soothe|replace|flatter
obsolete|current|outdated|ancient|absolute|broken
deter|encourage|discourage|prevent|delay|decide
nonchalant|anxious|casual|relaxed|careless|cool
disperse|gather|scatter|spread|spend|release
prosperity|hardship|wealth|success|comfort|property
exonerate|blame|clear|pardon|forgive|release
tedious|interesting|boring|lengthy|tired|repetitive
diminutive|enormous|tiny|dainty|reduced|delicate`
  });

  more('v-join', {
    1: `sand,cat|pit,leg|sand+pit
hair,dog|cut,tap|hair+cut
wind,bed|mill,hat|wind+mill
farm,red|yard,cup|farm+yard
fire,hen|man,ten|fire+man
egg,top|cup,dog|egg+cup
gold,pen|fish,tap|gold+fish
book,wet|shelf,dog|book+shelf`,
    2: `straw,hay|berry,cow|straw+berry
black,brown|bird,goat|black+bird
arm,leg|chair,sofa|arm+chair
candle,lamp|stick,glow|candle+stick
basket,bucket|ball,bat|basket+ball
news,book|paper,pen|news+paper
play,game|ground,grass|play+ground
wheel,cog|chair,table|wheel+chair
finger,elbow|nail,screw|finger+nail
scare,fright|crow,robin|scare+crow`,
    3: `water,river,lake|fall,trip,slip|water+fall
light,lamp,torch|house,flat,shed|light+house
butter,cheese,honey|cup,mug,glass|butter+cup
pine,oak,ash|apple,plum,pear|pine+apple
eye,ear,nose|brow,chin,cheek|eye+brow
horse,pony,mule|shoe,boot,sock|horse+shoe
day,week,month|dream,nap,doze|day+dream
card,tape,ribbon|board,plank,log|card+board`,
    4: `sea,beach,boat|weed,moss,fern|sea+weed
but,and,or|ton,kilo,gram|but+ton
car,van,bike|rot,decay,mould|car+rot
pup,kit,cub|pet,vet,dog|pup+pet
don,put,wear|key,lock,door|don+key
am,is,was|bush,tree,hedge|am+bush
so,as,if|lid,top,cap|so+lid
ham,pork,beef|let,rent,buy|ham+let
in,out,up|vent,hole,gap|in+vent
be,do,go|have,own,give|be+have`,
    5: `bud,leaf,stem|get,take,keep|bud+get
cap,scarf,glove|able,fit,keen|cap+able
car,van,bus|go,stay,halt|car+go
mass,bulk,heap|age,year,era|mass+age
ten,six,nine|ant,bee,wasp|ten+ant
sat,stood,knelt|in,out,on|sat+in
for,by,to|tune,song,note|for+tune
hum,sing,buzz|our,my,his|hum+our
lap,knee,shin|top,peak,tip|lap+top
ear,eye,nose|nest,den,hive|ear+nest`,
    6: `rest,sleep,doze|rain,snow,hail|rest+rain
corn,wheat,rye|ice,snow,sleet|corn+ice
just,fair,legal|ice,frost,cold|just+ice
plum,pear,fig|age,era,year|plum+age
ram,ewe,lamb|part,whole,half|ram+part
cur,mongrel,puppy|few,many,most|cur+few
con,trick,cheat|tempt,lure,entice|con+tempt
par,equal,level|snip,trim,clip|par+snip
man,boy,chap|date,month,decade|man+date
off,on,near|spring,autumn,winter|off+spring`
  });

  more('v-near', {
    3: `begin,stop,read|start,book,page|begin+start
large,small,old|big,young,box|large+big
unhappy,hungry,muddy|sad,clean,full|unhappy+sad
yell,walk,sing|shout,dance,rest|yell+shout
present,party,cake|gift,candle,guest|present+gift
chilly,windy,wet|cold,hot,kite|chilly+cold
centre,edge,circle|middle,square,top|centre+middle
grasp,paint,push|hold,brush,door|grasp+hold
idea,pencil,lesson|thought,ruler,pupil|idea+thought
journey,ticket,station|trip,platform,train|journey+trip`,
    4: `vast,narrow,steep|huge,hill,lane|vast+huge
assist,argue,ignore|help,agree,notice|assist+help
ancient,recent,broken|old,mended,future|ancient+old
comical,tragic,musical|funny,drum,play|comical+funny
injure,cure,visit|hurt,nurse,clinic|injure+hurt
create,destroy,borrow|make,lend,keep|create+make
glance,listen,taste|look,tongue,music|glance+look
loyal,selfish,timid|faithful,bold,generous|loyal+faithful
swift,heavy,silent|fast,feather,noisy|swift+fast
wealthy,healthy,greedy|rich,ill,hungry|wealthy+rich`,
    5: `immense,invisible,ordinary|enormous,special,tiny|immense+enormous
vanish,varnish,finish|disappear,begin,scrape|vanish+disappear
present,absent,late|gift,early,school|present+gift
address,envelope,stamp|speech,letter,queue|address+speech
bark,root,branch|yelp,leaf,soil|bark+yelp
reserve,match,team|book,referee,goal|reserve+book
firm,soft,busy|company,pillow,lazy|firm+company
fair,windy,tall|just,short,kite|fair+just
feeble,fearful,fertile|weak,brave,barren|feeble+weak
conclude,include,exclude|finish,begin,enter|conclude+finish`,
    6: `sanction,section,suction|permit,whole,pump|sanction+permit
compact,compare,compete|dense,loose,lose|compact+dense
counterfeit,counter,surfeit|forged,genuine,lack|counterfeit+forged
object,subject,project|protest,pupil,planner|object+protest
desert,jungle,ocean|forsake,camel,whale|desert+forsake
refuse,accept,invite|rubbish,guest,party|refuse+rubbish
lavish,latent,languid|extravagant,obvious,lively|lavish+extravagant
wary,weary,worthy|cautious,rested,worthless|wary+cautious
placid,plastic,plaintive|calm,metal,joyful|placid+calm
reprimand,command,demand|scold,supply,obey|reprimand+scold`
  });

  more('v-anal', {
    1: `Fish is to water as bird is to…|air|egg|worm
Red is to stop as green is to…|go|grass|car
Hen is to egg as cow is to…|milk|moo|barn
Big is to small as tall is to…|short|long|high
Knife is to cut as spoon is to…|stir|fork|soup
Pig is to sty as horse is to…|stable|hay|neigh
Lamb is to sheep as foal is to…|horse|goat|field
Hand is to glove as head is to…|hat|hair|nose
Snow is to cold as fire is to…|hot|red|wood
Six is to seven as nine is to…|ten|eight|three`,
    2: `Rabbit is to burrow as spider is to…|web|fly|legs|leaf
Banana is to yellow as grass is to…|green|field|cow|long
Wet is to dry as full is to…|empty|cup|heavy|half
Goose is to gosling as duck is to…|duckling|drake|pond|quack
Car is to road as boat is to…|water|sail|bridge|captain
Morning is to breakfast as evening is to…|supper|sunset|sleep|lunch
Ten is to five as eight is to…|four|two|nine|sixteen
Nose is to smell as tongue is to…|taste|mouth|lick|lips
Shoe is to lace as coat is to…|button|sleeve|hood|winter
Doctor is to hospital as farmer is to…|farm|tractor|cow|crops`,
    3: `Pack is to cards as bunch is to…|grapes|sheep|books|shoes
Penguin is to bird as shark is to…|fish|ocean|whale|teeth
Wolf is to howl as lion is to…|roar|mane|pride|jungle
Paint is to brush as ink is to…|pen|paper|letter|blue
Spring is to summer as autumn is to…|winter|leaves|spring|October
Wheel is to round as brick is to…|rectangular|wall|red|heavy
Kitchen is to cook as bedroom is to…|sleep|pillow|upstairs|wardrobe
Twelve is to dozen as two is to…|pair|one|half|score
Sheep is to wool as cow is to…|leather|grass|calf|horn
Queen is to king as niece is to…|nephew|aunt|uncle|cousin`,
    4: `Goose is to geese as mouse is to…|mice|rats|cheese|mouses
Century is to hundred as decade is to…|ten|twelve|thousand|year
Sculptor is to statue as composer is to…|symphony|piano|concert|orchestra
Cygnet is to swan as leveret is to…|hare|rabbit|fox|stoat
Oak is to acorn as horse chestnut is to…|conker|stable|leaf|walnut
Scales are to weight as ruler is to…|length|king|straight|centimetre
Berlin is to Germany as Madrid is to…|Spain|Portugal|Barcelona|Europe
Eight is to sixty-four as five is to…|twenty-five|ten|fifteen|fifty-five
Frequently is to often as swiftly is to…|quickly|slowly|rarely|bird
Library is to books as gallery is to…|paintings|artists|visitors|frames`,
    5: `Astronomer is to stars as meteorologist is to…|weather|meteors|metals|planets|maps
Island is to sea as oasis is to…|desert|water|palm tree|camel|river
Tangible is to touch as audible is to…|hear|speak|see|loud|music
Lion is to pride as fish is to…|shoal|scales|ocean|fin|herd
Sapling is to tree as fledgling is to…|bird|nest|flight|egg|feather
Quarter is to whole as season is to…|year|month|summer|weather|week
Court is to tennis as rink is to…|skating|ice|football|stick|cold
Astute is to shrewd as placid is to…|calm|lake|sly|angry|plastic
Smile is to happiness as frown is to…|displeasure|forehead|laughter|mouth|surprise
Nib is to pen as blade is to…|knife|metal|cut|sharp|handle`,
    6: `Canine is to dog as vulpine is to…|fox|wolf|vulture|badger|hare
Philatelist is to stamps as numismatist is to…|coins|numbers|books|butterflies|maps
Loquacious is to talk as ravenous is to…|eat|sleep|fly|run|shout
Novice is to experience as pauper is to…|money|knowledge|palace|royalty|courage
Hexagon is to six as decagon is to…|ten|twelve|eight|five|nine
Preface is to book as overture is to…|opera|orchestra|closure|singer|page
Ode is to poem as waltz is to…|dance|ballroom|violin|partner|step
Monologue is to one as dialogue is to…|two|talk|three|stage|many
Cub is to bear as kid is to…|goat|child|school|lamb|deer
Amplify is to sound as magnify is to…|size|glass|light|lens|magnet`
  });

  more('v-best', {
    2: `The ___ tortoise took all day to cross the lawn.|slow|speedy|noisy|empty
Please ___ the door because it is cold.|close|open|eat|paint
The clown made us all ___.|laugh|cry|sleep|itch
We used a torch because it was so ___.|dark|bright|windy|sweet
The glass fell and ___ into tiny bits.|smashed|melted|floated|sang
The ___ kitten curled up and fell asleep.|tired|wide-awake|wooden|busy
I need a ___ to dry my hair.|towel|spoon|ladder|puddle
The soup was too ___, so we waited for it to cool.|hot|cold|quiet|small`,
    3: `The rope was ___ and might snap at any moment.|frayed|strong|new|colourful
She was ___ when she found her lost puppy.|overjoyed|furious|bored|jealous
The thief crept ___ past the sleeping guard.|silently|noisily|cheerfully|clumsily
Grandpa told us a ___ tale that made us shiver.|spooky|dull|cheerful|sleepy
The ground was so ___ that our boots sank.|muddy|frozen|rocky|dusty
He had to ___ his eyes because the sun was bright.|shield|open|polish|wash
The little boat was ___ by huge waves.|battered|painted|ironed|ignored
After the race, the runner was ___ for breath.|gasping|singing|waiting|asking`,
    4: `The old photograph had ___ until the faces could hardly be seen.|faded|sharpened|brightened|multiplied
She spoke with such ___ that everyone believed her.|confidence|hesitation|doubt|fear
The mountain path was too ___ for bicycles.|rugged|smooth|gentle|level
The inventor was ___ to finish before the deadline.|determined|unwilling|afraid|forbidden
A ___ of smoke rose from the distant chimney.|wisp|slice|herd|puddle
The crops failed, so food was ___.|scarce|plentiful|delicious|cheap
He ___ agreed to tidy the shed, grumbling as he went.|grudgingly|eagerly|happily|proudly
The puzzle was so ___ that nobody could solve it.|baffling|simple|childish|dull`,
    5: `The ___ path wound through the hills in tight bends.|twisting|direct|straight|level|ruined
Fearing rain, the farmer ___ to bring in the hay.|hastened|forgot|refused|hesitated|declined
The evidence ___ that the window had been broken from inside.|suggested|denied|refused|demanded|doubted
Despite her ___, the young violinist performed superbly.|nerves|talent|skill|success|applause
The old coin was ___ because only three had ever been found.|valuable|worthless|common|counterfeit|modern
His ___ of heights meant that he never climbed ladders.|dread|love|knowledge|enjoyment|memory
The council decided to ___ the crumbling tower before it fell.|demolish|admire|paint|photograph|lengthen
The speech was so ___ that half the audience dozed off.|tedious|gripping|rousing|shocking|brief`,
    6: `Her ___ manner put even the most nervous guests at ease.|affable|aloof|hostile|abrupt|stern
The two accounts ___ on every important detail, so the detective believed them both.|tallied|differed|clashed|conflicted|disagreed
The expedition was ___ by lack of funds and had to be cancelled.|thwarted|assisted|financed|inspired|hastened
With ___ attention to detail, she restored the painting over two years.|painstaking|careless|fleeting|scant|half-hearted
The drought had left the once ___ valley brown and lifeless.|verdant|barren|arid|desolate|parched
Though he claimed to be sorry, his ___ suggested otherwise.|smirk|remorse|regret|apology|tears
The general's ___ decision, made without a moment's thought, cost him the battle.|impetuous|considered|deliberate|prudent|cautious
The law was so ___ that judges could interpret it in many ways.|ambiguous|explicit|precise|definite|unequivocal`
  });

  /* endings|front word|wrong... */
  var front = {
    2: `bow, coat, drop|rain|snow|sun|elbow
ball, man, flake|snow|rain|fire|foot
shine, set, burn|sun|moon|fire|hot
room, time, side|bed|bath|tea|day
brush, paste, ache|tooth|hair|head|paint
step, bell, way|door|foot|bed|cow
pot, spoon, cup|tea|flower|egg|milk
yard, house, land|farm|back|cow|school`,
    3: `ball, print, path|foot|snow|finger|hand
light, break, dream|day|moon|night|out
mark, shelf, worm|book|earth|post|note
work, place, man|fire|home|team|post
bag, shake, writing|hand|post|milk|school
fall, melon, proof|water|rain|night|fire
side, shell, weed|sea|road|egg|hill
port, craft, line|air|rain|space|pass`,
    4: `stand, ground, line|under|play|grand|hand
board, smith, berry|black|gold|straw|card
take, coat, board|over|rain|card|key
storm, child, wash|brain|thunder|grand|white
ache, phone, line|head|tooth|ear|hand
where, one, thing|some|which|else|when
hole, chain, board|key|black|man|gate
mill, screen, sock|wind|sun|foot|saw`,
    5: `dog, finch, frog|bull|tree|hot|gold|sheep
hood, hole, kind|man|child|key|woman|port
mother, child, stand|grand|step|god|under|hand
fire, ground, pack|back|camp|under|play|gun
word, bow, road|cross|rain|pass|rail|elbow
guard, line, time|life|body|day|coast|sun
piece, mind, class|master|head|time|first|mouth
lord, slide, mark|land|water|war|book|under`,
    6: `fall, cast, pour|down|rain|snow|up|water
hold, stand, draw|with|free|hand|house|band
hand, mine, take|under|over|gold|in|fore
cast, most, sight|fore|type|eye|up|broad
stream, beat, bringing|up|down|main|off|drum
line, set, spring|off|sun|main|hair|dead
mare, fall, shade|night|rain|day|sun|down
some, cuff, stand|hand|hair|whole|grand|two`
  };
  Object.keys(front).forEach(function (s) { front[s] = lines(front[s]); });
  Bank.add({ id: 'v-front', subject: 'verbal', skill: 'Building words', items: front, make: function (r, s, d, it) {
    var o = choose(r, s, it[1], r.shuffle(it.slice(2))), e = it[0].split(', ');
    return { q: 'Which word can go in front of **all three** of these to make new words?\n**' + e.join('**, **') + '**', opts: o.opts, ans: o.ans, why: 'They become ' + e.map(function (x) { return '**' + it[1] + x + '**'; }).join(', ').replace(/, ([^,]*)$/, ' and $1') + '.' };
  } });

  /* ---------- English ---------- */
  more('e-spell', {
    1: `hand|hannd|hend
stop|stopp|stup
food|fude|foode
king|kinng|keng
blue|bloo|bleu
cake|caik|kake
your|yor|yuor
were|wer|wurr
here|heer|heere
train|trane|trayn`,
    2: `mother|muther|mothar|mothur
white|wite|whyte|hwite
apple|appel|aple|appul
table|tabel|taible|tabul
flower|flouer|flowwer|flowr
third|thurd|therd|thierd
sometimes|sumtimes|somtimes|sometymes
many|meny|menny|maney
pretty|pritty|prety|prittey
half|harf|hafl|haff
window|windo|windoe|winndow`,
    3: `arrive|arive|arrieve|ariive
build|bild|biuld|buld
early|erly|earley|urly
group|groop|gruop|groupe
heard|heared|hurd|haerd
increase|increese|incrase|increace
material|matireal|meterial|materail
natural|naturel|nateral|natrual
perhaps|perhapps|prehaps|perhap
potatoes|potatos|pottatos|pottatoes
strange|strainge|stranje|strannge
certain|certin|sertain|certian`,
    4: `disease|desease|diseese|diseaze
imaginary|imaginery|immaginary|imagenary
length|lenth|lenghth|lengh
position|posision|possition|positon
recent|reecent|recint|ricent
suppose|supose|suppoze|soppose
various|varius|vareous|varrious
women|wimen|womin|wommen
adventure|advencher|adventcher|advenchure
treasure|tresure|treashure|treazure
machine|mashine|machien|macheen`,
    5: `attached|atached|attatched|attachd|atatched
available|availible|avalable|availabel|avaliable
communicate|comunicate|communacate|commmunicate|comminicate
controversy|contraversy|controversey|controvercy|contriversy
desperate|desparate|despirate|desprate|desperete
develop|devalop|devellop|devolop|divelop
equipment|equiptment|equipmant|equippment|eqipment
neighbour|nieghbour|neighber|naybour|neighbuor
programme|programe|proggramme|progremme|programmme
recommend|reccomend|recomend|reccommend|recommand
soldier|soldger|soldeir|soldior|souldier
variety|vareity|varietey|varriety|veriety`,
    6: `apparently|apparantly|aparently|apparentley|apperently
changeable|changable|changeible|chaingeable|changeabel
correspond|corespond|corrispond|corrospond|coresspond
hypocrisy|hypocracy|hipocrisy|hypocricy|hypocrasy
interrupt|interupt|interrup|intterupt|interrupte
irresistible|irresistable|iresistible|irrisistible|irresistibel
noticeable|noticable|notisable|noticeible|notticeable
physical|phisical|fysical|physicle|phyisical
signature|signiture|signeture|signatuer|signachure
vengeance|vengance|vengence|vengeanse|venjeance`
  });

  more('e-gap', {
    1: `The cows ___ in the field.|are|is|am
I ___ my teeth every day.|brush|brushes|brushing
She can ___ a bike.|ride|rides|riding
Look at ___ big tree!|that|those|these
The cup is ___ the table.|on|of|and
We ___ a snowman last week.|made|make|makes
Ben has ___ egg.|an|a|two
The baby ___ crying.|is|are|am`,
    2: `The dog ___ its bone in the garden yesterday.|buried|burys|bury|burying
We cannot go out ___ it stops raining.|until|and|or|so
I like swimming, ___ I do not like diving.|but|or|if|because
Mia and Tom ___ twins.|are|is|am|was
This bag is ___ than that one.|heavier|heavy|heaviest|more heavy
He ___ a letter to his gran last week.|wrote|write|writed|written
The bell ___ and we went inside.|rang|ring|ringed|rung
She has two ___.|brothers|brother|brother's|brotheren`,
    3: `We have ___ here before.|been|be|being|was
The children ___ too noisy, so the teacher frowned.|were|was|is|am
Nobody ___ where the key is.|knows|know|knowing|known
I haven't got ___ money.|any|no|none|nothing
He hurt ___ when he fell.|himself|hisself|him own|themself
The soup is ___ hot to eat.|too|to|two|very
Dad has ___ the car to the garage.|taken|took|take|taked
We walked ___ the bridge to reach the other side.|across|between|during|among`,
    4: `Neither answer ___ correct.|is|are|were|am
There were ___ people than we expected.|more|most|much|many
I ___ him yesterday at the station.|saw|seen|see|had saw
You will miss the bus ___ you hurry.|unless|if|because|and
The choir sang ___ at the concert.|well|good|better than|goodly
___ coat is this on the floor?|Whose|Who's|Who|Whom
The boys had ___ all the biscuits.|eaten|ate|eat|eating
We were ___ allowed to stay up late.|all|every|each of|everyone`,
    5: `Between you and ___, I think he is wrong.|me|I|myself|mine|my
Hardly ___ came to the meeting.|anyone|no one|nobody|none|someone
The ship, along with its crew, ___ never seen again.|was|were|are|have been|being
She plays tennis ___ than her sister.|more skilfully|skilfuller|most skilfully|more skilful|skilfully
He has been learning French ___ two years.|for|since|from|during|by
If it rains, the match ___ cancelled.|will be|would have|was being|had been|being
I wish I ___ play the guitar.|could|can|will|may|am able
The sheep ___ grazing when the storm broke.|were|is|are|be|been`,
    6: `Not one of the windows ___ closed.|was|were being|are|have been|being
She spoke as if she ___ the answer all along.|had known|has known|will know|knows to|knowing
The boy to ___ I gave the book has moved away.|whom|who|which|whose|that
Only after the storm had passed ___ to leave.|did we dare|we dared|we did dare|we dare|we had dared
He is taller than ___ other boy in the class.|any|some|all|every of|most
The jury ___ reached its verdict.|has|have|are|were|having
I would sooner starve ___ eat that.|than|then|that|or|to
It is essential that he ___ on time.|arrive|arrives to|arriving|arrived to|be arrive`
  });

  more('e-punct', {
    1: `My dog can swim.|my dog can swim.|My dog can swim
Who is at the door?|Who is at the door.|who is at the door?
We live in Kent.|We live in kent.|we live in Kent.
I saw Mr Fox.|i saw Mr Fox.|I saw mr fox.
Today is Monday.|Today is monday.|today is Monday.
What a mess!|what a mess!|What a mess`,
    2: `We're having fish, chips and peas.|Were having fish, chips and peas.|We're having fish chips, and peas.|We're having, fish chips and peas.
Sam's kite got stuck in a tree.|Sams kite got stuck in a tree.|Sams' kite got stuck in a tree.|sam's kite got stuck in a tree.
Why isn't it snowing?|Why isnt it snowing?|Why is'nt it snowing?|Why isn't it snowing.
My birthday is in March.|My birthday is in march.|my birthday is in March.|My Birthday is in march.
That's the biggest cake ever!|Thats the biggest cake ever!|That's the biggest cake ever?|that's the biggest cake ever!
Aunt Rose lives in York.|aunt rose lives in York.|Aunt Rose lives in york.|Aunt rose lives in York.`,
    3: `“I can't see,” said Maya.|“I cant see,” said Maya.|“I can't see, said Maya.”|“I can't see” said, Maya.
Before bed, I brush my teeth.|Before, bed I brush my teeth.|Before bed I, brush my teeth.|Before bed I brush, my teeth.
The two dogs' leads were tangled.|The two dog's leads were tangled.|The two dogs leads were tangled.|The two dogs lead's were tangled.
“Can we play?” asked Theo.|“Can we play”? asked Theo.|“Can we play? asked Theo.”|“Can we play.” asked Theo.
Luckily, nobody was hurt.|Luckily nobody, was hurt.|Luckily nobody was, hurt.|Luckily nobody was hurt
Ravi shouted, “Wait for me!”|Ravi shouted, “Wait for me”!|Ravi shouted “Wait, for me!”|Ravi, shouted “Wait for me!”`,
    4: `As the sun set, the bats came out.|As, the sun set the bats came out.|As the sun set the bats, came out.|As the sun, set the bats came out.
The men's coats were soaked.|The mens' coats were soaked.|The mens coats were soaked.|The men's coat's were soaked.
Ottawa, the capital of Canada, is cold in winter.|Ottawa the capital of Canada, is cold in winter.|Ottawa, the capital of Canada is cold in winter.|Ottawa the capital, of Canada is cold, in winter.
“Run,” she cried, “before it's too late!”|“Run, she cried, before it's too late!”|“Run,” she cried, “before its too late!”|“Run” she cried “before it's too late!”
At the end of the lane, turn left.|At the end, of the lane turn left.|At the end of the lane turn, left.|At, the end of the lane turn left.
James's sister can't swim.|Jame's sister can't swim.|James's sister cant swim.|Jamess sister can't swim.`,
    5: `The museum was shut; we went to the park instead.|The museum was; shut we went to the park instead.|The museum was shut we went; to the park instead.|The museum; was shut we went to the park instead.|The museum was shut we; went to the park instead.
Tired and hungry, the walkers stopped for lunch.|Tired, and hungry the walkers stopped for lunch.|Tired and hungry the walkers, stopped for lunch.|Tired and hungry the walkers stopped, for lunch.|Tired and, hungry the walkers stopped for lunch.
The children's shoes were by the teacher's desk.|The childrens' shoes were by the teacher's desk.|The children's shoes were by the teachers desk.|The childrens shoes were by the teacher's desk.|The children's shoe's were by the teacher's desk.
She packed four items: socks, soap, a towel and a torch.|She packed: four items socks, soap, a towel and a torch.|She packed four items, socks: soap, a towel and a torch.|She packed four: items socks, soap, a towel and a torch.|She packed four items socks, soap: a towel and a torch.
My uncle (a retired sailor) tells wonderful stories.|My uncle (a retired sailor tells) wonderful stories.|My (uncle a retired sailor) tells wonderful stories.|My uncle a (retired sailor) tells wonderful stories.|My uncle (a retired sailor tells wonderful stories).
However hard he tried, he couldn't whistle.|However, hard he tried he couldn't whistle.|However hard he tried he, couldn't whistle.|However hard he tried, he could'nt whistle.|However hard, he tried he couldn't whistle.`,
    6: `The bell rang; however, nobody moved.|The bell rang however, nobody moved.|The bell; rang however, nobody moved.|The bell rang however nobody; moved.|The bell rang; however nobody, moved.
My brother, whose car had broken down, arrived late.|My brother whose car had broken down, arrived late.|My brother, whose car had broken down arrived late.|My brother, who's car had broken down, arrived late.|My brother, whose car, had broken down arrived late.
He wanted only one thing: peace.|He wanted: only one thing peace.|He wanted only: one thing peace.|He wanted only one; thing peace.|He wanted, only one thing peace.
The twenty-year-old singer won the award.|The twenty year-old singer won the award.|The twenty-year old singer won the award.|The twentyyear-old singer won the award.|The twenty-year-old-singer won the award.
“Don't move,” hissed Nell. “It's behind you.”|“Dont move,” hissed Nell. “It's behind you.”|“Don't move,” hissed Nell. “Its behind you.”|“Don't move, hissed Nell. It's behind you.”|“Don't move” hissed Nell “it's behind you.”
In 1666, after a long, dry summer, London burned.|In 1666 after, a long dry summer London burned.|In 1666, after a long, dry summer London burned.|In, 1666 after a long, dry, summer London burned.|In 1666 after a long dry, summer, London burned.`
  });

  more('e-class', {
    2: `verb|The hungry cat ate fish.|ate|hungry|cat|fish
noun|The loud drum banged.|drum|loud|banged|the
adjective|The old bike squeaks.|old|bike|squeaks|the
verb|Grandma knits woolly hats.|knits|Grandma|woolly|hats
adjective|The green frog croaked.|green|frog|croaked|the`,
    3: `adverb|The cat purred softly.|softly|cat|purred|the
conjunction|Wash your hands before you eat.|before|wash|hands|eat
preposition|We hid behind the shed.|behind|hid|shed|we
pronoun|The teacher helped him.|him|teacher|helped|the
noun|A sudden storm arrived.|storm|sudden|arrived|a`,
    4: `determiner|Both teams played brilliantly.|Both|teams|played|brilliantly
adverb|She seldom eats hot food.|seldom|eats|hot|food
preposition|They waited beside the frozen lake.|beside|waited|frozen|lake
conjunction|He tripped because he was running.|because|tripped|he|running
pronoun|My cousin invited them yesterday.|them|cousin|invited|yesterday`,
    5: `modal verb|You must finish the homework.|must|finish|the|homework|you
relative pronoun|The dog which barked was huge.|which|dog|barked|was|huge
abstract noun|Their friendship surprised the neighbours.|friendship|neighbours|surprised|the|their
adverb|He nearly dropped the heavy tray.|nearly|dropped|heavy|tray|he
preposition|The lamp hung over the table.|over|lamp|hung|table|the`,
    6: `abstract noun|The soldier showed great loyalty.|loyalty|soldier|showed|great|the
collective noun|The herd frightened the young farmer.|herd|farmer|frightened|young|the
possessive pronoun|The red umbrella is mine.|mine|red|umbrella|is|the
conjunction|Since you asked, I will explain.|Since|you|asked|will|explain
adverb|The plan was remarkably simple.|remarkably|plan|was|simple|the`
  });

  more('e-vocab', {
    1: `pal|friend|foe|mum
tiny|small|big|red
rip|tear|mend|stick
sleepy|tired|happy|wet
dad|father|brother|baby
sofa|settee|table|lamp
scary|frightening|funny|pretty
grab|snatch|drop|kick
smile|grin|cry|nod
rug|mat|bed|door
fix|mend|break|hide`,
    2: `choose|pick|lose|hide|ask
terrible|awful|lovely|tidy|funny
crowd|lots of people|one person|a big dog|an empty room
under|below|above|beside|inside
creep|tiptoe|stomp|fly|shout
delicious|tasty|nasty|hungry|cold
search|look for|run from|give away|sit on
soaked|very wet|very dry|very cold|very old
stroll|walk|sprint|sit|swim
pebble|small stone|big rock|green leaf|wet sand
gentle|soft and kind|rough and mean|loud and bossy|quick and busy`,
    3: `weep|cry|laugh|sleep|clean
brief|short|long|brave|loud
delay|make late|make early|make happy|make clean
gaze|look steadily|listen closely|walk quickly|speak softly
spoil|ruin|mend|boil|share
entire|whole|part|tired|empty
purchase|buy|sell|purse|chase
rescue|save|trap|wreck|follow
starving|very hungry|very full|very cold|very sad
furious|very angry|very furry|very happy|very fast
permit|allow|forbid|pay|hurry`,
    4: `cunning|crafty|honest|shy|running
drought|lack of rain|heavy flood|strong wind|thick fog
essential|necessary|pointless|special|extra
fatigue|tiredness|energy|illness|hunger
glimpse|quick look|long stare|loud shout|bright light
hesitate|pause|hurry|agree|hide
mimic|copy|invent|forget|hide
perilous|dangerous|safe|precious|pearly
soar|fly high|fall down|feel pain|swim deep
triumph|victory|defeat|trumpet|attempt
scorch|burn|freeze|scratch|soak`,
    5: `abrupt|sudden|gradual|polite|broken|absent
adorn|decorate|dislike|admire|remove|adore
bewildered|confused|certain|wild|bewitched|delighted
contemplate|consider|complete|ignore|complain|contain
dismal|gloomy|cheerful|distant|small|dizzy
hinder|obstruct|assist|follow|hurry|hide
mirth|laughter|sorrow|birth|anger|silence
rebuke|scold|praise|repair|refuse|rebuild
sombre|serious|merry|sleepy|sunny|simple
tarnish|lose shine|polish up|turn round|taste sour|run away
wary|cautious|careless|tired|wavy|wise`,
    6: `abate|lessen|increase|abandon|attack|trap
audacious|bold|timid|audible|greedy|dull
bolster|strengthen|weaken|boast|cushion|frighten
clemency|mercy|cruelty|weather|clarity|anger
copious|plentiful|scarce|copied|coppery|careful
dilapidated|run-down|well-kept|delayed|enlarged|decorated
elated|thrilled|miserable|late|related|raised
insolent|rude|respectful|penniless|lonely|insulated
nefarious|wicked|virtuous|nervous|famous|nearby
plausible|believable|incredible|applauded|pleasant|pliable
reticent|reserved|outspoken|recent|retired|repeated
tenacious|persistent|yielding|tense|tender|temporary`
  });

  more('e-forms', {
    1: `One hat, two ___.|hats|hat|hatz
I help. Yesterday I ___.|helped|help|helpt
I eat. I am ___.|eating|eated|eats
Small, smaller, ___.|smallest|smallerest|small
One fox, two ___.|foxes|foxs|fox
Not well is ___.|unwell|diswell|welless
I cook. Yesterday I ___.|cooked|cook|cookt`,
    2: `One lady, two ___.|ladies|ladys|ladyes|lady
One knife, two ___.|knives|knifes|knifs|knive
I swim. Yesterday I ___.|swam|swimmed|swum|swimed
I cry. Yesterday I ___.|cried|cryed|cryd|crying
“We are” can be written as ___.|we're|were|wer'e|weare
Without hope is ___.|hopeless|hopeful|unhope|hopeness
Big, bigger, ___.|biggest|bigest|most bigger|biggerest`,
    3: `One child, two ___.|children|childs|childrens|childes
One potato, two ___.|potatoes|potatos|potatose|potato
I bring. Yesterday I ___.|brought|bringed|bought|brang
To view before is to ___.|preview|review|unview|misview
To behave badly is to ___.|misbehave|disbehave|unbehave|nonbehave
The opposite of “agree” is ___.|disagree|unagree|misagree|inagree
A ___ ran across the road.  (an animal)|deer|dear|dere|dier
I had to ___ for the bus.|wait|weight|wate|wayt`,
    4: `The opposite of “mature” is ___.|immature|unmature|dismature|inmature
The opposite of “visible” is ___.|invisible|unvisible|disvisible|imvisible
The noun made from “educate” is ___.|education|educatement|educative|educating
The noun made from “kind” is ___.|kindness|kindment|kindity|kindly
The adjective made from “nature” is ___.|natural|natureful|naturous|naturely
The adverb made from “happy” is ___.|happily|happyly|happiness|happely
I ___ the answer at once.|knew|new|gnu|known`,
    5: `One oasis, two ___.|oases|oasises|oasis's|oasi|oasies
The noun made from “punctual” is ___.|punctuality|punctuation|punctualment|punctually|punctuance
The noun made from “deep” is ___.|depth|deepth|deepment|dept|deepen
The verb made from “short” is ___.|shorten|shortise|enshort|shortify|shortage
The verb made from “memory” is ___.|memorise|memorify|memoryise|remembrance|memorial
The adjective made from “athlete” is ___.|athletic|athletish|athletely|athleteful|athletics
He ___ the ball to a team-mate.|passed|past|parsed|passd|passt
I bought envelopes at the ___ shop.|stationery|stationary|stationry|stationarey|stationory`,
    6: `One nucleus, two ___.|nuclei|nuclii|nucleus|nuclea|nucleae
One criterion, two ___.|criteria|criterias|criterium|criterii|criteriae
The noun made from “hypocrite” is ___.|hypocrisy|hypocriteness|hypocritical|hypocration|hypocritement
The noun made from “maintain” is ___.|maintenance|maintainance|maintainment|maintainity|maintained
The adjective made from “enthusiasm” is ___.|enthusiastic|enthusiasmic|enthusiast|enthusiasmful|enthuse
The opposite of “literate” is ___.|illiterate|unliterate|disliterate|inliterate|misliterate
The soldier was awarded a ___.|medal|meddle|metal|mettle|medle
The meeting will now ___ to the next item.  (go forward)|proceed|precede|proceede|preceed|proseed`
  });

  /* ---------- reading: t title, x text, q question|right|wrong... ---------- */
  var P = {
    1: [{ t: 'The Pug and the Kite', x: 'Amir has a green kite. The wind is strong and the kite goes up, up, up. Then, snap! The string breaks and the kite lands in the pond. A fat little pug jumps in. Splash! It swims out with the kite in its mouth. “Good dog!” says Amir. He gives the pug a pat.', q: ['What colour is the kite?|green|red|blue', 'What breaks?|the string|the gate|the cup', 'Where does the kite land?|in the pond|in a tree|on a bus', 'Who gets the kite back?|the pug|Amir|a duck', 'What does Amir give the pug?|a pat|a bone|a hat'] },
      { t: 'Frogs', x: 'Frogs live near ponds. A baby frog is called a tadpole. It has a long tail and swims like a fish. Soon it grows legs, and then its tail goes away. Now it is a frog! Frogs can jump a long way. They eat bugs. They catch them with a sticky tongue.', q: ['What is a baby frog called?|a tadpole|a fish|a bug', 'What does a tadpole have?|a long tail|a sticky hat|big wings', 'What do frogs eat?|bugs|grass|jam', 'How do frogs catch food?|with their tongue|with their feet|with a net', 'What goes away when it grows up?|its tail|its legs|its tongue'] },
      { t: 'A Den in the Garden', x: 'Lily and Max want to make a den. They get a big sheet and four sticks. Max holds the sticks and Lily puts the sheet on top. Oh no! It falls down. They try again with a rope. This time it stays up. They sit in the den and eat plums until it gets dark.', q: ['What do Lily and Max make?|a den|a kite|a cake', 'What goes on top of the sticks?|a sheet|a plum|a box', 'What happens the first time?|It falls down.|It rains.|It gets dark.', 'What helps the den stay up?|a rope|a tree|a chair', 'What do they eat?|plums|chips|buns'] }],
    2: [{ t: 'The Biscuit Thief', x: 'Every day, one biscuit went missing from the plate by the window. “It wasn\'t me,” said Kit. “It wasn\'t me,” said Dad.\nOn Saturday, Kit made a plan. He sprinkled flour on the window sill and hid behind the curtain. Soon he heard a tiny tap, tap, tap. A biscuit slid across the plate and was gone!\nKit ran to look. In the flour were thin, pointy footprints, and a shiny black feather lay on the sill. Out in the apple tree, a crow was eating very neatly, so as not to drop a crumb.', q: ['How many biscuits went missing each day?|one|two|three|ten', 'What did Kit sprinkle on the sill?|flour|sugar|sand|crumbs', 'Where did Kit hide?|behind the curtain|under the table|in the apple tree|behind the door', 'Who was the thief?|a crow|Dad|a mouse|Kit', 'Why did Kit use flour?|to see the thief\'s footprints|to bake more biscuits|to clean the sill|to feed the birds'] },
      { t: 'Why Do Cats Purr?', x: 'If you have ever stroked a cat, you may have heard it purr. It sounds like a tiny engine. Most of the time, a purr means that the cat is happy and feels safe.\nCats do not only purr when they are happy. Sometimes they purr when they are hurt or scared. It may help them to feel better, a bit like humming a song to yourself. Kittens can purr when they are only a few days old. It tells their mother that they are there.', q: ['What does a purr sound like?|a tiny engine|a drum|a bell|a whistle', 'What does a purr mean most of the time?|The cat is happy.|The cat is hungry.|The cat is lost.|The cat is cross.', 'When else might a cat purr?|when it is hurt|when it is swimming|when it is eating grass|when it is climbing', 'Why do kittens purr?|to let their mother know they are there|to scare birds|to ask for toys|to keep warm', 'What is this text?|facts about cats|a story about a cat|a poem about a cat|a letter to a vet'] }],
    3: [{ t: 'The Snow Race', x: 'Ines had the oldest sledge on the hill. It had belonged to her grandfather, and its wooden runners squeaked. Beside her, Callum polished his shiny plastic one. “You can\'t win on that antique,” he said.\nAt the whistle, Callum shot ahead. Halfway down, though, the snow turned soft and deep. His light sledge skidded sideways and spun to a stop. Ines felt her heavy runners bite into the snow and hold. She sailed past him in a straight line and over the finish.\nCallum trudged down, covered from hat to boots in white. “Could I have a go on the antique?” he asked. Ines shuffled forward to make room.', q: ['Who had owned the sledge before Ines?|her grandfather|Callum|her father|a teacher', 'What does “antique” mean?|something very old|something very fast|something made of plastic|something broken', 'Why did Callum\'s sledge stop?|It skidded in soft snow.|It hit a tree.|Its runners broke.|He fell asleep.', 'Why did the old sledge do better?|Its heavy runners gripped the snow.|It was newer.|It was lighter.|Ines had polished it.', 'What does “trudged” tell you about how Callum walked?|slowly and heavily|quickly and lightly|on tiptoe|backwards', 'What kind of person is Ines at the end?|forgiving|boastful|jealous|lazy'] },
      { t: 'The First Balloon Passengers', x: 'In 1783, two French brothers named Montgolfier built a huge balloon from cloth and paper. They lit a fire beneath it, and the hot air made it rise. Nobody knew whether it was safe to breathe so high above the ground, so the first passengers were not people at all. They were a sheep, a duck and a rooster.\nThe King and Queen of France came to watch. The balloon floated for about eight minutes and landed in a wood. The animals were quite well. Later that year, two men made a flight over Paris. Farmers in some places were so alarmed by balloons falling from the sky that they attacked them with pitchforks.', q: ['What made the balloon rise?|hot air|strong wind|birds|a large engine', 'Why were animals sent up first?|Nobody knew whether it was safe.|They were lighter than the king.|They had asked to go.|People were too busy.', 'Which of these was not a passenger?|a pig|a sheep|a duck|a rooster', 'How long did the first flight in the text last?|about eight minutes|about eight hours|about a day|about an hour', 'What does “alarmed” mean?|frightened|delighted|woken up|bored', 'Why might farmers have attacked the balloons?|They did not know what they were.|They wanted to eat the animals.|The King told them to.|They were playing a game.'] }],
    4: [{ t: 'The Night Baker', x: 'While the rest of Pudding Street slept, Mr Osei\'s window glowed. By two o\'clock he had shaped ninety loaves. By four, the smell had crept under doors and through keyholes, so that the whole street dreamed of toast.\nHis daughter Efua was supposed to be asleep as well. Instead she sat on an upturned flour bucket, swinging her legs. “Doesn\'t it make you sad,” she asked, “that nobody sees you do it?”\nMr Osei considered this while he slid a tray into the oven. Then he beckoned her to the window. Across the road, a light came on. A nurse in a blue uniform stepped out, closed her door quietly, and stopped. She tilted back her head, shut her eyes and breathed in. For a moment her shoulders dropped, and she smiled at nobody at all.\n“There,” said Mr Osei, and he went back to his dough.', q: ['When did Mr Osei do his work?|at night|in the afternoon|at lunchtime|at weekends only', 'What does “the smell had crept under doors” suggest?|It spread slowly and quietly.|It was unpleasant.|It was very sudden.|Someone had carried it.', 'What was Efua sitting on?|a flour bucket|a stool|the window sill|a sack of sugar', 'Why does Mr Osei show Efua the nurse?|to show that his work makes people happy|to prove that it was morning|because the nurse had come to buy bread|because the nurse was lost', 'What does “her shoulders dropped” tell you about the nurse?|She relaxed.|She was injured.|She was disappointed.|She was carrying a bag.', 'Which word best describes Mr Osei?|contented|boastful|bitter|careless'] },
      { t: 'The Town That Moved', x: 'In the far north of Sweden, a whole town is on the move. Kiruna was built in 1900 beside an enormous iron mine. Over the years the miners have dug deeper and deeper, and the ground above has begun to crack and sink. The people had a choice: close the mine, which gives thousands of them work, or move the town.\nThey chose to move. A new centre has been built about three kilometres to the east. Many old buildings are being knocked down, but some are too precious to lose. In 2025 the town\'s famous wooden church, which weighs more than 600 tonnes, was lifted on to special trailers and driven slowly along the road. The journey took two days. Crowds lined the streets to watch, and the road had to be widened to let it pass.', q: ['Why does the town have to move?|The ground is sinking because of the mine.|The weather is too cold.|The mine has closed.|The sea is rising.', 'Why did people not simply close the mine?|Many of them work there.|It is too deep to close.|It is a famous building.|The church owns it.', 'How far away is the new centre?|about three kilometres|about thirty kilometres|about three hundred metres|about six hundred kilometres', 'Why was the church moved and not knocked down?|People thought it was too precious to lose.|It was too heavy to knock down.|It was brand new.|It was made of iron.', 'Why did the road have to be widened?|The church was very wide.|Crowds were standing on it.|The ground had cracked.|The trailers were too long.', 'What does “lined the streets” mean?|stood along both sides|painted the road|blocked the traffic|walked in a queue'] }],
    5: [{ t: 'The Beekeeper\'s Letter', x: 'The envelope had been addressed in purple ink, and it contained a key, a pressed clover flower and eleven words: “The bees are yours now. Tell them everything. Do not run.”\nSoraya had met her great-uncle only twice. She remembered a tall man who hummed. Now he was gone, and behind his empty cottage stood six white hives, murmuring like a theatre before the lights go down.\n“You needn\'t keep them,” said her mother, from a safe distance.\nSoraya walked towards the nearest hive. Every sensible part of her wished to walk the other way. A bee landed on her sleeve, considered her, and began to wash its face.\nIt felt foolish to speak, so at first she whispered. She told them that he had died on a Tuesday, in his sleep. She told them that she was twelve, that she was frightened of the new school, and that she did not know the first thing about honey. The murmuring went on, neither louder nor softer. It was, she realised, the first time in weeks that anybody had let her finish.\nWhen she came back to the gate, her mother looked at her curiously. “You\'re humming,” she said.', q: ['What was not in the envelope?|a jar of honey|a key|a flower|a message|words in ink', 'What does “murmuring like a theatre before the lights go down” suggest?|a low, expectant sound|a loud argument|complete silence|beautiful music|angry shouting', 'Why did her mother speak “from a safe distance”?|She was nervous of the bees.|She was angry with Soraya.|She was looking for the key.|She could not see the hives.|She was about to leave.', 'How did Soraya feel as she walked towards the hive?|afraid but determined|bored and tired|proud and boastful|angry with her great-uncle|calm from the start', 'Why did Soraya find it helpful to talk to the bees?|They let her speak without interrupting.|They answered her questions.|They made her laugh.|They led her to the honey.|They reminded her of school.', 'Why is it important that Soraya is humming at the end?|It links her with her great-uncle, who hummed.|It shows that she is cold.|It annoys her mother.|It frightens the bees.|It proves that she can sing.'] },
      { t: 'The Doomsday Vault', x: 'Deep inside a frozen mountain, on an island between Norway and the North Pole, is a room full of seeds. The Svalbard Global Seed Vault opened in 2008, and it now protects more than a million samples from almost every country on Earth.\nCrops are more fragile than we might suppose. War, floods, disease or a simple power cut can destroy a collection that took decades to gather. Many countries keep their own seed banks, but these can be lost. Svalbard is the back-up: a spare copy in case the original is damaged.\nThe site was chosen with care. The mountain stands well above sea level, and the frozen ground would help to keep the seeds cold even if the electricity failed. Nobody lives in the vault, and its doors are opened only a few times each year.\nIt has already proved its worth. When a seed bank in Syria was cut off by war, its scientists asked for their samples back. They planted them in safer countries, grew fresh seeds, and later returned new ones to the mountain.', q: ['What is the main purpose of the vault?|to keep spare copies of seeds safe|to grow new kinds of crops|to sell seeds to farmers|to study polar animals|to store frozen food', 'Why is the frozen ground useful?|It keeps the seeds cold if the power fails.|It makes the building cheaper.|It stops people visiting.|It helps the seeds to grow.|It hides the entrance.', 'In this text, what does “fragile” mean?|easily lost|beautifully made|very light|hard to cook|expensive', 'How did the vault help the Syrian scientists?|It returned the samples they had stored.|It gave them somewhere to live.|It ended the war.|It sent them food.|It built them a new seed bank.', 'Why does the writer compare the vault to a “back-up”?|because it protects copies, as a computer back-up does|because it is at the back of a mountain|because it runs on computers|because it is old-fashioned|because it is often closed', 'Which statement is true according to the text?|The doors are opened only a few times a year.|The vault opened in 1973.|People live in the vault.|Only Norway stores seeds there.|The vault is at the North Pole.'] }],
    6: [{ t: 'The Portrait', x: 'It was generally agreed that Great-Aunt Hester had been a disagreeable woman, and her portrait did nothing to contradict the rumour. She glared down from the first-floor landing with such conviction that visitors had been known to apologise to her. Generations of Penhaligons had hurried past with their eyes lowered.\nBeatrix, confined to the house with a broken leg and a dwindling supply of novels, had no choice but to look. The landing sofa was where she had been put, and there, opposite, was Hester.\nOn the first day, Beatrix noticed only the scowl. On the second, she noticed the hands. They were not folded, as ladies\' hands were in the other portraits, but curled, as if they had recently been holding something and resented its removal. On the third day, when the afternoon sun slid across the canvas, she saw that the paint in Hester\'s lap was thicker than it ought to have been. Beneath the grey silk lay the ghost of another shape: long, slender and flared at one end.\n“A telescope,” breathed Beatrix.\nIt took her a week of letters to discover the rest. Hester had charted two hundred stars. Her father, who had paid for the portrait, had paid the artist a little extra to make her respectable.\nBeatrix regarded the famous scowl for some time. “I should think so, too,” she said; and it seemed to her that, for the first time in a hundred and forty years, somebody on that landing had been introduced.', q: ['What does “had been known to apologise to her” suggest about the portrait?|It was so stern that it made people feel guilty.|It was badly painted.|It was hanging in the wrong place.|It reminded visitors of a friend.|It had been damaged by visitors.', 'Why did Beatrix study the portrait so closely?|She was injured and had little else to do.|She wanted to become an artist.|She had been asked to clean it.|She was hiding from visitors.|She already knew Hester\'s secret.', 'What was unusual about Hester\'s hands?|They looked as if something had been taken from them.|They were folded neatly.|They were hidden by silk.|They were holding a book.|They had been left unfinished.', 'What does “the ghost of another shape” mean here?|a faint trace of something painted over|a spirit haunting the house|a shadow cast by the sofa|a reflection of Beatrix|a hole in the canvas', 'Why had the telescope been painted out?|Her father thought it was not respectable.|Hester had broken it.|The artist could not paint it well.|It had been stolen.|Hester disliked astronomy.', 'What does Beatrix mean by “I should think so, too”?|She thinks Hester had good reason to scowl.|She agrees that Hester was disagreeable.|She believes the portrait is valuable.|She wants to be painted herself.|She is pleased with her own cleverness.', 'In the final sentence, what does “somebody … had been introduced” suggest?|Hester was finally understood as she really was.|A new visitor had arrived.|The portrait had been replaced.|Beatrix had met the artist.|The family had held a party.'] },
      { t: 'Wrong Side Up', x: 'Most of us carry a map of the world in our heads, and in most cases it is the same one: north at the top, south at the bottom, Europe comfortably near the middle. So familiar is this arrangement that it feels like a fact of nature. It is nothing of the kind.\nThe Earth, seen from space, has no top. Placing north there is merely a convention, and a fairly recent one. Many medieval European maps put east at the top, since that was where Paradise was believed to lie; our verb “to orient” comes from the Latin word for the east. In 1154 the great geographer al-Idrisi produced a magnificent map for the King of Sicily with south at the top. To a modern eye it looks upside down, until one remembers that there is no right way up.\nFlattening a globe creates a second difficulty. It cannot be done without stretching something. The popular projection devised by Gerardus Mercator in 1569 was a triumph for sailors, because a straight line drawn on it gives a constant compass bearing. The price is size. Lands far from the equator swell alarmingly: Greenland appears to rival Africa, which is in reality some fourteen times larger.\nNone of this makes maps dishonest. Every map must leave things out, and every map-maker must choose what matters. The wise reader simply remembers that somebody did the choosing.', q: ['What is the writer\'s main point in the first paragraph?|The usual world map is so familiar that we forget it is a choice.|Europe is the centre of the world.|Most people cannot read maps.|The world map is a fact of nature.|Maps should not show north.', 'What does “convention” mean in this text?|an agreed custom|a large meeting|a scientific law|a mistake|an ancient belief', 'Why did many medieval maps have east at the top?|Paradise was thought to be in the east.|Sailors preferred it.|The King of Sicily ordered it.|The sun sets in the east.|North had not been discovered.', 'Why was Mercator\'s map so useful to sailors?|Straight lines on it gave a constant compass bearing.|It showed every country at its true size.|It was shaped like a globe.|It put south at the top.|It was small enough to carry.', 'What does the example of Greenland show?|Some places look much larger than they really are.|Greenland is larger than Africa.|Mercator had visited Greenland.|Islands are difficult to draw.|Africa is close to Greenland.', 'What does “The price is size” mean?|The map\'s usefulness comes at the cost of showing areas correctly.|Larger maps are more expensive.|Sailors paid a great deal for maps.|Small countries cost less to draw.|The map was too big to use.', 'What advice does the writer give at the end?|Remember that every map reflects somebody\'s choices.|Do not trust any map.|Always place north at the top.|Use a globe rather than a map.|Draw your own maps.'] }]
  };
  var read = Bank.byId['e-read'];
  Object.keys(P).forEach(function (s) { P[s].forEach(function (p) { var b = []; p.q.forEach(function (l) { b.push(read.items[s].length); read.items[s].push({ p: p, l: l.split('|') }); }); Bank.passages[s].push(b); }); });
})();
