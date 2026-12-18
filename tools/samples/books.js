/* 50권 샘플 구성: 책마다 표지 엠블럼 + 활동 7개 [renderer, options]
   renderer 이름은 activities.js 의 A.* 와 같다. */
'use strict';
const { C } = require('./icons');

/* ---------- 공용 문항 은행 ---------- */
const IS_A = [['apple', 'a', ['a', 'm', 't']], ['bus', 'b', ['d', 'b', 'p']], ['cat', 'c', ['c', 's', 'o']], ['dog', 'd', ['b', 'd', 'g']], ['fish', 'f', ['f', 'v', 'h']], ['hat', 'h', ['n', 'h', 'k']], ['moon', 'm', ['m', 'n', 'w']], ['sun', 's', ['z', 'c', 's']], ['pig', 'p', ['p', 'q', 'b']]];
const IS_B = [['bed', 'b', ['b', 'd', 'p']], ['duck', 'd', ['t', 'd', 'b']], ['egg', 'e', ['a', 'i', 'e']], ['fox', 'f', ['f', 'x', 'v']], ['kite', 'k', ['t', 'k', 'h']], ['leaf', 'l', ['l', 'i', 'f']], ['nest', 'n', ['m', 'n', 'u']], ['rocket', 'r', ['r', 'n', 'w']], ['van', 'v', ['w', 'v', 'f']]];
const IS_C = [['web', 'w', ['w', 'v', 'm']], ['yoyo', 'y', ['j', 'y', 'u']], ['zebra', 'z', ['s', 'z', 'x']], ['jam', 'j', ['g', 'y', 'j']], ['queen', 'q', ['q', 'k', 'p']], ['igloo', 'i', ['e', 'i', 'a']], ['octopus', 'o', ['o', 'a', 'u']], ['umbrella', 'u', ['a', 'o', 'u']], ['tent', 't', ['d', 't', 'f']]];
const END = [['cat', 't', ['c', 'a', 't']], ['bus', 's', ['b', 's', 'u']], ['dog', 'g', ['d', 'o', 'g']], ['sun', 'n', ['m', 'n', 's']], ['bed', 'd', ['b', 'd', 'p']], ['cup', 'p', ['p', 'c', 'b']], ['web', 'b', ['w', 'd', 'b']], ['fox', 'x', ['x', 'f', 's']], ['jam', 'm', ['n', 'j', 'm']]];
const RHYME_A = [['cat', ['dog', 'hat', 'sun'], 1], ['hen', ['pen', 'pig', 'box'], 0], ['fox', ['cup', 'bed', 'box'], 2], ['car', ['star', 'bus', 'kite'], 0], ['mouse', ['moon', 'house', 'ball'], 1]];
const RHYME_B = [['rock', ['sock', 'sun', 'fish'], 0], ['tree', ['cup', 'bee', 'hat'], 1], ['dog', ['cat', 'egg', 'frog'], 2], ['bee', ['key', 'bus', 'pig'], 0], ['house', ['duck', 'mouse', 'bed'], 1]];
const CVC_MATCH = [['cat', 'cat'], ['sun', 'sun'], ['bed', 'bed'], ['pig', 'pig'], ['cup', 'cup']];
const BLEND_MATCH = [['fish', 'fish'], ['duck', 'duck'], ['frog', 'frog'], ['nest', 'nest'], ['tent', 'tent']];
const LONG_MATCH = [['cake', 'cake'], ['kite', 'kite'], ['boat', 'boat'], ['bee', 'bee'], ['queen', 'queen']];
const ANIMAL_MATCH = [['zebra', 'zebra'], ['whale', 'whale'], ['rabbit', 'rabbit'], ['octopus', 'octopus'], ['elephant', 'elephant']];
const SYL = [['banana', 'banana', 3], ['apple', 'apple', 2], ['cat', 'cat', 1], ['rabbit', 'rabbit', 2], ['umbrella', 'umbrella', 3], ['sun', 'sun', 1]];
const SYL_B = [['elephant', 'elephant', 3], ['pencil', 'pencil', 2], ['dog', 'dog', 1], ['octopus', 'octopus', 3], ['zebra', 'zebra', 2], ['rocket', 'rocket', 2]];
const SB = [['cat', 'cat'], ['sun', 'sun'], ['pig', 'pig'], ['bed', 'bed'], ['cup', 'cup'], ['fox', 'fox']];
const SB_B = [['hen', 'hen'], ['bus', 'bus'], ['web', 'web'], ['jam', 'jam'], ['box', 'box'], ['van', 'van']];
const SB_4 = [['nest', 'nest'], ['frog', 'frog'], ['tent', 'tent'], ['duck', 'duck'], ['fish', 'fish'], ['milk', 'milk']];
const LOWER = [...'abcdefghijklmnopqrstuvwxyz'];
const NONSENSE = ['sim', 'lut', 'fep', 'mog', 'tav', 'jit', 'bok', 'nuf', 'dep', 'raf', 'hib', 'zot'];
const SW1 = ['the', 'and', 'see', 'like', 'is', 'can'];
const SW2 = ['said', 'was', 'have', 'they', 'come', 'what'];
const SW3 = ['look', 'here', 'my', 'you', 'we', 'go'];

const P_KITE = { heading: 'The Red Kite', pics: ['kite', 'dog', 'tree'], text: ['Sam has a red kite.', 'He runs in the park. The kite goes up, up, up!', 'A dog sees the kite. The dog runs, too.'], questions: [{ q: 'What color is the kite?', o: ['blue', 'red', 'green'], a: 1 }, { q: 'Where does Sam run?', o: ['in the park', 'in the house', 'at school'], a: 0 }, { q: 'Who runs with Sam?', o: ['icon:cat', 'icon:dog', 'icon:duck'], a: 1 }] };
const P_SEED = { heading: 'A Little Seed', pics: ['seed', 'water', 'sprout'], text: ['Mia puts a seed in a pot.', 'She gives it water every day. The sun is warm.', 'One day, a little green sprout comes up! Mia is happy.'], questions: [{ q: 'What does Mia put in the pot?', o: ['a seed', 'a rock', 'a shoe'], a: 0 }, { q: 'What does Mia give the seed every day?', o: ['icon:cookie', 'icon:water', 'icon:sock'], a: 1 }, { q: 'How does Mia feel at the end?', o: ['sad', 'happy', 'angry'], a: 1 }] };
const P_FROG = { heading: 'All About Frogs', pics: ['frog', 'insect', 'water'], text: ['Frogs live near ponds.', 'A frog has long back legs. It can jump very far.', 'Frogs eat insects. A baby frog is called a tadpole.'], questions: [{ q: 'Where do frogs live?', o: ['near ponds', 'in the snow', 'in a nest'], a: 0 }, { q: 'What helps a frog jump far?', o: ['its eyes', 'its long back legs', 'its mouth'], a: 1 }, { q: 'What do frogs eat?', o: ['icon:cookie', 'icon:insect', 'icon:carrot'], a: 1 }, { q: 'A baby frog is called a …', o: ['tadpole', 'puppy', 'chick'], a: 0 }] };
const P_HAT = { heading: 'Ben’s Lost Hat', pics: ['hat', 'bed', 'dog'], text: ['Ben could not find his hat. He looked under the bed. He looked in his bag.', 'Then he saw the dog. The dog was sleeping on the hat!', 'Ben laughed and gave the dog a hug.'], questions: [{ q: 'What is the story mostly about?', o: ['Ben looks for his hat', 'Ben goes to school', 'Ben eats lunch'], a: 0 }, { q: 'Where was the hat?', o: ['under the bed', 'under the dog', 'in the bag'], a: 1 }, { q: 'How did Ben feel at the end?', o: ['He thought it was funny', 'He was scared', 'He was angry'], a: 0 }] };
const P_BUS = { heading: 'On the Bus', pics: ['bus', 'cat'], text: ['I get on the bus. The bus is big and yellow.', 'I sit with my friend. We see a cat.', 'The bus stops at school.'], questions: [{ q: 'What color is the bus?', o: ['red', 'yellow', 'blue'], a: 1 }, { q: 'What do we see?', o: ['icon:dog', 'icon:cat', 'icon:bird'], a: 1 }, { q: 'Where does the bus stop?', o: ['at school', 'at the zoo', 'at the park'], a: 0 }] };
const P_WHALE = { heading: 'Whales', pics: ['whale', 'water', 'fish'], text: ['A whale lives in the sea. It is very, very big.', 'A whale is not a fish. It comes up to breathe air.', 'Some whales sing songs to each other!'], questions: [{ q: 'Where does a whale live?', o: ['in the sea', 'in a tree', 'on a farm'], a: 0 }, { q: 'Is a whale a fish?', o: ['yes', 'no'], a: 1 }, { q: 'Why does a whale come up?', o: ['to breathe air', 'to eat cake', 'to sleep'], a: 0 }, { q: 'What can some whales do?', o: ['fly', 'sing', 'climb'], a: 1 }] };

const INF = [
  { q: 'Lily put on her boots and took her umbrella. What is the weather like?', o: ['icon:sun', 'icon:rain', 'icon:snowman'], a: 1 },
  { q: 'Max yawned and rubbed his eyes. He put on his pajamas. What will Max do next?', o: ['go to bed', 'eat lunch', 'go swimming'], a: 0 },
  { q: 'There were crumbs on the plate and on the dog’s nose. Who ate the cookie?', o: ['icon:cat', 'icon:dog', 'icon:bird'], a: 1 },
  { q: 'Nina’s ice cream fell on the ground. Her lip shook. How does Nina feel?', o: ['happy', 'sad', 'sleepy'], a: 1 },
  { q: 'The children wore hats and mittens. They made a snowman. What season is it?', o: ['summer', 'winter', 'spring'], a: 1 }
];
const CAUSE = [
  { q: 'Tom forgot to water his plant for a week. What happened?', o: ['The plant grew tall', 'The plant dried up', 'The plant sang'], a: 1 },
  { q: 'The glass fell off the table onto the hard floor. What will happen next?', o: ['It will break', 'It will fly', 'It will grow'], a: 0 },
  { q: 'The sky is dark and gray. What will Ava need soon?', o: ['icon:umbrella', 'icon:sunglasses', 'icon:kite'], a: 0 },
  { q: 'The baby bird opened its mouth wide when its mother came back. Why?', o: ['It was hungry', 'It was cold', 'It was singing'], a: 0 },
  { q: 'Leo ran all the way to the park. Now his face is red. Why?', o: ['He is tired and hot', 'He is sleepy', 'He is cold'], a: 0 }
];

