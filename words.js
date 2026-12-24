// Mỗi dòng: từ | nghĩa | phiên âm Mỹ | phiên âm Anh | emoji minh họa.
// Thêm từ xong thì chạy tools/stickers.py (ảnh) và tools/voices.py (giọng đọc), rồi `node test.mjs`.
const RAW = `
# A1
## Animals | Động vật
cat | con mèo | /kæt/ | /kæt/ | 🐱
dog | con chó | /dɔːɡ/ | /dɒɡ/ | 🐶
bird | con chim | /bɝːd/ | /bɜːd/ | 🐦
fish | con cá | /fɪʃ/ | /fɪʃ/ | 🐟
duck | con vịt | /dʌk/ | /dʌk/ | 🦆
cow | con bò | /kaʊ/ | /kaʊ/ | 🐮
pig | con heo | /pɪɡ/ | /pɪɡ/ | 🐷
horse | con ngựa | /hɔːrs/ | /hɔːs/ | 🐴
lion | sư tử | /ˈlaɪən/ | /ˈlaɪən/ | 🦁
tiger | con hổ | /ˈtaɪɡɚ/ | /ˈtaɪɡə/ | 🐯
monkey | con khỉ | /ˈmʌŋki/ | /ˈmʌŋki/ | 🐵
bear | con gấu | /ber/ | /beə/ | 🐻
rabbit | con thỏ | /ˈræbɪt/ | /ˈræbɪt/ | 🐰
mouse | con chuột | /maʊs/ | /maʊs/ | 🐭
chicken | con gà | /ˈtʃɪkɪn/ | /ˈtʃɪkɪn/ | 🐔
sheep | con cừu | /ʃiːp/ | /ʃiːp/ | 🐑
goat | con dê | /ɡoʊt/ | /ɡəʊt/ | 🐐
frog | con ếch | /frɑːɡ/ | /frɒɡ/ | 🐸
snake | con rắn | /sneɪk/ | /sneɪk/ | 🐍
bee | con ong | /biː/ | /biː/ | 🐝
ant | con kiến | /ænt/ | /ænt/ | 🐜
zebra | ngựa vằn | /ˈziːbrə/ | /ˈzebrə/ | 🦓
panda | gấu trúc | /ˈpændə/ | /ˈpændə/ | 🐼
koala | gấu túi | /koʊˈɑːlə/ | /kəʊˈɑːlə/ | 🐨
kangaroo | chuột túi | /ˌkæŋɡəˈruː/ | /ˌkæŋɡəˈruː/ | 🦘
camel | lạc đà | /ˈkæməl/ | /ˈkæməl/ | 🐫
hippo | hà mã | /ˈhɪpoʊ/ | /ˈhɪpəʊ/ | 🦛
rhino | tê giác | /ˈraɪnoʊ/ | /ˈraɪnəʊ/ | 🦏
crocodile | cá sấu | /ˈkrɑːkədaɪl/ | /ˈkrɒkədaɪl/ | 🐊
owl | con cú | /aʊl/ | /aʊl/ | 🦉
eagle | đại bàng | /ˈiːɡəl/ | /ˈiːɡəl/ | 🦅
swan | thiên nga | /swɑːn/ | /swɒn/ | 🦢
turkey | gà tây | /ˈtɝːki/ | /ˈtɜːki/ | 🦃
deer | con hươu | /dɪr/ | /dɪə/ | 🦌
squirrel | con sóc | /ˈskwɝːəl/ | /ˈskwɪrəl/ | 🐿️
snail | ốc sên | /sneɪl/ | /sneɪl/ | 🐌
worm | con giun | /wɝːm/ | /wɜːm/ | 🪱
fly | con ruồi | /flaɪ/ | /flaɪ/ | 🪰
mosquito | con muỗi | /məˈskiːtoʊ/ | /məˈskiːtəʊ/ | 🦟
ladybug | bọ rùa | /ˈleɪdibʌɡ/ | /ˈleɪdibʌɡ/ | 🐞
octopus | bạch tuộc | /ˈɑːktəpʊs/ | /ˈɒktəpəs/ | 🐙
crab | con cua | /kræb/ | /kræb/ | 🦀
whale | cá voi | /weɪl/ | /weɪl/ | 🐳
seal | hải cẩu | /siːl/ | /siːl/ | 🦭
parrot | con vẹt | /ˈperət/ | /ˈpærət/ | 🦜
flamingo | hồng hạc | /fləˈmɪŋɡoʊ/ | /fləˈmɪŋɡəʊ/ | 🦩
peacock | con công | /ˈpiːkɑːk/ | /ˈpiːkɒk/ | 🦚
fox | con cáo | /fɑːks/ | /fɒks/ | 🦊
wolf | chó sói | /wʊlf/ | /wʊlf/ | 🐺
chick | gà con | /tʃɪk/ | /tʃɪk/ | 🐥
puppy | chó con | /ˈpʌpi/ | /ˈpʌpi/ | 🐕
kitten | mèo con | /ˈkɪtən/ | /ˈkɪtən/ | 🐈
goose | con ngỗng | /ɡuːs/ | /ɡuːs/ | 🪿
donkey | con lừa | /ˈdɑːŋki/ | /ˈdɒŋki/ | 🫏
dinosaur | khủng long | /ˈdaɪnəsɔːr/ | /ˈdaɪnəsɔː/ | 🦖
dragon | con rồng | /ˈdræɡən/ | /ˈdræɡən/ | 🐉
unicorn | kỳ lân | /ˈjuːnɪkɔːrn/ | /ˈjuːnɪkɔːn/ | 🦄
bull | bò đực | /bʊl/ | /bʊl/ | 🐂
pony | ngựa nhỏ | /ˈpoʊniː/ | /ˈpəʊniː/ | 🐎
piglet | heo con | /ˈpɪɡlɪt/ | /ˈpɪɡlɪt/ | 🐖
animal | động vật | /ˈænɪməl/ | /ˈænɪməl/ | 🐾
pet | thú cưng | /pet/ | /pet/ | 🦮
farm | nông trại | /fɑːrm/ | /fɑːm/ | 🚜
farmer | nông dân | /ˈfɑːrmɚ/ | /ˈfɑːmə/ | 🧑‍🌾
zoo | sở thú | /zuː/ | /zuː/ | 🐒
tail | cái đuôi | /teɪl/ | /teɪl/ | 🐈‍⬛
wing | cái cánh | /wɪŋ/ | /wɪŋ/ | 🪽
nest | tổ chim | /nest/ | /nest/ | 🪺
bone | khúc xương | /boʊn/ | /bəʊn/ | 🦴
web | mạng nhện | /web/ | /web/ | 🕸️
feather | lông vũ | /ˈfeðɚ/ | /ˈfeðə/ | 🪶
wool | len lông cừu | /wʊl/ | /wʊl/ | 🧶
jump | nhảy | /dʒʌmp/ | /dʒʌmp/ | 🐇
run | chạy | /rʌn/ | /rʌn/ | 🏃
swim | bơi | /swɪm/ | /swɪm/ | 🏊
sing | hót, hát | /sɪŋ/ | /sɪŋ/ | 🎵
ride | cưỡi | /raɪd/ | /raɪd/ | 🏇
sleep | ngủ | /sliːp/ | /sliːp/ | 💤
catch | bắt lấy | /kætʃ/ | /kætʃ/ | 🥎
hide | trốn | /haɪd/ | /haɪd/ | 🙈
big | to lớn | /bɪɡ/ | /bɪɡ/ | 🐘
small | nhỏ bé | /smɔːl/ | /smɔːl/ | 🐁
fast | nhanh | /fæst/ | /fɑːst/ | 🐆
slow | chậm | /sloʊ/ | /sləʊ/ | 🐢
tall | cao | /tɔːl/ | /tɔːl/ | 🦒
cute | dễ thương | /kjuːt/ | /kjuːt/ | 🐹
wild | hoang dã | /waɪld/ | /waɪld/ | 🐗
dangerous | nguy hiểm | /ˈdeɪndʒɚəs/ | /ˈdeɪndʒərəs/ | ⚠️
friendly | thân thiện | /ˈfrendli/ | /ˈfrendli/ | 🤗
hungry | đói | /ˈhʌŋɡri/ | /ˈhʌŋɡri/ | 😋
thirsty | khát | /ˈθɝːsti/ | /ˈθɜːsti/ | 🥤
strong | khỏe | /strɔːŋ/ | /strɒŋ/ | 🦍
quiet | yên lặng | /ˈkwaɪət/ | /ˈkwaɪət/ | 🤫
loud | ồn ào | /laʊd/ | /laʊd/ | 📢
soft | mềm mại | /sɑːft/ | /sɒft/ | 🧸
long | dài | /lɔːŋ/ | /lɒŋ/ | 📏
short | ngắn | /ʃɔːrt/ | /ʃɔːt/ | 🐧
feed | cho ăn | /fiːd/ | /fiːd/ | 🥣
clever | thông minh | /ˈklevɚ/ | /ˈklevə/ | 🧠
jungle | rừng rậm | /ˈdʒʌŋɡəl/ | /ˈdʒʌŋɡəl/ | 🌴
## Food | Đồ ăn
apple | quả táo | /ˈæpəl/ | /ˈæpəl/ | 🍎
bread | bánh mì | /bred/ | /bred/ | 🍞
egg | quả trứng | /eɡ/ | /eɡ/ | 🥚
milk | sữa | /mɪlk/ | /mɪlk/ | 🥛
banana | quả chuối | /bəˈnænə/ | /bəˈnɑːnə/ | 🍌
rice | cơm | /raɪs/ | /raɪs/ | 🍚
cheese | phô mai | /tʃiːz/ | /tʃiːz/ | 🧀
cake | bánh kem | /keɪk/ | /keɪk/ | 🎂
water | nước | /ˈwɔːtɚ/ | /ˈwɔːtə/ | 💧
juice | nước ép | /dʒuːs/ | /dʒuːs/ | 🧃
tea | trà | /tiː/ | /tiː/ | 🍵
coffee | cà phê | /ˈkɑːfi/ | /ˈkɒfi/ | ☕
salt | muối | /sɔːlt/ | /sɒlt/ | 🧂
butter | bơ | /ˈbʌtɚ/ | /ˈbʌtə/ | 🧈
meat | thịt | /miːt/ | /miːt/ | 🍖
soup | món canh | /suːp/ | /suːp/ | 🍲
salad | món rau trộn | /ˈsæləd/ | /ˈsæləd/ | 🥗
pizza | bánh pizza | /ˈpiːtsə/ | /ˈpiːtsə/ | 🍕
burger | bánh kẹp thịt | /ˈbɝːɡɚ/ | /ˈbɜːɡə/ | 🍔
sandwich | bánh mì kẹp | /ˈsændwɪtʃ/ | /ˈsændwɪtʃ/ | 🥪
noodles | mì | /ˈnuːdəlz/ | /ˈnuːdəlz/ | 🍜
spaghetti | mì Ý | /spəˈɡeti/ | /spəˈɡeti/ | 🍝
bacon | thịt xông khói | /ˈbeɪkən/ | /ˈbeɪkən/ | 🥓
fries | khoai tây chiên | /fraɪz/ | /fraɪz/ | 🍟
cookie | bánh quy | /ˈkʊki/ | /ˈkʊki/ | 🍪
chocolate | sô cô la | /ˈtʃɔːklət/ | /ˈtʃɒklət/ | 🍫
candy | kẹo | /ˈkændi/ | /ˈkændi/ | 🍬
ice cream | kem | /aɪs kriːm/ | /aɪs kriːm/ | 🍦
honey | mật ong | /ˈhʌni/ | /ˈhʌni/ | 🍯
pear | quả lê | /per/ | /peə/ | 🍐
orange | quả cam | /ˈɔːrɪndʒ/ | /ˈɒrɪndʒ/ | 🍊
strawberry | dâu tây | /ˈstrɔːberi/ | /ˈstrɔːbəri/ | 🍓
cherry | quả anh đào | /ˈtʃeri/ | /ˈtʃeri/ | 🍒
peach | quả đào | /piːtʃ/ | /piːtʃ/ | 🍑
pineapple | quả dứa | /ˈpaɪnæpəl/ | /ˈpaɪnæpəl/ | 🍍
watermelon | dưa hấu | /ˈwɔːtɚmelən/ | /ˈwɔːtəmelən/ | 🍉
melon | dưa lưới | /ˈmelən/ | /ˈmelən/ | 🍈
mango | quả xoài | /ˈmæŋɡoʊ/ | /ˈmæŋɡəʊ/ | 🥭
kiwi | quả kiwi | /ˈkiːwi/ | /ˈkiːwi/ | 🥝
popcorn | bắp rang | /ˈpɑːpkɔːrn/ | /ˈpɒpkɔːn/ | 🍿
pancake | bánh kếp | /ˈpænkeɪk/ | /ˈpænkeɪk/ | 🥞
waffle | bánh tổ ong | /ˈwɑːfəl/ | /ˈwɒfəl/ | 🧇
pie | bánh nướng nhân | /paɪ/ | /paɪ/ | 🥧
donut | bánh vòng | /ˈdoʊnʌt/ | /ˈdəʊnʌt/ | 🍩
cupcake | bánh nhỏ | /ˈkʌpkeɪk/ | /ˈkʌpkeɪk/ | 🧁
steak | bít tết | /steɪk/ | /steɪk/ | 🥩
sushi | sushi | /ˈsuːʃi/ | /ˈsuːʃi/ | 🍣
dumpling | há cảo | /ˈdʌmplɪŋ/ | /ˈdʌmplɪŋ/ | 🥟
hot dog | xúc xích kẹp | /hɑːt dɔːɡ/ | /hɒt dɒɡ/ | 🌭
taco | bánh taco | /ˈtɑːkoʊ/ | /ˈtɑːkəʊ/ | 🌮
curry | cà ri | /ˈkʌri/ | /ˈkʌri/ | 🍛
peanut | đậu phộng | /ˈpiːnʌt/ | /ˈpiːnʌt/ | 🥜
bean | hạt đậu | /biːn/ | /biːn/ | 🫘
lollipop | kẹo mút | /ˈlɑːlipɑːp/ | /ˈlɒlipɒp/ | 🍭
bagel | bánh mì vòng | /ˈbeɪɡəl/ | /ˈbeɪɡəl/ | 🥯
croissant | bánh sừng bò | /kwɑːˈsɑːnt/ | /ˈkwæsɒn/ | 🥐
pretzel | bánh quy xoắn | /ˈpretzəl/ | /ˈpretzəl/ | 🥨
kebab | thịt xiên nướng | /kəˈbɑːb/ | /kɪˈbæb/ | 🥙
plate | cái đĩa | /pleɪt/ | /pleɪt/ | 🍽️
bowl | cái bát | /boʊl/ | /bəʊl/ | 🥣
cup | cái tách | /kʌp/ | /kʌp/ | 🫖
glass | cái ly | /ɡlæs/ | /ɡlɑːs/ | 🥛
spoon | cái muỗng | /spuːn/ | /spuːn/ | 🥄
fork | cái nĩa | /fɔːrk/ | /fɔːk/ | 🍴
knife | con dao | /naɪf/ | /naɪf/ | 🔪
pan | cái chảo | /pæn/ | /pæn/ | 🍳
pot | cái nồi | /pɑːt/ | /pɒt/ | 🥘
chopsticks | đôi đũa | /ˈtʃɑːpstɪks/ | /ˈtʃɒpstɪks/ | 🥢
breakfast | bữa sáng | /ˈbrekfəst/ | /ˈbrekfəst/ | 🥞
lunch | bữa trưa | /lʌntʃ/ | /lʌntʃ/ | 🍱
dinner | bữa tối | /ˈdɪnɚ/ | /ˈdɪnə/ | 🍽️
snack | đồ ăn vặt | /snæk/ | /snæk/ | 🍘
restaurant | nhà hàng | /ˈrestrɑːnt/ | /ˈrestrɒnt/ | 🧑‍🍳
cook | nấu ăn | /kʊk/ | /kʊk/ | 👨‍🍳
kitchen | nhà bếp | /ˈkɪtʃən/ | /ˈkɪtʃən/ | 👩‍🍳
eat | ăn | /iːt/ | /iːt/ | 😋
drink | uống | /drɪŋk/ | /drɪŋk/ | 🥤
buy | mua | /baɪ/ | /baɪ/ | 🛒
sweet | ngọt | /swiːt/ | /swiːt/ | 🍯
hot | nóng | /hɑːt/ | /hɒt/ | 🥵
cold | lạnh | /koʊld/ | /kəʊld/ | 🥶
fresh | tươi | /freʃ/ | /freʃ/ | 🥬
good | tốt, ngon | /ɡʊd/ | /ɡʊd/ | 👍
bad | tệ, dở | /bæd/ | /bæd/ | 👎
delicious | ngon tuyệt | /dɪˈlɪʃəs/ | /dɪˈlɪʃəs/ | 🤤
full | no bụng | /fʊl/ | /fʊl/ | 😌
fruit | trái cây | /fruːt/ | /fruːt/ | 🍇
vegetable | rau củ | /ˈvedʒtəbəl/ | /ˈvedʒtəbəl/ | 🥦
beer | bia | /bɪr/ | /bɪə/ | 🍺
wine | rượu vang | /waɪn/ | /waɪn/ | 🍷
ice | nước đá | /aɪs/ | /aɪs/ | 🧊
sauce | nước xốt | /sɔːs/ | /sɔːs/ | 🥫
sausage | xúc xích | /ˈsɔːsɪdʒ/ | /ˈsɒsɪdʒ/ | 🌭
toast | bánh mì nướng | /toʊst/ | /təʊst/ | 🍞
shrimp | con tôm | /ʃrɪmp/ | /ʃrɪmp/ | 🍤
supermarket | siêu thị | /ˈsuːpɚmɑːrkɪt/ | /ˈsuːpəmɑːkɪt/ | 🏪
picnic | dã ngoại | /ˈpɪknɪk/ | /ˈpɪknɪk/ | 🧺
ham | thịt giăm bông | /hæm/ | /hæm/ | 🍖
jam | mứt | /dʒæm/ | /dʒæm/ | 🍓
meal | bữa ăn | /miːl/ | /miːl/ | 🍱
## At home | Trong nhà
bed | cái giường | /bed/ | /bed/ | 🛏️
chair | cái ghế | /tʃer/ | /tʃeə/ | 🪑
door | cánh cửa | /dɔːr/ | /dɔː/ | 🚪
key | chìa khóa | /kiː/ | /kiː/ | 🔑
phone | điện thoại | /foʊn/ | /fəʊn/ | 📱
box | cái hộp | /bɑːks/ | /bɒks/ | 📦
clock | đồng hồ | /klɑːk/ | /klɒk/ | 🕰️
window | cửa sổ | /ˈwɪndoʊ/ | /ˈwɪndəʊ/ | 🪟
house | ngôi nhà | /haʊs/ | /haʊs/ | 🏠
garden | khu vườn | /ˈɡɑːrdən/ | /ˈɡɑːdən/ | 🏡
bedroom | phòng ngủ | /ˈbedruːm/ | /ˈbedruːm/ | 🛌
bathroom | phòng tắm | /ˈbæθruːm/ | /ˈbɑːθruːm/ | 🚿
living room | phòng khách | /ˈlɪvɪŋ ruːm/ | /ˈlɪvɪŋ ruːm/ | 🛋️
wall | bức tường | /wɔːl/ | /wɔːl/ | 🧱
floor | sàn nhà | /flɔːr/ | /flɔː/ | 🧹
sofa | ghế sofa | /ˈsoʊfə/ | /ˈsəʊfə/ | 🛋️
lamp | cái đèn | /læmp/ | /læmp/ | 💡
picture | bức tranh | /ˈpɪktʃɚ/ | /ˈpɪktʃə/ | 🖼️
mirror | cái gương | /ˈmɪrɚ/ | /ˈmɪrə/ | 🪞
television | ti vi | /ˈtelɪvɪʒən/ | /ˈtelɪvɪʒən/ | 📺
radio | cái đài | /ˈreɪdioʊ/ | /ˈreɪdiəʊ/ | 📻
computer | máy tính | /kəmˈpjuːtɚ/ | /kəmˈpjuːtə/ | 🖥️
laptop | máy tính xách tay | /ˈlæptɑːp/ | /ˈlæptɒp/ | 💻
camera | máy ảnh | /ˈkæmrə/ | /ˈkæmrə/ | 📷
book | quyển sách | /bʊk/ | /bʊk/ | 📖
pen | cây bút | /pen/ | /pen/ | 🖊️
pencil | bút chì | /ˈpensəl/ | /ˈpensəl/ | ✏️
paper | tờ giấy | /ˈpeɪpɚ/ | /ˈpeɪpə/ | 📄
bag | cái túi | /bæɡ/ | /bæɡ/ | 👜
toy | đồ chơi | /tɔɪ/ | /tɔɪ/ | 🧸
doll | búp bê | /dɑːl/ | /dɒl/ | 🪆
ball | quả bóng | /bɔːl/ | /bɔːl/ | 🏐
game | trò chơi | /ɡeɪm/ | /ɡeɪm/ | 🎮
family | gia đình | /ˈfæmɪli/ | /ˈfæmɪli/ | 👪
mother | mẹ | /ˈmʌðɚ/ | /ˈmʌðə/ | 👩
father | bố | /ˈfɑːðɚ/ | /ˈfɑːðə/ | 👨
brother | anh, em trai | /ˈbrʌðɚ/ | /ˈbrʌðə/ | 👦
sister | chị, em gái | /ˈsɪstɚ/ | /ˈsɪstə/ | 👧
baby | em bé | /ˈbeɪbi/ | /ˈbeɪbi/ | 👶
grandmother | bà | /ˈɡrændmʌðɚ/ | /ˈɡrændmʌðə/ | 👵
grandfather | ông | /ˈɡrændfɑːðɚ/ | /ˈɡrændfɑːðə/ | 👴
friend | người bạn | /frend/ | /frend/ | 🧑‍🤝‍🧑
toilet | bồn cầu | /ˈtɔɪlɪt/ | /ˈtɔɪlɪt/ | 🚽
bath | bồn tắm | /bæθ/ | /bɑːθ/ | 🛁
soap | xà phòng | /soʊp/ | /səʊp/ | 🧼
toothbrush | bàn chải răng | /ˈtuːθbrʌʃ/ | /ˈtuːθbrʌʃ/ | 🪥
comb | cái lược | /koʊm/ | /kəʊm/ | 🪮
trash | rác | /træʃ/ | /træʃ/ | 🗑️
bell | cái chuông | /bel/ | /bel/ | 🔔
letter | lá thư | /ˈletɚ/ | /ˈletə/ | ✉️
gift | món quà | /ɡɪft/ | /ɡɪft/ | 🎁
balloon | bong bóng | /bəˈluːn/ | /bəˈluːn/ | 🎈
umbrella | cái ô | /ʌmˈbrelə/ | /ʌmˈbrelə/ | ☂️
money | tiền | /ˈmʌni/ | /ˈmʌni/ | 💵
watch | đồng hồ đeo tay | /wɑːtʃ/ | /wɒtʃ/ | ⌚
plant | cây cảnh | /plænt/ | /plɑːnt/ | 🪴
fan | cái quạt | /fæn/ | /fæn/ | 🪭
sponge | miếng bọt biển | /spʌndʒ/ | /spʌndʒ/ | 🧽
tissue | giấy vệ sinh | /ˈtɪʃuː/ | /ˈtɪʃuː/ | 🧻
newspaper | tờ báo | /ˈnuːzpeɪpɚ/ | /ˈnjuːzpeɪpə/ | 📰
calendar | cuốn lịch | /ˈkæləndɚ/ | /ˈkæləndə/ | 📅
music | âm nhạc | /ˈmjuːzɪk/ | /ˈmjuːzɪk/ | 🎶
song | bài hát | /sɔːŋ/ | /sɒŋ/ | 🎤
guitar | đàn ghi ta | /ɡɪˈtɑːr/ | /ɡɪˈtɑː/ | 🎸
piano | đàn piano | /piˈænoʊ/ | /piˈænəʊ/ | 🎹
drum | cái trống | /drʌm/ | /drʌm/ | 🥁
robot | người máy | /ˈroʊbɑːt/ | /ˈrəʊbɒt/ | 🤖
puzzle | trò ghép hình | /ˈpʌzəl/ | /ˈpʌzəl/ | 🧩
kite | con diều | /kaɪt/ | /kaɪt/ | 🪁
read | đọc | /riːd/ | /riːd/ | 📚
write | viết | /raɪt/ | /raɪt/ | ✍️
wash | rửa | /wɑːʃ/ | /wɒʃ/ | 🧼
clean | sạch | /kliːn/ | /kliːn/ | ✨
dirty | bẩn | /ˈdɝːti/ | /ˈdɜːti/ | 💩
open | mở | /ˈoʊpən/ | /ˈəʊpən/ | 📂
close | đóng | /kloʊz/ | /kləʊz/ | 📕
sit | ngồi | /sɪt/ | /sɪt/ | 🧎
stand | đứng | /stænd/ | /stænd/ | 🧍
listen | nghe | /ˈlɪsən/ | /ˈlɪsən/ | 🎧
talk | nói chuyện | /tɔːk/ | /tɔːk/ | 💬
call | gọi điện | /kɔːl/ | /kɔːl/ | 📞
wake up | thức dậy | /weɪk ʌp/ | /weɪk ʌp/ | ⏰
morning | buổi sáng | /ˈmɔːrnɪŋ/ | /ˈmɔːnɪŋ/ | 🌅
night | ban đêm | /naɪt/ | /naɪt/ | 🌃
boy | con trai | /bɔɪ/ | /bɔɪ/ | 👦
girl | con gái | /ɡɝːl/ | /ɡɜːl/ | 👧
man | người đàn ông | /mæn/ | /mæn/ | 🧔
woman | người phụ nữ | /ˈwʊmən/ | /ˈwʊmən/ | 👱‍♀️
king | vua | /kɪŋ/ | /kɪŋ/ | 🤴
queen | nữ hoàng | /kwiːn/ | /kwiːn/ | 👸
name | tên | /neɪm/ | /neɪm/ | 📛
age | tuổi | /eɪdʒ/ | /eɪdʒ/ | 🎂
number | con số | /ˈnʌmbɚ/ | /ˈnʌmbə/ | 🔢
question | câu hỏi | /ˈkwestʃən/ | /ˈkwestʃən/ | ❓
answer | câu trả lời | /ˈænsɚ/ | /ˈɑːnsə/ | ✅
yes | có, vâng | /jes/ | /jes/ | 👌
no | không | /noʊ/ | /nəʊ/ | 🙅
hello | xin chào | /həˈloʊ/ | /həˈləʊ/ | 👋
goodbye | tạm biệt | /ɡʊdˈbaɪ/ | /ɡʊdˈbaɪ/ | 🫡
thank you | cảm ơn | /θæŋk juː/ | /θæŋk juː/ | 🙏
## Outside | Ngoài trời
sun | mặt trời | /sʌn/ | /sʌn/ | ☀️
moon | mặt trăng | /muːn/ | /muːn/ | 🌙
star | ngôi sao | /stɑːr/ | /stɑː/ | ⭐
tree | cái cây | /triː/ | /triː/ | 🌳
flower | bông hoa | /ˈflaʊɚ/ | /ˈflaʊə/ | 🌼
rain | mưa | /reɪn/ | /reɪn/ | 🌧️
snow | tuyết | /snoʊ/ | /snəʊ/ | ❄️
fire | lửa | /ˈfaɪɚ/ | /ˈfaɪə/ | 🔥
sky | bầu trời | /skaɪ/ | /skaɪ/ | 🌌
cloud | đám mây | /klaʊd/ | /klaʊd/ | ☁️
wind | gió | /wɪnd/ | /wɪnd/ | 🌬️
river | dòng sông | /ˈrɪvɚ/ | /ˈrɪvə/ | 🏞️
sea | biển | /siː/ | /siː/ | 🌊
beach | bãi biển | /biːtʃ/ | /biːtʃ/ | 🏖️
mountain | ngọn núi | /ˈmaʊntɪn/ | /ˈmaʊntɪn/ | ⛰️
forest | khu rừng | /ˈfɔːrɪst/ | /ˈfɒrɪst/ | 🌲
park | công viên | /pɑːrk/ | /pɑːk/ | 🎠
road | con đường | /roʊd/ | /rəʊd/ | 🛣️
street | đường phố | /striːt/ | /striːt/ | 🏘️
city | thành phố | /ˈsɪti/ | /ˈsɪti/ | 🏙️
village | ngôi làng | /ˈvɪlɪdʒ/ | /ˈvɪlɪdʒ/ | 🛖
school | trường học | /skuːl/ | /skuːl/ | 🏫
shop | cửa hàng | /ʃɑːp/ | /ʃɒp/ | 🏬
bus | xe buýt | /bʌs/ | /bʌs/ | 🚌
car | ô tô | /kɑːr/ | /kɑː/ | 🚗
bank | ngân hàng | /bæŋk/ | /bæŋk/ | 🏦
hotel | khách sạn | /hoʊˈtel/ | /həʊˈtel/ | 🏨
church | nhà thờ | /tʃɝːtʃ/ | /tʃɜːtʃ/ | ⛪
station | nhà ga | /ˈsteɪʃən/ | /ˈsteɪʃən/ | 🚉
cinema | rạp chiếu phim | /ˈsɪnəmə/ | /ˈsɪnəmə/ | 🎦
library | thư viện | /ˈlaɪbreri/ | /ˈlaɪbrəri/ | 📚
post office | bưu điện | /poʊst ˈɔːfɪs/ | /pəʊst ˈɒfɪs/ | 🏣
sunny | nắng | /ˈsʌni/ | /ˈsʌni/ | 🌞
cloudy | nhiều mây | /ˈklaʊdi/ | /ˈklaʊdi/ | 🌥️
rainy | có mưa | /ˈreɪni/ | /ˈreɪni/ | ☔
windy | nhiều gió | /ˈwɪndi/ | /ˈwɪndi/ | 🎐
snowy | có tuyết | /ˈsnoʊi/ | /ˈsnəʊi/ | 🌨️
snowman | người tuyết | /ˈsnoʊmæn/ | /ˈsnəʊmæn/ | ⛄
rainbow | cầu vồng | /ˈreɪnboʊ/ | /ˈreɪnbəʊ/ | 🌈
storm | cơn bão | /stɔːrm/ | /stɔːm/ | ⛈️
stone | hòn đá | /stoʊn/ | /stəʊn/ | 🪨
leaf | chiếc lá | /liːf/ | /liːf/ | 🍃
rose | hoa hồng | /roʊz/ | /rəʊz/ | 🌹
sunflower | hoa hướng dương | /ˈsʌnflaʊɚ/ | /ˈsʌnflaʊə/ | 🌻
tulip | hoa tulip | /ˈtuːlɪp/ | /ˈtjuːlɪp/ | 🌷
slide | cầu trượt | /slaɪd/ | /slaɪd/ | 🛝
walk | đi bộ | /wɔːk/ | /wɔːk/ | 🚶
day | ban ngày | /deɪ/ | /deɪ/ | 🌤️
evening | buổi tối | /ˈiːvnɪŋ/ | /ˈiːvnɪŋ/ | 🌆
summer | mùa hè | /ˈsʌmɚ/ | /ˈsʌmə/ | 😎
winter | mùa đông | /ˈwɪntɚ/ | /ˈwɪntə/ | ☃️
spring | mùa xuân | /sprɪŋ/ | /sprɪŋ/ | 🌸
autumn | mùa thu | /ˈɔːtəm/ | /ˈɔːtəm/ | 🍂
world | thế giới | /wɝːld/ | /wɜːld/ | 🌍
map | bản đồ | /mæp/ | /mæp/ | 🗺️
flag | lá cờ | /flæɡ/ | /flæɡ/ | 🚩
north | hướng bắc | /nɔːrθ/ | /nɔːθ/ | 🧭
left | bên trái | /left/ | /left/ | ⬅️
right | bên phải | /raɪt/ | /raɪt/ | ➡️
up | lên | /ʌp/ | /ʌp/ | ⬆️
down | xuống | /daʊn/ | /daʊn/ | ⬇️
stop | dừng lại | /stɑːp/ | /stɒp/ | 🛑
traffic light | đèn giao thông | /ˈtræfɪk laɪt/ | /ˈtræfɪk laɪt/ | 🚦
policeman | cảnh sát | /pəˈliːsmən/ | /pəˈliːsmən/ | 👮
firefighter | lính cứu hỏa | /ˈfaɪɚfaɪtɚ/ | /ˈfaɪəfaɪtə/ | 🧑‍🚒
teacher | giáo viên | /ˈtiːtʃɚ/ | /ˈtiːtʃə/ | 🧑‍🏫
student | học sinh | /ˈstuːdənt/ | /ˈstjuːdənt/ | 🧑‍🎓
child | đứa trẻ | /tʃaɪld/ | /tʃaɪld/ | 🧒
football | bóng đá | /ˈfʊtbɔːl/ | /ˈfʊtbɔːl/ | ⚽
basketball | bóng rổ | /ˈbæskɪtbɔːl/ | /ˈbɑːskɪtbɔːl/ | 🏀
tennis | quần vợt | /ˈtenɪs/ | /ˈtenɪs/ | 🎾
baseball | bóng chày | /ˈbeɪsbɔːl/ | /ˈbeɪsbɔːl/ | ⚾
badminton | cầu lông | /ˈbædmɪntən/ | /ˈbædmɪntən/ | 🏸
volleyball | bóng chuyền | /ˈvɑːlibɔːl/ | /ˈvɒlibɔːl/ | 🏐
fishing | câu cá | /ˈfɪʃɪŋ/ | /ˈfɪʃɪŋ/ | 🎣
skate | trượt băng | /skeɪt/ | /skeɪt/ | ⛸️
ski | trượt tuyết | /skiː/ | /skiː/ | ⛷️
sunglasses | kính râm | /ˈsʌnɡlæsɪz/ | /ˈsʌnɡlɑːsɪz/ | 🕶️
ticket | tấm vé | /ˈtɪkɪt/ | /ˈtɪkɪt/ | 🎫
party | bữa tiệc | /ˈpɑːrti/ | /ˈpɑːti/ | 🎉
firework | pháo hoa | /ˈfaɪɚwɝːk/ | /ˈfaɪəwɜːk/ | 🎆
festival | lễ hội | /ˈfestɪvəl/ | /ˈfestɪvəl/ | 🏮
dance | nhảy múa | /dæns/ | /dɑːns/ | 💃
play | chơi | /pleɪ/ | /pleɪ/ | 🎲
win | chiến thắng | /wɪn/ | /wɪn/ | 🏆
travel | du lịch | /ˈtrævəl/ | /ˈtrævəl/ | 🧳
meet | gặp gỡ | /miːt/ | /miːt/ | 🤝
wait | chờ đợi | /weɪt/ | /weɪt/ | ⏳
look | nhìn | /lʊk/ | /lʊk/ | 👀
find | tìm thấy | /faɪnd/ | /faɪnd/ | 🔍
point | chỉ | /pɔɪnt/ | /pɔɪnt/ | 👉
ground | mặt đất | /ɡraʊnd/ | /ɡraʊnd/ | 🌱
air | không khí | /er/ | /eə/ | 💨
light | ánh sáng | /laɪt/ | /laɪt/ | 🔆
dark | tối | /dɑːrk/ | /dɑːk/ | 🌑
shadow | cái bóng | /ˈʃædoʊ/ | /ˈʃædəʊ/ | 👤
camp | cắm trại | /kæmp/ | /kæmp/ | 🏕️
swimming pool | hồ bơi | /ˈswɪmɪŋ puːl/ | /ˈswɪmɪŋ puːl/ | 🏊
bench | ghế dài | /bentʃ/ | /bentʃ/ | 🪑
race | cuộc đua | /reɪs/ | /reɪs/ | 🏁

# A2
## Clothes | Quần áo
shirt | áo thun, áo sơ mi | /ʃɝːt/ | /ʃɜːt/ | 👕
dress | váy liền | /dres/ | /dres/ | 👗
hat | cái mũ | /hæt/ | /hæt/ | 👒
coat | áo khoác | /koʊt/ | /kəʊt/ | 🧥
shoe | chiếc giày | /ʃuː/ | /ʃuː/ | 👞
socks | đôi tất | /sɑːks/ | /sɒks/ | 🧦
scarf | khăn quàng cổ | /skɑːrf/ | /skɑːf/ | 🧣
glasses | mắt kính | /ˈɡlæsɪz/ | /ˈɡlɑːsɪz/ | 👓
trousers | quần dài | /ˈtraʊzɚz/ | /ˈtraʊzəz/ | 👖
jeans | quần jean | /dʒiːnz/ | /dʒiːnz/ | 👖
shorts | quần đùi | /ʃɔːrts/ | /ʃɔːts/ | 🩳
skirt | chân váy | /skɝːt/ | /skɜːt/ | 💃
jacket | áo khoác ngắn | /ˈdʒækɪt/ | /ˈdʒækɪt/ | 🧥
sweater | áo len | /ˈswetɚ/ | /ˈswetə/ | 🧶
suit | bộ vest | /suːt/ | /suːt/ | 🕴️
tie | cà vạt | /taɪ/ | /taɪ/ | 👔
gloves | găng tay | /ɡlʌvz/ | /ɡlʌvz/ | 🧤
boots | đôi bốt | /buːts/ | /buːts/ | 👢
sandals | dép quai | /ˈsændəlz/ | /ˈsændəlz/ | 👡
slippers | dép lê | /ˈslɪpɚz/ | /ˈslɪpəz/ | 🩴
high heels | giày cao gót | /haɪ hiːlz/ | /haɪ hiːlz/ | 👠
sneakers | giày thể thao | /ˈsniːkɚz/ | /ˈsniːkəz/ | 👟
cap | mũ lưỡi trai | /kæp/ | /kæp/ | 🧢
helmet | mũ bảo hiểm | /ˈhelmɪt/ | /ˈhelmɪt/ | ⛑️
ring | nhẫn | /rɪŋ/ | /rɪŋ/ | 💍
necklace | vòng cổ | /ˈnekləs/ | /ˈnekləs/ | 📿
handbag | túi xách tay | /ˈhændbæɡ/ | /ˈhændbæɡ/ | 👜
backpack | ba lô | /ˈbækpæk/ | /ˈbækpæk/ | 🎒
purse | ví nữ | /pɝːs/ | /pɜːs/ | 👛
wallet | ví tiền | /ˈwɔːlɪt/ | /ˈwɒlɪt/ | 💵
swimsuit | đồ bơi | /ˈswɪmsuːt/ | /ˈswɪmsuːt/ | 🩱
bikini | áo tắm hai mảnh | /bɪˈkiːni/ | /bɪˈkiːni/ | 👙
kimono | áo kimono | /kəˈmoʊnə/ | /kɪˈməʊnəʊ/ | 👘
underwear | đồ lót | /ˈʌndɚwer/ | /ˈʌndəweə/ | 🩲
vest | áo ghi lê | /vest/ | /vest/ | 🦺
top hat | mũ chóp cao | /tɑːp hæt/ | /tɒp hæt/ | 🎩
blouse | áo sơ mi nữ | /blaʊs/ | /blaʊz/ | 👚
uniform | đồng phục | /ˈjuːnɪfɔːrm/ | /ˈjuːnɪfɔːm/ | 💂
pajamas | đồ ngủ | /pəˈdʒɑːməz/ | /pəˈdʒɑːməz/ | 🛌
apron | tạp dề | /ˈeɪprən/ | /ˈeɪprən/ | 🧑‍🍳
raincoat | áo mưa | /ˈreɪnkoʊt/ | /ˈreɪnkəʊt/ | ☔
wedding dress | váy cưới | /ˈwedɪŋ dres/ | /ˈwedɪŋ dres/ | 👰
costume | đồ hóa trang | /ˈkɑːstuːm/ | /ˈkɒstjuːm/ | 🧛
mask | mặt nạ | /mæsk/ | /mɑːsk/ | 🎭
bow | nơ | /boʊ/ | /bəʊ/ | 🎀
ribbon | dải ruy băng | /ˈrɪbən/ | /ˈrɪbən/ | 🎗️
goggles | kính bảo hộ | /ˈɡɑːɡəlz/ | /ˈɡɒɡəlz/ | 🥽
button | cái cúc | /ˈbʌtən/ | /ˈbʌtən/ | 🔘
zipper | khóa kéo | /ˈzɪpɚ/ | /ˈzɪpə/ | 🤐
cotton | vải bông | /ˈkɑːtən/ | /ˈkɒtən/ | ☁️
silk | lụa | /sɪlk/ | /sɪlk/ | 🧣
diamond | kim cương | /ˈdaɪmənd/ | /ˈdaɪmənd/ | 💎
gold | vàng | /ɡoʊld/ | /ɡəʊld/ | 🥇
silver | bạc | /ˈsɪlvɚ/ | /ˈsɪlvə/ | 🥈
lipstick | son môi | /ˈlɪpstɪk/ | /ˈlɪpstɪk/ | 💄
makeup | trang điểm | /ˈmeɪkʌp/ | /ˈmeɪkʌp/ | 💋
perfume | nước hoa | /pɚˈfjuːm/ | /ˈpɜːfjuːm/ | 🧴
haircut | kiểu tóc | /ˈherkʌt/ | /ˈheəkʌt/ | 💇
wear | mặc | /wer/ | /weə/ | 🧍
sew | may vá | /soʊ/ | /səʊ/ | 🪡
knit | đan len | /nɪt/ | /nɪt/ | 🧶
choose | lựa chọn | /tʃuːz/ | /tʃuːz/ | 🤔
change | thay đổi | /tʃeɪndʒ/ | /tʃeɪndʒ/ | 🔄
pack | đóng gói | /pæk/ | /pæk/ | 📦
size | kích cỡ | /saɪz/ | /saɪz/ | 📐
price | giá tiền | /praɪs/ | /praɪs/ | 🏷️
sale | giảm giá | /seɪl/ | /seɪl/ | 🛍️
shopping | mua sắm | /ˈʃɑːpɪŋ/ | /ˈʃɒpɪŋ/ | 🛍️
customer | khách hàng | /ˈkʌstəmɚ/ | /ˈkʌstəmə/ | 🙋
fashion | thời trang | /ˈfæʃən/ | /ˈfæʃən/ | 🧑‍🎤
expensive | đắt tiền | /ɪkˈspensɪv/ | /ɪkˈspensɪv/ | 💎
cheap | rẻ | /tʃiːp/ | /tʃiːp/ | 🪙
beautiful | xinh đẹp | /ˈbjuːtəfəl/ | /ˈbjuːtəfəl/ | 🌹
handsome | đẹp trai | /ˈhænsəm/ | /ˈhænsəm/ | 🤵
pretty | xinh xắn | /ˈprɪti/ | /ˈprɪti/ | 👸
comfortable | thoải mái | /ˈkʌmftɚbəl/ | /ˈkʌmftəbəl/ | 😌
tight | chật | /taɪt/ | /taɪt/ | 🤏
loose | rộng | /luːs/ | /luːs/ | 🎈
colorful | nhiều màu | /ˈkʌlɚfəl/ | /ˈkʌləfəl/ | 🌈
red | màu đỏ | /red/ | /red/ | 🔴
blue | màu xanh dương | /bluː/ | /bluː/ | 🔵
green | màu xanh lá | /ɡriːn/ | /ɡriːn/ | 🟢
yellow | màu vàng | /ˈjeloʊ/ | /ˈjeləʊ/ | 🟡
black | màu đen | /blæk/ | /blæk/ | ⚫
white | màu trắng | /waɪt/ | /waɪt/ | ⚪
brown | màu nâu | /braʊn/ | /braʊn/ | 🟤
purple | màu tím | /ˈpɝːpəl/ | /ˈpɜːpəl/ | 🟣
gray | màu xám | /ɡreɪ/ | /ɡreɪ/ | 🐘
pink | màu hồng | /pɪŋk/ | /pɪŋk/ | 🩷
color | màu sắc | /ˈkʌlɚ/ | /ˈkʌlə/ | 🎨
medal | huy chương | /ˈmedəl/ | /ˈmedəl/ | 🏅
crown | vương miện | /kraʊn/ | /kraʊn/ | 👑
laundry | đồ giặt | /ˈlɔːndri/ | /ˈlɔːndri/ | 🧺
credit card | thẻ tín dụng | /ˈkredɪt kɑːrd/ | /ˈkredɪt kɑːd/ | 💳
cash | tiền mặt | /kæʃ/ | /kæʃ/ | 💴
belt | thắt lưng | /belt/ | /belt/ | 🥋
earring | bông tai | /ˈɪrɪŋ/ | /ˈɪərɪŋ/ | 👂
bracelet | vòng tay | /ˈbreɪslɪt/ | /ˈbreɪslɪt/ | 📿
stylish | hợp thời trang | /ˈstaɪlɪʃ/ | /ˈstaɪlɪʃ/ | 🕶️
clothes | quần áo | /kloʊðz/ | /kləʊðz/ | 👕
## Transport | Xe cộ
train | tàu hỏa | /treɪn/ | /treɪn/ | 🚆
plane | máy bay | /pleɪn/ | /pleɪn/ | ✈️
bicycle | xe đạp | /ˈbaɪsɪkəl/ | /ˈbaɪsɪkəl/ | 🚲
boat | thuyền | /boʊt/ | /bəʊt/ | ⛵
taxi | xe taxi | /ˈtæksi/ | /ˈtæksi/ | 🚕
helicopter | trực thăng | /ˈhelɪkɑːptɚ/ | /ˈhelɪkɒptə/ | 🚁
motorbike | xe máy | /ˈmoʊtɚbaɪk/ | /ˈməʊtəbaɪk/ | 🏍️
truck | xe tải | /trʌk/ | /trʌk/ | 🚚
tram | tàu điện | /træm/ | /træm/ | 🚊
subway | tàu điện ngầm | /ˈsʌbweɪ/ | /ˈsʌbweɪ/ | 🚇
van | xe tải nhỏ | /væn/ | /væn/ | 🚐
ambulance | xe cứu thương | /ˈæmbjələns/ | /ˈæmbjʊləns/ | 🚑
fire engine | xe cứu hỏa | /ˈfaɪɚ ˈendʒɪn/ | /ˈfaɪə ˈendʒɪn/ | 🚒
police car | xe cảnh sát | /pəˈliːs kɑːr/ | /pəˈliːs kɑː/ | 🚓
tractor | máy kéo | /ˈtræktɚ/ | /ˈtræktə/ | 🚜
scooter | xe tay ga | /ˈskuːtɚ/ | /ˈskuːtə/ | 🛵
skateboard | ván trượt | /ˈskeɪtbɔːrd/ | /ˈskeɪtbɔːd/ | 🛹
ship | tàu thủy | /ʃɪp/ | /ʃɪp/ | 🚢
speedboat | ca nô | /ˈspiːdboʊt/ | /ˈspiːdbəʊt/ | 🚤
rocket | tên lửa | /ˈrɑːkɪt/ | /ˈrɒkɪt/ | 🚀
wheel | bánh xe | /wiːl/ | /wiːl/ | 🛞
engine | động cơ | /ˈendʒɪn/ | /ˈendʒɪn/ | ⚙️
fuel | nhiên liệu | /ˈfjuːəl/ | /ˈfjuːəl/ | ⛽
gas station | trạm xăng | /ɡæs ˈsteɪʃən/ | /ɡæs ˈsteɪʃən/ | ⛽
parking | bãi đỗ xe | /ˈpɑːrkɪŋ/ | /ˈpɑːkɪŋ/ | 🅿️
driver | tài xế | /ˈdraɪvɚ/ | /ˈdraɪvə/ | 🧑‍✈️
pilot | phi công | /ˈpaɪlət/ | /ˈpaɪlət/ | 👨‍✈️
passenger | hành khách | /ˈpæsɪndʒɚ/ | /ˈpæsɪndʒə/ | 🧍
seat | chỗ ngồi | /siːt/ | /siːt/ | 💺
traffic | giao thông | /ˈtræfɪk/ | /ˈtræfɪk/ | 🚦
highway | đường cao tốc | /ˈhaɪweɪ/ | /ˈhaɪweɪ/ | 🛣️
tunnel | đường hầm | /ˈtʌnəl/ | /ˈtʌnəl/ | 🚇
sign | biển báo | /saɪn/ | /saɪn/ | 🪧
speed | tốc độ | /spiːd/ | /spiːd/ | 💨
bus stop | trạm xe buýt | /bʌs stɑːp/ | /bʌs stɒp/ | 🚏
airport | sân bay | /ˈerpɔːrt/ | /ˈeəpɔːt/ | 🛫
harbor | bến cảng | /ˈhɑːrbɚ/ | /ˈhɑːbə/ | ⚓
platform | sân ga | /ˈplætfɔːrm/ | /ˈplætfɔːm/ | 🚉
suitcase | va li | /ˈsuːtkeɪs/ | /ˈsuːtkeɪs/ | 🧳
passport | hộ chiếu | /ˈpæspɔːrt/ | /ˈpɑːspɔːt/ | 🛂
journey | hành trình | /ˈdʒɝːni/ | /ˈdʒɜːni/ | 🗺️
trip | chuyến đi | /trɪp/ | /trɪp/ | 🏝️
tourist | du khách | /ˈtʊrɪst/ | /ˈtʊərɪst/ | 📸
guide | hướng dẫn viên | /ɡaɪd/ | /ɡaɪd/ | 💁
direction | phương hướng | /dəˈrekʃən/ | /dəˈrekʃən/ | 🧭
turn | rẽ | /tɝːn/ | /tɜːn/ | ↩️
straight | thẳng | /streɪt/ | /streɪt/ | ⬆️
drive | lái xe | /draɪv/ | /draɪv/ | 🚘
arrive | đến nơi | /əˈraɪv/ | /əˈraɪv/ | 🛬
leave | rời đi | /liːv/ | /liːv/ | 🛫
late | trễ | /leɪt/ | /leɪt/ | ⏰
early | sớm | /ˈɝːli/ | /ˈɜːli/ | 🌅
accident | tai nạn | /ˈæksɪdənt/ | /ˈæksɪdənt/ | 💥
crash | va chạm | /kræʃ/ | /kræʃ/ | 💥
repair | sửa chữa | /rɪˈper/ | /rɪˈpeə/ | 🔧
mechanic | thợ máy | /mɪˈkænɪk/ | /mɪˈkænɪk/ | 🧑‍🔧
license | giấy phép | /ˈlaɪsəns/ | /ˈlaɪsəns/ | 🪪
garage | nhà để xe | /ɡəˈrɑːʒ/ | /ˈɡærɑːʒ/ | 🚗
corner | góc đường | /ˈkɔːrnɚ/ | /ˈkɔːnə/ | 📐
railway | đường sắt | /ˈreɪlweɪ/ | /ˈreɪlweɪ/ | 🛤️
racing car | xe đua | /ˈreɪsɪŋ kɑːr/ | /ˈreɪsɪŋ kɑː/ | 🏎️
pickup | xe bán tải | /ˈpɪkʌp/ | /ˈpɪkʌp/ | 🛻
hot-air balloon | khinh khí cầu | /hɑːt er bəˈluːn/ | /hɒt eə bəˈluːn/ | 🎈
sled | xe trượt tuyết | /sled/ | /sled/ | 🛷
wheelchair | xe lăn | /ˈwiːltʃer/ | /ˈwiːltʃeə/ | 🦽
elevator | thang máy | /ˈelɪveɪtɚ/ | /ˈelɪveɪtə/ | 🛗
cargo | hàng hóa | /ˈkɑːrɡoʊ/ | /ˈkɑːɡəʊ/ | 📦
deliver | giao hàng | /dɪˈlɪvɚ/ | /dɪˈlɪvə/ | 🚚
near | gần | /nɪr/ | /nɪə/ | 📍
far | xa | /fɑːr/ | /fɑː/ | 🔭
north pole | Bắc Cực | /nɔːrθ poʊl/ | /nɔːθ pəʊl/ | 🧊
flight | chuyến bay | /flaɪt/ | /flaɪt/ | ✈️
jet | máy bay nhỏ | /dʒet/ | /dʒet/ | 🛩️
oil | dầu | /ɔɪl/ | /ɔɪl/ | 🛢️
monorail | tàu một ray | /ˈmɑːnɚeɪl/ | /ˈmɒnəreɪl/ | 🚝
bullet train | tàu cao tốc | /ˈbʊlɪt treɪn/ | /ˈbʊlɪt treɪn/ | 🚅
steam train | tàu hơi nước | /stiːm treɪn/ | /stiːm treɪn/ | 🚂
trolleybus | xe điện bánh hơi | /ˈtrɑːlibʌs/ | /ˈtrɒlibʌs/ | 🚎
minibus | xe khách nhỏ | /ˈmɪnibʌs/ | /ˈmɪnibʌs/ | 🚐
crossing | chỗ qua đường | /ˈkrɔːsɪŋ/ | /ˈkrɒsɪŋ/ | 🚸
no entry | cấm vào | /noʊ ˈentri/ | /nəʊ ˈentri/ | ⛔
danger | sự nguy hiểm | /ˈdeɪndʒɚ/ | /ˈdeɪndʒə/ | 🚨
signal | tín hiệu | /ˈsɪɡnəl/ | /ˈsɪɡnəl/ | 📶
construction | công trình | /kənˈstrʌkʃən/ | /kənˈstrʌkʃən/ | 🚧
cruise ship | du thuyền | /kruːz ʃɪp/ | /kruːz ʃɪp/ | 🛳️
sailor | thủy thủ | /ˈseɪlɚ/ | /ˈseɪlə/ | 🧑‍✈️
board | lên tàu | /bɔːrd/ | /bɔːd/ | 🎫
customs | hải quan | /ˈkʌstəmz/ | /ˈkʌstəmz/ | 🛃
hurry | vội vã | /ˈhɝːi/ | /ˈhʌri/ | 🏃
follow | đi theo | /ˈfɑːloʊ/ | /ˈfɒləʊ/ | 👣
return | quay về | /rɪˈtɝːn/ | /rɪˈtɜːn/ | 🔙
begin | bắt đầu | /bɪˈɡɪn/ | /bɪˈɡɪn/ | ▶️
end | kết thúc | /end/ | /end/ | 🔚
minute | phút | /ˈmɪnɪt/ | /ˈmɪnɪt/ | ⏱️
hour | giờ | /ˈaʊɚ/ | /ˈaʊə/ | 🕐
kilometer | ki lô mét | /kɪˈlɑːmɪtɚ/ | /kɪˈlɒmɪtə/ | 📏
tire | lốp xe | /ˈtaɪɚ/ | /ˈtaɪə/ | 🛞
path | lối đi | /pæθ/ | /pɑːθ/ | 👣
cyclist | người đi xe đạp | /ˈsaɪklɪst/ | /ˈsaɪklɪst/ | 🚴
pedal | bàn đạp | /ˈpedəl/ | /ˈpedəl/ | 🚲
## Body | Cơ thể
ear | tai | /ɪr/ | /ɪə/ | 👂
nose | mũi | /noʊz/ | /nəʊz/ | 👃
mouth | miệng | /maʊθ/ | /maʊθ/ | 👄
tooth | răng | /tuːθ/ | /tuːθ/ | 🦷
hand | bàn tay | /hænd/ | /hænd/ | ✋
leg | chân | /leɡ/ | /leɡ/ | 🦵
foot | bàn chân | /fʊt/ | /fʊt/ | 🦶
eye | mắt | /aɪ/ | /aɪ/ | 👁️
head | đầu | /hed/ | /hed/ | 🗣️
hair | tóc | /her/ | /heə/ | 💇
face | khuôn mặt | /feɪs/ | /feɪs/ | 🙂
arm | cánh tay | /ɑːrm/ | /ɑːm/ | 💪
finger | ngón tay | /ˈfɪŋɡɚ/ | /ˈfɪŋɡə/ | ☝️
thumb | ngón cái | /θʌm/ | /θʌm/ | 👍
neck | cổ | /nek/ | /nek/ | 🦒
back | lưng | /bæk/ | /bæk/ | 🎒
stomach | dạ dày, bụng | /ˈstʌmək/ | /ˈstʌmək/ | 🫃
heart | trái tim | /hɑːrt/ | /hɑːt/ | ❤️
brain | bộ não | /breɪn/ | /breɪn/ | 🧠
blood | máu | /blʌd/ | /blʌd/ | 🩸
tongue | lưỡi | /tʌŋ/ | /tʌŋ/ | 👅
lip | môi | /lɪp/ | /lɪp/ | 💋
beard | bộ râu | /bɪrd/ | /bɪəd/ | 🧔
nail | móng tay | /neɪl/ | /neɪl/ | 💅
skeleton | bộ xương | /ˈskelɪtən/ | /ˈskelɪtən/ | 💀
muscle | cơ bắp | /ˈmʌsəl/ | /ˈmʌsəl/ | 💪
knee | đầu gối | /niː/ | /niː/ | 🧎
toe | ngón chân | /toʊ/ | /təʊ/ | 🦶
doctor | bác sĩ | /ˈdɑːktɚ/ | /ˈdɒktə/ | 🧑‍⚕️
nurse | y tá | /nɝːs/ | /nɜːs/ | 👩‍⚕️
dentist | nha sĩ | /ˈdentɪst/ | /ˈdentɪst/ | 🦷
medicine | thuốc | /ˈmedɪsən/ | /ˈmedsən/ | 💊
pill | viên thuốc | /pɪl/ | /pɪl/ | 💊
bandage | băng gạc | /ˈbændɪdʒ/ | /ˈbændɪdʒ/ | 🩹
fever | cơn sốt | /ˈfiːvɚ/ | /ˈfiːvə/ | 🤒
cough | ho | /kɑːf/ | /kɒf/ | 😷
flu | cảm cúm | /fluː/ | /fluː/ | 🤧
sick | ốm | /sɪk/ | /sɪk/ | 🤢
pain | cơn đau | /peɪn/ | /peɪn/ | 😣
headache | đau đầu | /ˈhedeɪk/ | /ˈhedeɪk/ | 🤕
sneeze | hắt hơi | /sniːz/ | /sniːz/ | 🤧
hurt | bị đau | /hɝːt/ | /hɜːt/ | 🤕
broken | gãy, hỏng | /ˈbroʊkən/ | /ˈbrəʊkən/ | 💔
healthy | khỏe mạnh | /ˈhelθi/ | /ˈhelθi/ | 🥦
tired | mệt | /ˈtaɪɚd/ | /ˈtaɪəd/ | 😫
smell | ngửi | /smel/ | /smel/ | 👃
taste | nếm | /teɪst/ | /teɪst/ | 👅
touch | chạm | /tʌtʃ/ | /tʌtʃ/ | 👆
see | nhìn thấy | /siː/ | /siː/ | 👀
hear | nghe thấy | /hɪr/ | /hɪə/ | 👂
smile | mỉm cười | /smaɪl/ | /smaɪl/ | 😊
laugh | cười lớn | /læf/ | /lɑːf/ | 😂
cry | khóc | /kraɪ/ | /kraɪ/ | 😭
yawn | ngáp | /jɔːn/ | /jɔːn/ | 🥱
clap | vỗ tay | /klæp/ | /klæp/ | 👏
kiss | hôn | /kɪs/ | /kɪs/ | 😘
hug | ôm | /hʌɡ/ | /hʌɡ/ | 🤗
shake hands | bắt tay | /ʃeɪk hændz/ | /ʃeɪk hændz/ | 🤝
exercise | tập thể dục | /ˈeksɚsaɪz/ | /ˈeksəsaɪz/ | 🏋️
stretch | giãn cơ | /stretʃ/ | /stretʃ/ | 🤸
breathe | thở | /briːð/ | /briːð/ | 😮‍💨
blonde | tóc vàng | /blɑːnd/ | /blɒnd/ | 👱
bald | hói đầu | /bɔːld/ | /bɔːld/ | 👨‍🦲
curly | tóc xoăn | /ˈkɝːli/ | /ˈkɜːli/ | 👨‍🦱
young | trẻ | /jʌŋ/ | /jʌŋ/ | 👶
old | già, cũ | /oʊld/ | /əʊld/ | 👴
weak | yếu | /wiːk/ | /wiːk/ | 😵
pregnant | mang thai | /ˈpreɡnənt/ | /ˈpreɡnənt/ | 🤰
teenager | thiếu niên | /ˈtiːneɪdʒɚ/ | /ˈtiːneɪdʒə/ | 🧑
adult | người lớn | /əˈdʌlt/ | /ˈædʌlt/ | 🧑‍💼
weight | cân nặng | /weɪt/ | /weɪt/ | ⚖️
height | chiều cao | /haɪt/ | /haɪt/ | 📏
sweat | mồ hôi | /swet/ | /swet/ | 💦
tear | nước mắt | /tɪr/ | /tɪə/ | 😢
voice | giọng nói | /vɔɪs/ | /vɔɪs/ | 🗣️
footprint | dấu chân | /ˈfʊtprɪnt/ | /ˈfʊtprɪnt/ | 👣
whisper | nói thầm | /ˈwɪspɚ/ | /ˈwɪspə/ | 🤫
shout | hét | /ʃaʊt/ | /ʃaʊt/ | 😱
think | suy nghĩ | /θɪŋk/ | /θɪŋk/ | 🤔
dream | giấc mơ | /driːm/ | /driːm/ | 💭
rest | nghỉ ngơi | /rest/ | /rest/ | 😴
kick | đá | /kɪk/ | /kɪk/ | 🦵
punch | đấm | /pʌntʃ/ | /pʌntʃ/ | 👊
fight | đánh nhau | /faɪt/ | /faɪt/ | 🥊
hold | cầm, giữ | /hoʊld/ | /həʊld/ | ✊
pull | kéo | /pʊl/ | /pʊl/ | 🪢
push | đẩy | /pʊʃ/ | /pʊʃ/ | 🫸
throw | ném | /θroʊ/ | /θrəʊ/ | 🤾
bathe | tắm | /beɪð/ | /beɪð/ | 🛀
massage | xoa bóp | /məˈsɑːʒ/ | /ˈmæsɑːʒ/ | 💆
yoga | yoga | /ˈjoʊɡə/ | /ˈjəʊɡə/ | 🧘
wrestling | đấu vật | /ˈreslɪŋ/ | /ˈreslɪŋ/ | 🤼
gym | phòng tập | /dʒɪm/ | /dʒɪm/ | 🏋️
thin | gầy | /θɪn/ | /θɪn/ | 🥢
fat | béo | /fæt/ | /fæt/ | 🐷
skin | làn da | /skɪn/ | /skɪn/ | 🧴
wink | nháy mắt | /wɪŋk/ | /wɪŋk/ | 😉
kneel | quỳ | /niːl/ | /niːl/ | 🧎
crawl | bò | /krɔːl/ | /krɔːl/ | 👶
mustache | ria mép | /ˈmʌstæʃ/ | /ˈmʌstɑːʃ/ | 🥸
## Garden | Rau quả
carrot | cà rốt | /ˈkærət/ | /ˈkærət/ | 🥕
potato | khoai tây | /pəˈteɪtoʊ/ | /pəˈteɪtəʊ/ | 🥔
onion | củ hành | /ˈʌnjən/ | /ˈʌnjən/ | 🧅
mushroom | nấm | /ˈmʌʃruːm/ | /ˈmʌʃruːm/ | 🍄
grapes | chùm nho | /ɡreɪps/ | /ɡreɪps/ | 🍇
lemon | chanh vàng | /ˈlemən/ | /ˈlemən/ | 🍋
corn | bắp ngô | /kɔːrn/ | /kɔːn/ | 🌽
coconut | quả dừa | /ˈkoʊkənʌt/ | /ˈkəʊkənʌt/ | 🥥
tomato | cà chua | /təˈmeɪtoʊ/ | /təˈmɑːtəʊ/ | 🍅
cucumber | dưa chuột | /ˈkjuːkʌmbɚ/ | /ˈkjuːkʌmbə/ | 🥒
lettuce | xà lách | /ˈletɪs/ | /ˈletɪs/ | 🥬
cabbage | bắp cải | /ˈkæbɪdʒ/ | /ˈkæbɪdʒ/ | 🥬
broccoli | bông cải xanh | /ˈbrɑːkəli/ | /ˈbrɒkəli/ | 🥦
garlic | củ tỏi | /ˈɡɑːrlɪk/ | /ˈɡɑːlɪk/ | 🧄
chili | ớt cay | /ˈtʃɪli/ | /ˈtʃɪli/ | 🌶️
bell pepper | ớt chuông | /bel ˈpepɚ/ | /bel ˈpepə/ | 🫑
pumpkin | bí ngô | /ˈpʌmpkɪn/ | /ˈpʌmpkɪn/ | 🎃
eggplant | cà tím | /ˈeɡplænt/ | /ˈeɡplænt/ | 🍆
sweet potato | khoai lang | /swiːt pəˈteɪtoʊ/ | /swiːt pəˈteɪtəʊ/ | 🍠
avocado | quả bơ | /ˌævəˈkɑːdoʊ/ | /ˌævəˈkɑːdəʊ/ | 🥑
olive | quả ô liu | /ˈɑːlɪv/ | /ˈɒlɪv/ | 🫒
ginger | củ gừng | /ˈdʒɪndʒɚ/ | /ˈdʒɪndʒə/ | 🫚
pea | đậu Hà Lan | /piː/ | /piː/ | 🫛
chestnut | hạt dẻ | /ˈtʃesnʌt/ | /ˈtʃesnʌt/ | 🌰
blueberry | việt quất | /ˈbluːberi/ | /ˈbluːberi/ | 🫐
herb | thảo mộc | /ɝːb/ | /hɜːb/ | 🌿
mint | bạc hà | /mɪnt/ | /mɪnt/ | 🌿
root | rễ cây | /ruːt/ | /ruːt/ | 🥕
seed | hạt giống | /siːd/ | /siːd/ | 🌱
soil | đất trồng | /sɔɪl/ | /sɔɪl/ | 🪴
branch | cành cây | /bræntʃ/ | /brɑːntʃ/ | 🌿
bush | bụi cây | /bʊʃ/ | /bʊʃ/ | 🌳
petal | cánh hoa | /ˈpetəl/ | /ˈpetəl/ | 🌸
blossom | hoa nở | /ˈblɑːsəm/ | /ˈblɒsəm/ | 🌸
bouquet | bó hoa | /buˈkeɪ/ | /buˈkeɪ/ | 💐
daisy | hoa cúc | /ˈdeɪzi/ | /ˈdeɪzi/ | 🌼
lotus | hoa sen | /ˈloʊtəs/ | /ˈləʊtəs/ | 🪷
hibiscus | hoa dâm bụt | /haɪˈbɪskəs/ | /hɪˈbɪskəs/ | 🌺
cactus | xương rồng | /ˈkæktəs/ | /ˈkæktəs/ | 🌵
palm tree | cây cọ | /pɑːm triː/ | /pɑːm triː/ | 🌴
pine tree | cây thông | /paɪn triː/ | /paɪn triː/ | 🌲
bamboo | cây tre | /bæmˈbuː/ | /bæmˈbuː/ | 🎋
clover | cỏ ba lá | /ˈkloʊvɚ/ | /ˈkləʊvə/ | ☘️
maple leaf | lá phong | /ˈmeɪpəl liːf/ | /ˈmeɪpəl liːf/ | 🍁
wheat | lúa mì | /wiːt/ | /wiːt/ | 🌾
harvest | thu hoạch | /ˈhɑːrvɪst/ | /ˈhɑːvɪst/ | 🌾
flowerpot | chậu hoa | /ˈflaʊɚpɑːt/ | /ˈflaʊəpɒt/ | 🪴
gardener | người làm vườn | /ˈɡɑːrdənɚ/ | /ˈɡɑːdənə/ | 👩‍🌾
grow | lớn lên | /ɡroʊ/ | /ɡrəʊ/ | 🌱
dig | đào | /dɪɡ/ | /dɪɡ/ | ⛏️
pick | hái | /pɪk/ | /pɪk/ | 🧺
sour | chua | /ˈsaʊɚ/ | /ˈsaʊə/ | 🍋
bitter | đắng | /ˈbɪtɚ/ | /ˈbɪtə/ | 😖
spicy | cay | /ˈspaɪsi/ | /ˈspaɪsi/ | 🌶️
juicy | mọng nước | /ˈdʒuːsi/ | /ˈdʒuːsi/ | 🍊
ripe | chín | /raɪp/ | /raɪp/ | 🍌
rotten | thối | /ˈrɑːtən/ | /ˈrɒtən/ | 🤢
crunchy | giòn | /ˈkrʌntʃi/ | /ˈkrʌntʃi/ | 🥕
season | mùa | /ˈsiːzən/ | /ˈsiːzən/ | 🍂
sunlight | ánh nắng | /ˈsʌnlaɪt/ | /ˈsʌnlaɪt/ | ☀️
shade | bóng râm | /ʃeɪd/ | /ʃeɪd/ | ⛱️
caterpillar | sâu bướm | /ˈkætəpɪlɚ/ | /ˈkætəpɪlə/ | 🐛
beetle | bọ cánh cứng | /ˈbiːtəl/ | /ˈbiːtəl/ | 🪲
hedgehog | con nhím | /ˈhedʒhɑːɡ/ | /ˈhedʒhɒɡ/ | 🦔
fence | hàng rào | /fens/ | /fens/ | 🪵
wood | gỗ | /wʊd/ | /wʊd/ | 🪵
log | khúc gỗ | /lɔːɡ/ | /lɒɡ/ | 🪵
hay | cỏ khô | /heɪ/ | /heɪ/ | 🌾
drop | giọt nước | /drɑːp/ | /drɒp/ | 💧
puddle | vũng nước | /ˈpʌdəl/ | /ˈpʌdəl/ | 💦
wreath | vòng hoa | /riːθ/ | /riːθ/ | 💐
plum | quả mận | /plʌm/ | /plʌm/ | 🍑
raspberry | mâm xôi | /ˈræzberi/ | /ˈrɑːzbəri/ | 🍓
grapefruit | bưởi chùm | /ˈɡreɪpfruːt/ | /ˈɡreɪpfruːt/ | 🍊
lawn | bãi cỏ | /lɔːn/ | /lɔːn/ | 🏡
roof | mái nhà | /ruːf/ | /ruːf/ | 🏠
gate | cái cổng | /ɡeɪt/ | /ɡeɪt/ | 🚪
well | cái giếng | /wel/ | /wel/ | 🪣
barrel | cái thùng | /ˈbærəl/ | /ˈbærəl/ | 🛢️
honeycomb | tổ ong | /ˈhʌnikoʊm/ | /ˈhʌnikəʊm/ | 🐝
pepper | tiêu, ớt | /ˈpepɚ/ | /ˈpepə/ | 🫑
celery | cần tây | /ˈselɚi/ | /ˈseləri/ | 🥬
spinach | rau bina | /ˈspɪnɪtʃ/ | /ˈspɪnɪtʃ/ | 🥬
kale | cải xoăn | /keɪl/ | /keɪl/ | 🥬
nut | quả hạch | /nʌt/ | /nʌt/ | 🥜
almond | hạnh nhân | /ˈɑːmənd/ | /ˈɑːmənd/ | 🌰
berry | quả mọng | /ˈberi/ | /ˈberi/ | 🫐
bunch | chùm, bó | /bʌntʃ/ | /bʌntʃ/ | 🍇
peel | vỏ, bóc vỏ | /piːl/ | /piːl/ | 🍌
slice | lát, miếng | /slaɪs/ | /slaɪs/ | 🍉
half | một nửa | /hæf/ | /hɑːf/ | 🥝
whole | nguyên cả | /hoʊl/ | /həʊl/ | 🍎
pair | một đôi | /per/ | /peə/ | 🍒
dozen | một tá | /ˈdʌzən/ | /ˈdʌzən/ | 🥚
market | chợ | /ˈmɑːrkɪt/ | /ˈmɑːkɪt/ | ⛺
hose | vòi tưới | /hoʊz/ | /həʊz/ | 🚿
bloom | nở hoa | /bluːm/ | /bluːm/ | 🌷
weed | cỏ dại | /wiːd/ | /wiːd/ | 🌿
field | cánh đồng | /fiːld/ | /fiːld/ | 🌾
countryside | miền quê | /ˈkʌntrisaɪd/ | /ˈkʌntrisaɪd/ | 🏞️

# B1
## Wildlife | Động vật hoang dã
elephant | con voi | /ˈeləfənt/ | /ˈeləfənt/ | 🐘
giraffe | hươu cao cổ | /dʒəˈræf/ | /dʒəˈrɑːf/ | 🦒
penguin | chim cánh cụt | /ˈpeŋɡwɪn/ | /ˈpeŋɡwɪn/ | 🐧
dolphin | cá heo | /ˈdɑːlfɪn/ | /ˈdɒlfɪn/ | 🐬
turtle | con rùa | /ˈtɝːtəl/ | /ˈtɜːtəl/ | 🐢
butterfly | con bướm | /ˈbʌtɚflaɪ/ | /ˈbʌtəflaɪ/ | 🦋
shark | cá mập | /ʃɑːrk/ | /ʃɑːk/ | 🦈
spider | con nhện | /ˈspaɪdɚ/ | /ˈspaɪdə/ | 🕷️
gorilla | khỉ đột | /ɡəˈrɪlə/ | /ɡəˈrɪlə/ | 🦍
orangutan | đười ươi | /ɔːˈræŋətæn/ | /ɒˈræŋətæn/ | 🦧
leopard | báo hoa | /ˈlepɚd/ | /ˈlepəd/ | 🐆
sloth | con lười | /slɔːθ/ | /sləʊθ/ | 🦥
otter | rái cá | /ˈɑːtɚ/ | /ˈɒtə/ | 🦦
beaver | hải ly | /ˈbiːvɚ/ | /ˈbiːvə/ | 🦫
skunk | chồn hôi | /skʌŋk/ | /skʌŋk/ | 🦨
badger | con lửng | /ˈbædʒɚ/ | /ˈbædʒə/ | 🦡
raccoon | gấu mèo | /ræˈkuːn/ | /ræˈkuːn/ | 🦝
bison | bò rừng | /ˈbaɪsən/ | /ˈbaɪsən/ | 🦬
buffalo | con trâu | /ˈbʌfəloʊ/ | /ˈbʌfələʊ/ | 🐃
ox | bò kéo | /ɑːks/ | /ɒks/ | 🐂
moose | nai sừng tấm | /muːs/ | /muːs/ | 🫎
llama | lạc đà không bướu | /ˈlɑːmə/ | /ˈlɑːmə/ | 🦙
mammoth | voi ma mút | /ˈmæməθ/ | /ˈmæməθ/ | 🦣
dodo | chim dodo | /ˈdoʊdoʊ/ | /ˈdəʊdəʊ/ | 🦤
lobster | tôm hùm | /ˈlɑːbstɚ/ | /ˈlɒbstə/ | 🦞
squid | con mực | /skwɪd/ | /skwɪd/ | 🦑
jellyfish | con sứa | /ˈdʒelifɪʃ/ | /ˈdʒelifɪʃ/ | 🪼
coral | san hô | /ˈkɔːrəl/ | /ˈkɒrəl/ | 🪸
cricket | con dế | /ˈkrɪkɪt/ | /ˈkrɪkɪt/ | 🦗
cockroach | con gián | /ˈkɑːkroʊtʃ/ | /ˈkɒkrəʊtʃ/ | 🪳
scorpion | bọ cạp | /ˈskɔːrpiən/ | /ˈskɔːpiən/ | 🦂
lizard | thằn lằn | /ˈlɪzɚd/ | /ˈlɪzəd/ | 🦎
bat | con dơi | /bæt/ | /bæt/ | 🦇
dove | bồ câu trắng | /dʌv/ | /dʌv/ | 🕊️
crow | con quạ | /kroʊ/ | /krəʊ/ | 🐦‍⬛
rooster | gà trống | /ˈruːstɚ/ | /ˈruːstə/ | 🐓
ram | cừu đực | /ræm/ | /ræm/ | 🐏
boar | lợn rừng | /bɔːr/ | /bɔː/ | 🐗
hamster | chuột hamster | /ˈhæmstɚ/ | /ˈhæmstə/ | 🐹
pufferfish | cá nóc | /ˈpʌfɚfɪʃ/ | /ˈpʌfəfɪʃ/ | 🐡
oyster | con hàu | /ˈɔɪstɚ/ | /ˈɔɪstə/ | 🦪
polar bear | gấu trắng | /ˈpoʊlɚ ber/ | /ˈpəʊlə beə/ | 🐻‍❄️
poodle | chó xù | /ˈpuːdəl/ | /ˈpuːdəl/ | 🐩
rat | chuột cống | /ræt/ | /ræt/ | 🐀
pigeon | chim bồ câu | /ˈpɪdʒən/ | /ˈpɪdʒən/ | 🐦
tropical fish | cá nhiệt đới | /ˈtrɑːpɪkəl fɪʃ/ | /ˈtrɒpɪkəl fɪʃ/ | 🐠
cave | hang động | /keɪv/ | /keɪv/ | 🗿
ocean | đại dương | /ˈoʊʃən/ | /ˈəʊʃən/ | 🌊
swamp | đầm lầy | /swɑːmp/ | /swɒmp/ | 🐊
habitat | môi trường sống | /ˈhæbɪtæt/ | /ˈhæbɪtæt/ | 🏞️
den | hang thú | /den/ | /den/ | 🦊
hive | tổ ong mật | /haɪv/ | /haɪv/ | 🐝
predator | thú săn mồi | /ˈpredətɚ/ | /ˈpredətə/ | 🐅
prey | con mồi | /preɪ/ | /preɪ/ | 🐇
hunt | săn | /hʌnt/ | /hʌnt/ | 🐺
hunter | thợ săn | /ˈhʌntɚ/ | /ˈhʌntə/ | 🏹
herd | đàn (thú) | /hɝːd/ | /hɜːd/ | 🐃
flock | đàn (chim) | /flɑːk/ | /flɒk/ | 🐑
species | loài | /ˈspiːʃiːz/ | /ˈspiːʃiːz/ | 🧬
mammal | động vật có vú | /ˈmæməl/ | /ˈmæməl/ | 🐄
reptile | bò sát | /ˈreptaɪl/ | /ˈreptaɪl/ | 🦎
insect | côn trùng | /ˈɪnsekt/ | /ˈɪnsekt/ | 🐞
creature | sinh vật | /ˈkriːtʃɚ/ | /ˈkriːtʃə/ | 🐙
poison | chất độc | /ˈpɔɪzən/ | /ˈpɔɪzən/ | ☠️
poisonous | có độc | /ˈpɔɪzənəs/ | /ˈpɔɪzənəs/ | 🍄
sting | chích, đốt | /stɪŋ/ | /stɪŋ/ | 🦂
claw | móng vuốt | /klɔː/ | /klɔː/ | 🦅
horn | cái sừng | /hɔːrn/ | /hɔːn/ | 🦏
beak | mỏ chim | /biːk/ | /biːk/ | 🦜
fur | bộ lông thú | /fɝː/ | /fɜː/ | 🐻
stripe | vằn, sọc | /straɪp/ | /straɪp/ | 🦓
mane | cái bờm | /meɪn/ | /meɪn/ | 🦁
tusk | cái ngà | /tʌsk/ | /tʌsk/ | 🐘
antler | gạc hươu | /ˈæntlɚ/ | /ˈæntlə/ | 🦌
paw | bàn chân thú | /pɔː/ | /pɔː/ | 🐾
survive | sống sót | /sɚˈvaɪv/ | /səˈvaɪv/ | 🏕️
protect | bảo vệ | /prəˈtekt/ | /prəˈtekt/ | 🛡️
endangered | có nguy cơ tuyệt chủng | /enˈdeɪndʒɚd/ | /enˈdeɪndʒəd/ | 🐼
extinct | tuyệt chủng | /ɪkˈstɪŋkt/ | /ɪkˈstɪŋkt/ | 🦤
escape | trốn thoát | /ɪˈskeɪp/ | /ɪˈskeɪp/ | 🏃
attack | tấn công | /əˈtæk/ | /əˈtæk/ | 🦈
defend | phòng vệ | /dɪˈfend/ | /dɪˈfend/ | 🦔
dive | lặn | /daɪv/ | /daɪv/ | 🤿
roar | gầm | /rɔːr/ | /rɔː/ | 🦁
howl | hú | /haʊl/ | /haʊl/ | 🐺
bark | sủa | /bɑːrk/ | /bɑːk/ | 🐕
hatch | nở (trứng) | /hætʃ/ | /hætʃ/ | 🐣
track | dấu vết | /træk/ | /træk/ | 🐾
rescue | giải cứu | /ˈreskju/ | /ˈreskju/ | 🚁
release | thả ra | /rɪˈliːs/ | /rɪˈliːs/ | 🕊️
trap | cái bẫy | /træp/ | /træp/ | 🪤
safari | chuyến đi xem thú | /səˈfɑːri/ | /səˈfɑːri/ | 🚙
binoculars | ống nhòm | /bɪˈnɑːkjəlɚz/ | /bɪˈnɒkjʊləz/ | 🔭
national park | vườn quốc gia | /ˈnæʃənəl pɑːrk/ | /ˈnæʃənəl pɑːk/ | 🏞️
aquarium | thủy cung | /əˈkweriəm/ | /əˈkweəriəm/ | 🐠
vet | bác sĩ thú y | /vet/ | /vet/ | 🧑‍⚕️
nature | thiên nhiên | /ˈneɪtʃɚ/ | /ˈneɪtʃə/ | 🌿
environment | môi trường | /ɪnˈvaɪrənmənt/ | /ɪnˈvaɪrənmənt/ | 🌍
freedom | sự tự do | /ˈfriːdəm/ | /ˈfriːdəm/ | 🗽
chase | đuổi theo | /tʃeɪs/ | /tʃeɪs/ | 🐆
## Places | Địa điểm
castle | lâu đài | /ˈkæsəl/ | /ˈkɑːsəl/ | 🏰
bridge | cây cầu | /brɪdʒ/ | /brɪdʒ/ | 🌉
factory | nhà máy | /ˈfæktɚi/ | /ˈfæktəri/ | 🏭
hospital | bệnh viện | /ˈhɑːspɪtəl/ | /ˈhɒspɪtəl/ | 🏥
stadium | sân vận động | /ˈsteɪdiəm/ | /ˈsteɪdiəm/ | 🏟️
tent | cái lều | /tent/ | /tent/ | ⛺
fountain | đài phun nước | /ˈfaʊntən/ | /ˈfaʊntən/ | ⛲
island | hòn đảo | /ˈaɪlənd/ | /ˈaɪlənd/ | 🏝️
apartment | căn hộ | /əˈpɑːrtmənt/ | /əˈpɑːtmənt/ | 🏢
office | văn phòng | /ˈɔːfɪs/ | /ˈɒfɪs/ | 🏢
skyscraper | nhà chọc trời | /ˈskaɪskreɪpɚ/ | /ˈskaɪskreɪpə/ | 🏙️
tower | tòa tháp | /ˈtaʊɚ/ | /ˈtaʊə/ | 🗼
palace | cung điện | /ˈpælɪs/ | /ˈpælɪs/ | 🏰
temple | đền, chùa | /ˈtempəl/ | /ˈtempəl/ | 🛕
mosque | nhà thờ Hồi giáo | /mɑːsk/ | /mɒsk/ | 🕌
synagogue | giáo đường Do Thái | /ˈsɪnəɡɔːɡ/ | /ˈsɪnəɡɒɡ/ | 🕍
shrine | miếu thờ | /ʃraɪn/ | /ʃraɪn/ | ⛩️
university | đại học | /ˌjuːnɪˈvɝːsɪti/ | /ˌjuːnɪˈvɜːsɪti/ | 🎓
classroom | lớp học | /ˈklæsruːm/ | /ˈklɑːsruːm/ | 🏫
cafe | quán cà phê | /kæˈfeɪ/ | /ˈkæfeɪ/ | ☕
bakery | tiệm bánh | /ˈbeɪkɚi/ | /ˈbeɪkəri/ | 🥖
pharmacy | hiệu thuốc | /ˈfɑːrməsi/ | /ˈfɑːməsi/ | 💊
clinic | phòng khám | /ˈklɪnɪk/ | /ˈklɪnɪk/ | 🩺
department store | cửa hàng bách hóa | /dɪˈpɑːrtmənt stɔːr/ | /dɪˈpɑːtmənt stɔː/ | 🏬
mall | trung tâm mua sắm | /mɔːl/ | /mɔːl/ | 🛍️
convenience store | cửa hàng tiện lợi | /kənˈviːnjəns stɔːr/ | /kənˈviːnjəns stɔː/ | 🏪
bookstore | hiệu sách | /ˈbʊkstɔːr/ | /ˈbʊkstɔː/ | 📚
cash machine | máy rút tiền | /kæʃ məˈʃiːn/ | /kæʃ məˈʃiːn/ | 🏧
police station | đồn cảnh sát | /pəˈliːs ˈsteɪʃən/ | /pəˈliːs ˈsteɪʃən/ | 🚓
fire station | trạm cứu hỏa | /ˈfaɪɚ ˈsteɪʃən/ | /ˈfaɪə ˈsteɪʃən/ | 🚒
prison | nhà tù | /ˈprɪzən/ | /ˈprɪzən/ | ⛓️
court | tòa án | /kɔːrt/ | /kɔːt/ | ⚖️
embassy | đại sứ quán | /ˈembəsi/ | /ˈembəsi/ | 🏛️
resort | khu nghỉ dưỡng | /rɪˈzɔːrt/ | /rɪˈzɔːt/ | 🏖️
cottage | nhà nhỏ miền quê | /ˈkɑːtɪdʒ/ | /ˈkɒtɪdʒ/ | 🏡
hut | túp lều | /hʌt/ | /hʌt/ | 🛖
barn | nhà kho nông trại | /bɑːrn/ | /bɑːn/ | 🐄
warehouse | nhà kho | /ˈwerhaʊs/ | /ˈweəhaʊs/ | 📦
pier | cầu tàu | /pɪr/ | /pɪə/ | ⚓
coast | bờ biển | /koʊst/ | /kəʊst/ | 🏖️
bay | vịnh | /beɪ/ | /beɪ/ | ⛵
valley | thung lũng | /ˈvæli/ | /ˈvæli/ | 🏞️
cliff | vách đá | /klɪf/ | /klɪf/ | 🪨
waterfall | thác nước | /ˈwɔːtɚfɔːl/ | /ˈwɔːtəfɔːl/ | 💦
suburb | ngoại ô | /ˈsʌbɝːb/ | /ˈsʌbɜːb/ | 🏘️
capital | thủ đô | /ˈkæpɪtəl/ | /ˈkæpɪtəl/ | 🌆
downtown | trung tâm thành phố | /ˈdaʊntaʊn/ | /ˈdaʊntaʊn/ | 🌃
neighborhood | khu phố | /ˈneɪbɚhʊd/ | /ˈneɪbəhʊd/ | 🏘️
avenue | đại lộ | /ˈævənuː/ | /ˈævənjuː/ | 🌳
alley | con hẻm | /ˈæli/ | /ˈæli/ | 🐈‍⬛
entrance | lối vào | /ˈentrəns/ | /ˈentrəns/ | 🚪
exit | lối ra | /ˈeɡzɪt/ | /ˈeɡzɪt/ | 🚶
basement | tầng hầm | /ˈbeɪsmənt/ | /ˈbeɪsmənt/ | 🪜
balcony | ban công | /ˈbælkəni/ | /ˈbælkəni/ | 🪟
upstairs | trên lầu | /ʌpˈsterz/ | /ʌpˈsteəz/ | ⬆️
theater | nhà hát | /ˈθiːətɚ/ | /ˈθiːətə/ | 🎭
concert | buổi hòa nhạc | /ˈkɑːnsɚt/ | /ˈkɒnsət/ | 🎤
nightclub | hộp đêm | /ˈnaɪtklʌb/ | /ˈnaɪtklʌb/ | 🪩
bar | quán bar | /bɑːr/ | /bɑː/ | 🍸
casino | sòng bạc | /kəˈsiːnoʊ/ | /kəˈsiːnəʊ/ | 🎰
amusement park | công viên giải trí | /əˈmjuːzmənt pɑːrk/ | /əˈmjuːzmənt pɑːk/ | 🎡
roller coaster | tàu lượn siêu tốc | /ˈroʊlɚ ˈkoʊstɚ/ | /ˈrəʊlə ˈkəʊstə/ | 🎢
Ferris wheel | vòng đu quay | /ˈferɪs wiːl/ | /ˈferɪs wiːl/ | 🎡
carousel | vòng ngựa gỗ | /ˌkerəˈsel/ | /ˌkærəˈsel/ | 🎠
circus | rạp xiếc | /ˈsɝːkəs/ | /ˈsɜːkəs/ | 🎪
art gallery | phòng tranh | /ɑːrt ˈɡælɚi/ | /ɑːt ˈɡæləri/ | 🖼️
monument | tượng đài | /ˈmɑːnjumənt/ | /ˈmɒnjumənt/ | 🗽
statue | bức tượng | /ˈstætʃuː/ | /ˈstætʃuː/ | 🗿
ruins | tàn tích | /ˈruːɪnz/ | /ˈruːɪnz/ | 🏚️
cemetery | nghĩa trang | /ˈseməteri/ | /ˈsemətri/ | 🪦
border | biên giới | /ˈbɔːrdɚ/ | /ˈbɔːdə/ | 🛂
location | vị trí | /loʊˈkeɪʃən/ | /ləʊˈkeɪʃən/ | 📍
landmark | địa danh | /ˈlændmɑːrk/ | /ˈlændmɑːk/ | 🗼
crowd | đám đông | /kraʊd/ | /kraʊd/ | 👥
view | quang cảnh | /vjuː/ | /vjuː/ | 🌉
sunset | hoàng hôn | /ˈsʌnset/ | /ˈsʌnset/ | 🌇
campsite | khu cắm trại | /ˈkæmpsaɪt/ | /ˈkæmpsaɪt/ | 🏕️
golf course | sân gôn | /ɡɑːlf kɔːrs/ | /ɡɒlf kɔːs/ | ⛳
stage | sân khấu | /steɪdʒ/ | /steɪdʒ/ | 🎤
studio | phòng thu | /ˈstuːdioʊ/ | /ˈstjuːdiəʊ/ | 🎙️
salon | tiệm làm tóc | /səˈlɑːn/ | /ˈsælɒn/ | 💇
barbershop | tiệm cắt tóc nam | /ˈbɑːrbɚʃɑːp/ | /ˈbɑːbəʃɒp/ | 💈
hostel | nhà trọ | /ˈhɑːstəl/ | /ˈhɒstəl/ | 🛏️
hot spring | suối nước nóng | /hɑːt sprɪŋ/ | /hɒt sprɪŋ/ | ♨️
restroom | nhà vệ sinh | /ˈrestruːm/ | /ˈrestruːm/ | 🚻
waiting room | phòng chờ | /ˈweɪtɪŋ ruːm/ | /ˈweɪtɪŋ ruːm/ | 🪑
reception | quầy lễ tân | /rɪˈsepʃən/ | /rɪˈsepʃən/ | 🛎️
exhibition | triển lãm | /ˌeksɪˈbɪʃən/ | /ˌeksɪˈbɪʃən/ | 🖼️
continent | châu lục | /ˈkɑːntɪnənt/ | /ˈkɒntɪnənt/ | 🌏
country | đất nước | /ˈkʌntri/ | /ˈkʌntri/ | 🏳️
local | thuộc địa phương | /ˈloʊkəl/ | /ˈləʊkəl/ | 🏠
foreign | thuộc nước ngoài | /ˈfɔːrən/ | /ˈfɒrən/ | 🌐
crowded | đông đúc | /ˈkraʊdɪd/ | /ˈkraʊdɪd/ | 👨‍👩‍👧‍👦
peaceful | yên bình | /ˈpiːsfəl/ | /ˈpiːsfəl/ | 🕊️
abandoned | bị bỏ hoang | /əˈbændənd/ | /əˈbændənd/ | 🏚️
modern | hiện đại | /ˈmɑːdɚn/ | /ˈmɒdən/ | 🏙️
ancient | cổ xưa | /ˈeɪnʃənt/ | /ˈeɪnʃənt/ | 🏛️
famous | nổi tiếng | /ˈfeɪməs/ | /ˈfeɪməs/ | 🌟
museum | bảo tàng | /mjuˈziːəm/ | /mjuˈziːəm/ | 🏛️
kindergarten | trường mẫu giáo | /ˈkɪndɚɡɑːrtən/ | /ˈkɪndəɡɑːtən/ | 🎒
## Tools | Dụng cụ
hammer | cái búa | /ˈhæmɚ/ | /ˈhæmə/ | 🔨
scissors | cái kéo | /ˈsɪzɚz/ | /ˈsɪzəz/ | ✂️
ladder | cái thang | /ˈlædɚ/ | /ˈlædə/ | 🪜
bucket | cái xô | /ˈbʌkɪt/ | /ˈbʌkɪt/ | 🪣
candle | cây nến | /ˈkændəl/ | /ˈkændəl/ | 🕯️
needle | cây kim | /ˈniːdəl/ | /ˈniːdəl/ | 🪡
broom | cây chổi | /bruːm/ | /bruːm/ | 🧹
basket | cái giỏ | /ˈbæskɪt/ | /ˈbɑːskɪt/ | 🧺
wrench | cờ lê | /rentʃ/ | /rentʃ/ | 🔧
screwdriver | tua vít | /ˈskruːdraɪvɚ/ | /ˈskruːdraɪvə/ | 🪛
saw | cái cưa | /sɔː/ | /sɔː/ | 🪚
axe | cái rìu | /æks/ | /æks/ | 🪓
screw | đinh ốc | /skruː/ | /skruː/ | 🔩
gear | bánh răng | /ɡɪr/ | /ɡɪə/ | ⚙️
chain | dây xích | /tʃeɪn/ | /tʃeɪn/ | ⛓️
rope | dây thừng | /roʊp/ | /rəʊp/ | 🪢
hook | cái móc | /hʊk/ | /hʊk/ | 🪝
tape | băng dính | /teɪp/ | /teɪp/ | 📼
glue | keo dán | /ɡluː/ | /ɡluː/ | 🧴
ruler | thước kẻ | /ˈruːlɚ/ | /ˈruːlə/ | 📏
calculator | máy tính bỏ túi | /ˈkælkjəleɪtɚ/ | /ˈkælkjʊleɪtə/ | 🧮
paper clip | kẹp giấy | /ˈpeɪpɚ klɪp/ | /ˈpeɪpə klɪp/ | 📎
pushpin | đinh ghim | /ˈpʊʃpɪn/ | /ˈpʊʃpɪn/ | 📌
folder | bìa hồ sơ | /ˈfoʊldɚ/ | /ˈfəʊldə/ | 📁
notebook | quyển vở | /ˈnoʊtbʊk/ | /ˈnəʊtbʊk/ | 📓
envelope | phong bì | /ˈenvəloʊp/ | /ˈenvələʊp/ | ✉️
crayon | bút sáp | /ˈkreɪɑːn/ | /ˈkreɪɒn/ | 🖍️
paintbrush | cọ vẽ | /ˈpeɪntbrʌʃ/ | /ˈpeɪntbrʌʃ/ | 🖌️
paint | sơn, màu vẽ | /peɪnt/ | /peɪnt/ | 🎨
toolbox | hộp dụng cụ | /ˈtuːlbɔːks/ | /ˈtuːlbɒks/ | 🧰
flashlight | đèn pin | /ˈflæʃlaɪt/ | /ˈflæʃlaɪt/ | 🔦
lantern | đèn lồng | /ˈlæntɚn/ | /ˈlæntən/ | 🏮
match | que diêm | /mætʃ/ | /mætʃ/ | 🔥
pickaxe | cuốc chim | /ˈpɪkæks/ | /ˈpɪkæks/ | ⛏️
fire extinguisher | bình chữa cháy | /ˈfaɪɚ ɪkˈstɪŋɡwɪʃɚ/ | /ˈfaɪə ɪkˈstɪŋɡwɪʃə/ | 🧯
alarm | chuông báo động | /əˈlɑːrm/ | /əˈlɑːm/ | 🚨
lock | ổ khóa | /lɑːk/ | /lɒk/ | 🔒
padlock | khóa móc | /ˈpædlɑːk/ | /ˈpædlɒk/ | 🔓
keyboard | bàn phím | /ˈkiːbɔːrd/ | /ˈkiːbɔːd/ | ⌨️
computer mouse | chuột máy tính | /kəmˈpjuːtɚ maʊs/ | /kəmˈpjuːtə maʊs/ | 🖱️
printer | máy in | /ˈprɪntɚ/ | /ˈprɪntə/ | 🖨️
screen | màn hình | /skriːn/ | /skriːn/ | 🖥️
cable | dây cáp | /ˈkeɪbəl/ | /ˈkeɪbəl/ | 🔌
plug | phích cắm | /plʌɡ/ | /plʌɡ/ | 🔌
switch | công tắc | /swɪtʃ/ | /swɪtʃ/ | 🎚️
light bulb | bóng đèn | /laɪt bʌlb/ | /laɪt bʌlb/ | 💡
remote control | điều khiển từ xa | /rɪˈmoʊt kənˈtroʊl/ | /rɪˈməʊt kənˈtrəʊl/ | 📺
headphones | tai nghe | /ˈhedfoʊnz/ | /ˈhedfəʊnz/ | 🎧
microphone | micro | /ˈmaɪkrəfoʊn/ | /ˈmaɪkrəfəʊn/ | 🎤
speaker | cái loa | /ˈspiːkɚ/ | /ˈspiːkə/ | 🔊
lens | ống kính | /lenz/ | /lenz/ | 📷
film | cuộn phim | /fɪlm/ | /fɪlm/ | 🎞️
telephone | điện thoại bàn | /ˈtelɪfoʊn/ | /ˈtelɪfəʊn/ | ☎️
joystick | cần điều khiển | /ˈdʒɔɪstɪk/ | /ˈdʒɔɪstɪk/ | 🕹️
scale | cái cân | /skeɪl/ | /skeɪl/ | ⚖️
hourglass | đồng hồ cát | /ˈaʊɚɡlæs/ | /ˈaʊəɡlæs/ | ⌛
stopwatch | đồng hồ bấm giờ | /ˈstɑːpwɑːtʃ/ | /ˈstɒpwɒtʃ/ | ⏱️
timer | bộ hẹn giờ | /ˈtaɪmɚ/ | /ˈtaɪmə/ | ⏲️
alarm clock | đồng hồ báo thức | /əˈlɑːrm klɑːk/ | /əˈlɑːm klɒk/ | ⏰
abacus | bàn tính | /ˈæbəkəs/ | /ˈæbəkəs/ | 🧮
razor | dao cạo | /ˈreɪzɚ/ | /ˈreɪzə/ | 🪒
mop | cây lau nhà | /mɑːp/ | /mɒp/ | 🧹
plunger | cây thông bồn cầu | /ˈplʌndʒɚ/ | /ˈplʌndʒə/ | 🪠
tap | vòi nước | /tæp/ | /tæp/ | 🚰
jar | cái hũ | /dʒɑːr/ | /dʒɑː/ | 🫙
can | cái lon | /kæn/ | /kæn/ | 🥫
tray | cái khay | /treɪ/ | /treɪ/ | 🍱
kettle | ấm đun nước | /ˈketəl/ | /ˈketəl/ | 🫖
sword | thanh kiếm | /sɔːrd/ | /sɔːd/ | 🗡️
shield | cái khiên | /ʃiːld/ | /ʃiːld/ | 🛡️
arrow | mũi tên | /ˈæroʊ/ | /ˈærəʊ/ | 🏹
net | cái lưới | /net/ | /net/ | 🥅
safety pin | kim băng | /ˈseɪfti pɪn/ | /ˈseɪfti pɪn/ | 🧷
brick | viên gạch | /brɪk/ | /brɪk/ | 🧱
magnifying glass | kính lúp | /ˈmæɡnɪfaɪɪŋ ɡlæs/ | /ˈmæɡnɪfaɪɪŋ ɡlɑːs/ | 🔎
video camera | máy quay phim | /ˈvɪdioʊ ˈkæmrə/ | /ˈvɪdiəʊ ˈkæmrə/ | 📹
projector | máy chiếu | /prəˈdʒektɚ/ | /prəˈdʒektə/ | 📽️
antenna | ăng ten | /ænˈtenə/ | /ænˈtenə/ | 📡
clipboard | bảng kẹp giấy | /ˈklɪpbɔːrd/ | /ˈklɪpbɔːd/ | 📋
stamp | con tem | /stæmp/ | /stæmp/ | 📮
build | xây dựng | /bɪld/ | /bɪld/ | 🏗️
fix | sửa | /fɪks/ | /fɪks/ | 🔧
measure | đo | /ˈmeʒɚ/ | /ˈmeʒə/ | 📏
cut | cắt | /kʌt/ | /kʌt/ | ✂️
attach | đính kèm | /əˈtætʃ/ | /əˈtætʃ/ | 📎
hang | treo | /hæŋ/ | /hæŋ/ | 🖼️
press | ấn | /pres/ | /pres/ | 👇
twist | vặn | /twɪst/ | /twɪst/ | 🌀
sharpen | gọt, mài | /ˈʃɑːrpən/ | /ˈʃɑːpən/ | ✏️
sharp | sắc bén | /ʃɑːrp/ | /ʃɑːp/ | 🔪
useful | hữu ích | /ˈjuːsfəl/ | /ˈjuːsfəl/ | 👍
heavy | nặng | /ˈhevi/ | /ˈhevi/ | 🏋️
machine | máy móc | /məˈʃiːn/ | /məˈʃiːn/ | 🤖
equipment | thiết bị | /ɪˈkwɪpmənt/ | /ɪˈkwɪpmənt/ | 🧰
metal | kim loại | /ˈmetəl/ | /ˈmetəl/ | 🔩
plastic | nhựa | /ˈplæstɪk/ | /ˈplæstɪk/ | 🧴
instruction | hướng dẫn | /ɪnˈstrʌkʃən/ | /ɪnˈstrʌkʃən/ | 📖
shopping cart | xe đẩy hàng | /ˈʃɑːpɪŋ kɑːrt/ | /ˈʃɒpɪŋ kɑːt/ | 🛒
fishing rod | cần câu | /ˈfɪʃɪŋ rɑːd/ | /ˈfɪʃɪŋ rɒd/ | 🎣
bubble | bong bóng xà phòng | /ˈbʌbəl/ | /ˈbʌbəl/ | 🫧
## Feelings | Cảm xúc
angry | tức giận | /ˈæŋɡri/ | /ˈæŋɡri/ | 😠
sleepy | buồn ngủ | /ˈsliːpi/ | /ˈsliːpi/ | 😴
surprised | ngạc nhiên | /sɚˈpraɪzd/ | /səˈpraɪzd/ | 😲
worried | lo lắng | /ˈwɝːid/ | /ˈwʌrid/ | 😰
confused | bối rối | /kənˈfjuːzd/ | /kənˈfjuːzd/ | 😕
excited | hào hứng | /ɪkˈsaɪtɪd/ | /ɪkˈsaɪtɪd/ | 🤩
embarrassed | ngượng ngùng | /ɪmˈberəst/ | /ɪmˈbærəst/ | 😳
frightened | hoảng sợ | /ˈfraɪtənd/ | /ˈfraɪtənd/ | 😱
happy | vui vẻ | /ˈhæpi/ | /ˈhæpi/ | 😀
sad | buồn | /sæd/ | /sæd/ | 😢
bored | chán | /bɔːrd/ | /bɔːd/ | 😑
nervous | hồi hộp | /ˈnɝːvəs/ | /ˈnɜːvəs/ | 😬
proud | tự hào | /praʊd/ | /praʊd/ | 😤
shy | rụt rè | /ʃaɪ/ | /ʃaɪ/ | ☺️
jealous | ghen tị | /ˈdʒeləs/ | /ˈdʒeləs/ | 😒
lonely | cô đơn | /ˈloʊnli/ | /ˈləʊnli/ | 🥺
calm | bình tĩnh | /kɑːm/ | /kɑːm/ | 😌
relaxed | thư giãn | /rɪˈlækst/ | /rɪˈlækst/ | 🧘
scared | sợ hãi | /skerd/ | /skeəd/ | 😨
afraid | e sợ | /əˈfreɪd/ | /əˈfreɪd/ | 😧
annoyed | bực mình | /əˈnɔɪd/ | /əˈnɔɪd/ | 🙄
disappointed | thất vọng | /ˌdɪsəˈpɔɪntɪd/ | /ˌdɪsəˈpɔɪntɪd/ | 😞
shocked | sốc | /ʃɑːkt/ | /ʃɒkt/ | 🤯
amazed | kinh ngạc | /əˈmeɪzd/ | /əˈmeɪzd/ | 😮
curious | tò mò | /ˈkjʊriəs/ | /ˈkjʊəriəs/ | 🧐
confident | tự tin | /ˈkɑːnfɪdənt/ | /ˈkɒnfɪdənt/ | 😎
hopeful | đầy hy vọng | /ˈhoʊpfəl/ | /ˈhəʊpfəl/ | 🤞
grateful | biết ơn | /ˈɡreɪtfəl/ | /ˈɡreɪtfəl/ | 🙏
guilty | có lỗi | /ˈɡɪlti/ | /ˈɡɪlti/ | 😓
ashamed | xấu hổ | /əˈʃeɪmd/ | /əˈʃeɪmd/ | 🫣
stressed | căng thẳng | /strest/ | /strest/ | 😫
upset | buồn bực | /ʌpˈset/ | /ʌpˈset/ | 😟
cheerful | hớn hở | /ˈtʃɪrfəl/ | /ˈtʃɪəfəl/ | 😄
silly | ngớ ngẩn | /ˈsɪli/ | /ˈsɪli/ | 🤪
crazy | điên rồ | /ˈkreɪzi/ | /ˈkreɪzi/ | 😜
loving | yêu thương | /ˈlʌvɪŋ/ | /ˈlʌvɪŋ/ | 🥰
romantic | lãng mạn | /roʊˈmæntɪk/ | /rəʊˈmæntɪk/ | 🌹
disgusted | ghê tởm | /dɪsˈɡʌstɪd/ | /dɪsˈɡʌstɪd/ | 🤮
dizzy | chóng mặt | /ˈdɪzi/ | /ˈdɪzi/ | 😵‍💫
freezing | lạnh cóng | /ˈfriːzɪŋ/ | /ˈfriːzɪŋ/ | 🥶
satisfied | hài lòng | /ˈsætɪsfaɪd/ | /ˈsætɪsfaɪd/ | 😊
delighted | vui sướng | /dɪˈlaɪtɪd/ | /dɪˈlaɪtɪd/ | 😁
impatient | thiếu kiên nhẫn | /ɪmˈpeɪʃənt/ | /ɪmˈpeɪʃənt/ | ⌛
polite | lịch sự | /pəˈlaɪt/ | /pəˈlaɪt/ | 🙇
rude | thô lỗ | /ruːd/ | /ruːd/ | 🤬
kind | tốt bụng | /kaɪnd/ | /kaɪnd/ | 😇
mean | xấu tính | /miːn/ | /miːn/ | 😈
honest | trung thực | /ˈɑːnɪst/ | /ˈɒnɪst/ | 🤝
brave | dũng cảm | /breɪv/ | /breɪv/ | 🦸
lazy | lười biếng | /ˈleɪzi/ | /ˈleɪzi/ | 🦥
serious | nghiêm túc | /ˈsɪriəs/ | /ˈsɪəriəs/ | 😐
gentle | dịu dàng | /ˈdʒentəl/ | /ˈdʒentəl/ | 🐑
generous | hào phóng | /ˈdʒenɚəs/ | /ˈdʒenərəs/ | 🎁
selfish | ích kỷ | /ˈselfɪʃ/ | /ˈselfɪʃ/ | 🤑
sensitive | nhạy cảm | /ˈsensɪtɪv/ | /ˈsensɪtɪv/ | 🥹
stubborn | bướng bỉnh | /ˈstʌbɚn/ | /ˈstʌbən/ | 🫏
foolish | khờ dại | /ˈfuːlɪʃ/ | /ˈfuːlɪʃ/ | 🤡
creative | sáng tạo | /kriˈeɪtɪv/ | /kriˈeɪtɪv/ | 🎨
careful | cẩn thận | /ˈkerfəl/ | /ˈkeəfəl/ | ⚠️
careless | bất cẩn | /ˈkerləs/ | /ˈkeələs/ | 🤦
helpful | hay giúp đỡ | /ˈhelpfəl/ | /ˈhelpfəl/ | 💁
lucky | may mắn | /ˈlʌki/ | /ˈlʌki/ | 🍀
alive | còn sống | /əˈlaɪv/ | /əˈlaɪv/ | 💓
love | tình yêu | /lʌv/ | /lʌv/ | ❤️
hate | ghét | /heɪt/ | /heɪt/ | 💢
hope | hy vọng | /hoʊp/ | /həʊp/ | 🌈
fear | nỗi sợ | /fɪr/ | /fɪə/ | 👻
joy | niềm vui | /dʒɔɪ/ | /dʒɔɪ/ | 🥳
anger | cơn giận | /ˈæŋɡɚ/ | /ˈæŋɡə/ | 💢
sadness | nỗi buồn | /ˈsædnəs/ | /ˈsædnəs/ | 💧
happiness | hạnh phúc | /ˈhæpinəs/ | /ˈhæpinəs/ | 😃
trust | tin tưởng | /trʌst/ | /trʌst/ | 🤝
respect | tôn trọng | /rɪˈspekt/ | /rɪˈspekt/ | 🫡
courage | lòng can đảm | /ˈkɝːɪdʒ/ | /ˈkʌrɪdʒ/ | 🦁
memory | ký ức | /ˈmemɚi/ | /ˈmeməri/ | 📸
wish | điều ước | /wɪʃ/ | /wɪʃ/ | 🌠
mood | tâm trạng | /muːd/ | /muːd/ | 🎭
friendship | tình bạn | /ˈfrendʃɪp/ | /ˈfrendʃɪp/ | 👭
secret | bí mật | /ˈsiːkrɪt/ | /ˈsiːkrɪt/ | 🤐
promise | lời hứa | /ˈprɑːmɪs/ | /ˈprɒmɪs/ | 🤙
miss | nhớ | /mɪs/ | /mɪs/ | 💌
enjoy | tận hưởng | /enˈdʒɔɪ/ | /enˈdʒɔɪ/ | 😋
forgive | tha thứ | /fɚˈɡɪv/ | /fəˈɡɪv/ | 🕊️
complain | than phiền | /kəmˈpleɪn/ | /kəmˈpleɪn/ | 😩
argue | tranh cãi | /ˈɑːrɡju/ | /ˈɑːɡju/ | 🗯️
scream | gào thét | /skriːm/ | /skriːm/ | 😱
blush | đỏ mặt | /blʌʃ/ | /blʌʃ/ | 😳
celebrate | ăn mừng | /ˈseləbreɪt/ | /ˈseləbreɪt/ | 🎉
congratulate | chúc mừng | /kənˈɡrætʃəleɪt/ | /kənˈɡrætʃəleɪt/ | 💐
encourage | khích lệ | /enˈkɝːɪdʒ/ | /enˈkʌrɪdʒ/ | 📣
regret | hối tiếc | /rɪˈɡret/ | /rɪˈɡret/ | 😔
tease | trêu chọc | /tiːz/ | /tiːz/ | 😝
pray | cầu nguyện | /preɪ/ | /preɪ/ | 🛐
unhappy | không vui | /ʌnˈhæpi/ | /ʌnˈhæpi/ | ☹️
normal | bình thường | /ˈnɔːrməl/ | /ˈnɔːməl/ | 🙂
speechless | cạn lời | /ˈspiːtʃləs/ | /ˈspiːtʃləs/ | 😶
sigh | thở dài | /saɪ/ | /saɪ/ | 😮‍💨
frown | cau mày | /fraʊn/ | /fraʊn/ | 🙁
agree | đồng ý | /əˈɡriː/ | /əˈɡriː/ | 👍
disagree | không đồng ý | /ˌdɪsəˈɡriː/ | /ˌdɪsəˈɡriː/ | 👎

# B2
## Science | Khoa học
microscope | kính hiển vi | /ˈmaɪkrəskoʊp/ | /ˈmaɪkrəskəʊp/ | 🔬
telescope | kính thiên văn | /ˈtelɪskoʊp/ | /ˈtelɪskəʊp/ | 🔭
satellite | vệ tinh | /ˈsætəlaɪt/ | /ˈsætəlaɪt/ | 🛰️
magnet | nam châm | /ˈmæɡnət/ | /ˈmæɡnət/ | 🧲
battery | pin | /ˈbætɚi/ | /ˈbætəri/ | 🔋
thermometer | nhiệt kế | /θɚˈmɑːmɪtɚ/ | /θəˈmɒmɪtə/ | 🌡️
bacteria | vi khuẩn | /bækˈtɪriə/ | /bækˈtɪəriə/ | 🦠
experiment | thí nghiệm | /ɪkˈsperɪmənt/ | /ɪkˈsperɪmənt/ | 🧪
laboratory | phòng thí nghiệm | /ˈlæbrətɔːri/ | /ləˈbɒrətəri/ | 🥼
scientist | nhà khoa học | /ˈsaɪəntɪst/ | /ˈsaɪəntɪst/ | 🧑‍🔬
chemistry | hóa học | /ˈkemɪstri/ | /ˈkemɪstri/ | ⚗️
physics | vật lý | /ˈfɪzɪks/ | /ˈfɪzɪks/ | 🧲
biology | sinh học | /baɪˈɑːlədʒi/ | /baɪˈɒlədʒi/ | 🧫
astronomy | thiên văn học | /əˈstrɑːnəmi/ | /əˈstrɒnəmi/ | 🔭
mathematics | toán học | /ˌmæθɪˈmætɪks/ | /ˌmæθɪˈmætɪks/ | ➗
test tube | ống nghiệm | /test tuːb/ | /test tjuːb/ | 🧪
atom | nguyên tử | /ˈætəm/ | /ˈætəm/ | ⚛️
cell | tế bào | /sel/ | /sel/ | 🧫
virus | vi rút | /ˈvaɪrəs/ | /ˈvaɪrəs/ | 🦠
gravity | trọng lực | /ˈɡrævɪti/ | /ˈɡrævɪti/ | 🍎
energy | năng lượng | /ˈenɚdʒi/ | /ˈenədʒi/ | 🔋
electricity | điện | /ɪˌlekˈtrɪsɪti/ | /ɪˌlekˈtrɪsɪti/ | ⚡
radiation | bức xạ | /ˌreɪdiˈeɪʃən/ | /ˌreɪdiˈeɪʃən/ | ☢️
nuclear | hạt nhân | /ˈnuːkliɚ/ | /ˈnjuːkliə/ | ☢️
laser | tia laze | /ˈleɪzɚ/ | /ˈleɪzə/ | 🔦
circuit | mạch điện | /ˈsɝːkɪt/ | /ˈsɜːkɪt/ | 🔌
artificial intelligence | trí tuệ nhân tạo | /ˌɑːrtɪˈfɪʃəl ɪnˈtelɪdʒəns/ | /ˌɑːtɪˈfɪʃəl ɪnˈtelɪdʒəns/ | 🤖
algorithm | thuật toán | /ˈælɡɚɪðəm/ | /ˈælɡərɪðəm/ | 🔢
software | phần mềm | /ˈsɔːftwer/ | /ˈsɒftweə/ | 💿
hardware | phần cứng | /ˈhɑːrdwer/ | /ˈhɑːdweə/ | 🖥️
data | dữ liệu | /ˈdeɪtə/ | /ˈdeɪtə/ | 💾
database | cơ sở dữ liệu | /ˈdeɪtəbeɪs/ | /ˈdeɪtəbeɪs/ | 🗄️
network | mạng lưới | /ˈnetwɝːk/ | /ˈnetwɜːk/ | 🌐
frequency | tần số | /ˈfriːkwənsi/ | /ˈfriːkwənsi/ | 📻
sensor | cảm biến | /ˈsensɚ/ | /ˈsensə/ | 📟
spacecraft | tàu vũ trụ | /ˈspeɪskræft/ | /ˈspeɪskrɑːft/ | 🚀
astronaut | phi hành gia | /ˈæstrənɔːt/ | /ˈæstrənɔːt/ | 🧑‍🚀
orbit | quỹ đạo | /ˈɔːrbɪt/ | /ˈɔːbɪt/ | 🪐
planet | hành tinh | /ˈplænɪt/ | /ˈplænɪt/ | 🪐
galaxy | thiên hà | /ˈɡæləksi/ | /ˈɡæləksi/ | 🌌
space station | trạm vũ trụ | /speɪs ˈsteɪʃən/ | /speɪs ˈsteɪʃən/ | 🛰️
alien | người ngoài hành tinh | /ˈeɪliən/ | /ˈeɪliən/ | 👽
launch | phóng | /lɔːntʃ/ | /lɔːntʃ/ | 🚀
universe | vũ trụ | /ˈjuːnɪvɝːs/ | /ˈjuːnɪvɜːs/ | 🌌
theory | lý thuyết | /ˈθɪri/ | /ˈθɪəri/ | 📚
formula | công thức | /ˈfɔːrmjələ/ | /ˈfɔːmjʊlə/ | 🧮
equation | phương trình | /ɪˈkweɪʒən/ | /ɪˈkweɪʒən/ | 🟰
calculation | phép tính | /ˌkælkjəˈleɪʃən/ | /ˌkælkjəˈleɪʃən/ | 🧮
measurement | sự đo lường | /ˈmeʒɚmənt/ | /ˈmeʒəmənt/ | 📐
temperature | nhiệt độ | /ˈtemprətʃɚ/ | /ˈtemprətʃə/ | 🌡️
pressure | áp suất | /ˈpreʃɚ/ | /ˈpreʃə/ | 🗜️
volume | thể tích | /ˈvɑːljum/ | /ˈvɒljum/ | 🧊
acid | axit | /ˈæsɪd/ | /ˈæsɪd/ | ⚗️
oxygen | khí oxy | /ˈɑːksɪdʒən/ | /ˈɒksɪdʒən/ | 🫧
carbon | cacbon | /ˈkɑːrbən/ | /ˈkɑːbən/ | 💎
liquid | chất lỏng | /ˈlɪkwɪd/ | /ˈlɪkwɪd/ | 💧
solid | chất rắn | /ˈsɑːlɪd/ | /ˈsɒlɪd/ | 🧱
crystal | tinh thể | /ˈkrɪstəl/ | /ˈkrɪstəl/ | 💎
mineral | khoáng chất | /ˈmɪnɚəl/ | /ˈmɪnərəl/ | 🪨
iron | sắt | /ˈaɪɚn/ | /ˈaɪən/ | 🔩
fossil | hóa thạch | /ˈfɑːsəl/ | /ˈfɒsəl/ | 🦴
evolution | sự tiến hóa | /ˌevəˈluːʃən/ | /ˌiːvəˈluːʃən/ | 🐒
sample | mẫu thử | /ˈsæmpəl/ | /ˈsɑːmpəl/ | 🩸
observation | sự quan sát | /ˌɑːbzɚˈveɪʃən/ | /ˌɒbzəˈveɪʃən/ | 👁️
discovery | sự khám phá | /dɪˈskʌvɚi/ | /dɪˈskʌvəri/ | 🔎
invention | phát minh | /ɪnˈvenʃən/ | /ɪnˈvenʃən/ | 💡
innovation | sự đổi mới | /ˌɪnəˈveɪʃən/ | /ˌɪnəˈveɪʃən/ | ✨
technology | công nghệ | /tekˈnɑːlədʒi/ | /tekˈnɒlədʒi/ | 📱
research | nghiên cứu | /ˈriːsɝːtʃ/ | /rɪˈsɜːtʃ/ | 📖
analysis | sự phân tích | /əˈnæləsɪs/ | /əˈnæləsɪs/ | 📊
evidence | bằng chứng | /ˈevɪdəns/ | /ˈevɪdəns/ | 🔍
conclusion | kết luận | /kənˈkluːʒən/ | /kənˈkluːʒən/ | 🏁
statistics | số liệu thống kê | /stəˈtɪstɪks/ | /stəˈtɪstɪks/ | 📊
graph | đồ thị | /ɡræf/ | /ɡrɑːf/ | 📈
survey | cuộc khảo sát | /ˈsɝːveɪ/ | /ˈsɜːveɪ/ | 📋
percentage | tỷ lệ phần trăm | /pɚˈsentɪdʒ/ | /pəˈsentɪdʒ/ | 💯
solar panel | tấm pin mặt trời | /ˈsoʊlɚ ˈpænəl/ | /ˈsəʊlə ˈpænəl/ | ☀️
engineer | kỹ sư | /ˌendʒɪˈnɪr/ | /ˌendʒɪˈnɪə/ | 👷
inventor | nhà phát minh | /ɪnˈventɚ/ | /ɪnˈventə/ | 👨‍🔬
breakthrough | bước đột phá | /ˈbreɪkθruː/ | /ˈbreɪkθruː/ | 🏆
ecosystem | hệ sinh thái | /ˈiːkoʊsɪstəm/ | /ˈiːkəʊsɪstəm/ | 🐸
explosion | vụ nổ | /ɪkˈsploʊʒən/ | /ɪkˈspləʊʒən/ | 💥
reaction | phản ứng | /rɪˈækʃən/ | /rɪˈækʃən/ | 🧪
friction | lực ma sát | /ˈfrɪkʃən/ | /ˈfrɪkʃən/ | 🔥
motion | chuyển động | /ˈmoʊʃən/ | /ˈməʊʃən/ | 🏃
velocity | vận tốc | /vəˈlɑːsɪti/ | /vəˈlɒsɪti/ | 💨
digital | kỹ thuật số | /ˈdɪdʒɪtəl/ | /ˈdɪdʒɪtəl/ | ⌚
programming | lập trình | /ˈproʊɡræmɪŋ/ | /ˈprəʊɡræmɪŋ/ | 🧑‍💻
download | tải xuống | /ˈdaʊnloʊd/ | /ˈdaʊnləʊd/ | 📥
upload | tải lên | /ˈʌploʊd/ | /ˈʌpləʊd/ | 📤
password | mật khẩu | /ˈpæswɝːd/ | /ˈpæswɜːd/ | 🔐
website | trang web | /ˈwebsaɪt/ | /ˈwebsaɪt/ | 🌐
device | thiết bị điện tử | /dɪˈvaɪs/ | /dɪˈvaɪs/ | 📱
symbol | ký hiệu | /ˈsɪmbəl/ | /ˈsɪmbəl/ | 🔣
infinity | vô cực | /ɪnˈfɪnɪti/ | /ɪnˈfɪnɪti/ | ♾️
triangle | tam giác | /ˈtraɪæŋɡəl/ | /ˈtraɪæŋɡəl/ | 🔺
circle | hình tròn | /ˈsɝːkəl/ | /ˈsɜːkəl/ | ⭕
dissolve | hòa tan | /dɪˈzɑːlv/ | /dɪˈzɒlv/ | 🧂
evaporate | bay hơi | /ɪˈvæpɚeɪt/ | /ɪˈvæpəreɪt/ | ♨️
solution | dung dịch, giải pháp | /səˈluːʃən/ | /səˈluːʃən/ | 🧪
## Wild weather | Thiên nhiên dữ dội
volcano | núi lửa | /vɑːlˈkeɪnoʊ/ | /vɒlˈkeɪnəʊ/ | 🌋
tornado | vòi rồng | /tɔːrˈneɪdoʊ/ | /tɔːˈneɪdəʊ/ | 🌪️
lightning | tia chớp | /ˈlaɪtnɪŋ/ | /ˈlaɪtnɪŋ/ | ⚡
desert | sa mạc | /ˈdezɚt/ | /ˈdezət/ | 🏜️
comet | sao chổi | /ˈkɑːmɪt/ | /ˈkɒmɪt/ | ☄️
fog | sương mù | /fɑːɡ/ | /fɒɡ/ | 🌫️
horizon | đường chân trời | /həˈraɪzən/ | /həˈraɪzən/ | 🌅
breeze | làn gió nhẹ | /briːz/ | /briːz/ | 🍃
hurricane | bão lớn | /ˈhɝːɪkeɪn/ | /ˈhʌrɪkeɪn/ | 🌀
typhoon | bão nhiệt đới | /taɪˈfuːn/ | /taɪˈfuːn/ | 🌀
thunder | sấm | /ˈθʌndɚ/ | /ˈθʌndə/ | 🌩️
thunderstorm | cơn dông | /ˈθʌndɚstɔːrm/ | /ˈθʌndəstɔːm/ | ⛈️
blizzard | bão tuyết | /ˈblɪzɚd/ | /ˈblɪzəd/ | 🌨️
avalanche | tuyết lở | /ˈævəlæntʃ/ | /ˈævəlɑːntʃ/ | 🏔️
earthquake | động đất | /ˈɝːθkweɪk/ | /ˈɜːθkweɪk/ | 🏚️
tsunami | sóng thần | /tsuˈnɑːmi/ | /tsuˈnɑːmi/ | 🌊
flood | lũ lụt | /flʌd/ | /flʌd/ | 🌊
drought | hạn hán | /draʊt/ | /draʊt/ | 🏜️
landslide | lở đất | /ˈlændslaɪd/ | /ˈlændslaɪd/ | ⛰️
wildfire | cháy rừng | /ˈwaɪldfaɪɚ/ | /ˈwaɪldfaɪə/ | 🔥
heatwave | đợt nắng nóng | /ˈhiːtweɪv/ | /ˈhiːtweɪv/ | 🥵
hail | mưa đá | /heɪl/ | /heɪl/ | 🧊
frost | sương giá | /frɔːst/ | /frɒst/ | ❄️
drizzle | mưa phùn | /ˈdrɪzəl/ | /ˈdrɪzəl/ | 🌦️
downpour | mưa như trút | /ˈdaʊnpɔːr/ | /ˈdaʊnpɔː/ | 🌧️
mist | sương mỏng | /mɪst/ | /mɪst/ | 🌫️
humidity | độ ẩm | /hjuˈmɪdɪti/ | /hjuˈmɪdɪti/ | 💦
forecast | dự báo | /ˈfɔːrkæst/ | /ˈfɔːkɑːst/ | 📡
climate | khí hậu | /ˈklaɪmət/ | /ˈklaɪmət/ | 🌍
glacier | sông băng | /ˈɡleɪʃɚ/ | /ˈɡleɪʃə/ | 🏔️
iceberg | tảng băng trôi | /ˈaɪsbɝːɡ/ | /ˈaɪsbɜːɡ/ | 🧊
lava | dung nham | /ˈlɑːvə/ | /ˈlɑːvə/ | 🌋
eruption | sự phun trào | /ɪˈrʌpʃən/ | /ɪˈrʌpʃən/ | 🌋
crater | miệng hố | /ˈkreɪtɚ/ | /ˈkreɪtə/ | 🌕
ash | tro | /æʃ/ | /æʃ/ | 🚬
smoke | khói | /smoʊk/ | /sməʊk/ | 🚬
dust | bụi | /dʌst/ | /dʌst/ | 💨
sandstorm | bão cát | /ˈsændstɔːrm/ | /ˈsændstɔːm/ | 🏜️
oasis | ốc đảo | /oʊˈeɪsɪs/ | /əʊˈeɪsɪs/ | 🌴
canyon | hẻm núi | /ˈkænjən/ | /ˈkænjən/ | 🏞️
peak | đỉnh núi | /piːk/ | /piːk/ | 🏔️
summit | đỉnh cao nhất | /ˈsʌmɪt/ | /ˈsʌmɪt/ | 🗻
slope | con dốc | /sloʊp/ | /sləʊp/ | ⛷️
plain | đồng bằng | /pleɪn/ | /pleɪn/ | 🌾
peninsula | bán đảo | /pəˈnɪnsələ/ | /pəˈnɪnsjələ/ | 🏝️
lagoon | đầm phá | /ləˈɡuːn/ | /ləˈɡuːn/ | 🏖️
coral reef | rạn san hô | /ˈkɔːrəl riːf/ | /ˈkɒrəl riːf/ | 🪸
tide | thủy triều | /taɪd/ | /taɪd/ | 🌙
current | dòng chảy | /ˈkɝːənt/ | /ˈkʌrənt/ | 🌊
whirlpool | xoáy nước | /ˈwɝːlpuːl/ | /ˈwɜːlpuːl/ | 🌀
stream | con suối | /striːm/ | /striːm/ | 💧
rainforest | rừng mưa | /ˈraɪnfɔːrɪst/ | /ˈraɪnfɒrɪst/ | 🌳
meadow | đồng cỏ | /ˈmedoʊ/ | /ˈmedəʊ/ | 🌼
wilderness | vùng hoang vu | /ˈwɪldɚnəs/ | /ˈwɪldənəs/ | 🐺
shelter | nơi trú ẩn | /ˈʃeltɚ/ | /ˈʃeltə/ | ⛺
emergency | tình huống khẩn cấp | /ɪˈmɝːdʒənsi/ | /ɪˈmɜːdʒənsi/ | 🚨
disaster | thảm họa | /dɪˈzæstɚ/ | /dɪˈzɑːstə/ | 🌪️
destruction | sự tàn phá | /dɪˈstrʌkʃən/ | /dɪˈstrʌkʃən/ | 🏚️
damage | thiệt hại | /ˈdæmɪdʒ/ | /ˈdæmɪdʒ/ | 💔
victim | nạn nhân | /ˈvɪktɪm/ | /ˈvɪktɪm/ | 🤕
survivor | người sống sót | /sɚˈvaɪvɚ/ | /səˈvaɪvə/ | 🛟
warning | lời cảnh báo | /ˈwɔːrnɪŋ/ | /ˈwɔːnɪŋ/ | ⚠️
siren | còi báo động | /ˈsaɪrən/ | /ˈsaɪrən/ | 🚨
collapse | sụp đổ | /kəˈlæps/ | /kəˈlæps/ | 🏚️
risk | rủi ro | /rɪsk/ | /rɪsk/ | 🎲
catastrophe | đại họa | /kəˈtæstrəfi/ | /kəˈtæstrəfi/ | ☄️
pollution | ô nhiễm | /pəˈluːʃən/ | /pəˈluːʃən/ | 🏭
sunburn | cháy nắng | /ˈsʌnbɝːn/ | /ˈsʌnbɜːn/ | 🥵
overcast | u ám | /ˈoʊvɚkæst/ | /ˌəʊvəˈkɑːst/ | ☁️
gust | cơn gió mạnh | /ɡʌst/ | /ɡʌst/ | 💨
dawn | bình minh | /dɔːn/ | /dɔːn/ | 🌅
dusk | chạng vạng | /dʌsk/ | /dʌsk/ | 🌆
moonlight | ánh trăng | /ˈmuːnlaɪt/ | /ˈmuːnlaɪt/ | 🌝
atmosphere | bầu khí quyển | /ˈætməsfɪr/ | /ˈætməsfɪə/ | 🌏
global warming | sự nóng lên toàn cầu | /ˈɡloʊbəl ˈwɔːrmɪŋ/ | /ˈɡləʊbəl ˈwɔːmɪŋ/ | 🌡️
extreme | khắc nghiệt | /ekˈstriːm/ | /ekˈstriːm/ | 🥶
severe | nghiêm trọng | /sɪˈvɪr/ | /sɪˈvɪə/ | ⛈️
powerful | mạnh mẽ | /ˈpaʊɚfəl/ | /ˈpaʊəfəl/ | 💪
unpredictable | khó lường | /ˌʌnprɪˈdɪktəbəl/ | /ˌʌnprɪˈdɪktəbəl/ | 🎲
icy | đóng băng | /ˈaɪsi/ | /ˈaɪsi/ | 🧊
snowfall | lượng tuyết rơi | /ˈsnoʊfɔːl/ | /ˈsnəʊfɔːl/ | ☃️
raindrop | hạt mưa | /ˈreɪndrɑːp/ | /ˈreɪndrɒp/ | 💧
meteor | sao băng | /ˈmiːtiɚ/ | /ˈmiːtiə/ | 🌠
full moon | trăng tròn | /fʊl muːn/ | /fʊl muːn/ | 🌕
crescent | trăng lưỡi liềm | /ˈkresənt/ | /ˈkresənt/ | 🌙
partly cloudy | có mây vài nơi | /ˈpɑːrtli ˈklaʊdi/ | /ˈpɑːtli ˈklaʊdi/ | ⛅
chilly | se lạnh | /ˈtʃɪli/ | /ˈtʃɪli/ | 🧣
scorching | nóng như thiêu | /ˈskɔːrtʃɪŋ/ | /ˈskɔːtʃɪŋ/ | ☀️
breezy | gió hiu hiu | /ˈbriːzi/ | /ˈbriːzi/ | 🎐
stormy | giông bão | /ˈstɔːrmi/ | /ˈstɔːmi/ | 🌩️
melt | tan chảy | /melt/ | /melt/ | 🫠
freeze | đóng băng lại | /friːz/ | /friːz/ | ❄️
evacuate | sơ tán | /ɪˈvækjueɪt/ | /ɪˈvækjueɪt/ | 🏃
flood barrier | đê chắn lũ | /flʌd ˈbæriɚ/ | /flʌd ˈbæriə/ | 🧱
sandbag | bao cát | /ˈsændbæɡ/ | /ˈsændbæɡ/ | 👝
floating | trôi nổi | /ˈfloʊtɪŋ/ | /ˈfləʊtɪŋ/ | 🛟
coastal | ven biển | /ˈkoʊstəl/ | /ˈkəʊstəl/ | 🐚
hemisphere | bán cầu | /ˈhemɪsfɪr/ | /ˈhemɪsfɪə/ | 🌎
equator | đường xích đạo | /ɪˈkweɪtɚ/ | /ɪˈkweɪtə/ | 🌐
snowstorm | cơn bão tuyết | /ˈsnoʊstɔːrm/ | /ˈsnəʊstɔːm/ | ❄️
## Work | Công việc
receipt | hóa đơn, biên lai | /rɪˈsiːt/ | /rɪˈsiːt/ | 🧾
briefcase | cặp công sở | /ˈbriːfkeɪs/ | /ˈbriːfkeɪs/ | 💼
agreement | sự thỏa thuận | /əˈɡriːmənt/ | /əˈɡriːmənt/ | 🤝
achievement | thành tựu | /əˈtʃiːvmənt/ | /əˈtʃiːvmənt/ | 🏆
schedule | lịch trình | /ˈskedʒuːl/ | /ˈʃedʒuːl/ | 📅
growth | sự tăng trưởng | /ɡroʊθ/ | /ɡrəʊθ/ | 📈
decline | sự sụt giảm | /dɪˈklaɪn/ | /dɪˈklaɪn/ | 📉
target | mục tiêu | /ˈtɑːrɡɪt/ | /ˈtɑːɡɪt/ | 🎯
employer | người chủ thuê | /emˈplɔɪɚ/ | /emˈplɔɪə/ | 🤵
employee | nhân viên | /emˈplɔɪi/ | /emˈplɔɪi/ | 🧑‍💼
colleague | đồng nghiệp | /ˈkɑːliɡ/ | /ˈkɒliɡ/ | 👥
manager | quản lý | /ˈmænɪdʒɚ/ | /ˈmænɪdʒə/ | 👨‍💼
boss | sếp | /bɑːs/ | /bɒs/ | 😎
secretary | thư ký | /ˈsekrəteri/ | /ˈsekrətri/ | 👩‍💼
accountant | kế toán viên | /əˈkaʊntənt/ | /əˈkaʊntənt/ | 🧮
lawyer | luật sư | /ˈlɔːjɚ/ | /ˈlɔːjə/ | ⚖️
architect | kiến trúc sư | /ˈɑːrkɪtekt/ | /ˈɑːkɪtekt/ | 📐
journalist | nhà báo | /ˈdʒɝːnəlɪst/ | /ˈdʒɜːnəlɪst/ | 📰
programmer | lập trình viên | /ˈproʊɡræmɚ/ | /ˈprəʊɡræmə/ | 👩‍💻
businessman | doanh nhân | /ˈbɪznəsmæn/ | /ˈbɪznəsmæn/ | 🕴️
entrepreneur | người khởi nghiệp | /ˌɑːntrəprəˈnɝː/ | /ˌɒntrəprəˈnɜː/ | 🚀
intern | thực tập sinh | /ˈɪntɝːn/ | /ˈɪntɜːn/ | 🧑‍🎓
staff | đội ngũ nhân viên | /stæf/ | /stɑːf/ | 👨‍👩‍👧‍👦
team | nhóm | /tiːm/ | /tiːm/ | 🙌
department | phòng ban | /dɪˈpɑːrtmənt/ | /dɪˈpɑːtmənt/ | 🗂️
company | công ty | /ˈkʌmpəniː/ | /ˈkʌmpəniː/ | 🏢
headquarters | trụ sở chính | /ˈhedkwɔːrtɚz/ | /ˌhedˈkwɔːtəz/ | 🏛️
meeting | cuộc họp | /ˈmiːtɪŋ/ | /ˈmiːtɪŋ/ | 👥
conference | hội nghị | /ˈkɑːnfɚəns/ | /ˈkɒnfərəns/ | 🎙️
presentation | bài thuyết trình | /ˌprezənˈteɪʃən/ | /ˌprezənˈteɪʃən/ | 📽️
contract | hợp đồng | /ˈkɑːntrækt/ | /ˈkɒntrækt/ | 📝
signature | chữ ký | /ˈsɪɡnɪtʃɚ/ | /ˈsɪɡnɪtʃə/ | ✍️
deadline | hạn chót | /ˈdedlaɪn/ | /ˈdedlaɪn/ | ⏰
project | dự án | /ˈprɑːdʒekt/ | /ˈprɒdʒekt/ | 🏗️
task | nhiệm vụ | /tæsk/ | /tɑːsk/ | ☑️
report | báo cáo | /rɪˈpɔːrt/ | /rɪˈpɔːt/ | 📑
document | tài liệu | /ˈdɑːkjəment/ | /ˈdɒkjəment/ | 📄
spreadsheet | bảng tính | /ˈspredʃiːt/ | /ˈspredʃiːt/ | 📊
invoice | hóa đơn thanh toán | /ˈɪnvɔɪs/ | /ˈɪnvɔɪs/ | 🧾
salary | tiền lương | /ˈsælɚi/ | /ˈsæləri/ | 💰
bonus | tiền thưởng | /ˈboʊnəs/ | /ˈbəʊnəs/ | 🎁
income | thu nhập | /ˈɪnkʌm/ | /ˈɪnkʌm/ | 💵
profit | lợi nhuận | /ˈprɑːfɪt/ | /ˈprɒfɪt/ | 🤑
loss | khoản lỗ | /lɔːs/ | /lɒs/ | 💸
budget | ngân sách | /ˈbʌdʒɪt/ | /ˈbʌdʒɪt/ | 👛
investment | khoản đầu tư | /ɪnˈvestmənt/ | /ɪnˈvestmənt/ | 🌱
stock market | thị trường chứng khoán | /stɑːk ˈmɑːrkɪt/ | /stɒk ˈmɑːkɪt/ | 💹
tax | thuế | /tæks/ | /tæks/ | 🏛️
debt | khoản nợ | /det/ | /det/ | ⛓️
loan | khoản vay | /loʊn/ | /ləʊn/ | 🏦
currency | tiền tệ | /ˈkɝːənsi/ | /ˈkʌrənsi/ | 💱
economy | nền kinh tế | /ɪˈkɑːnəmi/ | /ɪˈkɒnəmi/ | 🌐
inflation | lạm phát | /ɪnˈfleɪʃən/ | /ɪnˈfleɪʃən/ | 🎈
finance | tài chính | /ˈfaɪnæns/ | /ˈfaɪnæns/ | 💳
insurance | bảo hiểm | /ɪnˈʃʊrəns/ | /ɪnˈʃʊərəns/ | ☂️
retirement | nghỉ hưu | /rɪˈtaɪɚmənt/ | /rɪˈtaɪəmənt/ | 👴
promotion | thăng chức | /prəˈmoʊʃən/ | /prəˈməʊʃən/ | 🆙
career | sự nghiệp | /kəˈrɪr/ | /kəˈrɪə/ | 🪜
profession | nghề nghiệp | /prəˈfeʃən/ | /prəˈfeʃən/ | 🧑‍🏫
vacancy | vị trí trống | /ˈveɪkənsi/ | /ˈveɪkənsi/ | 🪑
interview | phỏng vấn | /ˈɪntɚvjuː/ | /ˈɪntəvjuː/ | 🎤
application | đơn ứng tuyển | /ˌæplɪˈkeɪʃən/ | /ˌæplɪˈkeɪʃən/ | 📨
candidate | ứng viên | /ˈkændɪdeɪt/ | /ˈkændɪdeɪt/ | 🙋
certificate | chứng chỉ | /sɚˈtɪfɪkət/ | /səˈtɪfɪkət/ | 📜
experience | kinh nghiệm | /ɪkˈspɪriəns/ | /ɪkˈspɪəriəns/ | 🏅
skill | kỹ năng | /skɪl/ | /skɪl/ | 🤹
training | đào tạo | /ˈtreɪnɪŋ/ | /ˈtreɪnɪŋ/ | 🏋️
workload | khối lượng công việc | /ˈwɝːkloʊd/ | /ˈwɜːkləʊd/ | 🗃️
overtime | làm thêm giờ | /ˈoʊvɚtaɪm/ | /ˈəʊvətaɪm/ | 🌃
shift | ca làm việc | /ʃɪft/ | /ʃɪft/ | 🕐
strike | đình công | /straɪk/ | /straɪk/ | 🪧
resign | từ chức | /rɪˈzaɪn/ | /rɪˈzaɪn/ | 👋
hire | tuyển dụng | /ˈhaɪɚ/ | /ˈhaɪə/ | 🤝
dismiss | sa thải | /dɪˈsmɪs/ | /dɪˈsmɪs/ | 🚪
supervise | giám sát | /ˈsuːpɚvaɪz/ | /ˈsuːpəvaɪz/ | 👀
cooperate | hợp tác | /koʊˈɑːpɚeɪt/ | /kəʊˈɒpəreɪt/ | 🧑‍🤝‍🧑
negotiate | đàm phán | /nɪˈɡoʊʃieɪt/ | /nɪˈɡəʊʃieɪt/ | 🗣️
approve | phê duyệt | /əˈpruːv/ | /əˈpruːv/ | ✅
reject | từ chối | /rɪˈdʒekt/ | /rɪˈdʒekt/ | ❌
efficient | hiệu quả | /ɪˈfɪʃənt/ | /ɪˈfɪʃənt/ | ⚡
productive | năng suất | /prəˈdʌktɪv/ | /prəˈdʌktɪv/ | 🐝
reliable | đáng tin cậy | /rɪˈlaɪəbəl/ | /rɪˈlaɪəbəl/ | 🪨
ambitious | đầy tham vọng | /æmˈbɪʃəs/ | /æmˈbɪʃəs/ | 🏔️
punctual | đúng giờ | /ˈpʌŋktʃuəl/ | /ˈpʌŋktʃuəl/ | ⌚
professional | chuyên nghiệp | /prəˈfeʃənəl/ | /prəˈfeʃənəl/ | 👔
priority | sự ưu tiên | /praɪˈɔːrɪti/ | /praɪˈɒrɪti/ | 🥇
strategy | chiến lược | /ˈstrætədʒi/ | /ˈstrætədʒi/ | ♟️
success | thành công | /səkˈses/ | /səkˈses/ | 🎉
failure | thất bại | /ˈfeɪljɚ/ | /ˈfeɪljə/ | 👎
feedback | phản hồi | /ˈfiːdbæk/ | /ˈfiːdbæk/ | 💬
brand | thương hiệu | /brænd/ | /brænd/ | ™️
advertisement | quảng cáo | /ˌædvɚˈtaɪzmənt/ | /ədˈvɜːtɪsmənt/ | 📢
client | khách hàng, thân chủ | /ˈklaɪənt/ | /ˈklaɪənt/ | 🙋‍♂️
supplier | nhà cung cấp | /səˈplaɪɚ/ | /səˈplaɪə/ | 🚚
product | sản phẩm | /ˈprɑːdʌkt/ | /ˈprɒdʌkt/ | 📦
import | nhập khẩu | /ɪmˈpɔːrt/ | /ɪmˈpɔːt/ | 📥
export | xuất khẩu | /ˈekspɔːrt/ | /ˈekspɔːt/ | 📤
industry | ngành công nghiệp | /ˈɪndəstri/ | /ˈɪndəstri/ | 🏭
email | thư điện tử | /ˈiːmeɪl/ | /ˈiːmeɪl/ | 📧
partnership | quan hệ đối tác | /ˈpɑːrtnɚʃɪp/ | /ˈpɑːtnəʃɪp/ | 🤝
## Adventure | Phiêu lưu
luggage | hành lý | /ˈlʌɡɪdʒ/ | /ˈlʌɡɪdʒ/ | 🧳
compass | la bàn | /ˈkʌmpəs/ | /ˈkʌmpəs/ | 🧭
anchor | mỏ neo | /ˈæŋkɚ/ | /ˈæŋkə/ | ⚓
parachute | dù nhảy | /ˈperəʃuːt/ | /ˈpærəʃuːt/ | 🪂
canoe | xuồng chèo | /kəˈnuː/ | /kəˈnuː/ | 🛶
ferry | phà | /ˈferi/ | /ˈferi/ | ⛴️
lifebuoy | phao cứu sinh | /ˈlaɪfbɔɪ/ | /ˈlaɪfbɔɪ/ | 🛟
cable car | cáp treo | /ˈkeɪbəl kɑːr/ | /ˈkeɪbəl kɑː/ | 🚡
expedition | cuộc thám hiểm | /ˌekspəˈdɪʃən/ | /ˌekspəˈdɪʃən/ | 🏔️
explorer | nhà thám hiểm | /ɪkˈsplɔːrɚ/ | /ɪkˈsplɔːrə/ | 🤠
hiking | đi bộ đường dài | /ˈhaɪkɪŋ/ | /ˈhaɪkɪŋ/ | 🥾
climbing | leo núi | /ˈklaɪmɪŋ/ | /ˈklaɪmɪŋ/ | 🧗
kayak | thuyền kayak | /ˈkaɪæk/ | /ˈkaɪæk/ | 🛶
rafting | chèo bè | /ˈræftɪŋ/ | /ˈrɑːftɪŋ/ | 🚣
sailing | đi thuyền buồm | /ˈseɪlɪŋ/ | /ˈseɪlɪŋ/ | ⛵
surfing | lướt sóng | /ˈsɝːfɪŋ/ | /ˈsɜːfɪŋ/ | 🏄
scuba diving | lặn có bình khí | /ˈskuːbə ˈdaɪvɪŋ/ | /ˈskuːbə ˈdaɪvɪŋ/ | 🤿
skydiving | nhảy dù | /ˈskaɪdaɪvɪŋ/ | /ˈskaɪdaɪvɪŋ/ | 🪂
snowboard | ván trượt tuyết | /ˈsnoʊbɔːrd/ | /ˈsnəʊbɔːd/ | 🏂
horse riding | cưỡi ngựa | /hɔːrs ˈraɪdɪŋ/ | /hɔːs ˈraɪdɪŋ/ | 🏇
archery | bắn cung | /ˈɑːrtʃɚi/ | /ˈɑːtʃəri/ | 🏹
treasure | kho báu | /ˈtreʒɚ/ | /ˈtreʒə/ | 💰
pirate | cướp biển | /ˈpaɪrət/ | /ˈpaɪrət/ | 🏴‍☠️
shipwreck | xác tàu đắm | /ˈʃɪprek/ | /ˈʃɪprek/ | 🚢
submarine | tàu ngầm | /ˈsʌbmɚiːn/ | /ˌsʌbməˈriːn/ | 🤿
raft | cái bè | /ræft/ | /rɑːft/ | 🪵
captain | thuyền trưởng | /ˈkæptɪn/ | /ˈkæptɪn/ | 👨‍✈️
crew | thủy thủ đoàn | /kruː/ | /kruː/ | 👥
voyage | chuyến hải trình | /ˈvɔɪɪdʒ/ | /ˈvɔɪɪdʒ/ | 🚢
destination | điểm đến | /ˌdestɪˈneɪʃən/ | /ˌdestɪˈneɪʃən/ | 📍
itinerary | lịch trình chuyến đi | /aɪˈtɪnɚeri/ | /aɪˈtɪnərəri/ | 📋
reservation | sự đặt chỗ | /ˌrezɚˈveɪʃən/ | /ˌrezəˈveɪʃən/ | 📞
accommodation | chỗ ở | /əˌkɑːməˈdeɪʃən/ | /əˌkɒməˈdeɪʃən/ | 🏨
souvenir | quà lưu niệm | /ˌsuːvəˈnɪr/ | /ˌsuːvəˈnɪə/ | 🪆
visa | thị thực | /ˈviːzə/ | /ˈviːzə/ | 🛂
boarding pass | thẻ lên máy bay | /ˈbɔːrdɪŋ pæs/ | /ˈbɔːdɪŋ pɑːs/ | 🎫
departure | sự khởi hành | /dɪˈpɑːrtʃɚ/ | /dɪˈpɑːtʃə/ | 🛫
arrival | sự đến nơi | /əˈraɪvəl/ | /əˈraɪvəl/ | 🛬
runway | đường băng | /ˈrʌnweɪ/ | /ˈrʌnweɪ/ | 🛣️
landing | sự hạ cánh | /ˈlændɪŋ/ | /ˈlændɪŋ/ | 🛬
turbulence | sự nhiễu động | /ˈtɝːbjələns/ | /ˈtɜːbjʊləns/ | 🌪️
jet lag | lệch múi giờ | /dʒet læɡ/ | /dʒet læɡ/ | 🥱
campfire | lửa trại | /ˈkæmpfaɪɚ/ | /ˈkæmpfaɪə/ | 🔥
sleeping bag | túi ngủ | /ˈsliːpɪŋ bæɡ/ | /ˈsliːpɪŋ bæɡ/ | 🛌
hammock | cái võng | /ˈhæmək/ | /ˈhæmək/ | 🏝️
survival | sự sinh tồn | /sɚˈvaɪvəl/ | /səˈvaɪvəl/ | 🏕️
first aid kit | bộ sơ cứu | /fɝːst eɪd kɪt/ | /fɜːst eɪd kɪt/ | 🩹
trail | đường mòn | /treɪl/ | /treɪl/ | 👣
wander | đi lang thang | /ˈwɑːndɚ/ | /ˈwɒndə/ | 🚶
navigate | định hướng | /ˈnævɪɡeɪt/ | /ˈnævɪɡeɪt/ | 🧭
explore | khám phá | /ɪkˈsplɔːr/ | /ɪkˈsplɔː/ | 🔦
discover | phát hiện ra | /dɪˈskʌvɚ/ | /dɪˈskʌvə/ | 🔍
conquer | chinh phục | /ˈkɑːŋkɚ/ | /ˈkɒŋkə/ | 🚩
challenge | thử thách | /ˈtʃælɪndʒ/ | /ˈtʃælɪndʒ/ | 🥊
obstacle | chướng ngại vật | /ˈɑːbstəkəl/ | /ˈɒbstəkəl/ | 🚧
thrill | cảm giác hồi hộp | /θrɪl/ | /θrɪl/ | 🎢
legend | truyền thuyết | /ˈledʒənd/ | /ˈledʒənd/ | 🐉
myth | thần thoại | /mɪθ/ | /mɪθ/ | 🧜
tomb | ngôi mộ | /tuːm/ | /tuːm/ | 🪦
mummy | xác ướp | /ˈmʌmi/ | /ˈmʌmi/ | ⚰️
skull | đầu lâu | /skʌl/ | /skʌl/ | 💀
knight | hiệp sĩ | /naɪt/ | /naɪt/ | 🗡️
quest | cuộc tìm kiếm | /kwest/ | /kwest/ | 🗺️
hero | người hùng | /ˈhɪroʊ/ | /ˈhɪərəʊ/ | 🦸
adventure | cuộc phiêu lưu | /ədˈventʃɚ/ | /ədˈventʃə/ | 🤠
adventurous | thích phiêu lưu | /ədˈventʃɚəs/ | /ədˈventʃərəs/ | 🪂
fearless | không biết sợ | /ˈfɪrləs/ | /ˈfɪələs/ | 🦁
remote | xa xôi | /rɪˈmoʊt/ | /rɪˈməʊt/ | 🛖
exotic | kỳ thú, ngoại lai | /ɪɡˈzɑːtɪk/ | /ɪɡˈzɒtɪk/ | 🦜
breathtaking | đẹp nghẹt thở | /ˈbreθteɪkɪŋ/ | /ˈbreθteɪkɪŋ/ | 🌄
scenic | có cảnh đẹp | /ˈsiːnɪk/ | /ˈsiːnɪk/ | 🏞️
spectacular | ngoạn mục | /spekˈtækjəlɚ/ | /spekˈtækjʊlə/ | 🎆
risky | mạo hiểm | /ˈrɪski/ | /ˈrɪski/ | 🎲
stranded | mắc kẹt | /ˈstrændɪd/ | /ˈstrændɪd/ | 🏝️
waterproof | chống nước | /ˈwɔːtɚpruːf/ | /ˈwɔːtəpruːf/ | ☔
route | tuyến đường | /ruːt/ | /ruːt/ | 🛤️
shortcut | đường tắt | /ˈʃɔːrtkʌt/ | /ˈʃɔːtkʌt/ | ↪️
altitude | độ cao | /ˈæltɪtuːd/ | /ˈæltɪtjuːd/ | 🏔️
depth | độ sâu | /depθ/ | /depθ/ | 🐳
foreigner | người nước ngoài | /ˈfɔːrənɚ/ | /ˈfɒrənə/ | 🧳
culture | văn hóa | /ˈkʌltʃɚ/ | /ˈkʌltʃə/ | 🏮
language | ngôn ngữ | /ˈlæŋɡwɪdʒ/ | /ˈlæŋɡwɪdʒ/ | 🔤
postcard | bưu thiếp | /ˈpoʊstkɑːrd/ | /ˈpəʊstkɑːd/ | 🏞️
diary | nhật ký | /ˈdaɪɚi/ | /ˈdaɪəri/ | 📔
homesick | nhớ nhà | /ˈhoʊmsɪk/ | /ˈhəʊmsɪk/ | 🏠
crossroads | ngã tư | /ˈkrɔːsroʊdz/ | /ˈkrɒsrəʊdz/ | 🔀
photographer | nhiếp ảnh gia | /fəˈtɑːɡrəfɚ/ | /fəˈtɒɡrəfə/ | 📸
sunrise | mặt trời mọc | /ˈsʌnraɪz/ | /ˈsʌnraɪz/ | 🌅
cowboy | cao bồi | /ˈkaʊbɔɪ/ | /ˈkaʊbɔɪ/ | 🤠
wizard | phù thủy | /ˈwɪzɚd/ | /ˈwɪzəd/ | 🧙
fairy | nàng tiên | /ˈferi/ | /ˈfeəri/ | 🧚
mermaid | nàng tiên cá | /ˈmɝːmeɪd/ | /ˈmɜːmeɪd/ | 🧜‍♀️
vampire | ma cà rồng | /ˈvæmpaɪɚ/ | /ˈvæmpaɪə/ | 🧛
zombie | xác sống | /ˈzɑːmbi/ | /ˈzɒmbi/ | 🧟
detective | thám tử | /dɪˈtektɪv/ | /dɪˈtektɪv/ | 🕵️
daring | táo bạo | /ˈderɪŋ/ | /ˈdeərɪŋ/ | 🧗
stamina | sức bền | /ˈstæmɪnə/ | /ˈstæmɪnə/ | 🏃
teamwork | tinh thần đồng đội | /ˈtiːmwɝːk/ | /ˈtiːmwɜːk/ | 🙌
milestone | cột mốc | /ˈmaɪlstoʊn/ | /ˈmaɪlstəʊn/ | 🏁
world record | kỷ lục thế giới | /wɝːld ˈrekɚd/ | /wɜːld ˈrekɔːd/ | 🥇

# C1
## Arts | Nghệ thuật
masterpiece | kiệt tác | /ˈmæstɚpiːs/ | /ˈmɑːstəpiːs/ | 🖼️
sculpture | tác phẩm điêu khắc | /ˈskʌlptʃɚ/ | /ˈskʌlptʃə/ | 🗿
melody | giai điệu | /ˈmelədi/ | /ˈmelədi/ | 🎶
palette | bảng màu | /ˈpælət/ | /ˈpælət/ | 🎨
manuscript | bản thảo viết tay | /ˈmænjəskrɪpt/ | /ˈmænjəskrɪpt/ | 📜
pottery | đồ gốm | /ˈpɑːtɚi/ | /ˈpɒtəri/ | 🏺
performance | buổi biểu diễn | /pɚˈfɔːrməns/ | /pəˈfɔːməns/ | 🎭
choreography | biên đạo múa | /ˌkɔːriˈɑːɡrəfi/ | /ˌkɒriˈɒɡrəfi/ | 💃
curator | người phụ trách bảo tàng | /ˈkjʊreɪtɚ/ | /kjʊəˈreɪtə/ | 🏛️
portrait | chân dung | /ˈpɔːrtrət/ | /ˈpɔːtreɪt/ | 🖼️
landscape | tranh phong cảnh | /ˈlændskeɪp/ | /ˈlændskeɪp/ | 🏞️
abstract | trừu tượng | /ˈæbstrækt/ | /ˈæbstrækt/ | 🌀
mural | tranh tường | /ˈmjʊrəl/ | /ˈmjʊərəl/ | 🧱
sketch | bản phác thảo | /sketʃ/ | /sketʃ/ | ✏️
canvas | vải vẽ tranh | /ˈkænvəs/ | /ˈkænvəs/ | 🖼️
watercolor | màu nước | /ˈwɔːtɚkʌlɚ/ | /ˈwɔːtəkʌlə/ | 💧
engraving | tranh khắc | /ɪnˈɡreɪvɪŋ/ | /ɪnˈɡreɪvɪŋ/ | 🪨
mosaic | tranh khảm | /moʊˈzeɪɪk/ | /məʊˈzeɪɪk/ | 🧩
embroidery | thêu thùa | /emˈbrɔɪdɚi/ | /emˈbrɔɪdəri/ | 🪡
tapestry | thảm treo tường | /ˈtæpɪstri/ | /ˈtæpɪstri/ | 🧶
weaving | dệt | /ˈwiːvɪŋ/ | /ˈwiːvɪŋ/ | 🧵
craftsmanship | tay nghề thủ công | /ˈkræftsmənʃɪp/ | /ˈkrɑːftsmənʃɪp/ | 🔨
calligraphy | thư pháp | /kəˈlɪɡrəfi/ | /kəˈlɪɡrəfi/ | 🖋️
illustration | tranh minh họa | /ˌɪləˈstreɪʃən/ | /ˌɪləˈstreɪʃən/ | 🖍️
animation | hoạt hình | /ˌænɪˈmeɪʃən/ | /ˌænɪˈmeɪʃən/ | 🎞️
photography | nhiếp ảnh | /fəˈtɑːɡrəfi/ | /fəˈtɒɡrəfi/ | 📷
screenplay | kịch bản phim | /ˈskriːnpleɪ/ | /ˈskriːnpleɪ/ | 📃
director | đạo diễn | /dəˈrektɚ/ | /dəˈrektə/ | 🎬
protagonist | nhân vật chính | /proʊˈtæɡənɪst/ | /prəˈtæɡənɪst/ | 🦸
villain | nhân vật phản diện | /ˈvɪlən/ | /ˈvɪlən/ | 🦹
plot | cốt truyện | /plɑːt/ | /plɒt/ | 📖
genre | thể loại | /ˈʒɑːnrə/ | /ˈʒɒnrə/ | 📚
tragedy | bi kịch | /ˈtrædʒədi/ | /ˈtrædʒədi/ | 😭
comedy | hài kịch | /ˈkɑːmədi/ | /ˈkɒmədi/ | 😂
satire | trào phúng | /ˈsætaɪɚ/ | /ˈsætaɪə/ | 🤡
drama | kịch | /ˈdrɑːmə/ | /ˈdrɑːmə/ | 🎭
opera | nhạc kịch opera | /ˈɑːprə/ | /ˈɒprə/ | 👩‍🎤
ballet | múa ba lê | /bæˈleɪ/ | /ˈbæleɪ/ | 🩰
orchestra | dàn nhạc giao hưởng | /ˈɔːrkɪstrə/ | /ˈɔːkɪstrə/ | 🎻
symphony | bản giao hưởng | /ˈsɪmfəni/ | /ˈsɪmfəni/ | 🎼
conductor | nhạc trưởng | /kənˈdʌktɚ/ | /kənˈdʌktə/ | 🪄
composer | nhà soạn nhạc | /kəmˈpoʊzɚ/ | /kəmˈpəʊzə/ | 🎼
rhythm | nhịp điệu | /ˈrɪðəm/ | /ˈrɪðəm/ | 🥁
harmony | hòa âm | /ˈhɑːrməni/ | /ˈhɑːməni/ | ☯️
lyrics | lời bài hát | /ˈlɪrɪks/ | /ˈlɪrɪks/ | 📝
violin | đàn vĩ cầm | /vaɪəˈlɪn/ | /vaɪəˈlɪn/ | 🎻
trumpet | kèn trumpet | /ˈtrʌmpɪt/ | /ˈtrʌmpɪt/ | 🎺
saxophone | kèn saxophone | /ˈsæksəfoʊn/ | /ˈsæksəfəʊn/ | 🎷
accordion | đàn phong cầm | /əˈkɔːrdiən/ | /əˈkɔːdiən/ | 🪗
percussion | bộ gõ | /pɚˈkʌʃən/ | /pəˈkʌʃən/ | 🪘
flute | sáo | /fluːt/ | /fluːt/ | 🪈
soloist | nghệ sĩ độc tấu | /ˈsoʊloʊɪst/ | /ˈsəʊləʊɪst/ | 🎤
rehearsal | buổi tập dượt | /rɪˈhɝːsəl/ | /rɪˈhɜːsəl/ | 🔁
audition | buổi thử vai | /ɔːˈdɪʃən/ | /ɔːˈdɪʃən/ | 🎙️
audience | khán giả | /ˈɔːdiəns/ | /ˈɔːdiəns/ | 👥
applause | tràng pháo tay | /əˈplɔːz/ | /əˈplɔːz/ | 👏
encore | màn diễn thêm | /ˈɑːnkɔːr/ | /ˈɒnkɔː/ | 🙌
spotlight | đèn sân khấu | /ˈspɑːtlaɪt/ | /ˈspɒtlaɪt/ | 🔦
premiere | buổi công chiếu | /prɪˈmɪr/ | /ˈpremieə/ | 📽️
masquerade | dạ hội hóa trang | /ˌmæskəˈreɪd/ | /ˌmæskəˈreɪd/ | 🎭
improvisation | sự ứng tác | /ɪmˌprɑːvəˈzeɪʃən/ | /ˌɪmprəvaɪˈzeɪʃən/ | 🎲
poetry | thơ ca | /ˈpoʊɪtri/ | /ˈpəʊɪtri/ | 🪶
poet | nhà thơ | /ˈpoʊɪt/ | /ˈpəʊɪt/ | ✍️
stanza | khổ thơ | /ˈstænzə/ | /ˈstænzə/ | 📃
metaphor | phép ẩn dụ | /ˈmetəfɔːr/ | /ˈmetəfɔː/ | 🌉
novel | tiểu thuyết | /ˈnɑːvəl/ | /ˈnɒvəl/ | 📕
narrative | bài tường thuật | /ˈnærətɪv/ | /ˈnærətɪv/ | 📜
autobiography | tự truyện | /ˌɔːtəbaɪˈɑːɡrəfi/ | /ˌɔːtəbaɪˈɒɡrəfi/ | 📔
fable | truyện ngụ ngôn | /ˈfeɪbəl/ | /ˈfeɪbəl/ | 🦊
folklore | văn hóa dân gian | /ˈfoʊklɔːr/ | /ˈfəʊklɔː/ | 🐉
critic | nhà phê bình | /ˈkrɪtɪk/ | /ˈkrɪtɪk/ | 🧐
aesthetic | thẩm mỹ | /esˈθetɪk/ | /iːsˈθetɪk/ | 🌸
ornament | vật trang trí | /ˈɔːrnəmənt/ | /ˈɔːnəmənt/ | 🎍
sculptor | nhà điêu khắc | /ˈskʌlptɚ/ | /ˈskʌlptə/ | 🗿
architecture | kiến trúc | /ˈɑːrkɪtektʃɚ/ | /ˈɑːkɪtektʃə/ | 🏛️
blueprint | bản thiết kế | /ˈbluːprɪnt/ | /ˈbluːprɪnt/ | 📐
avant-garde | tiên phong | /ˌɑːvɑːntˈɡɑːrd/ | /ˌævɒŋˈɡɑːd/ | 🚀
vintage | cổ điển | /ˈvɪntɪdʒ/ | /ˈvɪntɪdʒ/ | 📻
exquisite | tinh xảo | /ɪkˈskwɪzɪt/ | /ɪkˈskwɪzɪt/ | 💎
expressive | giàu biểu cảm | /ɪkˈspresɪv/ | /ɪkˈspresɪv/ | 😮
imaginative | giàu trí tưởng tượng | /ɪˈmædʒɪnətɪv/ | /ɪˈmædʒɪnətɪv/ | 🦄
originality | tính độc đáo | /əˌrɪdʒɪˈnælɪti/ | /əˌrɪdʒɪˈnælɪti/ | 💡
inspiration | nguồn cảm hứng | /ˌɪnspəˈreɪʃən/ | /ˌɪnspəˈreɪʃən/ | ✨
creativity | óc sáng tạo | /ˌkriːeɪˈtɪvɪti/ | /ˌkriːeɪˈtɪvɪti/ | 🎨
talent | tài năng | /ˈtælənt/ | /ˈtælənt/ | 🌟
virtuoso | bậc thầy biểu diễn | /ˌvɝːtʃuˈoʊsoʊ/ | /ˌvɜːtʃuˈəʊsəʊ/ | 🎹
auction | cuộc đấu giá | /ˈɔːkʃən/ | /ˈɔːkʃən/ | 🔨
forgery | đồ giả mạo | /ˈfɔːrdʒɚi/ | /ˈfɔːdʒəri/ | 🥸
restoration | sự phục chế | /ˌrestəˈreɪʃən/ | /ˌrestəˈreɪʃən/ | 🖌️
motif | họa tiết | /moʊˈtiːf/ | /məʊˈtiːf/ | 💠
silhouette | hình bóng | /ˌsɪluˈet/ | /ˌsɪluˈet/ | 👤
contrast | sự tương phản | /ˈkɑːntræst/ | /ˈkɒntrɑːst/ | 🌗
perspective | góc nhìn | /pɚˈspektɪv/ | /pəˈspektɪv/ | 👁️
symmetry | sự đối xứng | /ˈsɪmətri/ | /ˈsɪmətri/ | 🦋
vivid | sống động, rực rỡ | /ˈvɪvɪd/ | /ˈvɪvɪd/ | 🌺
monochrome | đơn sắc | /ˈmɑːnəkroʊm/ | /ˈmɒnəkrəʊm/ | 🎹
origami | nghệ thuật gấp giấy | /ˌɔːrɪˈɡɑːmi/ | /ˌɒrɪˈɡɑːmi/ | 🕊️
puppet | con rối | /ˈpʌpɪt/ | /ˈpʌpɪt/ | 🪆
magician | ảo thuật gia | /məˈdʒɪʃən/ | /məˈdʒɪʃən/ | 🎩
choir | dàn hợp xướng | /ˈkwaɪɚ/ | /ˈkwaɪə/ | 🧑‍🎤
## Emotions | Tâm trạng
exhausted | kiệt sức | /ɪɡˈzɑːstɪd/ | /ɪɡˈzɔːstɪd/ | 😩
furious | giận điên người | /ˈfjʊriəs/ | /ˈfjʊəriəs/ | 😡
skeptical | hoài nghi | /ˈskeptɪkəl/ | /ˈskeptɪkəl/ | 🤨
nauseous | buồn nôn | /ˈnɑːʃəs/ | /ˈnɔːziəs/ | 🤢
smug | tự mãn | /smʌɡ/ | /smʌɡ/ | 😏
melancholy | u sầu | /ˈmelənkɑːli/ | /ˈmelənkɒli/ | 😔
serene | thanh thản | /səˈriːn/ | /səˈriːn/ | 😌
heartbroken | tan nát cõi lòng | /ˈhɑːrtbroʊkən/ | /ˈhɑːtbrəʊkən/ | 💔
anxious | lo âu | /ˈæŋkʃəs/ | /ˈæŋkʃəs/ | 😰
apprehensive | e ngại | /ˌæprɪˈhensɪv/ | /ˌæprɪˈhensɪv/ | 😟
irritated | khó chịu | /ˈɪrɪteɪtɪd/ | /ˈɪrɪteɪtɪd/ | 😤
indignant | phẫn nộ | /ɪnˈdɪɡnənt/ | /ɪnˈdɪɡnənt/ | 😠
resentful | oán giận | /rɪˈzentfəl/ | /rɪˈzentfəl/ | 😒
envious | đố kỵ | /ˈenviəs/ | /ˈenviəs/ | 👀
hostile | thù địch | /ˈhɑːstəl/ | /ˈhɒstaɪl/ | 👿
outraged | căm phẫn | /ˈaʊtreɪdʒd/ | /ˈaʊtreɪdʒd/ | 🤬
frustrated | bực bội, nản | /ˈfrʌstreɪtɪd/ | /frʌˈstreɪtɪd/ | 😖
desperate | tuyệt vọng | /ˈdespɚət/ | /ˈdespərət/ | 😫
devastated | suy sụp | /ˈdevɪsteɪtɪd/ | /ˈdevɪsteɪtɪd/ | 😭
miserable | khốn khổ | /ˈmɪzɚəbəl/ | /ˈmɪzərəbəl/ | 😿
gloomy | ủ rũ | /ˈɡluːmi/ | /ˈɡluːmi/ | 🌧️
nostalgic | hoài niệm | /nɔːˈstældʒɪk/ | /nɒˈstældʒɪk/ | 📻
sentimental | đa cảm | /ˌsentɪˈmentəl/ | /ˌsentɪˈmentəl/ | 💌
sympathetic | cảm thông | /ˌsɪmpəˈθetɪk/ | /ˌsɪmpəˈθetɪk/ | 🫂
compassionate | trắc ẩn | /kəmˈpæʃənət/ | /kəmˈpæʃənət/ | 💞
affectionate | trìu mến | /əˈfekʃənət/ | /əˈfekʃənət/ | 😚
tender | ân cần | /ˈtendɚ/ | /ˈtendə/ | 🤱
infatuated | say đắm | /ɪnˈfætʃueɪtɪd/ | /ɪnˈfætʃueɪtɪd/ | 😍
passionate | nồng nhiệt | /ˈpæʃənət/ | /ˈpæʃənət/ | 🔥
enthusiastic | nhiệt tình | /ɪnˌθuːziˈæstɪk/ | /ɪnˌθuːziˈæstɪk/ | 🙌
eager | háo hức | /ˈiːɡɚ/ | /ˈiːɡə/ | 🐶
ecstatic | ngất ngây | /ekˈstætɪk/ | /ekˈstætɪk/ | 🤩
thrilled | vô cùng phấn khích | /θrɪld/ | /θrɪld/ | 🎢
overjoyed | mừng rỡ | /ˌoʊvɚˈdʒɔɪd/ | /ˌəʊvəˈdʒɔɪd/ | 🥳
amused | thích thú | /əˈmjuːzd/ | /əˈmjuːzd/ | 😆
content | mãn nguyện | /kənˈtent/ | /kənˈtent/ | ☺️
relieved | nhẹ nhõm | /rɪˈliːvd/ | /rɪˈliːvd/ | 😮‍💨
optimistic | lạc quan | /ˌɑːptɪˈmɪstɪk/ | /ˌɒptɪˈmɪstɪk/ | 🌞
pessimistic | bi quan | /ˌpesɪˈmɪstɪk/ | /ˌpesɪˈmɪstɪk/ | ☔
cynical | hoài nghi, yếm thế | /ˈsɪnɪkəl/ | /ˈsɪnɪkəl/ | 🙄
suspicious | nghi ngờ | /səˈspɪʃəs/ | /səˈspɪʃəs/ | 🕵️
doubtful | ngờ vực | /ˈdaʊtfəl/ | /ˈdaʊtfəl/ | 🤔
hesitant | do dự | /ˈhezɪtənt/ | /ˈhezɪtənt/ | 😬
reluctant | miễn cưỡng | /rɪˈlʌktənt/ | /rɪˈlʌktənt/ | 😣
indifferent | dửng dưng | /ɪnˈdɪfrənt/ | /ɪnˈdɪfrənt/ | 🤷
apathetic | thờ ơ | /ˌæpəˈθetɪk/ | /ˌæpəˈθetɪk/ | 😑
numb | tê dại | /nʌm/ | /nʌm/ | 😶
bewildered | hoang mang | /bɪˈwɪldɚd/ | /bɪˈwɪldəd/ | 😵‍💫
perplexed | lúng túng | /pɚˈplekst/ | /pəˈplekst/ | 😕
baffled | khó hiểu | /ˈbæfəld/ | /ˈbæfəld/ | ❓
astonished | sửng sốt | /əˈstɑːnɪʃt/ | /əˈstɒnɪʃt/ | 😲
startled | giật mình | /ˈstɑːrtəld/ | /ˈstɑːtəld/ | 🙀
terrified | khiếp sợ | /ˈterɪfaɪd/ | /ˈterɪfaɪd/ | 😱
horrified | kinh hoàng | /ˈhɔːrɪfaɪd/ | /ˈhɒrɪfaɪd/ | 😨
appalled | bàng hoàng | /əˈpɔːld/ | /əˈpɔːld/ | 😧
humiliated | bị làm nhục | /hjuˈmɪlieɪtɪd/ | /hjuˈmɪlieɪtɪd/ | 😞
remorseful | ăn năn | /rɪˈmɔːrsfəl/ | /rɪˈmɔːsfəl/ | 🙇
vulnerable | dễ tổn thương | /ˈvʌlnɚəbəl/ | /ˈvʌlnərəbəl/ | 🥚
insecure | bất an | /ˌɪnsɪˈkjʊr/ | /ˌɪnsɪˈkjʊə/ | 🥺
self-conscious | e dè, ngại ngùng | /self ˈkɑːnʃəs/ | /self ˈkɒnʃəs/ | 😳
timid | nhút nhát | /ˈtɪmɪd/ | /ˈtɪmɪd/ | 🐁
arrogant | kiêu ngạo | /ˈerəɡənt/ | /ˈærəɡənt/ | 💅
vain | phù phiếm | /veɪn/ | /veɪn/ | 🪞
humble | khiêm nhường | /ˈhʌmbəl/ | /ˈhʌmbəl/ | 🙏
modest | khiêm tốn | /ˈmɑːdɪst/ | /ˈmɒdɪst/ | 😇
defiant | thách thức | /dɪˈfaɪənt/ | /dɪˈfaɪənt/ | ✊
rebellious | nổi loạn | /rɪˈbeljəs/ | /rɪˈbeljəs/ | 🧑‍🎤
determined | quyết tâm | /dɪˈtɝːmɪnd/ | /dɪˈtɜːmɪnd/ | 💪
resolute | kiên quyết | /ˈrezəluːt/ | /ˈrezəluːt/ | 🧱
tenacious | ngoan cường | /təˈneɪʃəs/ | /təˈneɪʃəs/ | 🐜
persistent | bền bỉ | /pɚˈsɪstənt/ | /pəˈsɪstənt/ | 🐢
impulsive | bốc đồng | /ɪmˈpʌlsɪv/ | /ɪmˈpʌlsɪv/ | ⚡
reckless | liều lĩnh | /ˈrekləs/ | /ˈrekləs/ | 🏍️
agitated | kích động | /ˈædʒɪteɪtɪd/ | /ˈædʒɪteɪtɪd/ | 🌪️
frantic | cuống cuồng | /ˈfræntɪk/ | /ˈfræntɪk/ | 🏃
overwhelmed | choáng ngợp | /ˌoʊvɚˈwelmd/ | /ˌəʊvəˈwelmd/ | 🌊
drowsy | buồn ngủ, lơ mơ | /ˈdraʊzi/ | /ˈdraʊzi/ | 😪
lethargic | uể oải | /ləˈθɑːrdʒɪk/ | /ləˈθɑːdʒɪk/ | 🦥
isolated | bị cô lập | /ˈaɪsəleɪtɪd/ | /ˈaɪsəleɪtɪd/ | 🏝️
alienated | xa lạ, lạc lõng | /ˈeɪliəneɪtɪd/ | /ˈeɪliəneɪtɪd/ | 👽
intimidated | bị đe dọa | /ɪnˈtɪmɪdeɪtɪd/ | /ɪnˈtɪmɪdeɪtɪd/ | 🦈
inspired | được truyền cảm hứng | /ɪnˈspaɪɚd/ | /ɪnˈspaɪəd/ | 💡
motivated | có động lực | /ˈmoʊtɪveɪtɪd/ | /ˈməʊtɪveɪtɪd/ | 🚀
fascinated | bị cuốn hút | /ˈfæsɪneɪtɪd/ | /ˈfæsɪneɪtɪd/ | 🧐
captivated | bị mê hoặc | /ˈkæptɪveɪtɪd/ | /ˈkæptɪveɪtɪd/ | 🥰
enchanted | như bị bỏ bùa | /enˈtʃæntɪd/ | /enˈtʃɑːntɪd/ | 🧚
mesmerized | bị thôi miên | /ˈmezmɚaɪzd/ | /ˈmezməraɪzd/ | 🌀
moody | tính khí thất thường | /ˈmuːdi/ | /ˈmuːdi/ | 🌦️
mischievous | tinh nghịch | /ˈmɪstʃɪvəs/ | /ˈmɪstʃɪvəs/ | 😈
playful | ham chơi | /ˈpleɪfəl/ | /ˈpleɪfəl/ | 🐬
sarcastic | mỉa mai | /sɑːrˈkæstɪk/ | /sɑːˈkæstɪk/ | 🙃
grumpy | cáu kỉnh | /ˈɡrʌmpi/ | /ˈɡrʌmpi/ | 😾
tearful | đẫm nước mắt | /ˈtɪrfəl/ | /ˈtɪəfəl/ | 🥲
sorrowful | sầu khổ | /ˈsɑːroʊfəl/ | /ˈsɒrəʊfəl/ | 🥀
empathy | sự đồng cảm | /ˈempəθi/ | /ˈempəθi/ | 🫶
euphoria | niềm phấn khích tột độ | /juˈfɔːriə/ | /juˈfɔːriə/ | 🎆
despair | nỗi tuyệt vọng | /dɪˈsper/ | /dɪˈspeə/ | 🕳️
contempt | sự khinh bỉ | /kənˈtempt/ | /kənˈtempt/ | 😒
rage | cơn thịnh nộ | /reɪdʒ/ | /reɪdʒ/ | 💢
grief | nỗi đau mất mát | /ɡriːf/ | /ɡriːf/ | ⚰️
## Society | Xã hội
ballot | lá phiếu | /ˈbælət/ | /ˈbælət/ | 🗳️
parliament | quốc hội, nghị viện | /ˈpɑːrləmənt/ | /ˈpɑːləmənt/ | 🏛️
sustainability | sự bền vững | /səˌsteɪnəˈbɪləti/ | /səˌsteɪnəˈbɪləti/ | ♻️
infrastructure | cơ sở hạ tầng | /ˈɪnfrəˌstrʌktʃɚ/ | /ˈɪnfrəˌstrʌktʃə/ | 🏗️
monarchy | chế độ quân chủ | /ˈmɑːnɚki/ | /ˈmɒnəki/ | 👑
heritage | di sản | /ˈherɪtɪdʒ/ | /ˈherɪtɪdʒ/ | 🏯
surveillance | sự giám sát | /sɚˈveɪləns/ | /səˈveɪləns/ | 📹
propaganda | sự tuyên truyền | /ˌprɑːpəˈɡændə/ | /ˌprɒpəˈɡændə/ | 📢
democracy | nền dân chủ | /dɪˈmɑːkrəsi/ | /dɪˈmɒkrəsi/ | 🗳️
republic | nền cộng hòa | /rɪˈpʌblɪk/ | /rɪˈpʌblɪk/ | 🏛️
constitution | hiến pháp | /ˌkɑːnstɪˈtuːʃən/ | /ˌkɒnstɪˈtjuːʃən/ | 📜
legislation | pháp luật | /ˌledʒɪˈsleɪʃən/ | /ˌledʒɪˈsleɪʃən/ | ⚖️
government | chính phủ | /ˈɡʌvɚnmənt/ | /ˈɡʌvənmənt/ | 🏛️
president | tổng thống | /ˈprezɪdent/ | /ˈprezɪdent/ | 🤵
politician | chính trị gia | /ˌpɑːlɪˈtɪʃən/ | /ˌpɒlɪˈtɪʃən/ | 👨‍💼
diplomat | nhà ngoại giao | /ˈdɪpləmæt/ | /ˈdɪpləmæt/ | 🤝
election | cuộc bầu cử | /ɪˈlekʃən/ | /ɪˈlekʃən/ | 🗳️
campaign | chiến dịch | /kæmˈpeɪn/ | /kæmˈpeɪn/ | 📣
referendum | trưng cầu dân ý | /ˌrefəˈrendəm/ | /ˌrefəˈrendəm/ | ☑️
majority | đa số | /məˈdʒɔːrɪti/ | /məˈdʒɒrɪti/ | 👥
minority | thiểu số | /maɪˈnɔːrɪti/ | /maɪˈnɒrɪti/ | 👤
opposition | phe đối lập | /ˌɑːpəˈzɪʃən/ | /ˌɒpəˈzɪʃən/ | 🥊
ideology | hệ tư tưởng | /ˌaɪdiˈɑːlədʒi/ | /ˌaɪdiˈɒlədʒi/ | 🧠
citizenship | quyền công dân | /ˈsɪtɪzənʃɪp/ | /ˈsɪtɪzənʃɪp/ | 🪪
immigrant | người nhập cư | /ˈɪmɪɡrənt/ | /ˈɪmɪɡrənt/ | 🧳
refugee | người tị nạn | /ˈrefjudʒi/ | /ˈrefjudʒi/ | ⛺
asylum | sự tị nạn | /əˈsaɪləm/ | /əˈsaɪləm/ | 🏚️
migration | sự di cư | /maɪˈɡreɪʃən/ | /maɪˈɡreɪʃən/ | 🦆
population | dân số | /ˌpɑːpjəˈleɪʃən/ | /ˌpɒpjəˈleɪʃən/ | 👨‍👩‍👧‍👦
poverty | sự nghèo đói | /ˈpɑːvɚti/ | /ˈpɒvəti/ | 🪙
inequality | bất bình đẳng | /ˌɪnɪˈkwɑːlɪti/ | /ˌɪnɪˈkwɒlɪti/ | 📊
discrimination | sự phân biệt đối xử | /dɪˌskrɪmɪˈneɪʃən/ | /dɪˌskrɪmɪˈneɪʃən/ | 🚫
prejudice | định kiến | /ˈpredʒədɪs/ | /ˈpredʒədɪs/ | 🙈
stereotype | khuôn mẫu rập khuôn | /ˈsteriətaɪp/ | /ˈsteriətaɪp/ | 🏷️
diversity | sự đa dạng | /dɪˈvɝːsəti/ | /daɪˈvɜːsəti/ | 🌈
equality | sự bình đẳng | /ɪˈkwɑːlɪti/ | /ɪˈkwɒlɪti/ | 🟰
justice | công lý | /ˈdʒʌstɪs/ | /ˈdʒʌstɪs/ | ⚖️
human rights | nhân quyền | /ˈhjuːmən raɪts/ | /ˈhjuːmən raɪts/ | ✊
activist | nhà hoạt động | /ˈæktɪvɪst/ | /ˈæktɪvɪst/ | 🙋‍♀️
protest | biểu tình | /ˈproʊtest/ | /ˈprəʊtest/ | 🪧
petition | đơn kiến nghị | /pəˈtɪʃən/ | /pəˈtɪʃən/ | 📝
boycott | tẩy chay | /ˈbɔɪkɑːt/ | /ˈbɔɪkɒt/ | 🚫
revolution | cách mạng | /ˌrevəˈluːʃən/ | /ˌrevəˈluːʃən/ | 🔥
rebellion | cuộc nổi dậy | /rɪˈbeljən/ | /rɪˈbeljən/ | ⚔️
reform | cải cách | /rɪˈfɔːrm/ | /rɪˈfɔːm/ | 🔄
corruption | tham nhũng | /kəˈrʌpʃən/ | /kəˈrʌpʃən/ | 🤑
bribery | hối lộ | /ˈbraɪbɚi/ | /ˈbraɪbəri/ | 💰
scandal | vụ bê bối | /ˈskændəl/ | /ˈskændəl/ | 🗞️
censorship | sự kiểm duyệt | /ˈsensɚʃɪp/ | /ˈsensəʃɪp/ | 🤐
journalism | ngành báo chí | /ˈdʒɝːnəlɪzəm/ | /ˈdʒɜːnəlɪzəm/ | 📰
broadcast | phát sóng | /ˈbrɔːdkæst/ | /ˈbrɔːdkɑːst/ | 📡
headline | dòng tít | /ˈhedlaɪn/ | /ˈhedlaɪn/ | 🗞️
controversy | sự tranh cãi | /ˈkɑːntrəvɝːsi/ | /ˈkɒntrəvɜːsi/ | 🗯️
debate | cuộc tranh luận | /dɪˈbeɪt/ | /dɪˈbeɪt/ | 🗣️
consensus | sự đồng thuận | /kənˈsensəs/ | /kənˈsensəs/ | 🙌
treaty | hiệp ước | /ˈtriːti/ | /ˈtriːti/ | 🖋️
alliance | khối đồng minh | /əˈlaɪəns/ | /əˈlaɪəns/ | 🛡️
sovereignty | chủ quyền | /ˈsɑːvrənti/ | /ˈsɒvrənti/ | 🚩
independence | sự độc lập | /ˌɪndɪˈpendəns/ | /ˌɪndɪˈpendəns/ | 🗽
colony | thuộc địa | /ˈkɑːləni/ | /ˈkɒləni/ | 🐜
empire | đế chế | /ˈempaɪɚ/ | /ˈempaɪə/ | 🏰
aristocracy | tầng lớp quý tộc | /ˌerɪˈstɑːkrəsi/ | /ˌærɪˈstɒkrəsi/ | 🤴
hierarchy | hệ thống cấp bậc | /ˈhaɪɚɑːrki/ | /ˈhaɪərɑːki/ | 🪜
bureaucracy | bộ máy quan liêu | /bjʊˈrɑːkrəsi/ | /bjʊəˈrɒkrəsi/ | 🗄️
privilege | đặc quyền | /ˈprɪvəlɪdʒ/ | /ˈprɪvəlɪdʒ/ | 🥇
charity | từ thiện | /ˈtʃerɪti/ | /ˈtʃærɪti/ | 💝
donation | sự quyên góp | /doʊˈneɪʃən/ | /dəʊˈneɪʃən/ | 🩸
volunteer | tình nguyện viên | /ˌvɑːlənˈtɪr/ | /ˌvɒlənˈtɪə/ | 🙋
welfare | phúc lợi | /ˈwelfer/ | /ˈwelfeə/ | 🏥
globalization | toàn cầu hóa | /ˌɡloʊbəlɪˈzeɪʃən/ | /ˌɡləʊbəlaɪˈzeɪʃən/ | 🌐
urbanization | đô thị hóa | /ˌɝːbənəˈzeɪʃən/ | /ˌɜːbənaɪˈzeɪʃən/ | 🏙️
privacy | sự riêng tư | /ˈpraɪvəsi/ | /ˈprɪvəsi/ | 🔒
espionage | hoạt động gián điệp | /ˈespiənɑːʒ/ | /ˈespiənɑːʒ/ | 🕵️
warfare | chiến tranh | /ˈwɔːrfer/ | /ˈwɔːfeə/ | 💣
weapon | vũ khí | /ˈwepən/ | /ˈwepən/ | 🗡️
ceasefire | ngừng bắn | /ˈsiːsfaɪɚ/ | /ˈsiːsfaɪə/ | 🏳️
veteran | cựu chiến binh | /ˈvetɚən/ | /ˈvetərən/ | 🎖️
tradition | truyền thống | /trəˈdɪʃən/ | /trəˈdɪʃən/ | 🎎
ritual | nghi lễ | /ˈrɪtʃuəl/ | /ˈrɪtʃuəl/ | 🕯️
religion | tôn giáo | /rɪˈlɪdʒən/ | /rɪˈlɪdʒən/ | 🛐
indigenous | bản địa | /ɪnˈdɪdʒənəs/ | /ɪnˈdɪdʒənəs/ | 🛖
multicultural | đa văn hóa | /ˌmʌltiˈkʌltʃɚəl/ | /ˌmʌltiˈkʌltʃərəl/ | 🎏
census | điều tra dân số | /ˈsensəs/ | /ˈsensəs/ | 📋
jury | bồi thẩm đoàn | /ˈdʒʊri/ | /ˈdʒʊəri/ | 🧑‍⚖️
verdict | phán quyết | /ˈvɝːdɪkt/ | /ˈvɜːdɪkt/ | 🔨
prosecution | sự truy tố | /ˌprɑːsɪˈkjuːʃən/ | /ˌprɒsɪˈkjuːʃən/ | 👨‍⚖️
imprisonment | sự giam cầm | /ɪmˈprɪzənmənt/ | /ɪmˈprɪzənmənt/ | ⛓️
punishment | hình phạt | /ˈpʌnɪʃmənt/ | /ˈpʌnɪʃmənt/ | 👮
fraud | sự lừa đảo | /frɔːd/ | /frɔːd/ | 🎣
vandalism | sự phá hoại | /ˈvændəlɪzəm/ | /ˈvændəlɪzəm/ | 🪓
recycling | tái chế | /ˌriːˈsaɪklɪŋ/ | /ˌriːˈsaɪklɪŋ/ | ♻️
renewable | có thể tái tạo | /rɪˈnuːəbəl/ | /rɪˈnjuːəbəl/ | 🔋
emission | khí thải | /ɪˈmɪʃən/ | /ɪˈmɪʃən/ | 🏭
conservation | sự bảo tồn | /ˌkɑːnsɚˈveɪʃən/ | /ˌkɒnsəˈveɪʃən/ | 🌳
biodiversity | đa dạng sinh học | /ˌbaɪoʊdaɪˈvɝːsɪti/ | /ˌbaɪəʊdaɪˈvɜːsɪti/ | 🦋
deforestation | nạn phá rừng | /dɪˌfɔːrɪˈsteɪʃən/ | /dɪˌfɒrɪˈsteɪʃən/ | 🪵
literacy | biết đọc biết viết | /ˈlɪtɚəsi/ | /ˈlɪtərəsi/ | 📖
curriculum | chương trình học | /kəˈrɪkjələm/ | /kəˈrɪkjʊləm/ | 📚
generation | thế hệ | /ˌdʒenəˈreɪʃən/ | /ˌdʒenəˈreɪʃən/ | 👵
community | cộng đồng | /kəˈmjuːnɪti/ | /kəˈmjuːnɪti/ | 🏘️
## Medicine | Y khoa
vaccination | tiêm chủng | /ˌvæksɪˈneɪʃən/ | /ˌvæksɪˈneɪʃən/ | 💉
stethoscope | ống nghe y tế | /ˈsteθəskoʊp/ | /ˈsteθəskəʊp/ | 🩺
crutch | cái nạng | /krʌtʃ/ | /krʌtʃ/ | 🩼
genetics | di truyền học | /dʒəˈnetɪks/ | /dʒəˈnetɪks/ | 🧬
anatomy | giải phẫu học | /əˈnætəmi/ | /əˈnætəmi/ | 🫀
respiratory | thuộc về hô hấp | /ˈrespɚətɔːri/ | /rɪˈspɪrətəri/ | 🫁
epidemic | dịch bệnh | /ˌepɪˈdemɪk/ | /ˌepɪˈdemɪk/ | 😷
diagnosis | sự chẩn đoán | /ˌdaɪəɡˈnoʊsɪs/ | /ˌdaɪəɡˈnəʊsɪs/ | 🩻
surgery | ca phẫu thuật | /ˈsɝːdʒɚi/ | /ˈsɜːdʒəri/ | 🔪
surgeon | bác sĩ phẫu thuật | /ˈsɝːdʒən/ | /ˈsɜːdʒən/ | 🧑‍⚕️
paramedic | nhân viên cấp cứu | /ˌperəˈmedɪk/ | /ˌpærəˈmedɪk/ | 🚑
pharmacist | dược sĩ | /ˈfɑːrməsɪst/ | /ˈfɑːməsɪst/ | 💊
therapist | nhà trị liệu | /ˈθerəpɪst/ | /ˈθerəpɪst/ | 🛋️
psychiatrist | bác sĩ tâm thần | /saɪˈkaɪətrɪst/ | /saɪˈkaɪətrɪst/ | 🧠
pediatrician | bác sĩ nhi | /ˌpiːdiəˈtrɪʃən/ | /ˌpiːdiəˈtrɪʃən/ | 👶
midwife | nữ hộ sinh | /ˈmɪdwaɪf/ | /ˈmɪdwaɪf/ | 🤱
emergency room | phòng cấp cứu | /ɪˈmɝːdʒənsi ruːm/ | /ɪˈmɜːdʒənsi ruːm/ | 🚨
anesthesia | gây mê | /ˌænəsˈθiːʒə/ | /ˌænəsˈθiːziə/ | 😴
syringe | ống tiêm | /səˈrɪndʒ/ | /səˈrɪndʒ/ | 💉
injection | mũi tiêm | /ɪnˈdʒekʃən/ | /ɪnˈdʒekʃən/ | 💉
prescription | đơn thuốc | /prɪˈskrɪpʃən/ | /prɪˈskrɪpʃən/ | 📝
antibiotic | thuốc kháng sinh | /ˌæntibaɪˈɑːtɪk/ | /ˌæntibaɪˈɒtɪk/ | 💊
painkiller | thuốc giảm đau | /ˈpeɪnkɪlɚ/ | /ˈpeɪnkɪlə/ | 💊
capsule | viên nang | /ˈkæpsəl/ | /ˈkæpsjuːl/ | 💊
dosage | liều lượng | /ˈdoʊsɪdʒ/ | /ˈdəʊsɪdʒ/ | 🥄
side effect | tác dụng phụ | /saɪd ɪˈfekt/ | /saɪd ɪˈfekt/ | ⚠️
remedy | phương thuốc | /ˈremədi/ | /ˈremədi/ | 🍵
treatment | sự điều trị | /ˈtriːtmənt/ | /ˈtriːtmənt/ | 🩹
therapy | liệu pháp | /ˈθerəpi/ | /ˈθerəpi/ | 💆
rehabilitation | phục hồi chức năng | /ˌriːəˌbɪləˈteɪʃən/ | /ˌriːəˌbɪlɪˈteɪʃən/ | 🏋️
recovery | sự bình phục | /rɪˈkʌvɚi/ | /rɪˈkʌvəri/ | 📈
relapse | sự tái phát | /rɪˈlæps/ | /rɪˈlæps/ | 📉
symptom | triệu chứng | /ˈsɪmptəm/ | /ˈsɪmptəm/ | 🤒
inflammation | sự viêm | /ˌɪnfləˈmeɪʃən/ | /ˌɪnfləˈmeɪʃən/ | 🔥
infection | sự nhiễm trùng | /ɪnˈfekʃən/ | /ɪnˈfekʃən/ | 🦠
contagious | dễ lây | /kənˈteɪdʒəs/ | /kənˈteɪdʒəs/ | 🤧
quarantine | cách ly | /ˈkwɔːrəntiːn/ | /ˈkwɒrəntiːn/ | 🚷
pandemic | đại dịch | /pænˈdemɪk/ | /pænˈdemɪk/ | 🌍
outbreak | sự bùng phát | /ˈaʊtbreɪk/ | /ˈaʊtbreɪk/ | 💥
immunity | sự miễn dịch | /ɪˈmjuːnɪti/ | /ɪˈmjuːnɪti/ | 🛡️
antibody | kháng thể | /ˈæntɪbɑːdi/ | /ˈæntɪbɒdi/ | 🛡️
allergy | dị ứng | /ˈælɚdʒi/ | /ˈælədʒi/ | 🤧
asthma | hen suyễn | /ˈæzmə/ | /ˈæzmə/ | 🌬️
pneumonia | viêm phổi | /nuˈmoʊnjə/ | /njuˈməʊnjə/ | 🫁
influenza | bệnh cúm | /ˌɪnfluˈenzə/ | /ˌɪnfluˈenzə/ | 🥶
diabetes | bệnh tiểu đường | /ˌdaɪəˈbiːtiz/ | /ˌdaɪəˈbiːtiz/ | 🍬
obesity | béo phì | /oʊˈbiːsəti/ | /əʊˈbiːsəti/ | 🍔
cancer | ung thư | /ˈkænsɚ/ | /ˈkænsə/ | 🎗️
tumor | khối u | /ˈtuːmɚ/ | /ˈtjuːmə/ | 🩻
paralysis | sự tê liệt | /pəˈræləsɪs/ | /pəˈræləsɪs/ | 🧑‍🦽
heart attack | cơn đau tim | /hɑːrt əˈtæk/ | /hɑːt əˈtæk/ | 💔
cardiovascular | thuộc tim mạch | /ˌkɑːrdioʊˈvæskjəlɚ/ | /ˌkɑːdiəʊˈvæskjʊlə/ | ❤️
artery | động mạch | /ˈɑːrtɚi/ | /ˈɑːtəri/ | 🫀
vein | tĩnh mạch | /veɪn/ | /veɪn/ | 🩸
pulse | mạch đập | /pʌls/ | /pʌls/ | 💓
blood pressure | huyết áp | /blʌd ˈpreʃɚ/ | /blʌd ˈpreʃə/ | 🩺
transfusion | sự truyền máu | /trænsˈfjuːʒən/ | /trænsˈfjuːʒən/ | 🩸
donor | người hiến tặng | /ˈdoʊnɚ/ | /ˈdəʊnə/ | 🎁
transplant | cấy ghép | /ˈtrænsplænt/ | /ˈtrænsplɑːnt/ | 🫀
kidney | quả thận | /ˈkɪdni/ | /ˈkɪdni/ | 🫘
liver | lá gan | /ˈlɪvɚ/ | /ˈlɪvə/ | 🍺
digestion | sự tiêu hóa | /daɪˈdʒestʃən/ | /daɪˈdʒestʃən/ | 🍽️
metabolism | sự trao đổi chất | /məˈtæbəlɪzəm/ | /məˈtæbəlɪzəm/ | 🔥
hormone | hoóc môn | /ˈhɔːrmoʊn/ | /ˈhɔːməʊn/ | ⚗️
nervous system | hệ thần kinh | /ˈnɝːvəs ˈsɪstəm/ | /ˈnɜːvəs ˈsɪstəm/ | ⚡
spine | cột sống | /spaɪn/ | /spaɪn/ | 🦴
fracture | gãy xương | /ˈfræktʃɚ/ | /ˈfræktʃə/ | 🦴
sprain | bong gân | /spreɪn/ | /spreɪn/ | 🦶
bruise | vết bầm | /bruːz/ | /bruːz/ | 🟣
wound | vết thương | /wuːnd/ | /wuːnd/ | 🩹
scar | vết sẹo | /skɑːr/ | /skɑː/ | 🏴‍☠️
blister | vết phồng rộp | /ˈblɪstɚ/ | /ˈblɪstə/ | 🥾
swelling | chỗ sưng | /ˈswelɪŋ/ | /ˈswelɪŋ/ | 🎈
rash | phát ban | /ræʃ/ | /ræʃ/ | 🔴
itch | ngứa | /ɪtʃ/ | /ɪtʃ/ | 🦟
dizziness | sự chóng mặt | /ˈdɪzinəs/ | /ˈdɪzinəs/ | 😵‍💫
fainting | ngất xỉu | /ˈfeɪntɪŋ/ | /ˈfeɪntɪŋ/ | 😵
unconscious | bất tỉnh | /ʌnˈkɑːnʃəs/ | /ʌnˈkɒnʃəs/ | 💤
coma | hôn mê | /ˈkoʊmə/ | /ˈkəʊmə/ | 🛌
insomnia | mất ngủ | /ɪnˈsɑːmniə/ | /ɪnˈsɒmniə/ | 🌃
migraine | đau nửa đầu | /ˈmaɪɡreɪn/ | /ˈmaɪɡreɪn/ | 🤕
concussion | chấn động não | /kənˈkʌʃən/ | /kənˈkʌʃən/ | 🥊
dementia | sa sút trí tuệ | /dɪˈmenʃə/ | /dɪˈmenʃə/ | 👴
depression | trầm cảm | /dɪˈpreʃən/ | /dɪˈpreʃən/ | 🌧️
anxiety | chứng lo âu | /æŋˈzaɪəti/ | /æŋˈzaɪəti/ | 😰
disorder | chứng rối loạn | /dɪˈsɔːrdɚ/ | /dɪˈsɔːdə/ | 🌀
disability | khuyết tật | /ˌdɪsəˈbɪlɪti/ | /ˌdɪsəˈbɪlɪti/ | ♿
prosthesis | bộ phận giả | /prɑːsˈθiːsɪs/ | /prɒsˈθiːsɪs/ | 🦿
hearing aid | máy trợ thính | /ˈhɪrɪŋ eɪd/ | /ˈhɪərɪŋ eɪd/ | 🦻
ultrasound | siêu âm | /ˈʌltrəsaʊnd/ | /ˈʌltrəsaʊnd/ | 🤰
biopsy | sinh thiết | /ˈbaɪɑːpsi/ | /ˈbaɪɒpsi/ | 🔬
checkup | khám tổng quát | /ˈtʃekʌp/ | /ˈtʃekʌp/ | 📋
hygiene | vệ sinh | /ˈhaɪdʒiːn/ | /ˈhaɪdʒiːn/ | 🧼
disinfectant | chất khử trùng | /dɪsɪnˈfektənt/ | /dɪsɪnˈfektənt/ | 🧴
sterile | vô trùng | /ˈsterəl/ | /ˈsteraɪl/ | 🧤
malnutrition | suy dinh dưỡng | /ˌmælnuˈtrɪʃən/ | /ˌmælnjuˈtrɪʃən/ | 🥣
vitamin | vitamin | /ˈvaɪtəmɪn/ | /ˈvɪtəmɪn/ | 🍊
dehydration | mất nước | /ˌdiːhaɪˈdreɪʃən/ | /ˌdiːhaɪˈdreɪʃən/ | 🏜️
pregnancy | thai kỳ | /ˈpreɡnənsi/ | /ˈpreɡnənsi/ | 🤰
embryo | phôi thai | /ˈembrioʊ/ | /ˈembriəʊ/ | 🥚

# C2
## Animal traits | Tính cách loài vật
cunning | xảo quyệt | /ˈkʌnɪŋ/ | /ˈkʌnɪŋ/ | 🦊
sluggish | chậm chạp, lờ đờ | /ˈslʌɡɪʃ/ | /ˈslʌɡɪʃ/ | 🦥
industrious | cần cù | /ɪnˈdʌstriəs/ | /ɪnˈdʌstriəs/ | 🐝
venomous | có nọc độc | /ˈvenəməs/ | /ˈvenəməs/ | 🐍
flamboyant | sặc sỡ, phô trương | /flæmˈbɔɪənt/ | /flæmˈbɔɪənt/ | 🦚
nocturnal | hoạt động về đêm | /nɑːkˈtɝːnəl/ | /nɒkˈtɜːnəl/ | 🦇
docile | hiền, dễ bảo | /ˈdɑːsəl/ | /ˈdəʊsaɪl/ | 🐑
majestic | oai vệ | /məˈdʒestɪk/ | /məˈdʒestɪk/ | 🦅
ferocious | hung tợn | /fəˈroʊʃəs/ | /fəˈrəʊʃəs/ | 🐯
predatory | săn mồi | /ˈpredətɔːri/ | /ˈpredətəri/ | 🦈
voracious | phàm ăn | /vɔːˈreɪʃəs/ | /vɔːˈreɪʃəs/ | 🐊
ravenous | đói cồn cào | /ˈrævənəs/ | /ˈrævənəs/ | 🐺
carnivorous | ăn thịt | /kɑːrˈnɪvɚəs/ | /kɑːˈnɪvərəs/ | 🥩
herbivorous | ăn cỏ | /hɚˈbɪvɚəs/ | /həˈbɪvərəs/ | 🐄
omnivorous | ăn tạp | /ɑːmˈnɪvɚəs/ | /ɒmˈnɪvərəs/ | 🐻
feral | hoang, sống hoang | /ˈferəl/ | /ˈferəl/ | 🐈‍⬛
domesticated | được thuần hóa | /dəˈmestɪkeɪtɪd/ | /dəˈmestɪkeɪtɪd/ | 🐕
tame | thuần, dễ bảo | /teɪm/ | /teɪm/ | 🐎
agile | nhanh nhẹn | /ˈædʒəl/ | /ˈædʒaɪl/ | 🐆
nimble | lanh lẹ | /ˈnɪmbəl/ | /ˈnɪmbəl/ | 🐿️
graceful | duyên dáng | /ˈɡreɪsfəl/ | /ˈɡreɪsfəl/ | 🦢
cumbersome | cồng kềnh | /ˈkʌmbɚsəm/ | /ˈkʌmbəsəm/ | 🦛
lumbering | nặng nề, ì ạch | /ˈlʌmbɚɪŋ/ | /ˈlʌmbərɪŋ/ | 🦏
gargantuan | khổng lồ | /ɡɑːrˈɡæntʃuən/ | /ɡɑːˈɡæntʃuən/ | 🐋
colossal | to lớn đồ sộ | /kəˈlɑːsəl/ | /kəˈlɒsəl/ | 🦣
minuscule | bé tí | /ˈmɪnəskjuːl/ | /ˈmɪnəskjuːl/ | 🐜
diminutive | nhỏ xíu | /dɪˈmɪnjətɪv/ | /dɪˈmɪnjətɪv/ | 🐁
gregarious | sống bầy đàn | /ɡrəˈɡeriəs/ | /ɡrəˈɡeəriəs/ | 🐧
solitary | sống đơn độc | /ˈsɑːlɪteri/ | /ˈsɒlətəri/ | 🦉
territorial | có tính lãnh thổ | /ˌterɪˈtɔːriəl/ | /ˌterɪˈtɔːriəl/ | 🦁
aggressive | hung hăng | /əˈɡresɪv/ | /əˈɡresɪv/ | 🐂
skittish | dễ hoảng sợ | /ˈskɪtɪʃ/ | /ˈskɪtɪʃ/ | 🐇
elusive | khó bắt gặp | /ɪˈluːsɪv/ | /ɪˈluːsɪv/ | 🦎
stealthy | lén lút | /ˈstelθi/ | /ˈstelθi/ | 🐅
vigilant | cảnh giác | /ˈvɪdʒɪlənt/ | /ˈvɪdʒɪlənt/ | 🦅
wary | thận trọng, dè chừng | /ˈweri/ | /ˈweəri/ | 🦌
inquisitive | tò mò, ham tìm hiểu | /ɪnˈkwɪzɪtɪv/ | /ɪnˈkwɪzɪtɪv/ | 🐒
sagacious | khôn ngoan | /səˈɡeɪʃəs/ | /səˈɡeɪʃəs/ | 🐘
astute | sắc sảo | /əˈstuːt/ | /əˈstjuːt/ | 🧠
shrewd | khôn khéo | /ʃruːd/ | /ʃruːd/ | 🦊
treacherous | phản trắc | /ˈtretʃɚəs/ | /ˈtretʃərəs/ | 🐍
loyal | trung thành | /ˈlɔɪəl/ | /ˈlɔɪəl/ | 🐶
steadfast | kiên định | /ˈstedfæst/ | /ˈstedfæst/ | 🫏
obedient | vâng lời | /oʊˈbiːdiənt/ | /əʊˈbiːdiənt/ | 🦮
obstinate | ngoan cố | /ˈɑːbstɪnət/ | /ˈɒbstɪnət/ | 🐐
belligerent | hiếu chiến | /bɪˈlɪdʒɚənt/ | /bɪˈlɪdʒərənt/ | 🐓
placid | điềm đạm | /ˈplæsɪd/ | /ˈplæsɪd/ | 🐮
meek | ngoan ngoãn, nhu mì | /miːk/ | /miːk/ | 🐑
indolent | biếng nhác | /ˈɪndələnt/ | /ˈɪndələnt/ | 🐼
tireless | không biết mệt | /ˈtaɪɚləs/ | /ˈtaɪələs/ | 🐝
relentless | không ngừng nghỉ | /rɪˈlentlɪs/ | /rɪˈlentlɪs/ | 🐺
resilient | kiên cường | /rɪˈzɪljənt/ | /rɪˈzɪljənt/ | 🐫
hardy | chịu đựng giỏi | /ˈhɑːrdi/ | /ˈhɑːdi/ | 🦙
robust | cường tráng | /roʊˈbʌst/ | /rəʊˈbʌst/ | 🐃
amphibious | lưỡng cư | /æmˈfɪbiəs/ | /æmˈfɪbiəs/ | 🐸
aquatic | sống dưới nước | /əˈkwɑːtɪk/ | /əˈkwætɪk/ | 🐟
arboreal | sống trên cây | /ɑːrˈbɔːriəl/ | /ɑːˈbɔːriəl/ | 🐨
terrestrial | sống trên cạn | /təˈrestriəl/ | /təˈrestriəl/ | 🦘
airborne | bay trên không | /ˈerbɔːrn/ | /ˈeəbɔːn/ | 🦆
migratory | di trú | /ˈmaɪɡrətɔːri/ | /ˈmaɪɡrətəri/ | 🪿
sedentary | ít vận động | /ˈsedənteri/ | /ˈsedəntəri/ | 🐌
gluttonous | tham ăn | /ˈɡlʌtənəs/ | /ˈɡlʌtənəs/ | 🐷
iridescent | óng ánh nhiều màu | /ˌɪrɪˈdesənt/ | /ˌɪrɪˈdesənt/ | 🪲
mottled | lốm đốm | /ˈmɑːtəld/ | /ˈmɒtəld/ | 🐆
shaggy | lông xù | /ˈʃæɡi/ | /ˈʃæɡi/ | 🐏
sleek | bóng mượt | /sliːk/ | /sliːk/ | 🦭
bristly | lông cứng tua tủa | /ˈbrɪsli/ | /ˈbrɪsli/ | 🐗
scaly | có vảy | /ˈskeɪli/ | /ˈskeɪli/ | 🐉
slimy | nhớp nháp | /ˈslaɪmi/ | /ˈslaɪmi/ | 🐙
spiny | có gai | /ˈspaɪni/ | /ˈspaɪni/ | 🦔
plump | mũm mĩm | /plʌmp/ | /plʌmp/ | 🐹
gaunt | gầy hốc hác | /ɡɔːnt/ | /ɡɔːnt/ | 💀
sinewy | gân guốc | /ˈsɪnjui/ | /ˈsɪnjui/ | 🐎
muscular | vạm vỡ | /ˈmʌskjəlɚ/ | /ˈmʌskjʊlə/ | 🦍
buoyant | nổi trên nước | /ˈbɔɪənt/ | /ˈbɔɪənt/ | 🦦
slithering | trườn | /ˈslɪðɚɪŋ/ | /ˈslɪðərɪŋ/ | 🐍
lurking | rình rập | /ˈlɝːkɪŋ/ | /ˈlɜːkɪŋ/ | 🐊
prowling | lảng vảng săn mồi | /ˈpraʊlɪŋ/ | /ˈpraʊlɪŋ/ | 🐈
parasitic | ký sinh | /ˌperəˈsɪtɪk/ | /ˌpærəˈsɪtɪk/ | 🦟
symbiotic | cộng sinh | /ˌsɪmbaɪˈɑːtɪk/ | /ˌsɪmbaɪˈɒtɪk/ | 🐠
prolific | sinh sôi nhiều | /proʊˈlɪfɪk/ | /prəʊˈlɪfɪk/ | 🐰
maternal | thuộc về mẹ | /məˈtɝːnəl/ | /məˈtɜːnəl/ | 🦘
nurturing | chăm bẵm | /ˈnɝːtʃɚɪŋ/ | /ˈnɜːtʃərɪŋ/ | 🐔
metamorphosis | sự biến thái | /ˌmetəˈmɔːrfəsɪs/ | /ˌmetəˈmɔːfəsɪs/ | 🦋
raucous | ồn ào chói tai | /ˈrɔːkəs/ | /ˈrɔːkəs/ | 🐦‍⬛
shrill | the thé | /ʃrɪl/ | /ʃrɪl/ | 🦗
melodious | du dương | /məˈloʊdiəs/ | /məˈləʊdiəs/ | 🐦
mimicry | sự bắt chước | /ˈmɪmɪkri/ | /ˈmɪmɪkri/ | 🦜
imposing | bệ vệ | /ɪmˈpoʊzɪŋ/ | /ɪmˈpəʊzɪŋ/ | 🫎
formidable | đáng gờm | /ˈfɔːrmɪdəbəl/ | /ˈfɔːmɪdəbəl/ | 🐻‍❄️
menacing | đầy đe dọa | /ˈmenɪsɪŋ/ | /ˈmenɪsɪŋ/ | 👹
innocuous | vô hại | /ɪˈnɑːkjuəs/ | /ɪˈnɒkjuəs/ | 🐞
toxic | độc hại | /ˈtɑːksɪk/ | /ˈtɒksɪk/ | 🐡
lethal | gây chết người | /ˈliːθəl/ | /ˈliːθəl/ | ☠️
endearing | đáng yêu | /ɪnˈdɪrɪŋ/ | /ɪnˈdɪərɪŋ/ | 🥰
clumsy | vụng về | /ˈklʌmzi/ | /ˈklʌmzi/ | 🐘
ungainly | lóng ngóng | /ʌnˈɡeɪnli/ | /ʌnˈɡeɪnli/ | 🦒
sprightly | hoạt bát | /ˈspraɪtli/ | /ˈspraɪtli/ | 🐿️
haughty | kiêu kỳ | /ˈhɔːti/ | /ˈhɔːti/ | 🦩
monstrous | quái dị | /ˈmɑːnstrəs/ | /ˈmɒnstrəs/ | 👾
## Time and space | Thời gian, vũ trụ
ephemeral | phù du, chóng tàn | /ɪˈfemɚəl/ | /ɪˈfemərəl/ | 🫧
celestial | thuộc về bầu trời | /səˈlestʃəl/ | /səˈlestʃəl/ | 🪐
primordial | nguyên thủy | /praɪˈmɔːrdiəl/ | /praɪˈmɔːdiəl/ | 🦕
perpetual | vĩnh viễn | /pɚˈpetʃuəl/ | /pəˈpetʃuəl/ | ♾️
obsolete | lỗi thời | /ˌɑːbsəˈliːt/ | /ˌɒbsəˈliːt/ | 💾
imminent | sắp xảy ra | /ˈɪmɪnənt/ | /ˈɪmɪnənt/ | ⏳
luminous | tỏa sáng | /ˈluːmɪnəs/ | /ˈluːmɪnəs/ | ✨
trajectory | quỹ đạo bay | /trəˈdʒektɚi/ | /trəˈdʒektəri/ | 🚀
eternal | vĩnh cửu | /ɪˈtɝːnəl/ | /ɪˈtɜːnəl/ | ♾️
infinite | vô tận | /ˈɪnfɪnət/ | /ˈɪnfɪnət/ | 🌌
transient | thoáng qua | /ˈtrænʒənt/ | /ˈtrænziənt/ | 💨
fleeting | chóng qua | /ˈfliːtɪŋ/ | /ˈfliːtɪŋ/ | 🌠
momentary | chốc lát | /ˈmoʊmənteri/ | /ˈməʊməntəri/ | ⚡
incessant | không ngớt | /ɪnˈsesənt/ | /ɪnˈsesənt/ | 🔁
interminable | dài lê thê | /ɪnˈtɝːmɪnəbəl/ | /ɪnˈtɜːmɪnəbəl/ | 🐌
intermittent | ngắt quãng | /ˌɪntɚˈmɪtənt/ | /ˌɪntəˈmɪtənt/ | ⏯️
sporadic | rời rạc, lác đác | /spəˈrædɪk/ | /spəˈrædɪk/ | 🌦️
cyclical | theo chu kỳ | /ˈsaɪklɪkəl/ | /ˈsaɪklɪkəl/ | 🔄
sequential | tuần tự | /səˈkwenʃəl/ | /səˈkwenʃəl/ | 🔢
simultaneous | đồng thời | /ˌsaɪməlˈteɪniəs/ | /ˌsɪməlˈteɪniəs/ | ⏱️
chronological | theo thứ tự thời gian | /ˌkrɑːnəˈlɑːdʒɪkəl/ | /ˌkrɒnəˈlɒdʒɪkəl/ | 📅
anachronism | sự lạc thời | /əˈnækrənɪzəm/ | /əˈnækrənɪzəm/ | 🦕
antiquity | thời cổ đại | /ænˈtɪkwɪti/ | /ænˈtɪkwɪti/ | 🏺
archaic | cổ xưa, lỗi thời | /ɑːrˈkeɪɪk/ | /ɑːˈkeɪɪk/ | 📜
prehistoric | tiền sử | /ˌpriːhɪˈstɔːrɪk/ | /ˌpriːhɪˈstɒrɪk/ | 🦖
medieval | thời trung cổ | /ˌmiːdiˈiːvəl/ | /ˌmediˈiːvəl/ | 🏰
contemporary | đương đại | /kənˈtempɚeri/ | /kənˈtempərəri/ | 📱
futuristic | thuộc về tương lai | /ˌfjuːtʃəˈrɪstɪk/ | /ˌfjuːtʃəˈrɪstɪk/ | 🤖
forthcoming | sắp tới | /ˈfɔːrθkʌmɪŋ/ | /ˈfɔːθkʌmɪŋ/ | 🔜
impending | sắp ập đến | /ɪmˈpendɪŋ/ | /ɪmˈpendɪŋ/ | ⛈️
inevitable | không thể tránh | /ɪˈnevɪtəbəl/ | /ɪˈnevɪtəbəl/ | ⏰
overdue | quá hạn | /ˌoʊvɚˈduː/ | /ˌəʊvəˈdjuː/ | 🗓️
belated | muộn màng | /bɪˈleɪtɪd/ | /bɪˈleɪtɪd/ | 🎂
premature | quá sớm | /ˌpriːməˈtʃʊr/ | /ˌpriːməˈtʃʊə/ | 🐣
posthumous | sau khi mất | /ˈpɑːstʃəməs/ | /ˈpɒstjʊməs/ | 🪦
millennium | thiên niên kỷ | /məˈleniəm/ | /məˈleniəm/ | ⏳
epoch | kỷ nguyên | /ˈepək/ | /ˈiːpɒk/ | 🗿
era | thời đại | /ˈɪrə/ | /ˈɪərə/ | 📻
interval | khoảng cách, quãng nghỉ | /ˈɪntɚvəl/ | /ˈɪntəvəl/ | ⏸️
duration | khoảng thời gian | /duˈreɪʃən/ | /djʊˈreɪʃən/ | ⏲️
twilight | hoàng hôn, chạng vạng | /ˈtwaɪlaɪt/ | /ˈtwaɪlaɪt/ | 🌆
solstice | điểm chí | /ˈsɔːlstɪs/ | /ˈsɒlstɪs/ | ☀️
equinox | điểm phân | /ˈiːkwɪnɑːks/ | /ˈekwɪnɒks/ | 🌗
cosmos | vũ trụ bao la | /ˈkɑːzmoʊs/ | /ˈkɒzmɒs/ | 🌌
nebula | tinh vân | /ˈnebjələ/ | /ˈnebjʊlə/ | 🌫️
constellation | chòm sao | /ˌkɑːnstɪˈleɪʃən/ | /ˌkɒnstɪˈleɪʃən/ | ✨
supernova | siêu tân tinh | /ˌsuːpɚˈnoʊvə/ | /ˌsuːpəˈnəʊvə/ | 💥
asteroid | tiểu hành tinh | /ˈæstɚɔɪd/ | /ˈæstərɔɪd/ | ☄️
interstellar | giữa các vì sao | /ˌɪntɚˈstelɚ/ | /ˌɪntəˈstelə/ | 🚀
extraterrestrial | ngoài trái đất | /ˌekstrətəˈrestriəl/ | /ˌekstrətəˈrestriəl/ | 👽
lunar | thuộc mặt trăng | /ˈluːnɚ/ | /ˈluːnə/ | 🌕
solar | thuộc mặt trời | /ˈsoʊlɚ/ | /ˈsəʊlə/ | 🌞
stellar | thuộc các vì sao | /ˈstelɚ/ | /ˈstelə/ | ⭐
zenith | thiên đỉnh, đỉnh cao | /ˈziːnɪθ/ | /ˈzenɪθ/ | 🔝
abyss | vực thẳm | /əˈbɪs/ | /əˈbɪs/ | 🕳️
vacuum | chân không | /ˈvækjum/ | /ˈvækjum/ | 🔘
expanse | vùng rộng lớn | /ɪkˈspæns/ | /ɪkˈspæns/ | 🌊
dimension | chiều không gian | /dɪˈmenʃən/ | /daɪˈmenʃən/ | 🧊
black hole | hố đen | /blæk hoʊl/ | /blæk həʊl/ | 🕳️
propulsion | lực đẩy | /prəˈpʌlʃən/ | /prəˈpʌlʃən/ | 🚀
acceleration | gia tốc | /əkˌseləˈreɪʃən/ | /əkˌseləˈreɪʃən/ | 🏎️
momentum | đà, động lượng | /moʊˈmentəm/ | /məʊˈmentəm/ | 🎳
inertia | quán tính | /ɪˈnɝːʃə/ | /ɪˈnɜːʃə/ | 🪨
rotate | xoay | /ˈroʊteɪt/ | /rəʊˈteɪt/ | 🔃
oscillate | dao động | /ˈɑːsɪleɪt/ | /ˈɒsɪleɪt/ | 〰️
hover | lơ lửng | /ˈhʌvɚ/ | /ˈhɒvə/ | 🚁
ascend | đi lên | /əˈsend/ | /əˈsend/ | 🎈
descend | đi xuống | /dɪˈsend/ | /dɪˈsend/ | 🪂
plummet | rơi thẳng | /ˈplʌmɪt/ | /ˈplʌmɪt/ | 📉
soar | bay vút lên | /sɔːr/ | /sɔː/ | 🦅
radiate | tỏa ra | /ˈreɪdieɪt/ | /ˈreɪdieɪt/ | 🔆
shimmer | lung linh | /ˈʃɪmɚ/ | /ˈʃɪmə/ | ✨
glimmer | le lói | /ˈɡlɪmɚ/ | /ˈɡlɪmə/ | 🕯️
incandescent | nóng sáng | /ˌɪnkənˈdesənt/ | /ˌɪnkənˈdesənt/ | 💡
radiant | rạng ngời | /ˈreɪdiənt/ | /ˈreɪdiənt/ | 🌟
opaque | mờ đục | /oʊˈpeɪk/ | /əʊˈpeɪk/ | 🌫️
translucent | trong mờ | /trænˈsluːsənt/ | /trænˈsluːsənt/ | 🫧
ethereal | thanh thoát, siêu trần | /ɪˈθɪriəl/ | /ɪˈθɪəriəl/ | 🧚
sublime | tuyệt mỹ | /səˈblaɪm/ | /səˈblaɪm/ | 🌄
desolate | hoang vắng | /ˈdesələt/ | /ˈdesələt/ | 🏜️
boundless | không giới hạn | /ˈbaʊndləs/ | /ˈbaʊndləs/ | 🌅
ubiquitous | có mặt khắp nơi | /juˈbɪkwɪtəs/ | /juˈbɪkwɪtəs/ | 🌐
dormant | ngủ yên | /ˈdɔːrmənt/ | /ˈdɔːmənt/ | 🌋
latent | tiềm ẩn | /ˈleɪtənt/ | /ˈleɪtənt/ | 🌱
nascent | mới chớm | /ˈneɪsənt/ | /ˈneɪsənt/ | 🐥
decay | sự mục rữa | /dɪˈkeɪ/ | /dɪˈkeɪ/ | 🍂
oblivion | sự lãng quên | /əˈblɪviən/ | /əˈblɪviən/ | 🌑
legacy | di sản để lại | /ˈleɡəsi/ | /ˈleɡəsi/ | 🎁
bygone | đã qua | /ˈbaɪɡɔːn/ | /ˈbaɪɡɒn/ | 📼
timeless | vượt thời gian | /ˈtaɪmləs/ | /ˈtaɪmləs/ | 💎
hindsight | sự nhìn lại | /ˈhaɪndsaɪt/ | /ˈhaɪndsaɪt/ | 🔙
foresight | tầm nhìn xa | /ˈfɔːrsaɪt/ | /ˈfɔːsaɪt/ | 🔭
retrospective | hồi tưởng | /ˌretrəˈspektɪv/ | /ˌretrəˈspektɪv/ | 📸
destiny | định mệnh | /ˈdestɪni/ | /ˈdestɪni/ | 🧭
reincarnation | sự tái sinh | /ˌriːɪnkɑːrˈneɪʃən/ | /ˌriːɪnkɑːˈneɪʃən/ | ☸️
chronicle | biên niên sử | /ˈkrɑːnɪkəl/ | /ˈkrɒnɪkəl/ | 📖
culmination | đỉnh điểm | /ˌkʌlmɪˈneɪʃən/ | /ˌkʌlmɪˈneɪʃən/ | 🏔️
demise | sự kết liễu | /dɪˈmaɪz/ | /dɪˈmaɪz/ | ⚰️
inception | sự khởi đầu | /ɪnˈsepʃən/ | /ɪnˈsepʃən/ | 🎬
pivotal | then chốt | /ˈpɪvətəl/ | /ˈpɪvətəl/ | 🔑
## Gastronomy | Ẩm thực
delicacy | cao lương mỹ vị | /ˈdelɪkəsi/ | /ˈdelɪkəsi/ | 🍣
pungent | hăng, nồng | /ˈpʌndʒənt/ | /ˈpʌndʒənt/ | 🧄
succulent | mọng, ngon ngọt | /ˈsʌkjələnt/ | /ˈsʌkjələnt/ | 🥩
effervescent | sủi bọt | /ˌefɚˈvesənt/ | /ˌefəˈvesənt/ | 🥤
crustacean | động vật giáp xác | /krʌˈsteɪʃən/ | /krʌˈsteɪʃən/ | 🦞
confectionery | bánh kẹo | /kənˈfekʃəneri/ | /kənˈfekʃənəri/ | 🍬
condiment | gia vị chấm, rắc | /ˈkɑːndɪmənt/ | /ˈkɒndɪmənt/ | 🧂
piquant | cay nồng kích thích | /ˈpiːkənt/ | /ˈpiːkənt/ | 🌶️
palatable | vừa miệng | /ˈpælətəbəl/ | /ˈpælətəbəl/ | 👌
delectable | thơm ngon | /dɪˈlektəbəl/ | /dɪˈlektəbəl/ | 🍰
scrumptious | ngon tuyệt cú mèo | /ˈskrʌmpʃəs/ | /ˈskrʌmpʃəs/ | 🤤
sumptuous | thịnh soạn | /ˈsʌmptʃuəs/ | /ˈsʌmptʃuəs/ | 🍽️
appetizing | kích thích vị giác | /ˈæpɪtaɪzɪŋ/ | /ˈæpɪtaɪzɪŋ/ | 😋
insipid | nhạt nhẽo | /ɪnˈsɪpɪd/ | /ɪnˈsɪpɪd/ | 😐
bland | nhạt | /blænd/ | /blænd/ | 🍚
savory | đậm đà, mặn | /ˈseɪvɚi/ | /ˈseɪvəri/ | 🥨
umami | vị ngọt thịt | /uːˈmɑːmi/ | /uːˈmɑːmi/ | 🍄
tangy | chua dịu | /ˈtæŋi/ | /ˈtæŋi/ | 🍊
zesty | đậm vị, tươi mát | /ˈzesti/ | /ˈzesti/ | 🍋
tart | chua gắt | /tɑːrt/ | /tɑːt/ | 🍒
acrid | hắc, cay nồng | /ˈækrɪd/ | /ˈækrɪd/ | 🚬
rancid | ôi | /ˈrænsɪd/ | /ˈrænsɪd/ | 🤢
stale | cũ, ỉu | /steɪl/ | /steɪl/ | 🥖
crumbly | dễ vụn | /ˈkrʌmbli/ | /ˈkrʌmbli/ | 🍪
flaky | tơi từng lớp | /ˈfleɪki/ | /ˈfleɪki/ | 🥐
creamy | béo mịn | /ˈkriːmi/ | /ˈkriːmi/ | 🍦
velvety | mịn như nhung | /ˈvelvɪti/ | /ˈvelvɪti/ | 🍫
gooey | dẻo dính | /ˈɡuːi/ | /ˈɡuːi/ | 🫠
viscous | sánh đặc | /ˈvɪskəs/ | /ˈvɪskəs/ | 🍯
gelatinous | dạng thạch | /dʒəˈlætɪnəs/ | /dʒəˈlætɪnəs/ | 🍮
chewy | dai | /ˈtʃuːi/ | /ˈtʃuːi/ | 🍬
lean | nạc | /liːn/ | /liːn/ | 🍗
charred | cháy xém | /tʃɑːrd/ | /tʃɑːd/ | 🔥
smoked | hun khói | /smoʊkt/ | /sməʊkt/ | 🥓
pickled | ngâm chua | /ˈpɪkəld/ | /ˈpɪkəld/ | 🥒
fermented | lên men | /fɚˈmentɪd/ | /fəˈmentɪd/ | 🫙
marinated | ướp | /ˈmerɪneɪtɪd/ | /ˈmærɪneɪtɪd/ | 🍢
braised | kho, om | /breɪzd/ | /breɪzd/ | 🍲
simmer | ninh nhỏ lửa | /ˈsɪmɚ/ | /ˈsɪmə/ | 🥘
blanch | chần | /blæntʃ/ | /blɑːntʃ/ | 🥦
knead | nhào bột | /niːd/ | /niːd/ | 👐
sprinkle | rắc | /ˈsprɪŋkəl/ | /ˈsprɪŋkəl/ | 🧂
glaze | lớp phủ bóng | /ɡleɪz/ | /ɡleɪz/ | 🍩
distill | chưng cất | /dɪˈstɪl/ | /dɪˈstɪl/ | ⚗️
infuse | ngâm, hãm | /ɪnˈfjuːz/ | /ɪnˈfjuːz/ | 🍵
caramelize | thắng đường | /ˈkerəməlaɪz/ | /ˈkærəməlaɪz/ | 🍮
culinary | thuộc nấu nướng | /ˈkʌlɪneri/ | /ˈkʌlɪnəri/ | 👩‍🍳
cuisine | nền ẩm thực | /kwɪˈziːn/ | /kwɪˈziːn/ | 🥢
gourmet | sành ăn | /ˈɡʊrmeɪ/ | /ˈɡʊəmeɪ/ | 🧑‍🍳
connoisseur | người sành sỏi | /ˌkɑːnəˈsɝː/ | /ˌkɒnəˈsɜː/ | 🧐
sommelier | chuyên gia rượu vang | /ˌsʌməlˈjeɪ/ | /səˈmelieɪ/ | 🍷
bistro | quán ăn nhỏ | /ˈbɪstroʊ/ | /ˈbɪstrəʊ/ | 🍴
banquet | yến tiệc | /ˈbæŋkwɪt/ | /ˈbæŋkwɪt/ | 🥂
feast | bữa tiệc lớn | /fiːst/ | /fiːst/ | 🍗
buffet | tiệc tự chọn | /bəˈfeɪ/ | /ˈbʊfeɪ/ | 🍱
appetizer | món khai vị | /ˈæpɪtaɪzɚ/ | /ˈæpɪtaɪzə/ | 🍤
dessert | món tráng miệng | /dɪˈzɝːt/ | /dɪˈzɜːt/ | 🍨
palate | khẩu vị | /ˈpælət/ | /ˈpælət/ | 👅
aroma | hương thơm | /əˈroʊmə/ | /əˈrəʊmə/ | 👃
seasoning | đồ nêm | /ˈsiːzənɪŋ/ | /ˈsiːzənɪŋ/ | 🧂
spice | gia vị | /spaɪs/ | /spaɪs/ | 🫚
saffron | nhụy hoa nghệ tây | /ˈsæfrən/ | /ˈsæfrən/ | 🌷
cinnamon | quế | /ˈsɪnəmən/ | /ˈsɪnəmən/ | 🪵
turmeric | nghệ | /ˈtɝːmərɪk/ | /ˈtɜːmərɪk/ | 🫚
vanilla | va ni | /vəˈnɪlə/ | /vəˈnɪlə/ | 🍦
truffle | nấm cục | /ˈtrʌfəl/ | /ˈtrʌfəl/ | 🍄
caviar | trứng cá muối | /ˈkæviɑːr/ | /ˈkæviɑː/ | ⚫
venison | thịt nai | /ˈvenɪsən/ | /ˈvenɪsən/ | 🦌
poultry | gia cầm | /ˈpoʊltri/ | /ˈpəʊltri/ | 🐔
fillet | miếng phi lê | /fɪˈleɪ/ | /ˈfɪlɪt/ | 🐟
broth | nước dùng | /brɔːθ/ | /brɒθ/ | 🍜
meringue | bánh trứng đường | /məˈræŋ/ | /məˈræŋ/ | ☁️
custard | kem trứng | /ˈkʌstɚd/ | /ˈkʌstəd/ | 🍮
sourdough | bánh mì men chua | /ˈsaʊɚdoʊ/ | /ˈsaʊədəʊ/ | 🍞
yeast | men nở | /jiːst/ | /jiːst/ | 🫧
gluten | gluten | /ˈɡluːtən/ | /ˈɡluːtən/ | 🌾
vegan | thuần chay | /ˈviːɡən/ | /ˈviːɡən/ | 🌱
vegetarian | người ăn chay | /ˌvedʒəˈteriːən/ | /ˌvedʒəˈteəriːən/ | 🥗
nutritious | bổ dưỡng | /nuˈtrɪʃəs/ | /njuˈtrɪʃəs/ | 🥑
wholesome | lành mạnh | /ˈhoʊlsəm/ | /ˈhəʊlsəm/ | 🍎
indulgent | nuông chiều bản thân | /ɪnˈdʌldʒənt/ | /ɪnˈdʌldʒənt/ | 🍰
decadent | béo ngậy xa xỉ | /ˈdekədənt/ | /ˈdekədənt/ | 🎂
frugal | đạm bạc, tiết kiệm | /ˈfruːɡəl/ | /ˈfruːɡəl/ | 🪙
craving | cơn thèm | /ˈkreɪvɪŋ/ | /ˈkreɪvɪŋ/ | 🍟
parched | khô khát | /pɑːrtʃt/ | /pɑːtʃt/ | 🏜️
quench | làm dịu cơn khát | /kwentʃ/ | /kwentʃ/ | 💧
beverage | đồ uống | /ˈbevɚɪdʒ/ | /ˈbevərɪdʒ/ | 🧋
concoction | thức pha trộn | /kənˈkɑːkʃən/ | /kənˈkɒkʃən/ | 🧪
brew | pha, ủ | /bruː/ | /bruː/ | 🫖
leftovers | đồ ăn thừa | /ˈleftoʊvɚz/ | /ˈleftəʊvəz/ | 🥡
perishable | dễ hỏng | /ˈperɪʃəbəl/ | /ˈperɪʃəbəl/ | 🥛
preservative | chất bảo quản | /priˈzɝːvətɪv/ | /priˈzɜːvətɪv/ | 🥫
ingredient | nguyên liệu | /ɪnˈɡriːdiənt/ | /ɪnˈɡriːdiənt/ | 🧅
utensil | dụng cụ bếp | /juˈtensəl/ | /juˈtensəl/ | 🥄
cauldron | cái vạc | /ˈkɔːldrən/ | /ˈkɔːldrən/ | 🍲
crockery | bát đĩa sành | /ˈkrɑːkɚi/ | /ˈkrɒkəri/ | 🏺
cutlery | dao muỗng nĩa | /ˈkʌtlɚi/ | /ˈkʌtləri/ | 🍴
cocktail | rượu pha | /ˈkɑːkteɪl/ | /ˈkɒkteɪl/ | 🍹
champagne | rượu sâm panh | /ʃæmˈpeɪn/ | /ʃæmˈpeɪn/ | 🍾
oatmeal | cháo yến mạch | /ˈoʊtmiːl/ | /ˈəʊtmiːl/ | 🥣
## Mysteries | Bí ẩn
serendipity | may mắn tình cờ | /ˌserənˈdɪpəti/ | /ˌserənˈdɪpəti/ | 🍀
impenetrable | không thể xuyên thủng | /ɪmˈpenɪtrəbəl/ | /ɪmˈpenɪtrəbəl/ | 🛡️
volatile | dễ bùng nổ, bất ổn | /ˈvɑːlətəl/ | /ˈvɒlətaɪl/ | 🧨
enigma | điều bí ẩn | /ɪˈnɪɡmə/ | /ɪˈnɪɡmə/ | 🧩
impasse | thế bế tắc | /ˈɪmpæs/ | /ˈæmpɑːs/ | 🚧
clandestine | lén lút, bí mật | /klænˈdestɪn/ | /klænˈdestɪn/ | 🤫
clairvoyant | có khả năng tiên tri | /klerˈvɔɪənt/ | /kleəˈvɔɪənt/ | 🔮
convoluted | rối rắm | /ˈkɑːnvəluːtɪd/ | /ˈkɒnvəluːtɪd/ | 🪢
conundrum | câu hỏi hóc búa | /kəˈnʌndrəm/ | /kəˈnʌndrəm/ | ❓
paradox | nghịch lý | /ˈperədɑːks/ | /ˈpærədɒks/ | 🔄
riddle | câu đố | /ˈrɪdəl/ | /ˈrɪdəl/ | 🤔
cryptic | bí hiểm | /ˈkrɪptɪk/ | /ˈkrɪptɪk/ | 🔣
arcane | huyền bí, ít người biết | /ɑːrˈkeɪn/ | /ɑːˈkeɪn/ | 📜
esoteric | bí truyền | /ˌesəˈterɪk/ | /ˌesəˈterɪk/ | ☯️
obscure | mơ hồ, ít ai biết | /əbˈskjʊr/ | /əbˈskjʊə/ | 🌫️
ambiguous | nhập nhằng | /æmˈbɪɡjuəs/ | /æmˈbɪɡjuəs/ | ⁉️
inexplicable | không giải thích được | /ˌɪnɪkˈsplɪkəbəl/ | /ˌɪnɪkˈsplɪkəbəl/ | 🤷
unfathomable | không thể dò thấu | /ʌnˈfæðəməbəl/ | /ʌnˈfæðəməbəl/ | 🌊
inscrutable | khó đoán biết | /ɪnˈskruːtəbəl/ | /ɪnˈskruːtəbəl/ | 🗿
uncanny | kỳ lạ rợn người | /ʌnˈkæni/ | /ʌnˈkæni/ | 🪆
eerie | rùng rợn | /ˈɪri/ | /ˈɪəri/ | 🏚️
ominous | báo điềm gở | /ˈɑːmɪnəs/ | /ˈɒmɪnəs/ | ⛈️
sinister | nham hiểm | /ˈsɪnɪstɚ/ | /ˈsɪnɪstə/ | 😈
macabre | ghê rợn | /məˈkɑːbrə/ | /məˈkɑːbrə/ | 💀
phantom | bóng ma | /ˈfæntəm/ | /ˈfæntəm/ | 👻
apparition | hồn hiện hình | /ˌæpəˈrɪʃən/ | /ˌæpəˈrɪʃən/ | 👤
occult | huyền thuật | /əˈkʌlt/ | /əˈkʌlt/ | 🔯
sorcery | phép phù thủy | /ˈsɔːrsɚi/ | /ˈsɔːsəri/ | 🧙
witchcraft | thuật phù thủy | /ˈwɪtʃkræft/ | /ˈwɪtʃkræft/ | 🧹
incantation | câu thần chú | /ˌɪnkænˈteɪʃən/ | /ˌɪnkænˈteɪʃən/ | 🗣️
potion | lọ thuốc phép | /ˈpoʊʃən/ | /ˈpəʊʃən/ | 🧪
elixir | thuốc tiên | /ɪˈlɪksɚ/ | /ɪˈlɪksə/ | 🍶
amulet | bùa hộ mệnh | /ˈæmjəlɪt/ | /ˈæmjʊlɪt/ | 🧿
talisman | vật cầu may | /ˈtælɪsmən/ | /ˈtælɪsmən/ | 🪬
relic | thánh tích, di vật | /ˈrelɪk/ | /ˈrelɪk/ | ⚱️
artifact | cổ vật | /ˈɑːrtɪfækt/ | /ˈɑːtɪfækt/ | 🏺
hieroglyph | chữ tượng hình | /ˈhaɪrəɡlɪf/ | /ˈhaɪərəɡlɪf/ | 👁️
cipher | mật mã | /ˈsaɪfɚ/ | /ˈsaɪfə/ | 🔢
decipher | giải mã | /dɪˈsaɪfɚ/ | /dɪˈsaɪfə/ | 🔎
encryption | sự mã hóa | /enˈkrɪpʃən/ | /enˈkrɪpʃən/ | 🔐
clue | manh mối | /kluː/ | /kluː/ | 👣
interrogate | thẩm vấn | /ɪnˈterəɡeɪt/ | /ɪnˈterəɡeɪt/ | 🔦
alibi | chứng cứ ngoại phạm | /ˈælɪbaɪ/ | /ˈælɪbaɪ/ | 🕰️
culprit | thủ phạm | /ˈkʌlprɪt/ | /ˈkʌlprɪt/ | 🦹
accomplice | kẻ đồng lõa | /əˈkɑːmplɪs/ | /əˈkɒmplɪs/ | 👥
conspiracy | âm mưu | /kənˈspɪrəsi/ | /kənˈspɪrəsi/ | 🕸️
covert | bí mật, ngầm | /ˈkoʊvɝːt/ | /ˈkʌvət/ | 🥷
surreptitious | vụng trộm | /ˌsɝːɪpˈtɪʃəs/ | /ˌsʌrəpˈtɪʃəs/ | 🤫
furtive | lấm lét | /ˈfɝːtɪv/ | /ˈfɜːtɪv/ | 👀
subterfuge | mánh khóe | /ˈsʌbtɚfjuːdʒ/ | /ˈsʌbtəfjuːdʒ/ | 🎭
deception | sự lừa dối | /dɪˈsepʃən/ | /dɪˈsepʃən/ | 🤥
ruse | mưu mẹo | /ruːz/ | /ruːz/ | 🪤
hoax | trò lừa bịp | /hoʊks/ | /həʊks/ | 🤡
charlatan | kẻ bịp bợm | /ˈʃɑːrlətən/ | /ˈʃɑːlətən/ | 🎩
impostor | kẻ mạo danh | /ɪmˈpɔːstɚ/ | /ɪmˈpɒstə/ | 🥸
alias | bí danh | /ˈeɪliəs/ | /ˈeɪliəs/ | 📛
anonymous | ẩn danh | /əˈnɑːnəməs/ | /əˈnɒnəməs/ | 👤
pseudonym | bút danh | /ˈsuːdənɪm/ | /ˈsuːdənɪm/ | 🖋️
labyrinth | mê cung | /ˈlæbɚɪnθ/ | /ˈlæbərɪnθ/ | 🌀
maze | mê lộ | /meɪz/ | /meɪz/ | 🧩
crypt | hầm mộ | /krɪpt/ | /krɪpt/ | ⚰️
dungeon | ngục tối | /ˈdʌndʒən/ | /ˈdʌndʒən/ | ⛓️
unearth | khai quật | /ʌnˈɝːθ/ | /ʌnˈɜːθ/ | ⛏️
revelation | sự tiết lộ | /ˌrevɪˈleɪʃən/ | /ˌrevɪˈleɪʃən/ | 💡
epiphany | khoảnh khắc bừng tỉnh | /ɪˈpɪfəni/ | /ɪˈpɪfəni/ | ✨
omen | điềm báo | /ˈoʊmən/ | /ˈəʊmən/ | 🐦‍⬛
premonition | linh cảm | /ˌpreməˈnɪʃən/ | /ˌpreməˈnɪʃən/ | 💭
prophecy | lời tiên tri | /ˈprɑːfəsi/ | /ˈprɒfəsi/ | 📜
oracle | nhà tiên tri | /ˈɔːrəkəl/ | /ˈɒrəkəl/ | 🧞
divination | thuật bói toán | /ˌdɪvɪˈneɪʃən/ | /ˌdɪvɪˈneɪʃən/ | 🔮
astrology | chiêm tinh học | /əˈstrɑːlədʒi/ | /əˈstrɒlədʒi/ | ♈
superstition | mê tín | /ˌsuːpɚˈstɪʃən/ | /ˌsuːpəˈstɪʃən/ | 🐈‍⬛
curse | lời nguyền | /kɝːs/ | /kɜːs/ | 🪦
doom | ngày tận số | /duːm/ | /duːm/ | ☄️
fate | số phận | /feɪt/ | /feɪt/ | 🎲
fortuitous | tình cờ may mắn | /fɔːrˈtuːɪtəs/ | /fɔːˈtjuːɪtəs/ | 🍀
coincidence | sự trùng hợp | /koʊˈɪnsɪdəns/ | /kəʊˈɪnsɪdəns/ | 👯
anomaly | điều bất thường | /əˈnɑːməli/ | /əˈnɒməli/ | 🦄
illusion | ảo ảnh | /ɪˈluːʒən/ | /ɪˈluːʒən/ | 🪄
hallucination | ảo giác | /həˌluːsɪˈneɪʃən/ | /həˌluːsɪˈneɪʃən/ | 🍄
mirage | ảo tượng sa mạc | /məˈrɑːʒ/ | /ˈmɪrɑːʒ/ | 🏜️
delusion | ảo tưởng | /dɪˈluːʒən/ | /dɪˈluːʒən/ | ☁️
hypnotic | có tính thôi miên | /hɪpˈnɑːtɪk/ | /hɪpˈnɒtɪk/ | 😵‍💫
trance | trạng thái xuất thần | /træns/ | /trɑːns/ | 🧘
supernatural | siêu nhiên | /ˌsuːpɚˈnætʃɚəl/ | /ˌsuːpəˈnætʃərəl/ | 🧛
paranormal | dị thường | /ˌpærəˈnɔːrməl/ | /ˌpærəˈnɔːməl/ | 🛸
telepathy | thần giao cách cảm | /təˈlepəθi/ | /təˈlepəθi/ | 🧠
intuition | trực giác | /ˌɪntuˈɪʃən/ | /ˌɪntjuˈɪʃən/ | 🔆
speculation | sự suy đoán | /ˌspekjəˈleɪʃən/ | /ˌspekjəˈleɪʃən/ | 📈
perilous | hiểm nguy | /ˈperɪləs/ | /ˈperɪləs/ | ☠️
precarious | bấp bênh | /priˈkeriəs/ | /priˈkeəriəs/ | 🃏
quandary | tình thế khó xử | /ˈkwɑːndɚi/ | /ˈkwɒndəri/ | ⚖️
stalemate | thế cờ bí | /ˈsteɪlmeɪt/ | /ˈsteɪlmeɪt/ | ♟️
intricate | phức tạp, tinh vi | /ˈɪntrɪkət/ | /ˈɪntrɪkət/ | 🧶
nebulous | mờ mịt | /ˈnebjələs/ | /ˈnebjʊləs/ | 🌁
taciturn | ít nói | /ˈtæsɪtɝːn/ | /ˈtæsɪtɜːn/ | 😶
reticent | kín tiếng | /ˈretɪsənt/ | /ˈretɪsənt/ | 🤐
disguise | sự cải trang | /dɪsˈɡaɪz/ | /dɪsˈɡaɪz/ | 👺
camouflage | ngụy trang | /ˈkæməflɑːʒ/ | /ˈkæməflɑːʒ/ | 🦎
vanish | biến mất | /ˈvænɪʃ/ | /ˈvænɪʃ/ | 💨
`;

