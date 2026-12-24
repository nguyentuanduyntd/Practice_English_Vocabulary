// Mỗi dòng: từ | nghĩa | phiên âm (Mỹ) | emoji minh họa.
// Thêm từ xong thì chạy lại tools/stickers.py để tạo ảnh, rồi `node test.mjs`.
const RAW = `
# A1
## Animals | Động vật
cat | con mèo | /kæt/ | 🐱
dog | con chó | /dɔːɡ/ | 🐶
bird | con chim | /bɝːd/ | 🐦
fish | con cá | /fɪʃ/ | 🐟
duck | con vịt | /dʌk/ | 🦆
cow | con bò | /kaʊ/ | 🐮
pig | con heo | /pɪɡ/ | 🐷
horse | con ngựa | /hɔːrs/ | 🐴
## Food | Đồ ăn
apple | quả táo | /ˈæpəl/ | 🍎
bread | bánh mì | /bred/ | 🍞
egg | quả trứng | /eɡ/ | 🥚
milk | sữa | /mɪlk/ | 🥛
banana | quả chuối | /bəˈnænə/ | 🍌
rice | cơm | /raɪs/ | 🍚
cheese | phô mai | /tʃiːz/ | 🧀
cake | bánh kem | /keɪk/ | 🎂
## At home | Trong nhà
bed | cái giường | /bed/ | 🛏️
chair | cái ghế | /tʃer/ | 🪑
door | cánh cửa | /dɔːr/ | 🚪
key | chìa khóa | /kiː/ | 🔑
phone | điện thoại | /foʊn/ | 📱
box | cái hộp | /bɑːks/ | 📦
clock | đồng hồ | /klɑːk/ | 🕰️
window | cửa sổ | /ˈwɪndoʊ/ | 🪟
## Outside | Ngoài trời
sun | mặt trời | /sʌn/ | ☀️
moon | mặt trăng | /muːn/ | 🌙
star | ngôi sao | /stɑːr/ | ⭐
tree | cái cây | /triː/ | 🌳
flower | bông hoa | /ˈflaʊɚ/ | 🌼
rain | mưa | /reɪn/ | 🌧️
snow | tuyết | /snoʊ/ | ❄️
fire | lửa | /ˈfaɪɚ/ | 🔥

# A2
## Clothes | Quần áo
shirt | áo thun, áo sơ mi | /ʃɝːt/ | 👕
dress | váy liền | /dres/ | 👗
hat | cái mũ | /hæt/ | 👒
coat | áo khoác | /koʊt/ | 🧥
shoe | chiếc giày | /ʃuː/ | 👞
socks | đôi tất | /sɑːks/ | 🧦
scarf | khăn quàng cổ | /skɑːrf/ | 🧣
glasses | mắt kính | /ˈɡlæsɪz/ | 👓
## Transport | Xe cộ
train | tàu hỏa | /treɪn/ | 🚆
plane | máy bay | /pleɪn/ | ✈️
bicycle | xe đạp | /ˈbaɪsɪkəl/ | 🚲
boat | thuyền | /boʊt/ | ⛵
taxi | xe taxi | /ˈtæksi/ | 🚕
helicopter | trực thăng | /ˈhelɪkɑːptɚ/ | 🚁
motorbike | xe máy | /ˈmoʊtɚbaɪk/ | 🏍️
truck | xe tải | /trʌk/ | 🚚
## Body | Cơ thể
ear | tai | /ɪr/ | 👂
nose | mũi | /noʊz/ | 👃
mouth | miệng | /maʊθ/ | 👄
tooth | răng | /tuːθ/ | 🦷
hand | bàn tay | /hænd/ | ✋
leg | chân | /leɡ/ | 🦵
foot | bàn chân | /fʊt/ | 🦶
eye | mắt | /aɪ/ | 👁️
## Garden | Rau quả
carrot | cà rốt | /ˈkærət/ | 🥕
potato | khoai tây | /pəˈteɪtoʊ/ | 🥔
onion | củ hành | /ˈʌnjən/ | 🧅
mushroom | nấm | /ˈmʌʃruːm/ | 🍄
grapes | chùm nho | /ɡreɪps/ | 🍇
lemon | chanh vàng | /ˈlemən/ | 🍋
corn | bắp ngô | /kɔːrn/ | 🌽
coconut | quả dừa | /ˈkoʊkənʌt/ | 🥥

# B1
## Wildlife | Động vật hoang dã
elephant | con voi | /ˈeləfənt/ | 🐘
giraffe | hươu cao cổ | /dʒəˈræf/ | 🦒
penguin | chim cánh cụt | /ˈpeŋɡwɪn/ | 🐧
dolphin | cá heo | /ˈdɑːlfɪn/ | 🐬
turtle | con rùa | /ˈtɝːtəl/ | 🐢
butterfly | con bướm | /ˈbʌtɚflaɪ/ | 🦋
shark | cá mập | /ʃɑːrk/ | 🦈
spider | con nhện | /ˈspaɪdɚ/ | 🕷️
## Places | Địa điểm
castle | lâu đài | /ˈkæsəl/ | 🏰
bridge | cây cầu | /brɪdʒ/ | 🌉
factory | nhà máy | /ˈfæktɚi/ | 🏭
hospital | bệnh viện | /ˈhɑːspɪtəl/ | 🏥
stadium | sân vận động | /ˈsteɪdiəm/ | 🏟️
tent | cái lều | /tent/ | ⛺
fountain | đài phun nước | /ˈfaʊntən/ | ⛲
island | hòn đảo | /ˈaɪlənd/ | 🏝️
## Tools | Dụng cụ
hammer | cái búa | /ˈhæmɚ/ | 🔨
scissors | cái kéo | /ˈsɪzɚz/ | ✂️
ladder | cái thang | /ˈlædɚ/ | 🪜
bucket | cái xô | /ˈbʌkɪt/ | 🪣
candle | cây nến | /ˈkændəl/ | 🕯️
needle | cây kim | /ˈniːdəl/ | 🪡
broom | cây chổi | /bruːm/ | 🧹
basket | cái giỏ | /ˈbæskɪt/ | 🧺
## Feelings | Cảm xúc
angry | tức giận | /ˈæŋɡri/ | 😠
sleepy | buồn ngủ | /ˈsliːpi/ | 😴
surprised | ngạc nhiên | /sɚˈpraɪzd/ | 😲
worried | lo lắng | /ˈwɝːid/ | 😰
confused | bối rối | /kənˈfjuːzd/ | 😕
excited | hào hứng | /ɪkˈsaɪtɪd/ | 🤩
embarrassed | ngượng ngùng | /ɪmˈberəst/ | 😳
frightened | hoảng sợ | /ˈfraɪtənd/ | 😱

# B2
## Science | Khoa học
microscope | kính hiển vi | /ˈmaɪkrəskoʊp/ | 🔬
telescope | kính thiên văn | /ˈtelɪskoʊp/ | 🔭
satellite | vệ tinh | /ˈsætəlaɪt/ | 🛰️
magnet | nam châm | /ˈmæɡnət/ | 🧲
battery | pin | /ˈbætɚi/ | 🔋
thermometer | nhiệt kế | /θɚˈmɑːmɪtɚ/ | 🌡️
bacteria | vi khuẩn | /bækˈtɪriə/ | 🦠
experiment | thí nghiệm | /ɪkˈsperɪmənt/ | 🧪
## Wild weather | Thiên nhiên dữ dội
volcano | núi lửa | /vɑːlˈkeɪnoʊ/ | 🌋
tornado | vòi rồng | /tɔːrˈneɪdoʊ/ | 🌪️
lightning | tia chớp | /ˈlaɪtnɪŋ/ | ⚡
desert | sa mạc | /ˈdezɚt/ | 🏜️
comet | sao chổi | /ˈkɑːmɪt/ | ☄️
fog | sương mù | /fɑːɡ/ | 🌫️
horizon | đường chân trời | /həˈraɪzən/ | 🌅
breeze | làn gió nhẹ | /briːz/ | 🍃
## Work | Công việc
receipt | hóa đơn, biên lai | /rɪˈsiːt/ | 🧾
briefcase | cặp công sở | /ˈbriːfkeɪs/ | 💼
agreement | sự thỏa thuận | /əˈɡriːmənt/ | 🤝
achievement | thành tựu | /əˈtʃiːvmənt/ | 🏆
schedule | lịch trình | /ˈskedʒuːl/ | 📅
growth | sự tăng trưởng | /ɡroʊθ/ | 📈
decline | sự sụt giảm | /dɪˈklaɪn/ | 📉
target | mục tiêu | /ˈtɑːrɡɪt/ | 🎯
## Adventure | Phiêu lưu
luggage | hành lý | /ˈlʌɡɪdʒ/ | 🧳
compass | la bàn | /ˈkʌmpəs/ | 🧭
anchor | mỏ neo | /ˈæŋkɚ/ | ⚓
parachute | dù nhảy | /ˈperəʃuːt/ | 🪂
canoe | xuồng chèo | /kəˈnuː/ | 🛶
ferry | phà | /ˈferi/ | ⛴️
lifebuoy | phao cứu sinh | /ˈlaɪfbɔɪ/ | 🛟
cable car | cáp treo | /ˈkeɪbəl kɑːr/ | 🚡

# C1
## Arts | Nghệ thuật
masterpiece | kiệt tác | /ˈmæstɚpiːs/ | 🖼️
sculpture | tác phẩm điêu khắc | /ˈskʌlptʃɚ/ | 🗿
melody | giai điệu | /ˈmelədi/ | 🎶
palette | bảng màu | /ˈpælət/ | 🎨
manuscript | bản thảo viết tay | /ˈmænjəskrɪpt/ | 📜
pottery | đồ gốm | /ˈpɑːtɚi/ | 🏺
performance | buổi biểu diễn | /pɚˈfɔːrməns/ | 🎭
choreography | biên đạo múa | /ˌkɔːriˈɑːɡrəfi/ | 💃
## Emotions | Tâm trạng
exhausted | kiệt sức | /ɪɡˈzɑːstɪd/ | 😩
furious | giận điên người | /ˈfjʊriəs/ | 😡
skeptical | hoài nghi | /ˈskeptɪkəl/ | 🤨
nauseous | buồn nôn | /ˈnɑːʃəs/ | 🤢
smug | tự mãn | /smʌɡ/ | 😏
melancholy | u sầu | /ˈmelənkɑːli/ | 😔
serene | thanh thản | /səˈriːn/ | 😌
heartbroken | tan nát cõi lòng | /ˈhɑːrtbroʊkən/ | 💔
## Society | Xã hội
ballot | lá phiếu | /ˈbælət/ | 🗳️
parliament | quốc hội, nghị viện | /ˈpɑːrləmənt/ | 🏛️
sustainability | sự bền vững | /səˌsteɪnəˈbɪləti/ | ♻️
infrastructure | cơ sở hạ tầng | /ˈɪnfrəˌstrʌktʃɚ/ | 🏗️
monarchy | chế độ quân chủ | /ˈmɑːnɚki/ | 👑
heritage | di sản | /ˈherɪtɪdʒ/ | 🏯
surveillance | sự giám sát | /sɚˈveɪləns/ | 📹
propaganda | sự tuyên truyền | /ˌprɑːpəˈɡændə/ | 📢
## Medicine | Y khoa
vaccination | tiêm chủng | /ˌvæksɪˈneɪʃən/ | 💉
stethoscope | ống nghe y tế | /ˈsteθəskoʊp/ | 🩺
crutch | cái nạng | /krʌtʃ/ | 🩼
genetics | di truyền học | /dʒəˈnetɪks/ | 🧬
anatomy | giải phẫu học | /əˈnætəmi/ | 🫀
respiratory | thuộc về hô hấp | /ˈrespɚətɔːri/ | 🫁
epidemic | dịch bệnh | /ˌepɪˈdemɪk/ | 😷
diagnosis | sự chẩn đoán | /ˌdaɪəɡˈnoʊsɪs/ | 🩻

# C2
## Animal traits | Tính cách loài vật
cunning | xảo quyệt | /ˈkʌnɪŋ/ | 🦊
sluggish | chậm chạp, lờ đờ | /ˈslʌɡɪʃ/ | 🦥
industrious | cần cù | /ɪnˈdʌstriəs/ | 🐝
venomous | có nọc độc | /ˈvenəməs/ | 🐍
flamboyant | sặc sỡ, phô trương | /flæmˈbɔɪənt/ | 🦚
nocturnal | hoạt động về đêm | /nɑːkˈtɝːnəl/ | 🦇
docile | hiền, dễ bảo | /ˈdɑːsəl/ | 🐑
majestic | oai vệ | /məˈdʒestɪk/ | 🦅
## Time and space | Thời gian, vũ trụ
ephemeral | phù du, chóng tàn | /ɪˈfemɚəl/ | 🫧
celestial | thuộc về bầu trời | /səˈlestʃəl/ | 🪐
primordial | nguyên thủy | /praɪˈmɔːrdiəl/ | 🦕
perpetual | vĩnh viễn | /pɚˈpetʃuəl/ | ♾️
obsolete | lỗi thời | /ˌɑːbsəˈliːt/ | 💾
imminent | sắp xảy ra | /ˈɪmɪnənt/ | ⏳
luminous | tỏa sáng | /ˈluːmɪnəs/ | ✨
trajectory | quỹ đạo bay | /trəˈdʒektɚi/ | 🚀
## Gastronomy | Ẩm thực
delicacy | cao lương mỹ vị | /ˈdelɪkəsi/ | 🍣
pungent | hăng, nồng | /ˈpʌndʒənt/ | 🧄
succulent | mọng, ngon ngọt | /ˈsʌkjələnt/ | 🥩
effervescent | sủi bọt | /ˌefɚˈvesənt/ | 🥤
crustacean | động vật giáp xác | /krʌˈsteɪʃən/ | 🦞
confectionery | bánh kẹo | /kənˈfekʃəneri/ | 🍬
condiment | gia vị chấm, rắc | /ˈkɑːndɪmənt/ | 🧂
piquant | cay nồng kích thích | /ˈpiːkənt/ | 🌶️
## Mysteries | Bí ẩn
serendipity | may mắn tình cờ | /ˌserənˈdɪpəti/ | 🍀
impenetrable | không thể xuyên thủng | /ɪmˈpenɪtrəbəl/ | 🛡️
volatile | dễ bùng nổ, bất ổn | /ˈvɑːlətəl/ | 🧨
enigma | điều bí ẩn | /ɪˈnɪɡmə/ | 🧩
impasse | thế bế tắc | /ˈɪmpæs/ | 🚧
clandestine | lén lút, bí mật | /klænˈdestɪn/ | 🤫
clairvoyant | có khả năng tiên tri | /klerˈvɔɪənt/ | 🔮
convoluted | rối rắm | /ˈkɑːnvəluːtɪd/ | 🪢
`;

export const AVATARS = [...'🦊🐼🐸🐯🐨🦉🐙🦖🤖👻🥑🌵'];

export const img = emoji =>
  `img/${[...emoji].map(c => c.codePointAt(0).toString(16)).filter(c => c !== 'fe0f').join('-')}.webp`;

// { A1: [{ en, vi, words: [{ en, vi, ipa, img }] }], A2: … }
export const LEVELS = {};
let topics;
for (const line of RAW.split('\n').filter(Boolean)) {
  const cols = line.replace(/^#+ /, '').split(' | ');
  if (line.startsWith('## ')) topics.push({ en: cols[0], vi: cols[1], words: [] });
  else if (line.startsWith('# ')) topics = LEVELS[cols[0]] = [];
  else topics.at(-1).words.push({ en: cols[0], vi: cols[1], ipa: cols[2], img: img(cols[3]) });
}
