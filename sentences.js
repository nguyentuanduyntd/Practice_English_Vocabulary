// Câu ví dụ cho từ trong words.js. Từ chưa có câu thì thẻ từ tự ẩn phần câu.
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
