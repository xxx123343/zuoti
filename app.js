// 刷题闯关 网页版 —— 数据与逻辑单文件。题库由 dsh-go 插件 local-shuati 导出。
const DATA = {"quizSize":10,"mixSize":20,"modes":[{"id":"chinese","name":"语文","icon":"book","accent":"rose"},{"id":"math","name":"数学","icon":"chart","accent":"teal"},{"id":"english","name":"英语","icon":"translate","accent":"indigo"},{"id":"mix","name":"混合挑战","icon":"puzzle","accent":"amber"}],"bank":{"chinese":[{"q":"下列词语中，【】里字的读音正确的一项是？","options":["【摩】天（mā）","镶【嵌】（qiàn）","【暂】时（zhàn）","【便】宜（biàn）"],"answer":1,"tip":"“嵌”读 qiàn。“摩”读 mó，“暂”读 zàn，“便宜”的“便”读 pián。"},{"q":"“白鹭是一首精巧的诗”运用了什么修辞手法？","options":["拟人","比喻","夸张","排比"],"answer":1,"tip":"把白鹭比作“精巧的诗”，是比喻。"},{"q":"《落花生》这篇课文的作者是谁？","options":["老舍","许地山","冰心","叶圣陶"],"answer":1,"tip":"《落花生》作者是许地山，笔名落华生。"},{"q":"下列句子没有语病的一项是？","options":["通过这次活动，使我明白了团结的重要。","我们要养成讲卫生的好习惯。","他大约十岁左右。","能否学好语文，关键在于努力。"],"answer":1,"tip":"A缺主语，C“大约”和“左右”重复，D前后不对应。B正确。"},{"q":"“莫等闲，白了少年头，空悲切”出自哪首词？","options":["《满江红》","《念奴娇》","《水调歌头》","《青玉案》"],"answer":0,"tip":"出自岳飞的《满江红·怒发冲冠》。"},{"q":"“九曲黄河万里沙”中“曲”的意思是？","options":["歌曲","弯曲","委屈","乐曲"],"answer":1,"tip":"这里“曲”指黄河弯弯曲曲，形容河道曲折。"},{"q":"下列词语书写完全正确的一组是？","options":["爱幕 分辨","爱慕 分辩","爱慕 分辨","爱幕 分辩"],"answer":2,"tip":"“爱慕”“分辨”书写正确。分辨是辨别，分辩是辩解。"},{"q":"《桂花雨》一文表达了作者怎样的情感？","options":["对童年的厌倦","对故乡和童年的怀念","对桂花的讨厌","对城市的向往"],"answer":1,"tip":"借桂花抒发对故乡、童年的思念之情。"},{"q":"“予独爱莲之出淤泥而不染”中“予”指？","options":["给予","我","你","他"],"answer":1,"tip":"“予”在文言文中常作第一人称“我”。"},{"q":"下列句子中，标点使用正确的一项是？","options":["他问我：你去不去？","他问我：“你去不去？”","他问我“你去不去”？","他问我，你去不去。"],"answer":1,"tip":"引用别人原话要用冒号加引号，问号放引号内。"},{"q":"“默而识之”中“识”的读音是？","options":["shí","zhì","shì","zī"],"answer":1,"tip":"“识”在“记住”义时读 zhì，同“志”。"},{"q":"“遗民泪尽胡尘里”的作者是？","options":["陆游","杜甫","李白","王昌龄"],"answer":0,"tip":"出自陆游《秋夜将晓出篱门迎凉有感》。"},{"q":"“风一更，雪一更”出自纳兰性德的哪首词？","options":["《长相思》","《浣溪沙》","《清平乐》","《如梦令》"],"answer":0,"tip":"出自纳兰性德《长相思·山一程》。"},{"q":"下列句中，【】里字的解释错误的一项是？","options":["欲【穷】千里目（尽、到尽头）","停车【坐】爱枫林晚（因为）","儿童急【走】追黄蝶（走路）","返【景】入深林（同“影”）"],"answer":2,"tip":"“走”在古诗文中指“跑”，不是走路。"},{"q":"“举杯邀明月，对影成三人”的作者是？","options":["李白","杜甫","白居易","王维"],"answer":0,"tip":"出自李白《月下独酌》。"},{"q":"“缘”字按部首查字法应先查？","options":["纟","彐","豕","氺"],"answer":0,"tip":"“缘”是绞丝旁，先查部首“纟”。"},{"q":"下列句子是比喻句的一项是？","options":["他像是生气了。","弯弯的月亮像小船。","好像要下雨了。","他好像在哪儿见过。"],"answer":1,"tip":"把月亮比作小船，是比喻；其余“好像”表推测。"},{"q":"《将相和》中“负荆请罪”的人是？","options":["蔺相如","廉颇","赵王","秦王"],"answer":1,"tip":"廉颇背着荆条向蔺相如请罪。"},{"q":"“鞠躬尽瘁，死而后已”出自谁的文章？","options":["诸葛亮","刘备","曹操","周瑜"],"answer":0,"tip":"出自诸葛亮《后出师表》。"},{"q":"下列词语全是近义词的一组是？","options":["观察—观看","美丽—漂亮","高兴—难过","白天—黑夜"],"answer":1,"tip":"“美丽”和“漂亮”意思相近；C、D是反义词。"},{"q":"“字字看来皆是血，十年辛苦不寻常”评说的是哪部名著？","options":["《西游记》","《水浒传》","《红楼梦》","《三国演义》"],"answer":2,"tip":"这是对曹雪芹《红楼梦》创作艰辛的评语。"},{"q":"下列句子中运用拟人修辞的是？","options":["小草偷偷地从土里钻出来。","太阳像个火球。","他跑得比兔子还快。","这本书很厚。"],"answer":0,"tip":"把小草当人写，“偷偷地钻”是拟人。"},{"q":"《冀中的地道战》主要赞扬了？","options":["地道的坚固","人民的智慧和力量","敌人的凶狠","武器的先进"],"answer":1,"tip":"课文赞扬抗日军民的无穷智慧和伟大力量。"},{"q":"“即”和“既”用法正确的一项是？","options":["既来之，则安之","一即两得","既使下雨也去","即然如此"],"answer":0,"tip":"“既来之，则安之”正确；其余应用“即”或“既然”。"},{"q":"下列词语中没有错别字的一项是？","options":["再接再励","变本加厉","精兵减政","谈笑风声"],"answer":1,"tip":"应为“再接再厉”“精兵简政”“谈笑风生”，B正确。"},{"q":"《慈母情深》一文的作者是？","options":["梁晓声","季羡林","林海音","萧红"],"answer":0,"tip":"《慈母情深》节选自梁晓声的小说《母亲》。"},{"q":"“缩写”一篇文章时，正确的做法是？","options":["随意删改情节","保留主要内容，语言简洁","只抄开头结尾","加上自己的想象"],"answer":1,"tip":"缩写要抓住主要内容，使文章简短，不改原意。"},{"q":"下面诗句描写的季节是秋天的一项是？","options":["接天莲叶无穷碧","停车坐爱枫林晚","春色满园关不住","千里莺啼绿映红"],"answer":1,"tip":"“枫林晚”写深秋枫叶；其余写春夏。"},{"q":"“三十六计，走为上计”中“走”的意思是？","options":["走路","撤退、逃跑","行走","出发"],"answer":1,"tip":"这里“走”指撤退、逃跑。"},{"q":"“不要人夸好颜色，只留清气满乾坤”的作者是？","options":["王冕","郑燮","唐寅","于谦"],"answer":0,"tip":"出自元代王冕的《墨梅》。"},{"q":"“醉卧沙场君莫笑，古来征战几人回”出自？","options":["《凉州词》","《出塞》","《从军行》","《陇西行》"],"answer":0,"tip":"出自王翰《凉州词》。"},{"q":"《鸟的天堂》的作者是？","options":["巴金","老舍","冰心","朱自清"],"answer":0,"tip":"《鸟的天堂》是巴金的散文。"},{"q":"《忆读书》的作者是？","options":["冰心","叶文玲","巴金","林海音"],"answer":0,"tip":"《忆读书》为冰心所作。"},{"q":"“囫囵吞枣”的意思是？","options":["吃枣子很快","不加分析地笼统接受","把枣子整个吞下","形容饿极了"],"answer":1,"tip":"比喻读书等不加分析地笼统接受。"},{"q":"“如饥似渴”形容的是？","options":["非常饥饿","要求迫切，像饿渴一样","吃得太饱","口渴难耐"],"answer":1,"tip":"形容要求非常迫切，多指求知。"},{"q":"“不言而喻”的意思是？","options":["不说话","不用说就能明白","说也说不清","不想说"],"answer":1,"tip":"喻：明白。不用说就可以明白。"},{"q":"“呕心沥血”的意思是？","options":["吐血","费尽心血","身体虚弱","大声呼喊"],"answer":1,"tip":"形容费尽心思和精力。"},{"q":"下列句子不是比喻句的一项是？","options":["荷叶像一个个碧绿的大圆盘。","他跑得比风还快。","天上的云像羊群。","白鹭是一首精巧的诗。"],"answer":1,"tip":"B是夸张式的比较，不是比喻。"},{"q":"排比句一般至少由几个结构相似的分句组成？","options":["两个","三个","四个","五个"],"answer":1,"tip":"排比至少三个，结构相似、语气一致。"},{"q":"“飞流直下三千尺”主要运用了什么修辞？","options":["比喻","拟人","夸张","排比"],"answer":2,"tip":"“三千尺”夸大瀑布之高，是夸张。"},{"q":"“孔君平诣其父”中“诣”的意思是？","options":["拜访","到达","学习","询问"],"answer":0,"tip":"出自《杨氏之子》，“诣”意为拜访。"},{"q":"“未闻孔雀是夫子家禽”中“闻”的意思是？","options":["闻到","听说","看见","知道味道"],"answer":1,"tip":"“闻”在这里是“听说”的意思。"},{"q":"“梁国杨氏子九岁，甚聪惠”出自哪篇课文？","options":["《杨氏之子》","《伯牙鼓琴》","《书戴嵩画牛》","《学弈》"],"answer":0,"tip":"出自《杨氏之子》，“惠”同“慧”。"},{"q":"《四季之美》的作者是？","options":["清少纳言","巴金","朱自清","法布尔"],"answer":0,"tip":"《四季之美》作者是日本作家清少纳言。"},{"q":"“明月别枝惊鹊”中“别枝”的意思是？","options":["别的树枝","树枝斜伸的样子","离开枝头","分开"],"answer":1,"tip":"“别枝”指树旁斜出的枝条。"},{"q":"下列句子排列顺序最恰当的是？①选出班长 ②大家讨论 ③老师宣布 ④投票","options":["③②④①","②③①④","③④②①","②④③①"],"answer":0,"tip":"合理顺序：老师宣布→大家讨论→投票→选出班长。"},{"q":"“把”字句改写正确的一项是？“我吃完了苹果。”","options":["苹果被我吃完了。","我把苹果吃完了。","我吃苹果完了。","苹果把吃完了。"],"answer":1,"tip":"“把”字句：我把苹果吃完了。"},{"q":"“难道我们不应该珍惜时间吗？”这句话是？","options":["陈述句","反问句","设问句","疑问句"],"answer":1,"tip":"用疑问形式表示肯定，是反问句。"},{"q":"下列词语搭配恰当的一项是？","options":["提高质量","提高方法","提高习惯","提高道理"],"answer":0,"tip":"“提高”常与“质量、水平、效率”搭配。"},{"q":"“一鼓作气”这个成语出自？","options":["《论语》","《左传》","《史记》","《孟子》"],"answer":1,"tip":"出自《左传·曹刿论战》。"},{"q":"《圆明园的毁灭》表达的情感是？","options":["对园林的嫌弃","对祖国文化的热爱和对侵略者的仇恨","对皇帝的赞扬","对自然的赞美"],"answer":1,"tip":"课文表达对祖国灿烂文化的热爱，对侵略者罪行的仇恨。"},{"q":"下列加点词解释正确的一项是？“ M 我们**端详**了半天这幅画。”","options":["端正详细","仔细地看","端茶","摆放"],"answer":1,"tip":"“端详”意为仔细地看。"},{"q":"“欲要看究竟，处处细留心”这句话告诉我们要？","options":["多睡觉","仔细观察","走马观花","随便看看"],"answer":1,"tip":"观察要细致留心。"},{"q":"“杨氏之子”的回答妙在？","options":["直接骂人","用对方的姓“杨”做文章，委婉回击","大声争吵","抄写课文"],"answer":1,"tip":"以“未闻孔雀是夫子家禽”巧妙回敬，委婉得体。"},{"q":"下列句子中没有语病的一项是？","options":["他穿着一件蓝色上衣和一顶帽子。","同学们基本上全部到了。","我特别喜欢看课外书。","我们要防止不再发生事故。"],"answer":2,"tip":"A搭配不当，B前后矛盾，D否定不当。C正确。"},{"q":"“漫卷诗书喜欲狂”中“漫”的意思是？","options":["浪漫","随意、胡乱","漫长","散步"],"answer":1,"tip":"“漫”是随意、胡乱的意思。"},{"q":"《七律·长征》中“七律”指的是？","options":["词牌名","七言律诗","曲牌名","七个字"],"answer":1,"tip":"“七律”指七言律诗，不是词牌。"},{"q":"“五岭逶迤腾细浪”中“逶迤”形容的是？","options":["山势高峻","山势弯弯曲曲连绵不断","水流急","道路平坦"],"answer":1,"tip":"“逶迤”形容山脉弯弯曲曲、连绵不断。"},{"q":"“大渡桥横铁索寒”中“寒”表达了什么？","options":["天气寒冷","令人胆寒的险峻","害怕","冷淡"],"answer":1,"tip":"“寒”写泸定桥险峻，令人胆寒。"},{"q":"“金沙水拍云崖暖”中“暖”字的作用是？","options":["写天气热","传达红军巧渡成功后的喜悦","写太阳晒","写水温高"],"answer":1,"tip":"“暖”传达红军巧渡金沙江后的欢快心情。"},{"kind":"fill","q":"补写诗句：王师北定中原日，________。","accept":["家祭无忘告乃翁","家祭勿忘告乃翁"],"tip":"出自陆游《示儿》。"},{"kind":"fill","q":"补写诗句：遗民泪尽胡尘里，________。","accept":["南望王师又一年"],"tip":"出自陆游《秋夜将晓出篱门迎凉有感》。"},{"kind":"fill","q":"补写名句：祖宗疆土，当以死守，________。","accept":["不可以尺寸与人"],"tip":"出自《宋史·李纲传》。"},{"kind":"fill","q":"补写名句：“予独爱莲之出淤泥而不染，________”。","accept":["濯清涟而不妖"],"tip":"周敦颐《爱莲说》。"},{"kind":"fill","q":"“默而识之”中“识”的读音是？（填拼音即可）","accept":["zhì","zhi"],"tip":"“识”作“记住”义时读 zhì。"},{"kind":"fill","q":"补写诗句：横看成岭侧成峰，________。","accept":["远近高低各不同"],"tip":"苏轼《题西林壁》。"},{"kind":"fill","q":"补写诗句：欲穷千里目，________。","accept":["更上一层楼"],"tip":"王之涣《登鹳雀楼》。"},{"kind":"fill","q":"补写诗句：一道残阳铺水中，________。","accept":["半江瑟瑟半江红"],"tip":"白居易《暮江吟》。"},{"kind":"fill","q":"补写诗句：黑云翻墨未遮山，________。","accept":["白雨跳珠乱入船"],"tip":"苏轼《六月二十七日望湖楼醉书》。"},{"kind":"fill","q":"补写诗句：________，清风半夜鸣蝉。","accept":["明月别枝惊鹊"],"tip":"辛弃疾《西江月·夜行黄沙道中》。"},{"kind":"fill","q":"补写诗句：稻花香里说丰年，________。","accept":["听取蛙声一片"],"tip":"辛弃疾《西江月》。"},{"kind":"fill","q":"补写诗句：________，浪淘风簸自天涯。","accept":["九曲黄河万里沙"],"tip":"刘禹锡《浪淘沙》。"},{"kind":"fill","q":"补写诗句：如今直上银河去，________。","accept":["同到牵牛织女家"],"tip":"刘禹锡《浪淘沙》。"},{"kind":"fill","q":"补写诗句：红军不怕远征难，________。","accept":["万水千山只等闲"],"tip":"毛泽东《七律·长征》。"},{"kind":"fill","q":"补写诗句：五岭逶迤腾细浪，________。","accept":["乌蒙磅礴走泥丸"],"tip":"毛泽东《七律·长征》。"},{"kind":"fill","q":"补写诗句：更喜岷山千里雪，________。","accept":["三军过后尽开颜"],"tip":"毛泽东《七律·长征》。"},{"kind":"fill","q":"补写诗句：山外青山楼外楼，________。","accept":["西湖歌舞几时休"],"tip":"林升《题临安邸》。"},{"kind":"fill","q":"补写诗句：暖风熏得游人醉，________。","accept":["直把杭州作汴州"],"tip":"林升《题临安邸》。"},{"kind":"fill","q":"补写诗句：我劝天公重抖擞，________。","accept":["不拘一格降人才"],"tip":"龚自珍《己亥杂诗》。"},{"kind":"fill","q":"补写诗句：可怜九月初三夜，________。","accept":["露似真珠月似弓"],"tip":"白居易《暮江吟》。"},{"kind":"fill","q":"补写诗句：月落乌啼霜满天，________。","accept":["江枫渔火对愁眠"],"tip":"张继《枫桥夜泊》。"},{"kind":"fill","q":"补写诗句：姑苏城外寒山寺，________。","accept":["夜半钟声到客船"],"tip":"张继《枫桥夜泊》。"},{"kind":"fill","q":"《水浒传》的作者是谁？（填人名）","accept":["施耐庵"],"tip":"《水浒传》作者施耐庵。"},{"kind":"fill","q":"《三国演义》的作者是谁？（填人名）","accept":["罗贯中"],"tip":"《三国演义》作者罗贯中。"},{"kind":"fill","q":"《西游记》的作者是谁？（填人名）","accept":["吴承恩"],"tip":"《西游记》作者吴承恩。"},{"kind":"judge","q":"“的、地、得”中，修饰名词一般用“的”，如“美丽的花”。","answer":true,"tip":"“的”接名词；“地”接动词；“得”接补语。"},{"kind":"judge","q":"《落花生》的作者是老舍。","answer":false,"tip":"《落花生》作者是许地山，不是老舍。"},{"kind":"judge","q":"“雪中送炭”和“雪上加霜”是一对反义词。","answer":true,"tip":"一个是及时帮助，一个是使情况更糟。"},{"kind":"judge","q":"比喻句一定含有“像”“好像”等字。","answer":false,"tip":"如“她是我们班的开心果”也是比喻。"},{"kind":"judge","q":"《落花生》中父亲希望孩子做像花生那样有用的人。","answer":true,"tip":"许地山借花生讲“要做有用的人”。"},{"kind":"judge","q":"《梅花魂》表达了外祖父对祖国的深切思念。","answer":true,"tip":"借梅花写老人身在异国的思乡爱国之情。"},{"kind":"judge","q":"《示儿》是陆游临终前写给儿子的诗。","answer":true,"tip":"诗题“示儿”即写给儿子看。"},{"kind":"judge","q":"《狼牙山五壮士》中五位壮士跳崖后全部牺牲。","answer":false,"tip":"马宝玉、胡德林、胡福才牺牲，葛振林、宋学义被救起。"},{"kind":"judge","q":"“七律·长征”中“七律”是词牌名。","answer":false,"tip":"“七律”指七言律诗，是诗体不是词牌。"},{"kind":"judge","q":"“默而识之”出自《论语》。","answer":true,"tip":"出自《论语·述而》。"},{"kind":"judge","q":"读书“三到”是指心到、眼到、口到。","answer":true,"tip":"朱熹提出读书要做到心到、眼到、口到。"},{"kind":"judge","q":"《将相和》中的“和”指和好、团结。","answer":true,"tip":"将（廉颇）相（蔺相如）由不和到和好。"},{"kind":"judge","q":"《红楼梦》的作者是罗贯中。","answer":false,"tip":"《红楼梦》作者是曹雪芹。"},{"kind":"judge","q":"“太阳像个大火球。”这句话是比喻句，不是拟人句。","answer":true,"tip":"把太阳比作火球，是比喻。"},{"kind":"judge","q":"“我估计他一定是生病了。”这句话没有语病。","answer":false,"tip":"“估计”与“一定”矛盾，语病。"}],"math":[{"q":"3.6 ÷ 0.4 = ?","options":["0.9","9","90","1.4"],"answer":1,"tip":"同时扩大10倍：36 ÷ 4 = 9。"},{"q":"一个数的 0.5 倍是 12，这个数是多少？","options":["6","24","12","0.6"],"answer":1,"tip":"12 ÷ 0.5 = 24。"},{"q":"a 的平方正确写法是？","options":["a2","2a","a²","a×2"],"answer":2,"tip":"a 的平方写作 a²，表示 a×a。"},{"q":"0.25 × 4 = ?","options":["1","0.1","10","0.01"],"answer":0,"tip":"0.25 × 4 = 1，是常用结果。"},{"q":"三角形底 6cm、高 4cm，面积是多少？","options":["24 cm²","12 cm²","10 cm²","48 cm²"],"answer":1,"tip":"面积 = 底 × 高 ÷ 2 = 12。"},{"q":"循环小数 0.333… 用括号记法（括号里是循环节）应写成？","options":["0.3","0.(3)","0.33","0.(33)"],"answer":1,"tip":"循环节是 3，记作 0.(3)。"},{"q":"方程 x + 3.5 = 8 的解是？","options":["x = 11.5","x = 4.5","x = 5.5","x = 4"],"answer":1,"tip":"x = 8 − 3.5 = 4.5。"},{"q":"平行四边形底 8dm、高 5dm，面积是？","options":["13 dm²","40 dm²","20 dm²","80 dm²"],"answer":1,"tip":"面积 = 底 × 高 = 40。"},{"q":"下列等于 1.2 的是？","options":["1.25","1.15","1.20","1.26"],"answer":2,"tip":"1.20 与 1.2 大小相等。"},{"q":"每分钟打字 60 个，t 分钟打多少个？","options":["60 + t","60 ÷ t","60t","60 − t"],"answer":2,"tip":"速度 × 时间 = 60t。"},{"q":"2.5 × 0.4 = ?","options":["1","10","0.1","100"],"answer":0,"tip":"2.5 × 0.4 = 1。"},{"q":"7.2 ÷ 0.9 = ?","options":["0.8","8","80","6.3"],"answer":1,"tip":"同时扩大10倍：72 ÷ 9 = 8。"},{"q":"把 3.14159 保留两位小数是？","options":["3.14","3.15","3.141","3.2"],"answer":0,"tip":"第三位是1，舍去，得 3.14。"},{"q":"梯形上底 3cm、下底 5cm、高 4cm，面积是？","options":["16 cm²","32 cm²","12 cm²","20 cm²"],"answer":0,"tip":"（3+5）×4÷2 = 16。"},{"q":"方程 3x = 15 的解是？","options":["x = 45","x = 5","x = 12","x = 18"],"answer":1,"tip":"x = 15 ÷ 3 = 5。"},{"q":"5 个 0.2 相加的和是？","options":["1","0.1","10","0.25"],"answer":0,"tip":"0.2 × 5 = 1。"},{"q":"0.6 的小数单位是？","options":["0.1","0.01","1","6"],"answer":0,"tip":"一位小数的计数单位是 0.1。"},{"q":"一本书 a 元，买 5 本花多少钱？","options":["a+5","a÷5","5a","a−5"],"answer":2,"tip":"单价 × 数量 = 5a。"},{"q":"6.4 ÷ 8 = ?","options":["0.8","8","0.08","1.8"],"answer":0,"tip":"6.4 ÷ 8 = 0.8。"},{"q":"方程 x − 2.5 = 7.5 的解是？","options":["x = 5","x = 10","x = 7.5","x = 12.5"],"answer":1,"tip":"x = 7.5 + 2.5 = 10。"},{"q":"0.75 化成分数是？","options":["3/4","7/5","75","1/4"],"answer":0,"tip":"0.75 = 75/100 = 3/4。"},{"q":"三角形面积 20cm²、底 8cm，高是？","options":["2.5 cm","5 cm","10 cm","160 cm"],"answer":1,"tip":"高 = 20×2÷8 = 5。"},{"q":"估算 4.9 × 5.1 最接近？","options":["10","25","50","100"],"answer":1,"tip":"约 5 × 5 = 25。"},{"q":"0.001 里面有几个 0.0001？","options":["1 个","10 个","100 个","1000 个"],"answer":1,"tip":"0.001 ÷ 0.0001 = 10。"},{"q":"长方形长 a、宽 b，周长用字母表示是？","options":["ab","a+b","2(a+b)","a−b"],"answer":2,"tip":"周长 = 2(a+b)。"},{"q":"12.5 ÷ 2.5 = ?","options":["5","50","0.5","10"],"answer":0,"tip":"同时扩大10倍：125 ÷ 25 = 5。"},{"q":"把循环小数 0.4545… 用括号记法写成？","options":["0.(4)5","0.(45)","0.45","0.4(5)"],"answer":1,"tip":"循环节是 45，记作 0.(45)。"},{"q":"一个数扩大到它的 100 倍是 25，这个数是？","options":["0.25","2.5","2500","0.025"],"answer":0,"tip":"25 ÷ 100 = 0.25。"},{"q":"方程 x ÷ 4 = 2.5 的解是？","options":["x = 0.625","x = 10","x = 6.5","x = 1.6"],"answer":1,"tip":"x = 2.5 × 4 = 10。"},{"q":"两个因数都是 0.3，积是？","options":["0.6","0.9","0.09","0.03"],"answer":2,"tip":"0.3 × 0.3 = 0.09。"},{"q":"0.8 × 0.5 = ?","options":["0.4","4","0.04","0.13"],"answer":0,"tip":"0.8 × 0.5 = 0.4。"},{"q":"1.2 ÷ 0.03 = ?","options":["4","40","0.4","400"],"answer":1,"tip":"同时扩大100倍：120 ÷ 3 = 40。"},{"q":"把 0.5 写成百分数是？","options":["5%","50%","0.5%","500%"],"answer":1,"tip":"0.5 = 50%。"},{"q":"一个正方形边长 1.5m，面积是？","options":["6 m²","2.25 m²","3 m²","1.5 m²"],"answer":1,"tip":"1.5 × 1.5 = 2.25。"},{"q":"2.4 × 100 = ?","options":["24","240","2400","0.024"],"answer":1,"tip":"小数点右移两位，得 240。"},{"q":"方程 2x + 3 = 11 的解是？","options":["x = 4","x = 7","x = 5.5","x = 8"],"answer":0,"tip":"2x = 8，x = 4。"},{"q":"下面哪个是方程？","options":["3 + 5 = 8","x > 5","2x = 6","4a"],"answer":2,"tip":"含未知数的等式才叫方程。"},{"q":"平行四边形面积 24cm²、底 6cm，高是？","options":["4 cm","2 cm","8 cm","144 cm"],"answer":0,"tip":"高 = 24 ÷ 6 = 4。"},{"q":"3.05 读作？","options":["三点五","三点零五","三零五","三点零五零"],"answer":1,"tip":"小数点后逐位读：三点零五。"},{"q":"0.9 × 0.9 = ?","options":["0.81","8.1","0.081","1.8"],"answer":0,"tip":"0.9 × 0.9 = 0.81。"},{"q":"方程 x + 0.6 = 1 的解是？","options":["x = 1.6","x = 0.4","x = 0.6","x = 1"],"answer":1,"tip":"x = 1 − 0.6 = 0.4。"},{"q":"1.5 × 6 = ?","options":["9","0.9","90","7.5"],"answer":0,"tip":"1.5 × 6 = 9。"},{"q":"把 2.5 吨=多少千克？","options":["25","250","2500","0.25"],"answer":2,"tip":"1吨=1000千克，2.5 × 1000 = 2500。"},{"q":"一个数的 3 倍是 2.4，这个数是？","options":["0.8","7.2","1.2","0.08"],"answer":0,"tip":"2.4 ÷ 3 = 0.8。"},{"q":"0.75 × 0.4 = ?","options":["3","0.3","0.03","30"],"answer":1,"tip":"0.75 × 0.4 = 0.3。"},{"q":"梯形面积公式是？","options":["(上底+下底)×高","(上底+下底)×高÷2","上底×下底÷2","上底+下底+高"],"answer":1,"tip":"梯形面积 =（上底+下底）× 高 ÷ 2。"},{"q":"保留一位小数：3.46 ≈ ?","options":["3.4","3.5","3.46","4"],"answer":1,"tip":"看百分位6，进一得 3.5。"},{"q":"0.6 ÷ 0.2 = ?","options":["0.3","3","30","0.03"],"answer":1,"tip":"同时扩大10倍：6 ÷ 2 = 3。"},{"q":"正方形的周长是 12cm，边长是？","options":["3 cm","4 cm","6 cm","2 cm"],"answer":0,"tip":"12 ÷ 4 = 3。"},{"q":"方程 4x − 2 = 10 的解是？","options":["x = 3","x = 2","x = 4","x = 3.5"],"answer":0,"tip":"4x = 12，x = 3。"},{"q":"7.5 ÷ 0.5 = ?","options":["15","1.5","150","0.15"],"answer":0,"tip":"同时扩大10倍：75 ÷ 5 = 15。"},{"q":"一个三角形与一个平行四边形等底等高，三角形面积是平行四边形的？","options":["一半","2 倍","相等","三分之一"],"answer":0,"tip":"三角形面积 = 底×高÷2，是平行四边形的一半。"},{"q":"2.25 读作？","options":["二点二五","二点二十五","二十二点五","二点零二五"],"answer":0,"tip":"小数点后逐位读：二点二五。"},{"q":"1 米 = 多少厘米？","options":["10","100","1000","0.1"],"answer":1,"tip":"1米=100厘米。"},{"q":"0.125 × 8 = ?","options":["1","10","0.1","8"],"answer":0,"tip":"0.125 × 8 = 1。"},{"kind":"fill","q":"直接写得数：2.5 × 0.4 = ?","accept":["1","1.0"],"tip":"2.5 × 0.4 = 1。"},{"kind":"fill","q":"直接写得数：7.2 ÷ 0.9 = ?","accept":["8","8.0"],"tip":"72 ÷ 9 = 8。"},{"kind":"fill","q":"解方程：x + 3.5 = 8，x = ?","accept":["4.5"],"tip":"x = 8 − 3.5 = 4.5。"},{"kind":"fill","q":"三角形底 6cm、高 4cm，面积是多少平方厘米？（只填数）","accept":["12"],"tip":"6 × 4 ÷ 2 = 12。"},{"kind":"fill","q":"把 0.75 化成最简分数。（写成 a/b 形式）","accept":["3/4"],"tip":"0.75 = 3/4。"},{"kind":"fill","q":"一本书 a 元，买 5 本共花多少钱？（用含 a 的式子表示）","accept":["5a","5*a","5×a","a*5","5·a"],"tip":"单价 × 数量 = 5a。"},{"kind":"fill","q":"直接写得数：0.8 × 0.5 = ?","accept":["0.4",".4"],"tip":"0.8 × 0.5 = 0.4。"},{"kind":"fill","q":"直接写得数：1.2 ÷ 0.03 = ?","accept":["40"],"tip":"120 ÷ 3 = 40。"},{"kind":"fill","q":"解方程：3x = 15，x = ?","accept":["5"],"tip":"x = 15 ÷ 3 = 5。"},{"kind":"fill","q":"解方程：2x + 3 = 11，x = ?","accept":["4"],"tip":"2x = 8，x = 4。"},{"kind":"fill","q":"平行四边形底 8dm、高 5dm，面积是多少平方分米？（只填数）","accept":["40"],"tip":"8 × 5 = 40。"},{"kind":"fill","q":"梯形上底3、下底5、高4，面积是多少？（只填数）","accept":["16"],"tip":"（3+5）×4÷2 = 16。"},{"kind":"fill","q":"把 3.14159 保留两位小数是？","accept":["3.14"],"tip":"第三位1舍去。"},{"kind":"fill","q":"把 2.5 吨化成千克，是多少？（只填数）","accept":["2500"],"tip":"2.5 × 1000 = 2500。"},{"kind":"fill","q":"0.6 的计数单位是什么？（填小数）","accept":["0.1",".1"],"tip":"一位小数计数单位是 0.1。"},{"kind":"fill","q":"直接写得数：0.9 × 0.9 = ?","accept":["0.81",".81"],"tip":"0.9 × 0.9 = 0.81。"},{"kind":"fill","q":"解方程：x − 2.5 = 7.5，x = ?","accept":["10","10.0"],"tip":"x = 10。"},{"kind":"fill","q":"解方程：x ÷ 4 = 2.5，x = ?","accept":["10"],"tip":"x = 2.5 × 4 = 10。"},{"kind":"fill","q":"直接写得数：1.5 × 6 = ?","accept":["9","9.0"],"tip":"1.5 × 6 = 9。"},{"kind":"fill","q":"正方形边长1.5米，面积是多少平方米？（只填数）","accept":["2.25"],"tip":"1.5 × 1.5 = 2.25。"},{"kind":"fill","q":"直接写得数：0.75 × 0.4 = ?","accept":["0.3",".3"],"tip":"0.75 × 0.4 = 0.3。"},{"kind":"fill","q":"直接写得数：0.125 × 8 = ?","accept":["1","1.0"],"tip":"0.125 × 8 = 1。"},{"kind":"fill","q":"把 0.5 写成百分数是多少？（带%）","accept":["50%","50％"],"tip":"0.5 = 50%。"},{"kind":"fill","q":"一个数扩大100倍是25，这个数是多少？","accept":["0.25",".25"],"tip":"25 ÷ 100 = 0.25。"},{"kind":"fill","q":"0.001 里有多少个 0.0001？（只填数）","accept":["10"],"tip":"0.001 ÷ 0.0001 = 10。"},{"kind":"fill","q":"直接写得数：12.5 ÷ 2.5 = ?","accept":["5","5.0"],"tip":"125 ÷ 25 = 5。"},{"kind":"fill","q":"三角形面积20平方厘米、底8厘米，高是多少厘米？（只填数）","accept":["5"],"tip":"20×2÷8 = 5。"},{"kind":"fill","q":"长方形长a、宽b，周长用字母表示是？","accept":["2(a+b)","2a+2b","2*(a+b)","(a+b)*2","2×（a+b）"],"tip":"周长 = 2(a+b)。"},{"kind":"judge","q":"一个数乘以小于 1 的数（不为 0），积一定比原数小。","answer":true,"tip":"如 8×0.5=4，确实变小。"},{"kind":"judge","q":"0.3 和 0.30 大小相等。","answer":true,"tip":"小数末尾添 0 大小不变。"},{"kind":"judge","q":"一个数除以 0.1，相当于把这个数缩小到原来的十分之一。","answer":false,"tip":"除以 0.1 等于扩大到 10 倍。"},{"kind":"judge","q":"三角形的面积是与它等底等高的平行四边形面积的一半。","answer":true,"tip":"三角形 = 底×高÷2。"},{"kind":"judge","q":"方程 x + 5 = 5 的解是 x = 5。","answer":false,"tip":"x = 0，不是 5。"},{"kind":"judge","q":"0.25 × 4 = 1。","answer":true,"tip":"0.25 × 4 = 1。"},{"kind":"judge","q":"被除数和除数同时扩大10倍，商不变。","answer":true,"tip":"商不变性质。"},{"kind":"judge","q":"含有未知数的式子都是方程。","answer":false,"tip":"必须是等式，如 4a、x+3 不是方程。"},{"kind":"judge","q":"平行四边形具有稳定性。","answer":false,"tip":"平行四边形易变形，三角形才具稳定性。"},{"kind":"judge","q":"小数乘法中，积的小数位数等于两个因数小数位数之和。","answer":true,"tip":"如 2.5(1位) × 0.4(1位) = 1.00，按需化简。"},{"kind":"judge","q":"求近似数时，保留两位小数要看第三位小数。","answer":true,"tip":"四舍五入看下一位。"},{"kind":"judge","q":"1.2 和 1.20 的计数单位相同。","answer":false,"tip":"1.2 计数单位 0.1，1.20 是 0.01。"},{"kind":"judge","q":"梯形只有一组对边平行。","answer":true,"tip":"梯形定义：只有一组对边平行。"},{"kind":"judge","q":"0 × 0.5 = 0.5。","answer":false,"tip":"任何数乘 0 得 0。"},{"kind":"judge","q":"把一个数的小数点向左移动两位，这个数就缩小到原来的100倍。","answer":true,"tip":"左移两位即除以100。"},{"kind":"judge","q":"等底等高的三角形和平行四边形，三角形面积更大。","answer":false,"tip":"三角形只有平行四边形的一半。"},{"kind":"judge","q":"方程两边同时加上或减去同一个数，方程仍然成立。","answer":true,"tip":"等式性质。"}],"english":[{"q":"What ___ you like to eat?","options":["do","does","would","are"],"answer":2,"tip":"\"Would you like...\" 表示“想要”的固定句型。"},{"q":"There ___ a book and two pens on the desk.","options":["is","are","have","has"],"answer":0,"tip":"There be 就近原则，a book 单数用 is。"},{"q":"My father is a cook. He works in a ___.","options":["hospital","school","restaurant","factory"],"answer":2,"tip":"cook（厨师）在 restaurant 工作。"},{"q":"The library is ___ the second floor.","options":["in","on","at","to"],"answer":1,"tip":"在第几层用 on the ... floor。"},{"q":"Can you ___ the piano?","options":["play","playing","plays","played"],"answer":0,"tip":"情态动词 can 后用动词原形。"},{"q":"— Is this your eraser? — No, it ___.","options":["isn't","aren't","don't","doesn't"],"answer":0,"tip":"对 Is this...? 的否定回答用 it isn't。"},{"q":"I like Chinese ___ it is interesting.","options":["so","but","because","or"],"answer":2,"tip":"表示原因用 because。"},{"q":"Look! The children ___ in the river.","options":["swim","swims","are swimming","swam"],"answer":2,"tip":"Look! 提示现在进行时。"},{"q":"What day is it today? — It is ___.","options":["sunny","Monday","May","eight"],"answer":1,"tip":"问星期，回答 Monday。"},{"q":"She is good ___ math.","options":["at","in","on","for"],"answer":0,"tip":"“擅长”用 be good at。"},{"q":"How many ___ are there in the box?","options":["apple","apples","an apple","a apple"],"answer":1,"tip":"How many 后用可数名词复数。"},{"q":"My mother ___ TV every evening.","options":["watch","watches","watching","watched"],"answer":1,"tip":"第三人称单数 + every evening 用 watches。"},{"q":"— ___ is your bag? — It is black.","options":["What","What colour","How","Where"],"answer":1,"tip":"问颜色用 What colour。"},{"q":"We ___ have an art class on Mondays.","options":["do","don't","does","doesn't"],"answer":1,"tip":"否定用 don't have，主语 we。"},{"q":"The cat is ___ the chair.","options":["under","in","at","of"],"answer":0,"tip":"在椅子下面用 under。"},{"q":"Would you like ___ milk?","options":["some","any","a","many"],"answer":0,"tip":"邀请/肯定句不可数名词用 some。"},{"q":"He ___ to school by bus.","options":["go","goes","going","went"],"answer":1,"tip":"第三人称单数用 goes。"},{"q":"— Whose dog is it? — It is ___.","options":["she","her","hers","he"],"answer":2,"tip":"名词性物主代词用 hers。"},{"q":"There are twelve months ___ a year.","options":["in","on","at","of"],"answer":0,"tip":"in a year 一年里。"},{"q":"Let's ___ a cake for her birthday.","options":["make","makes","making","to make"],"answer":0,"tip":"Let's 后用动词原形。"},{"q":"— ___ old are you? — I am eleven.","options":["What","How","Who","Where"],"answer":1,"tip":"问年龄用 How old。"},{"q":"The students are ___ their classroom.","options":["clean","cleaning","cleans","cleaned"],"answer":1,"tip":"are + cleaning，现在进行时。"},{"q":"I have two ___.","options":["foot","foots","feet","feets"],"answer":2,"tip":"foot 的复数是 feet。"},{"q":"This is ___ umbrella.","options":["a","an","the","/"],"answer":1,"tip":"umbrella 以元音开头用 an。"},{"q":"My birthday is ___ May.","options":["on","in","at","of"],"answer":1,"tip":"月份前用 in。"},{"q":"They ___ in the park now.","options":["play","plays","are playing","played"],"answer":2,"tip":"now 提示现在进行时。"},{"q":"— Can I help you? — ___.","options":["Yes, I am","No problem","Yes, please","You are welcome"],"answer":2,"tip":"接受帮助回答 Yes, please。"},{"q":"She usually ___ up at six.","options":["get","gets","getting","got"],"answer":1,"tip":"usually + 三单用 gets。"},{"q":"The elephant is ___ than the dog.","options":["big","bigger","biggest","more big"],"answer":1,"tip":"两者比较用比较级 bigger。"},{"q":"— What do you do on Sundays? — I ___.","options":["read books","reads books","reading books","am read books"],"answer":0,"tip":"主语 I 用动词原形 read books。"},{"q":"— What would you like for dinner? — ___.","options":["I'd like some noodles.","I like noodles.","Yes, I do.","I'm noodles."],"answer":0,"tip":"回答 would like 用 I'd like...。"},{"q":"The post office is next ___ the hospital.","options":["to","at","on","in"],"answer":0,"tip":"next to 在……旁边。"},{"q":"What time is it? — It is 7:00. It is ___.","options":["seven o'clock","seven clock","seventh","seven hours"],"answer":0,"tip":"整点用 seven o'clock。"},{"q":"She ___ English every day.","options":["study","studies","studying","studied"],"answer":1,"tip":"三单用 studies（study 变 y 为 i 加 es）。"},{"q":"How do you go to school? — I go to school ___.","options":["by bike","on bike","in bike","at bike"],"answer":0,"tip":"by bike 骑自行车。"},{"q":"There ___ some milk in the glass.","options":["is","are","have","has"],"answer":0,"tip":"milk 不可数，用 is。"},{"q":"What is your father doing? — He ___.","options":["is reading","read","reads","reading"],"answer":0,"tip":"现在进行时 be + 动词ing。"},{"q":"My uncle is a doctor. He works in a ___.","options":["school","hospital","library","park"],"answer":1,"tip":"doctor 在医院工作。"},{"q":"— Where is the bookstore? — It is ___ to the park.","options":["next","near","behind","front"],"answer":0,"tip":"next to 在……旁边。"},{"q":"This is my sister. ___ name is Amy.","options":["She","Her","Hers","His"],"answer":1,"tip":"形容词性物主代词 Her。"},{"q":"We usually ___ basketball in the afternoon.","options":["play","plays","playing","played"],"answer":0,"tip":"we 用原形 play。"},{"q":"— Let's play football! — Great! We can ___.","options":["have fun","have a fun","have the fun","have funs"],"answer":0,"tip":"have fun 表示玩得开心。"},{"q":"How ___ is he? — He is 1.4 metres.","options":["tall","long","many","old"],"answer":0,"tip":"问身高用 How tall。"},{"q":"I ___ up at six in the morning.","options":["get","gets","getting","got"],"answer":0,"tip":"主语 I 用原形 get。"},{"q":"Where ___ he live?","options":["do","does","is","are"],"answer":1,"tip":"第三人称单数用 does。"},{"q":"Turn ___ the light, please. It is dark.","options":["on","off","up","down"],"answer":0,"tip":"开灯用 turn on。"},{"q":"My school is far ___ my home.","options":["from","to","of","at"],"answer":0,"tip":"far from 离……远。"},{"q":"What ___ your hobbies?","options":["are","is","do","does"],"answer":0,"tip":"hobbies 是复数，用 are。"},{"q":"I like ___ cartoons.","options":["watch","watching","watches","watched"],"answer":1,"tip":"like doing sth，用 watching。"},{"q":"She has ___ apple every day.","options":["a","an","the","/"],"answer":1,"tip":"apple 元音开头用 an。"},{"q":"They are ___ music now.","options":["listen","listening to","listen to","listening"],"answer":1,"tip":"are + listening to。"},{"q":"— Are you helpful at home? — Yes, ___.","options":["I am","I do","I am not","you are"],"answer":0,"tip":"Are you...? 肯定答 Yes, I am。"},{"q":"What would you like ___ drink?","options":["to","for","of","at"],"answer":0,"tip":"would like to drink 想喝……。"},{"q":"My birthday is ___ January 1st.","options":["on","in","at","of"],"answer":0,"tip":"具体日期用 on。"},{"q":"He is ___ than me.","options":["tall","taller","tallest","more tall"],"answer":1,"tip":"两者比较用比较级 taller。"},{"kind":"fill","q":"填一个单词：There ___ a book on the desk.","accept":["is"],"tip":"单数 a book 用 is。"},{"kind":"fill","q":"写出 foot 的复数形式。","accept":["feet"],"tip":"foot 的复数是 feet。"},{"kind":"fill","q":"用 play 的正确形式填空：Look! The boy ___ (play) football.","accept":["is playing"],"tip":"Look! 提示现在进行时 is playing。"},{"kind":"fill","q":"填介词：She is good ___ math.","accept":["at"],"tip":"be good at 擅长。"},{"kind":"fill","q":"翻译成英文（一个单词）：星期一。","accept":["monday"],"tip":"Monday 星期一。"},{"kind":"fill","q":"填一个单词：He goes to school ___ bus.","accept":["by"],"tip":"by bus 乘公交。"},{"kind":"fill","q":"写出 child 的复数形式。","accept":["children"],"tip":"child 的复数是 children。"},{"kind":"fill","q":"写出 box 的复数形式。","accept":["boxes"],"tip":"以 x 结尾加 es：boxes。"},{"kind":"fill","q":"用 have 的正确形式填空：She ___ long hair.","accept":["has"],"tip":"三单用 has。"},{"kind":"fill","q":"填疑问词：___ is your name?（问名字）","accept":["what"],"tip":"问名字用 What。"},{"kind":"fill","q":"填疑问词：___ are you? — I am fine.（问身体）","accept":["how"],"tip":"How are you 问好。"},{"kind":"fill","q":"填介词：The book is ___ the desk.（在桌上）","accept":["on"],"tip":"在表面上方用 on。"},{"kind":"fill","q":"翻译成英文（一个单词）：星期二。","accept":["tuesday"],"tip":"Tuesday 星期二。"},{"kind":"fill","q":"填一个单词：I ___ (like) music.（用正确形式）","accept":["like"],"tip":"主语 I 用原形 like。"},{"kind":"fill","q":"用 do 的正确形式填空：___ you like English?","accept":["do"],"tip":"主语 you 用 Do。"},{"kind":"fill","q":"写出 woman 的复数形式。","accept":["women"],"tip":"woman 的复数是 women。"},{"kind":"fill","q":"填一个单词：He ___ (watch) TV every day.（三单形式）","accept":["watches"],"tip":"三单 watch 加 es → watches。"},{"kind":"fill","q":"翻译成英文（一个单词）：医生。","accept":["doctor"],"tip":"doctor 医生。"},{"kind":"fill","q":"翻译成英文（一个单词）：老师。","accept":["teacher"],"tip":"teacher 老师。"},{"kind":"fill","q":"填一个单词：There ___ two books on the desk.（用 be 的适当形式）","accept":["are"],"tip":"复数用 are。"},{"kind":"fill","q":"填一个单词：I can ___ (swim).（用正确形式）","accept":["swim"],"tip":"can 后用动词原形 swim。"},{"kind":"fill","q":"写出 mouse 的复数形式。","accept":["mice"],"tip":"mouse 的复数是 mice。"},{"kind":"fill","q":"填介词：I go to school ___ foot.（用脚走）","accept":["on"],"tip":"on foot 步行。"},{"kind":"fill","q":"填一个单词：She is ___ (tall) than me.（比较级）","accept":["taller"],"tip":"比较级 taller。"},{"kind":"fill","q":"翻译成英文（一个单词）：水果。","accept":["fruit"],"tip":"fruit 水果。"},{"kind":"fill","q":"填一个单词：— What is he doing? — He ___ (read).（现在进行时）","accept":["is reading"],"tip":"is reading 正在读。"},{"kind":"fill","q":"用 be 的适当形式填空：I ___ a student.","accept":["am"],"tip":"主语 I 用 am。"},{"kind":"fill","q":"填一个单词：The cat is ___ the box.（在盒子里）","accept":["in"],"tip":"在内部用 in。"},{"kind":"judge","q":"foot 的复数形式是 foots。","answer":false,"tip":"foot 复数是 feet。"},{"kind":"judge","q":"句子 \"There is two books on the desk.\" 是正确的。","answer":false,"tip":"two books 复数应用 There are。"},{"kind":"judge","q":"元音字母开头的单词前用 an，如 an apple。","answer":true,"tip":"元音音素开头用 an。"},{"kind":"judge","q":"\"Monday\" 开头字母要大写。","answer":true,"tip":"星期等专有名词首字母大写。"},{"kind":"judge","q":"can 后面要用第三人称单数形式，如 \"He can plays\"。","answer":false,"tip":"can 后用动词原形。"},{"kind":"judge","q":"child 的复数是 children。","answer":true,"tip":"不规则复数 children。"},{"kind":"judge","q":"主语是 he/she/it，一般现在时动词要加 s 或 es。","answer":true,"tip":"第三人称单数规则。"},{"kind":"judge","q":"\"I am a teacher.\" 中 am 可以换成 is。","answer":false,"tip":"主语 I 只能配 am。"},{"kind":"judge","q":"now 常常提示用现在进行时。","answer":true,"tip":"now/look! 提示进行时。"},{"kind":"judge","q":"box 的复数是 boxs。","answer":false,"tip":"以 x 结尾加 es → boxes。"},{"kind":"judge","q":"woman 的复数是 women。","answer":true,"tip":"不规则复数 women。"},{"kind":"judge","q":"介词 in 表示“在……里面”。","answer":true,"tip":"in 表内部。"},{"kind":"judge","q":"\"What colour is it?\" 用来问颜色。","answer":true,"tip":"What colour 问颜色。"},{"kind":"judge","q":"like 后面接动词时要用动名词 watching 等形式。","answer":true,"tip":"like doing sth。"},{"kind":"judge","q":"句子 \"My birthday is on May.\" 是正确的。","answer":false,"tip":"月份前用 in，故应为 in May。"},{"kind":"judge","q":"there be 句型中，be 的单复数看后面第一个名词。","answer":true,"tip":"There be 就近原则。"},{"kind":"judge","q":"English 这个单词首字母必须大写。","answer":true,"tip":"语言名是专有名词。"}]}};