const MC_LIT = [
  { q: 'Which picture begins with the same sound as “ball”?', o: ['icon:bus', 'icon:cat', 'icon:sun'], a: 0 },
  { q: 'Which word rhymes with “hat”?', o: ['cat', 'hen', 'cup'], a: 0 },
  { q: 'Which letter makes the /m/ sound?', o: ['n', 'm', 'w'], a: 1 },
  { q: 'Which one is the word “dog”?', o: ['dig', 'god', 'dog'], a: 2 },
  { q: 'Which one can you read?', o: ['icon:book', 'icon:shoe', 'icon:cup'], a: 0 },
  { q: 'How many syllables are in “rabbit”?', pic: ['icon:rabbit'], o: ['1', '2', '3'], a: 1 }
];
const MC_NUM = [
  { q: 'How many stars?', pic: ['icon:star', 'icon:star', 'icon:star', 'icon:star', 'icon:star'], o: ['4', '5', '6'], a: 1 },
  { q: 'Which number is the greatest?', o: ['7', '3', '9'], a: 2 },
  { q: 'Which shape has 3 sides?', o: ['square:blue', 'triangle:red', 'circle:green'], a: 1 },
  { q: 'What number comes after 14?', o: ['13', '15', '16'], a: 1 },
  { q: 'Sara has 3 apples. She gets 2 more. How many now?', pic: ['icon:apple', 'icon:apple', 'icon:apple', 'txt:+', 'icon:apple', 'icon:apple'], o: ['4', '5', '6'], a: 1 }
];
const MC_READ = [
  { q: 'Read: “The cat sat on the mat.” Where did the cat sit?', o: ['on the bed', 'on the mat', 'on the hat'], a: 1 },
  { q: 'Which word means the same as “big”?', o: ['small', 'large', 'fast'], a: 1 },
  { q: 'Which word is the opposite of “hot”?', o: ['warm', 'cold', 'wet'], a: 1 },
  { q: 'Which one is a sentence?', o: ['the red ball', 'The ball is red.', 'red ball the'], a: 1 },
  { q: 'What would you learn from a book about frogs?', o: ['How frogs jump', 'A song about a king', 'How to bake a cake'], a: 0 },
  { q: 'Which word has the same middle sound as “pig”?', o: ['pot', 'sit', 'cup'], a: 1 }
];
const MC_MATH = [
  { q: 'Which number is ten more than 6?', o: ['7', '16', '60'], a: 1 },
  { q: 'Which object is shaped like a cube?', o: ['icon:ball', 'icon:box', 'icon:tent'], a: 1, why: 'box는 정육면체 모양' },
  { q: '5 + 3 = ?', o: ['7', '8', '9'], a: 1 },
  { q: '9 − 4 = ?', o: ['5', '6', '4'], a: 0 },
  { q: '7 + ___ = 10', o: ['2', '3', '4'], a: 1 },
  { q: 'Count by tens: 10, 20, 30, ___', o: ['31', '40', '50'], a: 1 },
  { q: 'Which is the heaviest?', o: ['icon:elephant', 'icon:mouse', 'icon:feather'], a: 0 }
];
const MC_PICREAD = [
  { q: 'I can fly in the sky.', o: ['icon:pig', 'icon:bird', 'icon:fish'], a: 1 },
  { q: 'It is yellow and you can eat it.', o: ['icon:banana', 'icon:sun', 'icon:bus'], a: 0 },
  { q: 'You wear it when it is cold.', o: ['icon:sunglasses', 'icon:scarf', 'icon:cup'], a: 1 },
  { q: 'It has eight arms and lives in the sea.', o: ['icon:octopus', 'icon:fish', 'icon:frog'], a: 0 },
  { q: 'You sleep in it at night.', o: ['icon:chair', 'icon:bed', 'icon:car'], a: 1 }
];
const MC_VOCAB = [
  { q: 'Which one do you use to cut paper?', o: ['icon:glue', 'icon:scissors', 'icon:ruler'], a: 1 },
  { q: 'Which one is an animal that lives in the sea?', o: ['icon:whale', 'icon:lion', 'icon:bear'], a: 0 },
  { q: 'Which one do you wear on your hands?', o: ['icon:sock', 'icon:mitten', 'icon:hat'], a: 1 },
  { q: 'Which one is a vegetable?', o: ['icon:carrot', 'icon:cookie', 'icon:cake'], a: 0 },
  { q: 'Which one tells you the time?', o: ['icon:watch', 'icon:key', 'icon:bell'], a: 0 }
];

const ODD = [
  { i: ['apple', 'banana', 'orange', 'car'], a: 3, why: 'car는 과일이 아님' },
  { i: ['dog', 'cat', 'pig', 'chair'], a: 3, why: 'chair는 동물이 아님' },
  { i: ['circle:red', 'circle:blue', 'square:red', 'circle:green'], a: 2, why: '혼자 모양이 다름' },
  { i: ['bus', 'car', 'van', 'tree'], a: 3, why: 'tree는 탈것이 아님' },
  { i: ['sock', 'shoe', 'hat', 'fish'], a: 3, why: 'fish는 입는 것이 아님' }
];
const ODD_B = [
  { i: ['moon', 'sun', 'star', 'cup'], a: 3, why: 'cup은 하늘에 있지 않음' },
  { i: ['pencil', 'crayon', 'pen', 'banana'], a: 3, why: 'banana로는 쓸 수 없음' },
  { i: ['fish', 'whale', 'octopus', 'lion'], a: 3, why: 'lion은 바다에 살지 않음' },
  { i: ['triangle:navy', 'triangle:red', 'triangle:green', 'triangle:yellow:180'], a: 3, why: '혼자 방향이 뒤집힘' },
  { i: ['star:yellow', 'heart:yellow', 'circle:yellow', 'star:blue'], a: 3, why: '혼자 색이 다름' }
];
const CATS = [
  { g: ['apple', 'banana', 'orange'], o: ['grapes', 'car', 'shoe'], a: 0, why: '과일' },
  { g: ['dog', 'cat', 'rabbit'], o: ['chair', 'pig', 'cup'], a: 1, why: '동물' },
  { g: ['bus', 'car', 'van'], o: ['boat', 'tree', 'sock'], a: 0, why: '탈것' },
  { g: ['hat', 'sock', 'shoe'], o: ['apple', 'scarf', 'bell'], a: 1, why: '입는 것' },
  { g: ['pencil', 'crayon', 'scissors'], o: ['fish', 'cloud', 'ruler'], a: 2, why: '학용품' }
];
const ANALOGY = [
  { p: ['icon:hen', 'icon:egg', 'icon:tree'], o: ['icon:apple', 'icon:dog', 'icon:car'], a: 0, why: '닭은 달걀을, 나무는 사과를 만든다' },
  { p: ['icon:rain', 'icon:umbrella', 'icon:sun'], o: ['icon:mitten', 'icon:sunglasses', 'icon:boat'], a: 1, why: '비에는 우산, 해에는 선글라스' },
  { p: ['icon:fish', 'icon:water', 'icon:bird'], o: ['icon:rock', 'icon:shoe', 'icon:cloud'], a: 2, why: '물고기는 물에서, 새는 하늘에서' },
  { p: ['circle:red', 'circle:blue', 'triangle:red'], o: ['triangle:red', 'triangle:blue', 'square:blue'], a: 1, why: '모양은 그대로, 빨강→파랑' },
  { p: ['triangle:green', 'triangle:green:180', 'arrow:navy'], o: ['arrow:navy:90', 'flag:navy', 'arrow:navy:180'], a: 2, why: '거꾸로 뒤집기(180° 회전)' }
];
const ANALOGY_B = [
  { p: ['icon:cat', 'icon:mouse', 'icon:frog'], o: ['icon:insect', 'icon:cake', 'icon:car'], a: 0, why: '잡아먹는 먹이' },
  { p: ['icon:sock', 'icon:shoe', 'icon:mitten'], o: ['icon:hat', 'icon:scarf', 'icon:glue'], a: 0, why: '안에 신는 것 → 바깥 것 / 손 → 머리 (같은 짝: 착용)' },
  { p: ['icon:cup', 'icon:milk', 'icon:bowl'], o: ['icon:cookie', 'icon:shoe', 'icon:door'], a: 0, why: '담는 그릇과 먹는 것' },
  { p: ['square:blue', 'square:blue', 'heart:red'], o: ['heart:red', 'heart:blue', 'star:red'], a: 0, why: '똑같은 것끼리 짝' },
  { p: ['circle:navy', 'halfcircle:navy', 'square:navy'], o: ['rect:navy', 'triangle:navy', 'circle:navy'], a: 0, why: '반으로 자르기' }
];
const PAT = [
  { s: ['circle:red', 'circle:blue', 'circle:red', 'circle:blue', 'circle:red'], o: ['circle:red', 'circle:blue', 'square:blue'], a: 1 },
  { s: ['icon:apple', 'icon:apple', 'icon:banana', 'icon:apple', 'icon:apple'], o: ['icon:apple', 'icon:banana', 'icon:orange'], a: 1 },
  { s: ['square:green', 'triangle:yellow', 'circle:purple', 'square:green', 'triangle:yellow'], o: ['square:green', 'circle:purple', 'triangle:yellow'], a: 1 },
  { s: ['star:yellow', 'star:yellow', 'heart:red', 'star:yellow', 'star:yellow'], o: ['heart:red', 'star:yellow', 'circle:red'], a: 0 },
  { s: ['txt:1', 'txt:2', 'txt:3', 'txt:1', 'txt:2'], o: ['txt:1', 'txt:3', 'txt:4'], a: 1 }
];
const PAT_GROW = [
  { s: ['txt:2', 'txt:4', 'txt:6', 'txt:8', 'txt:10'], o: ['txt:11', 'txt:12', 'txt:14'], a: 1 },
  { s: ['arrow:navy:0', 'arrow:navy:90', 'arrow:navy:180', 'arrow:navy:270', 'arrow:navy:0'], o: ['arrow:navy:180', 'arrow:navy:90', 'arrow:navy:0'], a: 1 },
  { s: ['txt:5', 'txt:10', 'txt:15', 'txt:20', 'txt:25'], o: ['txt:26', 'txt:35', 'txt:30'], a: 2 },
  { s: ['circle:red', 'square:blue', 'square:blue', 'circle:red', 'square:blue'], o: ['square:blue', 'circle:red', 'triangle:blue'], a: 0 },
  { s: ['txt:10', 'txt:9', 'txt:8', 'txt:7', 'txt:6'], o: ['txt:5', 'txt:7', 'txt:4'], a: 0 }
];

const STEPS_PLANT = [['seed', 'Plant a seed.'], ['water', 'Give it water.'], ['sprout', 'A sprout comes up.'], ['flower', 'A flower grows!']];
const STEPS_MORNING = [['bed', 'Wake up.'], ['toothbrush', 'Brush your teeth.'], ['bowl', 'Eat breakfast.'], ['bus', 'Ride the bus to school.']];
const STEPS_RAIN = [['cloud', 'Clouds come.'], ['rain', 'It starts to rain.'], ['umbrella', 'Open an umbrella.'], ['sun', 'The sun comes out.']];
const STEPS_CAKE = [['egg', 'Crack the eggs.'], ['bowl', 'Mix in a bowl.'], ['cake', 'Bake the cake.'], ['gift', 'Share at the party!']];

