// Truyện ngắn, mỗi chủ đề một truyện.
// # chủ đề | tên truyện | nghĩa
// = từ có hình, từ có hình | câu | nghĩa      [từ] hoặc [dạng trong câu:từ] là từ của chủ đề, bấm vào xem được thẻ từ
// ? từ đúng | câu hỏi | nghĩa | từ sai, từ sai
const RAW = `
# Animals | The loud night | Đêm ồn ào
= cat | The [cat] wants to [sleep]. | Chú mèo muốn ngủ.
= dog | But the [dog] is very [loud]. | Nhưng chú chó rất ồn.
= cow, pig | The [cow] and the [pig] [sing]. | Bò và heo thì hát.
= cat | "Be [quiet]!" says the cat. | "Im lặng nào!" mèo nói.
= farm, moon | Now the [farm] is quiet. | Giờ nông trại đã yên.
= mouse, music | Then a [mouse] starts to sing! | Rồi một chú chuột bắt đầu hát!
? cat | Who wants to sleep? | Ai muốn ngủ? | dog, pig
? dog | Who is very loud? | Ai rất ồn? | cat, bird
? mouse | Who sings at the end? | Ai hát ở cuối truyện? | cow, duck

# Food | Pizza for dinner | Pizza cho bữa tối
= girl, pan | Anna wants to [cook] [dinner]. | Anna muốn nấu bữa tối.
= cheese, ham, tomato | She has [cheese], [ham] and tomatoes. | Cô bé có phô mai, giăm bông và cà chua.
= pizza | She makes a big [pizza]. | Cô bé làm một chiếc pizza lớn.
= pizza, clock | The pizza is very [hot], so she waits. | Pizza nóng quá nên cô bé chờ.
= dog, pizza | Her dog [eats:eat] the pizza! | Chú chó của cô bé ăn mất pizza!
= girl, egg | So Anna has an [egg] for dinner. | Thế là Anna ăn một quả trứng cho bữa tối.
? pizza | What does Anna make? | Anna làm món gì? | soup, cake
? dog | Who eats the pizza? | Ai ăn chiếc pizza? | cat, girl
? egg | What does Anna have for dinner? | Anna ăn gì cho bữa tối? | bread, fish

# At home | The lost key | Chiếc chìa khóa bị lạc
= father, key | My [father] can't find his [key]. | Bố tôi không tìm thấy chìa khóa.
= father, bed | He looks under the [bed]. | Bố tìm dưới gầm giường.
= mother, sofa | My [mother] looks behind the [sofa]. | Mẹ tôi tìm sau ghế sofa.
= grandmother, bag | My [grandmother] looks in her [bag]. | Bà tôi tìm trong túi của bà.
= baby | The [baby] laughs and [opens:open] her hand. | Em bé cười rồi xòe tay ra.
= baby, key | Here is the key! | Chìa khóa đây rồi!
? key | What is lost? | Vật gì bị lạc? | phone, bag
? bed | Where does my father look? | Bố tìm ở đâu? | sofa, box
? baby | Who has the key? | Ai đang giữ chìa khóa? | mother, grandmother

# Outside | The snowman's trip | Chuyến đi của người tuyết
= snowman, tree | A [snowman] is in the [park]. | Một người tuyết đứng trong công viên.
= snowman, beach | He wants to see the [beach]. | Anh ấy muốn ngắm bãi biển.
= bus, sea | He takes a [bus] to the [sea]. | Anh ấy đi xe buýt ra biển.
= sun | The [sun] is very hot there. | Ở đó nắng rất nóng.
= snowman, water | Oh no, now he is very small! | Ôi không, giờ anh ấy bé tí!
= snowman, snow | He goes home and [plays:play] in the [snow]. | Anh ấy về nhà và chơi trong tuyết.
? beach | What does he want to see? | Anh ấy muốn ngắm gì? | mountain, city
? bus | How does he go to the sea? | Anh ấy ra biển bằng gì? | train, plane
? sun | What is very hot there? | Ở đó cái gì rất nóng? | snow, tree

# Clothes | The red hat | Chiếc mũ đỏ
= boy, hat | Ben [chose:choose] a big [red] [hat]. | Ben chọn một chiếc mũ đỏ thật to.
= hat, coat | He [wore:wear] it with his new [coat]. | Cậu đội nó với chiếc áo khoác mới.
= windy, hat | A strong wind took the hat away. | Một cơn gió mạnh cuốn chiếc mũ đi.
= cow, hat | It landed on a cow. | Nó rơi trúng đầu một cô bò.
= cow, sunglasses | The cow looked very [stylish]. | Trông cô bò rất sành điệu.
= boy, cap | So Ben went back and bought a [cap]. | Thế là Ben quay lại mua một chiếc mũ lưỡi trai.
? hat | What did the wind take? | Gió cuốn mất thứ gì? | coat, scarf
? cow | Who looked very stylish? | Ai trông rất sành điệu? | boy, horse
? cap | What did Ben buy at the end? | Cuối cùng Ben mua gì? | shirt, shoe

# Transport | Late for the train | Trễ tàu
= man, train | Sam was [late] for his [train]. | Sam sắp trễ chuyến tàu.
= bicycle, wheel | He rode his [bicycle], but it lost a [wheel]. | Anh đạp xe, nhưng xe rơi mất một bánh.
= bus, traffic light | He took a bus, but the [traffic] was terrible. | Anh đi xe buýt, nhưng đường kẹt kinh khủng.
= farmer, tractor | Then a farmer gave him a ride on a [tractor]. | Rồi một bác nông dân cho anh đi nhờ máy cày.
= man, clock | Sam [arrived:arrive] two [hours:hour] late. | Sam đến trễ hai tiếng.
= train | But the train was late too! | Nhưng chuyến tàu cũng trễ!
? bicycle | What lost a wheel? | Cái gì bị rơi bánh? | bus, tractor
? farmer | Who gave Sam a ride? | Ai cho Sam đi nhờ? | pilot, policeman
? train | What else was late? | Còn cái gì trễ nữa? | plane, boat

# Body | The dragon's tooth | Cái răng của rồng
= dragon, tooth | A dragon had a bad [tooth]. | Một chú rồng bị đau răng.
= dragon, doctor | He went to see the [dentist]. | Chú đi khám nha sĩ.
= doctor, mouth | "Open your [mouth]," said the dentist. | "Há miệng ra nào," nha sĩ nói.
= fire, doctor | Fire came out, and the dentist ran away! | Lửa phun ra, thế là nha sĩ bỏ chạy!
= mouse, tongue | A little mouse jumped onto his [tongue]. | Một chú chuột nhỏ nhảy lên lưỡi rồng.
= mouse, tooth, dragon | She [pulled:pull] the tooth out, and the dragon [smiled:smile]. | Chuột nhổ chiếc răng ra, và rồng mỉm cười.
? tooth | What was bad? | Cái gì bị đau? | ear, foot
? fire | What came out of the dragon's mouth? | Miệng rồng phun ra cái gì? | water, flower
? mouse | Who helped the dragon? | Ai đã giúp rồng? | king, farmer

# Garden | The pumpkin house | Ngôi nhà bí ngô
= grandfather, seed | Grandfather put a small [seed] in the [soil]. | Ông gieo một hạt giống nhỏ xuống đất.
= pumpkin | It [grew:grow] into a very big [pumpkin]. | Nó lớn lên thành một quả bí ngô khổng lồ.
= grandfather, pumpkin | He couldn't carry it to the [market]. | Ông không khiêng nổi nó ra chợ.
= hedgehog, door | One night, a [hedgehog] made a door in it. | Một đêm nọ, chú nhím khoét một cánh cửa vào quả bí.
= caterpillar, beetle | Then a [caterpillar] and a [beetle] moved in. | Rồi sâu bướm và bọ cánh cứng dọn vào ở.
= pumpkin, house | Now it is the best house in the [field]. | Giờ nó là ngôi nhà đẹp nhất cánh đồng.
? pumpkin | What did the seed become? | Hạt giống trở thành gì? | carrot, tomato
? hedgehog | Who made a door? | Ai đã làm cánh cửa? | beetle, caterpillar
? house | What is the pumpkin now? | Giờ quả bí ngô là gì? | car, boat

# Wildlife | The cold penguin | Chim cánh cụt sợ lạnh
= penguin, snow | Once there was a [penguin] who hated the cold. | Ngày xưa có một chú chim cánh cụt ghét lạnh.
= turtle, island | A [turtle] told him about a warm island. | Một chú rùa kể cho chú nghe về một hòn đảo ấm áp.
= penguin, ocean | He swam across the [ocean] for twenty days. | Chú bơi qua đại dương suốt hai mươi ngày.
= shark, penguin | On the way, he [escaped:escape] from a hungry [shark]. | Trên đường, chú thoát khỏi một con cá mập đói.
= penguin, sun | At last he was warm, but he missed his friends. | Cuối cùng chú đã ấm, nhưng chú nhớ bạn bè.
= penguin, scarf | So he went home and bought a very thick scarf. | Thế là chú về nhà và mua một chiếc khăn thật dày.
? turtle | Who told him about the island? | Ai kể cho chú nghe về hòn đảo? | shark, dolphin
? shark | What did he escape from? | Chú đã thoát khỏi con gì? | polar bear, spider
? scarf | What did he buy at the end? | Cuối cùng chú mua gì? | umbrella, sunglasses

# Places | The lonely castle | Lâu đài cô đơn
= castle, sea | An old [castle] stood on a [cliff] above the sea. | Một lâu đài cổ đứng trên vách đá bên biển.
= castle | It was [abandoned], and it felt very lonely. | Nó bị bỏ hoang và thấy rất cô đơn.
= circus | One autumn, a [circus] came to the [valley]. | Một mùa thu nọ, có đoàn xiếc đến thung lũng.
= storm, tent | That night, a storm blew down every [tent]. | Đêm đó, một cơn bão thổi sập hết lều.
= castle, family | Everyone ran to the castle and slept there. | Mọi người chạy vào lâu đài và ngủ lại đó.
= castle, circus | Now it is the most [famous] circus in the [country]. | Giờ đó là rạp xiếc nổi tiếng nhất nước.
? castle | What stood on the cliff? | Cái gì đứng trên vách đá? | hospital, factory
? circus | What came to the valley? | Cái gì đến thung lũng? | train, ship
? storm | What blew down the tents? | Cái gì thổi sập các căn lều? | elephant, fire

# Tools | The helpful robot | Chú robot tốt bụng
= girl, robot | Lily had a robot that could [fix] anything. | Lily có một chú robot sửa được mọi thứ.
= hammer, screwdriver | It always carried a [hammer] and a [screwdriver]. | Nó luôn mang theo búa và tua vít.
= alarm clock | One evening, her [alarm clock] stopped working. | Một buổi tối, đồng hồ báo thức của cô bé bị hỏng.
= robot, lantern | The robot worked all night by the light of a [lantern]. | Robot làm việc suốt đêm dưới ánh đèn lồng.
= girl, screw | In the morning, Lily found a [screw] on the floor. | Buổi sáng, Lily thấy một con ốc trên sàn.
= alarm clock, robot | The clock was perfect, but the robot had only one arm! | Đồng hồ chạy ngon lành, nhưng robot chỉ còn một tay!
? alarm clock | What stopped working? | Cái gì bị hỏng? | printer, television
? screw | What did Lily find on the floor? | Lily thấy gì trên sàn? | key, hammer
? robot | Who had only one arm? | Ai chỉ còn một tay? | girl, doll

# Feelings | The shy ghost | Con ma nhút nhát
= phantom | Boo was a very [shy] ghost. | Boo là một con ma rất nhút nhát.
= phantom, family | He was [afraid] of people. | Cậu ấy sợ người.
= girl, house | One day, a girl moved into his house. | Một hôm, có một cô bé dọn đến nhà cậu.
= girl, phantom | She saw him, but she wasn't [scared] at all. | Cô bé thấy cậu mà chẳng sợ chút nào.
= girl | She was [lonely] and wanted a friend. | Cô bé cô đơn và muốn có một người bạn.
= phantom, girl, moon | Now they tell [silly] stories every night. | Giờ đêm nào hai bạn cũng kể chuyện ngớ ngẩn cho nhau.
? shy | What was Boo like? | Boo là người thế nào? | angry, proud
? girl | Who moved into the house? | Ai dọn đến ngôi nhà? | king, policeman
? lonely | How did the girl feel at first? | Lúc đầu cô bé cảm thấy thế nào? | jealous, scared

# Science | The alien's gift | Món quà từ vũ trụ
= scientist, telescope | A [scientist] saw a strange light through her [telescope]. | Một nhà khoa học thấy ánh sáng lạ qua kính thiên văn.
= spacecraft, garden | It was a [spacecraft], and it was landing in her garden. | Đó là một phi thuyền, và nó đang đáp xuống vườn cô.
= alien, device | A small [alien] climbed out with a broken [device]. | Một người ngoài hành tinh nhỏ trèo ra, cầm một thiết bị hỏng.
= battery, music | She changed the [battery], and the device began to sing. | Cô thay pin, và thiết bị bắt đầu hát.
= alien, crystal | The alien was so happy that it gave her a [crystal]. | Người ngoài hành tinh vui quá nên tặng cô một viên pha lê.
= crystal, laboratory | Ten years later, it still lights up her whole [laboratory]. | Mười năm sau, nó vẫn thắp sáng cả phòng thí nghiệm của cô.
? telescope | What was she looking through? | Cô ấy đang nhìn qua cái gì? | microscope, window
? battery | What did the device need? | Thiết bị cần cái gì? | magnet, key
? crystal | What did the alien give her? | Người ngoài hành tinh tặng cô cái gì? | flower, robot

# Wild weather | The little cloud | Đám mây nhỏ
= cloud, raindrop | There was once a cloud that had never made a single [raindrop]. | Có một đám mây chưa từng tạo ra nổi một giọt mưa.
= lightning, cloud | The big clouds made [thunder] and [lightning] and laughed at it. | Những đám mây lớn làm ra sấm chớp và cười nhạo nó.
= drought, river | One summer, a long [drought] dried up the river. | Một mùa hè, hạn hán kéo dài làm khô cạn con sông.
= wildfire, village | Soon, a [wildfire] was moving towards the village. | Chẳng bao lâu, một đám cháy rừng lan về phía ngôi làng.
= cloud, child | The little cloud saw the children and began to cry. | Đám mây nhỏ nhìn thấy lũ trẻ và bật khóc.
= downpour, rainbow | It was the most beautiful [downpour] they had ever seen. | Đó là trận mưa rào đẹp nhất mà lũ trẻ từng thấy.
? river | What dried up that summer? | Mùa hè đó cái gì bị khô cạn? | tree, mountain
? wildfire | What was moving towards the village? | Cái gì đang lan về phía ngôi làng? | tornado, avalanche
? cloud | Who began to cry? | Ai bật khóc? | baby, girl

# Work | The cat's new job | Công việc mới của mèo
= cat, interview | A cat walked into a job [interview] by mistake. | Một chú mèo đi nhầm vào buổi phỏng vấn xin việc.
= manager, cat | It said nothing, so the [manager] thought it was very [professional]. | Nó không nói gì nên quản lý tưởng nó rất chuyên nghiệp.
= cat, contract | On its first day, it fell asleep on an important [contract]. | Ngày đầu đi làm, nó ngủ quên trên một bản hợp đồng quan trọng.
= woman, signature | The [client] laughed so much that she signed it at once. | Khách hàng cười quá nên ký luôn.
= cat, promotion | The cat got a [promotion] the next morning. | Sáng hôm sau, mèo được thăng chức.
= cat, fish | It now runs the [department], and its [salary] is paid in fish. | Giờ nó điều hành cả phòng, và lương được trả bằng cá.
? cat | Who came to the interview? | Ai đến buổi phỏng vấn? | dog, scientist
? contract | What did it sleep on? | Nó ngủ trên cái gì? | keyboard, sofa
? fish | What is the cat paid in? | Mèo được trả lương bằng gì? | gold, milk

# Adventure | The pirate's map | Tấm bản đồ của cướp biển
= pirate, map | An old [pirate] left a map to his [treasure]. | Một tên cướp biển già để lại bản đồ dẫn tới kho báu.
= canoe, map | Two friends borrowed a [canoe] and followed it. | Hai người bạn mượn một chiếc xuồng và đi theo bản đồ.
= compass | On the second day, their [compass] broke. | Ngày thứ hai, la bàn của họ bị hỏng.
= star, canoe | They got lost, so they learned to [navigate] by the stars. | Họ bị lạc, thế là họ học cách nhìn sao tìm đường.
= box | At last they [discovered:discover] the box, but it was empty. | Cuối cùng họ tìm thấy chiếc hộp, nhưng nó trống rỗng.
= letter | Inside was a note: "The [adventure] was the treasure." | Bên trong có mảnh giấy: "Chuyến phiêu lưu chính là kho báu."
? canoe | What did they borrow? | Họ đã mượn gì? | bicycle, helicopter
? compass | What broke on the second day? | Ngày thứ hai cái gì bị hỏng? | canoe, camera
? star | What did they use to find the way? | Họ dùng gì để tìm đường? | flag, phone

# Arts | The perfect fake | Bức tranh giả hoàn hảo
= portrait, auction | A famous [portrait] was about to be sold at an [auction]. | Một bức chân dung nổi tiếng sắp được bán đấu giá.
= critic, portrait | Every [critic] admired its [vivid] colors and perfect [symmetry]. | Nhà phê bình nào cũng khen màu sắc sống động và bố cục cân xứng.
= girl, watch | Only a little girl noticed that the queen was wearing a watch. | Chỉ một cô bé nhận ra nữ hoàng trong tranh đang đeo đồng hồ.
= forgery, garage | It was a [forgery], painted in a garage the month before. | Đó là tranh giả, được vẽ trong một ga ra hồi tháng trước.
= audience, applause | The painter confessed, and his speech won a round of [applause]. | Người vẽ thú nhận, và bài nói của ông được cả phòng vỗ tay.
= portrait, money | Today, people pay twice as much to see the fake. | Ngày nay, người ta trả gấp đôi để được xem bức tranh giả.
? girl | Who noticed the mistake? | Ai phát hiện ra lỗi sai? | critic, queen
? watch | What was the queen wearing? | Nữ hoàng đang đeo gì? | glasses, scarf
? garage | Where was it painted? | Nó được vẽ ở đâu? | museum, palace

# Emotions | Over the wall | Qua bức tường
= grumpy, house | Mr. Hill was the [grumpiest:grumpy] man on the street. | Ông Hill là người khó tính nhất phố.
= boy, ball | A [mischievous] boy kept kicking his ball over the wall. | Một cậu bé tinh nghịch cứ đá bóng qua tường nhà ông.
= exhausted, ball | One afternoon, the old man was too [exhausted] to shout. | Một buổi chiều, ông mệt đến mức không quát nổi.
= anxious, door | The boy grew [anxious] and knocked on his door. | Cậu bé lo lắng và gõ cửa nhà ông.
= tea, tearful | Over tea, Mr. Hill spoke of his son and became [tearful]. | Bên tách trà, ông Hill kể về con trai mình và rưng rưng.
= ball, smile | These days, the ball goes over the wall on purpose. | Dạo này, quả bóng bay qua tường là do cố ý.
? ball | What kept going over the wall? | Cái gì cứ bay qua tường? | kite, balloon
? exhausted | How did the old man feel that afternoon? | Chiều hôm đó ông cụ cảm thấy thế nào? | furious, ecstatic
? tea | What did they drink? | Họ đã uống gì? | coffee, milk

# Society | The last vote | Lá phiếu cuối cùng
= ballot | In a tiny town, the [election] was tied, with one vote left. | Ở một thị trấn nhỏ, cuộc bầu cử đang hòa, chỉ còn đúng một lá phiếu.
= grandmother, ballot | Only Rosa, who was ninety, had not voted yet. | Chỉ còn bà Rosa, chín mươi tuổi, là chưa bỏ phiếu.
= politician, bouquet | Each [politician] visited her with flowers and big promises. | Chính trị gia nào cũng mang hoa và lời hứa lớn đến thăm bà.
= bench, tree | She asked for no [privilege], only a bench in the park. | Bà không xin đặc quyền gì, chỉ xin một băng ghế trong công viên.
= hammer, bench | The two rivals reached a [consensus] and built it together. | Hai đối thủ đạt được đồng thuận và cùng nhau đóng ghế.
= grandmother, ballot | Rosa sat down and wrote her own name on the [ballot]. | Bà Rosa ngồi xuống và viết tên chính mình lên lá phiếu.
? bouquet | What did the politicians bring? | Các chính trị gia mang theo gì? | cake, money
? bench | What did Rosa ask for? | Bà Rosa xin cái gì? | house, car
? hammer | What did the rivals need for the job? | Hai đối thủ cần gì để làm việc đó? | microphone, spoon

# Medicine | A strange patient | Bệnh nhân kỳ lạ
= robot, emergency room | A robot walked into the [emergency room] and sat down. | Một chú robot bước vào phòng cấp cứu rồi ngồi xuống.
= robot, nurse | It had no [pulse] and no [blood pressure], which worried the nurse. | Nó không có mạch, không có huyết áp, làm y tá lo lắng.
= stethoscope, music | The [surgeon] used her [stethoscope] and heard a sad song. | Bác sĩ phẫu thuật dùng ống nghe và nghe thấy một bài hát buồn.
= lonely, robot | Her [diagnosis] was simple: it was lonely. | Chẩn đoán của cô rất đơn giản: nó cô đơn.
= prescription, friend | She wrote a [prescription] for two friends and a daily walk. | Cô kê đơn: hai người bạn và mỗi ngày một lần đi dạo.
= robot, child | Now it reads to sick children, and the song is a happy one. | Giờ nó đọc truyện cho trẻ em bị bệnh, và bài hát đã vui trở lại.
? robot | Who walked into the emergency room? | Ai bước vào phòng cấp cứu? | alien, king
? stethoscope | What did the surgeon use? | Bác sĩ phẫu thuật dùng cái gì? | syringe, thermometer
? lonely | What was the diagnosis? | Chẩn đoán là gì? | dizzy, sleepy

# Animal traits | The worst guard dog | Chú chó giữ nhà tệ nhất
= farm, dog | The farm needed a [ferocious] guard dog. | Nông trại cần một chú chó giữ nhà dữ tợn.
= puppy | Instead, it got Biscuit, who was [plump], [clumsy] and [docile]. | Thay vào đó, họ có Biscuit, vừa mũm mĩm, vụng về lại hiền khô.
= fox, moon | One night, a [cunning] fox came [prowling] around the hens. | Một đêm, một con cáo ranh mãnh rình mò quanh đàn gà mái.
= dog, fox | Biscuit was overjoyed and licked its face. | Biscuit mừng quýnh và liếm mặt nó.
= fox | The [wary] fox had never met such an [endearing] enemy. | Con cáo đa nghi chưa từng gặp kẻ thù nào đáng yêu đến thế.
= fox, dog, chicken | These days, the two of them guard the hens together. | Dạo này, cả hai cùng nhau canh đàn gà.
? fox | Who came at night? | Ai đến vào ban đêm? | wolf, raccoon
? dog | Who was plump and clumsy? | Ai mũm mĩm và vụng về? | fox, farmer
? chicken | What do the two of them guard? | Cả hai cùng canh con gì? | sheep, goose

# Time and space | The old satellite | Vệ tinh già
= satellite | An [obsolete] satellite had been drifting for decades. | Một vệ tinh lỗi thời đã trôi dạt hàng chục năm.
= satellite, world | It had watched every [solstice] and [equinox] in silence. | Nó lặng lẽ ngắm mọi ngày chí và ngày phân.
= antenna | One day, it caught a faint, [intermittent] signal. | Một ngày, nó bắt được một tín hiệu yếu ớt, chập chờn.
= radio, music | It was a [bygone] love song from somebody's radio. | Đó là bản tình ca thời xưa phát từ radio của ai đó.
= satellite, music | The satellite played it back into the [boundless] dark. | Vệ tinh phát lại bài hát vào bóng tối vô tận.
= grandmother, star | On Earth, an old woman smiled at a [fleeting] light. | Trên Trái Đất, một bà cụ mỉm cười với đốm sáng thoáng qua.
? satellite | What had been drifting for decades? | Cái gì đã trôi dạt hàng chục năm? | boat, balloon
? radio | Where did the song come from? | Bài hát phát ra từ đâu? | piano, phone
? grandmother | Who smiled at the light? | Ai mỉm cười với đốm sáng? | astronaut, child

# Gastronomy | An hour before the banquet | Một giờ trước đại tiệc
= restaurant, clock | An hour before the [banquet], the kitchen ran out of food. | Một giờ trước đại tiệc, nhà bếp hết sạch đồ ăn.
= bread, onion, cheese | The young cook had only [stale] bread, onions and cheese. | Cô đầu bếp trẻ chỉ còn bánh mì cũ, hành tây và phô mai.
= onion, pot | She let the onions [caramelize], then poured in some [broth]. | Cô xào hành tới khi vàng nâu rồi chế nước dùng vào.
= soup, restaurant | A [savory] [aroma] drifted through the hall. | Một mùi thơm đậm đà lan khắp sảnh tiệc.
= connoisseur, soup | Every [connoisseur] demanded the name of this [delicacy]. | Người sành ăn nào cũng đòi biết tên món ngon này.
= woman, soup | She smiled and said, "We call it [leftovers]." | Cô mỉm cười đáp: "Chúng tôi gọi nó là đồ thừa."
? bread | Which food was stale? | Món nào đã cũ? | cheese, rice
? onion | What did she caramelize? | Cô ấy xào vàng thứ gì? | carrot, potato
? soup | What did she make in the end? | Cuối cùng cô ấy nấu món gì? | cake, pizza

# Mysteries | The missing books | Những cuốn sách biến mất
= library, book | Every night, another book would [vanish] from the library. | Đêm nào cũng có thêm một cuốn sách biến mất khỏi thư viện.
= phantom, library | People blamed a [curse], or some [sinister] [phantom]. | Người ta đổ cho một lời nguyền, hay một bóng ma nham hiểm.
= detective, cookie | The only [clue] a detective found was a trail of cookie crumbs. | Manh mối duy nhất thám tử tìm được là một vệt vụn bánh quy.
= detective, clock | She hid in the dark and waited for the [culprit]. | Cô nấp trong bóng tối và chờ thủ phạm.
= mouse, book | At midnight, a [furtive] mouse dragged a book into its hole. | Nửa đêm, một chú chuột lén lút kéo cuốn sách vào hang.
= mouse, book, moon | Inside, twenty baby mice were waiting for their bedtime story. | Bên trong, hai mươi chú chuột con đang chờ nghe kể chuyện trước khi ngủ.
? book | What vanished every night? | Đêm nào cũng có gì biến mất? | lamp, picture
? cookie | What had left the crumbs? | Vụn bánh rơi ra từ món gì? | cheese, apple
? mouse | Who was the culprit? | Ai là thủ phạm? | cat, owl
`;

// { chủ đề: { en, vi, scenes: [{ pics, text, en, vi }], asks: [{ answer, en, vi, wrong }] } }
export const STORIES = {};
let story;
for (const line of RAW.split('\n').filter(Boolean)) {
  const [first, en, vi, wrong] = line.slice(2).split(' | ');
  if (line[0] === '#') story = STORIES[first] = { en, vi, scenes: [], asks: [] };
  else if (line[0] === '=') story.scenes.push({ pics: first.split(', '), text: en, en: en.replace(/\[([^\]:]+)[^\]]*\]/g, '$1'), vi });
  else story.asks.push({ answer: first, en, vi, wrong: wrong.split(', ') });
}

// Các từ của chủ đề có trong truyện.
export const storyWords = s => [...new Set(s.scenes.flatMap(c => [...c.text.matchAll(/\[(?:[^\]:]+:)?([^\]]+)\]/g)].map(m => m[1])))];