const { quizSize, mixSize, modes, bank } = DATA
const EMOJI = { chinese: '📖', math: '➗', english: '🔤', mix: '🎲' }
const ACCENT = { chinese: '#ff5a9e', math: '#1cb0f6', english: '#7b61ff', mix: '#ff9600' }
const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F']

const app = document.getElementById('app')
const tabbar = document.getElementById('tabbar')

let tab = 'quiz'          // quiz | rank | me
let state = null          // 答题状态
let authMode = 'login'    // 登录页当前是 login 还是 register
let authError = ''

/* ================= Supabase 云端配置 =================
 * 只填写 Project URL 和 Publishable / anon key。
 * 不要填写 service_role、Secret key 或数据库密码。
 * 在 Supabase 关闭 Confirm email，并执行随附 supabase.sql。
 */
const SUPABASE_URL = 'https://rpaqtltpsbmzhfogowmh.supabase.co' // 例如 https://abcdefgh.supabase.co
const SUPABASE_KEY = 'sb_publishable_wZKczy7gZqW5ITqHTFdsHg_SyfIeytP' // Publishable key 或旧版 anon key
let sb = null
let cloudUser = null
let authReady = false
let cloudProblem = ''
let profileVersion = 0

function currentUser() {
  return cloudUser ? (cloudUser.user_metadata?.username || '用户') : null
}
function requireCloud() {
  if (!sb) throw new Error(cloudProblem || '云端服务尚未配置')
  if (!authReady) throw new Error('正在恢复登录，请稍后再试')
}
function normalizeUsername(value) {
  const name = String(value || '').normalize('NFKC').trim().toLowerCase()
  if (!/^[a-z0-9_\u4e00-\u9fff]{2,16}$/.test(name)) {
    throw new Error('用户名需为2～16个中文、字母、数字或下划线')
  }
  return name
}
async function usernameToEmail(value) {
  const name = normalizeUsername(value)
  if (!globalThis.crypto?.subtle) throw new Error('请通过 HTTPS 或 localhost 打开网页')
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(name))
  const hex = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('')
  return `${hex}@users.example.com`
}
function cloudError(error, fallback) {
  const code = error?.code
  if (code === 'invalid_credentials') return '用户名或密码不正确'
  if (code === 'user_already_exists') return '这个用户名已经注册，请登录'
  if (code === 'email_not_confirmed') return '账号尚未验证，请联系管理员检查注册配置'
  if (code === 'over_request_rate_limit' || code === 'over_email_send_rate_limit' || error?.status === 429) return '操作过于频繁，请稍后重试'
  if (code === 'weak_password') return '密码强度不足，请设置更复杂的密码'
  if (code === '42501') return '没有访问成绩的权限，请检查数据库 RLS 配置'
  if (code === '42P01' || code === 'PGRST205') return '成绩表尚未创建，请先执行建表 SQL'
  return fallback
}
async function doRegister(name, pw, pw2) {
  try {
    requireCloud()
    const username = normalizeUsername(name)
    if (!pw || pw.length < 8 || pw.length > 64) return '密码需为8～64位'
    if (pw !== pw2) return '两次输入的密码不一致'
    const email = await usernameToEmail(username)
    const { data, error } = await sb.auth.signUp({
      email, password: pw, options: { data: { username } }
    })
    if (error) return cloudError(error, '注册失败，请检查网络或稍后再试')
    if (!data.session) return '未完成注册登录，请检查是否关闭邮箱验证；已注册的用户名请直接登录'
    cloudUser = data.user || data.session.user
    return null
  } catch (e) { return e.message || '注册失败，请检查网络' }
}
async function doLogin(name, pw) {
  try {
    requireCloud()
    if (!pw) return '请输入密码'
    const email = await usernameToEmail(name)
    const { data, error } = await sb.auth.signInWithPassword({ email, password: pw })
    if (error) return cloudError(error, '登录失败，请检查用户名、密码和网络')
    cloudUser = data.user
    return null
  } catch (e) { return e.message || '登录失败，请检查网络' }
}
async function initCloud() {
  try {
    if (!SUPABASE_URL || !SUPABASE_KEY) throw new Error('网站尚未配置云端账号，暂可游客答题')
    if (!/^https:\/\//.test(SUPABASE_URL)) throw new Error('Supabase 项目地址必须使用 HTTPS')
    if (!globalThis.supabase?.createClient) throw new Error('账号服务加载失败，请检查网络后刷新')
    sb = globalThis.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false }
    })
    sb.auth.onAuthStateChange((_event, session) => {
      cloudUser = session?.user || null
      profileVersion++
      // 不在回调内执行 Supabase 请求，避免认证锁重入。
      if (authReady && !state) setTimeout(() => { if (!state) renderTab() }, 0)
    })
    const { data, error } = await sb.auth.getSession()
    if (error) throw new Error('恢复登录失败，请刷新网页或重新登录')
    cloudUser = data.session?.user || null
  } catch (e) { cloudProblem = e.message || '账号服务连接失败' }
  authReady = true
  if (!state) renderTab()
}
async function loadCloudStats(userId) {
  const rows = []
  for (let from = 0; ; from += 500) {
    const { data, error } = await sb.from('quiz_rounds')
      .select('id,mode,correct,total,score,created_at')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .order('id', { ascending: false })
      .range(from, from + 499)
    if (error) throw new Error(cloudError(error, '读取成绩失败，请检查网络后重试'))
    rows.push(...(data || []))
    if (!data || data.length < 500) break
  }
  return {
    rounds: rows.filter(r => r.correct >= 3).length,
    answered: rows.reduce((n, r) => n + r.total, 0),
    correct: rows.reduce((n, r) => n + r.correct, 0),
    best: rows.reduce((n, r) => Math.max(n, r.score), 0),
    recent: rows.slice(0, 5).map(r => ({ ...r, at: r.created_at }))
  }
}
function newRoundId() {
  if (globalThis.crypto?.randomUUID) return crypto.randomUUID()
  if (!globalThis.crypto?.getRandomValues) return null
  const b = crypto.getRandomValues(new Uint8Array(16))
  b[6] = (b[6] & 15) | 64; b[8] = (b[8] & 63) | 128
  const h = Array.from(b, x => x.toString(16).padStart(2, '0')).join('')
  return `${h.slice(0,8)}-${h.slice(8,12)}-${h.slice(12,16)}-${h.slice(16,20)}-${h.slice(20)}`
}
async function syncRound(st) {
  if (st.sync === 'saved' || st.sync === 'saving') return
  if (!st.ownerId) { st.sync = 'guest'; return }
  st.sync = 'saving'; st.syncError = ''
  paintSync(st)
  try {
    requireCloud()
    if (!st.roundId) throw new Error('无法生成成绩编号，请通过 HTTPS 打开网页')
    const { data, error: authError } = await sb.auth.getUser()
    if (authError || !data.user || data.user.id !== st.ownerId) throw new Error('登录已失效，请用原账号重新登录')
    const { error } = await sb.from('quiz_rounds').insert({
      id: st.roundId, user_id: st.ownerId,
      mode: st.mode, correct: st.correct, total: st.quiz.length
    })
    if (error && error.code !== '23505') throw new Error(cloudError(error, '成绩上传失败，请检查网络后重试'))
    st.sync = 'saved'
  } catch (e) {
    st.sync = 'error'; st.syncError = e.message || '成绩上传失败'
  }
  paintSync(st)
}
function paintSync(st) {
  if (state !== st || !st.finished) return
  const node = document.getElementById('syncStatus')
  if (!node) return
  const text = st.sync === 'saved' ? (st.correct >= 3 ? '成绩已保存到云端，计入 1 次闯关' : '成绩已保存到云端；答对不足 3 题，不计闯关次数')
    : st.sync === 'saving' ? '正在同步成绩…'
    : st.sync === 'error' ? st.syncError
    : '本局为游客练习；登录后开始的新一局可保存成绩'
  node.textContent = text
  const retry = document.getElementById('syncRetry')
  if (retry) retry.hidden = st.sync !== 'error'
}