const COUNT_A = [['apple', 5], ['star', 8], ['fish', 3], ['duck', 7], ['ball', 4], ['leaf', 10]];
const COUNT_B = [['bee', 12], ['flower', 9], ['car', 6], ['egg', 15], ['cookie', 11], ['ant', 14]];
const MISSING_A = [[1, 2, null, 4, 5, null], [6, 7, null, 9, null], [10, 9, 8, null, 6, null], [11, 12, null, null, 15, 16], [null, 15, 16, 17, null, 19]];
const MISSING_B = [[2, 4, null, 8, null, 12], [5, 10, null, 20, null], [10, 20, null, 40, null], [20, 19, null, 17, null], [13, 14, null, null, 17, 18]];
const WP = [
  { t: 'There are 4 ducks in the pond. 3 more ducks come. How many ducks are there now?', a: 4, b: 3, op: '+', ans: 7, u: 'ducks', ic: 'duck' },
  { t: 'Mia has 6 cookies. She eats 2. How many cookies are left?', a: 6, b: 2, op: '-', ans: 4, u: 'cookies', ic: 'cookie' },
  { t: 'Leo sees 5 bees and 4 more bees. How many bees does he see?', a: 5, b: 4, op: '+', ans: 9, u: 'bees', ic: 'bee' }
];
const WP_BAR = [
  { t: 'Tim has 7 red cars and 5 blue cars. How many cars in all?', a: 7, b: 5, op: '+', ans: 12, u: 'cars' },
  { t: 'There are 13 apples. 6 are red. The rest are green. How many are green?', a: 6, b: 7, op: '-', ans: 7, u: 'apples' },
  { t: 'Ana reads 8 books. Ben reads 9 books. How many books do they read together?', a: 8, b: 9, op: '+', ans: 17, u: 'books' }
];

const STACKS = [
  [[0, 0, 0], [1, 0, 0], [0, 0, 1]],
  [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1]],
  [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1]],
  [[0, 0, 0], [0, 0, 1], [0, 0, 2], [1, 0, 0]],
  [[0, 0, 0], [1, 0, 0], [2, 0, 0], [0, 0, 1], [1, 0, 1]],
  [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1]]
];
const SYM = [
  [[4, 1], [1, 4], [2, 4], [2, 7], [4, 7]],
  [[4, 0], [3, 2], [0, 3], [2, 5], [1, 8], [4, 6]],
  [[4, 2], [2, 0], [0, 2], [4, 7]],
  [[4, 1], [2, 1], [2, 3], [0, 3], [0, 6], [4, 6]]
];

const PARK = [['tree', 4, 6, 120], ['sun', 82, 2, 70], ['cloud', 52, 4, 64], ['bird', 64, 30, 48], ['dog', 30, 60, 76], ['ball', 54, 72, 44], ['flower', 82, 64, 58]];
const SEA = [['whale', 6, 12, 130], ['fish', 66, 18, 60], ['octopus', 70, 58, 80], ['boat', 40, 0, 64], ['fish', 44, 62, 48], ['rock', 18, 74, 56]];
const KITCHEN = [['cake', 8, 50, 86], ['cup', 32, 62, 58], ['milk', 46, 54, 66], ['bowl', 64, 66, 58], ['banana', 80, 56, 62], ['cat', 74, 12, 76], ['apple', 30, 16, 54], ['egg', 50, 20, 44]];
const SPOT_PARK = { items: [['tree', 4, 8, 104], ['sun', 82, 4, 60], ['bird', 58, 14, 48], ['dog', 30, 54, 70], ['ball', 54, 66, 42], ['flower', 82, 60, 54], ['kite', 66, 26, 52]], diffs: [[1, 'moon'], [3, 'cat'], [4, null], [6, 'star']] };
const SPOT_SEA = { items: [['boat', 36, 2, 70], ['fish', 8, 30, 58], ['whale', 52, 32, 110], ['octopus', 10, 64, 70], ['rock', 78, 74, 50], ['fish', 82, 20, 44]], diffs: [[0, 'duck'], [1, 'frog'], [4, null], [5, 'star']] };

const FOLLOW = [
  { d: 'Circle the biggest animal.', i: ['mouse', 'elephant', 'cat'], a: 'elephant에 동그라미' },
  { d: 'Cross out the one you can eat.', i: ['shoe', 'apple', 'chair'], a: 'apple에 X' },
  { d: 'Underline the one that can fly.', i: ['bird', 'fish', 'pig'], a: 'bird에 밑줄' },
  { d: 'Color the first star yellow and the last star blue.', i: ['star', 'star', 'star', 'star'], a: '첫 번째 별 노랑, 마지막 별 파랑' },
  { d: 'Draw a box around the thing you wear on your feet.', i: ['hat', 'shoe', 'mitten'], a: 'shoe에 네모' }
];
const FOLLOW_B = [
  { d: 'Circle the animal that lives in the sea.', i: ['lion', 'whale', 'rabbit'], a: 'whale에 동그라미' },
  { d: 'Put an X on the one that is not a fruit.', i: ['banana', 'carrot', 'apple'], a: 'carrot에 X' },
  { d: 'Underline the second picture.', i: ['bus', 'car', 'van'], a: 'car에 밑줄' },
  { d: 'Color the smallest one red.', i: ['bear', 'ant', 'dog'], a: 'ant를 빨강으로' },
  { d: 'Draw a line under the thing you use to write.', i: ['pencil', 'cup', 'sock'], a: 'pencil에 밑줄' }
];
const LISTEN = [
  { o: ['cat', 'dog', 'fish'], a: 1, s: 'I see a dog.' },
  { o: ['sun', 'moon', 'star'], a: 0, s: 'It is a hot, sunny day.' },
  { o: ['bus', 'boat', 'car'], a: 1, s: 'We ride a boat on the water.' },
  { o: ['apple', 'banana', 'grapes'], a: 2, s: 'Grapes are small and purple.' },
  { o: ['hat', 'shoe', 'sock'], a: 0, s: 'Put on your hat. It is cold.' }
];
const LISTEN_STORY = [
  { o: ['rabbit', 'bear', 'lion'], a: 0, s: 'Rosa has a pet. It has long ears and hops.' },
  { o: ['cake', 'cookie', 'banana'], a: 1, s: 'After school, Rosa eats a cookie and drinks milk.' },
  { o: ['bed', 'chair', 'tent'], a: 2, s: 'On Saturday, Rosa sleeps in a tent in the garden.' },
  { o: ['kite', 'ball', 'yoyo'], a: 0, s: 'It is windy, so Rosa flies her kite.' },
  { o: ['rain', 'sun', 'snowman'], a: 2, s: 'In winter, Rosa and her dad build a snowman.' }
];
const PIC_SENT = { items: [['cat', 'The ___ is on the mat.', 'cat'], ['sun', 'The ___ is hot.', 'sun'], ['fish', 'A ___ can swim.', 'fish'], ['bird', 'A ___ can fly.', 'bird'], ['cake', 'I like to eat ___.', 'cake']], bank: ['bird', 'cake', 'cat', 'fish', 'sun'] };
const PIC_SENT_ACAD = { title: 'Classroom Words', items: [['scissors', 'Use ___ to cut the paper.', 'scissors'], ['ruler', 'A ___ helps you measure.', 'ruler'], ['glue', 'Put ___ on the back of the paper.', 'glue'], ['crayon', 'Color the picture with a ___.', 'crayon'], ['book', 'Open your ___ to page 5.', 'book']], bank: ['book', 'crayon', 'glue', 'ruler', 'scissors'] };
const PIC_SENT_ADJ = { title: 'Describing Words', items: [['elephant', 'The elephant is ___.', 'big'], ['mouse', 'The mouse is ___.', 'small'], ['sun', 'The sun is ___.', 'hot'], ['snowman', 'The snowman is ___.', 'cold'], ['rabbit', 'The rabbit is ___.', 'fast']], bank: ['big', 'cold', 'fast', 'hot', 'small'] };
const SENT_A = ['I see a cat.', 'The dog can run.', 'We like to play.', 'My hat is red.', 'The sun is hot.'];
const SENT_B = ['I like apples and bananas.', 'It is cold so I wear a hat.', 'The cat is big but the mouse is small.', 'Can you see the bird?'];
const SENSE = [
  ['The fish climbed up the tree.', 'fish', false, 'The cat climbed up the tree.'],
  ['I wear mittens on my hands.', 'mitten', true],
  ['The snowman is hot.', 'snowman', false, 'The snowman is cold.'],
  ['We eat soup with a fork.', 'bowl', false, 'We eat soup with a spoon.'],
  ['A bird has two wings.', 'bird', true]
];
const FACT = [['A cat has four legs.', true], ['Cats are the best pets.', false], ['Ice is cold.', true], ['Ice cream is yummy.', false], ['The sun is in the sky.', true], ['Red is the prettiest color.', false]];
const SORT_LIVING = { cats: ['Living things', 'Non-living things'], items: [['dog', 0], ['rock', 1], ['tree', 0], ['car', 1], ['bird', 0], ['cup', 1], ['flower', 0], ['ball', 1]] };
const SORT_SINK = { title: 'Sink or Float?', cats: ['Sinks', 'Floats'], items: [['rock', 0], ['feather', 1], ['key', 0], ['leaf', 1], ['magnet', 0], ['boat', 1], ['ball', 1], ['scissors', 0]], en: 'Will it sink or float? Draw a line to the right box. Then test it in water!', kr: '먼저 예상해서 선을 잇고, 가능하면 실제로 물에 넣어 확인해 보세요. 예상과 결과가 달라도 괜찮습니다.' };
const SORT_WEATHER = { title: 'Hot or Cold?', cats: ['Hot days', 'Cold days'], items: [['sunglasses', 0], ['mitten', 1], ['scarf', 1], ['snowman', 1], ['sun', 0], ['igloo', 1], ['water', 0]] };
const SORT_SIZE = { title: 'Big or Small?', cats: ['Big', 'Small'], items: [['elephant', 0], ['ant', 1], ['whale', 0], ['mouse', 1], ['bus', 0], ['bee', 1], ['house', 0], ['key', 1]] };

const IV = [['What is your name?', 'My name is ___.'], ['How old are you?', 'I am ___ years old.'], ['What is your favorite color? Why?', 'My favorite color is ___ because ___.'], ['Who is in your family?', 'There are ___ people in my family.'], ['What do you like to do after school?', 'I like to ___.']];
const IV_B = [['Can you tell me about this picture?', 'I see ___. They are ___.'], ['What do you do if a friend is sad?', 'I would ___.'], ['What is your favorite book?', 'My favorite book is ___.'], ['How do you ask for help in class?', 'Excuse me, can you help me, please?']];

