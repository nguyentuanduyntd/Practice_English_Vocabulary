// Câu ví dụ cho từ trong words.js, và các bài ngữ pháp theo level. Từ chưa có câu thì thẻ từ tự ẩn phần câu.
// Sửa xong thì chạy tools/voices.py để tạo giọng, rồi `npm test`.

// từ | câu | nghĩa. Câu phải chứa đúng từ đó, dài 3 đến 7 từ vì dùng luôn cho bài xếp câu.
const RAW = `
cat | I have a cat. | Tôi có một con mèo.
dog | The dog is my friend. | Con chó là bạn của tôi.
bird | I see a bird. | Tôi thấy một con chim.
fish | The fish is orange. | Con cá màu cam.
duck | The duck can swim. | Con vịt biết bơi.
cow | The cow gives us milk. | Con bò cho chúng ta sữa.
pig | The pig is pink. | Con heo màu hồng.
horse | She has a brown horse. | Cô ấy có một con ngựa nâu.
lion | The lion is very strong. | Con sư tử rất khỏe.
tiger | A tiger is a big cat. | Hổ là một loài mèo lớn.
monkey | The monkey likes bananas. | Con khỉ thích chuối.
bear | The bear is sleeping. | Con gấu đang ngủ.
rabbit | The rabbit has long ears. | Con thỏ có đôi tai dài.
mouse | The mouse eats cheese. | Con chuột ăn phô mai.
chicken | We have five chickens. | Chúng tôi có năm con gà.
sheep | The sheep is white. | Con cừu màu trắng.
goat | The goat eats grass. | Con dê ăn cỏ.
frog | The frog is green. | Con ếch màu xanh lá.
snake | I am afraid of snakes. | Tôi sợ rắn.
bee | The bee likes flowers. | Con ong thích hoa.
ant | An ant is very small. | Con kiến rất nhỏ.
zebra | The zebra has black stripes. | Ngựa vằn có sọc đen.
panda | The panda eats bamboo. | Gấu trúc ăn tre.
koala | The koala sleeps all day. | Gấu túi ngủ cả ngày.
kangaroo | A kangaroo can jump high. | Chuột túi nhảy cao được.
camel | The camel lives in the desert. | Lạc đà sống ở sa mạc.
hippo | The hippo has a big mouth. | Hà mã có cái miệng to.
rhino | The rhino has two horns. | Tê giác có hai cái sừng.
crocodile | The crocodile has many teeth. | Cá sấu có nhiều răng.
owl | An owl sleeps in the day. | Con cú ngủ ban ngày.
eagle | The eagle can fly. | Đại bàng biết bay.
swan | The swan is beautiful. | Thiên nga rất đẹp.
turkey | The turkey is a big bird. | Gà tây là một loài chim to.
deer | I see two deer. | Tôi thấy hai con hươu.
squirrel | The squirrel eats nuts. | Con sóc ăn hạt.
snail | The snail is very slow. | Ốc sên rất chậm.
worm | The bird eats a worm. | Con chim ăn một con giun.
fly | There is a fly here. | Có một con ruồi ở đây.
mosquito | I don't like mosquitoes. | Tôi không thích muỗi.
ladybug | The ladybug is red. | Bọ rùa màu đỏ.
octopus | An octopus has eight arms. | Bạch tuộc có tám cánh tay.
crab | The crab lives in the sea. | Con cua sống ở biển.
whale | The whale is very big. | Cá voi rất to.
seal | The seal likes fish. | Hải cẩu thích cá.
parrot | My parrot can talk. | Con vẹt của tôi biết nói.
flamingo | The flamingo has long legs. | Hồng hạc có đôi chân dài.
peacock | The peacock has a beautiful tail. | Con công có cái đuôi đẹp.
fox | The fox is orange. | Con cáo màu cam.
wolf | The wolf looks like a dog. | Chó sói trông giống con chó.
chick | The chick is yellow. | Gà con màu vàng.
puppy | The puppy wants to play. | Chó con muốn chơi.
kitten | The kitten drinks milk. | Mèo con uống sữa.
goose | The goose is very loud. | Con ngỗng rất ồn ào.
donkey | The donkey has big ears. | Con lừa có đôi tai to.
dinosaur | My son loves dinosaurs. | Con trai tôi mê khủng long.
dragon | The dragon has two wings. | Con rồng có hai cái cánh.
unicorn | The unicorn has one horn. | Kỳ lân có một cái sừng.
bull | The bull is angry. | Con bò đực đang giận.
pony | The girl rides a pony. | Cô bé cưỡi một con ngựa nhỏ.
piglet | We have three piglets. | Chúng tôi có ba con heo con.
animal | What animal do you like? | Bạn thích con vật nào?
pet | Do you have a pet? | Bạn có thú cưng không?
farm | We live on a farm. | Chúng tôi sống ở nông trại.
farmer | The farmer has four cows. | Bác nông dân có bốn con bò.
zoo | Let's go to the zoo. | Mình đi sở thú đi.
tail | The dog has a long tail. | Con chó có cái đuôi dài.
wing | A bird has two wings. | Con chim có hai cái cánh.
nest | The bird is in the nest. | Con chim ở trong tổ.
bone | The dog wants a bone. | Con chó muốn một khúc xương.
web | The spider makes a web. | Con nhện giăng tơ.
feather | The feather is very light. | Cái lông vũ rất nhẹ.
wool | Sheep give us wool. | Cừu cho chúng ta len.
jump | The frog can jump. | Con ếch biết nhảy.
run | Horses run very fast. | Ngựa chạy rất nhanh.
swim | Fish swim in the river. | Cá bơi dưới sông.
sing | The birds sing every morning. | Chim hót mỗi sáng.
ride | I can ride a horse. | Tôi biết cưỡi ngựa.
sleep | Cats sleep a lot. | Mèo ngủ rất nhiều.
catch | Cats catch mice. | Mèo bắt chuột.
hide | The mouse hides from the cat. | Con chuột trốn con mèo.
big | The elephant is big. | Con voi to lớn.
small | The mouse is small. | Con chuột nhỏ bé.
fast | The rabbit is fast. | Con thỏ chạy nhanh.
slow | The turtle is slow. | Con rùa chậm chạp.
tall | The giraffe is very tall. | Hươu cao cổ rất cao.
cute | Your puppy is so cute! | Chó con của bạn dễ thương quá!
wild | The wolf is a wild animal. | Chó sói là động vật hoang dã.
dangerous | Crocodiles are dangerous. | Cá sấu rất nguy hiểm.
friendly | My dog is very friendly. | Con chó của tôi rất thân thiện.
hungry | The cat is hungry. | Con mèo đang đói.
thirsty | The horse is thirsty. | Con ngựa đang khát.
strong | The bear is strong. | Con gấu khỏe.
quiet | The cat is very quiet. | Con mèo rất yên lặng.
loud | The lion is loud. | Con sư tử ồn ào.
soft | The rabbit is very soft. | Con thỏ rất mềm mại.
long | The snake is very long. | Con rắn rất dài.
short | The pig has short legs. | Con heo có chân ngắn.
feed | I feed my cat every day. | Tôi cho mèo ăn mỗi ngày.
clever | The monkey is very clever. | Con khỉ rất thông minh.
jungle | The tiger lives in the jungle. | Con hổ sống trong rừng rậm.
`;