/* ================= 通用 ================= */
function poolOf(id) {
  if (id === 'mix') return [...bank.chinese, ...bank.math, ...bank.english]
  return bank[id] || []
}
function sizeOf(id) { return id === 'mix' ? mixSize : quizSize }
function shuffle(arr) {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const t = a[i]; a[i] = a[j]; a[j] = t
  }
  return a
}
function normalize(s) {
  return String(s == null ? '' : s).trim().toLowerCase()
    .replace(/[（）]/g, (c) => (c === '（' ? '(' : ')'))
    .replace(/[，、]/g, ',').replace(/[×·]/g, '*')
    .replace(/\s+/g, '').replace(/[。.!！?？]+$/g, '')
}
function fillRight(q, typed) {
  const got = normalize(typed)
  if (got === '') return false
  return (q.accept || []).some((a) => normalize(a) === got)
}
function escapeHtml(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;')
}
function modeName(id) {
  const m = modes.find((x) => x.id === id)
  return m ? m.name : ''
}
function fmtTime(ts) {
  try {
    const d = new Date(ts)
    const p = (n) => String(n).padStart(2, '0')
    return `${d.getMonth() + 1}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`
  } catch { return '' }
}

// 极简小人头像
function avatarSVG(size) {
  const s = size || 54
  return `<svg width="${s}" height="${s}" viewBox="0 0 64 64" aria-hidden="true">
    <circle cx="32" cy="23" r="11" fill="#8aa8ff"/>
    <path d="M11 61c0-11.6 9.4-19 21-19s21 7.4 21 19z" fill="#8aa8ff"/>
  </svg>`
}