const MEASURE = [[C.red, 7], [C.blue, 4], [C.green, 10], [C.yellow, 5], [C.purple, 8]];
const MEASURE_B = [[C.orange, 9], [C.green, 3], [C.blue, 12], [C.red, 6], [C.purple, 11]];
const CLOCKS = [[3, 0], [7, 0], [12, 0], [9, 30], [1, 30], [6, 30]];
const BALANCE = [['circle', 1, 2], ['triangle', 2, 4], ['square', 1, 3], ['heart', 2, 6]];
const BONDS = [[5, 2, 3, 'b'], [7, 4, 3, 'a'], [6, 3, 3, 'w'], [8, 5, 3, 'b'], [10, 6, 4, 'a'], [9, 4, 5, 'w']];
const BONDS_20 = [[12, 10, 2, 'b'], [15, 10, 5, 'w'], [14, 7, 7, 'a'], [18, 10, 8, 'b'], [20, 12, 8, 'a'], [16, 9, 7, 'w']];
const ADD = [['apple', 3, 2], ['star', 4, 3], ['fish', 5, 1], ['duck', 2, 6]];
const SUB = [['cookie', 6, 2], ['egg', 8, 3], ['leaf', 7, 4], ['car', 9, 5]];
const CHECK = [['Me & My Things', ['I can say my full name.', 'I can open my lunch box.', 'I can put on my shoes.', 'I can hang up my bag.']], ['In the Classroom', ['I can raise my hand and wait.', 'I can say “May I go to the bathroom?”', 'I can line up quietly.', 'I can clean up my space.']], ['Learning', ['I can write my name.', 'I can count to 20.', 'I can say the ABCs.', 'I can hold a pencil correctly.']]];

/* ---------- 책별 구성 ---------- */
const B = {};

/* ===== A. Assessment ===== */
B['star-early-literacy'] = { emblem: 'star', acts: [
  ['mc', { title: 'Practice Test: Early Literacy', items: MC_LIT.slice(0, 5) }],
  ['initialSound', { items: IS_A }],
  ['rhyme', { items: RHYME_A }],
  ['pictureSentence', PIC_SENT],
  ['mc', { title: 'Practice Test: Early Numeracy', skill: 'Early Numeracy', items: MC_NUM }],
  ['syllables', { items: SYL }],
  ['matchWords', { pairs: CVC_MATCH }]
] };
B['star-preschool-literacy'] = { emblem: 'star', acts: [
  ['trace', { items: ['A a', 'B b', 'C c', 'D d', 'E e', 'F f'], title: 'Letter Tracing A–F', repeat: 3 }],
  ['mc', { title: 'Letter Hunt', skill: 'Letter Recognition', en: 'Fill in the bubble under the letter your grown-up says.', kr: '부모님이 “Find the letter M.”처럼 말해 주세요. 대문자와 소문자를 섞어 물어봅니다. 순서: m, B, s, e, T', items: [{ q: 'Listen and find.', o: ['n', 'm', 'w'], a: 1 }, { q: 'Listen and find.', o: ['D', 'P', 'B'], a: 2 }, { q: 'Listen and find.', o: ['s', 'z', 'c'], a: 0 }, { q: 'Listen and find.', o: ['a', 'o', 'e'], a: 2 }, { q: 'Listen and find.', o: ['T', 'F', 'I'], a: 0 }] }],
  ['listen', { items: LISTEN }],
  ['rhyme', { items: RHYME_A.slice(0, 4) }],
  ['mc', { title: 'Picture Words', skill: 'Picture Vocabulary', items: MC_VOCAB }],
  ['initialSound', { items: IS_A.slice(0, 6) }],
  ['follow', { rows: FOLLOW.slice(0, 4) }]
] };
B['star-reading-foundations'] = { emblem: 'book', acts: [
  ['readPassage', { ...P_KITE, title: 'Short Passage 1' }],
  ['readPassage', { ...P_FROG, title: 'Short Passage 2', skill: 'Informational Text' }],
  ['mc', { title: 'Word Meaning', skill: 'Vocabulary', items: MC_READ.slice(1, 6) }],
  ['readPassage', { ...P_HAT, title: 'Main Idea', skill: 'Main Idea & Details' }],
  ['inference', { items: INF.slice(0, 4) }],
  ['pictureSentence', PIC_SENT_ADJ],
  ['sentenceOrder', { items: SENT_A }]
] };
B['map-k-reading'] = { emblem: 'book', acts: [
  ['mc', { title: 'Foundational Skills', skill: 'Phonics & Word Recognition', items: [MC_LIT[0], MC_LIT[1], MC_LIT[3], MC_READ[5], MC_LIT[5]] }],
  ['matchWords', { pairs: BLEND_MATCH }],
  ['mc', { title: 'Vocabulary', skill: 'Vocabulary Use', items: MC_READ.slice(1, 4).concat(MC_VOCAB.slice(0, 2)) }],
  ['readPassage', { ...P_SEED, title: 'Literary Text', skill: 'Literary Text' }],
  ['readPassage', { ...P_WHALE, title: 'Informational Text', skill: 'Informational Text' }],
  ['sequence', { steps: STEPS_PLANT }],
  ['inference', { items: CAUSE.slice(0, 4), title: 'Cause & Effect' }]
] };
B['map-k-math'] = { emblem: 'ruler', acts: [
  ['mc', { title: 'Practice Test: Math', skill: 'Mixed Review', items: MC_MATH.slice(0, 5) }],
  ['count', { items: COUNT_B }],
  ['compare', { pairs: [['apple', 6, 'banana', 4], ['star', 3, 'flower', 7], ['bee', 8, 'ant', 9], ['car', 5, 'bus', 2]] }],
  ['add', { items: ADD }],
  ['add', { items: SUB, sub: true }],
  ['shapes', {}],
  ['measure', { items: MEASURE }]
] };
B['map-early-literacy'] = { emblem: 'pencil', acts: [
  ['letterGrid', { letters: LOWER, rows: 6, cols: 10, title: 'Letter Names' }],
  ['initialSound', { items: IS_B }],
  ['mc', { title: 'Letter Sounds', skill: 'Letter–Sound Match', en: 'Say the sound. Fill in the bubble under the letter that makes it.', kr: '부모님이 소리를 내 주세요(글자 이름이 아니라 소리). 순서: /s/, /t/, /p/, /a/, /m/', items: [{ q: 'Listen and find.', o: ['s', 'c', 'z'], a: 0 }, { q: 'Listen and find.', o: ['d', 't', 'f'], a: 1 }, { q: 'Listen and find.', o: ['b', 'q', 'p'], a: 2 }, { q: 'Listen and find.', o: ['a', 'e', 'o'], a: 0 }, { q: 'Listen and find.', o: ['n', 'm', 'w'], a: 1 }] }],
  ['syllables', { items: SYL }],
  ['rhyme', { items: RHYME_B }],
  ['soundBoxes', { items: SB }],
  ['trace', { items: ['s a t', 'p i n', 'm o p'], title: 'Sound & Write', repeat: 3, kr: '단어를 소리 내어 읽으며 따라 쓰세요. 한 글자를 쓸 때마다 그 소리를 말합니다.' }]
] };
B['map-early-numeracy'] = { emblem: 'star', acts: [
  ['count', { items: COUNT_A }],
  ['compare', { pairs: [['apple', 5, 'orange', 3], ['fish', 2, 'duck', 6], ['star', 7, 'moon', 4], ['bee', 3, 'flower', 8]] }],
  ['mc', { title: 'Numeral ID', skill: 'Number Recognition', en: 'Fill in the bubble under the number your grown-up says.', kr: '부모님이 숫자를 불러 주세요. 순서: 7, 12, 4, 19, 15 — 비슷하게 생긴 숫자(12/21)에 주의합니다.', items: [{ q: 'Listen and find.', o: ['1', '7', '9'], a: 1 }, { q: 'Listen and find.', o: ['21', '2', '12'], a: 2 }, { q: 'Listen and find.', o: ['4', '14', '40'], a: 0 }, { q: 'Listen and find.', o: ['9', '19', '91'], a: 1 }, { q: 'Listen and find.', o: ['51', '15', '5'], a: 1 }] }],
  ['tenFrame', { nums: [6, 3, 8, 5] }],
  ['pattern', { rows: PAT }],
  ['missing', { seqs: MISSING_A }],
  ['numberBond', { items: BONDS }]
] };
B['map-reading-fluency'] = { emblem: 'book', acts: [
  ['readPassage', { ...P_BUS, title: 'Oral Reading', skill: 'Oral Reading Fluency', kr: '1분 타이머를 켜고 소리 내어 읽게 하세요. 끝까지 읽은 뒤 질문에 답합니다. 읽은 시간: ______초' }],
  ['mc', { title: 'Sentence & Picture Match', skill: 'Picture Match', en: 'Read the sentence. Fill in the bubble under the matching picture.', items: MC_PICREAD }],
  ['sense', { items: SENSE, title: 'Sentence Reading', skill: 'Sentence Reading' }],
  ['sightWords', { words: SW1 }],
  ['matchWords', { pairs: CVC_MATCH }],
  ['readPassage', { ...P_KITE, title: 'Read It Twice', skill: 'Fluency', kr: '같은 글을 두 번 읽고 시간을 비교해 보세요. 두 번째가 더 매끄러우면 성공입니다.' }],
  ['letterGrid', { letters: ['the', 'is', 'and', 'see', 'can', 'a', 'I', 'we', 'go', 'my'], rows: 6, cols: 6, title: 'Word Fluency', skill: 'Fluency' }]
] };
B['wida-k'] = { emblem: 'bell', acts: [
  ['listen', { items: LISTEN, title: 'Listening' }],
  ['follow', { rows: FOLLOW, title: 'Listening: Directions' }],
  ['pictureDescribe', { items: PARK, prompts: ['What is the dog doing?', 'Where is the bird?', 'What can you see in the sky?'], title: 'Speaking' }],
  ['mc', { title: 'Reading', skill: 'Reading', items: MC_PICREAD }],
  ['pictureSentence', PIC_SENT],
  ['sentenceOrder', { items: SENT_A.slice(0, 4), title: 'Writing: Sentences', skill: 'Writing' }],
  ['journal', { prompt: 'Draw your favorite food. Write about it.', starter: 'My favorite food is ___. It is ___.', title: 'Writing' }]
] };
B['cat4-level-x'] = { emblem: 'crown', acts: [
  ['analogy', { rows: ANALOGY.slice(0, 3), title: 'Verbal: Picture Analogies', skill: 'Verbal Reasoning' }],
  ['categories', { rows: CATS, skill: 'Verbal Classification' }],
  ['matrix', { n: 4 }],
  ['series', { n: 5 }],
  ['missing', { seqs: MISSING_B, title: 'Number Series', skill: 'Quantitative Reasoning' }],
  ['balance', { items: BALANCE, skill: 'Quantitative Reasoning' }],
  ['sameShape', { n: 5, title: 'Figure Recognition', skill: 'Spatial Reasoning' }]
] };
B['ngrt-early-reading'] = { emblem: 'book', acts: [
  ['pictureSentence', { ...PIC_SENT, title: 'Sentence Completion', skill: 'Sentence Completion' }],
  ['mc', { title: 'Sentence Completion 2', skill: 'Sentence Completion', items: [{ q: 'The bird sat in its ___.', o: ['nest', 'shoe', 'cup'], a: 0 }, { q: 'I brush my teeth with a ___.', o: ['fork', 'toothbrush', 'ruler'], a: 1 }, { q: 'It is raining, so take an ___.', o: ['apple', 'egg', 'umbrella'], a: 2 }, { q: 'The dog ___ its tail.', o: ['wags', 'reads', 'cooks'], a: 0 }, { q: 'At night we can see the ___.', o: ['moon', 'bus', 'cake'], a: 0 }] }],
  ['readPassage', { ...P_HAT, title: 'Passage Comprehension' }],
  ['readPassage', { ...P_WHALE, title: 'Passage Comprehension 2' }],
  ['matchWords', { pairs: LONG_MATCH, skill: 'Phonics' }],
  ['mc', { title: 'Vocabulary', skill: 'Vocabulary', items: MC_READ.slice(1, 4).concat(MC_VOCAB.slice(1, 3)) }],
  ['inference', { items: INF.slice(0, 4) }]
] };
B['dibels-k'] = { emblem: 'pencil', acts: [
  ['initialSound', { items: IS_A, title: 'First Sound Fluency (FSF)' }],
  ['letterGrid', { letters: LOWER, rows: 6, cols: 10, title: 'Letter Naming Fluency (LNF)' }],
  ['letterGrid', { letters: LOWER, rows: 6, cols: 10, upper: true, title: 'LNF: Capital Letters' }],
  ['soundBoxes', { items: SB, title: 'Phoneme Segmentation (PSF)' }],
  ['soundBoxes', { items: SB_4, title: 'PSF: Four Sounds' }],
  ['letterGrid', { letters: NONSENSE, rows: 6, cols: 6, title: 'Nonsense Word Fluency (NWF)', skill: 'Decoding' }],
  ['matchWords', { pairs: CVC_MATCH, title: 'Word Reading (WRF)' }]
] };
B['iready-k'] = { emblem: 'star', acts: [
  ['mc', { title: 'Phonics Check', skill: 'Phonics', items: [MC_LIT[0], MC_LIT[2], MC_LIT[3], MC_READ[5]] }],
  ['sightWords', { words: SW2 }],
  ['wordSearch', { words: ['the', 'and', 'see', 'can', 'like', 'is'] }],
  ['count', { items: COUNT_B, title: 'Number & Operations' }],
  ['add', { items: ADD }],
  ['shapes', {}],
  ['mc', { title: 'Mixed Math Check', skill: 'Number & Operations', items: MC_MATH.slice(2, 7) }]
] };
B['cambridge-check-together'] = { emblem: 'house', acts: [
  ['interview', { qs: IV.slice(0, 4), title: 'Let’s Talk', skill: 'Communication' }],
  ['pictureDescribe', { items: PARK, prompts: ['What can you see?', 'What is the dog doing?', 'What colour is the ball?'], title: 'Picture Talk' }],
  ['initialSound', { items: IS_A.slice(0, 6), skill: 'Early Literacy' }],
  ['count', { items: COUNT_A, skill: 'Early Maths' }],
  ['pattern', { rows: PAT.slice(0, 4), skill: 'Early Maths' }],
  ['sequence', { steps: STEPS_MORNING, skill: 'Personal Development', title: 'My Morning' }],
  ['checklist', { groups: CHECK.slice(0, 2), title: 'I Can Do It!' }]
] };
B['star-cbm-k'] = { emblem: 'star', acts: [
  ['letterGrid', { letters: LOWER, rows: 6, cols: 10, title: 'Letter Sounds Probe', skill: 'Letter Sounds' }],
  ['soundBoxes', { items: SB_B, title: 'Phoneme Segmentation Probe' }],
  ['letterGrid', { letters: [...'0123456789'].concat(['11', '12', '14', '15', '17', '19', '20']), rows: 6, cols: 10, title: 'Number ID Probe', skill: 'Number Identification' }],
  ['initialSound', { items: IS_C }],
  ['letterGrid', { letters: NONSENSE, rows: 6, cols: 6, title: 'Decoding Probe', skill: 'Decoding' }],
  ['missing', { seqs: MISSING_A }],
  ['planner', { title: 'Progress Log', skill: 'Progress Monitoring', weeks: [['Week 1', ['Letters', 'Sounds', 'Numbers', 'Decode', 'Review']], ['Week 2', ['Letters', 'Sounds', 'Numbers', 'Decode', 'Review']], ['Week 3', ['Letters', 'Sounds', 'Numbers', 'Decode', 'Review']], ['Week 4', ['Letters', 'Sounds', 'Numbers', 'Decode', 'Review']]] }]
] };