export const AVATARS = [...'🦊🐼🐸🐯🐨🦉🐙🦖🤖👻🥑🌵'];

export const img = emoji =>
  `img/${[...emoji].map(c => c.codePointAt(0).toString(16)).filter(c => c !== 'fe0f').join('-')}.webp`;

// Giọng đọc: thư mục trong audio/. Nữ đứng trước nam.
export const VOICES = ['us-f', 'us-m', 'uk-f', 'uk-m'];
// Từ có đủ 4 giọng; câu (không có ipa) chỉ có 1 giọng Mỹ và 1 giọng Anh cho nhẹ.
export const audio = (word, voice) => word.ipa
  ? `audio/${voice}/${word.en.replaceAll(' ', '-')}.mp3`
  : `audio/cau-${voice.slice(0, 2)}/${word.en.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '')}.mp3`;

// { A1: [{ en, vi, words: [{ en, vi, ipa: { us, uk }, img }] }], A2: … }
export const LEVELS = {};
let topics;
for (const line of RAW.split('\n').filter(Boolean)) {
  const cols = line.replace(/^#+ /, '').split(' | ');
  if (line.startsWith('## ')) topics.push({ en: cols[0], vi: cols[1], words: [] });
  else if (line.startsWith('# ')) topics = LEVELS[cols[0]] = [];
  else topics.at(-1).words.push({ en: cols[0], vi: cols[1], ipa: { us: cols[2], uk: cols[3] }, img: img(cols[4]) });
}
