export type Thing = {
  id: string
  name: string
  /** In kilograms. */
  weight: number
  /** The drawings that the model is made of. More than one makes a pile. */
  parts: string[]
  /** The page of Wikipedia that tells the weight. Nothing for things without one official weight. */
  article?: string
  /** How many times heavier or lighter the other thing has to be, because the weight is rough. */
  margin: number
}

// One thing per line: id | name | weight in kilograms | drawings, and how many of them lie in the
// pile | the page of Wikipedia with the weight. The drawings are icons of Fluent Emoji or come from
// scripts/drawings.ts. Run "npm run art" after changing them.
const LIST = `
  mosquito | A mosquito | 0.0000025 | mosquito
  ant | An ant | 0.000003 | ant
  ladybug | A ladybug | 0.00002 | lady-beetle
  feather | A feather | 0.0001 | feather
  bee | A bee | 0.0001 | honeybee
  butterfly | A butterfly | 0.0005 | butterfly
  coin | A one euro coin | 0.0075 | coin | 1 euro coin
  mouse | A mouse | 0.02 | mouse | House mouse
  hamster | A golden hamster | 0.12 | hamster | Golden hamster
  egg | An egg | 0.06 | egg
  croissant | A croissant | 0.06 | croissant
  banana | A banana | 0.12 | banana
  apple | An apple | 0.18 | red-apple
  phone | A phone | 0.2 | mobile-phone
  burger | A hamburger | 0.22 | hamburger
  football | A football | 0.43 | soccer-ball | Ball (association football)
  violin | A violin | 0.45 | violin
  hedgehog | A hedgehog | 0.8 | hedgehog | European hedgehog
  pineapple | A pineapple | 1.5 | pineapple
  rabbit | A wild rabbit | 2 | rabbit | European rabbit
  guitar | A guitar | 2 | guitar
  brick | A brick | 3.5 | brick
  cat | An adult cat | 4.5 | cat | Cat
  trophy | The World Cup trophy | 6.175 | trophy | FIFA World Cup Trophy
  bowling | A bowling ball | 6.5 | bowling-ball
  watermelon | A watermelon | 9 | watermelon
  swan | A male swan | 11 | swan | Mute swan
  bicycle | A bicycle | 12 | bicycle
  tyre | A car wheel | 20 | wheel
  labrador | An adult labrador | 30 | guide-dog | Labrador Retriever
  penguin | An emperor penguin | 32 | penguin | Emperor penguin
  toilet | A toilet | 35 | toilet
  wolf | A wolf | 40 | wolf | Wolf
  anvil | An anvil | 100 | anvil
  kangaroo | A male red kangaroo | 70 | kangaroo | Red kangaroo
  washer | A washing machine | 70 | washer
  fridge | A fridge | 80 | fridge
  panda | A giant panda | 110 | panda | Giant panda
  gorilla | A male gorilla | 160 | gorilla | Western gorilla
  tiger | A male Bengal tiger | 230 | tiger | Tiger
  motorbike | A motorbike | 200 | motorcycle
  bath | A bathtub full of water | 230 | bathtub
  bear | A male polar bear | 550 | polar-bear | Polar bear
  piano | A concert piano | 480 | piano | Piano
  horse | A horse | 500 | horse | Horse
  crocodile | A male saltwater crocodile | 550 | crocodile | Saltwater crocodile
  camel | A male camel | 550 | camel | Dromedary
  cow | A dairy cow | 720 | cow | Holstein Friesian cattle
  giraffe | A male giraffe | 1190 | giraffe | Giraffe
  shark | A great white shark | 1000 | shark | Great white shark
  car | A family car | 1500 | automobile
  hippo | A hippo | 1450 | hippopotamus | Hippopotamus
  rhino | A male white rhino | 2150 | rhinoceros | White rhinoceros
  tractor | A tractor | 5000 | tractor
  helicopter | A rescue helicopter | 3700 | helicopter
  elephant | A male African elephant | 6000 | elephant | African bush elephant
  trex | A T. rex | 7000 | t-rex | Tyrannosaurus
  bus | A new London bus | 12650 | bus | New Routemaster
  moai | An Easter Island statue | 12500 | moai | Moai
  firetruck | A fire engine | 14000 | fire-engine
  sauropod | A brachiosaurus | 38000 | sauropod | Brachiosaurus
  tank | A battle tank | 60000 | tank | M1 Abrams
  whale | A blue whale | 110000 | spouting-whale | Blue whale
  boeing | An empty Boeing 747 | 184000 | boeing | Boeing 747-400
  liberty | The Statue of Liberty | 204000 | statue-of-liberty | Statue of Liberty
  station | The space station | 450000 | station | International Space Station
  cloud | A small white cloud | 500000 | cloud
  rocket | A Moon rocket, fueled | 2900000 | rocket | Saturn V
  eiffel | The Eiffel Tower | 10100000 | eiffel | Eiffel Tower
  submarine | The biggest submarine | 48000000 | submarine | Typhoon-class submarine
  titanic | The Titanic | 52000000 | titanic | Titanic
  carrier | An aircraft carrier | 100000000 | carrier | Nimitz-class aircraft carrier
  pyramid | The Great Pyramid | 6000000000 | pyramid | Great Pyramid of Giza
  croissants | A thousand croissants | 60 | croissant x15
  cats | Five cats | 22.5 | cat x5
  antmillion | A million ants | 3 | ant x15
  beemillion | A million bees | 100 | honeybee x15
  apples | A thousand apples | 180 | red-apple x15
  bricks | A hundred bricks | 350 | brick x10
  pizzas | A hundred pizzas | 40 | pizza x10
  penguins | A hundred emperor penguins | 3200 | penguin x10 | Emperor penguin
  elephants | Ten male African elephants | 60000 | elephant x10 | African bush elephant
  gold | All the gold ever mined | 200000000 | gold x10 | Gold reserve
  allelephants | All the elephants on Earth | 1400000000 | elephant x15
  mammals | All the wild mammals on Earth | 60000000000 | spouting-whale fox lion bear zebra deer elephant wolf kangaroo monkey x10
  ants | All the ants on Earth | 70000000000 | ant x21
  people | All the people on Earth | 400000000000 | cook astronaut farmer construction-worker princess ninja student mechanic singer guard x10 | Biomass (ecology)
  cattle | All the cattle on Earth | 650000000000 | cow ox water-buffalo x10 | Cattle
  cars | All the cars on Earth | 2000000000000 | automobile taxi sport-utility-vehicle police-car x10
  baikal | The water of Lake Baikal | 23600000000000000 | lake | Lake Baikal
  air | All the air on Earth | 5150000000000000000 | air | Atmosphere of Earth
  oceans | The water of all the oceans | 1400000000000000000000 | water-wave | Hydrosphere
  moon | The Moon | 73500000000000000000000 | full-moon | Moon
  earth | The Earth | 5970000000000000000000000 | globe-showing-europe-africa | Earth
  saturn | Saturn | 568000000000000000000000000 | ringed-planet | Saturn
  sun | The Sun | 1990000000000000000000000000000 | sun | Sun
  microbe | A bacterium | 0.000000000000001 | microbe
  snowflake | A snowflake | 0.000003 | snowflake
  fly | A housefly | 0.000012 | fly
  needle | A sewing needle | 0.0002 | sewing-needle
  leaf | A maple leaf | 0.001 | maple-leaf
  clip | A paperclip | 0.001 | paperclip
  banknote | A dollar bill | 0.001 | dollar-banknote | United States one-dollar bill
  pill | A pill | 0.0005 | pill
  chestnut | A chestnut | 0.012 | chestnut
  dice | A die | 0.005 | game-die
  cricket | A cricket | 0.001 | cricket
  cockroach | A cockroach | 0.003 | cockroach
  scorpion | An emperor scorpion | 0.03 | scorpion | Emperor scorpion
  tooth | A human tooth | 0.0015 | tooth
  lipstick | A lipstick | 0.02 | lipstick
  strawberry | A strawberry | 0.02 | strawberry
  cherries | Two cherries | 0.016 | cherries
  pencil | A pencil | 0.006 | pencil
  cigarette | A cigarette | 0.001 | cigarette
  racket | A tennis racket | 0.3 | tennis | Racket (sports equipment)
  bat | A bat | 0.01 | bat
  chick | A chick | 0.04 | front-facing-baby-chick
  bird | A house sparrow | 0.03 | bird | House sparrow
  frog | A frog | 0.03 | frog
  snail | A garden snail | 0.01 | snail
  spider | A Goliath spider | 0.17 | spider | Goliath birdeater
  cookie | A cookie | 0.03 | cookie
  doughnut | A doughnut | 0.07 | doughnut
  tomato | A tomato | 0.12 | tomato
  carrot | A carrot | 0.07 | carrot
  onion | An onion | 0.15 | onion
  garlic | A head of garlic | 0.05 | garlic
  potato | A potato | 0.17 | potato
  lemon | A lemon | 0.1 | lemon
  avocado | An avocado | 0.2 | avocado
  corn | An ear of corn | 0.25 | ear-of-corn
  chocolate | A bar of chocolate | 0.1 | chocolate-bar
  sushi | A piece of sushi | 0.035 | sushi
  hotdog | A hot dog | 0.15 | hot-dog
  taco | A taco | 0.17 | taco
  pretzel | A big pretzel | 0.12 | pretzel
  butter | A block of butter | 0.25 | butter
  coffee | A cup of coffee | 0.5 | hot-beverage
  beer | A full pint of beer | 1.1 | beer-mug
  wine | A full bottle of champagne | 1.6 | bottle-with-popping-cork
  bread | A loaf of bread | 0.8 | bread
  honey | A jar of honey | 1.3 | honey-pot
  cake | A birthday cake | 1.5 | birthday-cake
  cheese | A wheel of parmesan | 38 | cheese | Parmesan
  coconut | A coconut | 1.4 | coconut
  pumpkin | A Halloween pumpkin | 6 | jack-o-lantern
  melon | A melon | 1.6 | melon
  eggplant | An eggplant | 0.4 | eggplant
  broccoli | A head of broccoli | 0.5 | broccoli
  glasses | A pair of glasses | 0.025 | glasses
  watch | A wristwatch | 0.1 | watch
  ring | A wedding ring | 0.005 | ring
  key | A house key | 0.01 | key
  candle | A candle | 0.1 | candle
  bulb | A light bulb | 0.035 | light-bulb
  battery | An AA battery | 0.023 | battery | AA battery
  baseball | A baseball | 0.145 | baseball
  basketball | A basketball | 0.6 | basketball | Basketball (ball)
  volleyball | A volleyball | 0.27 | volleyball | Volleyball (ball)
  yarn | A ball of yarn | 0.1 | yarn
  frisbee | A frisbee | 0.175 | flying-disc
  boomerang | A boomerang | 0.2 | boomerang
  skate | A roller skate | 1.5 | roller-skate
  sneaker | A running shoe | 0.3 | running-shoe
  boot | A hiking boot | 0.8 | hiking-boot
  heel | A high heel | 0.25 | high-heeled-shoe
  jeans | A pair of jeans | 0.7 | jeans
  tshirt | A T-shirt | 0.15 | t-shirt
  hat | A top hat | 0.15 | top-hat
  crown | The crown of England | 2.23 | crown | St Edward's Crown
  teddy | A teddy bear | 0.4 | teddy-bear
  umbrella | An umbrella | 0.5 | umbrella
  hammer | A hammer | 0.7 | hammer
  axe | An axe | 2 | axe
  wrench | A wrench | 0.4 | wrench
  scissors | A pair of scissors | 0.08 | scissors
  toolbox | A full toolbox | 12 | toolbox
  extinguisher | A fire extinguisher | 9 | fire-extinguisher
  camera | A camera | 0.8 | camera
  gamepad | A game controller | 0.28 | video-game
  headphones | A pair of headphones | 0.25 | headphone
  laptop | A laptop | 1.5 | laptop
  television | An old television | 30 | television
  printer | A printer | 7 | printer
  telescope | A telescope | 15 | telescope
  microscope | A microscope | 5 | microscope
  book | A dictionary | 2 | closed-book
  newspaper | A newspaper | 0.2 | newspaper
  trumpet | A trumpet | 1.1 | trumpet
  saxophone | A saxophone | 2.5 | saxophone
  accordion | An accordion | 10 | accordion
  drum | A snare drum | 4 | drum
  suitcase | A holiday suitcase | 20 | luggage
  chair | A wooden chair | 5 | chair
  sofa | A sofa | 50 | couch-and-lamp
  bed | A double bed | 90 | bed
  door | A wooden door | 25 | door
  ladder | A ladder | 10 | ladder
  cart | A shopping cart | 20 | shopping-cart
  computer | A desktop computer | 10 | desktop-computer
  curling | A curling stone | 19 | curling-stone | Curling
  skateboard | A skateboard | 3.5 | skateboard
  scooter | A kick scooter | 5 | kick-scooter
  sled | A sled | 4 | sled
  canoe | A canoe | 30 | canoe
  moped | A motor scooter | 110 | motor-scooter
  wheelchair | An electric wheelchair | 120 | motorized-wheelchair
  tent | A tent | 4 | tent
  oildrum | A barrel of crude oil | 136 | oil-drum
  statuebell | Big Ben, the bell | 13700 | bell | Big Ben
  slotmachine | A slot machine | 110 | slot-machine
  brain | A human brain | 1.3 | brain | Human brain
  heart | A human heart | 0.3 | anatomical-heart | Heart
  bone | A human skeleton | 10 | skull | Human skeleton
  baby | A newborn baby | 3.5 | baby | Birth weight
  astronaut | An astronaut in a spacesuit | 225 | astronaut
  chipmunk | A chipmunk | 0.1 | chipmunk | Eastern chipmunk
  rat | A rat | 0.3 | rat | Brown rat
  squid | A squid | 0.5 | squid
  crab | A crab | 1 | crab
  lobster | A lobster | 0.8 | lobster | American lobster
  owl | A tawny owl | 0.6 | owl | Tawny owl
  parrot | A macaw | 1.2 | parrot | Blue-and-yellow macaw
  duck | A duck | 1.1 | duck | Mallard
  rooster | A rooster | 3 | rooster
  flamingo | A flamingo | 3 | flamingo | Greater flamingo
  peacock | A peacock | 5 | peacock | Indian peafowl
  turkey | A wild turkey | 7.6 | turkey | Wild turkey
  goose | A wild goose | 3.3 | goose | Greylag goose
  eagle | A bald eagle | 4.8 | eagle | Bald eagle
  skunk | A skunk | 3 | skunk | Striped skunk
  sloth | A sloth | 4 | sloth | Brown-throated sloth
  fox | A red fox | 6 | fox
  raccoon | A raccoon | 8 | raccoon
  otter | A sea otter | 25 | otter | Sea otter
  koala | A koala | 10 | koala | Koala
  badger | A badger | 10 | badger | European badger
  octopus | A giant Pacific octopus | 15 | octopus | Giant Pacific octopus
  beaver | A beaver | 20 | beaver | Eurasian beaver
  poodle | A standard poodle | 26 | poodle | Poodle
  monkey | A baboon | 23 | monkey | Chacma baboon
  snake | A green anaconda | 55 | snake | Green anaconda
  goat | A goat | 60 | goat
  llama | A llama | 100 | llama | Llama
  orangutan | A male orangutan | 75 | orangutan | Orangutan
  leopard | A male leopard | 52 | leopard | Leopard
  sheep | A sheep | 80 | ewe
  boar | A wild boar | 85 | boar | Wild boar
  seal | A harbor seal | 110 | seal | Harbor seal
  turtle | A male giant tortoise | 290 | turtle | Galápagos tortoise
  dolphin | A bottlenose dolphin | 300 | dolphin | Common bottlenose dolphin
  pig | A farm pig | 220 | pig | Pig
  donkey | A donkey | 200 | donkey
  deer | A male red deer | 200 | deer | Red deer
  lion | A male lion | 200 | lion | Lion
  zebra | A male zebra | 270 | zebra | Plains zebra
  moose | A male moose | 475 | moose | Moose
  bison | A male bison | 800 | bison | American bison
  buffalo | A water buffalo | 450 | water-buffalo | Water buffalo
  mammoth | A woolly mammoth | 5200 | mammoth | Woolly mammoth
  tree | An old oak tree | 10000 | deciduous-tree
  christmastree | A Christmas tree | 15 | christmas-tree
  cactus | A giant saguaro cactus | 1800 | cactus | Saguaro
  palm | A coconut palm | 1000 | palm-tree
  racingcar | A Formula 1 car | 800 | racing-car | Formula One car
  taxi | A London taxi | 2230 | taxi | LEVC TX
  pickup | A pickup truck | 2300 | pickup-truck
  ambulance | An ambulance | 5000 | ambulance
  smallplane | A small propeller plane | 770 | small-airplane | Cessna 172
  satellite | The Hubble telescope | 11000 | satellite | Hubble Space Telescope
  truck | A loaded truck | 40000 | articulated-lorry
  tram | A city tram | 40000 | tram-car
  locomotive | The fastest steam locomotive | 168000 | locomotive | LNER Class A4 4468 Mallard
  metro | An empty metro train | 200000 | metro
  bullet | A French high-speed train | 380000 | high-speed-train | TGV Duplex
  sailboat | A sailing yacht | 8000 | sailboat
  speedboat | A speedboat | 1500 | speedboat
  ferry | A big ferry | 30000000 | ferry
  cruise | The biggest cruise ship | 100000000 | passenger-ship
  house | A family house | 150000 | house
  ferris | The London Eye | 2100000 | ferris-wheel
  tokyotower | The Tokyo Tower | 4000000 | tokyo-tower | Tokyo Tower
  hotdogs | A thousand hot dogs | 150 | hot-dog x15
  eggs | A thousand eggs | 60 | egg x15
  bananas | Ten thousand bananas | 1200 | banana x15
  coins | A million one euro coins | 7500 | coin x21
  bills | A million dollar bills | 1000 | dollar-banknote x15
  feathers | A million feathers | 100 | feather x15
  phones | A thousand phones | 200 | mobile-phone x15
  footballs | A thousand footballs | 430 | soccer-ball x15
  mice | A thousand mice | 20 | mouse x15
  hamsters | A hundred golden hamsters | 12 | hamster x15 | Golden hamster
  frogs | A thousand frogs | 30 | frog x15
  pigs | Ten farm pigs | 2200 | pig x10 | Pig
  cows | A hundred dairy cows | 72000 | cow x15 | Holstein Friesian cattle
  gorillas | Ten male gorillas | 1600 | gorilla x10 | Western gorilla
  watermelons | A hundred watermelons | 900 | watermelon x10
  books | A thousand dictionaries | 2000 | closed-book x15
  pianos | Ten concert pianos | 4800 | piano x6 | Piano
  wheels | A hundred car wheels | 2000 | wheel x10
  teddies | A thousand teddy bears | 400 | teddy-bear x15
  burgers | A million hamburgers | 220000 | hamburger x21
  sharks | Ten great white sharks | 10000 | shark x6 | Great white shark
  boeings | Ten empty Boeing 747s | 1840000 | boeing x6 | Boeing 747-400
  trucks | A hundred loaded trucks | 4000000 | articulated-lorry x10
  whales | A hundred blue whales | 11000000 | spouting-whale x10 | Blue whale
  chickens | All the chickens on Earth | 40000000000 | rooster x15
  allwhales | All the blue whales on Earth | 1500000000 | spouting-whale x15 | Blue whale
  allphones | All the phones on Earth | 1500000000 | mobile-phone x21
`