/* ===== C. Curriculum ===== */
B['cc-k-ela'] = { emblem: 'book', acts: [
  ['readPassage', { ...P_SEED, title: 'Reading Literature', skill: 'RL.K Key Ideas' }],
  ['sequence', { steps: STEPS_PLANT, title: 'Retell the Story', skill: 'RL.K Retelling' }],
  ['readPassage', { ...P_FROG, title: 'Informational Text', skill: 'RI.K Key Details' }],
  ['initialSound', { items: IS_B, skill: 'RF.K Phonological Awareness' }],
  ['matchWords', { pairs: CVC_MATCH, skill: 'RF.K Phonics' }],
  ['sightWords', { words: SW1, skill: 'RF.K High-Frequency Words' }],
  ['journal', { prompt: 'What is your favorite animal? Draw it and tell why.', starter: 'My favorite animal is ___ because ___.', title: 'Opinion Writing', skill: 'W.K.1' }]
] };
B['cc-k-math'] = { emblem: 'ruler', acts: [
  ['count', { items: COUNT_B, skill: 'K.CC Counting' }],
  ['missing', { seqs: MISSING_A, skill: 'K.CC Count Sequence' }],
  ['compare', { pairs: [['apple', 6, 'banana', 4], ['duck', 3, 'hen', 7], ['bee', 8, 'ant', 9], ['car', 5, 'bus', 2]], skill: 'K.CC Compare' }],
  ['add', { items: ADD, skill: 'K.OA Addition' }],
  ['wordProblem', { items: WP, skill: 'K.OA Word Problems' }],
  ['shapes', { skill: 'K.G Shapes' }],
  ['measure', { items: MEASURE, skill: 'K.MD Measure' }]
] };
B['eyfs-reception-english'] = { emblem: 'pencil', acts: [
  ['trace', { items: ['s a t p', 'i n m d', 'g o c k'], title: 'Phase 2 Sounds', repeat: 2, skill: 'Phonics Phase 2' }],
  ['initialSound', { items: IS_A, skill: 'Phonics Phase 2' }],
  ['soundBoxes', { items: SB, title: 'Sound Buttons', skill: 'Blending' }],
  ['matchWords', { pairs: BLEND_MATCH, skill: 'Phase 3–4 Word Reading' }],
  ['sightWords', { words: ['the', 'to', 'I', 'no', 'go', 'into'], title: 'Tricky Words', skill: 'Common Exception Words' }],
  ['readPassage', { ...P_BUS, title: 'Read & Answer', skill: 'Comprehension' }],
  ['journal', { prompt: 'Draw your family. Write one sentence.', starter: 'This is my ___.', title: 'Writing' }]
] };
B['eyfs-reception-math'] = { emblem: 'star', acts: [
  ['count', { items: COUNT_A, skill: 'Number to 10' }],
  ['tenFrame', { nums: [3, 5, 7, 9], title: 'Subitising', skill: 'Subitising' }],
  ['numberBond', { items: BONDS.slice(0, 6), title: 'Number Bonds to 10' }],
  ['compare', { pairs: [['apple', 5, 'orange', 3], ['fish', 2, 'duck', 6], ['star', 7, 'moon', 4], ['bee', 3, 'flower', 8]], mode: 'fewer' }],
  ['pattern', { rows: PAT, skill: 'Numerical Patterns' }],
  ['shapes', { skill: 'Shape & Space' }],
  ['measure', { items: MEASURE, skill: 'Measures' }]
] };
B['cambridge-ey2'] = { emblem: 'flower', acts: [
  ['pictureDescribe', { items: PARK, prompts: ['What can you see in the park?', 'What colour is the flower?', 'What is the weather like?'], skill: 'Communication & Language' }],
  ['initialSound', { items: IS_A.slice(0, 6) }],
  ['count', { items: COUNT_A, skill: 'Mathematics' }],
  ['pattern', { rows: PAT.slice(0, 4), skill: 'Mathematics' }],
  ['sortTable', { ...SORT_LIVING, skill: 'Understanding the World' }],
  ['weatherMatch', { skill: 'Understanding the World' }],
  ['symmetry', { shapes: SYM, title: 'Butterfly Art', skill: 'Creative Expression' }]
] };
B['cambridge-ey3'] = { emblem: 'flower', acts: [
  ['readPassage', { ...P_SEED, skill: 'Communication & Language' }],
  ['sentenceOrder', { items: SENT_A, skill: 'Communication & Language' }],
  ['numberBond', { items: BONDS }],
  ['wordProblem', { items: WP }],
  ['sequence', { steps: STEPS_PLANT, title: 'How Plants Grow', skill: 'Understanding the World' }],
  ['sortTable', { ...SORT_SINK, skill: 'Understanding the World' }],
  ['interview', { qs: IV_B, title: 'Feelings & Friends', skill: 'Personal Development' }]
] };
B['ib-pyp-early-years'] = { emblem: 'leaf', acts: [
  ['wonder', { items: SEA, topic: 'the ocean' }],
  ['sortTable', { ...SORT_LIVING, skill: 'How the World Works' }],
  ['sequence', { steps: STEPS_RAIN, title: 'Weather Changes', skill: 'Sharing the Planet' }],
  ['checklist', { title: 'Learner Profile', skill: 'Learner Profile', groups: [['I am a Thinker', ['I try new ways to solve problems.', 'I ask “why?”']], ['I am Caring', ['I help a friend who is sad.', 'I share my toys.']], ['I am a Communicator', ['I listen when others talk.', 'I use words to say how I feel.']]] }],
  ['interview', { qs: IV_B, title: 'Who We Are', skill: 'Transdisciplinary Theme' }],
  ['journal', { prompt: 'What did you learn about the ocean? What do you still wonder?', starter: 'I learned that ___. I wonder ___.', title: 'Reflection', skill: 'Reflection' }],
  ['pictureDescribe', { items: KITCHEN, prompts: ['Where does our food come from?', 'Which foods are healthy?'], title: 'Inquiry: Our Food' }]
] };
B['sg-k1-math'] = { emblem: 'ball', acts: [
  ['count', { items: COUNT_A, title: 'Concrete: Count', skill: 'CPA — Concrete' }],
  ['tenFrame', { nums: [4, 6, 2, 8], title: 'Pictorial: Ten Frames', skill: 'CPA — Pictorial' }],
  ['numberBond', { items: BONDS, skill: 'Number Bonds' }],
  ['compare', { pairs: [['apple', 4, 'banana', 6], ['star', 5, 'moon', 2], ['car', 3, 'bus', 4], ['bee', 7, 'flower', 5]] }],
  ['pattern', { rows: PAT, skill: 'Patterns' }],
  ['add', { items: ADD, skill: 'CPA — Abstract' }],
  ['measure', { items: MEASURE, title: 'Longer or Shorter?' }]
] };
B['sg-k2-math'] = { emblem: 'ruler', acts: [
  ['numberBond', { items: BONDS_20, title: 'Number Bonds to 20' }],
  ['wordProblem', { items: WP_BAR, bar: true }],
  ['wordProblem', { items: WP, title: 'Story Problems' }],
  ['missing', { seqs: MISSING_B, title: 'Mental Math: Skip Count' }],
  ['add', { items: SUB, sub: true }],
  ['clocks', { times: CLOCKS }],
  ['graph', { data: [['apple', 4], ['banana', 6], ['orange', 2]] }]
] };
B['ngss-k-science'] = { emblem: 'sun', acts: [
  ['sortTable', { ...SORT_LIVING, skill: 'K-LS1 Living Things' }],
  ['wonder', { items: PARK, topic: 'the park' }],
  ['sequence', { steps: STEPS_RAIN, title: 'Weather Story', skill: 'K-ESS2 Weather' }],
  ['sortTable', { ...SORT_WEATHER, skill: 'K-ESS2 Weather' }],
  ['sortTable', { ...SORT_SINK, skill: 'K-PS2 Forces' }],
  ['mc', { title: 'Push or Pull?', skill: 'K-PS2 Forces & Motion', en: 'Is it a push or a pull? Fill in the bubble.', items: [{ q: 'Opening a door toward you', pic: ['icon:door'], o: ['push', 'pull'], a: 1 }, { q: 'Kicking a ball', pic: ['icon:ball'], o: ['push', 'pull'], a: 0 }, { q: 'Moving a wagon with its handle', pic: ['icon:wagon'], o: ['push', 'pull'], a: 1 }, { q: 'Swinging on a swing', pic: ['icon:swing'], o: ['push', 'pull'], a: 0 }] }],
  ['pictureSentence', { title: 'Science Words', items: [['sun', 'The ___ warms the Earth.', 'sun'], ['magnet', 'A ___ pulls metal.', 'magnet'], ['sprout', 'A seed grows into a ___.', 'sprout'], ['rain', '___ falls from clouds.', 'Rain'], ['feather', 'A ___ is light.', 'feather']], bank: ['feather', 'magnet', 'Rain', 'sprout', 'sun'] }]
] };

