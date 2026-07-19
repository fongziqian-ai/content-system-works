// ============================================================
//  逆流 · 穿越逆袭系统 - 2000年代线性主线剧情
//  灵感来源：重生之网络大亨、重生之财源滚滚
// ============================================================

registerNodes({

  // ========== 第一幕：千禧 (2000-2002) ==========

  "00s_arrival": {
    chapter: "第一幕 · 千禧",
    title: "2000年的元旦",
    text: `{narration:千禧年的钟声刚刚敲过，你在一间出租屋里醒来。墙上的挂历写着：2000年1月2日。}
{narration:窗外是江城冬日的晨雾，街道上偶尔驶过几辆出租车，自行车的铃声在寒风中清脆作响。这是2000年的中国，新世纪的第一年。}
{thought:我穿越了……回到了2000年。我知道接下来十年会发生什么：互联网泡沫破裂、入世、非典、淘宝诞生、房价起飞、股市6124点……}
{narration:你今年25岁，计算机专业毕业两年，在江城一家小型软件公司做程序员。月薪两千，住在城中村的出租屋里。}
{system|系统:逆流系统启动。宿主已穿越至2000年。本系统将辅助宿主在互联网时代逆袭改命。}
{dialogue|你（自言自语）:2000年……互联网泡沫正在破裂，但真正的互联网黄金十年才刚刚开始。百度还没成立，淘宝还没诞生，QQ刚火起来……到处都是机会。}
{narration:你的银行卡里有八千块存款，一台组装的台式电脑，还有一个56K的拨号上网账号。}
{system|系统:建议宿主先评估自身资源，制定穿越后的第一个行动计划。}
{narration:你看着电脑屏幕上缓慢加载的网页，做出了穿越后的第一个决定。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 8000;
      state.stats.intelligence = 7;
      state.stats.charisma = 5;
      state.stats.boldness = 5;
      state.stats.connections = 2;
      state.flags.era = "00s";
      state.flags.linearPath = true;
    },
    choices: [
      { text: "辞职！自己做一个网站", next: "00s_lin_website", effects: { boldness: 2 }, effectsHint: "勇气+2" },
      { text: "先不辞职，业余时间做网站", next: "00s_lin_side", effects: { intelligence: 1 }, effectsHint: "智力+1" },
      { text: "去北京/深圳，去互联网公司上班", next: "00s_lin_gocity", effects: { charisma: 2 }, effectsHint: "人脉+2" }
    ]
  },

  "00s_lin_website": {
    chapter: "第一幕 · 千禧",
    title: "建站",
    text: `{narration:你辞掉了程序员的工作，决定自己做一个网站。}
{narration:2000年，互联网在中国还是新鲜事物。网民不到一千万，大部分人还在用拨号上网。但你知道，十年后中国网民会超过五亿。}
{narration:你用自己的技术特长，做了一个本地门户网站--"江城热线"。内容包括本地新闻、生活信息、交友论坛和二手交易。}
{time:2000年上半年}
{narration:你一个人包揽了所有工作：写代码、做设计、更新内容、推广运营。每天工作十六个小时，吃泡面住出租屋。}
{dialogue|前同事:你疯了吧？好好的工作不要，去做什么网站？能赚钱吗？}
{dialogue|你:现在不赚钱。但三年后，门户网站会是中国最赚钱的行业之一。}
{narration:你的网站在江城慢慢积累了一批用户。到2000年底，日访问量突破了一万。虽然不多，但在本地已经是最大的网站了。}
{system|系统:网站运营半年，日访问量1万。虽然没有收入，但用户基础已经建立。}
{thought:用户有了，但怎么赚钱？2000年的互联网还没有成熟的商业模式。广告、付费会员、电商……我需要找到变现的方式。}
{narration:你开始思考网站的商业模式。}`,
    onEnter: (state, engine) => {
      state.flags.quitJob = true;
      state.stats.intelligence += 1;
      state.stats.boldness += 1;
    },
    choices: [
      { text: "做本地生活信息服务，收商家广告费", next: "00s_lin_revenue", effects: { charisma: 1 } },
      { text: "做论坛社区，先做大用户量", next: "00s_lin_community", effects: { intelligence: 1 } },
      { text: "转型做电商，在网上卖东西", next: "00s_lin_ecom", effects: { boldness: 1 } }
    ]
  },

  "00s_lin_side": {
    chapter: "第一幕 · 千禧",
    title: "业余建站",
    text: `{narration:你决定不急着辞职。白天上班，晚上做网站。}
{narration:你的日常工作是写企业软件，晚上回到出租屋就钻研网站开发。你用ASP和Access搭了一个简单的本地信息网站。}
{time:2000年}
{narration:半年下来，你的网站"江城热线"有了一些起色。日访问量从几十涨到了几千。虽然没有收入，但你看到了潜力。}
{system|系统:业余建站模式。网站日访问量3000，收入为零。}
{narration:2001年，互联网泡沫破裂，大量互联网公司倒闭。你的前同事觉得你幸运--还好没辞职。但你心里清楚，泡沫破裂之后，才是真正的机会。}
{thought:泡沫破了，竞争少了，成本也低了。现在正是抄底的好时机。}
{narration:你面临一个选择：是继续业余做，还是全职投入？}`,
    choices: [
      { text: "辞职，全力做网站", next: "00s_lin_revenue", effects: { boldness: 2 } },
      { text: "继续业余做，稳扎稳打", next: "00s_lin_community", effects: { intelligence: 1 } },
      { text: "转型做电商", next: "00s_lin_ecom", effects: { boldness: 1 } }
    ]
  },

  "00s_lin_gocity": {
    chapter: "第一幕 · 千禧",
    title: "北上深漂",
    text: `{narration:你决定去北京或深圳，去互联网公司上班。}
{narration:你选择了深圳。2000年的深圳是中国互联网的前沿阵地，腾讯就在这里。}
{narration:你凭借扎实的技术功底，通过了腾讯的面试，成为了一名前端工程师。月薪五千，是江城的两倍半。}
{time:2000-2001年}
{narration:在腾讯的工作让你接触到了中国最前沿的互联网实践。你参与了QQ空间的前期开发，了解了社交产品的设计逻辑。}
{narration:你还认识了一批优秀的同事和行业人士。这些人脉在未来会成为你最重要的资源。}
{dialogue|同事:你觉得互联网的下一个机会在哪里？}
{dialogue|你:我觉得是搜索和电商。搜索解决信息获取的问题，电商解决交易的问题。这两个方向都有巨大的市场。}
{system|系统:大厂经验积累。技术能力提升，人脉网络扩展。}
{narration:2001年，互联网泡沫破裂，腾讯股价暴跌。但你没有被裁，反而因为表现优秀获得了晋升。}
{thought:在大厂学到了很多，但我不想一辈子打工。我知道自己创业的机会快到了。}
{narration:2002年，你做出了一个重要决定。}`,
    onEnter: (state, engine) => {
      state.stats.intelligence += 3;
      state.stats.charisma += 3;
      state.stats.connections += 5;
      state.stats.funds += 60000;
      state.flags.workedAtTencent = true;
    },
    choices: [
      { text: "辞职创业，做搜索引擎", next: "00s_lin_search", effects: { boldness: 2 } },
      { text: "辞职创业，做电商", next: "00s_lin_ecom", effects: { boldness: 1 } },
      { text: "辞职回江城，做本地互联网", next: "00s_lin_revenue", effects: { charisma: 1 } }
    ]
  },

  // ========== 第二幕：浪潮 (2002-2004) ==========

  "00s_lin_revenue": {
    chapter: "第二幕 · 浪潮",
    title: "找到商业模式",
    text: `{narration:你决定做本地生活信息服务，向商家收广告费。}
{narration:你把"江城热线"改版成了一个本地生活门户，重点做餐饮、娱乐、租房和二手交易信息。}
{time:2001-2002年}
{narration:你一家一家地跑商家，说服他们在你的网站上打广告。起初很艰难--大部分老板不知道什么是"网站广告"。}
{dialogue|餐馆老板:你说在你的网站上放我的店名，就有人来吃饭？我自己发传单不就行了？}
{dialogue|你:王老板，发传单只能覆盖附近几条街。但我的网站每天有一万多人访问，他们都是江城的年轻人。您在我这里做广告，等于是全城发传单。}
{narration:你免费给几家餐馆做了一个月的广告。一个月后，有两家餐馆反映确实有新客人是通过网站来的。口碑传开，越来越多的商家愿意付费。}
{system|系统:商业模式验证成功！月广告收入突破5000元。}
{narration:到2002年底，你的网站月收入超过了一万。虽然不多，但已经超过了打工的收入。你正式辞掉了工作，全职做网站。}
{thought:收入有了，但规模太小。我需要找到指数级增长的路径。}
{narration:这时候，一个消息引起了你的注意：2003年，非典可能爆发。}`,
    choices: [
      { text: "提前布局线上服务，迎接非典机遇", next: "00s_lin_sars", effects: { intelligence: 2 } },
      { text: "继续深耕本地市场", next: "00s_lin_local_grow", effects: { charisma: 1 } },
      { text: "转型做电商", next: "00s_lin_ecom", effects: { boldness: 1 } }
    ]
  },

  "00s_lin_community": {
    chapter: "第二幕 · 浪潮",
    title: "社区运营",
    text: `{narration:你决定做论坛社区，先做大用户量。}
{narration:你把网站的重心放在了BBS论坛上。你创建了多个板块：美食、租房、交友、二手交易、情感倾诉……}
{time:2001-2002年}
{narration:为了吸引发帖用户，你每天注册多个马甲，自己发帖回复，制造热闹的气氛。你还策划了一系列线上活动，比如"江城最美店铺评选"、"租房经验大赛"等。}
{narration:你的努力逐渐见效。到2002年中，论坛注册用户突破了五万，日发帖量超过一千。你的网站成为了江城最大的网络社区。}
{system|系统:社区运营成功！注册用户5万，日发帖1000+。}
{narration:一个叫"奶茶妹妹"的网友在美食板块发了一篇探店帖子，被你加精推荐。这篇帖子获得了上千条回复，成为了论坛的第一个"爆款"。}
{thought:社区最重要的是氛围。有了氛围，用户就会自己生产内容，自己吸引新用户。这是一个正向循环。}
{narration:你的社区在江城年轻人中有了知名度。你开始思考如何将流量变现。}`,
    choices: [
      { text: "做广告变现", next: "00s_lin_revenue", effects: { charisma: 1 } },
      { text: "做电商变现", next: "00s_lin_ecom", effects: { boldness: 1 } },
      { text: "迎接非典机遇，做线上服务", next: "00s_lin_sars", effects: { intelligence: 2 } }
    ]
  },

  "00s_lin_ecom": {
    chapter: "第二幕 · 浪潮",
    title: "电商起步",
    text: `{narration:你决定转型做电商，在网上卖东西。}
{narration:2001年，中国的电商还处于非常早期的阶段。淘宝还没诞生，8848已经衰落，只有卓越网和当当网在苦苦支撑。但你知道，电商将成为互联网最大的金矿。}
{narration:你用网站积累的流量，开了一个在线商店。你从汉正街批发商品，然后在网上零售。主要卖手机配件、小电子产品和日用品。}
{time:2001-2002年}
{narration:电商的生意出人意料地好。你的网站在本地有信任度，用户下单后你当天就能送货上门。这种"本地电商"模式在物流不发达的年代非常有竞争力。}
{system|系统:电商业务起步！月销售额突破2万，利润率30%。}
{dialogue|顾客:我在你网站上买的数据线，半小时就送到了。比去电脑城还方便！}
{narration:到2002年底，你的电商月销售额超过了五万。你雇了两个人专门负责打包和送货。}
{thought:本地电商做得不错，但天花板太低。我需要找到更大的市场。}
{narration:2003年，一个改变一切的事件即将到来。}`,
    choices: [
      { text: "提前布局，迎接非典带来的电商爆发", next: "00s_lin_sars", effects: { intelligence: 2 } },
      { text: "继续深耕本地电商", next: "00s_lin_local_grow", effects: { charisma: 1 } },
      { text: "做全国性电商，跟淘宝竞争", next: "00s_lin_ecom_national", require: { boldness: 8 }, effects: { boldness: 2 } }
    ]
  },

  "00s_lin_search": {
    chapter: "第二幕 · 浪潮",
    title: "搜索之路",
    text: `{narration:你决定做搜索引擎。}
{narration:2002年，百度刚刚推出了自己的搜索引擎，Google还没有进入中国。你意识到搜索将成为互联网的入口。}
{narration:你组建了一个三人团队，开始开发搜索引擎。你的技术方向是中文分词和网页排名算法。}
{time:2002-2003年}
{narration:经过一年的开发，你的搜索引擎"搜吧"上线了。虽然在技术上不如百度，但你的搜索结果在某些垂直领域（如本地信息）比百度更精准。}
{system|系统:搜索引擎上线！日搜索量5000+。}
{narration:你知道，正面与百度竞争是不现实的。但你可以在垂直搜索领域找到差异化优势。}
{thought:通用搜索打不过百度，但我可以做本地搜索、购物搜索等垂直领域。}
{narration:2003年，非典爆发，线上搜索需求暴增。你的搜索引擎迎来了转机。}`,
    choices: [
      { text: "转向本地搜索，做垂直领域", next: "00s_lin_sars", effects: { intelligence: 1 } },
      { text: "继续做通用搜索，跟百度硬刚", next: "00s_lin_search_vs_baidu", require: { boldness: 9, intelligence: 10 }, effects: { boldness: 2 } }
    ]
  },

  // ========== 第三幕：非典机遇 (2003) ==========

  "00s_lin_sars": {
    chapter: "第三幕 · 机遇",
    title: "非典之年",
    text: `{narration:2003年春天，非典疫情爆发。}
{narration:城市进入了半封锁状态，学校停课，商店关门，人们被困在家里。线下经济遭受重创，但线上经济却迎来了爆发式增长。}
{narration:你早就预见了这一切。在非典爆发前，你就提前布局了线上服务：线上购物、线上信息发布、线上社区交流。}
{system|系统:非典疫情爆发！线上需求暴增。宿主的提前布局将获得巨大回报。}
{narration:当其他商家还在手忙脚乱应对疫情时，你的网站流量暴增了五倍。被困在家里的人们通过你的网站获取信息、购买商品、交流互动。}
{dialogue|用户留言:多亏了你们的网站，我在家里也能买到生活用品。谢谢！}
{narration:你的电商订单量暴增，每天有上百单。你的送货员穿着防护服穿梭在空旷的街道上，成为了这座城市最忙碌的人。}
{time:2003年下半年}
{narration:非典过后，用户的线上消费习惯已经养成。你的网站流量和订单量虽然有所回落，但仍然是非典前的三倍。}
{thought:非典改变了中国人的消费习惯。线上经济从此起飞，再也回不去了。}
{narration:你的网站在非典期间证明了价值，也获得了投资人的关注。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 200000;
      state.stats.intelligence += 2;
      state.stats.reputation += 10;
      state.flags.sarsOpportunity = true;
    },
    choices: [
      { text: "融资扩张，做大平台", next: "00s_lin_funding", require: { charisma: 7 }, effects: { charisma: 2 } },
      { text: "不融资，用利润滚动发展", next: "00s_lin_bootstrap_grow", effects: { intelligence: 1 } },
      { text: "卖掉网站，套现离场", next: "00s_lin_exit", effects: { boldness: 1 } }
    ]
  },

  "00s_lin_local_grow": {
    chapter: "第三幕 · 机遇",
    title: "深耕本地",
    text: `{narration:你选择继续深耕本地市场。}
{time:2002-2003年}
{narration:你把"江城热线"做成了江城最大的本地生活平台。你覆盖了餐饮、娱乐、租房、二手交易、招聘等各个领域。}
{narration:非典期间，你的平台发挥了重要作用，为困在家中的市民提供了生活信息服务。非典过后，你的用户量翻了一倍。}
{system|系统:本地生活平台稳步发展。注册用户10万，月收入3万。}
{narration:你的平台在江城有了极高的知名度。几乎每个上网的江城人都知道"江城热线"。}
{thought:本地市场虽然不如全国市场大，但竞争也小。我在江城就是老大。}
{narration:你面临一个选择：是继续深耕本地，还是向其他城市扩张？}`,
    choices: [
      { text: "向其他城市扩张", next: "00s_lin_funding", require: { charisma: 7 }, effects: { charisma: 1 } },
      { text: "继续深耕江城，做深做透", next: "00s_lin_bootstrap_grow", effects: { intelligence: 1 } },
      { text: "转型做全国性电商", next: "00s_lin_ecom_national", require: { boldness: 8 }, effects: { boldness: 2 } }
    ]
  },

  "00s_lin_ecom_national": {
    chapter: "第三幕 · 机遇",
    title: "全国电商",
    text: `{narration:你决定做全国性电商，与淘宝竞争。}
{narration:2003年，淘宝诞生。马云宣布淘宝三年免费，直接挑战eBay易趣。你知道，中国电商的战国时代即将到来。}
{narration:你没有选择跟淘宝正面竞争C2C市场，而是选择做B2C--自营电商。你专注于3C数码产品，这是一个客单价高、标准化程度高的品类。}
{time:2003-2004年}
{narration:你的全国电商网站"逆流商城"上线了。你从深圳的电子市场进货，通过快递发往全国。}
{narration:虽然规模远不如淘宝和京东，但你的3C专业度和售后服务在细分市场建立了口碑。}
{system|系统:全国电商启动！月销售额10万，覆盖全国20个城市。}
{thought:3C是京东的领域，但京东现在还很小。如果我能在这个品类做到极致，就能分一杯羹。}
{narration:你的电商业务需要大量资金来扩张。你开始考虑融资。}`,
    choices: [
      { text: "融资扩张", next: "00s_lin_funding", require: { charisma: 7 }, effects: { charisma: 2 } },
      { text: "用利润滚动发展", next: "00s_lin_bootstrap_grow", effects: { intelligence: 1 } },
      { text: "被大公司收购", next: "00s_lin_exit", effects: { boldness: 1 } }
    ]
  },

  "00s_lin_search_vs_baidu": {
    chapter: "第三幕 · 机遇",
    title: "搜索之战",
    text: `{narration:你决定跟百度正面竞争。}
{narration:这是一个极其大胆的决定。2003年的百度已经获得了市场领先地位，背后有Google的技术支持和强大的资本。}
{time:2003-2004年}
{narration:你的搜索引擎"搜吧"在技术和市场份额上都远远落后于百度。你的团队只有十人，而百度有数百人。}
{narration:你试图通过差异化策略--比如更精准的本地搜索、更干净的搜索结果页面（不卖广告位）--来吸引用户。但效果有限。}
{system|系统:搜索之战陷入苦战。市场份额不足2%。}
{narration:到2004年，百度占据了70%以上的市场份额，你的"搜吧"只有不到2%。你面临着资金耗尽、团队流失的困境。}
{thought:搜索这场仗，终究还是太大了。我高估了自己的能力，低估了百度的护城河。}
{narration:你需要做出一个痛苦的决定。}`,
    choices: [
      { text: "转型做垂直搜索（购物/本地）", next: "00s_lin_funding", effects: { intelligence: 2 } },
      { text: "卖掉搜吧，及时止损", next: "00s_lin_exit", effects: { boldness: 1 } },
      { text: "死扛到底，决不放弃", next: "00s_lin_search_fail", effects: { boldness: 1 } }
    ]
  },

  // ========== 第四幕：爆发 (2004-2007) ==========

  "00s_lin_funding": {
    chapter: "第四幕 · 爆发",
    title: "融资扩张",
    text: `{narration:你决定融资扩张。}
{narration:2004年，中国互联网迎来了第二波热潮。VC们到处寻找下一个百度、下一个腾讯。你的网站虽然规模不大，但商业模式清晰，用户增长健康。}
{narration:你写了一份商业计划书，开始接触投资机构。经过三个月的路演，你拿到了一家知名VC的五百万美元A轮融资。}
{system|系统:A轮融资完成！500万美元，出让25%股权。}
{narration:拿到融资后，你迅速扩张。你把业务从江城拓展到了武汉、长沙、郑州等华中城市。你的团队从十人扩大到了五十人。}
{time:2004-2006年}
{narration:你的平台在多个城市站稳了脚跟。到2006年，你的月活用户超过了两百万，年营收超过五千万。}
{narration:但你面临着越来越激烈的竞争。58同城、大众点评等全国性平台开始进入你的市场。你需要做出战略选择。}
{thought:全国巨头来了。我要么跟他们正面竞争，要么找到一个他们看不上或者不擅长的领域。}
{narration:你面临一个关键的战略抉择。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 30000000;
      state.stats.charisma += 3;
      state.stats.connections += 5;
      state.stats.reputation += 10;
      state.flags.gotFunding = true;
    },
    choices: [
      { text: "跟全国巨头正面对抗", next: "00s_lin_war", require: { boldness: 9 }, effects: { boldness: 2 } },
      { text: "转型做垂直领域，避开巨头", next: "00s_lin_vertical", effects: { intelligence: 2 } },
      { text: "与巨头合并，加入大平台", next: "00s_lin_merge", require: { charisma: 9 }, effects: { charisma: 1 } }
    ]
  },

  "00s_lin_bootstrap_grow": {
    chapter: "第四幕 · 爆发",
    title: "滚动发展",
    text: `{narration:你选择不融资，用利润滚动发展。}
{time:2003-2006年}
{narration:你的网站靠着扎实的收入稳步发展。虽然没有融资的助推，但你的利润率很高，现金流健康。}
{narration:你把利润持续投入到产品优化和市场拓展中。到2006年，你的月活用户达到了五十万，年营收超过一千万，利润超过三百万。}
{system|系统:滚动发展成功。年利润300万，现金流健康。}
{narration:你虽然没有成为全国性的巨头，但在华中地区，你的平台是当之无愧的王者。}
{thought:不融资的好处是完全自主。我不需要看投资人的脸色，不需要为了增长而烧钱。}
{narration:到2007年，你站在了新的十字路口。全国性巨头正在蚕食你的市场，你需要做出选择。}`,
    choices: [
      { text: "坚守本地，深耕细作", next: "00s_lin_ending_local_king" },
      { text: "融资反攻，对抗巨头", next: "00s_lin_war", require: { boldness: 8 }, effects: { boldness: 2 } },
      { text: "卖掉公司，套现离场", next: "00s_lin_exit", effects: { charisma: 1 } }
    ]
  },

  "00s_lin_exit": {
    chapter: "第四幕 · 爆发",
    title: "套现离场",
    text: `{narration:你决定卖掉公司，套现离场。}
{narration:2004年，一家全国性互联网公司看中了你的平台，提出以两千万的价格收购。}
{dialogue|收购方:你的平台在华中地区有很好的基础。我们愿意出2000万收购，你的团队整体保留。}
{narration:你认真考虑了收购要约。两千万在2004年是一笔巨款。而且你知道，随着全国巨头的进入，本地平台的生存空间会越来越小。}
{dialogue|你:可以。但我有一个条件--我的团队必须整体保留，职位和待遇不低于现有水平。}
{system|系统:公司被收购！套现2000万，团队整体保留。}
{narration:收购完成后，你在收购方公司担任了华中区总经理。你用套现的钱做了多元化投资。}
{thought:适时的退出，也是一种智慧。拿着两千万做投资，比在红海里厮杀更舒服。}
{narration:你拿着两千万，开始思考接下来的投资方向。}`,
    choices: [
      { text: "投资房地产", next: "00s_lin_ending_realestate_investor", effects: { intelligence: 1 } },
      { text: "做天使投资人", next: "00s_lin_ending_angel", effects: { charisma: 1 } },
      { text: "重新创业，做移动互联网", next: "00s_lin_ending_restart", require: { boldness: 9 }, effects: { boldness: 2 } }
    ]
  },

  "00s_lin_vertical": {
    chapter: "第四幕 · 爆发",
    title: "垂直深耕",
    text: `{narration:你决定转型做垂直领域，避开全国巨头的正面竞争。}
{narration:你选择了"本地餐饮"作为垂直方向。你的平台专注于餐饮信息、用户评价和在线订餐。}
{time:2005-2007年}
{narration:你的餐饮平台在华中几个城市迅速铺开。你建立了一套完善的餐厅信息库和用户评价体系，为消费者提供了有价值的参考。}
{narration:你还推出了在线订餐服务，用户可以在你的平台上直接下单点外卖。这在2005年是非常超前的服务。}
{system|系统:垂直餐饮平台成功！覆盖5个城市，合作餐厅3000家，月订单5万+。}
{narration:到2007年，你的平台年营收超过三千万，利润超过五百万。你在餐饮垂直领域做到了华中第一。}
{thought:大众点评做全国，我就做华中。不贪大求全，在垂直领域做到极致。}
{narration:2007年，你的公司面临一个新的选择。}`,
    choices: [
      { text: "继续深耕餐饮垂直", next: "00s_lin_ending_vertical_king" },
      { text: "扩展到更多垂直领域", next: "00s_lin_ending_platform", require: { intelligence: 10 }, effects: { intelligence: 1 } },
      { text: "接受巨头收购", next: "00s_lin_ending_acquired_rich", require: { charisma: 9 } }
    ]
  },

  "00s_lin_war": {
    chapter: "第四幕 · 爆发",
    title: "正面交锋",
    text: `{narration:你决定跟全国巨头正面对抗。}
{time:2005-2007年}
{narration:58同城和大众点评大举进入华中市场。他们带着数亿资金，疯狂补贴用户和商家，试图用钱砸出市场份额。}
{narration:你也不甘示弱。你利用本地优势和用户忠诚度，打了一场漂亮的防御战。你的用户留存率远高于全国平台，因为你的服务更接地气。}
{narration:但巨头的资金优势是无解的。你的市场份额从70%下滑到了50%，然后是40%。你虽然在本地仍然领先，但优势在缩小。}
{system|系统:与巨头的战争进入胶着状态。市场份额40%，利润下滑。}
{narration:到2007年，你面临着资源耗尽的风险。你需要做出最终决策。}
{thought:跟巨头打消耗战是最蠢的策略。我需要找到差异化优势，或者改变游戏规则。}`,
    onEnter: (state, engine) => {
      state.stats.boldness += 3;
      state.stats.reputation += 10;
    },
    choices: [
      { text: "差异化竞争，做巨头做不到的", next: "00s_lin_ending_differentiated", effects: { intelligence: 2 } },
      { text: "接受合并，加入巨头生态", next: "00s_lin_merge", require: { charisma: 9 } },
      { text: "死战到底，鱼死网破", next: "00s_lin_ending_war casualty", require: { boldness: 10 } }
    ]
  },

  "00s_lin_merge": {
    chapter: "第四幕 · 爆发",
    title: "合并共赢",
    text: `{narration:你选择与巨头合并，加入大平台。}
{narration:一家全国性平台提出了合并方案：你的公司估值八千万，合并后你担任华中区负责人，保留15%的股权。}
{dialogue|巨头代表:你的团队和本地资源是我们看重的。合并后，你的平台将成为我们在华中的主力。}
{narration:你认真考虑了合并方案。虽然出让了控制权，但你的事业版图扩大了，个人财富也实现了跃升。}
{system|系统:合并完成！公司估值8000万，宿主任华中区负责人。}
{time:2007-2008年}
{narration:合并后，你利用大平台的资源，把华中业务做到了新的高度。你的个人股权价值超过了一千万。}
{thought:合并不是认输，而是共赢。借助大平台的力量，我做到了自己做不到的事。}
{narration:2008年，全球金融危机来袭。你的大平台也受到了冲击。你面临新的选择。}`,
    choices: [
      { text: "留在平台，共渡难关", next: "00s_lin_ending_platform_vp" },
      { text: "套现离职，转投其他领域", next: "00s_lin_ending_cash_out", effects: { boldness: 1 } }
    ]
  },

  "00s_lin_search_fail": {
    chapter: "第四幕 · 爆发",
    title: "搜索败局",
    text: `{narration:你选择死扛到底，决不放弃搜索引擎。}
{time:2004-2006年}
{narration:你把所有资源都投入到了搜索引擎的研发中。但百度的领先优势太大了，你的市场份额不升反降。}
{narration:到2006年，百度已经占据了80%的市场份额，你的"搜吧"只剩下不到1%。你的资金耗尽，核心工程师纷纷离职。}
{system|系统:搜索之战失败。公司濒临破产。}
{narration:2007年，你不得不关闭了搜索引擎。你欠了一屁股债，团队解散。}
{thought:我太自大了。以为穿越者的知识就能打败百度的技术积累和资本优势。搜索这场仗，从一开始就不该打。}
{narration:你从失败中吸取了教训，开始思考下一步该做什么。}`,
    choices: [
      { text: "从头再来，做本地互联网", next: "00s_lin_ending_comeback", effects: { boldness: 2 } },
      { text: "放弃创业，回去上班", next: "00s_lin_ending_defeat" }
    ]
  },

  // ========== 第五幕：终局结局 ==========

  "00s_lin_ending_local_king": {
    chapter: "终章 · 逆流十年",
    title: "本地之王",
    isEnding: true,
    endingRank: "great",
    endingEra: "00s",
    endingTitle: "本地之王",
    text: `{narration:你选择坚守本地，深耕细作。}
{time:2008-2010年}
{narration:全国巨头虽然在你的市场里搅局，但始终无法完全取代你的地位。因为你的服务更本地化、更接地气、更懂用户。}
{narration:到2010年，你的平台仍然是华中地区最大的本地生活平台。年营收五千万，利润一千万。}
{system|系统:最终评价--辉煌。你是华中互联网的本地之王。}
{narration:你虽然没有成为全国性的巨头，但你在自己的地盘上做到了最好。你的公司养活了几十个家庭，服务了数百万用户。}
{thought:不是每个人都需要做全国第一。在自己的领域做到极致，也是一种成功。}`
  },

  "00s_lin_ending_realestate_investor": {
    chapter: "终章 · 逆流十年",
    title: "地产投资人",
    isEnding: true,
    endingRank: "legendary",
    endingEra: "00s",
    endingTitle: "地产投资人",
    text: `{narration:你选择用套现的钱投资房地产。}
{time:2004-2010年}
{narration:你知道中国房地产将迎来史上最大的上涨周期。你把两千万全部投入了房地产，在江城、武汉和深圳买了大量房产和地皮。}
{narration:到2010年，你的房产总价值超过了两亿。六年间翻了十倍。}
{system|系统:最终评价--传奇。房地产投资让你的财富翻了十倍。}
{narration:你成为了江城最富有的投资人之一。你的房产每年带来的租金收入超过五百万，而且还在持续升值。}
{thought:穿越者最大的优势，就是知道哪些资产会涨。房地产是2000年代最确定的投资机会。}`
  },

  "00s_lin_ending_angel": {
    chapter: "终章 · 逆流十年",
    title: "天使投资人",
    isEnding: true,
    endingRank: "great",
    endingEra: "00s",
    endingTitle: "天使投资人",
    text: `{narration:你选择做天使投资人。}
{time:2004-2010年}
{narration:你用套现的两千万做天使投资，专门投资早期互联网项目。凭借着对行业趋势的精准判断，你投资了多个明星项目。}
{narration:你投资的十个项目中，有三个估值翻了十倍以上，一个成功上市。你的投资组合总价值超过了一亿。}
{system|系统:最终评价--辉煌。你用投资的方式参与了中国互联网的黄金十年。}
{narration:你不仅仅给钱，还给经验、资源和指导。很多你投资的创业者后来成为了各自领域的领军人物。}
{thought:做产品改变了一个行业，做投资改变了整个生态。后者的影响力，远大于前者。}`
  },

  "00s_lin_ending_restart": {
    chapter: "终章 · 逆流十年",
    title: "再战江湖",
    isEnding: true,
    endingRank: "legendary",
    endingEra: "00s",
    endingTitle: "再战江湖",
    text: `{narration:你选择重新创业，做移动互联网。}
{time:2008-2010年}
{narration:2008年，智能手机开始普及。你看到了移动互联网的浪潮，决定重新创业。}
{narration:你投入了一千万，成立了一家移动互联公司。你的第一个产品是一款本地生活APP--把之前的网站经验移植到了手机上。}
{narration:到2010年，你的APP用户突破了一百万。你再次站在了时代的风口上。}
{system|系统:最终评价--传奇。真正的创业者永远不会停下脚步。}
{narration:你从互联网时代走到了移动互联网时代，始终走在时代的前沿。你的故事证明了，一个优秀的创业者可以跨越多个时代。}
{thought:穿越者最大的财富不是钱，而是看到趋势的能力。只要趋势看得准，任何时候都可以重新开始。}`
  },

  "00s_lin_ending_vertical_king": {
    chapter: "终章 · 逆流十年",
    title: "垂直之王",
    isEnding: true,
    endingRank: "great",
    endingEra: "00s",
    endingTitle: "垂直之王",
    text: `{narration:你选择继续深耕餐饮垂直领域。}
{time:2008-2010年}
{narration:你的餐饮平台在华中地区做到了绝对领先。合作餐厅超过一万家，月订单超过五十万单。}
{narration:你还推出了餐饮SaaS系统，帮助餐厅管理订单、库存和会员。这一业务成为了新的增长引擎。}
{system|系统:最终评价--辉煌。你是华中餐饮互联网的绝对王者。}
{narration:你的公司年营收超过一亿，利润两千万。你在垂直领域的深度，让全国巨头也无法撼动你的地位。}
{thought:做垂直的好处是，巨头看不上你的市场，你的竞争压力小。在这个小池塘里，你就是最大的鱼。}`
  },

  "00s_lin_ending_platform": {
    chapter: "终章 · 逆流十年",
    title: "平台升级",
    isEnding: true,
    endingRank: "legendary",
    endingEra: "00s",
    endingTitle: "平台升级",
    text: `{narration:你选择扩展到更多垂直领域。}
{time:2008-2010年}
{narration:你从餐饮扩展到了美容、健身、教育培训等多个垂直领域。你的平台成为了华中地区最大的本地生活服务平台。}
{narration:到2010年，你的平台覆盖了十个城市，月活用户超过五百万，年营收超过三亿。你的公司估值超过二十亿。}
{system|系统:最终评价--传奇。从单一垂直到多领域平台，你完成了华丽升级。}
{narration:你的平台成为了华中地区互联网的基础设施。无数商家和消费者通过你的平台连接。}
{thought:垂直是入口，平台是生态。入口做好，生态自然就来了。}`
  },

  "00s_lin_ending_acquired_rich": {
    chapter: "终章 · 逆流十年",
    title: "被收购",
    isEnding: true,
    endingRank: "great",
    endingEra: "00s",
    endingTitle: "被收购",
    text: `{narration:你选择接受巨头收购。}
{time:2008年}
{narration:一家全国性互联网巨头以一亿五千万的价格收购了你的公司。你个人套现超过五千万。}
{system|系统:最终评价--辉煌。在最佳时机退出，获得了最大回报。}
{narration:你用套现的钱做了多元化投资，过着财务自由的生活。你还成为了几家创业公司的顾问，用自己的经验帮助年轻人。}
{thought:适时的退出比盲目的坚持更需要智慧。五千万足够了，剩下的时间用来享受人生。}`
  },

  "00s_lin_ending_differentiated": {
    chapter: "终章 · 逆流十年",
    title: "差异化突围",
    isEnding: true,
    endingRank: "great",
    endingEra: "00s",
    endingTitle: "差异化突围",
    text: `{narration:你选择差异化竞争，做巨头做不到的事。}
{time:2007-2010年}
{narration:你找到了巨头的软肋--本地化深度服务。全国平台虽然覆盖广，但缺乏对本地市场的深度理解和人脉关系。}
{narration:你建立了一支本地化的地推团队，深入每一个社区、每一条街道，手把手地教商家使用你的平台。这种"笨功夫"是全国平台不愿意做也做不好的。}
{narration:到2010年，你的平台在华中地区不仅没有被巨头挤垮，反而市场份额回升到了60%。你的年营收超过一亿。}
{system|系统:最终评价--辉煌。用差异化策略在巨头的夹缝中杀出了一条血路。}
{narration:你证明了，即使面对巨头，只要有差异化优势，小公司也能活得很好。}
{thought:巨头有大公司的优势，也有大公司的弱点。找到他们的弱点，就是我的机会。}`
  },

  "00s_lin_ending_war casualty": {
    chapter: "终章 · 逆流十年",
    title: "惨胜",
    isEnding: true,
    endingRank: "bad",
    endingEra: "00s",
    endingTitle: "惨胜",
    text: `{narration:你选择死战到底，与巨头鱼死网破。}
{time:2007-2009年}
{narration:你把所有的资源都投入到了与巨头的战争中。你烧掉了所有的利润，借了大量贷款，甚至抵押了房子。}
{narration:最终，你在华中市场勉强守住了30%的份额。但代价是惨重的--你的公司负债累累，团队疲惫不堪，你自己也身心俱疲。}
{system|系统:最终评价--失败。虽然守住了市场，但付出了太大代价。}
{narration:2009年，全球金融危机来袭。你的公司资金链断裂，不得不大幅裁员。你虽然保住了公司，但规模缩水了一半。}
{thought:跟巨头打消耗战是最蠢的策略。我赢了战役，却输了战争。}
{narration:你从这场战争中吸取了血的教训：永远不要跟比你强大十倍的对手正面硬刚。}`,
  },

  "00s_lin_ending_platform_vp": {
    chapter: "终章 · 逆流十年",
    title: "平台高管",
    isEnding: true,
    endingRank: "good",
    endingEra: "00s",
    endingTitle: "平台高管",
    text: `{narration:你选择留在平台，共渡难关。}
{time:2008-2010年}
{narration:金融危机期间，你帮助平台稳住了华中市场。你的能力和忠诚得到了认可，被提升为平台副总裁。}
{narration:到2010年，你的平台成功上市。你持有的股权价值超过了两千万。你的年薪加奖金超过三百万。}
{system|系统:最终评价--良好。从创业者到大公司高管，你找到了新的舞台。}
{narration:你虽然不再是自己的老板，但你在更大的平台上发挥了更大的影响力。你管理的团队从几十人扩大到了几百人。}
{thought:创业有创业的精彩，打工有打工的安稳。在合适的时间做合适的选择，这就是智慧。}`
  },

  "00s_lin_ending_cash_out": {
    chapter: "终章 · 逆流十年",
    title: "套现离场",
    isEnding: true,
    endingRank: "good",
    endingEra: "00s",
    endingTitle: "套现离场",
    text: `{narration:你选择套现离职，转投其他领域。}
{time:2008年}
{narration:你在金融危机前套现了大部分股权，拿到了一千五百万现金。你离开了大平台，开始了新的人生。}
{narration:你用部分资金在海南买了一栋别墅，部分资金做了稳健投资。每年的被动收入超过一百万。}
{system|系统:最终评价--良好。及时套现，享受人生。}
{narration:你过上了半退休的生活，偶尔做做天使投资，大部分时间陪伴家人和旅行。}
{thought:人生不只有事业。赚够了，就该享受生活。这才是穿越的真正意义。}`
  },

  "00s_lin_ending_comeback": {
    chapter: "终章 · 逆流十年",
    title: "东山再起",
    isEnding: true,
    endingRank: "great",
    endingEra: "00s",
    endingTitle: "东山再起",
    text: `{narration:你选择从头再来，做本地互联网。}
{time:2008-2010年}
{narration:搜索失败后，你背负着债务回到江城。但你没有放弃。你利用之前积累的人脉和经验，重新做了一个本地生活平台。}
{narration:这一次，你更加务实。你不再追求大而全，而是专注于做深做透一个垂直领域--本地餐饮。}
{narration:到2010年，你的新平台在江城餐饮领域做到了第一。月活用户五十万，年营收一千万。你不仅还清了债务，还重新站了起来。}
{system|系统:最终评价--辉煌。从失败中东山再起，你证明了自己的韧性。}
{narration:你的故事激励了无数创业者。你证明了，真正的创业者不怕失败，只怕放弃。}
{dialogue|年轻创业者:林总，您搜索失败后是怎么走出来的？}
{dialogue|你:很简单--承认失败，总结教训，从头再来。创业最大的敌人不是失败，而是不敢再试。}
{thought:穿越者的记忆没能让我赢下搜索之战。但失败教会了我比成功更多的东西。}`
  },

  "00s_lin_ending_defeat": {
    chapter: "终章 · 逆流十年",
    title: "归于平淡",
    isEnding: true,
    endingRank: "bad",
    endingEra: "00s",
    endingTitle: "归于平淡",
    text: `{narration:你选择放弃创业，回去上班。}
{narration:搜索引擎失败后，你心灰意冷。你找了一家软件公司，重新做起了程序员。月薪八千，比穿越前好一些，但远不如创业时的收入。}
{system|系统:最终评价--失败。穿越者的优势被浪费了。}
{narration:你每天朝九晚五，按时上下班。偶尔想起曾经的创业岁月，心中五味杂陈。}
{narration:到2010年，你看到移动互联网的浪潮再次涌来，心中有一丝冲动。但上一次失败的阴影还在，你没有勇气再迈出那一步。}
{thought:我知道机会就在眼前，但我已经没有勇气了。穿越给了我地图，但我迷失在了路上。}
{narration:你的穿越之旅，以平淡告终。}`
  }
});