/** These differ too much from one to another, or the weight is an estimate. */
const ROUGH = /^All |sheep|goat|cactus|camel|bison|buffalo|dolphin|pig|tortoise|octopus|wolf|koala|sloth/
const marginOf = (name: string, article?: string) => (!article ? 3 : ROUGH.test(name) ? 2.5 : 1.8)

export const THINGS: Thing[] = LIST.trim().split('\n').map((line) => {
  const [id, name, weight, drawings, article] = line.split('|').map((part) => part.trim())
  const [names, count] = drawings.split(' x')
  const kinds = names.split(' ')
  return { id, name, weight: Number(weight), article, margin: marginOf(name, article), parts: Array.from({ length: Number(count ?? 1) }, (_, i) => kinds[i % kinds.length]) }
}).sort((a, b) => a.weight - b.weight)

export const thing = (id: string) => THINGS.find((item) => item.id === id)!

const NAMES = ['', ' thousand', ' million', ' billion', ' trillion', ' quadrillion', ' quintillion', ' sextillion', ' septillion', ' octillion']

/** Two important digits are enough for a guess. */
const round = (value: number) => {
  const step = 10 ** Math.max(0, Math.floor(Math.log10(value)) - 2)
  return Math.round(value / step) * step
}

function long(value: number): string {
  if (value < 10) return String(Number(value.toFixed(1)))
  let size = 0
  let left = round(value)
  while (left >= 1e6 || (size > 0 && left >= 1000 && size < NAMES.length - 1)) {
    if (size === NAMES.length - 1) break
    left /= 1000
    size++
  }
  // "183 thousand" reads worse than "183,000"
  if (size === 1) [left, size] = [left / 1000, 2]
  return Number(left.toPrecision(3)).toLocaleString('en') + NAMES[size]
}

/** The spaces in it do not break lines. */
export const weigh = (kilograms: number) => written(kilograms).replaceAll(' ', '\u00a0')

function written(kilograms: number): string {
  if (kilograms < 0.001) return `${(kilograms * 1e6).toLocaleString('en', { maximumSignificantDigits: 2 })} mg`
  if (kilograms < 1) return `${Number((kilograms * 1000).toPrecision(3))} g`
  if (kilograms < 1000) return `${Number(kilograms.toPrecision(3))} kg`
  return `${long(kilograms / 1000)} t`
}

export const times = (ratio: number) => `${long(ratio)}×`