/* ===== E. English ===== */
B['advanced-phonics'] = { emblem: 'pencil', acts: [
  ['matchWords', { pairs: BLEND_MATCH, title: 'Blends & Digraphs', skill: 'Blends' }],
  ['initialSound', { title: 'Digraph Detective', skill: 'Digraphs', en: 'Say the name of each picture. Circle the two letters that make one sound in the word.', kr: 'sh, ch, th, wh는 두 글자가 한 소리를 냅니다. 단어의 처음이나 끝에 있을 수 있어요. 예: fish의 sh', items: [['fish', 'sh', ['ch', 'sh', 'th']], ['chair', 'ch', ['ch', 'sh', 'wh']], ['whale', 'wh', ['th', 'wh', 'ch']], ['shoe', 'sh', ['sh', 's', 'ch']], ['toothbrush', 'th', ['t', 'th', 'sh']], ['watch', 'ch', ['sh', 'th', 'ch']]] }],
  ['matchWords', { pairs: LONG_MATCH, title: 'Long Vowels', skill: 'Long Vowels' }],
  ['pictureSentence', { title: 'Magic e', skill: 'Silent e', items: [['cake', 'I eat a ___.', 'cake'], ['kite', 'I fly a ___.', 'kite'], ['rocket', 'The ___ goes up.', 'rocket'], ['rock', 'I found a ___.', 'rock'], ['box', 'It is in the ___.', 'box']], bank: ['box', 'cake', 'kite', 'rock', 'rocket'] }],
  ['mc', { title: 'R-controlled Vowels', skill: 'ar · or · er', items: [{ q: 'Which word names the picture?', pic: ['icon:car'], o: ['cat', 'car', 'cor'], a: 1 }, { q: 'Which word names the picture?', pic: ['icon:star'], o: ['stor', 'star', 'ster'], a: 1 }, { q: 'Which word names the picture?', pic: ['icon:fox'], o: ['fork', 'fox', 'far'], a: 1 }, { q: 'Which word has “or”?', o: ['corn', 'cat', 'cup'], a: 0 }] }],
  ['soundBoxes', { items: SB_4, title: 'Decode & Spell' }],
  ['wordSearch', { words: ['ship', 'chin', 'frog', 'star', 'cake', 'kite'] }]
] };
B['phonemic-awareness'] = { emblem: 'bell', acts: [
  ['rhyme', { items: RHYME_A }],
  ['rhyme', { items: RHYME_B, title: 'Rhyme Time 2' }],
  ['syllables', { items: SYL }],
  ['syllables', { items: SYL_B, title: 'Clap the Syllables 2' }],
  ['initialSound', { items: IS_B }],
  ['endSound', { items: END }],
  ['soundBoxes', { items: SB, title: 'Blend & Segment' }]
] };
B['sight-words-300'] = { emblem: 'book', acts: [
  ['sightWords', { words: SW1, title: 'Dolch Pre-Primer 1' }],
  ['sightWords', { words: SW3, title: 'Dolch Pre-Primer 2' }],
  ['sightWords', { words: SW2, title: 'Fry First 100' }],
  ['wordSearch', { words: ['look', 'here', 'you', 'come', 'said', 'have'] }],
  ['letterGrid', { letters: SW1.concat(SW3), rows: 6, cols: 6, title: 'Speed Read', skill: 'Word Recognition' }],
  ['pictureSentence', { title: 'Sight Words in Sentences', skill: 'Sentence Use', items: [['dog', 'I ___ a dog.', 'see'], ['cat', 'The cat ___ big.', 'is'], ['bus', '___ go on the bus.', 'We'], ['cake', 'I ___ cake.', 'like'], ['ball', 'Look at ___ ball.', 'my']], bank: ['is', 'like', 'my', 'see', 'We'] }],
  ['sentenceOrder', { items: SENT_A }]
] };
B['early-reading-comprehension'] = { emblem: 'book', acts: [
  ['readPassage', { ...P_BUS, title: 'Who · What · Where', skill: 'Key Details' }],
  ['readPassage', { ...P_KITE, title: 'Who · What · Where 2', skill: 'Key Details' }],
  ['sequence', { steps: STEPS_CAKE, title: 'Story Order', skill: 'Sequencing' }],
  ['readPassage', { ...P_HAT, title: 'Main Idea', skill: 'Main Idea' }],
  ['sequence', { steps: STEPS_MORNING, title: 'Retell My Day', skill: 'Retelling' }],
  ['readPassage', { ...P_FROG, title: 'Fact Reading', skill: 'Informational Text' }],
  ['journal', { prompt: 'Draw your favorite part of “The Red Kite.” Tell why.', starter: 'My favorite part is when ___.', title: 'Story Response', skill: 'Retelling' }]
] };
B['reading-inference'] = { emblem: 'key', acts: [
  ['inference', { items: INF }],
  ['inference', { items: CAUSE, title: 'Cause & Effect', skill: 'Cause & Effect' }],
  ['readPassage', { ...P_HAT, title: 'Read Between the Lines' }],
  ['mc', { title: 'What Will Happen Next?', skill: 'Predicting', items: [{ q: 'Sam put on his swimsuit and grabbed a towel. What will he do?', o: ['go swimming', 'go to sleep', 'build a snowman'], a: 0 }, { q: 'The cat is staring at the fish bowl and licking its lips. What might happen?', o: ['The cat will sing', 'The cat will try to catch the fish', 'The fish will fly'], a: 1 }, { q: 'Dark clouds fill the sky. What will happen?', o: ['It will rain', 'It will snow candy', 'The sun will get hotter'], a: 0 }, { q: 'Mom puts candles on a cake. What is happening?', o: ['a birthday party', 'a doctor visit', 'bedtime'], a: 0 }] }],
  ['mc', { title: 'How Do They Feel?', skill: 'Feelings', items: [{ q: 'Mia got a new puppy. She jumped up and down.', o: ['excited', 'sad', 'angry'], a: 0 }, { q: 'Leo’s tower fell down after he worked so hard.', o: ['proud', 'upset', 'sleepy'], a: 1 }, { q: 'It was dark, and Ana heard a strange noise.', o: ['scared', 'bored', 'hungry'], a: 0 }, { q: 'Tom finished the puzzle all by himself.', o: ['proud', 'scared', 'lonely'], a: 0 }] }],
  ['readPassage', { ...P_SEED, title: 'Clues in the Story' }],
  ['sense', { items: SENSE, title: 'Detective Check' }]
] };
B['academic-vocab-k'] = { emblem: 'pencil', acts: [
  ['follow', { rows: FOLLOW, title: 'Instruction Words', skill: 'circle · underline · cross out' }],
  ['follow', { rows: FOLLOW_B, title: 'Instruction Words 2' }],
  ['pictureSentence', PIC_SENT_ACAD],
  ['mc', { title: 'Math Words', skill: 'more · fewer · equal', items: [{ q: 'Which number is MORE than 5?', o: ['3', '8', '4'], a: 1 }, { q: 'Which is the TALLEST?', o: ['icon:mouse', 'icon:tree', 'icon:cup'], a: 1 }, { q: 'Which word means “add”?', o: ['take away', 'plus', 'minus'], a: 1 }, { q: 'Which shape is a CIRCLE?', o: ['square:blue', 'circle:red', 'triangle:green'], a: 1 }, { q: 'Which is the FIRST letter? “A B C”', o: ['A', 'B', 'C'], a: 0 }] }],
  ['pictureSentence', { title: 'Science Words', items: [['sprout', 'A plant needs water to ___.', 'grow'], ['magnet', 'A magnet can ___ metal.', 'pull'], ['rock', 'A rock will ___ in water.', 'sink'], ['leaf', 'A leaf will ___ on water.', 'float'], ['sun', 'The sun gives us ___.', 'light']], bank: ['float', 'grow', 'light', 'pull', 'sink'] }],
  ['matchWords', { pairs: [['scissors', 'scissors'], ['glue', 'glue'], ['ruler', 'ruler'], ['crayon', 'crayon'], ['pencil', 'pencil']], title: 'Classroom Things' }],
  ['sortTable', { title: 'Math or Science?', cats: ['Math tools', 'Science tools'], items: [['ruler', 0], ['magnet', 1], ['watch', 0], ['seed', 1], ['box', 0], ['feather', 1]] }]
] };
B['picture-description'] = { emblem: 'house', acts: [
  ['pictureDescribe', { items: PARK, prompts: ['Where is the bird?', 'What is next to the tree?', 'What is the dog doing?'], title: 'In the Park', skill: 'Prepositions' }],
  ['mc', { title: 'Where Is It?', skill: 'in · on · under · next to', items: [{ q: 'The cat is ___ the box.', pic: ['icon:cat', 'icon:box'], o: ['in', 'next to', 'under'], a: 1 }, { q: 'The bird is ___ the nest.', pic: ['icon:bird', 'icon:nest'], o: ['in', 'under', 'behind'], a: 0 }, { q: 'The ball is ___ the chair.', pic: ['icon:ball', 'icon:chair'], o: ['on', 'under', 'in'], a: 1 }] }],
  ['pictureSentence', PIC_SENT_ADJ],
  ['mc', { title: 'Action Words', skill: 'Action Verbs', items: [{ q: 'A fish can ___.', pic: ['icon:fish'], o: ['swim', 'fly', 'read'], a: 0 }, { q: 'A rabbit can ___.', pic: ['icon:rabbit'], o: ['hop', 'swim', 'bark'], a: 0 }, { q: 'A bird can ___.', pic: ['icon:bird'], o: ['fly', 'cook', 'drive'], a: 0 }, { q: 'A dog can ___.', pic: ['icon:dog'], o: ['bark', 'sing a song', 'write'], a: 0 }] }],
  ['pictureDescribe', { items: SEA, prompts: ['What animals can you see?', 'Which animal is the biggest?', 'Where is the boat?'], title: 'Under the Sea' }],
  ['pictureDescribe', { items: KITCHEN, prompts: ['What is on the table?', 'Where is the cat?', 'What would you like to eat?'], title: 'In the Kitchen' }],
  ['journal', { prompt: 'Draw your bedroom. Tell where things are.', starter: 'In my room, my bed is next to ___.', title: 'My Room' }]
] };
B['listening-comprehension'] = { emblem: 'bell', acts: [
  ['listen', { items: LISTEN }],
  ['listen', { items: LISTEN_STORY, title: 'Story Listening', skill: 'Story Listening' }],
  ['follow', { rows: FOLLOW, skill: 'Following Directions' }],
  ['follow', { rows: FOLLOW_B, title: 'Follow the Directions 2', skill: 'Following Directions' }],
  ['mc', { title: 'Listen for Details', skill: 'Details', kr: '부모님이 읽어 주세요: “Kai has a blue bag. In his bag there is a book, a red apple, and two pencils. He walks to school with his dog.”', items: [{ q: 'What color is Kai’s bag?', o: ['red', 'blue', 'green'], a: 1 }, { q: 'What is in the bag?', o: ['icon:banana', 'icon:apple', 'icon:cake'], a: 1 }, { q: 'How many pencils?', o: ['1', '2', '3'], a: 1 }, { q: 'Who walks with Kai?', o: ['icon:cat', 'icon:dog', 'icon:duck'], a: 1 }] }],
  ['sequence', { steps: STEPS_CAKE, title: 'Listen & Order', skill: 'Sequencing', en: 'Listen to the story. Write 1, 2, 3, 4 in order.' }],
  ['weatherMatch', {}]
] };
B['sentence-building'] = { emblem: 'pencil', acts: [
  ['sentenceOrder', { items: SENT_A }],
  ['mc', { title: 'Capitals & Periods', skill: 'Capitals & Periods', items: [{ q: 'Which sentence is written correctly?', o: ['the dog is big', 'The dog is big.', 'the Dog is big.'], a: 1 }, { q: 'Which sentence is written correctly?', o: ['I like cake.', 'i like cake', 'I like cake'], a: 0 }, { q: 'What goes at the end of a question?', o: ['.', '?', '!'], a: 1 }, { q: 'What goes at the end of “Wow, look at that”?', o: ['!', ',', '?'], a: 0 }] }],
  ['sentenceOrder', { items: SENT_B, title: 'and · but · so', skill: 'Conjunctions' }],
  ['pictureSentence', PIC_SENT],
  ['mc', { title: 'Telling or Asking?', skill: 'Sentence Types', items: [{ q: 'Do you like dogs?', o: ['telling', 'asking'], a: 1 }, { q: 'I have a red ball.', o: ['telling', 'asking'], a: 0 }, { q: 'Where is my hat?', o: ['telling', 'asking'], a: 1 }, { q: 'The sun is hot.', o: ['telling', 'asking'], a: 0 }] }],
  ['sense', { items: SENSE, title: 'Fix the Sentence' }],
  ['journal', { prompt: 'Write two sentences about your best friend.', starter: 'My friend is ___. We like to ___.', title: 'Write Two Sentences' }]
] };
B['k-creative-writing'] = { emblem: 'pen', acts: [
  ['journal', { prompt: 'What did you do this weekend? Draw and write.', starter: 'On the weekend, I ___.', title: 'Weekend Journal' }],
  ['journal', { prompt: 'Imagine you could fly. Where would you go?', starter: 'If I could fly, I would go to ___.', title: 'Story Prompt' }],
  ['journal', { prompt: 'Which is better: a cat or a dog? Tell why.', starter: 'I think ___ is better because ___.', title: 'Opinion Writing' }],
  ['sequence', { steps: STEPS_PLANT, title: 'Story Planner', skill: 'Beginning · Middle · End' }],
  ['pictureSentence', PIC_SENT_ADJ],
  ['sentenceOrder', { items: SENT_B, title: 'Longer Sentences' }],
  ['journal', { prompt: 'Make a cover for your own mini book!', starter: 'My book is called ___. It is about ___.', title: 'My Mini Book' }]
] };