/* ================= Tab 切换 ================= */
function showTabbar(show) {
  document.body.classList.toggle('no-tab', !show)
  tabbar.classList.toggle('hide', !show)
}
function paintTabbar() {
  tabbar.querySelectorAll('button').forEach((b) => {
    b.classList.toggle('on', b.dataset.tab === tab)
  })
}
function setTab(next) {
  tab = next
  authError = ''
  state = null
  profileVersion++
  renderTab()
}
function renderTab() {
  showTabbar(true)
  if (tab === 'rank') renderRank()
  else if (tab === 'me') renderMe()
  else renderHome()
  paintTabbar()
  window.scrollTo({ top: 0 })
}

/* ================= 答题准备页 ================= */
function renderHome() {
  document.documentElement.style.setProperty('--accent', '#1cb0f6')
  const name = currentUser()
  const greet = name
    ? `<p class="sub">你好，${escapeHtml(name)} · 单科 ${quizSize} 题 · 混合 ${mixSize} 题</p>`
    : `<p class="sub">小学五年级上册 · 人教版 · 单科 ${quizSize} 题 · 混合 ${mixSize} 题</p>`
  app.innerHTML = `
    <div class="home">
      <h1>刷题闯关</h1>
      ${greet}
      <div class="subjects">
        ${modes.map((s) => `
          <button class="subject" data-s="${s.id}">
            <span class="emoji">${EMOJI[s.id] || '📝'}</span>
            <span>
              <div class="nm">${escapeHtml(s.name)}</div>
              <div class="ds">题库 ${poolOf(s.id).length} 题 · 每局抽 ${sizeOf(s.id)} 题</div>
            </span>
            <span class="go">›</span>
          </button>`).join('')}
      </div>
    </div>`
  app.querySelectorAll('.subject').forEach((b) =>
    b.addEventListener('click', () => startQuiz(b.dataset.s)))
}