export const SENTENCES = {};
for (const line of RAW.split('\n').filter(Boolean)) {
  const [word, en, vi] = line.split(' | ');
  SENTENCES[word] = { en, vi };
}

// { level: [bài] }. word: từ lấy ảnh. fill: [từ lấy ảnh, câu có {đúng|sai|sai}, nghĩa], mỗi luật ít nhất 2 câu. order: câu để xếp, từ 4 câu trở lên.
export const GRAMMAR = {
  A1: [{
    name: 'a, an, số nhiều',
    rules: [
      {
        word: 'cat', en: 'a cat', vi: 'một con mèo', note: 'Một con thì thêm a.',
        fill: [
          ['dog', 'I have {a|an|two} dog.', 'Tôi có một con chó.'],
          ['horse', 'She has {a|an|four} horse.', 'Cô ấy có một con ngựa.'],
          ['tiger', 'It is {a|an|two} tiger.', 'Đó là một con hổ.'],
        ],
      },
      {
        word: 'owl', en: 'an owl', vi: 'một con cú', note: 'Trước âm a, e, i, o, u thì a thành an.',
        fill: [
          ['ant', 'I see {an|a|three} ant.', 'Tôi thấy một con kiến.'],
          ['eagle', 'It is {an|a|two} eagle.', 'Đó là một con đại bàng.'],
          ['octopus', 'I see {an|a|two} octopus.', 'Tôi thấy một con bạch tuộc.'],
        ],
      },
      {
        word: 'cat', en: 'two cats', vi: 'hai con mèo', note: 'Từ hai con trở lên thì thêm s.',
        fill: [
          ['duck', 'I see three {ducks|duck}.', 'Tôi thấy ba con vịt.'],
          ['bird', 'I see four {birds|bird}.', 'Tôi thấy bốn con chim.'],
          ['pig', 'He has two {pigs|pig}.', 'Anh ấy có hai con heo.'],
        ],
      },
      {
        word: 'mouse', en: 'two mice', vi: 'hai con chuột', note: 'Vài từ không thêm s: mouse thành mice, sheep vẫn là sheep.',
        fill: [
          ['mouse', 'I see three {mice|mouses|mouse}.', 'Tôi thấy ba con chuột.'],
          ['sheep', 'He has five {sheep|sheeps}.', 'Anh ấy có năm con cừu.'],
        ],
      },
    ],
    order: ['cat', 'bird', 'owl', 'deer', 'chicken', 'piglet', 'octopus'].map(w => [w, SENTENCES[w].en, SENTENCES[w].vi]),
  }, {
    name: 'some, any',
    rules: [
      {
        word: 'apple', en: 'some apples', vi: 'vài quả táo', note: 'Có vài cái, không nói rõ mấy cái: dùng some.',
        fill: [
          ['egg', 'We have {some|a|an} eggs.', 'Chúng tôi có vài quả trứng.'],
          ['banana', 'I want {some|a|an} bananas.', 'Tôi muốn vài quả chuối.'],
          ['cookie', 'She has some {cookies|cookie}.', 'Cô ấy có vài cái bánh quy.'],
        ],
      },
      {
        word: 'water', en: 'some water', vi: 'một ít nước', note: 'Nước, sữa, cơm không đếm từng cái được: dùng some, không thêm s.',
        fill: [
          ['milk', 'I drink some {milk|milks}.', 'Tôi uống một ít sữa.'],
          ['rice', 'He eats {some|a|two} rice.', 'Anh ấy ăn một ít cơm.'],
          ['bread', 'I want {some|a|two} bread.', 'Tôi muốn một ít bánh mì.'],
        ],
      },
      {
        word: 'egg', en: "I don't have any eggs.", vi: 'Tôi không có quả trứng nào.', note: 'Câu nói không có thì some đổi thành any.',
        fill: [
          ['banana', "I don't have {any|some|a} bananas.", 'Tôi không có quả chuối nào.'],
          ['milk', "We don't have {any|some|a} milk.", 'Chúng tôi không có chút sữa nào.'],
          ['apple', "She doesn't have {any|some|an} apples.", 'Cô ấy không có quả táo nào.'],
        ],
      },
      {
        word: 'milk', en: 'Do you have any milk?', vi: 'Bạn có sữa không?', note: 'Hỏi có hay không cũng thường dùng any.',
        fill: [
          ['egg', 'Do you have {any|an|a} eggs?', 'Bạn có quả trứng nào không?'],
          ['juice', 'Do we have {any|a|an} juice?', 'Chúng ta có nước ép không?'],
        ],
      },
    ],
    order: [
      ['strawberry', 'I have some strawberries.', 'Tôi có vài quả dâu.'],
      ['soup', 'We want some soup.', 'Chúng tôi muốn một ít súp.'],
      ['cake', 'He eats some cake.', 'Anh ấy ăn một ít bánh kem.'],
      ['butter', "I don't have any butter.", 'Tôi không có chút bơ nào.'],
      ['orange', "She doesn't have any oranges.", 'Cô ấy không có quả cam nào.'],
      ['coffee', 'Do you have any coffee?', 'Bạn có cà phê không?'],
    ],
  }, {
    name: 'there is, there are',
    rules: [
      {
        word: 'bed', en: 'There is a bed.', vi: 'Có một cái giường.', note: 'Có một cái: there is.',
        fill: [
          ['lamp', 'There {is|are} a lamp.', 'Có một cái đèn.'],
          ['clock', 'There {is|are} a clock on the wall.', 'Có một cái đồng hồ trên tường.'],
          ['key', 'There is {a|two|three} key in the box.', 'Có một cái chìa khóa trong hộp.'],
        ],
      },
      {
        word: 'chair', en: 'There are two chairs.', vi: 'Có hai cái ghế.', note: 'Có từ hai cái trở lên: there are.',
        fill: [
          ['pen', 'There {are|is} three pens.', 'Có ba cây bút.'],
          ['window', 'There {are|is} two windows.', 'Có hai cái cửa sổ.'],
          ['book', 'There are four {books|book}.', 'Có bốn quyển sách.'],
        ],
      },
      {
        word: 'sofa', en: "There isn't a sofa.", vi: 'Không có ghế sofa.', note: "Không có: một cái dùng isn't, nhiều cái dùng aren't.",
        fill: [
          ['phone', "There {isn't|aren't} a phone.", 'Không có điện thoại.'],
          ['chair', "There {aren't|isn't} any chairs.", 'Không có cái ghế nào.'],
          ['key', "There {aren't|isn't} any keys.", 'Không có cái chìa khóa nào.'],
        ],
      },
      {
        word: 'bathroom', en: 'Is there a bathroom?', vi: 'Có phòng tắm không?', note: 'Muốn hỏi thì đưa is, are lên đầu câu.',
        fill: [
          ['garden', '{Is|Are} there a garden?', 'Có khu vườn không?'],
          ['toilet', '{Is|Are} there a toilet?', 'Có nhà vệ sinh không?'],
          ['book', '{Are|Is} there any books?', 'Có quyển sách nào không?'],
        ],
      },
    ],
    order: [
      ['picture', 'There is a picture on the wall.', 'Có một bức tranh trên tường.'],
      ['mirror', 'There is a mirror in the bathroom.', 'Có một cái gương trong phòng tắm.'],
      ['pencil', 'There are two pencils in the bag.', 'Có hai cây bút chì trong túi.'],
      ['door', 'There are three doors.', 'Có ba cái cửa.'],
      ['computer', "There isn't a computer.", 'Không có máy tính.'],
      ['lamp', 'Is there a lamp in the bedroom?', 'Trong phòng ngủ có đèn không?'],
    ],
  }, {
    name: 'đang làm gì',
    rules: [
      {
        word: 'read', en: 'I am reading.', vi: 'Tôi đang đọc.', note: 'Đang làm gì: động từ thêm ing. I đi với am.',
        fill: [
          ['run', 'I am {running|run|runs}.', 'Tôi đang chạy.'],
          ['walk', 'I am {walking|walk|walks} to school.', 'Tôi đang đi bộ đến trường.'],
          ['listen', 'I {am|is|are} listening.', 'Tôi đang lắng nghe.'],
        ],
      },
      {
        word: 'dance', en: 'She is dancing.', vi: 'Cô ấy đang nhảy múa.', note: 'He, she, it đi với is.',
        fill: [
          ['sing', 'He {is|are|am} singing.', 'Anh ấy đang hát.'],
          ['swim', 'She is {swimming|swim|swims}.', 'Cô ấy đang bơi.'],
          ['rain', 'It {is|are|am} raining.', 'Trời đang mưa.'],
        ],
      },
      {
        word: 'play', en: 'They are playing.', vi: 'Họ đang chơi.', note: 'You, we, they đi với are.',
        fill: [
          ['football', 'We {are|is|am} playing football.', 'Chúng tôi đang đá bóng.'],
          ['cook', 'They are {cooking|cook|cooks}.', 'Họ đang nấu ăn.'],
          ['eat', 'You {are|is|am} eating.', 'Bạn đang ăn.'],
        ],
      },
      {
        word: 'sleep', en: "He isn't sleeping.", vi: 'Anh ấy không ngủ.', note: 'Không làm lúc này: thêm not sau am, is, are.',
        fill: [
          ['rain', "It {isn't|aren't|don't} raining.", 'Trời không mưa.'],
          ['run', "They {aren't|isn't|don't} running.", 'Họ không chạy.'],
          ['eat', "I am {not|no|don't} eating.", 'Tôi không ăn.'],
        ],
      },
    ],
    order: [
      ['snow', 'It is snowing.', 'Trời đang có tuyết rơi.'],
      ['baby', 'The baby is sleeping.', 'Em bé đang ngủ.'],
      ['milk', 'She is drinking milk.', 'Cô ấy đang uống sữa.'],
      ['dinner', 'My father is cooking dinner.', 'Bố tôi đang nấu bữa tối.'],
      ['bus', 'I am waiting for the bus.', 'Tôi đang chờ xe buýt.'],
      ['kite', 'We are flying a kite.', 'Chúng tôi đang thả diều.'],
    ],
  }],
};

export const fillAnswer = text => text.replace(/\{([^|]+)\|[^}]+\}/, '$1');

// Mọi câu cần giọng đọc.
export const SPOKEN = [...new Set([
  ...Object.values(SENTENCES).map(s => s.en),
  ...Object.values(GRAMMAR).flat().flatMap(g => g.rules).flatMap(r => [r.en, ...r.fill.map(f => fillAnswer(f[1]))]),
  ...Object.values(GRAMMAR).flat().flatMap(g => g.order).map(o => o[1]),
])];
