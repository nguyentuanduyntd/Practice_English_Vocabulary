// Lộ trình ngữ pháp A1 đến C1, xếp theo thứ tự nên học. Thứ tự và level dựa trên danh mục ngữ pháp trong cẩm nang
// Cambridge A2 Key, B1 Preliminary và bảng ngữ pháp theo CEFR của Exam English; câu chữ tự soạn.
// Sửa xong thì chạy tools/voices.py để tạo giọng, rồi `npm test`.
import { SENTENCES } from './sentences.js';
import { STORIES } from './stories.js';

// ## level
// # tên bài (đổi tên thì người đã học bài đó phải học lại)
// = từ lấy ảnh | câu mẫu | nghĩa | luật
// - từ lấy ảnh | câu có {đúng|sai|sai} | nghĩa      ít nhất 2 câu cho luật ngay phía trên
// > từ lấy ảnh | câu để xếp | nghĩa                 ít nhất 4 câu mỗi bài, chỉ có một cách xếp đúng
const RAW = `
## A1
# am, is, are
= happy | I am happy. | Tôi vui. | I đi với am.
- student | I {am|is|are} a student. | Tôi là học sinh.
- tired | I {am|is|are} tired. | Tôi mệt.
= teacher | She is a teacher. | Cô ấy là giáo viên. | He, she, it và một người, một vật đi với is.
- doctor | He {is|am|are} a doctor. | Anh ấy là bác sĩ.
- car | The car {is|am|are} new. | Chiếc xe mới.
= friend | We are friends. | Chúng tôi là bạn. | You, we, they và từ hai trở lên đi với are.
- hungry | They {are|is|am} hungry. | Họ đói.
- shoe | My shoes {are|is|am} dirty. | Giày của tôi bẩn.
= sad | Are you sad? No, I am not. | Bạn buồn à? Không. | Hỏi thì đưa am, is, are lên đầu. Phủ định thì thêm not.
- sick | {Are|Is|Do} you sick? | Bạn bị ốm à?
- cold | It is {not|no|don't} cold. | Trời không lạnh.
> brother | My brother is a student. | Em trai tôi là học sinh.
> soup | The soup is very hot. | Món súp rất nóng.
> book | The books are on the table. | Những quyển sách ở trên bàn.
> late | You are not late. | Bạn không trễ.
> teacher | Is she your teacher? | Cô ấy là giáo viên của bạn à?
# a, an, số nhiều
= cat | a cat | một con mèo | Một con thì thêm a.
- dog | I have {a|an|two} dog. | Tôi có một con chó.
- horse | She has {a|an|four} horse. | Cô ấy có một con ngựa.
- tiger | It is {a|an|two} tiger. | Đó là một con hổ.
= owl | an owl | một con cú | Trước âm a, e, i, o, u thì a thành an.
- ant | I see {an|a|three} ant. | Tôi thấy một con kiến.
- eagle | It is {an|a|two} eagle. | Đó là một con đại bàng.
- octopus | I see {an|a|two} octopus. | Tôi thấy một con bạch tuộc.
= cat | two cats | hai con mèo | Từ hai con trở lên thì thêm s.
- duck | I see three {ducks|duck}. | Tôi thấy ba con vịt.
- bird | I see four {birds|bird}. | Tôi thấy bốn con chim.
- pig | He has two {pigs|pig}. | Anh ấy có hai con heo.
= mouse | two mice | hai con chuột | Vài từ không thêm s: mouse thành mice, sheep vẫn là sheep.
- mouse | I see three {mice|mouses|mouse}. | Tôi thấy ba con chuột.
- sheep | He has five {sheep|sheeps}. | Anh ấy có năm con cừu.
> cat | I have a cat. | Tôi có một con mèo.
> bird | I see a bird. | Tôi thấy một con chim.
> owl | An owl sleeps in the day. | Con cú ngủ ban ngày.
> deer | I see two deer. | Tôi thấy hai con hươu.
> chicken | We have five chickens. | Chúng tôi có năm con gà.
> piglet | We have three piglets. | Chúng tôi có ba con heo con.
> octopus | An octopus has eight arms. | Bạch tuộc có tám cánh tay.
# this, that, these, those
= book | This is my book. | Đây là sách của tôi. | Một cái ở gần: this.
- phone | {This|These|Those} is my phone. | Đây là điện thoại của tôi.
- bag | {This|These|Those} bag is heavy. | Cái túi này nặng.
= house | That is my house. | Kia là nhà của tôi. | Một cái ở xa: that.
- plane | Look! {That|These|Those} is a plane. | Nhìn kìa! Kia là máy bay.
- mountain | {That|These|Those} mountain is very high. | Ngọn núi kia rất cao.
= shoe | These are my shoes. | Đây là giày của tôi. | Nhiều cái ở gần: these.
- key | {These|This|That} are my keys. | Đây là chìa khóa của tôi.
- cookie | {These|This|That} cookies are sweet. | Mấy cái bánh quy này ngọt.
= star | Those are stars. | Kia là những ngôi sao. | Nhiều cái ở xa: those.
- bird | {Those|This|That} are birds. | Kia là những con chim.
- cloud | {Those|This|That} clouds are dark. | Những đám mây kia tối.
> gift | This is a gift for you. | Đây là món quà cho bạn.
> school | That is my school. | Kia là trường của tôi.
> glasses | These are my glasses. | Đây là kính của tôi.
> sheep | Those are my sheep. | Kia là đàn cừu của tôi.
> hat | I like this hat. | Tôi thích cái mũ này.
# my, your, 's
= cat | my cat, your cat | mèo của tôi, mèo của bạn | Của tôi: my. Của bạn: your. Đứng trước đồ vật.
- name | {My|I|Me} name is Lan. | Tên tôi là Lan.
- pen | Is this {your|you|yours} pen? | Đây là bút của bạn à?
= hat | his hat, her hat | mũ của anh ấy, mũ của cô ấy | Của anh ấy: his. Của cô ấy: her.
- car | He loves {his|he|him} car. | Anh ấy yêu xe của mình.
- dress | She likes {her|she|his} dress. | Cô ấy thích váy của mình.
= house | our house, their house | nhà của chúng tôi, nhà của họ | Của chúng tôi: our. Của họ: their.
- garden | We work in {our|we|us} garden. | Chúng tôi làm việc trong vườn của mình.
- ball | They play with {their|they|them} ball. | Họ chơi với quả bóng của mình.
= bicycle | This is Tom's bicycle. | Đây là xe đạp của Tom. | Của Tom: thêm 's sau tên người có đồ.
- bedroom | This is {Anna's|Anna|Annas} room. | Đây là phòng của Anna.
- laptop | It is my {father's|father|fathers} laptop. | Đó là máy tính của bố tôi.
> mother | My mother is a doctor. | Mẹ tôi là bác sĩ.
> dog | Their dog is very big. | Con chó của họ rất to.
> phone | Where is your phone? | Điện thoại của bạn đâu?
> sister | Her sister is my friend. | Chị của cô ấy là bạn tôi.
> umbrella | This is my sister's umbrella. | Đây là cái ô của chị tôi.
# I like, she likes
= coffee | I like coffee. | Tôi thích cà phê. | Việc thường làm hoặc luôn đúng: dùng động từ gốc.
- milk | I {drink|drinks|drinking} milk every day. | Tôi uống sữa mỗi ngày.
- city | They {live|lives|living} in a big city. | Họ sống ở một thành phố lớn.
= tea | She likes tea. | Cô ấy thích trà. | He, she, it thì động từ thêm s.
- bus | He {takes|take|taking} the bus. | Anh ấy đi xe buýt.
- guitar | My sister {plays|play|playing} the guitar. | Chị tôi chơi đàn ghi-ta.
= television | He watches TV. | Anh ấy xem tivi. | Từ tận cùng ch, sh, s, x, o thì thêm es.
- school | She {goes|go|gos} to school. | Cô ấy đi học.
- wash | He {washes|wash|washs} his hands. | Anh ấy rửa tay.
= book | She studies English. | Cô ấy học tiếng Anh. | Phụ âm trước y thì y đổi thành ies. Have thì đổi thành has.
- fly | The bird {flies|fly|flys} home. | Con chim bay về nhà.
- house | He {has|have|haves} a house. | Anh ấy có một ngôi nhà.
> breakfast | I eat breakfast at home. | Tôi ăn sáng ở nhà.
> teacher | He teaches English. | Anh ấy dạy tiếng Anh.
> park | They walk in the park. | Họ đi dạo trong công viên.
> car | My father has a car. | Bố tôi có một chiếc xe.
> music | We listen to music. | Chúng tôi nghe nhạc.
# do, does, don't, doesn't
= fish | I don't like fish. | Tôi không thích cá. | Không làm gì: thêm don't trước động từ.
- meat | I {don't|doesn't|am not} eat meat. | Tôi không ăn thịt.
- car | We {don't|doesn't|aren't} have a car. | Chúng tôi không có xe.
= coffee | She doesn't like coffee. | Cô ấy không thích cà phê. | He, she, it dùng doesn't, và động từ không thêm s nữa.
- beer | He {doesn't|don't|isn't} drink beer. | Anh ấy không uống bia.
- rain | It doesn't {rain|rains|raining} here. | Ở đây không mưa.
= music | Do you like music? | Bạn có thích nhạc không? | Muốn hỏi thì thêm do lên đầu câu.
- tennis | {Do|Does|Are} you play tennis? | Bạn có chơi quần vợt không?
- dog | {Do|Does|Are} they have a dog? | Họ có chó không?
= pizza | Does he like pizza? | Anh ấy có thích pizza không? | He, she, it thì hỏi bằng does.
- school | {Does|Do|Is} she go to school? | Cô ấy có đi học không?
- bank | Does he {work|works|working} in a bank? | Anh ấy có làm ở ngân hàng không?
> tea | I don't want any tea. | Tôi không muốn trà.
> bicycle | She doesn't have a bicycle. | Cô ấy không có xe đạp.
> ice cream | Do you want some ice cream? | Bạn muốn ăn kem không?
> beach | Does he live near the beach? | Anh ấy có sống gần biển không?
> snow | They don't like snow. | Họ không thích tuyết.
# what, where, who, when
= question | What is this? | Đây là cái gì? | Hỏi cái gì: what.
- name | {What|Where|Who} is your name? | Tên bạn là gì?
- lunch | {What|Where|Who} do you want for lunch? | Bạn muốn ăn gì bữa trưa?
= house | Where do you live? | Bạn sống ở đâu? | Hỏi ở đâu: where.
- key | {Where|What|Who} are my keys? | Chìa khóa của tôi đâu?
- station | {Where|When|Who} is the station? | Nhà ga ở đâu?
= man | Who is that man? | Người đàn ông kia là ai? | Hỏi ai: who.
- teacher | {Who|Where|When} is your teacher? | Giáo viên của bạn là ai?
- girl | {Who|What|When} is that girl? | Cô bé kia là ai?
= clock | When do you wake up? | Bạn thức dậy khi nào? | Hỏi khi nào: when. Hỏi vì sao: why.
- party | {When|Who|What} is the party? | Khi nào có tiệc?
- cry | {Why|Who|What} are you crying? | Sao bạn khóc?
> toilet | Where is the toilet? | Nhà vệ sinh ở đâu?
> breakfast | What do you eat for breakfast? | Bạn ăn gì vào bữa sáng?
> train | When does the train leave? | Khi nào tàu chạy?
> boy | Who is that boy? | Cậu bé kia là ai?
> sad | Why are you sad? | Sao bạn buồn?
# always, never
= breakfast | I always eat breakfast. | Tôi luôn ăn sáng. | Từ chỉ mức độ thường xuyên đứng trước động từ. Always: luôn luôn.
- tea | She {always drinks|drinks always|always drink} tea. | Cô ấy luôn uống trà.
- bus | I {always take|take always|always takes} the bus. | Tôi luôn đi xe buýt.
= park | We often go to the park. | Chúng tôi hay đi công viên. | Usually: thường. Often: hay. Sometimes: đôi khi.
- football | They {often play|play often|often plays} football. | Họ hay đá bóng.
- cook | My father {sometimes cooks|cooks sometimes|sometimes cook} dinner. | Bố tôi đôi khi nấu bữa tối.
= meat | He never eats meat. | Anh ấy không bao giờ ăn thịt. | Never đã có nghĩa không, đừng thêm don't.
- beer | I {never drink|don't never drink|never drinks} beer. | Tôi không bao giờ uống bia.
- snow | It {never snows|doesn't never snow|never snow} here. | Ở đây không bao giờ có tuyết.
= late | She is always late. | Cô ấy luôn đi trễ. | Với am, is, are thì đứng sau.
- happy | He {is always|always is|always} happy. | Anh ấy luôn vui.
- tired | I {am often|often am|often} tired. | Tôi hay mệt.
> bed | I never read in bed. | Tôi không bao giờ đọc sách trên giường.
> coffee | She never drinks coffee. | Cô ấy không bao giờ uống cà phê.
> walk | We always walk to school. | Chúng tôi luôn đi bộ đến trường.
> clean | His room is always clean. | Phòng của anh ấy luôn sạch.
> late | I am never late for school. | Tôi không bao giờ đi học trễ.
# there is, there are
= bed | There is a bed. | Có một cái giường. | Có một cái: there is.
- lamp | There {is|are} a lamp. | Có một cái đèn.
- clock | There {is|are} a clock on the wall. | Có một cái đồng hồ trên tường.
- key | There is {a|two|three} key in the box. | Có một cái chìa khóa trong hộp.
= chair | There are two chairs. | Có hai cái ghế. | Có từ hai cái trở lên: there are.
- pen | There {are|is} three pens. | Có ba cây bút.
- window | There {are|is} two windows. | Có hai cái cửa sổ.
- book | There are four {books|book}. | Có bốn quyển sách.
= sofa | There isn't a sofa. | Không có ghế sofa. | Không có: một cái dùng isn't, nhiều cái dùng aren't.
- phone | There {isn't|aren't} a phone. | Không có điện thoại.
- chair | There {aren't|isn't} any chairs. | Không có cái ghế nào.
- key | There {aren't|isn't} any keys. | Không có cái chìa khóa nào.
= bathroom | Is there a bathroom? | Có phòng tắm không? | Muốn hỏi thì đưa is, are lên đầu câu.
- garden | {Is|Are} there a garden? | Có khu vườn không?
- toilet | {Is|Are} there a toilet? | Có nhà vệ sinh không?
- book | {Are|Is} there any books? | Có quyển sách nào không?
> picture | There is a picture on the wall. | Có một bức tranh trên tường.
> mirror | There is a mirror in the bathroom. | Có một cái gương trong phòng tắm.
> pencil | There are two pencils in the bag. | Có hai cây bút chì trong túi.
> door | There are three doors. | Có ba cái cửa.
> computer | There isn't a computer. | Không có máy tính.
> lamp | Is there a lamp in the bedroom? | Trong phòng ngủ có đèn không?
# in, on, under
= box | The cat is in the box. | Con mèo ở trong hộp. | Bên trong: in.
- fish | The fish is {in|at|between} the water. | Con cá ở trong nước.
- bag | My phone is {in|on|between} my bag. | Điện thoại của tôi ở trong túi.
= picture | The picture is on the wall. | Bức tranh ở trên tường. | Chạm trên bề mặt: on.
- cup | The cup is {on|in|between} the table. | Cái cốc ở trên bàn.
- hat | The hat is {on|in|between} his head. | Cái mũ ở trên đầu anh ấy.
= bed | The dog is under the bed. | Con chó ở dưới gầm giường. | Bên dưới: under. Bên cạnh: next to.
- ball | The ball is {under|in|between} the chair. | Quả bóng ở dưới ghế.
- bank | The bank is next {to|of|at} the church. | Ngân hàng ở cạnh nhà thờ.
= school | She is at school. | Cô ấy ở trường. | Một địa điểm, nơi chốn quen: at.
- bus stop | I am {at|under|between} the bus stop. | Tôi ở trạm xe buýt.
- house | He is {at|on|to} home. | Anh ấy ở nhà.
> book | The book is on the chair. | Quyển sách ở trên ghế.
> milk | The milk is in the kitchen. | Sữa ở trong bếp.
> shoe | Your shoes are under the bed. | Giày của bạn ở dưới gầm giường.
> shop | The shop is next to my house. | Cửa hàng ở cạnh nhà tôi.
> station | We are at the station. | Chúng tôi ở nhà ga.
# at, on, in với thời gian
= clock | at six o'clock | lúc sáu giờ | Giờ: at.
- wake up | I wake up {at|on|in} seven o'clock. | Tôi thức dậy lúc bảy giờ.
- lunch | We have lunch {at|on|in} noon. | Chúng tôi ăn trưa lúc mười hai giờ trưa.
= calendar | on Monday | vào thứ Hai | Ngày trong tuần, ngày tháng: on.
- football | We play football {on|at|in} Sunday. | Chúng tôi đá bóng vào Chủ nhật.
- party | The party is {on|at|in} Friday. | Bữa tiệc vào thứ Sáu.
= summer | in summer | vào mùa hè | Tháng, mùa, năm: in.
- snow | It snows {in|on|at} winter. | Mùa đông có tuyết.
- flower | The flowers open {in|on|at} April. | Hoa nở vào tháng Tư.
= night | in the morning, at night | vào buổi sáng, vào ban đêm | Buổi sáng, chiều, tối: in the. Ban đêm: at night.
- coffee | I drink coffee {in|on|at} the morning. | Tôi uống cà phê vào buổi sáng.
- owl | Owls hunt {at|on|in} night. | Cú đi săn vào ban đêm.
> school | School starts at eight o'clock. | Trường bắt đầu lúc tám giờ.
> church | They go to church on Sunday. | Họ đi nhà thờ vào Chủ nhật.
> beach | We go to the beach in summer. | Chúng tôi đi biển vào mùa hè.
> read | I read in the evening. | Tôi đọc sách vào buổi tối.
> star | We see stars at night. | Chúng ta thấy sao vào ban đêm.
# some, any
= apple | some apples | vài quả táo | Có vài cái, không nói rõ mấy cái: dùng some.
- egg | We have {some|a|an} eggs. | Chúng tôi có vài quả trứng.
- banana | I want {some|a|an} bananas. | Tôi muốn vài quả chuối.
- cookie | She has some {cookies|cookie}. | Cô ấy có vài cái bánh quy.
= water | some water | một ít nước | Nước, sữa, cơm không đếm từng cái được: dùng some, không thêm s.
- milk | I drink some {milk|milks}. | Tôi uống một ít sữa.
- rice | He eats {some|a|two} rice. | Anh ấy ăn một ít cơm.
- bread | I want {some|a|two} bread. | Tôi muốn một ít bánh mì.
= egg | I don't have any eggs. | Tôi không có quả trứng nào. | Câu nói không có thì some đổi thành any.
- banana | I don't have {any|some|a} bananas. | Tôi không có quả chuối nào.
- milk | We don't have {any|some|a} milk. | Chúng tôi không có chút sữa nào.
- apple | She doesn't have {any|some|an} apples. | Cô ấy không có quả táo nào.
= milk | Do you have any milk? | Bạn có sữa không? | Hỏi có hay không cũng thường dùng any.
- egg | Do you have {any|an|a} eggs? | Bạn có quả trứng nào không?
- juice | Do we have {any|a|an} juice? | Chúng ta có nước ép không?
> strawberry | I have some strawberries. | Tôi có vài quả dâu.
> soup | We want some soup. | Chúng tôi muốn một ít súp.
> cake | He eats some cake. | Anh ấy ăn một ít bánh kem.
> butter | I don't have any butter. | Tôi không có chút bơ nào.
> orange | She doesn't have any oranges. | Cô ấy không có quả cam nào.
> coffee | Do you have any coffee? | Bạn có cà phê không?
# how many, how much
= egg | How many eggs? | Mấy quả trứng? | Đếm được từng cái: how many, từ phía sau thêm s.
- apple | How {many|much|old} apples do you want? | Bạn muốn mấy quả táo?
- book | How many {books|book} do you have? | Bạn có mấy quyển sách?
= water | How much water? | Bao nhiêu nước? | Không đếm từng cái được: how much, không thêm s.
- rice | How {much|many|old} rice do you want? | Bạn muốn bao nhiêu cơm?
- milk | How much {milk|milks} do we have? | Chúng ta có bao nhiêu sữa?
= money | How much is it? | Cái này giá bao nhiêu? | Hỏi giá tiền cũng dùng how much.
- hat | How {much|many|old} is this hat? | Cái mũ này bao nhiêu tiền?
- shoe | How much {are|is|do} these shoes? | Đôi giày này bao nhiêu tiền?
= cake | How old are you? | Bạn bao nhiêu tuổi? | Tuổi: how old. Thế nào: how.
- grandfather | How {old|many|much} is your grandfather? | Ông của bạn bao nhiêu tuổi?
- school | {How|How old|How much} do you go to school? | Bạn đi học bằng gì?
> sister | How many sisters do you have? | Bạn có mấy chị em gái?
> juice | How much juice do you want? | Bạn muốn bao nhiêu nước ép?
> bag | How much is this bag? | Cái túi này bao nhiêu tiền?
> baby | How old is the baby? | Em bé mấy tuổi?
> student | How many students are there? | Có bao nhiêu học sinh?
# can, can't
= swim | I can swim. | Tôi biết bơi. | Biết làm, làm được: can, rồi đến động từ gốc.
- sing | She can {sing|sings|to sing}. | Cô ấy biết hát.
- cook | He {can cook|can cooks|cans cook} rice. | Anh ấy biết nấu cơm.
= fly | Pigs can't fly. | Heo không biết bay. | Không biết, không làm được: can't.
- dance | I {can't|don't can|am not can} dance. | Tôi không biết nhảy.
- see | I can't {see|sees|to see} the star. | Tôi không nhìn thấy ngôi sao.
= guitar | Can you play the guitar? | Bạn biết chơi đàn ghi-ta không? | Muốn hỏi thì đưa can lên đầu câu.
- ride | {Can you|Do you can|You can to} ride a horse? | Bạn biết cưỡi ngựa không?
- parrot | Can your parrot {talk|talks|to talk}? | Con vẹt của bạn biết nói không?
= door | Can you open the door? | Bạn mở cửa giúp được không? | Nhờ ai làm gì hoặc xin phép cũng dùng can.
- window | {Can|Are|Does} you close the window? | Bạn đóng cửa sổ giúp được không?
- phone | {Can|Am|Does} I use your phone? | Tôi dùng điện thoại của bạn được không?
> piano | She can play the piano. | Cô ấy biết chơi đàn piano.
> baby | The baby can't walk. | Em bé chưa biết đi.
> kangaroo | Kangaroos can jump very high. | Chuột túi nhảy được rất cao.
> question | Can I ask a question? | Tôi hỏi một câu được không?
> drive | My sister can drive a car. | Chị tôi biết lái xe.
# đang làm gì
= read | I am reading. | Tôi đang đọc. | Đang làm gì: động từ thêm ing. I đi với am.
- run | I am {running|run|runs}. | Tôi đang chạy.
- walk | I am {walking|walk|walks} to school. | Tôi đang đi bộ đến trường.
- listen | I {am|is|are} listening. | Tôi đang lắng nghe.
= dance | She is dancing. | Cô ấy đang nhảy múa. | He, she, it đi với is.
- sing | He {is|are|am} singing. | Anh ấy đang hát.
- swim | She is {swimming|swim|swims}. | Cô ấy đang bơi.
- rain | It {is|are|am} raining. | Trời đang mưa.
= play | They are playing. | Họ đang chơi. | You, we, they đi với are.
- football | We {are|is|am} playing football. | Chúng tôi đang đá bóng.
- cook | They are {cooking|cook|cooks}. | Họ đang nấu ăn.
- eat | You {are|is|am} eating. | Bạn đang ăn.
= sleep | He isn't sleeping. | Anh ấy không ngủ. | Không làm lúc này: thêm not sau am, is, are.
- rain | It {isn't|aren't|don't} raining. | Trời không mưa.
- run | They {aren't|isn't|don't} running. | Họ không chạy.
- eat | I am {not|no|don't} eating. | Tôi không ăn.
> snow | It is snowing. | Trời đang có tuyết rơi.
> baby | The baby is sleeping. | Em bé đang ngủ.
> milk | She is drinking milk. | Cô ấy đang uống sữa.
> dinner | My father is cooking dinner. | Bố tôi đang nấu bữa tối.
> bus | I am waiting for the bus. | Tôi đang chờ xe buýt.
> kite | We are flying a kite. | Chúng tôi đang thả diều.
# me, him, her
= call | Call me! | Gọi cho tôi nhé! | Đứng sau động từ thì I đổi thành me.
- listen | Listen to {me|I|my}! | Nghe tôi này!
- gift | He gives {me|I|my} a gift. | Anh ấy tặng tôi một món quà.
= brother | I love him. | Tôi yêu anh ấy. | He đổi thành him, she đổi thành her.
- mother | This is my mother. I love {her|she|him}. | Đây là mẹ tôi. Tôi yêu mẹ.
- man | That is Tom. Do you know {him|he|his}? | Kia là Tom. Bạn có biết anh ấy không?
= dog | We feed them. | Chúng tôi cho chúng ăn. | We đổi thành us, they đổi thành them.
- cookie | I like these cookies. I want {them|they|it}. | Tôi thích mấy cái bánh này. Tôi muốn lấy chúng.
- teacher | We like Mr. Brown. He teaches {us|we|our}. | Chúng tôi thích thầy Brown. Thầy dạy chúng tôi.
= hat | I like it. | Tôi thích nó. | You và it giữ nguyên.
- cake | This cake is good. I like {it|him|them}. | Bánh này ngon. Tôi thích nó.
- letter | This letter is for {you|your|yours}. | Lá thư này cho bạn.
> phone | She calls him every day. | Cô ấy gọi anh ấy mỗi ngày.
> wait | Please wait for me. | Làm ơn chờ tôi.
> grandmother | My grandmother loves us. | Bà yêu chúng tôi.
> flower | He gives her a flower. | Anh ấy tặng cô ấy một bông hoa.
> cat | I can see them. | Tôi nhìn thấy chúng.
# câu bảo làm
= door | Open the door. | Mở cửa ra. | Bảo ai làm gì: bắt đầu bằng động từ gốc, không cần you.
- sit | {Sit|Sits|Sitting} down, please. | Mời ngồi.
- hand | {Wash|Washes|To wash} your hands. | Rửa tay đi.
= run | Don't run. | Đừng chạy. | Bảo đừng làm: thêm don't lên đầu.
- cry | {Don't|No|Doesn't} cry. | Đừng khóc.
- late | {Don't be|Don't|No be} late. | Đừng đến trễ.
= water | Please drink some water. | Bạn uống chút nước đi. | Thêm please cho lịch sự.
- book | Please {close|closes|closing} your books. | Các bạn gấp sách lại nhé.
- light | Please {turn|turns|to turn} left. | Vui lòng rẽ trái.
= dance | Let's dance! | Mình nhảy đi! | Rủ cùng làm: let's, rồi động từ gốc.
- park | {Let's|Let|Lets us} go to the park. | Mình đi công viên đi.
- lunch | Let's {have|has|having} lunch. | Mình ăn trưa đi.
> window | Please close the window. | Làm ơn đóng cửa sổ.
> flower | Don't pick the flowers. | Đừng hái hoa.
> football | Let's play football. | Mình đá bóng đi.
> traffic light | Stop at the traffic light. | Dừng ở đèn giao thông.
> cake | Don't eat my cake. | Đừng ăn bánh của tôi.
# was, were
= sick | I was sick. | Tôi đã bị ốm. | Chuyện đã qua: am, is đổi thành was.
- tired | I {was|am|were} tired yesterday. | Hôm qua tôi mệt.
- rainy | It {was|is|were} rainy last night. | Đêm qua trời mưa.
= school | We were at school. | Chúng tôi đã ở trường. | Are đổi thành were.
- happy | They {were|are|was} happy yesterday. | Hôm qua họ vui.
- beach | We {were|are|was} at the beach last Sunday. | Chủ nhật trước chúng tôi ở biển.
= cold | It wasn't cold. | Trời đã không lạnh. | Không: was not viết gọn là wasn't, were not là weren't.
- house | He {wasn't|weren't|didn't} at home. | Anh ấy đã không ở nhà.
- open | The shops {weren't|wasn't|isn't} open. | Các cửa hàng đã không mở.
= party | Was the party fun? | Bữa tiệc có vui không? | Hỏi: đưa was, were lên đầu câu.
- late | {Were|Was|Did} you late? | Bạn có đến trễ không?
- film | {Was|Were|Did} the film good? | Phim có hay không?
> doctor | My grandfather was a doctor. | Ông tôi từng là bác sĩ.
> sunny | It was sunny yesterday morning. | Sáng hôm qua trời nắng.
> cinema | We were at the cinema. | Chúng tôi đã ở rạp phim.
> hungry | The children weren't hungry. | Bọn trẻ đã không đói.
> party | Were you at the party? | Bạn có ở bữa tiệc không?
## A2
# worked, went
= walk | I walked home. | Tôi đã đi bộ về nhà. | Việc đã xong trong quá khứ: động từ thêm ed.
- football | We {played|play|plays} football yesterday. | Hôm qua chúng tôi đã đá bóng.
- clean | She {cleaned|clean|cleans} her room last night. | Tối qua cô ấy đã dọn phòng.
= stop | The bus stopped. | Xe buýt đã dừng. | Vài từ đổi chính tả: stop thành stopped, study thành studied.
- cry | The baby {cried|cryed|cryd} last night. | Đêm qua em bé đã khóc.
- dance | They {danced|danceed|dance} all night. | Họ đã nhảy suốt đêm.
= beach | We went to the beach. | Chúng tôi đã đi biển. | Nhiều từ hay dùng đổi hẳn: go thành went, have thành had.
- buy | I {bought|buyed|buy} a hat yesterday. | Hôm qua tôi đã mua một cái mũ.
- see | We {saw|seed|seen} a whale last week. | Tuần trước chúng tôi đã thấy một con cá voi.
= cake | She made a cake. | Cô ấy đã làm một cái bánh. | Quá khứ dùng một dạng cho mọi người, không thêm s.
- letter | He {wrote|writes|wrotes} a letter last night. | Tối qua anh ấy đã viết một lá thư.
- taxi | She {took|tooks|taked} a taxi yesterday. | Hôm qua cô ấy đã đi taxi.
> television | We watched TV last night. | Tối qua chúng tôi đã xem tivi.
> dream | I had a strange dream. | Tôi đã có một giấc mơ lạ.
> train | The train left at noon. | Tàu đã rời đi lúc mười hai giờ trưa.
> key | She found her keys. | Cô ấy đã tìm thấy chìa khóa.
> restaurant | They ate at a nice restaurant. | Họ đã ăn ở một nhà hàng ngon.
# didn't, did you
= sleep | I didn't sleep. | Tôi đã không ngủ. | Không làm trong quá khứ: didn't, rồi động từ gốc.
- breakfast | He didn't {eat|ate|eats} breakfast. | Anh ấy đã không ăn sáng.
- call | She {didn't call|didn't called|not called} me. | Cô ấy đã không gọi tôi.
= film | Did you like the film? | Bạn có thích bộ phim không? | Hỏi về quá khứ: did lên đầu, động từ về dạng gốc.
- win | Did they {win|won|wins}? | Họ có thắng không?
- letter | {Did|Do|Were} you write this letter last night? | Tối qua bạn đã viết lá thư này à?
= shop | Where did you go? | Bạn đã đi đâu? | Từ để hỏi đứng trước did.
- buy | What did you {buy|bought|buying}? | Bạn đã mua gì?
- arrive | When {did he|he did|does he} arrive yesterday? | Hôm qua anh ấy đến lúc nào?
= window | Who broke the window? | Ai đã làm vỡ cửa sổ? | Hỏi ai làm thì không cần did.
- cake | Who {made|did make|did made} this cake? | Ai đã làm cái bánh này?
- phone | Who {called|did call|did called} you? | Ai đã gọi cho bạn?
> passport | I didn't find my passport. | Tôi đã không tìm thấy hộ chiếu.
> tired | Did you sleep well? | Bạn ngủ có ngon không?
> airport | How did you get to the airport? | Bạn đã đến sân bay bằng cách nào?
> rain | It didn't rain last week. | Tuần trước trời không mưa.
> dress | Where did you buy that dress? | Bạn đã mua cái váy đó ở đâu?
# was doing
= sleep | I was sleeping. | Lúc đó tôi đang ngủ. | Đang làm vào lúc đó: was hoặc were, rồi động từ thêm ing.
- cook | She was {cooking|cook|cooked} at six o'clock. | Lúc sáu giờ cô ấy đang nấu ăn.
- television | They {were|was|are} watching TV at ten last night. | Mười giờ tối qua họ đang xem tivi.
= phone | I was eating when you called. | Tôi đang ăn thì bạn gọi. | Việc đang làm dùng was doing, việc chen ngang dùng quá khứ thường.
- rain | We were walking when it {started|was starting|starts} to rain. | Chúng tôi đang đi bộ thì trời đổ mưa.
- bicycle | He {was riding|rides|is riding} his bicycle when he fell. | Anh ấy đang đạp xe thì bị ngã.
= read | I was reading while he was cooking. | Tôi đọc sách trong khi anh ấy nấu ăn. | Hai việc cùng diễn ra: nối bằng while.
- sing | She was singing while she was {driving|drove|drive}. | Cô ấy vừa lái xe vừa hát.
- office | I was working {while|during|for} they were playing. | Tôi làm việc trong khi họ chơi.
= listen | What were you doing? | Lúc đó bạn đang làm gì? | Hỏi: đưa was, were lên trước người làm.
- run | Why {were you|you were|did you} running? | Sao lúc đó bạn lại chạy?
- listen | He {wasn't|didn't|weren't} listening. | Lúc đó anh ấy không nghe.
> snow | It was snowing last night. | Đêm qua trời có tuyết rơi.
> bath | I was having a bath at eight. | Lúc tám giờ tôi đang tắm.
> cat | The cat was sleeping on the sofa. | Con mèo đang ngủ trên ghế sofa.
> bus | We were waiting for the bus. | Chúng tôi đang chờ xe buýt.
> game | They weren't playing a game. | Lúc đó họ không chơi trò chơi.
# going to
= travel | I am going to travel. | Tôi định đi du lịch. | Việc đã định sẵn: am, is, are going to, rồi động từ gốc.
- buy | She is going to {buy|buys|buying} a car. | Cô ấy định mua xe.
- cook | We {are going to|going to|are go to} cook dinner. | Chúng tôi định nấu bữa tối.
= rain | Look! It is going to rain. | Nhìn kìa! Trời sắp mưa. | Nhìn dấu hiệu là biết sắp xảy ra: cũng dùng going to.
- cloudy | The sky is dark. It is {going to rain|raining to|go to rain}. | Trời tối. Sắp mưa rồi.
- ladder | Careful! You {are|will|do} going to fall! | Cẩn thận! Bạn sắp ngã đấy!
= meat | I'm not going to eat meat. | Tôi sẽ không ăn thịt. | Không định làm: thêm not sau am, is, are.
- wait | He {isn't|doesn't|won't} going to wait. | Anh ấy không định chờ.
- party | They {aren't|don't|won't} going to come to the party. | Họ không định đến bữa tiệc.
= dentist | I'm seeing the dentist tomorrow. | Mai tôi đi khám răng. | Đã hẹn ngày giờ thì dùng được cả dạng đang làm.
- plane | We {are flying|flying|flew} to Japan tomorrow. | Mai chúng tôi bay sang Nhật.
- friend | She {is meeting|meeting|met} her friends tonight. | Tối nay cô ấy gặp bạn.
> doctor | She is going to be a doctor. | Cô ấy sẽ trở thành bác sĩ.
> house | They are going to buy a house. | Họ định mua nhà.
> summer | What are you going to do this summer? | Hè này bạn định làm gì?
> television | I am not going to watch TV. | Tôi không định xem tivi.
> train | Our train is leaving tonight. | Tối nay tàu của chúng tôi khởi hành.
# will, won't
= moon | People will live on the moon. | Con người sẽ sống trên mặt trăng. | Đoán tương lai: will, rồi động từ gốc.
- win | I think he will {win|wins|to win}. | Tôi nghĩ anh ấy sẽ thắng.
- snow | It {will|wills|is} snow tomorrow. | Ngày mai trời sẽ có tuyết.
= helpful | I'll help you. | Để tôi giúp bạn. | Vừa quyết định hoặc hứa: will, viết gọn là 'll.
- phone | The phone is ringing. I {will answer|answering|answered} it. | Điện thoại reo kìa. Để tôi nghe.
- call | I promise I {will|am|do} call you. | Tôi hứa sẽ gọi cho bạn.
= late | I won't be late. | Tôi sẽ không đến trễ. | Sẽ không: will not, viết gọn là won't.
- memory | I {won't|don't will|willn't} forget you. | Tôi sẽ không quên bạn.
- open | The shop won't {open|opens|opening} tomorrow. | Ngày mai cửa hàng sẽ không mở.
= window | Shall I open the window? | Tôi mở cửa sổ nhé? | Đề nghị làm giúp hoặc rủ: shall I, shall we.
- dance | {Shall|Are|Does} we dance? | Mình nhảy nhé?
- bag | {Shall|Am|Does} I carry your bag? | Tôi xách túi giúp bạn nhé?
> robot | Robots will do our work. | Robot sẽ làm việc thay chúng ta.
> coffee | I will have a coffee, please. | Cho tôi một ly cà phê.
> sunny | It will be sunny tomorrow. | Ngày mai trời sẽ nắng.
> secret | I won't tell anyone. | Tôi sẽ không kể với ai.
> lunch | Where shall we have lunch? | Mình ăn trưa ở đâu nhỉ?
# should, have to, mustn't
= doctor | You should see a doctor. | Bạn nên đi khám. | Khuyên nên làm: should. Không nên: shouldn't.
- rest | You look tired. You {should|have|shouldn't} rest. | Bạn trông mệt. Bạn nên nghỉ.
- smoke | You {shouldn't|should|don't have} smoke. | Bạn không nên hút thuốc.
= uniform | I have to wear a uniform. | Tôi phải mặc đồng phục. | Bắt buộc phải làm: have to. He, she, it dùng has to.
- wake up | She {has to|have to|has} wake up early. | Cô ấy phải dậy sớm.
- passport | You have to {show|showing|shows} your passport. | Bạn phải trình hộ chiếu.
= stop | You mustn't park here. | Bạn không được đỗ xe ở đây. | Cấm làm: mustn't.
- phone | You {mustn't|don't have to|must} use your phone on a plane. It is dangerous. | Không được dùng điện thoại trên máy bay. Nguy hiểm lắm.
- swim | You mustn't {swim|to swim|swimming} here. | Không được bơi ở đây.
= calendar | You don't have to work today. | Hôm nay bạn không cần đi làm. | Không cần, làm hay không cũng được: don't have to.
- money | It is free. You {don't have to|mustn't|shouldn't to} pay. | Miễn phí. Bạn không cần trả tiền.
- school | It is Sunday. He {doesn't have to|mustn't to|don't have to} go to school. | Chủ nhật rồi. Cậu ấy không phải đi học.
> water | You should drink more water. | Bạn nên uống nhiều nước hơn.
> notebook | I have to do my homework. | Tôi phải làm bài tập.
> cat | You mustn't feed the animals. | Bạn không được cho thú ăn.
> ticket | We don't have to buy a ticket. | Chúng ta không cần mua vé.
> sleep | Children should go to bed early. | Trẻ em nên đi ngủ sớm.
# bigger, more beautiful
= elephant | An elephant is bigger than a dog. | Con voi to hơn con chó. | Từ ngắn thì thêm er, rồi than.
- plane | A plane is {faster|more fast|fastest} than a car. | Máy bay nhanh hơn ô tô.
- giraffe | Giraffes are taller {than|then|as} horses. | Hươu cao cổ cao hơn ngựa.
= rose | This rose is more beautiful. | Bông hồng này đẹp hơn. | Từ dài thì không thêm er mà đặt more ở trước.
- gold | Gold is {more expensive|expensiver|most expensive} than silver. | Vàng đắt hơn bạc.
- lion | A lion is {more dangerous|dangerouser|more dangerouser} than a cat. | Sư tử nguy hiểm hơn mèo.
= happy | I am happier today. | Hôm nay tôi vui hơn. | Từ tận cùng y thì đổi thành ier.
- calculator | English is {easier|easyer|more easier} than math. | Tiếng Anh dễ hơn toán.
- heavy | My bag is {heavier|heavyer|more heavier} than your bag. | Túi của tôi nặng hơn túi của bạn.
= medicine | I feel better. | Tôi thấy khỏe hơn. | Ba từ đặc biệt: good thành better, bad thành worse, far thành farther.
- pizza | This pizza is {better|gooder|more good} than that one. | Pizza này ngon hơn cái kia.
- storm | The weather is {worse|badder|more bad} today. | Hôm nay thời tiết xấu hơn.
> car | My car is older than your car. | Xe của tôi cũ hơn xe của bạn.
> summer | Summer is hotter than spring. | Mùa hè nóng hơn mùa xuân.
> book | The book is more interesting than the film. | Sách hay hơn phim.
> train | The train is cheaper than the plane. | Đi tàu rẻ hơn đi máy bay.
> tall | She is taller than her mother. | Cô ấy cao hơn mẹ.
# the biggest, the most
= whale | The whale is the biggest animal. | Cá voi là con vật to nhất. | Nhất: từ ngắn thì the và đuôi est.
- mountain | It is the {highest|higher|most high} mountain in the world. | Đó là ngọn núi cao nhất thế giới.
- student | She is {the tallest|taller|tallest} girl in the class. | Cô ấy là bạn nữ cao nhất lớp.
= diamond | the most expensive ring | chiếc nhẫn đắt nhất | Từ dài: the most ở trước.
- city | It is the {most beautiful|beautifulest|more beautiful} city in the country. | Đó là thành phố đẹp nhất nước.
- snake | This is the {most dangerous|dangerousest|more dangerous} snake. | Đây là con rắn nguy hiểm nhất.
= friend | You are my best friend. | Bạn là bạn thân nhất của tôi. | Good thành best, bad thành worst.
- pizza | They make the {best|goodest|better} pizza in town. | Họ làm pizza ngon nhất phố.
- day | It was the {worst|baddest|worse} day of my life. | Đó là ngày tệ nhất đời tôi.
= family | the youngest in the family | nhỏ tuổi nhất trong nhà | Trong nhóm, nơi chốn: in. Trong số các cái: of.
- river | It is the longest river {in|of|than} the world. | Đó là con sông dài nhất thế giới.
- calendar | February is the shortest month {of|than|at} the year. | Tháng Hai là tháng ngắn nhất trong năm.
> car | It is the fastest car in the world. | Đó là chiếc xe nhanh nhất thế giới.
> brother | I am the oldest in my family. | Tôi lớn tuổi nhất nhà.
> hotel | It is the cheapest hotel in the city. | Đó là khách sạn rẻ nhất thành phố.
> winter | January is the coldest month. | Tháng Một là tháng lạnh nhất.
> film | It was the most boring film. | Đó là bộ phim chán nhất.
# slowly, well
= turtle | The turtle walks slowly. | Con rùa đi chậm chạp. | Tả cách làm: thêm ly vào tính từ, đứng sau động từ.
- quiet | Please talk {quietly|quiet|quietness}. | Làm ơn nói khẽ thôi.
- drive | He drives {carefully|careful|carefuly}. | Anh ấy lái xe cẩn thận.
= happy | The children played happily. | Bọn trẻ chơi vui vẻ. | Tận cùng y thì đổi thành ily.
- angry | She shouted {angrily|angry|angryly}. | Cô ấy hét lên giận dữ.
- win | We won {easily|easy|easyly}. | Chúng tôi thắng dễ dàng.
= sing | She sings well. | Cô ấy hát hay. | Good thành well. Fast, hard, late thì giữ nguyên.
- piano | He plays the piano very {well|good|goodly}. | Anh ấy chơi piano rất hay.
- run | Horses run {fast|fastly|fasts}. | Ngựa chạy nhanh.
= smile | She is happy. She smiles happily. | Cô ấy vui. Cô ấy cười vui vẻ. | Sau am, is, are, look, feel thì dùng tính từ, không có ly.
- sad | You look {sad|sadly|sadness}. | Trông bạn buồn.
- soft | This bed feels {soft|softly|softness}. | Cái giường này êm.
> rain | It is raining heavily. | Trời đang mưa to.
> swim | My brother swims very well. | Em trai tôi bơi rất giỏi.
> student | She works hard at school. | Cô ấy học hành chăm chỉ ở trường.
> whisper | She speaks very quietly. | Cô ấy nói rất khẽ.
> bus | This bus goes very slowly. | Xe buýt này chạy rất chậm.
# the, a hay để trống
= dog | I have a dog. The dog is black. | Tôi có một con chó. Con chó màu đen. | Nhắc lần đầu: a. Nhắc lại cái đã biết: the.
- hat | I bought a hat and a coat. {The|A|An} hat was cheap. | Tôi mua một cái mũ và một cái áo khoác. Cái mũ thì rẻ.
- film | We watched {a|the|an} film last night. It was a comedy. | Tối qua chúng tôi xem một bộ phim. Đó là phim hài.
= sun | The sun is hot. | Mặt trời nóng. | Chỉ có một, ai cũng biết là cái nào: the.
- moon | Look at {the|a|an} moon! | Nhìn mặt trăng kìa!
- door | Please close {the|a|an} door. | Làm ơn đóng cửa lại.
= cat | I love cats. | Tôi yêu mèo. | Nói chung cả loài, cả loại: để trống.
- snake | She is afraid of {snakes|the snake|a snakes}. | Cô ấy sợ rắn.
- coffee | {Coffee|Coffees|The coffees} keeps me awake. | Cà phê làm tôi tỉnh ngủ.
= breakfast | We have breakfast at home. | Chúng tôi ăn sáng ở nhà. | Bữa ăn, môn thể thao, go to school, at home: để trống.
- tennis | He plays {tennis|the tennis|a tennis}. | Anh ấy chơi quần vợt.
- lunch | We eat {lunch|the lunch|a lunch} at noon. | Chúng tôi ăn trưa lúc mười hai giờ.
> guitar | She can play the guitar. | Cô ấy biết chơi đàn ghi-ta.
> honey | Bears love honey. | Gấu thích mật ong.
> doctor | My sister is a doctor. | Chị tôi là bác sĩ.
> star | The sky is full of stars. | Bầu trời đầy sao.
> lunch | We had lunch in the garden. | Chúng tôi ăn trưa trong vườn.
# much, many, a few, a little
= friend | I don't have many friends. | Tôi không có nhiều bạn. | Đếm được: many. Thường ở câu hỏi và phủ định.
- book | There aren't {many|much|a little} books here. | Ở đây không có nhiều sách.
- egg | We don't have {many|much|a lot} eggs. | Chúng ta không có nhiều trứng.
= clock | We don't have much time. | Chúng ta không có nhiều thời gian. | Không đếm được: much.
- money | I don't have {much|many|a few} money. | Tôi không có nhiều tiền.
- traffic | There isn't {much|many|a few} traffic today. | Hôm nay không đông xe.
= star | There are a lot of stars. | Có rất nhiều sao. | Câu khẳng định: a lot of, đi với loại nào cũng được.
- coffee | He drinks {a lot of|many|a lot} coffee. | Anh ấy uống nhiều cà phê.
- toy | She has {a lot of|much|a little} toys. | Cô bé có nhiều đồ chơi.
= milk | a few apples, a little milk | vài quả táo, một ít sữa | Vài cái đếm được: a few. Một ít không đếm được: a little.
- cookie | I ate {a few|a little|much} cookies. | Tôi đã ăn vài cái bánh quy.
- butter | Add {a little|a few|many} butter. | Thêm một ít bơ.
> snow | There was a lot of snow. | Đã có rất nhiều tuyết.
> question | I have a few questions. | Tôi có vài câu hỏi.
> salt | Add a little salt to the soup. | Thêm một ít muối vào súp.
> beach | There aren't many people here. | Ở đây không có nhiều người.
> water | We don't have much water. | Chúng ta không có nhiều nước.
# want to, enjoy doing
= sleep | I want to sleep. | Tôi muốn ngủ. | Sau want, need, hope, decide, learn: to và động từ gốc.
- travel | We hope {to travel|traveling|travel} next year. | Chúng tôi hy vọng năm sau đi du lịch.
- swim | She is learning {to swim|swim|swims}. | Cô ấy đang học bơi.
= dance | I enjoy dancing. | Tôi thích nhảy. | Sau enjoy, finish, mind, stop: động từ thêm ing.
- cook | He enjoys {cooking|to cook|cook}. | Anh ấy thích nấu ăn.
- notebook | I finished {writing|to write|write} the letter. | Tôi đã viết xong lá thư.
= sing | She is good at singing. | Cô ấy hát giỏi. | Sau in, at, of, for, about: động từ thêm ing.
- mouse | He is afraid of {flying|fly|to fly}. | Anh ấy sợ đi máy bay.
- helpful | Thank you for {helping|help|to help} me. | Cảm ơn bạn đã giúp tôi.
= shop | I went to the shop to buy milk. | Tôi ra cửa hàng để mua sữa. | Để làm gì: to và động từ gốc, không dùng for.
- airport | We went to the airport {to meet|for meet|for to meet} my uncle. | Chúng tôi ra sân bay để đón chú tôi.
- exercise | I run every day {to stay|for stay|staying} healthy. | Tôi chạy mỗi ngày để khỏe mạnh.
> pizza | We decided to order a pizza. | Chúng tôi quyết định gọi pizza.
> rain | It stopped raining. | Trời đã tạnh mưa.
> doctor | She wants to be a doctor. | Cô ấy muốn làm bác sĩ.
> swim | Swimming is good for you. | Bơi lội tốt cho bạn.
> park | I need to walk the dog. | Tôi cần dắt chó đi dạo.
# have done: ever, just, yet
= world | I have been to Japan. | Tôi từng đến Nhật. | Từng trải qua, không nói khi nào: have, rồi dạng ba của động từ.
- whale | I have {seen|saw|see} a whale. | Tôi từng thấy cá voi.
- plane | She {has|have|is} flown in a helicopter. | Cô ấy từng đi trực thăng.
= sushi | Have you ever eaten sushi? | Bạn đã bao giờ ăn sushi chưa? | Bao giờ chưa: ever. Chưa bao giờ: never.
- horse | Have you {ever|never|yet} ridden a horse? | Bạn đã bao giờ cưỡi ngựa chưa?
- snow | He has {never|ever|yet} seen snow. | Anh ấy chưa bao giờ thấy tuyết.
= train | The train has just left. | Tàu vừa mới đi. | Vừa xong: just. Đã xong rồi: already. Đứng trước động từ chính.
- lunch | I have {just|yet|ever} had lunch. I'm full. | Tôi vừa mới ăn trưa. Tôi no rồi.
- notebook | She has {already|yet|ever} finished. She was very fast. | Cô ấy xong rồi. Cô ấy làm rất nhanh.
= letter | I haven't finished yet. | Tôi vẫn chưa xong. | Vẫn chưa, xong chưa: yet, đứng cuối câu.
- bus | The bus hasn't come {yet|already|just}. | Xe buýt vẫn chưa đến.
- bedroom | Have you cleaned your room {yet|just|ever}? | Con dọn phòng chưa?
> elephant | I have never touched an elephant. | Tôi chưa bao giờ chạm vào voi.
> key | She has lost her keys. | Cô ấy làm mất chìa khóa rồi.
> phone | He has just bought a new phone. | Anh ấy vừa mua điện thoại mới.
> film | Have you seen this film? | Bạn xem phim này chưa?
> dinner | Have you had dinner yet? | Bạn ăn tối chưa?
# for, since
= house | I have lived here for ten years. | Tôi sống ở đây mười năm rồi. | Bắt đầu từ trước và giờ vẫn còn: have done. Khoảng bao lâu: for.
- friend | We have been friends {for|since|from} a long time. | Chúng tôi là bạn đã lâu.
- sick | He has been sick {for|since|at} a week. | Anh ấy ốm một tuần nay.
= calendar | I have worked here since Monday. | Tôi làm ở đây từ thứ Hai. | Tính từ mốc nào: since.
- morning | She has been here {since|for|from} this morning. | Cô ấy ở đây từ sáng nay.
- summer | It hasn't rained {since|for|in} July. | Từ tháng Bảy đến giờ trời chưa mưa.
= cat | I have had this cat for years. | Tôi nuôi con mèo này nhiều năm rồi. | Vẫn còn đến giờ thì không dùng I have this cat for years.
- teacher | He {has been|is|was} a teacher since last year. | Anh ấy là giáo viên từ năm ngoái đến nay.
- car | We {have had|have|are having} this car for ten years. | Chúng tôi có chiếc xe này mười năm rồi.
= clock | How long have you lived here? | Bạn sống ở đây bao lâu rồi? | Hỏi được bao lâu rồi: how long have you.
- friend | How long {have you known|do you know|are you knowing} her? | Bạn quen cô ấy bao lâu rồi?
- guitar | How {long|much|many} have you played the guitar? | Bạn chơi ghi-ta bao lâu rồi?
> city | She has lived in this city for years. | Cô ấy sống ở thành phố này nhiều năm rồi.
> dog | We have had our dog since March. | Chúng tôi nuôi con chó từ tháng Ba.
> school | I have known him since school. | Tôi quen anh ấy từ hồi đi học.
> grandmother | I haven't seen my grandmother for a month. | Cả tháng rồi tôi chưa gặp bà.
> doctor | How long has she been a doctor? | Cô ấy làm bác sĩ bao lâu rồi?
# if it rains
= ice | If you heat ice, it melts. | Nếu đun nóng đá thì nó tan. | Luôn luôn đúng: hai vế đều dùng hiện tại thường.
- water | If water gets very cold, it {freezes|froze|freezing}. | Nước mà quá lạnh thì đóng băng.
- plant | Plants die if they {don't get|didn't get|won't get} water. | Cây chết nếu không có nước.
= umbrella | If it rains, I will stay home. | Nếu trời mưa, tôi sẽ ở nhà. | Có thể xảy ra: vế if dùng hiện tại, vế kia dùng will.
- bus | If we are late, we {will miss|missed|miss will} the bus. | Nếu trễ, chúng ta sẽ lỡ xe buýt.
- money | If I {have|will have|had} time, I will help you. | Nếu có thời gian, tôi sẽ giúp bạn.
= sick | You will be sick if you eat that. | Bạn sẽ bị bệnh nếu ăn thứ đó. | Vế if đứng sau cũng được, lúc đó bỏ dấu phẩy.
- question | You will pass if you {study|will study|studied} hard. | Bạn sẽ đậu nếu học chăm.
- angry | She will be angry if you {are|will be|be} late. | Cô ấy sẽ giận nếu bạn đến trễ.
= phone | I'll call you when I arrive. | Tôi sẽ gọi bạn khi đến nơi. | Sau when, before, after nói về tương lai cũng không dùng will.
- dinner | We will eat when he {comes|will come|came} home. | Chúng ta sẽ ăn khi anh ấy về.
- bed | I'll brush my teeth before I {go|will go|went} to bed. | Tôi sẽ đánh răng trước khi đi ngủ.
> sunny | If it is sunny, we will go swimming. | Nếu trời nắng, chúng ta sẽ đi bơi.
> train | If you hurry, you will catch the train. | Nếu nhanh lên, bạn sẽ kịp tàu.
> angry | If you shout, the baby will cry. | Nếu bạn hét, em bé sẽ khóc.
> question | If you don't study, you won't pass. | Nếu không học, bạn sẽ không đậu.
> tired | If I am tired, I go to bed early. | Khi mệt, tôi đi ngủ sớm.
## B1
# have done hay did
= museum | I have visited the museum. | Tôi từng đến bảo tàng đó. | Không nói khi nào, chỉ quan tâm là đã từng: have done.
- country | She {has visited|visited|visits} ten countries so far. | Đến nay cô ấy đã đi mười nước.
- lobster | {Have you ever eaten|Did you ever eaten|Are you ever eating} lobster? | Bạn đã bao giờ ăn tôm hùm chưa?
= calendar | I visited it last year. | Tôi đã đến đó năm ngoái. | Có mốc thời gian đã qua như yesterday, last year, ago: did.
- castle | We {saw|have seen|have saw} the castle last summer. | Hè năm ngoái chúng tôi đã xem lâu đài.
- hospital | He {left|has left|leaves} the hospital ten days ago. | Anh ấy đã ra viện mười ngày trước.
= paint | Someone has painted the door. | Ai đó đã sơn cánh cửa. | Kết quả còn thấy lúc này: have done.
- tap | Look! Someone {has broken|broke yesterday|breaks} the tap. | Nhìn kìa! Ai đó làm hỏng vòi nước rồi.
- ticket | I {have lost|am losing|was lost} my ticket, so I can't get in. | Tôi làm mất vé rồi nên không vào được.
= bakery | She has gone to the bakery. | Cô ấy đi ra tiệm bánh rồi. | Has gone: đang ở đó, chưa về. Has been: đã đi và về rồi.
- office | He isn't here. He has {gone|been|went} to the office. | Anh ấy không ở đây. Anh ấy đến văn phòng rồi.
- island | I have {been|gone|went} to that island twice. | Tôi đã đến hòn đảo đó hai lần.
> concert | We went to a concert last night. | Tối qua chúng tôi đi xem hòa nhạc.
> hammer | I have never used a hammer. | Tôi chưa bao giờ dùng búa.
> tower | They built this tower a century ago. | Họ xây tòa tháp này cách đây một thế kỷ.
> theater | Have you been to the new theater? | Bạn đến nhà hát mới chưa?
> scissors | Someone has taken my scissors. | Ai đó lấy mất kéo của tôi rồi.
# have been doing
= paintbrush | I have been painting. | Nãy giờ tôi sơn. | Việc kéo dài đến lúc này: have been, rồi động từ thêm ing.
- rain | It has been {raining|rained|rain} all day. | Trời mưa suốt cả ngày.
- bus | We have {been waiting|waiting|be waiting} for an hour. | Chúng tôi chờ cả tiếng rồi.
= tired | I'm tired because I have been running. | Tôi mệt vì nãy giờ chạy bộ. | Giải thích vì sao bây giờ lại thế này.
- upset | Her eyes are red. She {has been crying|will cry|cries}. | Mắt cô ấy đỏ. Nãy giờ cô ấy khóc.
- dirty | I'm dirty because I {have been working|will work|work} in the garden. | Tôi bẩn vì nãy giờ làm vườn.
= envelope | I have written ten letters. | Tôi đã viết xong mười lá thư. | Nói số lượng đã xong thì dùng have done, không dùng ing.
- cookie | She has {baked|been baking} ten cakes today. | Hôm nay cô ấy đã nướng mười cái bánh.
- notebook | I have {finished|been finishing} the book. It was great. | Tôi đọc xong quyển sách rồi. Hay lắm.
= friendship | I have known her for years. | Tôi quen cô ấy nhiều năm rồi. | Know, like, want, have (có) không dùng dạng ing.
- secret | He has {known|been knowing} the secret for months. | Anh ấy biết bí mật này mấy tháng rồi.
- tent | We have {had|been having} this tent for years. | Chúng tôi có cái lều này nhiều năm rồi.
> university | She has been studying at university since last year. | Cô ấy học đại học từ năm ngoái.
> snow | It has been snowing since midnight. | Tuyết rơi từ nửa đêm đến giờ.
> crowd | People have been arriving all morning. | Người ta đến suốt cả buổi sáng.
> ladder | How long have you been standing there? | Bạn đứng đó bao lâu rồi?
> glue | What have you been doing? | Nãy giờ bạn làm gì vậy?
# had done
= train | The train had left when I arrived. | Khi tôi đến thì tàu đã chạy rồi. | Trong hai việc đã qua, việc xảy ra trước dùng had done.
- film | The film {had started|has started|starts} when we got there. | Khi chúng tôi tới thì phim đã bắt đầu.
- shop | When we got there, the shop {had closed|has closed|closes}. | Khi chúng tôi tới thì cửa hàng đã đóng.
= lock | I had forgotten my key. | Tôi đã quên chìa khóa. | Had dùng cho mọi người, rồi dạng ba của động từ.
- wallet | He couldn't pay because he {had left|has left|had leave} his wallet at home. | Anh ấy không trả tiền được vì đã để quên ví ở nhà.
- puddle | The road was wet because it had {rained|rain|raining}. | Đường ướt vì trước đó trời đã mưa.
= elephant | I had never seen an elephant before. | Trước đó tôi chưa từng thấy voi. | Đi cùng already, never, before khi kể chuyện quá khứ.
- plane | She was nervous. She {had never flown|has never flown|never flies} before. | Cô ấy hồi hộp. Trước đó cô ấy chưa từng đi máy bay.
- dinner | By the time I got home, they had {already eaten|already ate|ate already}. | Lúc tôi về nhà thì họ đã ăn xong.
= bell | I left after the bell rang. | Tôi về sau khi chuông reo. | Kể lần lượt theo thứ tự thì chỉ cần quá khứ thường.
- letter | She opened the letter, {saw|had seen|sees} his name and cried. | Cô ấy mở thư, thấy tên anh ấy rồi khóc.
- alarm | I {woke|had woken|wake} up, got dressed and went out. | Tôi dậy, mặc đồ rồi ra ngoài.
> passport | He realized he had lost his passport. | Anh ấy nhận ra mình đã làm mất hộ chiếu.
> fire station | The fire had gone out when we arrived. | Khi chúng tôi đến thì lửa đã tắt rồi.
> hungry | I was hungry because I hadn't eaten breakfast. | Tôi đói vì chưa ăn sáng.
> bridge | They had crossed the bridge before dark. | Họ đã qua cầu trước khi trời tối.
> happy | We were happy because we had won. | Chúng tôi vui vì đã thắng.
# used to
= bicycle | I used to ride a bicycle. | Ngày trước tôi hay đi xe đạp. | Trước kia thường làm, giờ không còn: used to, rồi động từ gốc.
- village | We used to {live|living|lived} in a village. | Trước kia chúng tôi sống ở làng.
- guitar | He {used to play|uses to play|used to playing} the guitar. | Trước kia anh ấy chơi ghi-ta.
= factory | There used to be a factory here. | Trước kia ở đây có một nhà máy. | Tình trạng trước kia cũng dùng used to.
- hair | She used to {have|has|having} long hair. | Trước kia cô ấy tóc dài.
- cinema | There {used to be|used to|was used to be} a cinema here. | Trước kia ở đây có rạp phim.
= coffee | I didn't use to like coffee. | Trước kia tôi không thích cà phê. | Có didn't hoặc did rồi thì use to không còn chữ d.
- shy | He didn't {use to|used to|using to} be shy. | Trước kia anh ấy không nhút nhát.
- smoke | Did you {use to|used to|using to} smoke? | Trước kia bạn có hút thuốc không?
= wake up | I usually wake up early. | Tôi thường dậy sớm. | Thói quen bây giờ thì dùng usually, không có use to.
- tea | I {usually drink|use to drink|used drink} tea these days. | Dạo này tôi thường uống trà.
- bus | Now she {usually takes|uses to take|used to take} the bus. | Bây giờ cô ấy thường đi xe buýt.
> teacher | My father used to be a teacher. | Bố tôi trước kia là giáo viên.
> doll | My sister used to collect dolls. | Chị tôi trước kia sưu tầm búp bê.
> dark | I used to be afraid of the dark. | Trước kia tôi sợ bóng tối.
> letter | People used to write more letters. | Trước kia người ta viết thư nhiều hơn.
> beach | Did you use to live near the beach? | Trước kia bạn có sống gần biển không?
# must be, might be, can't be
= tired | You must be tired. | Chắc hẳn bạn mệt lắm. | Gần như chắc chắn đúng: must.
- castle | They have a castle. They {must|can't|mustn't} be rich. | Họ có cả lâu đài. Chắc hẳn họ giàu.
- light | The lights are on. Someone {must|can't|mustn't} be home. | Đèn sáng. Chắc hẳn có người ở nhà.
= spider | It might be poisonous. | Có thể nó có độc. | Có thể, không chắc: might, may hoặc could.
- rain | Take a raincoat. It {might|can't|must to} rain. | Mang áo mưa đi. Trời có thể mưa.
- office | I'm not sure, but she {might|must|can't} be in the office. | Tôi không chắc, nhưng có thể cô ấy ở văn phòng.
= tiger | It can't be a tiger. | Không thể nào là hổ. | Chắc chắn không phải: can't, không dùng mustn't.
- hungry | You {can't|must|might} be hungry. You have just eaten! | Bạn không thể đói được. Bạn vừa ăn xong!
- diamond | It is too cheap. It {can't|must|mustn't} be a real diamond. | Rẻ quá. Không thể là kim cương thật.
= sleepy | He must be sleeping. | Chắc anh ấy đang ngủ. | Đoán việc đang diễn ra: must be, rồi thêm ing.
- laugh | They must {be having|having|to have} fun. | Chắc họ đang vui lắm.
- phone | She isn't answering. She might {be driving|driving|to drive}. | Cô ấy không nghe máy. Có thể cô ấy đang lái xe.
> crazy | You must be crazy! | Chắc bạn điên rồi!
> hurry | We might be late for the concert. | Có thể chúng ta sẽ trễ buổi hòa nhạc.
> wolf | That can't be a wolf. | Đó không thể là chó sói.
> doctor | She must be a good doctor. | Chắc cô ấy là một bác sĩ giỏi.
> cave | There might be a bear in the cave. | Có thể có gấu trong hang.
# too, enough, as ... as
= heavy | The box is too heavy. | Cái hộp nặng quá. | Quá mức nên không ổn: too đứng trước tính từ.
- hot | The soup is {too|enough|very much} hot to eat. | Món súp nóng quá không ăn được.
- young | He is too young {to drive|for drive|driving}. | Cậu ấy còn quá nhỏ để lái xe.
= tall | She is tall enough. | Cô ấy đủ cao. | Đủ: enough đứng sau tính từ.
- ladder | The ladder isn't {long enough|enough long|too long}. | Cái thang không đủ dài.
- brave | He is brave {enough|too|very} to jump. | Anh ấy đủ can đảm để nhảy.
= money | We have enough money. | Chúng ta có đủ tiền. | Với danh từ thì enough đứng trước.
- chair | There aren't {enough chairs|chairs enough|too chairs}. | Không có đủ ghế.
- crowded | There are {too many|too much|enough} people here. I can't move. | Ở đây đông người quá. Tôi không nhúc nhích được.
= giraffe | He is as tall as his father. | Anh ấy cao bằng bố. | Bằng nhau: as, tính từ, as. Không bằng: not as ... as.
- lazy | My cat is as lazy {as|than|like} my brother. | Con mèo của tôi lười như em trai tôi.
- motorbike | A bicycle isn't {as fast|faster|so faster} as a motorbike. | Xe đạp không nhanh bằng xe máy.
> coffee | This coffee is too hot to drink. | Cà phê này nóng quá không uống được.
> sharp | The knife isn't sharp enough. | Con dao không đủ sắc.
> tent | The tent is big enough for us. | Cái lều đủ rộng cho chúng tôi.
> strong | She is as strong as a horse. | Cô ấy khỏe như ngựa.
> loud | It is too noisy to sleep. | Ồn quá không ngủ được.
# who, which, where
= doctor | the man who helped me | người đàn ông đã giúp tôi | Nói rõ là người nào: who.
- vet | A vet is a person {who|which|where} helps animals. | Bác sĩ thú y là người giúp động vật.
- friend | I have a friend {who|which|where} speaks English. | Tôi có một người bạn nói tiếng Anh.
= key | the key which opens this door | chìa khóa mở cánh cửa này | Nói rõ là vật nào: which.
- bakery | This is the shop {which|who|where} sells fresh bread. | Đây là cửa hàng bán bánh mì tươi.
- machine | It is a machine {which|who|where} cleans the floor. | Đó là cái máy lau sàn.
= cottage | the house where I was born | ngôi nhà nơi tôi sinh ra | Nói rõ là nơi nào: where.
- hotel | That is the hotel {where|which|who} we stayed. | Kia là khách sạn chúng tôi đã ở.
- cafe | This is the cafe {where|which|who} we met. | Đây là quán cà phê nơi chúng ta gặp nhau.
= gift | the gift that you gave me | món quà bạn tặng tôi | That thay được who, which. Đừng nhắc lại it ở cuối.
- cake | The cake that you made {was|it was|which was} delicious. | Cái bánh bạn làm ngon lắm.
- film | The film that I {saw|saw it|seeing} was boring. | Bộ phim tôi xem chán lắm.
> pilot | I know a man who is a pilot. | Tôi quen một người đàn ông là phi công.
> wolf | A wolf is an animal that hunts at night. | Chó sói là con vật săn mồi vào ban đêm.
> park | This is the park where I run. | Đây là công viên nơi tôi chạy bộ.
> umbrella | I lost the umbrella that you gave me. | Tôi làm mất cái ô bạn tặng tôi.
> firefighter | The firefighter who saved her is my uncle. | Người lính cứu hỏa cứu cô ấy là chú tôi.
# is made, was built
= cheese | Cheese is made from milk. | Phô mai được làm từ sữa. | Được làm: is hoặc are, rồi dạng ba của động từ.
- rice | Rice {is grown|is growing|grows by} in Vietnam. | Lúa được trồng ở Việt Nam.
- office | The rooms {are cleaned|are cleaning|clean} every day. | Các phòng được dọn mỗi ngày.
= castle | The castle was built long ago. | Lâu đài được xây từ lâu. | Trong quá khứ: was hoặc were.
- window | The window {was broken|is breaking|was broke} last night. | Cửa sổ bị vỡ tối qua.
- prison | The thieves were {caught|catch|catching} yesterday. | Bọn trộm bị bắt hôm qua.
= telephone | It was invented by Bell. | Nó được Bell phát minh. | Muốn nói ai làm thì thêm by.
- art gallery | This picture was painted {by|from|with} my sister. | Bức tranh này do chị tôi vẽ.
- shark | He was bitten {by|from|of} a shark. | Anh ấy bị cá mập cắn.
= kebab | Was it cooked at home? | Món này nấu ở nhà à? | Hỏi: đưa is, was lên đầu. Không: thêm not.
- toy | {Were|Did|Was} these toys made in Japan? | Mấy món đồ chơi này sản xuất ở Nhật à?
- letter | The letter {wasn't|didn't|weren't} sent. | Lá thư đã không được gửi.
> bridge | The bridge was built last year. | Cây cầu được xây năm ngoái.
> language | English is spoken in many countries. | Tiếng Anh được nói ở nhiều nước.
> wallet | My wallet was stolen on the bus. | Ví của tôi bị trộm trên xe buýt.
> wine | Wine is made from grapes. | Rượu vang được làm từ nho.
> car | These cars are made in Germany. | Những chiếc xe này sản xuất ở Đức.
# if I had, I would
= money | If I had money, I would travel. | Nếu có tiền, tôi sẽ đi du lịch. | Tưởng tượng, không có thật lúc này: if dùng quá khứ, vế kia dùng would.
- castle | If I were rich, I {would buy|will buy|bought} a castle. | Nếu giàu, tôi sẽ mua lâu đài.
- wing | If I {had|have|would have} wings, I would fly. | Nếu có cánh, tôi sẽ bay.
= think | If I were you, I would wait. | Nếu là bạn, tôi sẽ chờ. | To be thì dùng were cho mọi người. Đây là cách khuyên.
- doctor | If I {were|am|would be} you, I would see a doctor. | Nếu là bạn, tôi sẽ đi khám.
- car | If I were you, I {wouldn't|won't|didn't} buy that car. | Nếu là bạn, tôi sẽ không mua chiếc xe đó.
= secret | I would tell you if I knew. | Nếu biết thì tôi sẽ nói với bạn. | Vế if không có would.
- phone | I would call him if I {knew|know|would know} his number. | Tôi sẽ gọi nếu biết số của anh ấy.
- happy | She would be happier if she {didn't work|doesn't work|wouldn't work} so much. | Cô ấy sẽ vui hơn nếu không làm nhiều đến vậy.
= question | What would you do? | Bạn sẽ làm gì? | Hỏi: đưa would lên trước người làm.
- shark | What would you do if you {saw|see|would see} a shark? | Bạn sẽ làm gì nếu thấy cá mập?
- island | Where {would you|you would|did you} live if you could choose? | Bạn sẽ sống ở đâu nếu được chọn?
> beach | If we lived here, we would swim every day. | Nếu sống ở đây, ngày nào chúng tôi cũng bơi.
> late | If I had a car, I wouldn't be late. | Nếu có xe thì tôi sẽ không bị trễ.
> lion | If I met a lion, I would run. | Nếu gặp sư tử, tôi sẽ chạy.
> guitar | I would be sad if you left. | Tôi sẽ buồn nếu bạn đi.
> regret | If I were you, I would say sorry. | Nếu là bạn, tôi sẽ xin lỗi.
# said that, told me
= tired | She said that she was tired. | Cô ấy nói là cô ấy mệt. | Kể lại lời người khác: động từ lùi về quá khứ một bậc.
- hungry | He said he {was|is|be} hungry that day. | Hôm đó anh ấy nói là anh ấy đói.
- vegetarian | She said that she {didn't eat|doesn't eats|not ate} meat. | Cô ấy nói là không ăn thịt.
= promise | He said he would come. | Anh ấy nói là sẽ đến. | Will đổi thành would, can thành could.
- call | She said she {would|will|wills} call me the next day. | Cô ấy nói hôm sau sẽ gọi tôi.
- swim | He said that he {could|can to|cans} swim. | Anh ấy nói là biết bơi.
= wallet | He said he had lost his wallet. | Anh ấy nói đã làm mất ví. | Did và have done đều đổi thành had done.
- island | They said they {had seen|have saw|had saw} a ghost there. | Họ nói đã thấy ma ở đó.
- office | She said she had {finished|finish|finishing} the work. | Cô ấy nói đã xong việc.
= secret | He told me a secret. | Anh ấy kể tôi nghe một bí mật. | Told phải có người nghe đi liền sau. Said thì không.
- talk | She {told|said|spoke} me that she was busy. | Cô ấy nói với tôi là cô ấy bận.
- angry | He {said|told|told to} that he was angry. | Anh ấy nói là anh ấy giận.
> happy | She said that she was very happy. | Cô ấy nói là cô ấy rất vui.
> train | He told me the train was late. | Anh ấy bảo tôi là tàu bị trễ.
> hospital | They said he was in hospital. | Họ nói anh ấy đang nằm viện.
> rain | You said it wouldn't rain! | Bạn nói là trời sẽ không mưa mà!
> piano | She told us she could play the piano. | Cô ấy kể với chúng tôi là biết chơi piano.
# asked if, told me to
= wait | She told me to wait. | Cô ấy bảo tôi chờ. | Bảo ai làm gì: told, người đó, to và động từ gốc.
- quiet | The teacher told us {to be|be|being} quiet. | Cô giáo bảo chúng tôi giữ trật tự.
- medicine | The doctor told him {to take|take|took} the medicine. | Bác sĩ bảo anh ấy uống thuốc.
= touch | He told me not to touch it. | Anh ấy bảo tôi đừng chạm vào. | Bảo đừng làm: not to.
- fire | She told them {not to|not|don't} play with fire. | Cô ấy bảo chúng đừng chơi với lửa.
- worried | He told me {not to worry|don't worry|not worry}. | Anh ấy bảo tôi đừng lo.
= question | She asked if I was ready. | Cô ấy hỏi tôi sẵn sàng chưa. | Kể lại câu hỏi có hay không: asked if.
- thirsty | He asked {if|that|did} I was thirsty. | Anh ấy hỏi tôi có khát không.
- hotel | We asked if {there was|was there|is there} a hotel nearby. | Chúng tôi hỏi gần đó có khách sạn không.
= location | He asked where I lived. | Anh ấy hỏi tôi sống ở đâu. | Kể lại câu hỏi thì xếp như câu thường, không đảo, không có did.
- name | She asked what {my name was|was my name|my name}. | Cô ấy hỏi tên tôi là gì.
- airport | They asked where {the airport was|was the airport|did the airport}. | Họ hỏi sân bay ở đâu.
> window | She asked me to close the window. | Cô ấy nhờ tôi đóng cửa sổ.
> swim | He asked if I could swim. | Anh ấy hỏi tôi có biết bơi không.
> dog | They told us to feed the dog. | Họ bảo chúng tôi cho chó ăn.
> sad | I asked why she was sad. | Tôi hỏi vì sao cô ấy buồn.
> clean | My mother told me to clean my room. | Mẹ bảo tôi dọn phòng.
# do you know where ...
= station | Do you know where the station is? | Bạn có biết nhà ga ở đâu không? | Hỏi lịch sự: sau where, what, how thì xếp như câu thường.
- toilet | Do you know where {the toilet is|is the toilet|the toilet}? | Bạn có biết nhà vệ sinh ở đâu không?
- price | Can you tell me how much {it costs|does it cost|costs it}? | Bạn cho tôi biết giá bao nhiêu được không?
= clock | Can you tell me what time it is? | Bạn cho tôi biết mấy giờ được không? | Không cần do, does, did nữa.
- bus | Do you know when {the bus leaves|does the bus leave|leaves the bus}? | Bạn có biết khi nào xe buýt chạy không?
- man | I don't know what {he wants|does he want|wants he}. | Tôi không biết anh ấy muốn gì.
= bank | Do you know if the bank is open? | Bạn có biết ngân hàng mở cửa chưa? | Câu hỏi có hay không: thêm if.
- pharmacy | Do you know {if|what|does} there is a pharmacy near here? | Bạn có biết gần đây có hiệu thuốc không?
- concert | I wonder {if|that|does} she likes the concert. | Không biết cô ấy có thích buổi hòa nhạc không.
= map | I don't know how to get there. | Tôi không biết đi đến đó thế nào. | Rút gọn: how to, what to, where to.
- remote control | Can you show me {how to|how|to how} use this? | Bạn chỉ tôi cách dùng cái này được không?
- dress | I don't know what {to wear|wear|wearing}. | Tôi không biết mặc gì.
> key | I don't know where my keys are. | Tôi không biết chìa khóa ở đâu.
> museum | Do you know when the museum opens? | Bạn có biết khi nào bảo tàng mở cửa không?
> statue | Can you tell me who that is? | Bạn cho tôi biết đó là ai được không?
> confused | I don't understand what you mean. | Tôi không hiểu ý bạn.
> cook | She doesn't know how to cook. | Cô ấy không biết nấu ăn.
# isn't it?
= cold | It's cold, isn't it? | Trời lạnh nhỉ? | Câu khẳng định thì đuôi phủ định.
- beautiful | She is beautiful, {isn't she|is she|doesn't she}? | Cô ấy đẹp nhỉ?
- crowded | They are late, {aren't they|are they|don't they}? | Họ trễ nhỉ?
= angry | You aren't angry, are you? | Bạn không giận chứ? | Câu phủ định thì đuôi khẳng định.
- hospital | He isn't sick, {is he|isn't he|does he}? | Anh ấy không ốm chứ?
- swim | You can't swim, {can you|can't you|do you}? | Bạn không biết bơi phải không?
= coffee | You like coffee, don't you? | Bạn thích cà phê phải không? | Động từ thường thì mượn do, does, did.
- cafe | She works here, {doesn't she|isn't she|don't she}? | Cô ấy làm ở đây phải không?
- win | They won, {didn't they|weren't they|don't they}? | Họ thắng rồi phải không?
= film | You have seen it, haven't you? | Bạn xem rồi phải không? | Have, will, can thì dùng lại chính từ đó.
- helpful | You will help me, {won't you|don't you|aren't you}? | Bạn sẽ giúp tôi chứ?
- train | The train has left, {hasn't it|isn't it|doesn't it}? | Tàu đi rồi phải không?
> sunny | It's a beautiful day, isn't it? | Hôm nay đẹp trời nhỉ?
> piano | You can play the piano, can't you? | Bạn biết chơi piano phải không?
> dog | You don't like dogs, do you? | Bạn không thích chó phải không?
> teacher | She was your teacher, wasn't she? | Cô ấy từng là giáo viên của bạn phải không?
> forgive | You won't forget, will you? | Bạn sẽ không quên chứ?
# so do I, neither do I
= music | I love music. So do I. | Tôi mê nhạc. Tôi cũng vậy. | Cũng vậy, đáp câu khẳng định: so, do, rồi người.
- pizza | I like pizza. So {do|am|does} I. | Tôi thích pizza. Tôi cũng vậy.
- dog | She has a dog. So {does|do|is} he. | Cô ấy có chó. Anh ấy cũng vậy.
= meat | I don't eat meat. Neither do I. | Tôi không ăn thịt. Tôi cũng không. | Cũng không, đáp câu phủ định: neither.
- spider | I don't like spiders. {Neither|So|Either} do I. | Tôi không thích nhện. Tôi cũng không.
- golf course | He doesn't play golf. Neither {does|do|is} she. | Anh ấy không chơi gôn. Cô ấy cũng không.
= tired | I'm tired. So am I. | Tôi mệt. Tôi cũng vậy. | Lặp lại đúng loại từ của câu trước: am, was, can, have.
- student | I am a student. So {am|do|are} I. | Tôi là học sinh. Tôi cũng vậy.
- ski | I can't ski. Neither {can|do|am} I. | Tôi không biết trượt tuyết. Tôi cũng không.
= tea | I like tea too. I don't like tea either. | Tôi cũng thích trà. Tôi cũng không thích trà. | Too ở cuối câu khẳng định, either ở cuối câu phủ định.
- cheese | She doesn't like cheese {either|too|neither}. | Cô ấy cũng không thích phô mai.
- concert | We went to the concert {too|either|neither}. | Chúng tôi cũng đi buổi hòa nhạc.
> brother | My brother is tall and so am I. | Anh tôi cao và tôi cũng vậy.
> horse | She can ride and so can he. | Cô ấy biết cưỡi ngựa và anh ấy cũng vậy.
> beach | He didn't swim and neither did we. | Anh ấy không bơi và chúng tôi cũng không.
> hungry | I am hungry and so are they. | Tôi đói và họ cũng vậy.
> smoke | He doesn't smoke and neither do I. | Anh ấy không hút thuốc và tôi cũng không.
# turn it off
= switch | Turn off the light. | Tắt đèn đi. | Động từ đi cặp với on, off, up, down: nghĩa đổi theo từ thứ hai.
- television | It's too loud. Please turn {down|up|on} the TV. | Ồn quá. Làm ơn vặn nhỏ tivi.
- radio | I want some music. Turn {on|off|out} the radio. | Tôi muốn nghe nhạc. Bật radio lên đi.
= light bulb | Turn it off. | Tắt nó đi. | It, them, him phải đứng ở giữa.
- plug | The phone is ringing. Pick {it up|up it|it}! | Điện thoại reo kìa. Nhấc máy đi!
- shoe | Your shoes are dirty. Take {them off|off them|off they}! | Giày bạn bẩn. Cởi ra đi!
= wake up | I get up at six. | Tôi dậy lúc sáu giờ. | Nhiều cặp không cần vật theo sau: get up, sit down, grow up.
- village | She grew {up|on|off} in a village. | Cô ấy lớn lên ở làng.
- machine | My car broke {down|up|off} on the road. | Xe của tôi hỏng giữa đường.
= baby | She looks after the baby. | Cô ấy trông em bé. | Look after: trông nom. Look for: tìm. Hai cặp này không tách ra được.
- key | I am looking {for|after|up} my keys. | Tôi đang tìm chìa khóa.
- dog | Can you look {after|for|up} my dog this weekend? | Cuối tuần này bạn trông chó giúp tôi nhé?
> jacket | It's cold, so put it on. | Trời lạnh, mặc nó vào đi.
> trash | Please don't throw it away. | Làm ơn đừng vứt nó đi.
> plane | The plane took off on time. | Máy bay cất cánh đúng giờ.
> lazy | You should never give up. | Đừng bao giờ bỏ cuộc.
> website | I will look it up online. | Tôi sẽ tra nó trên mạng.
## B2
# if I had known
= knight | If I had known, I would have come. | Nếu biết thì tôi đã đến. | Tiếc chuyện đã qua: if had done, vế kia would have done.
- alarm clock | If I had {woken|woke|wake} up earlier, I would have caught the train. | Nếu dậy sớm hơn, tôi đã kịp tàu.
- first aid kit | If she had called us, we {would have helped|would help|will have helped} her. | Nếu cô ấy gọi, chúng tôi đã giúp.
= accident | He wouldn't have crashed. | Anh ấy đã không bị đâm xe. | Không: hadn't done, wouldn't have done.
- crash | He {wouldn't have crashed|wouldn't crashed|hadn't crashed} if he had been careful. | Anh ấy đã không đâm xe nếu cẩn thận.
- map | If we {hadn't had|haven't had|wouldn't have had} a map, we would have got lost. | Nếu không có bản đồ thì chúng tôi đã lạc.
= umbrella | If I'd taken an umbrella, I'd have stayed dry. | Nếu mang ô thì tôi đã không ướt. | Viết gọn: I'd là I had ở vế if, là I would ở vế kia.
- contract | If you'd seen the contract, you'd {have known|had known|knew} the truth then. | Nếu xem hợp đồng thì lúc đó bạn đã biết sự thật.
- ferry | If they'd {left|leave|leaving} earlier, they'd have caught the ferry. | Nếu đi sớm hơn, họ đã kịp phà.
= win | We might have won. | Có lẽ chúng tôi đã thắng. | Không chắc: thay would bằng might hoặc could.
- interview | If he had been on time, he {might have got|might got|may get} the job. | Nếu đến đúng giờ, có lẽ anh ấy đã được nhận.
- win | We could {have won|had won|won} if we had trained more. | Nếu tập nhiều hơn, chúng tôi đã có thể thắng.
> phone | If you had called, I would have come. | Nếu bạn gọi thì tôi đã đến.
> deadline | If we had started earlier, we would have finished. | Nếu bắt đầu sớm hơn, chúng ta đã xong.
> party | I would have gone if they had invited me. | Nếu họ mời thì tôi đã đi.
> storm | If it hadn't rained, we would have gone sailing. | Nếu trời không mưa, chúng tôi đã đi thuyền.
> password | If I hadn't forgotten it, I wouldn't have called you. | Nếu không quên nó thì tôi đã không gọi bạn.
# I wish
= money | I wish I had more money. | Ước gì tôi có nhiều tiền hơn. | Ước khác đi ở hiện tại: động từ lùi về quá khứ.
- tall | I wish I {were|am|will be} taller. | Ước gì tôi cao hơn.
- guitar | She wishes she {could|can|will} play the guitar. | Cô ấy ước mình biết chơi ghi-ta.
= regret | I wish I had studied harder. | Ước gì ngày đó tôi học chăm hơn. | Tiếc chuyện đã qua: had done.
- receipt | I wish I {had kept|keep|have kept} the receipt. | Ước gì tôi đã giữ hóa đơn.
- email | He wishes he {hadn't sent|doesn't send|hasn't sent} that email. | Anh ấy ước mình đã không gửi email đó.
= rain | I wish it would stop raining. | Ước gì trời tạnh mưa. | Mong người khác hoặc sự việc thay đổi: would.
- boss | I wish my boss {would|will|had} listen to me. | Ước gì sếp chịu nghe tôi.
- neighborhood | I wish they {would stop|will stop|stopping} making noise. | Ước gì họ thôi làm ồn.
= hero | If only I were braver! | Giá mà tôi can đảm hơn! | If only giống I wish nhưng mạnh hơn.
- deadline | If only we {had|have|will have} more time! | Giá mà chúng ta có thêm thời gian!
- house | If only I {had bought|have bought|buy} that house ten years ago! | Giá mà mười năm trước tôi đã mua căn nhà đó!
> language | I wish I could speak Japanese. | Ước gì tôi nói được tiếng Nhật.
> mountain | I wish we lived near the mountains. | Ước gì chúng tôi sống gần núi.
> secret | I wish I hadn't told him. | Ước gì tôi đã không kể với anh ấy.
> snow | I wish it would snow. | Ước gì trời có tuyết.
> friendship | I wish you were here. | Ước gì bạn ở đây.
# should have done
= umbrella | I should have taken an umbrella. | Đáng lẽ tôi nên mang ô. | Trách hoặc tiếc việc đã không làm: should have done.
- email | You should have {told|tell|telling} me yesterday. | Đáng lẽ hôm qua bạn nên nói với tôi.
- hotel | We {should have booked|should booked|must have booked} earlier. Now it's full. | Đáng lẽ chúng ta nên đặt sớm hơn. Giờ hết phòng rồi.
= cake | I shouldn't have eaten so much. | Đáng lẽ tôi không nên ăn nhiều vậy. | Đã làm nhưng không nên: shouldn't have done.
- secret | He {shouldn't have|mustn't have|doesn't have} told her the secret. | Đáng lẽ anh ấy không nên kể bí mật cho cô ấy.
- overtime | You shouldn't {have worked|had worked|worked} so late last night. | Đáng lẽ tối qua bạn không nên làm khuya vậy.
= luggage | You needn't have carried it. | Bạn đâu cần phải vác nó. | Đã làm nhưng thật ra không cần: needn't have done.
- taxi | We {needn't have|mustn't have|can't have} hurried. The train was late. | Chúng ta đâu cần vội. Tàu đến trễ.
- gift | It's lovely, but you needn't {have bought|to buy|had bought} me a gift. | Đẹp lắm, nhưng bạn đâu cần mua quà cho tôi.
= accident | You could have been killed! | Suýt nữa thì bạn mất mạng! | Đã có thể xảy ra nhưng không xảy ra: could have done.
- helpful | Why didn't you ask? I {could have helped|could helped|can have helped} you. | Sao bạn không hỏi? Tôi đã có thể giúp mà.
- career | She {could have been|could been|can be} a star, but she gave up. | Cô ấy đã có thể thành ngôi sao, nhưng cô ấy bỏ cuộc.
> meeting | You should have been at the meeting. | Đáng lẽ bạn nên có mặt ở cuộc họp.
> lawyer | We should have called a lawyer. | Đáng lẽ chúng ta nên gọi luật sư.
> boss | I shouldn't have shouted at my boss. | Đáng lẽ tôi không nên hét vào sếp.
> cook | You needn't have cooked dinner for us. | Bạn đâu cần nấu bữa tối cho chúng tôi.
> compass | They could have died in the desert. | Họ suýt chết trong sa mạc.
# must have done
= rain | It must have rained. | Chắc hẳn trời đã mưa. | Đoán chuyện đã qua, gần như chắc: must have done.
- footprint | Someone must {have been|had been|be} here last night. | Chắc hẳn tối qua có người ở đây.
- keyboard | I can't find my keys. I {must have left|must left|should have left} them at work. | Tôi không thấy chìa khóa. Chắc hẳn tôi để ở chỗ làm.
= traffic | He might have missed the bus. | Có thể anh ấy đã lỡ xe buýt. | Có thể đã xảy ra: might, may hoặc could have done.
- email | She {might have|must|can't have} seen it. I'm not sure. | Có thể cô ấy đã thấy rồi. Tôi không chắc.
- treasure | Pirates may {have hidden|had hidden|hide} the treasure here long ago. | Có thể ngày xưa cướp biển đã giấu kho báu ở đây.
= detective | He can't have done it. | Không thể nào anh ấy đã làm việc đó. | Chắc chắn đã không xảy ra: can't have done.
- captain | He was with me. He {can't have|must have|might have} stolen the car. | Anh ấy ở với tôi. Không thể nào anh ấy lấy trộm xe.
- report | You can't {have finished|finished|had finished} already! | Không thể nào bạn xong rồi!
= campfire | They must have been camping here. | Chắc hẳn họ đã cắm trại ở đây. | Đoán việc đã đang diễn ra: must have been, thêm ing.
- sleepy | He didn't hear me. He must have {been sleeping|sleeping|be sleeping}. | Anh ấy không nghe tôi gọi. Chắc lúc đó anh ấy đang ngủ.
- signal | She might have been {driving|drive|drove} when you called. | Có thể lúc bạn gọi cô ấy đang lái xe.
> shipwreck | The ship must have hit a rock. | Chắc hẳn con tàu đã đâm vào đá.
> interview | The interview must have gone well. | Chắc hẳn buổi phỏng vấn đã suôn sẻ.
> trail | They might have taken the wrong road. | Có thể họ đã đi nhầm đường.
> alien | It can't have been an alien. | Không thể nào đó là người ngoài hành tinh.
> password | Someone must have changed the password. | Chắc hẳn ai đó đã đổi mật khẩu.
# will be doing, will have done
= sailing | This time tomorrow I will be sailing. | Giờ này ngày mai tôi đang lênh đênh trên thuyền. | Đang làm vào một lúc ở tương lai: will be doing.
- plane | This time tomorrow we {will be flying|will flying|will have fly} to Paris. | Giờ này ngày mai chúng tôi đang bay đến Paris.
- meeting | Don't call at ten. I'll {be having|having|have been} a meeting. | Đừng gọi lúc mười giờ. Lúc đó tôi đang họp.
= project | I will have finished by Friday. | Đến thứ Sáu là tôi đã xong. | Xong trước một mốc ở tương lai: will have done.
- report | She {will have written|will writing|will have wrote} the report by noon. | Đến trưa là cô ấy đã viết xong báo cáo.
- loan | By next year, we will have {paid|pay|paying} our debts. | Đến năm sau là chúng tôi đã trả hết nợ.
= calendar | by Friday, by the time you arrive | trước thứ Sáu, trước lúc bạn đến | By nghĩa là chậm nhất đến lúc đó. Sau by the time không dùng will.
- dinner | I will have cooked dinner by the time you {arrive|will arrive|arrived}. | Lúc bạn đến là tôi đã nấu xong bữa tối.
- retirement | {By|Until|Since} next May, he will have retired. | Đến tháng Năm tới là ông ấy đã nghỉ hưu.
= career | By June I will have been working here for a year. | Đến tháng Sáu là tôi làm ở đây tròn một năm. | Tính đã kéo dài bao lâu: will have been doing.
- university | By July, she will have been {studying|studied|study} for ten years. | Đến tháng Bảy là cô ấy học được mười năm.
- voyage | By tonight, they will {have been|be|been} traveling for a week. | Đến tối nay là họ đi được một tuần.
> astronaut | People will be living on the moon. | Lúc đó con người đang sống trên mặt trăng.
> beach | We will be lying on the beach. | Lúc đó chúng tôi sẽ đang nằm trên bãi biển.
> train | The train will have left by then. | Lúc đó tàu đã chạy mất rồi.
> skyscraper | They will have built the tower by summer. | Đến hè là họ đã xây xong tòa tháp.
> wait | I will be waiting for you. | Lúc đó tôi sẽ đang chờ bạn.
# had been doing
= rain | It had been raining. | Trước đó trời đã mưa một lúc. | Việc kéo dài đến một lúc trong quá khứ: had been doing.
- hiking | We were tired because we had been {walking|walked|walk} all day. | Chúng tôi mệt vì đã đi bộ cả ngày.
- interview | She {had been waiting|has been waiting|had waiting} for an hour when they called her. | Cô ấy đã chờ cả tiếng thì họ mới gọi.
= report | I had written ten pages. | Lúc đó tôi đã viết xong mười trang. | Nói số lượng đã xong: had done, không dùng ing.
- invoice | By noon he had {sent|been sending} ten invoices. | Đến trưa anh ấy đã gửi mười hóa đơn.
- explorer | Before that trip, she had {visited|been visiting} ten countries. | Trước chuyến đó cô ấy đã đi mười nước.
= campfire | We were sitting by the fire when we heard a noise. | Chúng tôi đang ngồi bên lửa thì nghe tiếng động. | Kể chuyện: cảnh nền was doing, việc xảy ra did, việc trước đó had done.
- lightning | We {were climbing|had climbed|climb} when the lightning struck. | Chúng tôi đang leo núi thì sét đánh.
- treasure | He opened the box, but someone {had taken|was taking|takes} the gold. | Anh ấy mở hộp, nhưng ai đó đã lấy vàng rồi.
= colleague | I had known him for years. | Lúc đó tôi đã quen anh ấy nhiều năm. | Know, have (có), be không dùng dạng ing.
- boss | They had {been|been being} friends for years before the argument. | Họ đã là bạn nhiều năm trước khi cãi nhau.
- briefcase | He had {had|been having} that briefcase since college. | Anh ấy có cái cặp đó từ thời đại học.
> snowstorm | It had been snowing for hours. | Lúc đó tuyết đã rơi nhiều giờ.
> programmer | He had been working all night. | Lúc đó anh ấy đã làm việc suốt đêm.
> captain | The captain had been sailing for years. | Thuyền trưởng khi đó đã đi biển nhiều năm.
> detective | The detective had been following them. | Thám tử đã theo dõi họ.
> crew | How long had they been waiting? | Lúc đó họ đã chờ bao lâu rồi?
# can be done, has been done
= bridge | The bridge is being repaired. | Cây cầu đang được sửa. | Đang được làm: is being done.
- construction | A new school is {being built|been built|building} here. | Một ngôi trường mới đang được xây ở đây.
- data | The data {is being|is been|has being} checked right now. | Dữ liệu đang được kiểm tra.
= contract | The contract has been signed. | Hợp đồng đã được ký. | Đã được làm xong: has been done.
- email | All the emails have {been|being|be} sent. | Tất cả email đã được gửi.
- vacancy | He {has been|has being|is been} promoted. | Anh ấy đã được thăng chức.
= battery | It can be used again. | Nó có thể được dùng lại. | Sau can, must, will, should: be done.
- fossil | Fossils can {be found|find|be find} here. | Có thể tìm thấy hóa thạch ở đây.
- document | This document must {be signed|sign|be signing} today. | Tài liệu này phải được ký hôm nay.
= satellite | It will be launched soon. | Nó sẽ sớm được phóng. | Bị động nào cũng có be, rồi dạng ba của động từ.
- hire | She will {be hired|hired|be hire} next month. | Tháng sau cô ấy sẽ được tuyển.
- experiment | The experiment should be {done|did|doing} again. | Thí nghiệm nên được làm lại.
> flight | Our flight has been canceled. | Chuyến bay của chúng tôi đã bị hủy.
> planet | A new planet has been discovered. | Một hành tinh mới đã được phát hiện.
> software | The software is being updated. | Phần mềm đang được cập nhật.
> laser | Lasers can be used in surgery. | Laser có thể được dùng trong phẫu thuật.
> meeting | The meeting will be held on Monday. | Cuộc họp sẽ được tổ chức vào thứ Hai.
# have it done
= haircut | I had my hair cut. | Tôi đi cắt tóc. | Nhờ hoặc thuê người khác làm: have, đồ vật, rồi dạng ba.
- barbershop | He has his hair {cut|cutting|to cut} every month. | Tháng nào anh ấy cũng đi cắt tóc.
- mechanic | We had the car {repaired|repair|repairing}. | Chúng tôi đã đem xe đi sửa.
= eye | She is having her eyes tested. | Cô ấy đang đi đo mắt. | Đổi thì ở have, phần sau giữ nguyên.
- roof | They are {having|had|have} the roof fixed this week. | Tuần này họ thuê người sửa mái nhà.
- paint | We {will have|will having|have will} the house painted next month. | Tháng sau chúng tôi sẽ thuê sơn nhà.
= computer | I need to get this fixed. | Tôi cần đem cái này đi sửa. | Nói thân mật thì dùng get thay have.
- laundry | I must get my suit {cleaned|to clean|cleaning}. | Tôi phải đem bộ vest đi giặt.
- passport | Where can I {get|do|be} my photo taken? | Tôi có thể chụp ảnh ở đâu?
= wallet | He had his wallet stolen. | Anh ấy bị trộm ví. | Cũng dùng khi gặp chuyện xui.
- luggage | She had her luggage {stolen|stole|stealing} at the station. | Cô ấy bị trộm hành lý ở nhà ga.
- window | We {had|were|got to} our windows broken in the storm. | Chúng tôi bị vỡ cửa sổ trong cơn bão.
> nail | She is having her nails painted. | Cô ấy đang đi sơn móng tay.
> pizza | We had a pizza delivered. | Chúng tôi gọi giao một cái pizza.
> tooth | I am having a tooth pulled tomorrow. | Mai tôi đi nhổ răng.
> bicycle | He got his bicycle fixed. | Anh ấy đã đem xe đạp đi sửa.
> wedding dress | She is having her wedding dress made. | Cô ấy đang đặt may váy cưới.
# whose, và dấu phẩy
= police car | the man whose car was stolen | người đàn ông bị trộm xe | Của người đó: whose, rồi danh từ.
- inventor | I met a woman {whose|who|which} invention changed the world. | Tôi gặp một phụ nữ có phát minh làm thay đổi thế giới.
- company | It is a company {whose|which|that} products are famous. | Đó là công ty có sản phẩm nổi tiếng.
= volcano | Etna, which is a volcano, is in Italy. | Etna, một núi lửa, nằm ở Ý. | Chỉ nói thêm về cái đã rõ: đặt giữa hai dấu phẩy.
- captain | My uncle, {who|which|that} is a captain, lives by the sea. | Chú tôi, một thuyền trưởng, sống cạnh biển.
- planet | Mars, {which|that|who} is red, is a planet. | Sao Hỏa, có màu đỏ, là một hành tinh.
= success | He passed, which surprised us. | Anh ấy đậu, điều đó làm chúng tôi ngạc nhiên. | Which sau dấu phẩy chỉ được cả câu trước. Ở đây không dùng that.
- salary | She got a raise, {which|that|what} made her happy. | Cô ấy được tăng lương, điều đó làm cô ấy vui.
- jet lag | The flight was late, {which|that|it} was annoying. | Chuyến bay trễ, thật bực mình.
= team | the people with whom I work | những người tôi làm việc cùng | Sau with, for, to: whom cho người, which cho vật.
- client | The client to {whom|who|that} I spoke was polite. | Khách hàng tôi nói chuyện rất lịch sự.
- project | The project on {which|that|who} we worked was a success. | Dự án chúng tôi làm đã thành công.
> scientist | She is a scientist whose work I admire. | Cô ấy là nhà khoa học có công trình mà tôi ngưỡng mộ.
> desert | The Sahara, which is a desert, is huge. | Sahara, một sa mạc, rất rộng lớn.
> manager | My manager, who is very kind, helped me. | Quản lý của tôi, một người rất tốt, đã giúp tôi.
> late | He came late, which made me angry. | Anh ấy đến trễ, điều đó làm tôi giận.
> photographer | The man whose photo I took smiled. | Người đàn ông tôi chụp ảnh đã mỉm cười.
# be used to, would
= overtime | I'm used to working late. | Tôi quen làm việc khuya rồi. | Đã quen: am, is, are used to, rồi danh từ hoặc ing.
- chilly | She is used to {living|live|lived} in the cold. | Cô ấy quen sống ở nơi lạnh.
- traffic | They {are used to|used to|use to} the noise now. | Giờ họ đã quen với tiếng ồn.
= uniform | I got used to it. | Tôi đã quen dần với nó. | Đang quen dần: get used to.
- foreigner | You will soon {get|be get|do} used to the food. | Bạn sẽ sớm quen với đồ ăn.
- shift | He is getting used to {waking|wake|woke} up early. | Anh ấy đang quen dần với việc dậy sớm.
= village | I used to live in a village. | Trước kia tôi sống ở làng. | Used to không có be: trước kia có, giờ không. Theo sau là động từ gốc.
- cowboy | He {used to|is used to|gets used to} be a cowboy. | Ông ấy trước kia là cao bồi.
- diary | I used to {write|writing|wrote} a diary. | Trước kia tôi viết nhật ký.
= grandmother | Grandma would tell us stories. | Bà hay kể chuyện cho chúng tôi. | Kể thói quen xưa thì dùng được would. Tình trạng xưa thì chỉ dùng used to.
- fishing | Every summer we {would go|would went|are used to go} fishing. | Hè nào chúng tôi cũng đi câu cá.
- hair | She {used to have|would have|is used to have} long hair as a child. | Hồi nhỏ cô ấy tóc dài.
> pilot | Pilots are used to flying at night. | Phi công quen bay đêm.
> altitude | We are getting used to the altitude. | Chúng tôi đang quen dần với độ cao.
> hot | I am not used to hot weather. | Tôi không quen thời tiết nóng.
> homesick | It took months to get used to it. | Mất mấy tháng mới quen được.
> language | She is used to speaking English at work. | Cô ấy quen nói tiếng Anh ở chỗ làm.
# stop doing, stop to do
= smoke | He stopped smoking. | Anh ấy đã bỏ thuốc. | Stop doing: thôi không làm nữa.
- overtime | The noise was so loud that we stopped {talking|to talk|talk}. | Ồn quá nên chúng tôi thôi nói chuyện.
- phone | Please stop {using|to use|use} your phone in class. | Làm ơn thôi dùng điện thoại trong lớp.
= coffee | He stopped to buy coffee. | Anh ấy dừng lại để mua cà phê. | Stop to do: dừng lại để làm việc đó.
- gas station | We stopped {to get|getting|get} fuel. | Chúng tôi dừng lại để đổ xăng.
- scenic | They stopped {to take|taking|take} a photo of the view. | Họ dừng lại để chụp cảnh.
= door | Remember to lock the door. | Nhớ khóa cửa nhé. | Remember, forget to do: nhớ, quên việc cần làm.
- deadline | Don't forget {to send|sending|send} the report tomorrow. | Mai đừng quên gửi báo cáo.
- battery | Remember {to charge|charging|charge} your phone tonight. | Tối nay nhớ sạc điện thoại.
= memory | I remember locking the door. | Tôi nhớ là đã khóa cửa rồi. | Remember doing: nhớ lại việc đã làm.
- child | I remember {playing|to play|play} here when I was little. | Tôi nhớ hồi nhỏ từng chơi ở đây.
- legend | I'll never forget {meeting|to meet|meet} my hero last year. | Tôi sẽ không bao giờ quên lần gặp thần tượng năm ngoái.
> scuba diving | Have you tried scuba diving here? | Bạn thử lặn biển ở đây chưa?
> luggage | We stopped to collect our luggage. | Chúng tôi dừng lại để lấy hành lý.
> visa | I forgot to bring my visa. | Tôi quên mang visa.
> regret | I regret quitting that job. | Tôi hối hận vì đã bỏ công việc đó.
> download | Try restarting the computer. | Thử khởi động lại máy tính đi.
# although, despite
= storm | Although it rained, we went out. | Dù trời mưa, chúng tôi vẫn đi chơi. | Dù: although, rồi cả một câu. Đừng thêm but nữa.
- salary | {Although|Despite|But} the salary is low, I like the job. | Dù lương thấp, tôi vẫn thích công việc.
- exhausted | Although she was tired, {she|but she|despite she} kept working. | Dù mệt, cô ấy vẫn làm tiếp.
= rainy | Despite the rain, we went out. | Bất chấp mưa, chúng tôi vẫn đi chơi. | Despite, in spite of: rồi danh từ hoặc ing.
- risky | {Despite|Although|However} the danger, he climbed the mountain. | Bất chấp nguy hiểm, anh ấy vẫn leo núi.
- jet lag | Despite {being|she was|was} tired, she went to work. | Dù mệt, cô ấy vẫn đi làm.
= failure | He failed. However, he tried again. | Anh ấy thất bại. Tuy nhiên, anh ấy thử lại. | However mở đầu câu mới, sau nó có dấu phẩy.
- hotel | The hotel was old. {However|Although|Despite}, it was clean. | Khách sạn cũ. Tuy nhiên, nó sạch.
- profit | Sales went up. {However|Although|Despite}, profit fell. | Doanh số tăng. Tuy nhiên, lợi nhuận giảm.
= thunder | because it rained, because of the rain | vì trời mưa, vì cơn mưa | Because rồi cả câu. Because of rồi danh từ.
- fog | The flight was late {because of|because|although} the fog. | Chuyến bay trễ vì sương mù.
- strike | We walked {because|because of|despite} there were no buses. | Chúng tôi đi bộ vì không có xe buýt.
> loss | Although we lost, we were proud. | Dù thua, chúng tôi vẫn tự hào.
> traffic | Despite the traffic, we arrived on time. | Bất chấp kẹt xe, chúng tôi đến đúng giờ.
> blizzard | The school closed because of the snow. | Trường đóng cửa vì tuyết.
> old | In spite of his age, he runs fast. | Dù lớn tuổi, ông ấy chạy rất nhanh.
> expensive | Although it was expensive, I bought it. | Dù nó đắt, tôi vẫn mua.
## C1
# if I had ..., I would now ...
= president | If I had studied law, I would be a lawyer now. | Nếu ngày đó học luật thì giờ tôi là luật sư. | Nguyên nhân đã qua, kết quả bây giờ: if had done, would do.
- election | If she had won the election, she {would be|would have been|had been} president now. | Nếu thắng cử thì giờ cô ấy là tổng thống.
- vaccination | If he {had taken|took|would take} his medicine last week, he would feel better now. | Nếu tuần trước uống thuốc thì giờ anh ấy đã khỏe hơn.
= timid | If I weren't so shy, I would have asked her. | Nếu không nhát thế thì tôi đã hỏi cô ấy. | Tính cách luôn vậy, chuyện đã qua: if did, would have done.
- reckless | If he weren't so careless, he {wouldn't have lost|wouldn't lose|hadn't lost} the keys yesterday. | Nếu không cẩu thả thì hôm qua anh ấy đã không mất chìa khóa.
- violin | If I {were|am|will be} a better musician, I would have passed the audition last week. | Nếu chơi nhạc giỏi hơn thì tuần trước tôi đã qua buổi thử.
= surgeon | But for you, I would have failed. | Nếu không nhờ bạn thì tôi đã thất bại. | But for, rồi danh từ: nếu không có.
- donor | {But for|Unless|Even if} the donor, he would have died. | Nếu không có người hiến tặng thì anh ấy đã chết.
- paramedic | But for {her help|she helped|helping she}, we would have lost. | Nếu không có cô ấy giúp thì chúng tôi đã thua.
= crutch | You can go as long as you rest. | Bạn đi được, miễn là chịu nghỉ ngơi. | Miễn là: as long as, provided that. Trừ khi: unless.
- charity | I'll help {as long as|unless|but for} you pay me back. | Tôi sẽ giúp, miễn là bạn trả lại.
- rehearsal | We will start at six {unless|provided that|as long as} someone is late. | Chúng ta bắt đầu lúc sáu giờ, trừ khi có ai đến trễ.
> drowsy | If I had slept, I wouldn't be tired now. | Nếu tối qua ngủ thì giờ tôi đã không mệt.
> refugee | If they hadn't left, they wouldn't be alive now. | Nếu không rời đi thì giờ họ đã không còn sống.
> poet | If he were patient, he would have finished the poem. | Nếu kiên nhẫn thì anh ấy đã viết xong bài thơ.
> volunteer | But for the volunteers, we would have closed. | Nếu không có tình nguyện viên thì chúng tôi đã đóng cửa.
> checkup | You can go home provided that you rest. | Bạn được về nhà, miễn là chịu nghỉ ngơi.
# never have I
= astonished | Never have I seen such beauty. | Chưa bao giờ tôi thấy vẻ đẹp như thế. | Đưa từ phủ định lên đầu để nhấn mạnh thì đảo như câu hỏi.
- masterpiece | Never {have I|I have|I had} seen such a masterpiece. | Chưa bao giờ tôi thấy một kiệt tác như vậy.
- protest | Rarely {does he|he does|he} speak in public. | Hiếm khi ông ấy phát biểu trước công chúng.
= applause | Not only did she sing, but she also danced. | Cô ấy không chỉ hát mà còn nhảy. | Not only đứng đầu: vế đầu đảo, vế sau giữ nguyên.
- director | Not only {did he|he did|he} write the play, but he also directed it. | Anh ấy không chỉ viết kịch mà còn đạo diễn.
- corruption | Not only {is it|it is|does it} illegal, but it is also wrong. | Việc đó không chỉ phạm pháp mà còn sai trái.
= premiere | No sooner had it started than it stopped. | Vừa mới bắt đầu thì nó đã dừng. | Vừa mới thì: no sooner had ... than, hardly had ... when.
- orchestra | No sooner had we sat down {than|when|that} the music began. | Chúng tôi vừa ngồi xuống thì nhạc nổi lên.
- scandal | Hardly had he arrived {when|than|that} the reporters came. | Ông ấy vừa đến thì phóng viên ập tới.
= diagnosis | Only then did I understand. | Mãi lúc đó tôi mới hiểu. | Only then, only after, not until đứng đầu: đảo ở vế chính.
- recovery | Only after the surgery {could he|he could|he can} walk. | Chỉ sau ca mổ anh ấy mới đi được.
- treaty | Not until midnight {did they|they did|they} sign the treaty. | Mãi đến nửa đêm họ mới ký hiệp ước.
> opera | Never have I heard such a voice. | Chưa bao giờ tôi nghe một giọng hát như vậy.
> privacy | Under no circumstances should you share it. | Trong bất kỳ trường hợp nào bạn cũng không nên chia sẻ nó.
> novel | Rarely do we find such a good novel. | Hiếm khi chúng ta gặp một cuốn tiểu thuyết hay như vậy.
> conductor | Only then did the audience stand up. | Mãi lúc đó khán giả mới đứng dậy.
> reluctant | Little did he know about the plan. | Anh ấy chẳng hề biết gì về kế hoạch.
# had I known
= remorseful | Had I known, I would have helped. | Nếu biết thì tôi đã giúp. | Bỏ if rồi đưa had lên đầu. Trang trọng hơn if I had known.
- ceasefire | {Had they|If they|They had} signed the treaty, the war would have ended. | Nếu họ ký hiệp ước thì chiến tranh đã kết thúc.
- infection | Had she {seen|saw|see} a doctor, she would have recovered sooner. | Nếu đi khám thì cô ấy đã khỏi sớm hơn.
= prescription | Should you need help, call me. | Nếu cần giúp thì cứ gọi tôi. | Should lên đầu: nếu lỡ, nếu có. Hay gặp trong thư từ.
- allergy | {Should you|If you should to|Would you} feel dizzy, stop taking the pills. | Nếu thấy chóng mặt thì ngưng uống thuốc.
- headline | Should the situation {change|changes|changed}, we will inform you. | Nếu tình hình thay đổi, chúng tôi sẽ báo bạn.
= government | Were I president, I would change this. | Nếu tôi là tổng thống, tôi sẽ thay đổi điều này. | Were lên đầu: giả định không có thật ở hiện tại.
- poverty | {Were she|Was she|If she} rich, she would help everyone. | Nếu giàu, cô ấy sẽ giúp mọi người.
- campaign | Were they {to win|won|winning}, taxes would fall. | Nếu họ thắng thì thuế sẽ giảm.
= hesitant | Had it not been for you, I would have left. | Nếu không có bạn thì tôi đã bỏ đi. | Không viết gọn: had I not, không phải hadn't I.
- surgery | {Had he not|Hadn't he|He had not} had surgery, he would have died. | Nếu không được mổ thì ông ấy đã chết.
- donation | Had it not been {for|of|with} the donations, the school would have closed. | Nếu không có tiền quyên góp thì trường đã đóng cửa.
> audition | Had I practiced more, I would have passed. | Nếu tập nhiều hơn thì tôi đã đậu.
> symptom | Should you have any questions, please ask. | Nếu có câu hỏi, xin cứ hỏi.
> journalism | Were I you, I would tell the truth. | Nếu là bạn, tôi sẽ nói thật.
> relieved | Had we waited, we would have missed it. | Nếu chờ thì chúng tôi đã lỡ mất.
> volunteer | Should you wish to join, write to us. | Nếu muốn tham gia, hãy viết cho chúng tôi.
# it was Tom who, what I need is
= culprit | It was Tom who broke it. | Chính Tom đã làm vỡ nó. | Nhấn vào người: it was, người đó, who.
- composer | {It was|There was|That it was} Mozart who wrote this opera. | Chính Mozart đã viết vở opera này.
- politician | It is the voters {who|which|what} decide. | Chính cử tri quyết định.
= symphony | It was in Vienna that we met. | Chính ở Vienna mà chúng tôi gặp nhau. | Nhấn vào nơi, lúc, vật: it was ... that.
- anxiety | It is the waiting {that|what|it} makes me nervous. | Chính việc chờ đợi làm tôi lo.
- revolution | It was in July {that|which|what} the revolution began. | Chính vào tháng Bảy cuộc cách mạng nổ ra.
= insomnia | What I need is sleep. | Thứ tôi cần là giấc ngủ. | Nhấn vào vật: what I need, what I like, rồi is.
- justice | {What|That|Which} we want is justice. | Thứ chúng tôi muốn là công lý.
- portrait | What I like most {is|are|it is} the light in this painting. | Điều tôi thích nhất là ánh sáng trong bức tranh.
= determined | All I want is a chance. | Tất cả những gì tôi muốn là một cơ hội. | All I want is: tôi chỉ muốn vậy thôi.
- therapy | {All|What all|That} you have to do is relax. | Tất cả những gì bạn phải làm là thư giãn.
- grateful | {All|Which|It} I can say is thank you. | Tất cả những gì tôi có thể nói là cảm ơn.
> director | It was the director who changed the ending. | Chính đạo diễn đã đổi đoạn kết.
> privacy | What worries me is our privacy. | Điều làm tôi lo là sự riêng tư của chúng ta.
> melody | It is the melody that I remember. | Chính giai điệu là thứ tôi nhớ.
> community | What this town needs is a library. | Thứ thị trấn này cần là một thư viện.
> content | All I need is a quiet room. | Tất cả những gì tôi cần là một căn phòng yên tĩnh.
# he is said to
= folklore | It is said that the house is haunted. | Người ta nói ngôi nhà có ma. | Người ta nói, tin, cho là: it is said that, rồi cả câu.
- epidemic | {It is believed|He is believed|It believes} that the virus came from animals. | Người ta tin rằng virus đến từ động vật.
- population | It is {estimated|estimate|estimating} that millions will move. | Người ta ước tính hàng triệu người sẽ chuyển đi.
= aristocracy | He is said to be rich. | Người ta nói ông ấy giàu. | Đưa người lên đầu: is said to, rồi động từ gốc.
- remedy | This plant is believed {to cure|cure|that cures} headaches. | Người ta tin cây này chữa đau đầu.
- diplomat | She is thought {to be|being|that she is} a spy. | Người ta cho rằng cô ấy là gián điệp.
= heritage | The temple is said to have been built in a day. | Người ta nói ngôi đền được xây trong một ngày. | Nói về chuyện đã qua: to have done.
- forgery | The thief is believed to {have escaped|escaped|had escaped} last night. | Người ta tin tên trộm đã trốn tối qua.
- autobiography | He is said to have {written|wrote|write} it in prison. | Người ta nói ông ấy đã viết nó trong tù.
= quarantine | He is supposed to be here. | Đáng lẽ anh ấy phải ở đây. | Is supposed to: đáng lẽ phải, theo quy định phải.
- curriculum | You are {supposed to|suppose to|supposing to} hand it in today. | Theo quy định hôm nay bạn phải nộp.
- fraud | You aren't supposed {to be|be|being} here. | Đáng lẽ bạn không được ở đây.
> talent | She is said to have great talent. | Người ta nói cô ấy rất có tài.
> migration | It is known that birds migrate. | Ai cũng biết chim di cư.
> painkiller | The drug is thought to be safe. | Thuốc này được cho là an toàn.
> empire | The city is said to have disappeared. | Người ta nói thành phố đó đã biến mất.
> election | He is expected to win the election. | Ông ấy được dự đoán sẽ thắng cử.
# having finished
= sketch | Walking home, I saw a fox. | Đang đi bộ về nhà, tôi thấy một con cáo. | Cùng một người làm hai việc: rút gọn bằng động từ thêm ing.
- novel | {Feeling|Felt|Feel} tired, she closed her novel. | Thấy mệt, cô ấy gấp cuốn tiểu thuyết lại.
- anxious | Not {knowing|knew|known} what to say, he left. | Không biết nói gì, anh ấy bỏ đi.
= performance | Having finished, they bowed. | Diễn xong, họ cúi chào. | Việc này xong rồi mới đến việc kia: having done.
- surgeon | Having {washed|washing|wash} her hands, the surgeon began. | Rửa tay xong, bác sĩ bắt đầu mổ.
- manuscript | {Having seen|Have seen|Had seeing} the script, he took the role. | Xem xong kịch bản, anh ấy nhận vai.
= architecture | Built long ago, it still stands. | Được xây từ lâu, nó vẫn đứng vững. | Nghĩa bị động: dùng dạng ba ở đầu.
- sculpture | {Made|Making|Having made} of gold, the statue is priceless. | Làm bằng vàng, bức tượng là vô giá.
- journalism | {Asked|Asking|Ask} about the scandal, the minister said nothing. | Khi bị hỏi về vụ bê bối, bộ trưởng không nói gì.
= audience | the people sitting in front | những người ngồi phía trước | Rút gọn who are sitting thành sitting, which was written thành written.
- jury | The woman {sitting|sits|sat} next to the judge is a lawyer. | Người phụ nữ ngồi cạnh thẩm phán là luật sư.
- lyrics | The song {written|writing|wrote} by her won a prize. | Bài hát do cô ấy viết đã đoạt giải.
> exhausted | Feeling exhausted, he went to bed. | Thấy kiệt sức, anh ấy đi ngủ.
> petition | Having signed the petition, she left. | Ký đơn kiến nghị xong, cô ấy rời đi.
> nostalgic | Looking at the photo, he smiled. | Nhìn tấm ảnh, anh ấy mỉm cười.
> palette | Painted blue, the room looks bigger. | Được sơn màu xanh, căn phòng trông rộng hơn.
> election | The man standing there is our mayor. | Người đàn ông đứng kia là thị trưởng của chúng tôi.
# I suggest that he go
= therapist | I suggest that he see a doctor. | Tôi đề nghị anh ấy đi khám. | Sau suggest, insist, demand, recommend that: động từ gốc cho mọi người, không thêm s.
- lawyer | We demand that the minister {resign|resigning|to resign}. | Chúng tôi yêu cầu bộ trưởng từ chức.
- nurse | The nurse insisted that he {stay|to stay|staying} in bed. | Y tá nhất quyết bảo anh ấy nằm yên.
= hygiene | It is vital that she rest. | Điều cốt yếu là cô ấy phải nghỉ ngơi. | Sau it is vital, important, essential that cũng vậy.
- vaccination | It is essential that every child {be|to be|being} vaccinated. | Điều cốt yếu là mọi trẻ em được tiêm chủng.
- ballot | It is important that everyone {vote|voting|to vote}. | Điều quan trọng là mọi người đi bầu.
= censorship | They asked that we not speak. | Họ yêu cầu chúng tôi đừng nói. | Phủ định: not đứng trước động từ, không có don't.
- side effect | The doctor recommends that she {not drink|not drinks|doesn't drinks} coffee. | Bác sĩ khuyên cô ấy đừng uống cà phê.
- surveillance | They insisted that he {not be|not is|not being} filmed. | Họ nhất quyết không cho quay phim ông ấy.
= diversity | I suggest going now. | Tôi đề nghị đi luôn. | Không nói rõ ai: suggest doing. Không có suggest to do.
- reform | She suggested {holding|to hold|hold} a referendum. | Cô ấy đề nghị tổ chức trưng cầu dân ý.
- debate | He recommended {waiting|to wait|wait}. | Anh ấy khuyên nên chờ.
> parliament | They demanded that he tell the truth. | Họ yêu cầu ông ấy nói thật.
> prescription | It is vital that he take this medicine. | Điều cốt yếu là anh ấy phải uống thuốc này.
> rehearsal | I suggest that we start again. | Tôi đề nghị chúng ta bắt đầu lại.
> privacy | She asked that her name not be used. | Cô ấy yêu cầu không dùng tên mình.
> justice | It is essential that the trial be fair. | Điều cốt yếu là phiên tòa phải công bằng.
# it's time, would rather
= independence | It's time we left. | Đến lúc chúng ta phải đi rồi. | It's time, rồi người: động từ lùi về quá khứ dù nói bây giờ.
- renewable | It's time we {changed|changing|will change} our habits. | Đến lúc chúng ta phải thay đổi thói quen.
- drowsy | It's high time the children {went|going|will go} to bed. | Đến lúc bọn trẻ phải đi ngủ rồi.
= reluctant | I'd rather stay home. | Tôi thích ở nhà hơn. | Thích hơn, tự mình làm: would rather, rồi động từ gốc.
- comedy | I'd rather {watch|to watch|watching} a comedy tonight. | Tối nay tôi thích xem phim hài hơn.
- vulnerable | She would rather die {than|to|as} ask for help. | Cô ấy thà chết còn hơn nhờ giúp.
= irritated | I'd rather you didn't smoke. | Tôi mong bạn đừng hút thuốc. | Muốn người khác làm: would rather, người đó, rồi quá khứ.
- campaign | I'd rather you {came|coming|will come} tomorrow instead. | Tôi mong bạn đến vào ngày mai thì hơn.
- privacy | I'd rather he {didn't know|doesn't know|won't know} about it. | Tôi mong anh ấy đừng biết chuyện đó.
= arrogant | He acts as if he were king. | Anh ta cư xử như thể mình là vua. | As if, suppose với chuyện không thật: cũng lùi về quá khứ.
- terrified | She looks as if she {had seen|sees|will see} a ghost. | Trông cô ấy như thể vừa thấy ma.
- colony | Suppose you {lost|will lose|losing} everything. What would you do? | Giả sử bạn mất hết. Bạn sẽ làm gì?
> democracy | It is time we made a decision. | Đến lúc chúng ta phải quyết định.
> isolated | I would rather be alone. | Tôi thích ở một mình hơn.
> headline | I would rather you told me the truth. | Tôi mong bạn nói thật với tôi.
> furious | He talks as if he knew everything. | Anh ta nói như thể biết hết mọi thứ.
> recycling | It is time the government did something. | Đến lúc chính phủ phải làm gì đó.
# was about to, is bound to
= startled | I was about to leave. | Tôi vừa định đi. | Sắp làm ngay: am, was about to, rồi động từ gốc.
- premiere | The show is about {to start|starting|start}. | Buổi diễn sắp bắt đầu.
- veteran | He was {about to|going|about} speak when the phone rang. | Ông ấy vừa định nói thì điện thoại reo.
= optimistic | She is bound to win. | Cô ấy chắc chắn sẽ thắng. | Chắc chắn: bound to. Có khả năng: likely to. Khó có khả năng: unlikely to.
- controversy | The new law is bound {to cause|causing|cause} protests. | Luật mới chắc chắn sẽ gây biểu tình.
- pessimistic | It is {unlikely|unlike|not like} to rain in the desert. | Ở sa mạc khó mà có mưa.
= monarchy | The king is to visit Vietnam. | Nhà vua sẽ thăm Việt Nam. | Is to do: đã chính thức sắp xếp, hay gặp trên báo.
- president | The president {is to|is|has} meet the queen tomorrow. | Tổng thống sẽ gặp nữ hoàng vào ngày mai.
- ceasefire | Talks are {to begin|begin|beginning to} on Monday. | Đàm phán sẽ bắt đầu vào thứ Hai.
= phone | I was going to call you. | Tôi đã định gọi cho bạn. | Đã định mà chưa làm: was going to. Tương lai nhìn từ quá khứ: would.
- frustrated | We {were going to|are going|would to} protest, but it rained. | Chúng tôi đã định biểu tình, nhưng trời mưa.
- poet | He didn't know that he {would|will|is to} become famous. | Ông ấy không biết rằng mình sẽ nổi tiếng.
> surgery | The surgery is about to begin. | Ca mổ sắp bắt đầu.
> bribery | The truth is bound to come out. | Sự thật chắc chắn sẽ lộ ra.
> treaty | The leaders are to sign a treaty. | Các nhà lãnh đạo sẽ ký hiệp ước.
> recovery | He is likely to recover. | Anh ấy có khả năng bình phục.
> nervous | I was about to give up. | Tôi đã suýt bỏ cuộc.
# I hope so, I'd love to
= hopeful | Will it work? I hope so. | Có được không? Tôi mong vậy. | Khỏi lặp cả câu: I hope so, I think so. Mong là không: I hope not.
- diagnosis | Is it serious? I hope {not|no|don't}. | Có nặng không? Tôi mong là không.
- premiere | Is it sold out? I think {so|it|yes}. | Hết vé rồi à? Tôi nghĩ vậy.
= ballet | Do you want to come? I'd love to. | Bạn muốn đi không? Rất muốn. | Bỏ động từ lặp lại nhưng giữ to.
- choir | I don't sing now, but I used {to|to it|it}. | Giờ tôi không hát, nhưng trước kia thì có.
- donation | You can give money if you want {to|it|to do}. | Bạn có thể góp tiền nếu muốn.
= flute | She can dance, but I can't. | Cô ấy biết nhảy, còn tôi thì không. | Chỉ giữ lại can, do, have, will; bỏ phần sau.
- petition | He hasn't signed it, but I {have|do|am}. | Anh ấy chưa ký, nhưng tôi ký rồi.
- volunteer | I didn't vote, but she {did|voted it|has}. | Tôi không bầu, nhưng cô ấy có.
= sculpture | this painting and that one | bức tranh này và bức kia | Khỏi lặp danh từ: one cho một cái, ones cho nhiều cái.
- capsule | Take the red capsules, not the blue {ones|one|them}. | Uống viên đỏ, đừng uống viên xanh.
- violin | My violin is old. I need a new {one|ones|it}. | Đàn của tôi cũ rồi. Tôi cần cái mới.
> skeptical | She believes it, but I don't. | Cô ấy tin, còn tôi thì không.
> novel | He has read the novel, but I haven't. | Anh ấy đọc cuốn tiểu thuyết đó rồi, còn tôi thì chưa.
> privacy | You don't have to answer if you don't want to. | Bạn không cần trả lời nếu không muốn.
> surgeon | He said he would help, and he did. | Anh ấy nói sẽ giúp, và đã giúp.
> thrilled | They will be there and so will I. | Họ sẽ đến đó và tôi cũng vậy.
# the more, the better
= literacy | The more you read, the more you know. | Càng đọc nhiều càng biết nhiều. | Càng thế này càng thế kia: the và so sánh hơn ở cả hai vế.
- violin | The more you practice, {the better|better|the best} you play. | Càng tập nhiều bạn chơi càng hay.
- inequality | {The richer|Richer|The richest} they get, the more they want. | Càng giàu họ càng muốn nhiều hơn.
= urbanization | Cities are getting bigger and bigger. | Thành phố ngày càng lớn hơn. | Ngày càng: lặp lại so sánh hơn, từ dài thì more and more.
- migraine | The pain got worse and {worse|worst|bad}. | Cơn đau ngày càng tệ.
- globalization | Life is getting {more and more|more and most|much and more} expensive. | Cuộc sống ngày càng đắt đỏ.
= masterpiece | It is by far the best. | Nó là cái tốt nhất, bỏ xa những cái còn lại. | Nhấn so sánh hơn: much, far. Nhấn so sánh nhất: by far.
- symphony | This symphony is {much|very|by far the} longer than that one. | Bản giao hưởng này dài hơn hẳn bản kia.
- pandemic | It was {by far|more|very} the worst pandemic in history. | Đó là đại dịch tệ nhất lịch sử, bỏ xa các đại dịch khác.
= overwhelmed | It was so loud that I left. | Ồn đến mức tôi bỏ về. | Đến mức: so và tính từ, such và danh từ, rồi that.
- tragedy | It was {such|so|very} a sad film that we all cried. | Phim buồn đến mức ai cũng khóc.
- numb | It was {so|such|too} cold that my hands went numb. | Lạnh đến mức tay tôi tê cứng.
> donation | The sooner we start, the better. | Bắt đầu càng sớm càng tốt.
> pollution | The air is getting dirtier and dirtier. | Không khí ngày càng bẩn.
> opera | The opera was far longer than the film. | Vở opera dài hơn bộ phim nhiều.
> exhausted | I was so tired that I fell asleep. | Tôi mệt đến mức ngủ thiếp đi.
> humble | The more he learned, the humbler he became. | Càng học ông ấy càng khiêm tốn.
`;