/* ================= 累计闯关榜 ================= */
let rankVersion = 0
function leaderboardRow(row, mine = false) {
  const rank = Number(row.rank)
  const medal = rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : String(rank)
  return `<li class="rank-row ${mine ? 'is-me' : ''}">
    <span class="rank-position ${rank <= 3 ? 'podium podium-' + rank : ''}" aria-label="第${rank}名">${medal}</span>
    <span class="rank-avatar">${avatarSVG(30)}</span>
    <span class="rank-person"><strong>${escapeHtml(row.username || '用户')}${mine ? ' <small>我</small>' : ''}</strong>
      <span>累计答对 ${Number(row.correct_count)} 题</span></span>
    <span class="rank-total"><strong>${Number(row.round_count)}</strong><span>关</span></span>
  </li>`
}
async function renderRank() {
  const ticket = ++rankVersion
  const viewer = cloudUser?.id || null
  const active = () => ticket === rankVersion && tab === 'rank' && !state && (cloudUser?.id || null) === viewer
  document.documentElement.style.setProperty('--accent', '#ff9600')
  const heading = '<div class="rank-heading"><div class="rank-icon">🏆</div><h1>累计闯关榜</h1><p>完整答完、至少答对 3 题并成功同步，累计 1 关</p></div>'
  if (!authReady) {
    app.innerHTML = heading + '<p class="rank-message" role="status">正在恢复登录…</p>'
    return
  }
  if (!viewer) {
    app.innerHTML = heading + '<div class="emptybox"><h2>登录后查看排行榜</h2><p>和大家一起坚持练习</p></div><button class="cta" id="rankLogin">去登录</button>'
    document.getElementById('rankLogin').onclick = () => setTab('me')
    return
  }
  app.innerHTML = heading + '<p class="rank-message" role="status">正在加载云端排名…</p>'
  let payload, problem = ''
  try {
    requireCloud()
    const { data, error } = await sb.rpc('get_quiz_leaderboard')
    if (error) {
      if (['PGRST202', '42883', '42501'].includes(error.code)) throw new Error('排行榜尚未启用，请管理员执行 leaderboard.sql 并检查函数权限')
      throw new Error('排行榜加载失败，请检查网络后重试')
    }
    if (!data || !Array.isArray(data.top) || !Object.hasOwn(data, 'me')) throw new Error('排行榜返回格式不正确，请检查数据库函数版本')
    payload = data
  } catch (e) { problem = e.message || '排行榜加载失败' }
  if (!active()) return
  if (problem) {
    app.innerHTML = heading + `<p class="err" role="alert">${escapeHtml(problem)}</p><button class="row" id="rankRefresh">↻ 重新加载</button>`
  } else {
    app.innerHTML = heading + `
      <div class="rank-toolbar"><span>总榜 · 前 50 名</span><button id="rankRefresh" class="rank-refresh">↻ 刷新</button></div>
      ${payload.top.length ? `<ol class="rank-list" aria-label="闯关排行榜">${payload.top.slice(0, 50).map(row => leaderboardRow(row, row.is_me === true)).join('')}</ol>`
        : '<div class="emptybox"><h2>还没有人上榜</h2><p>完成第一局，成为坚持练习的第一人</p></div>'}
      <section class="rank-mine"><h2>我的排名</h2>
        ${payload.me ? `<ol class="rank-list">${leaderboardRow(payload.me, true)}</ol>`
          : '<p class="rank-message">暂未上榜，先完成并同步一局吧。</p>'}
      </section>
      <p class="fineprint">单科与混合均需至少答对 3 题，每局计 1 关。同次数按达标局累计答对题数、达到次数的时间排序。清除成绩会同时清空上榜次数。</p>`
  }
  document.getElementById('rankRefresh').onclick = () => renderRank()
}