/* ===== T. Thinking ===== */
B['verbal-reasoning-jr'] = { emblem: 'key', acts: [
  ['analogy', { rows: ANALOGY.slice(0, 3).concat(ANALOGY_B.slice(0, 1)) }],
  ['analogy', { rows: ANALOGY_B.slice(2).concat(ANALOGY.slice(3, 4)), title: 'Picture Analogies 2' }],
  ['oddOneOut', { rows: ODD }],
  ['oddOneOut', { rows: ODD_B, title: 'Odd One Out 2' }],
  ['categories', { rows: CATS }],
  ['mc', { title: 'Word Relations', skill: 'Opposites & Synonyms', items: [{ q: 'Big is to small as hot is to ___.', o: ['warm', 'cold', 'sun'], a: 1 }, { q: 'Which word goes with “happy”?', o: ['glad', 'sad', 'tired'], a: 0 }, { q: 'Day is to night as up is to ___.', o: ['down', 'over', 'top'], a: 0 }, { q: 'Which word does NOT belong? red, blue, cat, green', o: ['red', 'cat', 'green'], a: 1 }] }],
  ['sortTable', SORT_SIZE]
] };
B['non-verbal-reasoning-jr'] = { emblem: 'star', acts: [
  ['matrix', { n: 4 }],
  ['matrix', { n: 4, title: 'Figure Matrices 2' }],
  ['series', { n: 5 }],
  ['sameShape', { n: 5, title: 'Rotation', skill: 'Rotation' }],
  ['symmetry', { shapes: SYM }],
  ['oddOneOut', { rows: [ODD[2], ODD_B[3], ODD_B[4], { i: ['square:red', 'square:red:45', 'square:red', 'square:red'], a: 1, why: '혼자 기울어짐' }] }],
  ['analogy', { rows: [ANALOGY[3], ANALOGY[4], ANALOGY_B[3], ANALOGY_B[4]], title: 'Shape Analogies' }]
] };
B['spatial-reasoning-jr'] = { emblem: 'box', acts: [
  ['blockCount', { stacks: STACKS }],
  ['blockCount', { stacks: STACKS.slice().reverse(), title: 'Count the Blocks 2' }],
  ['mc', { title: 'Fold It Up', skill: 'Nets', en: 'If you fold the paper, which shape do you get?', kr: '종이를 직접 오려 접어 보면 이해가 빠릅니다. 정식본에는 오려 접는 전개도 부록이 들어 있습니다.', items: [{ q: 'Six squares folded together make a …', o: ['icon:box', 'icon:ball', 'icon:tent'], a: 0 }, { q: 'A circle and a rolled rectangle make a …', o: ['icon:cup', 'icon:box', 'icon:kite'], a: 0 }, { q: 'Four triangles on a square make a …', o: ['pyramid', 'ball', 'cube'], a: 0 }] }],
  ['mc', { title: 'Which View?', skill: 'Viewpoints', en: 'Look at each object. Which shape do you see from the top?', items: [{ q: 'A cup seen from the top', pic: ['icon:cup'], o: ['circle:navy', 'square:navy', 'triangle:navy'], a: 0 }, { q: 'A box seen from the top', pic: ['icon:box'], o: ['circle:navy', 'square:navy', 'heart:navy'], a: 1 }, { q: 'A tent seen from the front', pic: ['icon:tent'], o: ['triangle:navy', 'circle:navy', 'hexagon:navy'], a: 0 }] }],
  ['symmetry', { shapes: SYM, title: 'Mirror Images' }],
  ['sameShape', { n: 5 }],
  ['maze', { size: 10, from: 'mouse', to: 'cookie' }]
] };
B['numerical-reasoning-jr'] = { emblem: 'star', acts: [
  ['pattern', { rows: PAT_GROW, title: 'Number Patterns' }],
  ['missing', { seqs: MISSING_B }],
  ['balance', { items: BALANCE }],
  ['numberBond', { items: BONDS, title: 'Number Puzzles' }],
  ['mc', { title: 'Estimate!', skill: 'Estimation', en: 'Do not count! Guess: about how many? Fill in the bubble.', kr: '세지 말고 3초 동안만 보고 어림하게 하세요. 그다음 세어서 확인합니다.', items: [{ q: 'About how many stars?', pic: Array(9).fill('icon:star'), o: ['about 3', 'about 10', 'about 50'], a: 1 }, { q: 'About how many bees?', pic: Array(4).fill('icon:bee'), o: ['about 4', 'about 20', 'about 100'], a: 0 }] }],
  ['compare', { pairs: [['apple', 9, 'banana', 7], ['star', 6, 'moon', 8], ['bee', 11, 'ant', 12], ['car', 10, 'bus', 6]] }],
  ['wordProblem', { items: WP, title: 'Number Thinking' }]
] };
B['logical-thinking-jr'] = { emblem: 'key', acts: [
  ['ifThen', {}],
  ['ifThen', { title: 'If… Then… 2' }],
  ['maze', { size: 11 }],
  ['maze', { size: 12, from: 'rabbit', to: 'carrot', title: 'Find the Way 2' }],
  ['mc', { title: 'Who Am I?', skill: 'Deduction', en: 'Read the clues. Fill in the bubble for the answer.', items: [{ q: 'I am an animal. I live in water. I am not a fish. I am very big.', o: ['icon:whale', 'icon:fish', 'icon:lion'], a: 0 }, { q: 'I am a fruit. I am not red. I am long.', o: ['icon:apple', 'icon:banana', 'icon:grapes'], a: 1 }, { q: 'You wear me. I am not on your feet. I keep your neck warm.', o: ['icon:sock', 'icon:hat', 'icon:scarf'], a: 2 }, { q: 'I have wheels. I am not a car. I carry many children to school.', o: ['icon:bus', 'icon:boat', 'icon:wagon'], a: 0 }] }],
  ['sortTable', SORT_SIZE],
  ['categories', { rows: CATS, title: 'Conditions' }]
] };
B['visual-discrimination'] = { emblem: 'star', acts: [
  ['spotDiff', SPOT_PARK],
  ['spotDiff', { ...SPOT_SEA, title: 'Spot the Difference 2' }],
  ['sameShape', { n: 5 }],
  ['mc', { title: 'Same or Different?', skill: 'Matching', en: 'Look at the pair. Are they the same or different?', items: [{ q: 'b — d', o: ['same', 'different'], a: 1 }, { q: 'cat — cat', o: ['same', 'different'], a: 0 }, { q: '12 — 21', o: ['same', 'different'], a: 1 }, { q: 'p — q', o: ['same', 'different'], a: 1 }, { q: 'sun — sun', o: ['same', 'different'], a: 0 }] }],
  ['wordSearch', { words: ['cat', 'dog', 'sun', 'hat', 'bus'], size: 7, title: 'Hidden Words' }],
  ['oddOneOut', { rows: [ODD[2], ODD_B[3], ODD_B[4]], title: 'Find the Different One', skill: 'Attention' }],
  ['maze', { size: 9 }]
] };
B['pattern-recognition'] = { emblem: 'flower', acts: [
  ['pattern', { rows: PAT }],
  ['pattern', { rows: PAT_GROW, title: 'Growing Patterns', skill: 'Growing Patterns' }],
  ['series', { n: 5, title: 'Turning Patterns' }],
  ['matrix', { n: 4, title: 'Color & Shape Grids' }],
  ['missing', { seqs: MISSING_B, title: 'Number Patterns' }],
  ['pattern', { rows: [PAT[3], PAT_GROW[3], PAT[2], PAT_GROW[1]], title: 'Extend the Pattern', skill: 'Extend' }],
  ['symmetry', { shapes: SYM, title: 'Mirror Patterns' }]
] };
B['sequencing-classification'] = { emblem: 'leaf', acts: [
  ['sequence', { steps: STEPS_PLANT }],
  ['sequence', { steps: STEPS_MORNING, title: 'My Day' }],
  ['measure', { items: MEASURE, title: 'Size Order', skill: 'Size Order' }],
  ['sortTable', SORT_LIVING],
  ['sortTable', SORT_SIZE],
  ['categories', { rows: CATS }],
  ['oddOneOut', { rows: ODD }]
] };
B['critical-thinking-jr'] = { emblem: 'key', acts: [
  ['sense', { items: SENSE, title: 'What’s Wrong?' }],
  ['factOpinion', { items: FACT }],
  ['inference', { items: CAUSE, title: 'Because…', skill: 'Reasoning' }],
  ['oddOneOut', { rows: ODD_B }],
  ['mc', { title: 'Compare', skill: 'Compare & Contrast', items: [{ q: 'How are a cat and a dog the SAME?', o: ['Both have four legs', 'Both can fly', 'Both live in water'], a: 0 }, { q: 'How are a bird and a fish DIFFERENT?', o: ['A bird can fly', 'Both eat food', 'Both are animals'], a: 0 }, { q: 'How are an apple and a banana the SAME?', o: ['Both are fruit', 'Both are red', 'Both are long'], a: 0 }] }],
  ['wonder', { items: SEA, topic: 'the sea' }],
  ['readPassage', { ...P_WHALE, title: 'Think About It' }]
] };
B['problem-solving-jr'] = { emblem: 'key', acts: [
  ['wordProblem', { items: WP, title: 'Draw It' }],
  ['wordProblem', { items: WP_BAR, bar: true, title: 'Bar It' }],
  ['balance', { items: BALANCE, title: 'Guess & Check' }],
  ['mc', { title: 'Work Backwards', skill: 'Work Backwards', items: [{ q: 'I had some cookies. I ate 2. Now I have 3. How many did I have?', o: ['1', '5', '6'], a: 1 }, { q: 'Some birds were on a tree. 4 flew away. 2 are left. How many were there?', o: ['6', '2', '8'], a: 0 }, { q: 'Ana got 3 stickers. Now she has 7. How many did she have before?', o: ['10', '4', '3'], a: 1 }] }],
  ['mc', { title: 'Real-life Problems', skill: 'Real-life Problems', items: [{ q: 'You have 2 hands. How many mittens do you need?', pic: ['icon:mitten'], o: ['1', '2', '4'], a: 1 }, { q: '3 children each want 2 cookies. How many cookies?', pic: ['icon:cookie'], o: ['5', '6', '3'], a: 1 }, { q: 'The bus leaves at 8 o’clock. It is 7 o’clock. How long to wait?', pic: ['icon:bus'], o: ['1 hour', '8 hours', '15 hours'], a: 0 }] }],
  ['maze', { size: 11, from: 'dog', to: 'house' }],
  ['clocks', { times: CLOCKS }]
] };

