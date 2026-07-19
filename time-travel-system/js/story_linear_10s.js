// ============================================================
//  逆流 · 穿越逆袭系统 - 2010年代线性主线剧情
//  灵感来源：重生之APP大亨、重生之移动互联网、逆流纯真年代
// ============================================================

registerNodes({

  // ========== 第一幕：觉醒 (2010-2011) ==========

  "10s_arrival": {
    chapter: "第一幕 · 觉醒",
    title: "2010年的风",
    text: `{narration:你睁开眼，阳光从泛黄的窗帘缝隙里挤进来，照在一张吱呀作响的单人床上。}
{narration:手机闹钟响了--不是你熟悉的智能手机，而是一台诺基亚N73。屏幕上的日期赫然写着：2010年6月15日。}
{narration:你猛地坐起来。记忆像潮水一样涌入脑海--你穿越了。你回到了2010年，回到了你大学毕业刚来江城打工的那一年。}
{thought:2010年……iPhone 4刚刚发布，Android还在2.2版本，微信还没诞生，微博才刚火起来，移动互联网的大幕刚刚拉开……}
{narration:你租住在江城老城区一间不到十平米的出租屋里，月租三百块。你在一家小型软件公司做程序员，月薪三千五。}
{system|系统:检测到宿主意识激活。逆流系统启动中……}
{system|系统:宿主你好。你已穿越至2010年。本系统将辅助你在这个时代逆袭改命。系统提示：2010-2019年将是移动互联网的黄金十年。}
{dialogue|你（自言自语）:十年……整整十年。我知道接下来会发生什么。微信、美团、滴滴、抖音、AI……每一个都是万亿级的机会。}
{narration:你走到窗前，推开窗户。楼下的街道上，自行车铃声此起彼伏，街边小贩的吆喝声混着早点铺的油烟味飘了上来。这是2010年的中国，充满生机，也充满蛮荒。}
{thought:我不能再像上辈子那样浑浑噩噩了。这一次，我要抓住每一个机会。}
{system|系统:建议宿主先评估自身资源，制定穿越后的第一个行动计划。}
{narration:你盘点了一下自己的处境：银行卡里有一万二千块存款，一台旧笔记本电脑，以及脑子里未来十年的记忆。}
{narration:你深吸一口气，做出了穿越后的第一个决定。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 12000;
      state.stats.intelligence = 6;
      state.stats.charisma = 5;
      state.stats.boldness = 5;
      state.stats.connections = 2;
      state.flags.era = "10s";
      state.flags.linearPath = true;
    },
    choices: [
      { text: "辞职！全力以赴做自己的事", next: "10s_lin_quit", effects: { boldness: 2 }, effectsHint: "勇气+2" },
      { text: "先不辞职，业余时间搞副业", next: "10s_lin_sidejob", effects: { intelligence: 1 }, effectsHint: "智力+1" },
      { text: "先花时间研究市场，磨刀不误砍柴工", next: "10s_lin_research", effects: { intelligence: 2 }, effectsHint: "智力+2" }
    ]
  },

  "10s_lin_quit": {
    chapter: "第一幕 · 觉醒",
    title: "破釜沉舟",
    text: `{narration:你走进公司，把辞职信放在了老板桌上。老板是个四十多岁的中年人，姓周，做外包软件生意，对你不错。}
{dialogue|周老板:小林，你疯啦？现在工作多难找你不知道？你一个月三千五，多少人羡慕都来不及。}
{dialogue|你:周哥，谢谢你这两年的照顾。但我有自己的事要做。}
{dialogue|周老板:什么事？}
{dialogue|你:做手机APP。}
{dialogue|周老板:……手机APP？那玩意儿能赚钱？}
{narration:你没有多解释。2010年的人很难理解，一个手机上的小程序怎么能值几十亿。但你知道，再过两年，每个人的口袋里都会有一台智能手机。}
{thought:上辈子我就是太安于现状了，在周哥手下打了五年工，错过了移动互联网最好的窗口期。这一次，绝不重蹈覆辙。}
{narration:辞职后，你有了充足的时间，但也有了生存压力。你的一万二千块存款，在江城最多撑半年。}
{system|系统:宿主已辞职。资金压力增加，但时间充裕。建议尽快产出第一笔收入。}
{narration:你回到出租屋，打开那台旧笔记本电脑，开始规划你的第一个项目。}`,
    onEnter: (state, engine) => {
      state.flags.quitJob = true;
      state.stats.reputation += 2;
    },
    choices: [
      { text: "做一个手机工具类APP", next: "10s_lin_firstapp", effects: { intelligence: 1 } },
      { text: "做一个手机游戏", next: "10s_lin_firstapp", effects: { boldness: 1 } },
      { text: "先做外包接活，攒钱再做自己的产品", next: "10s_lin_freelance", effects: { intelligence: 1, charisma: 1 } }
    ]
  },

  "10s_lin_sidejob": {
    chapter: "第一幕 · 觉醒",
    title: "两条腿走路",
    text: `{narration:你决定不急着辞职。白天上班赚工资，晚上和周末搞自己的项目。这是最稳妥的方式，虽然慢一些。}
{narration:你的日常工作是写企业软件的外包代码，枯燥但稳定。晚上回到出租屋，你就开始研究移动开发。}
{time:2010年7月-9月}
{narration:你花了三个月时间，自学了iOS和Android开发。那时候的学习资源远没有后来丰富，你主要靠看官方文档和Stack Overflow。}
{thought:好在我本来就是程序员，底子在。学移动开发不算太难。}
{narration:白天上班，晚上写代码，一天只睡五个小时。你的同事觉得你最近眼圈越来越重，但没人知道你在做什么。}
{system|系统:宿主选择稳健路线。收入稳定，但发展速度较慢。建议在业余时间尽快完成第一个产品。}
{narration:三个月后，你基本掌握了移动开发的技术栈。你开始构思自己的第一个APP。}`,
    onEnter: (state, engine) => {
      state.flags.sideJob = true;
      state.stats.funds += 10000;
    },
    choices: [
      { text: "做一个手机工具类APP", next: "10s_lin_firstapp", effects: { intelligence: 1 } },
      { text: "做一个手机游戏", next: "10s_lin_firstapp", effects: { boldness: 1 } },
      { text: "做一个本地生活服务APP", next: "10s_lin_firstapp", effects: { charisma: 1 } }
    ]
  },

  "10s_lin_research": {
    chapter: "第一幕 · 觉醒",
    title: "谋定后动",
    text: `{narration:你决定先不急着动手，而是花时间深入研究市场。你知道，方向比努力更重要。}
{narration:你每天泡在图书馆和网吧，研究移动互联网的行业报告、技术趋势和成功案例。你把未来十年会爆发的产品和公司全部列了出来。}
{thought:微信——2011年1月上线，腾讯的战略级产品。}
{thought:美团——2010年3月成立，团购起家，后来做成本地生活巨头。}
{thought:今日头条——2012年成立，推荐算法改变内容分发。}
{thought:滴滴——2012年成立，出行领域独角兽。}
{thought:抖音——2016年上线，短视频之王。}
{narration:你把这些信息整理成一份详细的"市场分析报告"，虽然只有你自己能看懂。}
{time:2010年7月-10月}
{narration:三个月的研究让你对整个行业有了清晰的认识。你知道哪些赛道有前途，哪些是死胡同。}
{system|系统:宿主完成市场研究。智力大幅提升。系统提示：研究中发现了多个未被满足的市场需求。}
{narration:你的研究给你带来了一个重要发现：2010年的应用商店里，优质工具类APP极度稀缺。大部分APP都是粗制滥造的，用户体验极差。}
{thought:这是一个窗口期。如果我能在巨头入场之前，做一个用户体验出色的工具APP，先积累用户……}
{narration:你终于决定动手了。但这时候你遇到了一个问题：你一个人做不了所有的事。你需要帮手。}`,
    onEnter: (state, engine) => {
      state.stats.intelligence += 3;
      state.flags.marketResearch = true;
    },
    choices: [
      { text: "找一个技术合伙人", next: "10s_lin_partner", require: { charisma: 5 }, effects: { charisma: 1 } },
      { text: "自己单干，先做MVP", next: "10s_lin_firstapp", effects: { intelligence: 1, boldness: 1 } },
      { text: "先做外包攒钱，同时找合伙人", next: "10s_lin_freelance", effects: { intelligence: 1, charisma: 1 } }
    ]
  },

  "10s_lin_freelance": {
    chapter: "第一幕 · 觉醒",
    title: "外包起家",
    text: `{narration:你决定先接外包活，一边赚钱一边寻找机会。}
{narration:你在各大外包平台上注册了账号，接手机APP开发的项目。2010年懂移动开发的人很少，你的报价虽然不低，但订单还是源源不断。}
{time:2010年下半年}
{narration:半年下来，你接了十几个外包项目，攒了将近八万块钱。更重要的是，通过这些项目，你积累了丰富的移动开发经验。}
{narration:你还认识了不少客户和同行。其中一个叫赵磊的客户，是一家传统企业的老板，想做一个企业APP。他对你的技术能力很欣赏，后来成了你的第一个天使投资人。}
{dialogue|赵磊:小林，你的技术没话说。但你不能一辈子接外包吧？有没有想过自己做产品？}
{dialogue|你:赵哥，我正有此意。只是缺资金。}
{dialogue|赵磊:多少钱？我投你。}
{narration:你没想到，一个外包客户会成为你的第一个投资人。你意识到，人脉就是这样积累的--你认真对待每一个项目，每一个客户，机会自然就来了。}
{system|系统:外包积累完成。资金充裕，人脉初建。建议宿主尽快启动自有产品。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 80000;
      state.stats.connections += 3;
      state.flags.metZhaoLei = true;
    },
    choices: [
      { text: "做一个手机工具类APP", next: "10s_lin_firstapp", effects: { intelligence: 1 } },
      { text: "做一个手机游戏", next: "10s_lin_firstapp", effects: { boldness: 1 } },
      { text: "做一个本地生活服务APP", next: "10s_lin_firstapp", effects: { charisma: 1 } }
    ]
  },

  "10s_lin_partner": {
    chapter: "第一幕 · 觉醒",
    title: "遇见伙伴",
    text: `{narration:你开始在技术社区里寻找合伙人。你在V2EX和博客园发了帖子，标题是"寻找移动开发合伙人，一起做改变世界的产品"。}
{narration:帖子发出去一周，收到了二十多条私信。大部分都是水平一般的求职者，但有一个人的留言引起了你的注意。}
{dialogue|私信:你好，我叫陈浩，华中科大计算机硕士，在华为干了两年。一直想做移动产品但没找到合适的人。你的想法我很感兴趣，能聊聊吗？}
{narration:你约陈浩在咖啡馆见面。他比你大两岁，戴着眼镜，说话慢条斯理但逻辑清晰。你们聊了整整四个小时，从技术聊到产品，从市场聊到理想。}
{dialogue|陈浩:我觉得移动互联网会改变一切。现在入场，就像2000年做网站一样，遍地是机会。}
{dialogue|你:不只是改变，是一场革命。我研究过，未来五年，手机APP的市场规模会增长一百倍。}
{dialogue|陈浩:那你打算做什么方向？}
{narration:你把自己的想法告诉了陈浩。他没有立即表态，而是回去想了一天。第二天，他给你发了消息：}
{dialogue|陈浩（微信）:我想好了。我辞职，跟你干。}
{narration:陈浩的加入让你的实力大增。他擅长后端和架构，你擅长前端和产品。你们互补性极强。}
{system|系统:技术合伙人加入！团队实力大幅提升。开发速度提高一倍。}
{thought:有了陈浩，我可以专注于产品和前端，他负责后端和架构。我们一个人干三个月的活，现在一个半月就能搞定。}`,
    onEnter: (state, engine) => {
      state.stats.connections += 3;
      state.stats.intelligence += 1;
      state.flags.metChenHao = true;
    },
    choices: [
      { text: "做一个手机工具类APP", next: "10s_lin_firstapp", effects: { intelligence: 1 } },
      { text: "做一个手机游戏", next: "10s_lin_firstapp", effects: { boldness: 1 } },
      { text: "做一个本地生活服务APP", next: "10s_lin_firstapp", effects: { charisma: 1 } }
    ]
  },

  "10s_lin_firstapp": {
    chapter: "第二幕 · 起航",
    title: "第一个产品",
    text: `{narration:你正式开始开发你的第一个APP。}
{narration:经过反复思考，你决定做一个"手机清理大师"--清理手机垃圾、加速手机、管理存储空间。这个需求在2010年非常普遍：智能手机刚普及，用户的手机经常卡顿，但市面上没有一个好用的清理工具。}
{thought:我知道这个方向是对的。上辈子，猎豹清理大师就是靠这个产品做到了全球数亿用户，最终上市。}
{narration:你和你的伙伴日以继夜地开发。你负责前端UI和交互，把每一个按钮、每一个动画都打磨到极致。}
{time:2010年11月-2011年2月}
{narration:经过四个月的开发，你的APP终于上线了。你在App Store和各大安卓市场同步发布。}
{system|系统:第一个产品"清理大师"正式上线！}
{narration:上线第一天，下载量只有37个。第二天，52个。第三天，81个。你每天刷新后台数据，心情像过山车一样起伏。}
{dialogue|你:别急。好产品需要时间传播。我们去各大论坛和社区做推广。}
{time:2011年3月}
{narration:你在机锋论坛、安卓论坛、威锋网等社区发了推广帖。你写的帖子不是硬广告，而是教用户如何解决手机卡顿问题，然后自然地推荐你的APP。}
{narration:这种"软推广"策略奏效了。一个月内，你的日下载量从几十涨到了上千。用户好评率高达95%。}
{system|系统:产品获得早期用户认可。日下载量突破1000。}
{narration:你兴奋地看着不断增长的数据，但你知道，真正的挑战才刚刚开始。}`,
    onEnter: (state, engine) => {
      state.stats.intelligence += 2;
      state.stats.reputation += 3;
      engine.state.systemPoints += 100;
      state.flags.firstAppLaunched = true;
    },
    choices: [
      { text: "继续优化产品，靠口碑自然增长", next: "10s_lin_growth", effects: { intelligence: 1 } },
      { text: "花钱买量，快速扩大用户规模", next: "10s_lin_growth", require: { funds: 50000 }, effects: { funds: -30000, boldness: 1 } },
      { text: "联系科技媒体，做PR推广", next: "10s_lin_growth", require: { charisma: 6 }, effects: { charisma: 1, reputation: 2 } }
    ]
  },

  "10s_lin_growth": {
    chapter: "第二幕 · 起航",
    title: "用户增长",
    text: `{narration:你的APP用户量稳步增长。到2011年中，月活用户突破了十万。}
{narration:但你面临一个现实问题：APP是免费的，你还没有赚钱。服务器费用、开发成本都在烧钱。你需要找到商业模式。}
{time:2011年下半年}
{narration:你尝试了几种变现方式：}
{narration:第一，广告。你在APP里加入了一个小小的广告位，每天能带来几百块收入。但用户体验受影响，有些用户抱怨。}
{narration:第二，付费高级版。你做了一个Pro版本，解锁更多功能，定价6元。转化率大约3%，每月能带来几千块收入。}
{narration:第三，企业定制。你帮一些企业做定制版的清理工具，每单几万块。这个最赚钱，但不稳定。}
{thought:靠广告和付费版，每月能有一万多收入。勉强覆盖成本，但谈不上赚钱。我需要更大的用户量才能实现规模化盈利。}
{narration:这时候，一个意想不到的机会来了。一家叫"创新工场"的投资机构联系了你。}
{dialogue|投资人（电话）:你好，我是创新工场的投资经理张鹏。我们在应用商店里看到了你们的清理大师，数据很不错。有兴趣聊聊吗？}
{narration:你意识到，融资的机会来了。但融资意味着要出让股权，引入外部力量。你需要认真考虑。}
{system|系统:投资机构主动接触！融资窗口打开。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 50000;
      state.stats.reputation += 5;
      engine.state.systemPoints += 150;
    },
    choices: [
      { text: "接受融资，加速发展", next: "10s_lin_funding", require: { charisma: 6 }, effects: { charisma: 2 } },
      { text: "拒绝融资，保持独立，慢慢做", next: "10s_lin_bootstrap", effects: { boldness: 1 } },
      { text: "先聊聊看，不急着做决定", next: "10s_lin_funding", effects: { intelligence: 1 } }
    ]
  },

  // ========== 第二幕后半：融资与扩张 ==========

  "10s_lin_funding": {
    chapter: "第二幕 · 起航",
    title: "第一笔融资",
    text: `{narration:你和创新工场的投资经理张鹏约在了一家咖啡馆见面。}
{narration:张鹏三十出头，戴着眼镜头头是道。他详细询问了你的产品数据、用户画像、变现模式和发展计划。}
{dialogue|张鹏:你的产品方向我认可。手机清理是刚需，而且你的用户留存率做得不错。但我想知道，你的护城河在哪里？大公司如果做同样的产品，你怎么办？}
{dialogue|你:技术壁垒是一方面，但更重要的是先发优势和用户习惯。在大公司入场之前，我已经积累了十万用户和良好的口碑。等他们反应过来，我已经建立了用户粘性。而且，我计划扩展产品线，不局限于清理工具。}
{dialogue|张鹏:扩展到什么方向？}
{dialogue|你:安全、省电、文件管理……做一个手机工具矩阵。未来还可以做海外市场。}
{narration:你的回答让张鹏很满意。经过两轮面谈，创新工场决定投资你两百万，占股15%。}
{time:2011年底}
{narration:拿到融资后，你立刻扩充团队。你招了三个开发、一个设计师和一个运营。团队从两三个人变成了七八个人。}
{system|系统:天使轮融资完成！获得200万投资，出让15%股权。团队扩充至8人。}
{narration:你在江城的一个创业园区租了一间办公室，正式成立了公司。你给公司取名叫"逆流科技"--逆流而上，不随波逐流。}
{thought:两百万够烧一年半。我必须在一年半内把用户做到百万级，才能拿下一轮融资。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 1500000;
      state.stats.connections += 5;
      state.stats.reputation += 8;
      state.flags.gotFunding = true;
      state.flags.companyName = "逆流科技";
    },
    choices: [
      { text: "快速扩张，用钱砸用户量", next: "10s_lin_scale", effects: { funds: -500000, boldness: 2 } },
      { text: "稳健发展，优化产品再扩张", next: "10s_lin_scale", effects: { intelligence: 2 } },
      { text: "同时开拓海外市场", next: "10s_lin_overseas", require: { intelligence: 8 }, effects: { intelligence: 1, boldness: 2 } }
    ]
  },

  "10s_lin_bootstrap": {
    chapter: "第二幕 · 起航",
    title: "独立前行",
    text: `{narration:你拒绝了融资。你觉得公司还太小，过早融资会稀释太多股权，而且投资人的压力可能让你偏离产品本质。}
{dialogue|你:谢谢张经理的认可，但现在还不是时候。我想先把产品做到极致，再谈融资。}
{dialogue|张鹏:我理解。不过创业窗口期很短，别错过时机。随时欢迎再来聊。}
{narration:没有融资的钱，你只能靠自己的收入慢慢发展。好在你通过广告、付费版和企业定制，每月有一万多的收入，勉强能维持运转。}
{time:2012年}
{narration:这一年，你把全部精力放在了产品上。你不断优化清理算法，提升用户体验，增加新功能。你的APP在用户口碑中越来越好。}
{narration:到2012年底，你的月活用户突破了五十万。虽然没有融资的助推，增长慢了一些，但你的产品质量在同类中排名第一。}
{system|系统:宿主选择独立发展。增长较慢，但产品质量卓越，用户忠诚度高。}
{thought:慢就是快。上辈子看过太多拿了融资却迷失方向的公司。我要做的是好产品，不是好故事。}
{narration:但你也意识到，仅靠自己一个人的力量，发展速度终究有限。你需要做出改变。}`,
    onEnter: (state, engine) => {
      state.stats.intelligence += 3;
      state.stats.boldness += 2;
      state.flags.bootstrapped = true;
    },
    choices: [
      { text: "现在融资也不晚，去找投资", next: "10s_lin_funding2", require: { charisma: 6 }, effects: { charisma: 1 } },
      { text: "继续独立发展，靠收入扩张", next: "10s_lin_scale", effects: { intelligence: 1, boldness: 1 } },
      { text: "做付费工具矩阵，走高客单价路线", next: "10s_lin_scale", require: { intelligence: 8 }, effects: { intelligence: 2 } }
    ]
  },

  "10s_lin_funding2": {
    chapter: "第二幕 · 起航",
    title: "迟来的融资",
    text: `{narration:2012年底，你的月活用户达到五十万，产品质量在业内有口皆碑。这时候融资，你的估值会高得多。}
{narration:你主动联系了之前创新工场的张鹏。他听说你的数据后非常兴奋。}
{dialogue|张鹏:一年前你拒绝我的时候，我心里还有点遗憾。现在看来，你的判断是对的。五十万月活，产品质量第一，这个估值可以翻好几倍。}
{narration:这一次，你拿到了更好的条件：五百万投资，占股10%。估值五千万，是一年前的三倍。}
{system|系统:A轮融资完成！获得500万投资，出让10%股权。}
{narration:有了资金，你终于可以大展拳脚了。你搬进了更大的办公室，团队扩充到二十人。你开始规划产品矩阵和海外市场。}
{thought:晚一年融资，多拿了三倍估值，少出让5%股权。这就是耐心和产品力的回报。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 4000000;
      state.stats.connections += 5;
      state.stats.reputation += 10;
      state.flags.gotFunding = true;
      state.flags.companyName = "逆流科技";
    },
    choices: [
      { text: "快速扩张，抢占市场", next: "10s_lin_scale", effects: { funds: -1000000, boldness: 2 } },
      { text: "同时开拓海外市场", next: "10s_lin_overseas", require: { intelligence: 8 }, effects: { intelligence: 1, boldness: 2 } },
      { text: "做产品矩阵，多线并进", next: "10s_lin_scale", effects: { intelligence: 2 } }
    ]
  },

  "10s_lin_overseas": {
    chapter: "第二幕 · 起航",
    title: "出海",
    text: `{narration:你决定开拓海外市场。这个决定在当时看来非常超前--2012年，大多数中国APP开发者还在国内市场厮杀，出海还是一个新鲜概念。}
{thought:我知道，未来几年中国APP出海会成为一股巨大的浪潮。猎豹、UC、茄子快传……都是靠海外市场做到数亿用户的。我要抢占先机。}
{narration:你把APP做成了多语言版本，率先在Google Play上线。你的目标市场是东南亚和印度--这些地方的智能手机正在快速普及，但本地APP极度匮乏。}
{time:2012-2013年}
{narration:你的海外策略奏效了。在东南亚和印度市场，你的APP几乎没有竞争对手。凭借着优秀的用户体验和精准的ASO（应用商店优化），你的APP在这些市场迅速登顶工具榜。}
{system|系统:海外市场开拓成功！东南亚和印度市场日下载量突破5万。}
{narration:到2013年中，你的APP全球月活用户突破三百万，其中海外用户占了一半以上。你的广告收入也水涨船高，月收入超过了二十万。}
{dialogue|你:海外市场的获客成本只有国内的十分之一，但用户价值差不多。这笔账太划算了。}
{narration:你的出海成绩引起了投资圈的关注。多家VC主动找上门来，希望参与你的下一轮融资。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 2000000;
      state.stats.intelligence += 3;
      state.stats.reputation += 15;
      state.flags.overseasSuccess = true;
      engine.state.systemPoints += 200;
    },
    choices: [
      { text: "乘势融资，加速全球化", next: "10s_lin_scale", effects: { charisma: 2 } },
      { text: "不融资，用利润继续扩张", next: "10s_lin_scale", effects: { boldness: 1, intelligence: 1 } }
    ]
  },

  // ========== 第三幕：突围 (2013-2015) ==========

  "10s_lin_scale": {
    chapter: "第三幕 · 突围",
    title: "规模之战",
    text: `{narration:2013年，你的公司进入快速发展期。团队扩大到三十人，产品线从单一的清理工具扩展到了安全、省电、文件管理等多个工具。}
{narration:你的用户量飞速增长。到2013年底，全球月活用户突破一千万。你的公司估值超过两亿。}
{system|系统:逆流科技月活突破1000万！估值2亿。}
{time:2014年}
{narration:但好日子没有持续太久。2014年，巨头开始入场了。}
{narration:360推出了免费的安全工具套件，腾讯手机管家也加大了推广力度。这些巨头有着海量用户和充足资金，他们用免费策略和预装渠道，迅速蚕食你的市场份额。}
{dialogue|陈浩（你的合伙人）:360太狠了。他们直接跟手机厂商签预装协议，新手机出厂就装好360安全卫士。我们的自然下载量跌了30%。}
{dialogue|你:别慌。我知道这一天会来。大公司打的是阵地战，我们打游击战。他们做大而全的套件，我们就做小而精的单品。他们靠预装，我们靠口碑。}
{narration:你开始调整策略。你砍掉了几个表现不佳的产品，集中资源做好核心的清理工具和安全工具。同时，你加大了海外市场的投入--在海外，360和腾讯的影响力远不如国内。}
{thought:国内市场被巨头挤压，但海外市场还是蓝海。我要把重心转向海外。}
{narration:这是一个艰难的转型期。国内市场份额在下滑，团队人心浮动。你需要做出一系列关键决策来稳住局面。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 3000000;
      state.stats.intelligence += 2;
      state.stats.reputation += 10;
      state.flags.scalePhase = true;
    },
    choices: [
      { text: "全力转向海外市场", next: "10s_lin_pivot", effects: { intelligence: 2, boldness: 1 } },
      { text: "国内海外并重，双线作战", next: "10s_lin_pivot", effects: { intelligence: 1, charisma: 1 } },
      { text: "转型做内容/社交，避开工具红海", next: "10s_lin_pivot_content", require: { intelligence: 9, charisma: 8 }, effects: { boldness: 2 } }
    ]
  },

  "10s_lin_pivot": {
    chapter: "第三幕 · 突围",
    title: "战略转型",
    text: `{narration:你决定全力转向海外市场。这个决策在当时看来有些冒险--放弃国内市场，all in海外，等于把后路断了。}
{narration:但你心里清楚：国内工具市场已经被巨头垄断，继续硬扛只会消耗资源。而海外市场，尤其是东南亚、印度、中东和拉美，还有巨大的增量空间。}
{time:2014-2015年}
{narration:你把团队的精力全部集中到海外。你针对不同市场做了深度本地化：不只是翻译语言，还包括适配本地网络环境（很多海外用户网络差，你的APP做了极致的体积优化）、本地支付接入、本地化运营。}
{narration:你的APP在十几个国家的工具榜排名第一。全球月活用户突破五千万，其中海外用户占80%。}
{system|系统:海外战略大获成功！全球月活5000万，海外占比80%。}
{narration:你的广告收入也大幅增长。2015年，你的公司年营收超过一亿人民币，利润率超过40%。}
{narration:你的成功引起了国际投资界的关注。一家硅谷的顶级VC主动联系你，希望领投你的C轮融资。}
{dialogue|硅谷VC合伙人:We've been watching your company's growth in emerging markets. Impressive numbers. We'd like to lead your Series C.}
{narration:你意识到，你的公司正在从一个中国创业公司变成一家全球化企业。这是一个关键的转折点。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 10000000;
      state.stats.intelligence += 3;
      state.stats.reputation += 20;
      state.flags.overseasFocus = true;
      engine.state.systemPoints += 300;
    },
    choices: [
      { text: "接受硅谷VC的投资，全球化加速", next: "10s_lin_global", require: { charisma: 8 }, effects: { charisma: 2, connections: 3 } },
      { text: "引入国内战略投资人，保持中国根基", next: "10s_lin_global", effects: { charisma: 1, connections: 2 } },
      { text: "暂不融资，用利润驱动增长", next: "10s_lin_profit", effects: { boldness: 2 } }
    ]
  },

  "10s_lin_pivot_content": {
    chapter: "第三幕 · 突围",
    title: "内容转型",
    text: `{narration:你做出了一个大胆的决定：从工具转型做内容。}
{narration:工具的天花板太低了。用户用完就走，停留时间短，变现能力有限。而内容--尤其是短视频和资讯--能牢牢占据用户的时间，商业价值远高于工具。}
{thought:我知道2016年抖音会上线，2017年今日头条会成为内容巨头。如果我现在就布局内容赛道，就能抢占先机。}
{time:2014-2015年}
{narration:你利用工具APP积累的庞大用户基数，推出了一个内容推荐流。用户在使用清理工具的同时，可以看到推荐的资讯和短视频。}
{narration:这个策略初期效果一般--用户来用工具的，不是来看内容的。但你坚持优化推荐算法，提高内容质量。}
{narration:到2015年底，你的内容流日活用户突破了三百万，用户日均使用时长从2分钟提升到了15分钟。}
{system|系统:内容转型初见成效！日活300万，用户时长提升7倍。}
{narration:你的广告收入也因为用户时长的增加而翻了两倍。你看到了内容赛道的巨大潜力，决定投入更多资源。}
{narration:但你也面临风险：内容赛道竞争激烈，头条、一点资讯都在快速扩张。你的内容推荐算法还不够成熟，需要大量数据和人才来优化。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 5000000;
      state.stats.intelligence += 3;
      state.stats.boldness += 2;
      state.flags.contentPivot = true;
      engine.state.systemPoints += 200;
    },
    choices: [
      { text: "大力投入AI推荐算法", next: "10s_lin_ai_invest", require: { intelligence: 10 }, effects: { intelligence: 2 } },
      { text: "先做大内容体量，再优化算法", next: "10s_lin_global", effects: { charisma: 1 } },
      { text: "做短视频，赌未来趋势", next: "10s_lin_shortvideo", require: { boldness: 9 }, effects: { boldness: 2 } }
    ]
  },

  "10s_lin_ai_invest": {
    chapter: "第三幕 · 突围",
    title: "AI投入",
    text: `{narration:你决定大力投入AI推荐算法。你知道，内容分发的未来在于个性化推荐，而推荐的核心是算法。}
{narration:你花重金从百度和阿里挖来了几个推荐算法工程师，组建了一个AI团队。你的目标是为每个用户打造专属的内容流。}
{time:2015-2016年}
{narration:你的AI推荐算法经过半年的迭代，效果显著提升。用户的点击率提升了40%，停留时长翻了一倍。}
{system|系统:AI推荐算法上线！用户指标大幅提升。}
{narration:你的内容平台开始展现出强大的竞争力。虽然规模还不如头条，但在某些垂直领域（科技、数码），你的推荐质量甚至超过了头条。}
{thought:算法是内容的灵魂。谁的推荐更精准，谁就能赢得用户。}
{narration:你的AI投入还带来了一个意外收获：你的推荐算法不仅可以用于内容，还可以用于广告精准投放。你的广告效率提升了50%，收入大幅增长。}
{narration:到2016年，你的公司年营收超过五亿，利润率超过50%。你的公司估值超过三十亿。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 20000000;
      state.stats.intelligence += 3;
      state.stats.reputation += 15;
      state.flags.aiInvested = true;
      engine.state.systemPoints += 300;
    },
    choices: [
      { text: "继续深耕内容，做大平台", next: "10s_lin_global" },
      { text: "把AI能力开放，做AI平台", next: "10s_lin_global", require: { intelligence: 11 }, effects: { intelligence: 1 } }
    ]
  },

  "10s_lin_shortvideo": {
    chapter: "第三幕 · 突围",
    title: "短视频赌注",
    text: `{narration:你做出了一个极其大胆的决定：做短视频。}
{narration:2015年，短视频还不是风口。快手才刚刚转型短视频，抖音还没诞生。大多数人觉得短视频是一个小众需求。}
{thought:但我知道，2016年抖音上线后，短视频会成为移动互联网最大的赛道。如果我能提前一年布局……}
{narration:你组建了一个专门的短视频团队，开发了一款短视频APP。你的APP借鉴了未来的设计理念：全屏播放、上下滑动、算法推荐。}
{time:2015年底-2016年}
{narration:你的短视频APP上线了。初期用户增长缓慢--2015年的用户还没有养成看短视频的习惯。}
{narration:但你没有放弃。你用内容平台的流量为短视频APP导流，同时邀请了一批优质创作者入驻。}
{system|系统:短视频APP上线。用户增长缓慢，但产品形态领先市场一年。}
{narration:到2016年中，你的短视频APP日活突破了一百万。虽然规模还不大，但用户活跃度和留存率远超行业平均。}
{narration:你知道，爆发就在眼前。你只需要等待风口的到来。}`,
    onEnter: (state, engine) => {
      state.stats.funds -= 5000000;
      state.stats.intelligence += 2;
      state.stats.boldness += 3;
      state.flags.shortVideoLaunched = true;
      engine.state.systemPoints += 200;
    },
    choices: [
      { text: "继续投入，等待风口", next: "10s_lin_global", effects: { boldness: 1 } },
      { text: "同时做内容+短视频双引擎", next: "10s_lin_global", effects: { intelligence: 1 } }
    ]
  },

  // ========== 第四幕：抉择 (2016-2018) ==========

  "10s_lin_global": {
    chapter: "第四幕 · 抉择",
    title: "2016年的十字路口",
    text: `{narration:2016年，你的公司已经发展到了一个关键节点。}
{narration:无论你走的是哪条路线，你的公司都已经是一个估值数十亿的企业。你拥有庞大的用户群、成熟的商业模式和一支能打的团队。}
{time:2016年}
{narration:但2016年也是变化剧烈的一年。移动互联网的流量红利开始见顶，AI成为新的风口，短视频正在崛起，共享经济如火如荼。}
{narration:你站在十字路口，面前有几条路：}
{narration:一，继续深耕现有业务，把公司做到上市。这是最稳妥的路。}
{narration:二，All in AI，押注下一个技术浪潮。这需要巨大的勇气和投入。}
{narration:三，利用公司的资源优势，做生态布局--投资、孵化、并购，打造一个商业帝国。}
{narration:四，功成身退，卖掉公司，享受生活。}
{system|系统:2016年战略抉择。宿主的选择将决定最终结局。}
{thought:上辈子我在这一年还是个月薪八千的程序员，看着别人改变世界。这一次，轮到我来做选择了。}
{narration:你召集了核心团队开会。会议室里，每个人都在等你做最后的决定。}`,
    onEnter: (state, engine) => {
      state.stats.reputation += 10;
      engine.state.systemPoints += 200;
      state.flags.atCrossroads = true;
    },
    choices: [
      { text: "深耕现有业务，冲上市", next: "10s_lin_ipo_path", effects: { intelligence: 1 } },
      { text: "All in AI，押注未来", next: "10s_lin_ai_path", require: { intelligence: 10 }, effects: { intelligence: 2, boldness: 2 } },
      { text: "做生态布局，打造帝国", next: "10s_lin_eco_path", require: { charisma: 9, connections: 8 }, effects: { charisma: 2 } },
      { text: "卖掉公司，功成身退", next: "10s_lin_exit_path", effects: { boldness: 1 } }
    ]
  },

  "10s_lin_profit": {
    chapter: "第四幕 · 抉择",
    title: "利润为王",
    text: `{narration:你选择不融资，用利润驱动增长。这是一个保守但稳健的策略。}
{time:2016-2017年}
{narration:你的公司靠着扎实的收入稳步发展。虽然没有融资的助推，但你的利润率极高，现金流充裕。}
{narration:你用利润不断扩大团队、优化产品、拓展市场。到2017年，你的公司年营收超过五亿，利润超过两亿。}
{system|系统:利润驱动模式成功。公司健康盈利，但增长速度受限。}
{narration:你的公司虽然规模不如那些烧钱的独角兽，但你的利润率和现金流是同行中最好的。你不需要看投资人的脸色，不需要为了增长而烧钱。}
{thought:有时候，慢就是快。不烧钱的公司，活得最久。}
{narration:到2017年底，你站在了新的十字路口。}`,
    choices: [
      { text: "深耕现有业务，冲上市", next: "10s_lin_ipo_path", effects: { intelligence: 1 } },
      { text: "All in AI，押注未来", next: "10s_lin_ai_path", require: { intelligence: 10 }, effects: { intelligence: 2, boldness: 2 } },
      { text: "做生态布局，打造帝国", next: "10s_lin_eco_path", require: { charisma: 9 }, effects: { charisma: 2 } },
      { text: "卖掉公司，功成身退", next: "10s_lin_exit_path", effects: { boldness: 1 } }
    ]
  },

  // ========== 第四幕后半：四条终极路线 ==========

  "10s_lin_ipo_path": {
    chapter: "第四幕 · 抉择",
    title: "上市之路",
    text: `{narration:你决定带领公司上市。这是对过去七年努力的最终检验。}
{time:2017-2018年}
{narration:上市是一个漫长而艰辛的过程。你需要整理财务、接受审计、应对监管、路演推介。你请了顶级的投行和律所来协助。}
{narration:你的公司基本面很好：营收高、利润好、用户规模大、增长稳定。投行对你的估值预期在五十到八十亿之间。}
{dialogue|投行经理:你的公司是我们今年最优质的IPO项目之一。财务健康，业务清晰，没有硬伤。我建议定在科创板上市。}
{narration:但上市过程中也出现了波折。2018年，中美贸易摩擦加剧，科技股大幅波动。你的上市计划不得不推迟了半年。}
{thought:市场的波动是暂时的，公司的价值是长期的。我不能因为短期的风波就乱了阵脚。}
{narration:你利用推迟的时间，进一步优化了公司的财务和治理结构。当市场情绪恢复后，你的IPO重新启动。}
{time:2019年}
{narration:2019年，你的公司成功在科创板上市。IPO首日股价上涨45%，市值突破一百亿。你个人持股价值超过三十亿。}
{system|系统:逆流科技成功上市！市值100亿，宿主个人身家30亿。}
{narration:在敲钟仪式上，你回顾了这十年的旅程--从一间十平米的出租屋，到科创板的敲钟台。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 500000000;
      state.stats.reputation += 30;
      engine.state.systemPoints += 500;
      state.flags.ipoSuccess = true;
    },
    choices: [
      { text: "继续经营，做百年企业", next: "10s_lin_ending_century" },
      { text: "套现部分股票，做投资人", next: "10s_lin_ending_investor" },
      { text: "用上市公司资源，布局AI", next: "10s_lin_ending_ai_tycoon", require: { intelligence: 12 } }
    ]
  },

  "10s_lin_ai_path": {
    chapter: "第四幕 · 抉择",
    title: "AI赌注",
    text: `{narration:你决定All in AI。这是你穿越以来最大胆的决定。}
{narration:2016年，AlphaGo战胜李世石，AI成为全球最热的话题。但大多数人的热情只是跟风，真正投入AI的公司寥寥无几。}
{narration:你不一样。你知道AI不仅是风口，更是下一次工业革命。}
{time:2016-2017年}
{narration:你把公司的大量资源投入到AI研发中。你组建了一个五十人的AI团队，从百度、阿里、微软亚洲研究院挖来了多位顶尖算法工程师。}
{narration:你的AI投入集中在两个方向：一是推荐算法的升级，二是大语言模型的预研。}
{dialogue|陈浩:大模型？现在搞这个太早了吧？BERT和GPT还没出来呢。}
{dialogue|你:正因为还没出来，现在才是最好的入场时机。等别人看到结果再入场，就晚了。}
{narration:你坚持在NLP和大规模预训练模型上投入。你的团队在2017年就开始研究Transformer架构，比国内绝大多数公司早了一年多。}
{time:2018年}
{narration:你的投入开始看到回报。你的推荐算法升级后，用户时长提升了50%。更重要的是，你的大模型预研团队已经积累了深厚的技术储备。}
{narration:2018年底，BERT发布，GPT系列崭露头角。大模型时代正式开启。你的团队凭借提前一年的布局，迅速跟上了这波浪潮。}
{system|系统:AI布局初见成效！技术储备领先行业一年。}
{narration:到2019年，你的公司已经拥有了国内最顶尖的AI团队之一。你的AI能力不仅服务于自己的产品，还开始对外输出，成为AI基础设施提供商。}`,
    onEnter: (state, engine) => {
      state.stats.funds -= 20000000;
      state.stats.intelligence += 5;
      state.stats.reputation += 20;
      state.flags.aiAllIn = true;
      engine.state.systemPoints += 500;
    },
    choices: [
      { text: "做中国版GPT，冲刺大模型", next: "10s_lin_ending_ai_pioneer", require: { intelligence: 13, boldness: 10 } },
      { text: "做AI平台，赋能千行百业", next: "10s_lin_ending_ai_platform" },
      { text: "被巨头收购，套现离场", next: "10s_lin_ending_acquired_rich", require: { charisma: 10 } }
    ]
  },

  "10s_lin_eco_path": {
    chapter: "第四幕 · 抉择",
    title: "帝国版图",
    text: `{narration:你决定做生态布局，打造一个商业帝国。}
{narration:你不再满足于做一个产品型公司，而是要用公司的资源和资金，投资和孵化一批优秀的企业，构建一个生态系统。}
{time:2017-2018年}
{narration:你成立了一个投资部门，专门寻找移动互联网和AI领域的早期项目。你利用自己的行业经验和未来记忆，精准地投资了多个明星项目。}
{narration:你投资了三家AI初创公司、两家内容平台和一家出海企业。其中两家在两年内估值翻了十倍。}
{system|系统:生态布局启动！投资5家公司，2家估值翻10倍。}
{narration:你还在公司内部孵化了两个新项目：一个短视频团队和一个AI教育团队。你给了它们充分的独立性和资源，让它们像创业公司一样运作。}
{narration:到2018年，你的公司已经不再是一个单一产品的公司，而是一个拥有多个业务线的集团。你的总收入超过二十亿，利润超过八亿。}
{dialogue|你:我不想做一棵树，我想做一片森林。每棵树都有自己的生命，但它们共享同一片土壤。}
{thought:穿越者的最大优势不是做一个好产品，而是看到全局。我知道哪些方向会成功，哪些会失败。用投资的方式，我可以同时在多个方向布局。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 100000000;
      state.stats.charisma += 3;
      state.stats.connections += 10;
      state.stats.reputation += 20;
      state.flags.ecoEmpire = true;
      engine.state.systemPoints += 400;
    },
    choices: [
      { text: "整合生态，集团上市", next: "10s_lin_ending_empire_ipo", require: { charisma: 11 } },
      { text: "做创投基金，专注投资", next: "10s_lin_ending_vc_empire" },
      { text: "AI+生态，做科技巨头", next: "10s_lin_ending_tech_giant", require: { intelligence: 11, charisma: 11 } }
    ]
  },

  "10s_lin_exit_path": {
    chapter: "第四幕 · 抉择",
    title: "功成身退",
    text: `{narration:你决定卖掉公司，功成身退。}
{narration:这个决定让很多人意外。你的公司正处于上升期，为什么要卖？}
{dialogue|陈浩:你疯了吗？公司正是最好的时候，现在卖太可惜了。}
{dialogue|你:正因为是最好的时候，才能卖个好价钱。物极必反，移动互联网的红利终将结束。与其等到衰退时再卖，不如在巅峰时离场。}
{narration:你开始与几家大公司谈判收购事宜。你的公司估值在三十到四十亿之间，最终某互联网巨头以三十五亿的价格收购了你的公司。}
{system|系统:公司被收购！交易金额35亿。宿主个人套现超过15亿。}
{narration:你个人套现超过十五亿。陈浩和其他核心团队成员也获得了丰厚的回报。}
{time:2017年}
{narration:收购完成后，你没有留在收购方公司。你拿着十五亿，开始了新的人生。}
{thought:十年前我一无所有，现在我有十五亿。但钱不是目的，自由才是。}
{narration:你用部分资金在海边买了一栋别墅，开始了半退休的生活。但你骨子里还是一个创业者，闲不下来。}
{narration:你开始思考：接下来的日子，你要做什么？}`,
    onEnter: (state, engine) => {
      state.stats.funds += 1500000000;
      state.stats.reputation += 15;
      state.flags.exitedCompany = true;
      engine.state.systemPoints += 300;
    },
    choices: [
      { text: "做天使投资人，帮助年轻人", next: "10s_lin_ending_angel" },
      { text: "环游世界，享受人生", next: "10s_lin_ending_freedom" },
      { text: "写书分享经验，做知识IP", next: "10s_lin_ending_author" },
      { text: "重新创业，再战江湖", next: "10s_lin_ending_restart", require: { boldness: 10 } }
    ]
  },

  // ========== 第五幕：终局结局 ==========

  "10s_lin_ending_century": {
    chapter: "终章 · 逆流十年",
    title: "百年企业",
    isEnding: true,
    endingRank: "legendary",
    endingEra: "10s",
    endingTitle: "百年企业",
    text: `{narration:你选择继续经营公司，立志做一家百年企业。}
{time:2019年及以后}
{narration:上市后的逆流科技稳步发展。你没有像很多上市公司创始人那样套现离场，而是继续带领公司前行。}
{narration:你把利润的一部分投入研发，布局AI和下一代技术。你的公司不仅在工具领域保持领先，还在AI、内容和企业服务等多个领域建立了优势。}
{narration:到2019年底，你的公司市值稳定在一百五十亿以上，年营收超过三十亿，利润超过十亿。你个人身家超过五十亿。}
{system|系统:最终评价--传奇。从出租屋到上市公司，你用十年时间完成了逆袭。}
{narration:你的故事被写入了商学院案例。你说了一句话，被创业者们广泛引用：}
{dialogue|你:创业不是百米冲刺，是马拉松。能跑到终点的，不是跑得最快的，而是从未停下的。}
{narration:你站在公司的顶楼，俯瞰江城的天际线。十年前，你在这座城市的底层仰望星空。十年后，你成了星空的一部分。}
{thought:穿越给了我第二次机会。但真正改变命运的，不是未来的记忆，而是从未放弃的自己。}`
  },

  "10s_lin_ending_investor": {
    chapter: "终章 · 逆流十年",
    title: "转型投资人",
    isEnding: true,
    endingRank: "great",
    endingEra: "10s",
    endingTitle: "转型投资人",
    text: `{narration:你选择套现部分股票，转型做投资人。}
{narration:你套现了十亿，成立了一支名为"逆流资本"的投资基金，专注于早期科技创业项目。}
{time:2019年}
{narration:凭借着丰富的创业经验和对行业趋势的精准判断，你的基金在两年内投资了三十个项目，其中五个估值翻了十倍以上。}
{system|系统:最终评价--辉煌。从创业者到投资人，角色的转换带来了新的影响力。}
{narration:你不仅仅给钱，还给经验、资源和指导。很多你投资的创业者都说："逆流资本是最好的早期投资人，因为他们真的懂创业。" }
{narration:你的基金管理规模超过了五十亿，你成为了中国最活跃的天使投资人之一。你投资的多个项目后来成为了各自领域的独角兽。}
{thought:创业是改变自己的命运，投资是改变别人的命运。后者更有成就感。}`
  },

  "10s_lin_ending_ai_tycoon": {
    chapter: "终章 · 逆流十年",
    title: "AI大亨",
    isEnding: true,
    endingRank: "legendary",
    endingEra: "10s",
    endingTitle: "AI大亨",
    text: `{narration:你选择用上市公司的资源，全面布局AI。}
{time:2019年}
{narration:你投入了数十亿资金，打造了一个涵盖AI芯片、大模型、AI应用的全产业链布局。你的公司成为了中国AI领域的领军企业之一。}
{narration:你的大模型团队在2019年发布了国内首个千亿参数级别的预训练模型，引发了行业轰动。}
{system|系统:最终评价--传奇。你不仅是移动互联网的赢家，更是AI时代的先驱。}
{narration:你被媒体称为"中国AI教父"。你的公司在AI领域的投入开始产生回报--AI云服务、AI开放平台、AI行业解决方案，每一个都在快速增长。}
{dialogue|记者:你觉得AI会改变什么？}
{dialogue|你:一切。AI会改变一切。就像电改变了工业时代一样，AI会改变信息时代。而这一切，才刚刚开始。}
{thought:穿越者看到了未来，但创造未来需要勇气和行动。我很庆幸，两者我都有。}`
  },

  "10s_lin_ending_ai_pioneer": {
    chapter: "终章 · 逆流十年",
    title: "大模型先驱",
    isEnding: true,
    endingRank: "legendary",
    endingEra: "10s",
    endingTitle: "大模型先驱",
    text: `{narration:你选择做中国版GPT，冲刺大模型。}
{time:2019年}
{narration:你投入了公司几乎所有的资源，组建了一支两百人的大模型研发团队。你的目标只有一个：做出中国最好的大语言模型。}
{narration:2019年底，你的团队发布了一个参数规模达到千亿级别的预训练语言模型。这个模型在多项自然语言理解任务上达到了国际领先水平。}
{system|系统:最终评价--传奇。你在大模型领域的布局比绝大多数公司早了两年，这让你成为了中国AI的领跑者。}
{narration:你的公司因为大模型的突破，估值飙升到了五百亿。多家顶级投资机构争相追加投资。}
{narration:你成为了中国AI领域最有影响力的人物之一。你的大模型被应用于搜索、客服、教育、医疗等各个领域，改变了无数人的工作和生活。}
{thought:我知道大模型会改变世界。但亲手推动这个改变，比预知它更让人激动。}`
  },

  "10s_lin_ending_ai_platform": {
    chapter: "终章 · 逆流十年",
    title: "AI平台",
    isEnding: true,
    endingRank: "great",
    endingEra: "10s",
    endingTitle: "AI平台",
    text: `{narration:你选择做AI平台，赋能千行百业。}
{time:2019年}
{narration:你把公司的AI能力打包成API和云服务，向开发者和企业开放。你的AI平台提供了图像识别、语音识别、NLP、推荐算法等多种能力。}
{narration:你的平台吸引了超过十万名开发者和五千家企业客户。年营收超过十亿，利润率超过60%。}
{system|系统:最终评价--辉煌。你用AI平台赋能了整个行业。}
{narration:你的AI平台成为了中国最大的AI基础设施之一。无数创业公司和企业使用你的平台来构建自己的AI应用。你成为了AI时代的"卖水人"。}
{thought:在淘金热中，最赚钱的往往是卖铲子的人。AI平台就是我的铲子。}`
  },

  "10s_lin_ending_acquired_rich": {
    chapter: "终章 · 逆流十年",
    title: "套现离场",
    isEnding: true,
    endingRank: "great",
    endingEra: "10s",
    endingTitle: "套现离场",
    text: `{narration:你选择被巨头收购，套现离场。}
{narration:某科技巨头以八十亿的价格收购了你的公司。你的AI团队和技术整体并入对方。你个人套现超过三十亿。}
{system|系统:最终评价--辉煌。在最高点离场，获得了最大回报。}
{narration:你用套现的资金做了多元化投资，布局了房产、股票和基金。你的资产在接下来几年持续增值。}
{narration:你过上了财务自由的生活，但并没有完全闲下来。你成为了几家创业公司的顾问和天使投资人，用自己的经验帮助年轻人。}
{thought:人生不只有创业。有时候，适时的退出比盲目的坚持更需要智慧。}`
  },

  "10s_lin_ending_empire_ipo": {
    chapter: "终章 · 逆流十年",
    title: "帝国上市",
    isEnding: true,
    endingRank: "legendary",
    endingEra: "10s",
    endingTitle: "帝国上市",
    text: `{narration:你选择整合生态，集团上市。}
{time:2019年}
{narration:你把公司的多个业务线整合为一个集团，涵盖工具、内容、AI和投资四大板块。集团整体在科创板上市，市值突破两百亿。}
{system|系统:最终评价--传奇。你打造了一个真正的商业帝国。}
{narration:你的集团旗下拥有多款月活过亿的产品，投资了二十多家创业公司，其中有五家独角兽。你个人身家超过八十亿。}
{narration:你被媒体称为"移动互联网生态的构建者"。你的成功不仅在于自己做对了什么，更在于帮助了多少人成功。}
{dialogue|你:一个人能做多大的事？但如果能帮助一百个人各做一件事，那就能改变一个行业。}
{thought:穿越者最大的价值，不是预知未来，而是用预知帮助更多人创造未来。}`
  },

  "10s_lin_ending_vc_empire": {
    chapter: "终章 · 逆流十年",
    title: "创投帝国",
    isEnding: true,
    endingRank: "great",
    endingEra: "10s",
    endingTitle: "创投帝国",
    text: `{narration:你选择做创投基金，专注投资。}
{time:2019年}
{narration:你把公司的运营交给了职业经理人，自己专注做投资。你的基金管理规模超过一百亿，是中国最大的早期科技基金之一。}
{system|系统:最终评价--辉煌。你用投资的方式，影响了整个科技创业生态。}
{narration:你投资了超过一百个项目，其中十个成为了独角兽，三个成功上市。你的投资回报率超过了500%。}
{narration:你被称为"最懂创业者的投资人"。因为你曾经也是一个创业者，你知道创业者的痛苦和挣扎。你的投资不仅是钱，更是理解和陪伴。}
{thought:做产品改变了一个行业，做投资改变了整个生态。后者的影响力，远大于前者。}`
  },

  "10s_lin_ending_tech_giant": {
    chapter: "终章 · 逆流十年",
    title: "科技巨头",
    isEnding: true,
    endingRank: "legendary",
    endingEra: "10s",
    endingTitle: "科技巨头",
    text: `{narration:你选择做AI+生态，打造科技巨头。}
{time:2019年}
{narration:你把公司的AI能力与生态布局深度融合，打造了一个涵盖AI技术、应用产品、投资孵化的科技集团。你的集团估值超过三百亿。}
{system|系统:最终评价--传奇。从一个人到科技巨头，你完成了最不可思议的逆袭。}
{narration:你的集团旗下拥有AI实验室、多款亿级用户产品、一支百亿规模的投资基金。你成为了中国科技行业最有影响力的人物之一。}
{narration:你的AI技术被应用于教育、医疗、交通等社会领域，真正做到了用技术改变世界。你的投资孵化了无数创业公司，推动了整个行业的发展。}
{dialogue|记者:回顾这十年，你觉得自己最大的成就是什么？}
{dialogue|你:不是赚了多少钱，也不是公司多大。是我证明了一件事：一个普通人，只要在对的时间做对的事，就能改变命运。}
{thought:穿越给了我地图，但路是自己走的。感谢那个从未放弃的自己。}`
  },

  "10s_lin_ending_angel": {
    chapter: "终章 · 逆流十年",
    title: "天使投资人",
    isEnding: true,
    endingRank: "great",
    endingEra: "10s",
    endingTitle: "天使投资人",
    text: `{narration:你选择做天使投资人，帮助年轻人。}
{time:2017-2019年}
{narration:你用自己的十五亿成立了天使投资基金，专门投资早期创业者。你不追求高回报，而是希望帮助那些有梦想、有能力的年轻人。}
{system|系统:最终评价--辉煌。你用自己的财富和经验，点亮了无数创业者的路。}
{narration:你投资了五十多个项目，其中大部分是大学生或年轻创业者的第一次创业。你不只给钱，还给指导、资源和人脉。}
{narration:你投资的五十多个项目中，有十个活了下来，三个成为了独角兽。你的天使投资回报率超过了300%。}
{dialogue|年轻创业者:谢谢您！如果没有您的投资和指导，我可能早就放弃了。}
{dialogue|你:不用谢我。当年我也是从零开始的，我知道这条路有多难。我只是做了一个过来人应该做的事。}
{thought:人生最大的快乐，不是自己成功，而是帮助别人成功。}`
  },

  "10s_lin_ending_freedom": {
    chapter: "终章 · 逆流十年",
    title: "自由人生",
    isEnding: true,
    endingRank: "good",
    endingEra: "10s",
    endingTitle: "自由人生",
    text: `{narration:你选择环游世界，享受人生。}
{time:2017-2019年}
{narration:你卖掉公司后，带着家人开始了环球旅行。你去了五十多个国家，看遍了世界的风景。}
{narration:你在巴黎的塞纳河畔喝咖啡，在马尔代夫的白沙滩上晒太阳，在京都的寺庙里冥想，在冰岛看极光。}
{system|系统:最终评价--良好。你选择了自由和享受，这也是一种人生的智慧。}
{narration:你用十五亿的本金做了稳健的投资，每年的被动收入超过五千万。你不需要工作，也不需要操心钱的问题。}
{narration:你把更多的时间花在了家人身上。你陪伴孩子成长，和爱人一起探索世界。这是你上辈子没有做到的事。}
{thought:上辈子我忙着赚钱，错过了太多。这一次，我选择了不一样的人生。钱够用就好，自由才是最贵的。}`
  },

  "10s_lin_ending_author": {
    chapter: "终章 · 逆流十年",
    title: "知识布道者",
    isEnding: true,
    endingRank: "good",
    endingEra: "10s",
    endingTitle: "知识布道者",
    text: `{narration:你选择写书分享经验，做知识IP。}
{time:2017-2019年}
{narration:你写了一本名为《逆流十年》的书，记录了你从穿越到创业成功的十年经历。当然，你没有写穿越的部分--你把它包装成了一个普通人的逆袭故事。}
{narration:这本书意外地成为了畅销书，销量超过两百万册。你的故事激励了无数年轻人。}
{system|系统:最终评价--良好。你用知识影响了百万人。}
{narration:你开始做知识付费和公开演讲。你的课程和演讲年收入超过三千万。你成为了中国最有影响力的创业导师之一。}
{narration:你成立了创业学院，免费培养年轻创业者。你把毕生所学倾囊相授，希望帮助更多像曾经的自己一样的人。}
{thought:如果我的故事能让一个人少走弯路，那我写这本书就值得了。}`
  },

  "10s_lin_ending_restart": {
    chapter: "终章 · 逆流十年",
    title: "再战江湖",
    isEnding: true,
    endingRank: "legendary",
    endingEra: "10s",
    endingTitle: "再战江湖",
    text: `{narration:你选择重新创业，再战江湖。}
{time:2018年}
{narration:卖掉公司一年后，你发现自己根本闲不下来。创业已经融入了你的血液。}
{narration:这一次，你看准了一个更大的赛道：AI+教育。你知道，教育是人类最大的刚需，而AI可以彻底改变教育的方式。}
{narration:你投入了五个亿，成立了一家AI教育公司。你的目标是：用AI实现真正的个性化教育，让每个孩子都能得到最适合自己的教育。}
{time:2019年}
{narration:你的AI教育产品在多个城市试点，效果惊人。使用你产品的学生，成绩平均提升了20分，学习时间减少了30%。}
{system|系统:最终评价--传奇。真正的创业者，永远不会停下脚步。}
{narration:你的新公司估值迅速突破五十亿。你再次成为了媒体关注的焦点。}
{dialogue|记者:你已经功成名就了，为什么还要重新创业？}
{dialogue|你:因为创业不是一种职业，而是一种生活方式。我享受创造的过程，享受从零到一的挑战。只要还有想做的事，我就会一直走下去。}
{thought:穿越给了我第二次人生。但即便没有穿越，我也会选择这条路。因为这就是我--一个永远在路上的创业者。}`
  }
});