/* ================= 个人页 ================= */
async function renderMe() {
  const ticket = ++profileVersion
  if (!authReady) {
    app.innerHTML = '<div class="emptybox"><h2>正在恢复登录…</h2></div>'
    return
  }
  const name = currentUser()
  if (!name) return renderAuth()
  const userId = cloudUser.id
  app.innerHTML = '<div class="emptybox"><h2>正在读取云端成绩…</h2></div>'
  let st, problem = ''
  try { st = await loadCloudStats(userId) }
  catch (e) { problem = e.message }
  if (ticket !== profileVersion || tab !== 'me' || state || cloudUser?.id !== userId) return
  document.documentElement.style.setProperty('--accent', '#58cc02')
  const acc = st?.answered ? Math.round(st.correct / st.answered * 100) : 0
  app.innerHTML = `
    <div class="profile">
      <div class="profile-head">
        <div class="avatar">${avatarSVG(54)}</div>
        <p class="uname">${escapeHtml(name)}</p>
        <p class="uhint">已登录 · 云端账号</p>
      </div>
      ${problem ? `<p class="err" role="alert">${escapeHtml(problem)}</p>` : `
      <div class="statgrid">
        <div class="statbox"><div class="v">${st.rounds}</div><div class="l">闯关次数</div></div>
        <div class="statbox"><div class="v">${st.answered}</div><div class="l">累计答题</div></div>
        <div class="statbox"><div class="v">${acc}%</div><div class="l">总正确率</div></div>
        <div class="statbox"><div class="v">${st.best}</div><div class="l">最高得分</div></div>
      </div>
      <div class="sectitle">最近成绩</div>
      <div class="rows">${st.recent.length ? st.recent.map(r => `
        <div class="row"><span class="em">${EMOJI[r.mode] || '📝'}</span>
        ${escapeHtml(modeName(r.mode))} · ${r.correct}/${r.total}
        <span class="r">${r.score} 分 · ${fmtTime(r.at)}</span></div>`).join('')
        : '<div class="row">还没有记录，去答一局吧</div>'}</div>`}
      <div class="sectitle">设置</div>
      <div class="rows">
        <button class="row" id="goQuiz">📝 去答题<span class="r">›</span></button>
        <button class="row" id="refreshStats">↻ 刷新云端成绩<span class="r">›</span></button>
        <button class="row" id="clearStats">🧹 清除我的成绩<span class="r">›</span></button>
        <button class="row" id="logout">🚪 退出登录<span class="r">›</span></button>
      </div>
      <p class="err" id="profileError" role="alert"></p>
      <p class="fineprint">在其他设备登录同一账号即可查看已同步的成绩。</p>
    </div>`
  document.getElementById('goQuiz').onclick = () => setTab('quiz')
  document.getElementById('refreshStats').onclick = () => renderMe()
  document.getElementById('clearStats').onclick = async () => {
    if (!window.confirm('确定删除云端的全部答题成绩？排行榜累计闯关次数也会归零并下榜，所有设备都会同步，无法恢复。')) return
    const button = document.getElementById('clearStats'); button.disabled = true
    try {
      const { error } = await sb.from('quiz_rounds').delete().eq('user_id', userId)
      if (error) throw new Error(cloudError(error, '删除失败，请检查网络后重试'))
      if (tab === 'me' && !state && cloudUser?.id === userId) renderMe()
    } catch (e) {
      if (ticket === profileVersion) {
        document.getElementById('profileError').textContent = e.message
        button.disabled = false
      }
    }
  }
  document.getElementById('logout').onclick = async () => {
    const button = document.getElementById('logout'); button.disabled = true
    try {
      const { error } = await sb.auth.signOut({ scope: 'local' })
      if (error) throw new Error('退出失败，请检查网络后重试')
      cloudUser = null; authMode = 'login'; authError = ''
      if (tab === 'me' && !state) renderMe()
    } catch (e) {
      if (ticket === profileVersion) {
        document.getElementById('profileError').textContent = e.message
        button.disabled = false
      }
    }
  }
}