// { level: [{ name, rules: [{ word, en, vi, note, fill: [[từ, câu, nghĩa]] }], order: [[từ, câu, nghĩa]] }] }
export const GRAMMAR = {};
let lessons, lesson;
for (const line of RAW.split('\n').filter(Boolean)) {
  const mark = line.split(' ', 1)[0];
  const cols = line.slice(mark.length + 1).split(' | ');
  if (mark === '##') lessons = GRAMMAR[cols[0]] = [];
  else if (mark === '#') lessons.push(lesson = { name: cols[0], rules: [], order: [] });
  else if (mark === '=') lesson.rules.push({ word: cols[0], en: cols[1], vi: cols[2], note: cols[3], fill: [] });
  else if (mark === '-') lesson.rules.at(-1).fill.push(cols);
  else lesson.order.push(cols);
}

export const fillAnswer = text => text.replace(/\{([^|]+)\|[^}]+\}/, '$1');

// Mọi câu cần giọng đọc.
export const SPOKEN = [...new Set([
  ...Object.values(SENTENCES).map(s => s.en),
  ...Object.values(GRAMMAR).flat().flatMap(g => [
    ...g.rules.flatMap(r => [r.en, ...r.fill.map(f => fillAnswer(f[1]))]),
    ...g.order.map(o => o[1]),
  ]),
  ...Object.values(STORIES).flatMap(s => [...s.scenes, ...s.asks].map(x => x.en)),
])];