/* ===== R. Readiness ===== */
B['prek-to-k-bridge'] = { emblem: 'bag', acts: [
  ['trace', { items: ['A a', 'B b', 'C c', 'D d', 'E e', 'F f'], repeat: 3 }],
  ['initialSound', { items: IS_A }],
  ['count', { items: COUNT_A }],
  ['missing', { seqs: MISSING_A, title: 'Numbers to 20' }],
  ['maze', { size: 8, title: 'Pencil Path', skill: 'Fine Motor' }],
  ['follow', { rows: FOLLOW, title: 'Classroom English' }],
  ['checklist', { groups: CHECK }]
] };
B['k-to-g1-bridge'] = { emblem: 'bag', acts: [
  ['readPassage', { ...P_HAT, title: 'Reading Fluency', skill: 'Fluency', kr: '소리 내어 읽게 하고 1분에 읽은 단어 수를 세어 보세요. 1학년 시작 전 목표는 1분에 30단어 안팎입니다.' }],
  ['sentenceOrder', { items: SENT_B, title: 'Sentence Writing' }],
  ['numberBond', { items: BONDS_20, title: 'Add & Subtract to 20' }],
  ['wordProblem', { items: WP_BAR, bar: true }],
  ['clocks', { times: CLOCKS, skill: 'Time' }],
  ['mc', { title: 'Coins & Money', skill: 'Money', items: [{ q: 'A penny is worth ___ cent.', o: ['1', '5', '10'], a: 0 }, { q: 'A dime is worth ___ cents.', o: ['1', '5', '10'], a: 2 }, { q: 'You have 5 cents and get 5 more. How much?', o: ['10 cents', '15 cents', '5 cents'], a: 0 }, { q: 'Which costs MORE?', o: ['a 3-cent sticker', 'a 9-cent pencil'], a: 1 }] }],
  ['journal', { prompt: 'What are you excited about in Grade 1?', starter: 'In Grade 1, I want to ___.', title: 'Hello, Grade 1!' }]
] };
B['k-summer-intensive'] = { emblem: 'sun', acts: [
  ['planner', { title: '8-Week Plan', skill: 'Weeks 1–4', weeks: [['Week 1', ['Sounds', 'Count', 'Read', 'Add', 'Review']], ['Week 2', ['Rhyme', 'Shapes', 'Read', 'Subtract', 'Review']], ['Week 3', ['Blends', 'Measure', 'Read', 'Bonds', 'Review']], ['Week 4', ['Sight', 'Time', 'Read', 'Story', 'Review']]] }],
  ['initialSound', { items: IS_C, title: 'Day 1 · ELA' }],
  ['add', { items: ADD, title: 'Day 1 · Math' }],
  ['sightWords', { words: SW3, title: 'Day 2 · ELA' }],
  ['numberBond', { items: BONDS, title: 'Day 2 · Math' }],
  ['readPassage', { ...P_WHALE, title: 'Day 3 · Summer Reading' }],
  ['checklist', { title: 'Reward Chart', skill: 'Reward Chart', groups: [['This week I…', ['did 15 minutes every day', 'read one book out loud', 'tried my best on hard pages', 'tidied my desk']], ['My reward', ['choose a park trip', 'pick a movie night', 'bake cookies together']]] }]
] };
B['k-winter-intensive'] = { emblem: 'snowman', acts: [
  ['planner', { title: '6-Week Plan', skill: 'Weeks 1–3', weeks: [['Week 1', ['Review', 'Review', 'Preview', 'Read', 'Check']], ['Week 2', ['Review', 'Preview', 'Preview', 'Read', 'Check']], ['Week 3', ['Preview', 'Preview', 'Read', 'Read', 'Check']]] }],
  ['rhyme', { items: RHYME_B, title: 'Review: Rhymes' }],
  ['count', { items: COUNT_B, title: 'Review: Counting' }],
  ['matchWords', { pairs: BLEND_MATCH, title: 'Preview: Blends' }],
  ['wordProblem', { items: WP, title: 'Preview: Story Problems' }],
  ['sortTable', SORT_WEATHER],
  ['mc', { title: 'Progress Check', skill: 'Progress Check', items: [MC_LIT[1], MC_LIT[3], MC_MATH[2], MC_MATH[3], MC_MATH[5]] }]
] };
B['intl-school-readiness'] = { emblem: 'crown', acts: [
  ['interview', { qs: IV, title: 'Admission Interview' }],
  ['interview', { qs: IV_B, title: 'Interview: Thinking Questions' }],
  ['sequence', { steps: STEPS_MORNING, title: 'Classroom Routines', skill: 'Routines' }],
  ['follow', { rows: FOLLOW_B, title: 'Classroom English' }],
  ['mc', { title: 'Social English', skill: 'Social English', items: [{ q: 'You want to play with a friend. What do you say?', o: ['Can I play with you?', 'Go away.', 'Give me that.'], a: 0 }, { q: 'A friend gives you a crayon. What do you say?', o: ['Thank you!', 'No!', 'Bye.'], a: 0 }, { q: 'You bumped into someone. What do you say?', o: ['Hello!', 'I’m sorry.', 'Yes, please.'], a: 1 }, { q: 'You need help. What do you say?', o: ['Excuse me, can you help me?', 'Help now!', 'I don’t know.'], a: 0 }] }],
  ['mc', { title: 'Core Subjects Check', skill: 'Core Subjects', items: [MC_LIT[0], MC_LIT[1], MC_NUM[0], MC_NUM[2], MC_VOCAB[1]] }],
  ['checklist', { groups: CHECK }]
] };

module.exports = B;