/* ================= 登录 / 注册 ================= */
function renderAuth() {
  document.documentElement.style.setProperty('--accent', '#58cc02')
  const isLogin = authMode === 'login'
  app.innerHTML = `
    <div class="auth">
      <div class="profile-head" style="padding-top:0">
        <div class="avatar">${avatarSVG(50)}</div>
      </div>
      <h1>${isLogin ? '登录' : '注册'}</h1>
      <p class="lead">${isLogin ? '登录后可保存闯关成绩' : '创建云端账号，在不同设备继续练习'}</p>

      <div class="seg">
        <button data-m="login" class="${isLogin ? 'on' : ''}">登录</button>
        <button data-m="register" class="${isLogin ? '' : 'on'}">注册</button>
      </div>

      <div class="field">
        <label for="u">用户名</label>
        <input id="u" type="text" maxlength="16" autocomplete="username" placeholder="2–16 个字符" />
      </div>
      <div class="field">
        <label for="p">密码</label>
        <input id="p" type="password" maxlength="64" autocomplete="${isLogin ? 'current-password' : 'new-password'}" placeholder="至少 8 位" />
      </div>
      ${isLogin ? '' : `
      <div class="field">
        <label for="p2">确认密码</label>
        <input id="p2" type="password" maxlength="64" autocomplete="new-password" placeholder="再输入一次" />
      </div>`}

      <p class="err" role="alert" id="err">${escapeHtml(authError || cloudProblem)}</p>
      <button class="cta" id="submit">${isLogin ? '登录' : '注册并登录'}</button>
      <p class="fineprint">用户名和成绩保存在云端。英文字母不区分大小写；未绑定真实邮箱，暂不支持自助找回密码。</p>
    </div>`

  app.querySelectorAll('.seg button').forEach((b) =>
    b.addEventListener('click', () => {
      authMode = b.dataset.m
      authError = ''
      renderAuth()
    }))

  let submitting = false
  const submit = async () => {
    if (submitting) return
    const button = document.getElementById('submit')
    submitting = true; button.disabled = true
    const name = document.getElementById('u').value
    const pw = document.getElementById('p').value
    const err = document.getElementById('err')
    err.textContent = '提交中…'
    let msg
    if (authMode === 'login') msg = await doLogin(name, pw)
    else msg = await doRegister(name, pw, (document.getElementById('p2') || {}).value || '')
    submitting = false; button.disabled = false
    if (tab !== 'me' || state) return
    if (msg) {
      authError = msg
      err.textContent = msg
      return
    }
    authError = ''
    renderMe()
  }
  document.getElementById('submit').addEventListener('click', submit)
  app.querySelectorAll('input').forEach((inp) => {
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit() })
  })
}

