// ============================================================
//  逆流 · 90年代剧情扩展 - 大幅增加路径深度和分支
// ============================================================

registerNodes({
  // ================ 股票线扩展 ================
  // 在 stock_1 和 stock_buy 之间插入：认识股友、学习市场
  "90s_stock_1": {
    chapter: "第二章 · 股海风云",
    title: "认购证",
    text: `{narration:证券营业部门口人声鼎沸。你挤过人群，终于看到了大厅里滚动的电子屏--红红绿绿的数字跳动着，像是某种神秘的密码。}
{narration:一个戴眼镜的中年人正对着屏幕自言自语，旁边的胖子一边嗑瓜子一边跟人吹牛。角落里，一个穿旧西装的瘦高个正专注地翻看报纸的财经版。}
{thought:这些人里面，有几个将来会成为千万富翁，又有几个会倾家荡产？}
{system|系统:检测到证券营业部。当前可购买股票认购证，每张30元。}
{dialogue|你:请问，这个认购证怎么买？}
{narration:窗口的工作人员头也不抬：身份证拿来，一张三十，每人最多买十张。}
{thought:我身上统共就几百块钱。买几张合适？买多了万一不中签，本钱就全没了。但要是中了……}`,
    onEnter: (state, engine) => {
      engine.addQuest({ id: "q_90s_stock", name: "认购证博弈", desc: "购买股票认购证，等待中签结果" });
    },
    choices: [
      { text: "跟那个翻报纸的瘦高个搭话", next: "90s_stock_meet_zhang", effects: { intelligence: 1 }, effectsHint: "智力+1" },
      { text: "直接去窗口买认购证", next: "90s_stock_buy" },
      { text: "先在外面观察一会儿，听听大家怎么说", next: "90s_stock_observe", effects: { intelligence: 1, charisma: 1 }, effectsHint: "智力+1，魅力+1" }
    ]
  },

  "90s_stock_meet_zhang": {
    chapter: "第二章 · 股海风云",
    title: "张先生",
    text: `{narration:你走到瘦高个旁边，递了根烟。他抬头看了你一眼，接过烟，点了点头。}
{dialogue|你:大哥，我看您在这儿看半天了，您懂股票？}
{dialogue|张先生:谈不上懂，就是关注。我叫张维国，在银行工作了十几年，去年辞了职，专门搞这个。}
{narration:张维国推了推眼镜，压低声音说：小伙子，我跟你说，这认购证是个好东西。你知道上海深圳那边吗？第一批买认购证的人，现在都翻身了。}
{dialogue|张维国:但我研究发现，咱们这儿的中签率应该比上海还高。毕竟这边买的人少，但企业不少。}
{thought:这个人有专业知识，而且愿意分享。在这个蛮荒年代，能遇到一个懂行的人不容易。}
{system|系统:检测到潜在人脉：张维国（金融从业者）。建立关系可能对未来有所帮助。}`,
    onEnter: (state, engine) => {
      state.relationships.zhang = { level: 20, name: "张维国" };
      state.flags['90s_met_zhang'] = true;
    },
    choices: [
      { text: "请教他买几张认购证合适", next: "90s_stock_zhang_advice", effects: { intelligence: 2 }, effectsHint: "智力+2" },
      { text: "请他喝茶，深入聊聊股市", next: "90s_stock_zhang_tea", effects: { charisma: 1, connections: 2 }, effectsHint: "魅力+1，人脉+2", require: { funds: 20 } },
      { text: "道谢后去买认购证", next: "90s_stock_buy" }
    ]
  },

  "90s_stock_zhang_advice": {
    chapter: "第二章 · 股海风云",
    title: "老张的建议",
    text: `{dialogue|张维国:你有多少本钱？}
{dialogue|你:几百块。}
{dialogue|张维国:几百块……那你买三张吧。留点生活费。如果中签一张，就能翻几十倍。三张不中的概率，按我算，不到百分之十。}
{narration:张维国掏出笔，在报纸边上给你算了一笔账。他的分析有理有据，让你对这个「赌博」有了全新的认识。}
{dialogue|张维国:记住，股市不是赌场。信息差才是钱。你知道别人不知道的东西，就能赚钱。}
{thought:他说得对。我最大的优势，是知道未来。}
{system|系统:获得张维国的股市入门知识。智力提升。}
{narration:你和张维国交换了地址，约好以后有消息互相通知。}`,
    choices: [
      { text: "去买三张认购证", next: "90s_stock_buy", effects: { funds: -90 }, effectsHint: "花费90元" }
    ]
  },

  "90s_stock_zhang_tea": {
    chapter: "第二章 · 股海风云",
    title: "茶馆论道",
    text: `{narration:你请张维国去了营业部对面的茶馆。两碗茶，一碟花生米，花了几块钱。}
{narration:张维国显然很高兴，打开了话匣子。他给你讲了上海「老八股」的传奇，讲了深圳「8·10」事件的疯狂，讲了那些在股市里一夜暴富又一夜破产的故事。}
{dialogue|张维国:我跟你说个秘密。我判断，明年国债期货会是个大机会。那时候你如果还在股市，咱们可以一起搞。}
{thought:327国债事件！他居然已经嗅到了味道。这个人确实有本事。}
{narration:你和张维国聊了一下午，感觉受益匪浅。他答应以后有内幕消息第一时间通知你。}
{system|系统:与张维国关系提升。人脉增加。获得隐藏信息：国债期货机会。}`,
    onEnter: (state, engine) => {
      state.relationships.zhang.level = 45;
      state.flags['90s_zhang_trust'] = true;
    },
    choices: [
      { text: "去买认购证", next: "90s_stock_buy" }
    ]
  },

  "90s_stock_observe": {
    chapter: "第二章 · 股海风云",
    title: "旁观者清",
    text: `{narration:你没有急着进去，而是在营业部门口找了个台阶坐下，竖起耳朵听周围人的对话。}
{narration:一个穿皮夹克的大嗓门正在跟人吹嘘：我上次在上海买了二十张认购证，中了五张！翻了好几万！}
{narration:旁边一个瘦小的妇女却满脸愁容：我们单位的李姐买了十张，一张没中，哭了好几天。}
{narration:你还听到有人说，这次发行的企业质量参差不齐，有些是「壳公司」，中签了也不值多少钱。但也有人信誓旦旦地说，云岭市的第一批认购证，政府为了造势，中签率一定高。}
{thought:信息很混乱。但综合来看，中签率应该不低，问题是中签后的涨幅取决于企业质量。}
{system|系统:通过观察收集到市场信息。智力和判断力提升。}
{narration:你站起来，拍了拍裤子上的灰，走进了营业部。}`,
    choices: [
      { text: "去买认购证", next: "90s_stock_buy" }
    ]
  },

  // 在 stock_buy 和 stock_result 之间插入：等待期事件
  "90s_stock_buy": {
    chapter: "第二章 · 股海风云",
    title: "下注",
    text: `{narration:你站在窗口前，攥着身份证和现金，手心微微出汗。}
{narration:工作人员面无表情地接过你的钱，撕下几张盖了章的纸递给你。认购证上的编号看起来毫不起眼，但你知道，这些纸片可能改变你的命运。}
{system|系统:已购买认购证。等待抽签结果中……}
{narration:走出营业部，阳光刺眼。你把认购证小心地折好，放进贴身的口袋里。}
{thought:接下来就是等了。但在等待的这段时间，不能闲着。}
{dialogue|你:对了，张维国说有事可以找他聊聊……}
{narration:你想起自己还有其他事可以做。距离抽签还有一个月，这段时间不能浪费。}`,
    onEnter: (state, engine) => {
      state.flags['90s_bought_stock'] = true;
      if (state.stats.funds > 200) {
        state.flags['90s_stock_won'] = Math.random() > 0.25;
      } else {
        state.flags['90s_stock_won'] = Math.random() > 0.4;
      }
    },
    choices: [
      { text: "去批发市场打零工，赚点生活费", next: "90s_stock_wait_work", effects: { funds: 80, boldness: 1 }, effectsHint: "资金+80，胆识+1" },
      { text: "去图书馆研究经济和金融知识", next: "90s_stock_wait_study", effects: { intelligence: 2 }, effectsHint: "智力+2" },
      { text: "找张维国打听内幕消息", next: "90s_stock_wait_zhang", effects: { connections: 1 }, effectsHint: "人脉+1", require: { flag: "90s_met_zhang" }, effectsHint: "需要认识张维国" },
      { text: "在家帮母亲干活，陪陪家人", next: "90s_stock_wait_home", effects: { charisma: 1, reputation: 1 }, effectsHint: "魅力+1，名望+1" }
    ]
  },

  "90s_stock_wait_work": {
    chapter: "第二章 · 股海风云",
    title: "打工日子",
    text: `{narration:你在批发市场找了个搬运的活，一天挣个十来块钱。虽然累，但至少不用坐吃山空。}
{narration:干活的时候，你听到各种小道消息。有人说认购证内部已经定了，有人说这次肯定大批人中签。你半信半疑，但心里更踏实了几分。}
{narration:一个搬运工老刘看你干活利索，主动搭话：小伙子，你看着不像干苦力的啊。}
{dialogue|你:生活所迫嘛。}
{dialogue|老刘:我看你有文化，要不试试倒腾点小商品？我从广州进货，利润至少翻三倍。}
{thought:倒腾小商品……这不就是另一条路吗？先记下，万一股票没中，这也是个选择。}
{narration:一个月很快过去了。终于到了公布抽签结果的日子。}`,
    onEnter: (state, engine) => {
      state.flags['90s_met_laoliu'] = true;
    },
    choices: [
      { text: "去营业部看抽签结果", next: "90s_stock_result" }
    ]
  },

  "90s_stock_wait_study": {
    chapter: "第二章 · 股海风云",
    title: "苦读",
    text: `{narration:你泡在市图书馆里，翻遍了所有能找到的经济和金融书籍。从《资本论》到刚翻译过来的《漫步华尔街》，你如饥似渴地吸收着知识。}
{narration:虽然你已经知道未来的大趋势，但具体的金融运作机制还是需要学习。你开始理解市盈率、K线图、基本面分析这些概念。}
{thought:未来的记忆告诉我哪些股票会涨，但不告诉我为什么。现在我懂了其中的逻辑。}
{system|系统:知识就是力量。智力大幅提升。}
{narration:图书馆里，你还遇到了一个同样在看书的女孩子。她看的是会计学教材，偶尔抬头冲你笑笑。}
{thought:这个年代愿意读书的女孩子不多见……}
{narration:一个月很快过去了。终于到了公布抽签结果的日子。}`,
    onEnter: (state, engine) => {
      state.flags['90s_met_girl'] = true;
    },
    choices: [
      { text: "去营业部看抽签结果", next: "90s_stock_result" }
    ]
  },

  "90s_stock_wait_zhang": {
    chapter: "第二章 · 股海风云",
    title: "内幕",
    text: `{narration:你找到张维国，他正在家里用收音机听财经新闻。}
{dialogue|张维国:你来得正好。我有个消息，这次认购证对应的企业里，有一家叫「云岭机械」的，背后是省里的重点扶持项目。如果中签这家，涨幅至少十倍以上。}
{dialogue|你:那怎么才能提高中签这家企业的概率？}
{dialogue|张维国:没办法，全凭运气。但我帮你分析了所有企业的情况，哪些值得赌，哪些不值。你看看。}
{narration:张维国递给你一份手写的分析报告，密密麻麻写满了各企业的财务状况和行业前景。这份资料在这个信息闭塞的年代，价值连城。}
{system|系统:获得张维国的企业分析报告。未来投资判断力大增。}
{narration:一个月后，公布抽签结果的日子到了。}`,
    onEnter: (state, engine) => {
      state.relationships.zhang.level = 60;
      state.flags['90s_zhang_report'] = true;
    },
    choices: [
      { text: "去营业部看抽签结果", next: "90s_stock_result" }
    ]
  },

  "90s_stock_wait_home": {
    chapter: "第二章 · 股海风云",
    title: "家人",
    text: `{narration:你在家帮母亲做家务，修好了漏水的屋顶，换了煤炉里破损的炉芯。母亲很高兴，做了顿红烧肉。}
{dialogue|陈母:小默，你最近变了个人似的。以前天天窝在家里发愁，现在眼里有光了。}
{dialogue|你:妈，我找到了方向。以后咱们的日子会好起来的。}
{narration:母亲笑了笑，但眼里还是有些担忧：你说的那个什么股票……靠谱不？别把家底都赔了。}
{dialogue|你:放心吧妈，我有分寸。}
{thought:母亲一辈子操劳，我一定要让她过上好日子。}
{narration:晚上，父亲咳嗽又厉害了。你暗暗下定决心，一定要尽快赚到钱，带父亲去看病。}
{system|系统:家庭关系改善。名望和魅力提升。}
{narration:一个月后，公布抽签结果的日子到了。}`,
    onEnter: (state, engine) => {
      state.flags['90s_family_bond'] = true;
    },
    choices: [
      { text: "去营业部看抽签结果", next: "90s_stock_result" }
    ]
  },

  // ================ 经商线扩展 ================
  "90s_biz_1": {
    chapter: "第二章 · 下海经商",
    title: "批发市场",
    text: `{narration:小商品批发市场比证券营业部热闹十倍。狭窄的过道两旁挤满了摊位，叫卖声、讨价还价声此起彼伏。空气里混着劣质香水、塑料和汗水的味道。}
{narration:你挤过人群，打量着各个摊位。电子表、计算器、电子游戏机、磁带、服装……从广州深圳进来的时髦货，在这里翻两三倍卖出去。}
{dialogue|摊贩甲:走过路过不要错过！正宗广州电子表，十块一个！}
{dialogue|你:这表进价才三块五吧？}
{narration:摊贩甲脸色一变，随后嘿嘿一笑：行家啊！你是来进货的还是来摆摊的？}
{thought:看来我的未来知识在这里也用得上--我知道这些东西的底价。}
{system|系统:检测到商业机会。批发市场摊位月租50元。}`,
    onEnter: (state, engine) => {
      engine.addQuest({ id: "q_90s_biz", name: "从零开始", desc: "在批发市场站稳脚跟" });
    },
    choices: [
      { text: "先去广州考察进货渠道", next: "90s_biz_guangzhou", effects: { intelligence: 1 }, effectsHint: "智力+1", require: { funds: 100 }, effectsHint: "需要资金≥100" },
      { text: "在市场里打听行情，找本地供货商", next: "90s_biz_supplier", effects: { intelligence: 1 } },
      { text: "直接租摊位，先卖什么算什么", next: "90s_biz_stall", effects: { funds: -50, boldness: 2 }, effectsHint: "花费50元租金，胆识+2" },
      { text: "找搬运工老刘聊聊，他好像懂行", next: "90s_biz_laoliu", effects: { connections: 1 }, effectsHint: "人脉+1", require: { flag: "90s_met_laoliu" } }
    ]
  },

  "90s_biz_guangzhou": {
    chapter: "第二章 · 下海经商",
    title: "南下广州",
    text: `{narration:你坐了二十几个小时的绿皮火车，终于到了广州。一出站，南方的湿热空气扑面而来。}
{narration:广州火车站附近就是著名的批发集散地。各种商品堆积如山，操着各地口音的商人穿梭其中。}
{narration:你花了一天时间逛遍了主要批发市场，记下了各种商品的底价。电子表两块二，计算器五块，电子游戏机十五块，喇叭裤八块……这些价格比云岭市的进货价低了至少三成。}
{dialogue|广州批发商:靓仔，第一次来吧？拿得多有优惠哦。}
{thought:如果能建立稳定的进货渠道，利润空间会大很多。}
{narration:你还发现了一种新鲜玩意--随身听。这种便携式卡带播放器在日本刚流行，国内几乎没有。你知道，这东西将来会风靡全国。}
{system|系统:广州之行收获颇丰。获得了商品底价信息和潜在进货渠道。}`,
    onEnter: (state, engine) => {
      state.flags['90s_guangzhou_channel'] = true;
      state.stats.funds -= 60; // 车费和食宿
    },
    choices: [
      { text: "进一批电子表和计算器，回去开卖", next: "90s_biz_firstbatch", effects: { funds: -200 }, effectsHint: "进货花费200元" },
      { text: "大胆进一批随身听，抢占空白市场", next: "90s_biz_walkman", effects: { funds: -300, boldness: 1 }, effectsHint: "进货花费300元，胆识+1" },
      { text: "两手准备：电子表加少量随身试试水", next: "90s_biz_mixbatch", effects: { funds: -250 }, effectsHint: "进货花费250元" }
    ]
  },

  "90s_biz_firstbatch": {
    chapter: "第二章 · 下海经商",
    title: "开张",
    text: `{narration:你扛着两个大编织袋回到了云岭市。电子表、计算器，这些东西在广州烂大街，但在云岭市还是新鲜货。}
{narration:你在批发市场租了个摊位，把货摆出来。第一天就卖出去十几块电子表，每块卖十二块，净赚将近十块。}
{dialogue|顾客:老板，这表防水不？}
{dialogue|你:当然防水，日本机芯，走时准确。}
{narration:你嘴上说得信誓旦旦，心里却清楚这些表用不了多久就会出问题。但在这个年代，没人追究售后。}
{thought:先赚到第一桶金再说。等有了资本，再做正经品牌。}
{system|系统:第一笔生意成交！资金回笼中。}
{narration:一周后，你的货卖了大半，净赚了三百多块。但你发现，模仿者已经出现了。}`,
    choices: [
      { text: "趁热打铁，再去广州进一批货", next: "90s_biz_sell" },
      { text: "涨价，趁没有竞争对手多赚点", next: "90s_biz_markup", effects: { reputation: -1, funds: 100 }, effectsHint: "名望-1，资金+100" },
      { text: "降价打压后来者，抢占市场", next: "90s_biz_price_war", effects: { boldness: 1, reputation: 1 }, effectsHint: "胆识+1，名望+1" }
    ]
  },

  "90s_biz_walkman": {
    chapter: "第二章 · 下海经商",
    title: "随身听",
    text: `{narration:你把随身听摆在摊位最显眼的位置。路过的人纷纷驻足，好奇地看着这个没见过的玩意儿。}
{dialogue|顾客:这是啥？收音机？}
{dialogue|你:这叫随身听！日本最新流行的好东西。把磁带放进去，戴上耳机，走到哪听到哪。来，试试？}
{narration:你递上耳机，按下了播放键。顾客眼睛一亮：我去！这音质！比我家那台收录机强多了！}
{dialogue|顾客:多少钱？}
{dialogue|你:一百二。}
{dialogue|顾客:贵了点……但确实好。给我来一个！}
{narration:第一天，你就卖出了五台随身听，净赚三百多块。第二天、第三天，越来越多的人来问。你意识到，自己可能撞上了一个大机会。}
{system|系统:随身听大卖！抢占空白市场，利润丰厚。}
{thought:但这只是开始。随身听只是一个引子，真正的机会在于建立品牌和渠道。}`,
    onEnter: (state, engine) => {
      state.flags['90s_walkman_success'] = true;
    },
    choices: [
      { text: "赶紧补货，趁热打铁", next: "90s_biz_sell" },
      { text: "注册商标，做自己的品牌", next: "90s_biz_brand_early", effects: { intelligence: 1, funds: -50 }, effectsHint: "智力+1，花费50元注册费" }
    ]
  },

  "90s_biz_mixbatch": {
    chapter: "第二章 · 下海经商",
    title: "两手准备",
    text: `{narration:你进了一批电子表和少量随身听，稳妥中带着一点冒险。}
{narration:电子表走量快，薄利多销，保证了基本的现金流。随身听虽然贵，但每台的利润是电子表的好几倍。}
{narration:一个月下来，你净赚了五百多块。更重要的是，你积累了一批回头客。}
{dialogue|老顾客:小陈，下次进货帮我带个好点的计算器呗？}
{dialogue|你:没问题！}
{thought:客户需求就是商机。我开始知道这个市场缺什么了。}
{system|系统:稳健经营初见成效。资金和经验稳步积累。}`,
    choices: [
      { text: "继续扩大经营", next: "90s_biz_sell" }
    ]
  },

  "90s_biz_supplier": {
    chapter: "第二章 · 下海经商",
    title: "供货商",
    text: `{narration:你在市场里转了三天，跟各个摊贩套近乎，终于摸清了本地供货商的情况。}
{narration:大部分摊贩的货都是从广州进的，但有一个人--老周，他有自己的进货渠道，价格比别人低一成，而且品类齐全。}
{dialogue|你:周哥，我能不能直接从你这儿拿货？我量大。}
{dialogue|老周:你新来的吧？行，看你是实在人，我给你八折。但有个条件--现金结算，概不赊账。}
{thought:八折比自己去广州进货还便宜，省了路费和时间。这划算。}
{narration:你和老周达成了合作协议。虽然利润比自己去广州进货略低，但省下了大量时间和路费，可以专心卖货。}
{system|系统:建立供货渠道。经营效率提升。}`,
    onEnter: (state, engine) => {
      state.flags['90s_supplier_zhou'] = true;
      state.relationships.zhou = { level: 25, name: "老周" };
    },
    choices: [
      { text: "租摊位开始卖货", next: "90s_biz_stall", effects: { funds: -50 }, effectsHint: "花费50元租金" }
    ]
  },

  "90s_biz_stall": {
    chapter: "第二章 · 下海经商",
    title: "开摊",
    text: `{narration:你在批发市场租了个摊位，不大，两平米左右。摆上一块木板，铺上布，把货码好。}
{narration:第一天，你卖出了几块电子表和几盘磁带，赚了三十多块。不算多，但你看到了希望。}
{narration:旁边摊位的王姐看你年纪轻，好心提醒：小伙子，在这儿卖货有讲究。东西要摆得好看，价格牌要醒目，嘴要甜。还有，别跟城管起冲突。}
{dialogue|你:谢谢王姐！}
{narration:你还注意到，市场里人来人往，但真正掏钱买的，大多是年轻人和外地来做生意的。你开始思考怎么吸引这些目标客户。}
{thought:位置不好，客流有限。得想点办法把人引过来。}
{system|系统:摊位开业。当前日均利润约30元。}`,
    choices: [
      { text: "搞个招牌，写上\"日本电子表特价\"", next: "90s_biz_sign", effects: { funds: -10, charisma: 1 }, effectsHint: "花费10元，魅力+1" },
      { text: "主动出击，去路边兜售", next: "90s_biz_hawk", effects: { funds: 60, boldness: 1, reputation: -1 }, effectsHint: "资金+60，胆识+1，名望-1" },
      { text: "老实守摊，积累回头客", next: "90s_biz_sell", effects: { reputation: 1 }, effectsHint: "名望+1" }
    ]
  },

  "90s_biz_laoliu": {
    chapter: "第二章 · 下海经商",
    title: "老刘的门道",
    text: `{narration:你找到了搬运工老刘。他正在仓库搬货，看到你来，放下手里的活，擦了擦汗。}
{dialogue|老刘:哟，是那天在市场干活的小伙子！怎么，想做生意了？}
{dialogue|你:刘哥，你之前说从广州进货利润翻三倍，能带带我吗？}
{dialogue|老刘:嗨，我就是嘴上说说的。不过我确实认识几个广州的批发商。这样，我帮你牵线，你给我一成利润当介绍费，咋样？}
{thought:一成利润换一个稳定渠道，不亏。}
{narration:老刘还告诉你一个重要信息：市场马上要扩建，新区域租金更便宜，而且位置更好。如果现在预订，能拿到好位置。}
{system|系统:通过老刘获得供货渠道和市场情报。}`,
    onEnter: (state, engine) => {
      state.relationships.laoliu = { level: 35, name: "老刘" };
      state.flags['90s_laoliu_channel'] = true;
      state.flags['90s_market_expand'] = true;
    },
    choices: [
      { text: "通过老刘进货，开始卖货", next: "90s_biz_sell" }
    ]
  },

  "90s_biz_sign": {
    chapter: "第二章 · 下海经商",
    title: "招牌",
    text: `{narration:你花了十块钱，请人用红漆在一块木板上写了\"日本电子表特价12元\"。}
{narration:效果立竿见影。招牌一挂出来，路过的人纷纷驻足。你趁机吆喝起来，生意比昨天好了三倍。}
{dialogue|顾客:老板，表能便宜点不？}
{dialogue|你:哥，这已经是底价了。您看这机芯，这做工……要不您多买一块，我给您算十一块。}
{narration:你开始学会了一些销售技巧。薄利多销，量大出奇迹。}
{thought:做生意，就是跟人打交道。我得学会看人下菜碟。}
{system|系统:营销初见成效。日均利润提升至80元。}`,
    choices: [
      { text: "继续经营，等待更大机会", next: "90s_biz_sell" }
    ]
  },

  "90s_biz_hawk": {
    chapter: "第二章 · 下海经商",
    title: "走街串巷",
    text: `{narration:你把电子表装在兜里，走到人多的地方--火车站、电影院门口、公园--主动兜售。}
{narration:这种方式来钱快，但也有风险。好几次差点被城管没收货物，你靠着腿脚快才逃过一劫。}
{dialogue|路人:小伙子，这表靠谱不？}
{dialogue|你:绝对靠谱！不走了你来找我！}
{thought:当然找不到了，我是走街串巷的……}
{narration:虽然赚了些快钱，但你也意识到这不是长久之计。需要一个固定的门面。}
{system|系统:路边兜售赚到了快钱，但名望受损。}`,
    choices: [
      { text: "回到市场，踏实做生意", next: "90s_biz_sell" }
    ]
  },

  "90s_biz_markup": {
    chapter: "第二章 · 下海经商",
    title: "涨价",
    text: `{narration:你把电子表的价格从十二涨到了十五。}
{narration:短期内利润确实上去了，但渐渐地，来你摊位的人少了。有顾客抱怨你卖得比别人贵，还有人在背后说你\"黑心\"。}
{thought:短期利益损害了长期口碑。得赶紧调整策略。}
{narration:你意识到，在信息越来越透明的市场里，靠涨价赚差价不是长久之计。必须要找到差异化的优势。}
{system|系统:短期获利但口碑受损。商业信誉下降。}`,
    choices: [
      { text: "调整策略，继续经营", next: "90s_biz_sell" }
    ]
  },

  "90s_biz_price_war": {
    chapter: "第二章 · 下海经商",
    title: "价格战",
    text: `{narration:你把价格降到了十块，比任何人都便宜。}
{narration:顾客蜂拥而至，你的摊位前排起了队。旁边的摊贩恨得牙痒痒，但也无可奈何--你的进货渠道比他们便宜。}
{narration:一个月后，市场里有两家摊贩撑不住退出了。你的摊位成了这一片生意最好的。}
{dialogue|王姐:小陈，你这价格战打得够狠的。不过你这岁数有这魄力，以后肯定能成大事。}
{thought:等市场份额稳定了，再慢慢提价。现在最重要的是先把客户抓在手里。}
{system|系统:价格战成功，抢占市场份额。名望提升。}`,
    onEnter: (state, engine) => {
      state.flags['90s_market_share'] = true;
    },
    choices: [
      { text: "继续扩大经营", next: "90s_biz_sell" }
    ]
  },

  "90s_biz_brand_early": {
    chapter: "第二章 · 下海经商",
    title: "品牌意识",
    text: `{narration:你去工商局注册了一个商标--\"时代电子\"。虽然只是个名字，但你心里清楚，品牌才是长久之计。}
{narration:你给自己的随身听起了个中文名--\"随身宝\"，还找人设计了简单的包装盒。成本多了几毛钱，但卖相好了不少。}
{dialogue|顾客:这包装看着正规多了，像那么回事。}
{thought:品牌就是信任。等\"时代电子\"打出名气了，同样的东西我能卖得更贵。}
{system|系统:品牌意识超前。为未来的商业帝国埋下种子。}`,
    onEnter: (state, engine) => {
      state.flags['90s_brand_early'] = true;
    },
    choices: [
      { text: "继续经营", next: "90s_biz_sell" }
    ]
  },

  // 在 biz_sell 和 biz_shop 之间插入：竞争对手事件
  "90s_biz_sell": {
    chapter: "第二章 · 下海经商",
    title: "生意兴隆",
    text: `{narration:三个月过去了，你的摊位已经成了批发市场里生意最好的之一。}
{narration:你平均每天能赚一百多块，三个月下来攒了将近一万块。对于1992年的普通人来说，这已经是天文数字。}
{system|系统:恭喜！第一桶金任务接近完成！当前资金：${state => state.stats.funds}元。}
{narration:但你没有满足。你知道，摆摊终究是小打小闹。要真正做大，必须有自己的店铺。}
{narration:就在这时，市场旁边有一间门面房要出租。三十平米，月租两百。比摊位贵四倍，但能做正规零售。}
{dialogue|王姐:小陈，那间门面你要不要租？好多人盯着呢。}
{thought:从摊位到店铺，这是质的一步。但开销也大，万一生意不好……}
{narration:正当你犹豫时，一个意外的人出现了。一个穿西装的中年人站在你摊位前，打量了一番你的货品。}
{dialogue|西装男:年轻人，你的随身听卖得不错。我是市百货大楼的采购经理，姓李。有兴趣给百货大楼供货吗？}`,
    onEnter: (state, engine) => {
      state.flags['90s_met_li'] = true;
      state.relationships.li = { level: 15, name: "李经理" };
      if (state.stats.funds < 1000) {
        state.stats.funds = Math.max(state.stats.funds, 3000); // 确保有一定资金
      }
    },
    choices: [
      { text: "租下门面房，开正规店铺", next: "90s_biz_shop", effects: { funds: -200 }, effectsHint: "月租200元" },
      { text: "跟李经理谈百货大楼供货的事", next: "90s_biz_li_deal", effects: { connections: 2 }, effectsHint: "人脉+2" },
      { text: "两样都做：租门面+谈供货", next: "90s_biz_both", effects: { funds: -200, intelligence: 1 }, effectsHint: "月租200元，智力+1", require: { boldness: 7 } },
      { text: "暂时都不做，继续摆摊攒钱", next: "90s_biz_keep_stall", effects: { funds: 500 }, effectsHint: "资金+500" }
    ]
  },

  "90s_biz_li_deal": {
    chapter: "第二章 · 下海经商",
    title: "百货大楼",
    text: `{narration:你跟李经理去了附近的饭馆，点了两菜一汤，边吃边聊。}
{dialogue|李经理:我们百货大楼想在电子商品区增加新品类。你的随身听正好符合。但有个条件--我们只接受代销模式，卖完结账，卖不完退货。}
{dialogue|你:李哥，代销可以，但我需要预付三成货款，不然我资金周转不开。}
{narration:李经理沉吟了一会儿，最终点了点头：行，三成就三成。但价格你要给我优惠，比零售价低两成。}
{thought:低两成还有得赚。而且百货大楼的渠道价值远不止这点利润。}
{narration:你和李经理握手成交。第一批货--五十台随身听，第二天就送到了百货大楼。}
{system|系统:与百货大楼建立供货关系。销售渠道大幅扩展。}
{narration:百货大楼的柜台果然不一样。随身听摆在明亮的玻璃柜里，标价九十八元，比你的摊位贵了将近二十块，但照样卖得动。毕竟，百货大楼的信誉摆在那儿。}
{thought:渠道为王。同样的东西，在不同的渠道，价值完全不同。}`,
    onEnter: (state, engine) => {
      state.relationships.li.level = 40;
      state.flags['90s_baihuo_channel'] = true;
      state.stats.funds += 1500;
    },
    choices: [
      { text: "用赚到的钱租门面房开店铺", next: "90s_biz_shop" },
      { text: "专注供货渠道，暂不开店", next: "90s_biz_supply_focus" }
    ]
  },

  "90s_biz_both": {
    chapter: "第二章 · 下海经商",
    title: "双线并行",
    text: `{narration:你决定两手抓：既租下门面房开店，又跟李经理谈百货大楼的供货。}
{narration:白天你在店里忙，晚上算账补货。虽然累得够呛，但看着账本上日益增长的数字，你干劲十足。}
{narration:店铺开张的第一天，你就做了三百多块的生意。百货大楼那边也开始走货。你的收入从每天一百多暴涨到三四百。}
{thought:这就是规模效应。单靠一个摊位，天花板太低。多渠道并行，才能快速做大。}
{system|系统:店铺+百货渠道双线运营。资金快速积累。}
{narration:但问题也随之而来。你一个人忙不过来，需要帮手。而且，随着规模扩大，进货、库存、财务都需要管理。}`,
    onEnter: (state, engine) => {
      state.flags['90s_baihuo_channel'] = true;
      state.flags['90s_dual_channel'] = true;
      state.stats.funds += 2000;
    },
    choices: [
      { text: "雇人帮忙，开始团队化运营", next: "90s_biz_shop", effects: { funds: -100, connections: 1 }, effectsHint: "月薪100元，人脉+1" }
    ]
  },

  "90s_biz_keep_stall": {
    chapter: "第二章 · 下海经商",
    title: "稳扎稳打",
    text: `{narration:你决定继续摆摊，不急于扩张。}
{narration:又过了两个月，你攒了将近两万块。虽然进展慢了些，但根基更稳了。你把每一分钱都算得很清楚，对市场的理解也越来越深。}
{thought:磨刀不误砍柴工。等我准备好了再扩张，胜算更大。}
{narration:终于，你觉得时机到了。市场旁边那间门面房还没租出去，你决定出手了。}
{system|系统:稳健策略奏效。资金充裕，准备扩张。}`,
    choices: [
      { text: "租下门面房，开正规店铺", next: "90s_biz_shop", effects: { funds: -200 }, effectsHint: "月租200元" }
    ]
  },

  "90s_biz_supply_focus": {
    chapter: "第二章 · 下海经商",
    title: "渠道为王",
    text: `{narration:你决定不开店，专注做供货。你给百货大楼、供销社、甚至其他零售商供货，做一个\"批发商\"。}
{narration:这个模式的好处是轻资产--不需要租门面、不需要雇人看店。你只需要维护好进货渠道和客户关系。}
{narration:半年后，你已经成了云岭市最大的电子产品批发商。每天都有人来你家里提货，你忙得脚不沾地。}
{thought:批发商做到这个份上，要么往上走做品牌，要么往下走做零售。不能永远卡在中间。}
{system|系统:批发业务稳定。面临战略选择：做品牌还是做零售。}`,
    choices: [
      { text: "往上走：创建自己的品牌", next: "90s_biz_shop", effects: { intelligence: 1 }, effectsHint: "智力+1" },
      { text: "往下走：开自己的零售店", next: "90s_biz_shop", effects: { boldness: 1 }, effectsHint: "胆识+1" }
    ]
  },

  // 在 biz_shop 和 biz_supermarket 之间插入：管理、城管、竞争事件
  "90s_biz_shop": {
    chapter: "第三章 · 实业之路",
    title: "开店",
    text: `{narration:你的店铺开张了。\"时代电子\"四个字歪歪扭扭地写在招牌上，但对你来说，这是帝国的起点。}
{narration:店铺比摊位大了十倍，你把商品分了区：电子表区、计算器区、随身听区、磁带区。还放了一台电视播放MTV，吸引路人。}
{narration:第一个月，店铺营业额就超过了摊位三个月的总和。你雇了一个小伙子帮忙看店，自己专注于进货和拓展渠道。}
{dialogue|店员小马:老板，今天又卖了二十台随身听！好多人从县城专程来买呢！}
{thought:从地摊到店铺，我用了不到半年。接下来该往哪个方向走？}
{system|系统:店铺运营稳定。月利润约3000元。面临扩张选择。}
{narration:这天，一个意想不到的麻烦找上门来。两个穿制服的人走进店里，其中一个板着脸说：你这儿有营业执照吗？卖的东西有质检报告吗？}
{dialogue|你:营业……执照？}
{thought:糟了。这个年代很多个体户都没有正规营业执照，但我没想到会有人来查。}`,
    onEnter: (state, engine) => {
      state.flags['90s_shop_open'] = true;
    },
    choices: [
      { text: "态度诚恳，赶紧去补办执照", next: "90s_biz_license", effects: { funds: -50, reputation: 1 }, effectsHint: "花费50元，名望+1" },
      { text: "找李经理帮忙疏通关系", next: "90s_biz_guanxi", effects: { funds: -100, connections: -1 }, effectsHint: "花费100元，人脉-1", require: { flag: "90s_baihuo_channel" } },
      { text: "打感情牌，说自己下岗创业不容易", next: "90s_biz_pity", effects: { charisma: 1 }, effectsHint: "魅力+1" }
    ]
  },

  "90s_biz_license": {
    chapter: "第三章 · 实业之路",
    title: "正规化",
    text: `{narration:你老老实实去工商局补办了营业执照。过程繁琐但顺利，工作人员看你态度好，还给你讲解了个体户的税收政策。}
{narration:办完执照后，你感觉生意更踏实了。正规化意味着可以被信任，可以被更多人接受。}
{thought:以前觉得办证麻烦，现在才明白，这是做正经生意的基础。}
{narration:你还主动去做了产品质检报告。虽然花了几百块，但\"质检合格\"的牌子挂在店里后，顾客明显更放心了。}
{system|系统:店铺正规化完成。商业信誉提升。}
{narration:正规化之后，你的生意更上一层楼。你开始考虑：是继续做电子产品，还是扩展品类？}`,
    choices: [
      { text: "扩展品类，增加家电和日用品", next: "90s_biz_supermarket", effects: { intelligence: 1 }, effectsHint: "智力+1" },
      { text: "深耕电子产品，做专业店", next: "90s_biz_supermarket", effects: { reputation: 1 }, effectsHint: "名望+1" }
    ]
  },

  "90s_biz_guanxi": {
    chapter: "第三章 · 实业之路",
    title: "关系",
    text: `{narration:你找到李经理，请他帮忙。李经理打了个电话，事情就不了了之了。}
{dialogue|李经理:小陈，以后办事长个心眼。这年头，关系就是生产力。}
{narration:你请李经理吃了顿饭，花了上百块。虽然花钱免灾，但你心里不是滋味。}
{thought:靠关系办事，终究不是长久之计。还是得把该办的证都办了。}
{narration:事后你还是去补办了营业执照。双保险。}
{system|系统:通过关系解决了一次麻烦，但意识到正规化的重要性。}`,
    choices: [
      { text: "继续扩大经营", next: "90s_biz_supermarket" }
    ]
  },

  "90s_biz_pity": {
    chapter: "第三章 · 实业之路",
    title: "苦情戏",
    text: `{narration:你摆出一副可怜相：同志，我是下岗工人，家里还有生病的父母。好不容易凑钱开了个小店，这执照我一定去补办，您看能不能宽限几天？}
{narration:穿制服的人对视一眼，叹了口气：行吧，给你一周时间。赶紧去办，下次再来查就没有这么好说话了。}
{narration:你松了口气，但心里也明白，这不是长久之计。第二天就去把执照办了。}
{thought: Charm can open doors, but only compliance keeps them open.}
{system|系统:暂时过关。魅力发挥作用。}`,
    choices: [
      { text: "继续扩大经营", next: "90s_biz_supermarket" }
    ]
  },

  // ================ 地产线扩展 ================
  "90s_realestate_1": {
    chapter: "第二章 · 地产风云",
    title: "拆迁区",
    text: `{narration:你来到西边的拆迁区。尘土飞扬中，一栋栋老房子正在被拆除。工人们光着膀子搬运砖头，推土机轰隆隆地响着。}
{narration:墙上刷着大字标语：「住房改革利国利民」「安居乐业奔小康」。你知道，房改是90年代最大的红利之一。}
{narration:一个戴安全帽的中年人正在工地上指挥。你看他像是个负责人，便走上前去。}
{dialogue|你:师傅，请问这片拆迁后的地皮，对外卖吗？}
{dialogue|工地负责人:你问这个干嘛？你是干什么的？}
{narration:你编了个理由，说自己是做建材生意的，想了解一下市场。负责人看了你一眼，将信将疑。}
{dialogue|工地负责人:这片地是市里的拆迁项目，建安置房。但旁边有一块地，据说要搞商品房开发。你要是真有兴趣，去房管所问问。}
{thought:商品房开发……这才是真正的金矿。}
{system|系统:发现房地产机会。房管所可能有更多信息。}`,
    onEnter: (state, engine) => {
      engine.addQuest({ id: "q_90s_realestate", name: "地产布局", desc: "了解房改政策，寻找地产投资机会" });
    },
    choices: [
      { text: "去房管所了解政策", next: "90s_realestate_policy", effects: { intelligence: 1 }, effectsHint: "智力+1" },
      { text: "在拆迁区附近转转，看看有没有私房出售", next: "90s_realestate_explore", effects: { boldness: 1 }, effectsHint: "胆识+1" },
      { text: "找那个工地负责人喝酒套话", next: "90s_realestate_bribe", effects: { funds: -30, connections: 1 }, effectsHint: "花费30元，人脉+1" }
    ]
  },

  "90s_realestate_policy": {
    chapter: "第二章 · 地产风云",
    title: "房管所",
    text: `{narration:房管所是一栋灰色的老办公楼。你走进去，找到了负责商品房开发的科室。}
{narration:一个喝茶的中年妇女听了你的来意，上下打量了你一番：小伙子，你知道一套商品房多少钱吗？两万块起。你买得起？}
{dialogue|你:我先了解一下政策嘛。}
{narration:妇女不耐烦地给了你一份宣传材料。你仔细阅读后发现：市里正在试点「住房公积金」制度，首次购房者可以申请低息贷款，首付只需三成。}
{thought:三成首付！两万块的房子，首付只要六千。而且贷款利率极低。}
{narration:你还了解到，市里规划了三个商品房小区，其中「锦绣花园」的位置最好--紧邻即将修建的新火车站。}
{system|系统:获得房改政策信息。首付低至三成，低息贷款可用。}
{narration:你默默记下了这些信息，心里已经开始盘算了。}`,
    choices: [
      { text: "去锦绣花园售楼处看看", next: "90s_realestate_deal", effects: { intelligence: 1 }, effectsHint: "智力+1" },
      { text: "先去其他两个小区比较一下", next: "90s_realestate_compare", effects: { intelligence: 2 }, effectsHint: "智力+2" }
    ]
  },

  "90s_realestate_explore": {
    chapter: "第二章 · 地产风云",
    title: "走街串巷",
    text: `{narration:你在拆迁区附近的胡同里转了一下午。这一带都是老房子，有些住户已经搬走了，房子空着。}
{narration:你敲了几家门，终于找到一个愿意卖房的老人。他的房子是两间平房，带一个小院子，要价八千块。}
{dialogue|老人:我这套房子虽然旧，但地段好。以后拆迁了，补偿款肯定不止这个数。}
{thought:老人说得没错。这片区域三年内必然拆迁，补偿款至少翻两三倍。}
{narration:但八千块对你来说不是小数目。而且平房不能贷款，必须全款。}`,
    choices: [
      { text: "砍价到六千，买下来", next: "90s_realestate_buy_old", effects: { funds: -6000, boldness: 2 }, effectsHint: "花费6000元，胆识+2", require: { funds: 6000 } },
      { text: "放弃，去买新商品房", next: "90s_realestate_deal" },
      { text: "先付定金，回去凑钱", next: "90s_realestate_deposit", effects: { funds: -500 }, effectsHint: "定金500元" }
    ]
  },

  "90s_realestate_bribe": {
    chapter: "第二章 · 地产风云",
    title: "酒桌情报",
    text: `{narration:你买了两瓶二锅头和半斤花生米，请工地负责人喝酒。几杯下肚，他的话就多了起来。}
{dialogue|负责人:我跟你说，这片拆迁完了之后，市里打算把旁边那块地拍卖。起拍价很便宜，但知道消息的人不多。}
{dialogue|负责人:你要是有本钱，把那块地拍下来，等着升值就行。我听说新火车站要建在南边，到时候这片地翻十倍都不止。}
{thought:新火车站！这个信息太重要了。}
{narration:负责人还告诉你，土地拍卖预计在三个月后举行，起拍价大约两万块。}
{system|系统:获得关键情报：土地拍卖。新火车站规划南移。}
{narration:你连连道谢，心里已经开始筹钱。}`,
    onEnter: (state, engine) => {
      state.flags['90s_land_auction'] = true;
      state.flags['90s_train_station_info'] = true;
    },
    choices: [
      { text: "去房管所了解买房政策", next: "90s_realestate_policy" },
      { text: "直接去准备土地拍卖", next: "90s_realestate_deal" }
    ]
  },

  "90s_realestate_compare": {
    chapter: "第二章 · 地产风云",
    title: "货比三家",
    text: `{narration:你花了一周时间，把三个商品房小区都看了一遍。}
{narration:阳光小区最便宜，一万五一套，但位置偏，周围是农田。}
{narration:和平小区中等，一万八，在老城区，生活方便但发展空间有限。}
{narration:锦绣花园最贵，两万二，但紧邻规划中的新火车站，你判断升值潜力最大。}
{thought:虽然贵了四千，但新火车站建成后，这里的房子至少翻三倍。}
{narration:你还注意到，锦绣花园的开发商资金紧张，急回款，如果能全款买房，可以打九折。}
{system|系统:完成市场调研。锦绣花园投资价值最高。}`,
    choices: [
      { text: "买锦绣花园，贷款", next: "90s_realestate_deal", effects: { funds: -6600 }, effectsHint: "首付6600元（三成）" },
      { text: "买锦绣花园，全款打九折", next: "90s_realestate_deal", effects: { funds: -19800, intelligence: 1 }, effectsHint: "全款19800元", require: { funds: 19800 } },
      { text: "买便宜的阳光小区，留钱做别的", next: "90s_realestate_deal", effects: { funds: -4500 }, effectsHint: "首付4500元" }
    ]
  },

  "90s_realestate_buy_old": {
    chapter: "第二章 · 地产风云",
    title: "旧房入手",
    text: `{narration:你跟老人磨了半天价，最终以六千块成交。两间平房带院子，地契到手。}
{narration:房子虽然破旧，但结构还算牢固。你简单收拾了一下，暂时出租给附近打工的人，每月收五十块租金。}
{thought:六千块买的房子，每月收五十租金，一年就是六百。十年就是六千，等于白得一套房。而且三年后拆迁，补偿款至少两万。}
{system|系统:购入旧房。月租金50元。等待拆迁升值。}
{narration:但你并不满足于一套旧房。你开始盘算更大的布局。}`,
    onEnter: (state, engine) => {
      state.flags['90s_old_house'] = true;
      state.stats.funds += 200; // 一个月租金
    },
    choices: [
      { text: "继续寻找更多房产投资机会", next: "90s_realestate_deal" }
    ]
  },

  "90s_realestate_deposit": {
    chapter: "第二章 · 地产风云",
    title: "定金",
    text: `{narration:你交了五百块定金，约好一周内付全款。老人很高兴，还请你喝了碗绿豆汤。}
{narration:接下来一周，你拼命凑钱。把电子表的存货低价处理了一批，又找王姐借了两千块。}
{dialogue|王姐:小陈，你买那个破房子干啥？又旧又破的。}
{dialogue|你:王姐，信我，那片以后会拆迁。到时候你就知道了。}
{narration:一周后，你凑够了六千块，把房子买下来了。}
{system|系统:购入旧房。资金紧张，但未来升值可期。}`,
    onEnter: (state, engine) => {
      state.flags['90s_old_house'] = true;
      state.stats.funds = Math.max(state.stats.funds - 5500, 100);
    },
    choices: [
      { text: "继续寻找更多投资机会", next: "90s_realestate_deal" }
    ]
  },

  "90s_realestate_deal": {
    chapter: "第三章 · 地产风云",
    title: "入手",
    text: `{narration:经过一番调研和筹备，你终于决定出手了。}
{narration:你来到锦绣花园的售楼处--其实就是工地旁边搭的一间铁皮房。墙上贴着户型图，桌子上摆着沙盘模型。}
{dialogue|售楼小姐:先生，您要看哪个户型？我们有一室一厅、两室一厅和三室两厅。}
{narration:你选了一套两室一厅，八十平米，总价两万二。按照你的研究，这套房子五年后至少值十五万。}
{dialogue|售楼小姐:您是全款还是贷款？全款九折优惠哦。}
{thought:全款九折，省两千二。但贷款可以留出资金做其他投资。}
{narration:办完手续后，你拿到了一张粉红色的购房合同。这张薄薄的纸，就是你未来的财富密码。}
{system|系统:购入房产。等待升值。}
{narration:接下来一年，你一边经营着其他生意，一边关注着城市规划的动向。果然，新火车站的规划正式公布了，锦绣花园的房价应声而涨。}`,
    onEnter: (state, engine) => {
      state.flags['90s_house_jx'] = true;
    },
    choices: [
      { text: "等房价涨了就卖，赚差价", next: "90s_realestate_flip", effects: { boldness: 1 }, effectsHint: "胆识+1" },
      { text: "不卖，继续持有等大涨", next: "90s_realestate_hold", effects: { intelligence: 1 }, effectsHint: "智力+1" },
      { text: "抵押房子贷款，买更多房", next: "90s_realestate_leverage", effects: { boldness: 2 }, effectsHint: "胆识+2", require: { boldness: 8 } }
    ]
  },

  "90s_realestate_flip": {
    chapter: "第三章 · 地产风云",
    title: "炒房",
    text: `{narration:半年后，锦绣花园的房价已经涨到了三万五。你果断卖出，净赚一万多。}
{narration:尝到甜头后，你开始系统地「炒房」--低价买入、持有一段时间、高价卖出。}
{narration:你把赚到的钱投入下一套房产，周而复始。两年内，你炒了五六套房，总利润超过十万。}
{thought:这个年代的房产市场简直太容易了。信息不对称，政策红利，闭着眼睛都能赚钱。}
{system|系统:炒房获利丰厚。资金大幅增长。}
{narration:但你心里清楚，这种模式不会持续太久。随着市场成熟，炒房的空间会越来越小。你需要找到更可持续的地产模式。}`,
    choices: [
      { text: "转型做房地产开发", next: "90s_realestate_dev", effects: { intelligence: 1 }, effectsHint: "智力+1" },
      { text: "继续炒房，赚够了再说", next: "90s_realestate_hold", effects: { boldness: 1 }, effectsHint: "胆识+1" }
    ]
  },

  "90s_realestate_hold": {
    chapter: "第三章 · 地产风云",
    title: "长线持有",
    text: `{narration:你忍住了短期套利的冲动，决定长线持有。}
{narration:事实证明你的判断是对的。随着新火车站建成、城市向南扩展，锦绣花园的房价节节攀升。}
{narration:两年后，你的那套两室一厅已经值八万了。如果当时卖了，只能赚一万多；现在持有，账面利润已经将近六万。}
{thought:耐心是最好的投资策略。}
{system|系统:长线持有获利丰厚。房产持续升值。}
{narration:但持有也有成本--物业费、维修费、还有资金占用。你开始思考：是继续持有，还是套现做别的？}`,
    choices: [
      { text: "套现，用资金做房地产开发", next: "90s_realestate_dev", effects: { intelligence: 1 }, effectsHint: "智力+1" },
      { text: "继续持有，同时买更多房", next: "90s_realestate_leverage", effects: { boldness: 1 }, effectsHint: "胆识+1" }
    ]
  },

  "90s_realestate_leverage": {
    chapter: "第三章 · 地产风云",
    title: "杠杆",
    text: `{narration:你把已购房产抵押给银行，贷出了一笔款子。然后用这笔钱又买了两套房。}
{narration:这就是杠杆--用借来的钱赚钱。房价涨10%，你的实际收益可能是30%、50%。}
{narration:当然，风险也成倍放大。如果房价下跌，你可能资不抵债。但你拥有未来记忆，你知道中国的房价在未来二十年只会涨不会跌。}
{thought:这是我最大的优势。别人害怕的风险，对我来说根本不是风险。}
{system|系统:使用杠杆扩大投资。收益与风险并存。}
{narration:一年后，你的三套房产总价值超过二十万。你在云岭市的地产圈子里已经小有名气。}`,
    choices: [
      { text: "趁势做房地产开发", next: "90s_realestate_dev", effects: { boldness: 1 }, effectsHint: "胆识+1" }
    ]
  },

  "90s_realestate_dev": {
    chapter: "第四章 · 地产风云",
    title: "开发商",
    text: `{narration:你用炒房赚到的钱，加上银行贷款，拿下了一块地皮。}
{narration:你不是专业人士，但你懂未来--你知道哪种户型会受欢迎，哪个地段会升值，什么配套设施最重要。}
{narration:你雇了一个有经验的施工队，设计了一个超前的方案：小区配套幼儿园、地下车库、花园景观。这在1995年的云岭市简直是天方夜谭。}
{dialogue|施工队长:陈总，地下车库？这多花几十万啊。现在谁家有车？}
{dialogue|你:信我，五年后家家都有车。没有车库的房子，到时候卖不上价。}
{thought:2000年后汽车就开始普及了。现在投入的几十万，到时候能多卖几百万。}
{system|系统:房地产开发项目启动。投资超前设计，差异化竞争。}
{narration:项目从拿地到完工，历时一年半。你的小区叫「未来城」--这个名字在当时显得格外前卫。}`,
    choices: [
      { text: "继续开发，做大做强", next: "90s_ending_real_estate_tycoon", effects: { boldness: 1 }, effectsHint: "胆识+1" },
      { text: "见好就收，转型其他领域", next: "90s_ending_real_estate_retire", effects: { intelligence: 1 }, effectsHint: "智力+1" }
    ]
  },

  // ================ 文化线扩展 ================
  "90s_culture_1": {
    chapter: "第二章 · 文化浪潮",
    title: "录像厅",
    text: `{narration:北边的录像厅门口贴着《英雄本色》的海报，里面传出周润发的经典台词。旁边的卡拉OK厅传来走调的歌声。}
{narration:你买了一张票走进录像厅。里面烟雾缭绕，几十把塑料椅子坐满了人。屏幕上，小马哥叼着牙签，双枪齐发。}
{narration:你环顾四周，看到的全是渴望娱乐的面孔。这个年代，没有手机、没有网络、没有短视频。人们唯一的娱乐就是看电视、看录像、唱歌。}
{thought:娱乐产业在这个年代就是一片荒地。但荒地意味着机会。}
{system|系统:检测到文化娱乐产业机会。市场空白，需求旺盛。}
{narration:录像厅老板是个三十多岁的胖子，姓刘。他正靠在门口收钱，两块钱一张票，一晚上能来四五十人。}
{dialogue|你:刘哥，生意不错啊。}
{dialogue|刘老板:还行吧。就是片源不好搞，翻来覆去就那几部老片子。你要是有好片子，我高价收。}
{thought:片源……我记得这个年代最火的港片和好莱坞大片的上映时间。}`,
    onEnter: (state, engine) => {
      engine.addQuest({ id: "q_90s_culture", name: "文化创业", desc: "在文化娱乐行业找到自己的位置" });
      state.flags['90s_met_liu'] = true;
    },
    choices: [
      { text: "搞片源，做录像带批发", next: "90s_culture_video", effects: { intelligence: 1 }, effectsHint: "智力+1" },
      { text: "开一家自己的录像厅", next: "90s_culture_open_vh", effects: { funds: -300, boldness: 1 }, effectsHint: "花费300元，胆识+1" },
      { text: "做卡拉OK厅，更赚钱", next: "90s_culture_ktv", effects: { funds: -500, charisma: 1 }, effectsHint: "花费500元，魅力+1" },
      { text: "写小说，做内容创作者", next: "90s_culture_write", effects: { intelligence: 1 }, effectsHint: "智力+1" }
    ]
  },

  "90s_culture_video": {
    chapter: "第二章 · 文化浪潮",
    title: "片源生意",
    text: `{narration:你打听到，广州有一些专门做录像带拷贝的地下作坊。最新港片上映后一周内，就能拿到翻录版。}
{narration:你南下广州，找到了一个叫「阿强」的片源商。他家里堆满了录像带，从最新港片到好莱坞大片，应有尽有。}
{dialogue|阿强:靓仔，一盘带子十五块，十盘以上十块。你拿回去卖给录像厅，至少翻两倍。}
{thought:这不就是内容分销吗？我在源头拿货，分销给终端。跟卖电子表是一个道理。}
{narration:你进了二十盘最新的港片录像带，回到云岭市。}
{system|系统:建立片源渠道。准备向各录像厅分销。}
{narration:你带着录像带走访了云岭市和周边县城的十几家录像厅，几乎全部成交。一盘带子赚十五块，二十盘就是三百块。而且这是持续的生意--每周都有新片。}`,
    onEnter: (state, engine) => {
      state.flags['90s_video_channel'] = true;
      state.stats.funds += 300;
    },
    choices: [
      { text: "扩大片源生意，垄断市场", next: "90s_culture_video_expand", effects: { boldness: 1 }, effectsHint: "胆识+1" },
      { text: "用赚到的钱开自己的录像厅", next: "90s_culture_open_vh", effects: { funds: -300 }, effectsHint: "花费300元" },
      { text: "转型做卡拉OK", next: "90s_culture_ktv", effects: { funds: -500 }, effectsHint: "花费500元" }
    ]
  },

  "90s_culture_video_expand": {
    chapter: "第二章 · 文化浪潮",
    title: "片源帝国",
    text: `{narration:你开始系统性地拓展片源生意。不仅从广州进货，还直接联系了几个港片发行商的内地代理。}
{narration:你甚至开始自己做录像带拷贝--买了一台拷贝机，一台母带能复制几十盘。成本降到三块钱一盘。}
{narration:三个月后，你成了云岭市及周边三个县的最大录像带供应商。每周出货一百多盘，净赚两千多块。}
{dialogue|刘老板:小陈，你现在可是咱这行的\"片源大王\"了。哪天带带我，一起做大？}
{thought:片源生意虽然赚钱，但终究是灰色产业。录像带版权迟早会被管。得趁早转型。}
{system|系统:片源生意垄断区域市场。但面临版权风险，需要转型。}`,
    choices: [
      { text: "转型开录像厅连锁", next: "90s_culture_open_vh", effects: { funds: -300 }, effectsHint: "花费300元" },
      { text: "转型开卡拉OK", next: "90s_culture_ktv", effects: { funds: -500 }, effectsHint: "花费500元" },
      { text: "趁赚钱赶紧转做出版", next: "90s_culture_write", effects: { intelligence: 1 }, effectsHint: "智力+1" }
    ]
  },

  "90s_culture_open_vh": {
    chapter: "第三章 · 光影梦",
    title: "自己的录像厅",
    text: `{narration:你在市中心租了一间一百平米的门面，买了二手投影设备和五十把椅子，简单装修了一下。}
{narration:你的录像厅跟别人的不一样--椅子是软包的，有空调（二手的），还卖汽水和瓜子。}
{dialogue|你:各位，今天放映的是最新港片《黄飞鸿之三：狮王争霸》，李连杰主演！两块钱一张票，送一杯汽水！}
{narration:第一天就爆满。你的录像厅很快成了年轻人的聚集地。每天三场，场场满座。}
{thought:比起卖片源，自己开店才是王道。内容+场地=双重收益。}
{system|系统:录像厅开业。日均利润约60元。}
{narration:但你心里清楚，录像厅只是起点。真正的机会在于打造一个综合性的娱乐品牌。}`,
    choices: [
      { text: "开设录像厅连锁", next: "90s_culture_chain", effects: { boldness: 1 }, effectsHint: "胆识+1" },
      { text: "在旁边再开个卡拉OK，做综合体", next: "90s_culture_ktv", effects: { funds: -500, charisma: 1 }, effectsHint: "花费500元，魅力+1" },
      { text: "转型做出版，写小说", next: "90s_culture_write", effects: { intelligence: 1 }, effectsHint: "智力+1" }
    ]
  },

  "90s_culture_ktv": {
    chapter: "第三章 · 光影梦",
    title: "卡拉OK",
    text: `{narration:卡拉OK在这个年代刚刚兴起，是社交的顶级场所。一台点歌机、几个麦克风、一间包厢，就能让人掏钱。}
{narration:你租了三间门面，打通后改造成四个包厢。买了点歌设备、音响、沙发。总投入两千多块。}
{narration:开业当天，你请了几个朋友来捧场。走调的歌声响彻整条街，但每个人都玩得很开心。}
{dialogue|顾客:老板，包厢多少钱一小时？}
{dialogue|你:小包二十，大包三十。唱歌免费，酒水另算。}
{narration:第一个月，你的卡拉OK厅就回本了一半。这个利润率比卖电子表高太多了。}
{thought:娱乐消费的利润率是实体商品的好几倍。而且需求只会增长不会减少。}
{system|系统:卡拉OK厅开业。月利润约1500元。}
{narration:你开始思考：是继续做KTV，还是往更大的娱乐产业扩张？}`,
    choices: [
      { text: "扩大KTV规模，开连锁", next: "90s_culture_chain", effects: { boldness: 1 }, effectsHint: "胆识+1" },
      { text: "做综合娱乐：KTV+录像厅+餐饮", next: "90s_culture_complex", effects: { intelligence: 1, funds: -1000 }, effectsHint: "智力+1，投入1000元", require: { boldness: 7 } },
      { text: "同时发展内容创作，写小说", next: "90s_culture_write", effects: { intelligence: 1 }, effectsHint: "智力+1" }
    ]
  },

  "90s_culture_chain": {
    chapter: "第三章 · 光影梦",
    title: "连锁",
    text: `{narration:你的第一家店成功了，你开始复制这个模式。}
{narration:半年内，你在云岭市开了三家KTV/录像厅连锁店。统一品牌、统一采购、统一管理。}
{narration:你甚至开始涉足周边县城的市场。那里的娱乐设施更匮乏，竞争更小，利润率更高。}
{dialogue|店长:陈总，咱们要不要做个会员卡？充值送优惠，锁定老客户。}
{dialogue|你:好主意！做。}
{thought:会员卡、充值优惠……这些后世的营销手段，放在这个年代就是降维打击。}
{system|系统:连锁经营初具规模。品牌效应开始显现。}
{narration:你的连锁品牌叫「欢乐时光」，在云岭市已经小有名气。但你意识到，单一的娱乐形式天花板有限。}`,
    choices: [
      { text: "打造综合娱乐综合体", next: "90s_culture_complex", effects: { boldness: 1 }, effectsHint: "胆识+1" },
      { text: "卖出连锁，转型做内容出版", next: "90s_culture_write", effects: { funds: 5000, intelligence: 1 }, effectsHint: "资金+5000，智力+1" }
    ]
  },

  "90s_culture_complex": {
    chapter: "第四章 · 走向世界",
    title: "综合体",
    text: `{narration:你决定打造一个综合娱乐体--集KTV、录像厅、台球室、餐饮于一体的娱乐中心。}
{narration:你找到了一个绝佳的位置--一栋闲置的三层楼。一楼餐饮，二楼KTV和台球，三楼录像厅和游戏厅。}
{narration:总投入三万多块，几乎掏空了你的积蓄。但你相信，综合体的吸引力远大于单一业态。}
{dialogue|你:吃喝玩乐一站搞定。年轻人周末不用到处跑，来我这儿全搞定。}
{narration:开业当天，盛况空前。整栋楼挤满了人，从一楼排到三楼。你站在门口看着这一切，心里充满了成就感。}
{system|系统:综合娱乐体开业。预计月利润5000元以上。}
{thought:从北边那间录像厅开始，到今天的三层综合体，这条路走了不到两年。}
{narration:你的「欢乐时光」娱乐中心成了云岭市年轻人的地标。但你心里清楚，这还不是终点。}`,
    choices: [
      { text: "扩张到其他城市，打造连锁品牌", next: "90s_ending_entertainment_empire", effects: { boldness: 1 }, effectsHint: "胆识+1" },
      { text: "稳扎稳打，深耕本地市场", next: "90s_ending_ktv_chain", effects: { intelligence: 1 }, effectsHint: "智力+1" }
    ]
  },

  "90s_culture_write": {
    chapter: "第三章 · 光影梦",
    title: "执笔",
    text: `{narration:夜深了，你坐在台灯下，面前是一叠稿纸和一支钢笔。}
{narration:你决定写小说。你拥有未来二十年的记忆--知道哪些题材会火，哪些故事能打动人心。这是任何作家都不曾拥有的优势。}
{thought:写什么好呢？}
{narration:你想到了一个题材：一个现代人穿越回过去，利用未来知识逆袭人生。这个故事你有切身体会，写起来得心应手。}
{narration:你每天白天做生意，晚上写作。一个月后，十万字的小说完成了。你给它起名叫《逆流》。}
{system|系统:完成第一部小说。准备投稿。}
{dialogue|你:去哪家出版社好呢？}
{narration:你查了地址，把稿子寄给了三家出版社。然后就是漫长的等待。}`,
    choices: [
      { text: "等待出版社回复", next: "90s_culture_publish", effects: { intelligence: 1 }, effectsHint: "智力+1" },
      { text: "等不及了，自费出版", next: "90s_culture_self_pub", effects: { funds: -2000, boldness: 1 }, effectsHint: "花费2000元，胆识+1" }
    ]
  },

  "90s_culture_publish": {
    chapter: "第三章 · 光影梦",
    title: "投稿",
    text: `{narration:两个月后，你收到了一家出版社的回信。编辑说你的小说「题材新颖，文笔流畅」，决定出版。}
{dialogue|编辑:陈默同志，你的稿子我们看过了，很不错。版税8%，首印五千册。如果卖得好，可以加印。}
{narration:八的版税，五千册，定价六块八。算下来你能拿到两千七百块。虽然不算多，但这只是开始。}
{thought:五千册只是试水。我知道这本书的题材将来会大火。}
{narration:三个月后，《逆流》正式出版。你拿到第一批样书，翻看着印着自己笔名的封面，百感交集。}
{system|系统:小说出版！获得作家身份。名望提升。}
{narration:出乎你意料的是，《逆流》上市后反响极好。穿越题材在这个年代前所未见，读者被深深吸引。首印五千册两周售罄，出版社紧急加印。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 3000;
      state.stats.reputation += 5;
    },
    choices: [
      { text: "趁热打铁，写续集", next: "90s_culture_sequel", effects: { intelligence: 1 }, effectsHint: "智力+1" },
      { text: "联系影视改编", next: "90s_culture_film", effects: { charisma: 1 }, effectsHint: "魅力+1" },
      { text: "创办自己的出版公司", next: "90s_culture_company", effects: { boldness: 1, funds: -5000 }, effectsHint: "胆识+1，投入5000元" }
    ]
  },

  "90s_culture_self_pub": {
    chapter: "第三章 · 光影梦",
    title: "自费出版",
    text: `{narration:你等不及出版社的回复，决定自费出版。你找了一家印刷厂，花两千块印了三千册。}
{narration:你把书拉到批发市场、书摊、学校门口，自己叫卖。}
{dialogue|你:穿越小说！一个人回到过去，逆袭人生！六块八一册！}
{narration:前两周销量一般，你有些焦虑。但第三周，一个中学老师买了你的书，看完后在班上推荐给了学生。口碑效应开始显现。}
{narration:一个月后，三千册全部售完。你净赚了一万多块。比出版社的版税高了四倍。}
{thought:自费出版虽然风险大，但利润也大。而且我自己控制发行节奏。}
{system|系统:自费出版成功！利润丰厚，但需要自己承担风险。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 8000;
      state.stats.reputation += 3;
      state.flags['90s_self_pub'] = true;
    },
    choices: [
      { text: "写续集，扩大影响力", next: "90s_culture_sequel" },
      { text: "联系影视改编", next: "90s_culture_film" },
      { text: "创办出版公司，自己做出版商", next: "90s_culture_company", effects: { boldness: 1, funds: -5000 }, effectsHint: "胆识+1，投入5000元" }
    ]
  },

  "90s_culture_sequel": {
    chapter: "第四章 · 走向世界",
    title: "续集",
    text: `{narration:你趁热打铁，写了《逆流》的续集《逆流2：风云再起》。}
{narration:续集比第一部更加成熟，你加入了更多商战和情感元素。读者反馈极好，销量甚至超过了第一部。}
{narration:你的「逆流」系列成了现象级畅销书。两年内，系列出了五本，总销量超过五十万册。}
{thought:写小说的成本几乎为零，利润却远超实体生意。这就是内容产业的力量。}
{system|系统:「逆流」系列大获成功。你成了知名作家。}
{narration:多家影视公司找上门来，想要改编你的小说。你面临着重要选择。}`,
    choices: [
      { text: "接受影视改编，扩大IP影响力", next: "90s_ending_bestseller_author", effects: { charisma: 1, funds: 5000 }, effectsHint: "魅力+1，资金+5000" },
      { text: "拒绝改编，坚持纯文学创作", next: "90s_ending_pure_writer", effects: { intelligence: 1 }, effectsHint: "智力+1" },
      { text: "自己做影视改编，掌控全产业链", next: "90s_culture_company", effects: { boldness: 1 }, effectsHint: "胆识+1" }
    ]
  },

  "90s_culture_film": {
    chapter: "第四章 · 走向世界",
    title: "影视改编",
    text: `{narration:一家省电视台找到你，想把《逆流》改编成电视剧。}
{dialogue|制片方:陈老师，我们想用五万块买断您的改编权。}
{thought:五万块在这个年代不算少。但我知道，如果我自己参与制作，收益至少翻十倍。}
{narration:你面临一个选择：快速变现，还是深度参与？}
{system|系统:影视改编机会出现。面临版权变现方式选择。}`,
    choices: [
      { text: "五万块卖改编权，快速变现", next: "90s_ending_bestseller_author", effects: { funds: 5000 }, effectsHint: "资金+5000" },
      { text: "保留改编权，自己成立文化公司", next: "90s_culture_company", effects: { boldness: 1 }, effectsHint: "胆识+1" }
    ]
  },

  "90s_culture_company": {
    chapter: "第四章 · 走向世界",
    title: "文化公司",
    text: `{narration:你成立了一家文化公司--「逆流文化传媒」。业务涵盖出版、影视、演艺经纪。}
{narration:你不仅写自己的书，还签约了一批有潜力的作者。你的未来记忆让你能精准判断哪些题材会火、哪些作品有商业价值。}
{narration:在影视方面，你投资了几部后来大卖的电影。你知道哪些导演会出名、哪些演员有潜力、哪些故事能打动观众。}
{dialogue|员工:陈总，我们投资的《岁月如歌》首周票房突破了五百万！}
{dialogue|你:这才刚开始。下一步，我们要做自己的发行渠道。}
{thought:内容+渠道+品牌=文化帝国。}
{system|系统:文化公司运营良好。业务覆盖出版、影视、经纪。}
{narration:到了2000年，你的公司已经成为省内最大的民营文化企业，年营业额超过两千万。}`,
    choices: [
      { text: "扩张全国，打造文化帝国", next: "90s_ending_culture_mogul", effects: { boldness: 1 }, effectsHint: "胆识+1" },
      { text: "深耕本地，做精做深", next: "90s_ending_bestseller_author", effects: { intelligence: 1 }, effectsHint: "智力+1" }
    ]
  },

  // ================ 新增结局 ================
  "90s_ending_real_estate_tycoon": {
    isEnding: true,
    endingRank: "legendary",
    endingTitle: "地产大亨",
    endingEra: "90s",
    chapter: "终章",
    title: "地产大亨",
    text: `{narration:你的「未来城」项目大获成功。超前的设计理念--地下车库、花园景观、配套幼儿园--让购房者趋之若鹜。}
{narration:开盘当天，一百二十套房两小时售罄。你的投入翻了四倍。}
{narration:尝到甜头后，你开始系统性地拿地、开发。你的每个项目都领先于时代--别人还在建筒子楼的时候，你已经在做花园小区；别人刚开始做花园小区的时候，你已经在做商业综合体。}
{narration:到了2005年，你的地产公司已经是云岭市最大的开发商，年营业额超过五亿。你被当地人称为「城市建造者」。}
{system|系统:最终评价--传奇。宿主凭借对未来趋势的精准判断，在房地产黄金年代建立了商业帝国。}
{thought:这条路走对了。但我知道，地产的红利终有一天会结束。下一个风口……是互联网。}
{narration:你站在自己开发的最高楼顶层，俯瞰着整个城市。天际线上，好几栋楼都是你建的。}`,
    onEnter: (state, engine) => {
      engine.unlockAchievement({ id: "90s_realestate", name: "城市建造者", desc: "在90年代成为地产大亨" });
    }
  },

  "90s_ending_real_estate_retire": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "逍遥房东",
    endingEra: "90s",
    chapter: "终章",
    title: "逍遥房东",
    text: `{narration:你没有继续扩张，而是把手里的房产全部出租。}
{narration:十套商铺、二十套住宅，每月租金收入超过两万块。在那个年代，这是天文数字。}
{narration:你每天的生活就是收收租、喝喝茶、溜溜鸟。偶尔跟老朋友打打牌，日子过得逍遥自在。}
{dialogue|朋友:老陈，你这么多房子，怎么不再投点项目？多赚点？}
{dialogue|你:赚多少才算够？我现在这样挺好的。}
{system|系统:最终评价--辉煌。宿主选择了知足常乐的人生，用房产租金实现了财务自由。}
{thought:别人在商场上厮杀，我在茶馆里品茶。这就是穿越者的从容。}
{narration:你靠在躺椅上，晒着太阳，眯起了眼睛。}`
  }
});