/* ================= 答题 ================= */
function startQuiz(id) {
  state = {
    mode: id, roundId: newRoundId(), ownerId: cloudUser?.id || null, sync: 'idle', finished: false,
    quiz: shuffle(poolOf(id)).slice(0, Math.min(sizeOf(id), poolOf(id).length)),
    index: 0, answered: false, selected: null, typed: '', right: false, correct: 0,
  }
  document.documentElement.style.setProperty('--accent', ACCENT[id] || '#1cb0f6')
  showTabbar(false)
  renderQuiz()
  window.scrollTo({ top: 0 })
}

function renderQuiz() {
  const st = state
  const q = st.quiz[st.index]
  const total = st.quiz.length
  const kind = q.kind === 'fill' ? '填空' : q.kind === 'judge' ? '判断' : '选择'
  const pct = ((st.index + (st.answered ? 1 : 0)) / total) * 100
  const label = st.mode === 'mix' ? '混合' : ''

  let body = ''
  if (q.kind === 'judge') body = renderJudge(st, q)
  else if (q.kind === 'fill') body = renderFill(st, q)
  else body = renderChoice(st, q)

  app.innerHTML = `
    <div class="topbar">
      <button class="x" id="exit">✕</button>
      <div class="bar"><i style="width:${pct}%"></i></div>
      <div class="count">${st.index + 1}/${total}</div>
    </div>
    <span class="kind">${kind}${label ? ' · ' + label : ''}</span>
    <h1 class="title">${escapeHtml(q.q)}</h1>
    ${body}
    <div class="spacer"></div>
    <div id="foot"></div>`

  document.getElementById('exit').addEventListener('click', () => {
    state = null
    renderTab()
  })
  wireBody(st, q)
  renderFoot(st, q)
}

function renderChoice(st, q) {
  return `<div class="opts">${q.options.map((opt, i) => {
    let cls = 'opt'
    if (st.answered) cls += i === q.answer ? ' ok' : i === st.selected ? ' no' : ' dim'
    return `<button class="${cls}" data-i="${i}" ${st.answered ? 'disabled' : ''}>
      <span class="lk">${LETTERS[i]}</span>${escapeHtml(opt)}</button>`
  }).join('')}</div>`
}
function renderJudge(st, q) {
  const mk = (val, label) => {
    let cls = 'opt'
    if (st.answered) cls += q.answer === val ? ' ok' : st.selected === val ? ' no' : ' dim'
    return `<button class="${cls}" data-v="${val}" ${st.answered ? 'disabled' : ''}>${label}</button>`
  }
  return `<div class="judge">${mk(true, '✓ 正确')}${mk(false, '✗ 错误')}</div>`
}
function renderFill(st, q) {
  const cls = st.answered ? (st.right ? 'fill ok' : 'fill no') : 'fill'
  const ref = st.answered
    ? `<div class="refans"><span class="lab">参考答案：</span>${escapeHtml(q.accept.join(' / '))}</div>` : ''
  return `<div class="${cls}">
    <input id="fillInput" type="text" placeholder="在这里输入…" maxlength="200"
      value="${escapeHtml(st.typed)}" ${st.answered ? 'disabled' : ''} autocomplete="off" />
    ${ref}
  </div>`
}
function wireBody(st, q) {
  if (st.answered) return
  if (q.kind === 'judge') {
    app.querySelectorAll('.judge .opt').forEach((b) =>
      b.addEventListener('click', () => answerJudge(b.dataset.v === 'true')))
  } else if (q.kind === 'fill') {
    const input = document.getElementById('fillInput')
    if (input) {
      input.focus()
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') submitFill() })
    }
  } else {
    app.querySelectorAll('.opt').forEach((b) =>
      b.addEventListener('click', () => answerChoice(+b.dataset.i)))
  }
}
function renderFoot(st, q) {
  const foot = document.getElementById('foot')
  if (!st.answered) {
    if (q.kind === 'fill') {
      foot.innerHTML = `<button class="cta" id="submit">提交答案</button>`
      document.getElementById('submit').addEventListener('click', submitFill)
    } else {
      foot.innerHTML = `<button class="cta gray" disabled>选择一个答案</button>`
    }
    return
  }
  const last = st.index === st.quiz.length - 1
  const extra = q.kind === 'judge'
    ? (st.right ? '' : `正确答案是“${q.answer ? '正确' : '错误'}”。`)
    : q.kind === 'fill' ? '' : (st.right ? '' : `正确答案是 ${LETTERS[q.answer]}。`)
  foot.innerHTML = `
    <div class="feedback ${st.right ? 'ok' : 'no'}">
      <div class="head">${st.right ? '🎉 答对了！' : '继续加油'}</div>
      <div class="tip">${escapeHtml(extra ? extra + ' ' : '')}${escapeHtml(q.tip || '')}</div>
    </div>
    <button class="cta ${st.right ? '' : 'red'}" id="next" style="margin-top:14px">
      ${last ? '查看成绩' : '继续'}</button>`
  document.getElementById('next').addEventListener('click', nextQ)
}

function answerChoice(i) {
  const st = state
  if (!st || st.answered || st.finished) return
  const q = st.quiz[st.index]
  st.selected = i; st.answered = true; st.right = i === q.answer
  if (st.right) st.correct++
  renderQuiz()
}
function answerJudge(val) {
  const st = state
  if (!st || st.answered || st.finished) return
  const q = st.quiz[st.index]
  st.selected = val; st.answered = true; st.right = val === q.answer
  if (st.right) st.correct++
  renderQuiz()
}
function submitFill() {
  const st = state
  if (!st || st.answered || st.finished) return
  const q = st.quiz[st.index]
  const el = document.getElementById('fillInput')
  st.typed = ((el && el.value) || '').trim()
  st.answered = true; st.right = fillRight(q, st.typed)
  if (st.right) st.correct++
  renderQuiz()
}
function nextQ() {
  const st = state
  if (!st || !st.answered || st.finished) return
  if (st.index >= st.quiz.length - 1) return renderResult()
  st.index++; st.answered = false; st.selected = null; st.typed = ''; st.right = false
  renderQuiz()
}

/* ================= 结算 ================= */
function renderResult() {
  const st = state
  const total = st.quiz.length
  const score = Math.round((st.correct / total) * 100)
  st.finished = true
  let emoji, remark
  if (score === 100) { emoji = '🏆'; remark = '满分！太厉害了' }
  else if (score >= 80) { emoji = '🎉'; remark = '很棒，继续保持！' }
  else if (score >= 60) { emoji = '👍'; remark = '及格啦，再练练更稳' }
  else { emoji = '💪'; remark = '别灰心，多刷几遍就熟了' }
  const saved = st.ownerId ? '准备同步成绩…' : '本局为游客练习，登录后开始的新一局可保存成绩'
  app.innerHTML = `
    <div class="result">
      <div class="big">${emoji}</div>
      <h2>${escapeHtml(modeName(st.mode))} · ${st.correct >= 3 ? '闯关完成' : '未达闯关要求'}</h2>
      <div class="stats">
        <div class="stat good"><div class="v">${st.correct}/${total}</div><div class="l">答对</div></div>
        <div class="stat ${score >= 60 ? 'good' : 'warn'}"><div class="v">${score}</div><div class="l">得分</div></div>
      </div>
      <p class="remark">${remark}</p>
      <p class="fineprint">${st.correct >= 3 ? '已达到答对 3 题的闯关要求，登录并同步后计数。' : '本局答对不足 3 题，不计闯关次数；练习成绩仍可保存。'}</p>
      <p class="fineprint" id="syncStatus" role="status" style="margin:-14px 0 12px">${saved}</p>
      <button class="row" id="syncRetry" hidden style="margin-bottom:12px">重试同步</button>
      <button class="cta" id="retry" style="margin-bottom:12px">再来一次</button>
      <button class="cta gray" id="back" style="background:#fff;color:var(--accent);border:2px solid var(--line);border-bottom-width:4px">返回首页</button>
    </div>`
  document.getElementById('syncRetry').onclick = () => syncRound(st)
  syncRound(st).then(() => paintSync(st))
  document.getElementById('retry').addEventListener('click', () => startQuiz(st.mode))
  document.getElementById('back').addEventListener('click', () => { state = null; renderTab() })
  window.scrollTo({ top: 0 })
}

/* ================= 启动 ================= */
tabbar.querySelectorAll('button').forEach((b) =>
  b.addEventListener('click', () => setTab(b.dataset.tab)))
renderTab()
initCloud()
