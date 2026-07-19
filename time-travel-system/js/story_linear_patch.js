// ============================================================
//  逆流 · 穿越逆袭系统 - 线性剧情补丁（延长短路径）
// ============================================================

registerNodes({

  // ========== 90年代补丁：延长中间路径 ==========

  "90s_lin_wholesale": {
    chapter: "第三幕 · 扩张",
    title: "批发大王",
    text: `{narration:你决定做批发生意，给其他零售商供货。}
{narration:你在江城批发市场租了一个大档口，从广州、义乌、深圳进货，然后批发给江城及周边县城的零售商。}
{time:1992-1994年}
{narration:你的批发生意迅速做大。你的货源稳定、价格低、品种全，很快成为了江城最大的批发商之一。}
{narration:你的客户覆盖了周边十几个县城的几千家小商店。每天的出货量以卡车计算。}
{system|系统:批发业务蒸蒸日上！年营业额超过300万，净利润超过30万。}
{narration:你还建立了一个物流配送网络，用自己的货车给客户送货上门。这在当时是非常超前的服务。}
{dialogue|客户老王:林老板，你这送货上门的服务太方便了。以后我家的货全从你这里进。}
{narration:1994年，你的批发业务已经非常成熟。你开始思考下一步的发展方向。}
{thought:批发做大了，要么往上游走开工厂，要么往下游走开零售连锁。}
{time:1995年}
{narration:一个消息让你警觉：几家全国性的批发商开始进入华中市场。他们的规模更大、价格更低。你的利润空间正在被压缩。}
{narration:你需要做出战略调整。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 300000;
      state.stats.intelligence += 2;
      state.stats.charisma += 2;
      state.stats.connections += 5;
    },
    choices: [
      { text: "开连锁超市，做零售", next: "90s_lin_supermarket", effects: { boldness: 1 } },
      { text: "开工厂，做自有品牌", next: "90s_lin_factory", effects: { intelligence: 1 } },
      { text: "继续做大批发，垄断渠道", next: "90s_lin_wholesale_grow", effects: { charisma: 2 } }
    ]
  },

  "90s_lin_wholesale_grow": {
    chapter: "第三幕 · 扩张",
    title: "渠道之争",
    text: `{narration:你决定继续做大批发，与全国批发商正面竞争。}
{time:1995-1996年}
{narration:你投入大量资金扩大仓储和物流网络。你的配送车队从五辆增加到了二十辆，覆盖了整个华中地区。}
{narration:你还拿到了多个知名品牌的省级代理权。这意味着华中地区所有的零售商，要进这些品牌的货，都必须经过你。}
{system|系统:省级代理权获取成功！垄断了10个品牌的华中渠道。}
{narration:全国批发商发现正面竞争打不过你，开始用价格战来挤压你的利润。你不得不降低价格来保住客户。}
{dialogue|竞争对手代表:林老板，何必硬扛呢？大家各退一步，利润分一分不就行了？}
{dialogue|你:不用。我的优势不是价格，是服务和渠道深度。你们做不到我这么细的服务。}
{thought:价格战是最低级的竞争。我要用服务壁垒来对抗全国批发商的价格优势。}
{narration:到1996年底，你成功守住了华中市场。全国批发商退出了三个品牌省级代理权的竞争。你的年营业额突破了一千万。}
{narration:但你意识到，批发的天花板到了。你需要寻找新的增长点。}`,
    choices: [
      { text: "转型开连锁超市", next: "90s_lin_supermarket", effects: { boldness: 1 } },
      { text: "开工厂做自有品牌", next: "90s_lin_factory", effects: { intelligence: 1 } },
      { text: "维持现状，做稳赚的批发王", next: "90s_lin_ending_wholesale_king" }
    ]
  },

  "90s_lin_supermarket": {
    chapter: "第四幕 · 风暴",
    title: "连锁超市",
    text: `{narration:你决定开连锁超市。}
{time:1995-1996年}
{narration:你在江城开了第一家大型超市。这是江城第一家真正意义上的现代超市--自选购物、明码标价、统一收银。开业当天，人山人海，排队结账的人从收银台排到了门口。}
{narration:你的超市模式大获成功。一年内开了三家，两年内开了八家。你的"逆流超市"成了江城最大的零售连锁。}
{system|系统:连锁超市扩张成功！8家门店，年营业额超过2000万。}
{narration:1997年，亚洲金融风暴席卷而来。很多企业倒闭，但你的超市因为主打日用品，需求刚性，受影响不大。}
{dialogue|李经理:老林，这次金融风暴很厉害。好几个跟百货大楼合作的供应商都倒了。你的超市怎么样？}
{dialogue|你:没问题。日用品是刚需，经济再差人也要买东西。而且我手里有现金，没有负债。}
{narration:在别人收缩的时候，你反而逆势扩张。你低价收购了几家倒闭的商铺，扩大了自己的版图。}
{thought:危机就是机会。别人恐惧时我贪婪，这句话放在什么时候都管用。}
{time:1998-1999年}
{narration:金融风暴过后，你的超市逆势增长。到1999年，你拥有了十五家门店，年营业额超过五千万。}
{narration:但你也意识到，单靠区域市场，增长空间有限。你需要做出最终的战略决策。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 3000000;
      state.stats.charisma += 3;
      state.stats.boldness += 2;
      state.stats.reputation += 10;
    },
    choices: [
      { text: "继续扩张，做全省连锁", next: "90s_lin_ending_retail_empire" },
      { text: "引入战略投资，做全国连锁", next: "90s_lin_ending_retail_partner", require: { charisma: 9 } },
      { text: "卖掉超市，转投其他领域", next: "90s_lin_ending_diversified" }
    ]
  },

  "90s_lin_shop": {
    chapter: "第三幕 · 扩张",
    title: "开店当老板",
    text: `{narration:你决定开一家正规的商铺。}
{narration:你在江城最繁华的商业街上租了一间三十平米的门面，开了一家综合日用品店。}
{narration:凭着之前摆地摊和做贸易积累的经验，你的选品眼光精准，进货渠道稳定，价格又有竞争力。开业第一个月，营业额就超过了三万块。}
{time:1992-1994年}
{narration:你的生意越做越好。你从一家店开到了三家店，从日用品扩展到了家电、服装和食品。}
{system|系统:商铺经营成功！3家门店，年营业额超过100万。}
{narration:你还遇到了一个重要的人--李经理，江城百货大楼的采购经理。他对你的经营能力很欣赏，主动提出合作。}
{dialogue|李经理:小林，你做生意有一套。百货大楼想跟你签供货协议，你给我们供日用品，价格给你优惠。}
{dialogue|你:李经理，合作没问题。但我想的不只是供货--我想在百货大楼里开专柜。}
{narration:李经理被你的野心震住了，但他同意了。你在百货大楼开了第一个专柜，生意火爆。}
{time:1995年}
{narration:你的商铺发展到了五家门店加三个百货大楼专柜。年营业额超过了两百万。但竞争也在加剧--越来越多的个体户开始模仿你的模式。}
{thought:商铺做到了这个规模，接下来要么开连锁超市，要么做批发，要么开工厂。我需要选择一条路走到底。}
{narration:你面临一个重要的战略选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 200000;
      state.stats.charisma += 3;
      state.stats.reputation += 5;
      state.stats.connections += 3;
      state.flags.metLiManager = true;
    },
    choices: [
      { text: "开连锁超市", next: "90s_lin_supermarket", effects: { boldness: 2 } },
      { text: "做批发，建渠道", next: "90s_lin_wholesale", effects: { intelligence: 1 } },
      { text: "开工厂，自产自销", next: "90s_lin_factory", effects: { boldness: 1 } }
    ]
  },

  "90s_lin_factory": {
    chapter: "第三幕 · 扩张",
    title: "办厂兴业",
    text: `{narration:你决定开工厂，做实业。}
{narration:你在江城郊区租了一间旧厂房，招了二十个工人，开了一家日用品加工厂。你的产品主要是毛巾、袜子、内衣等纺织品。}
{narration:凭着之前做批发建立的渠道，你的产品不愁销路。而且自己生产自己卖，利润比从别人那里进货高出一倍。}
{time:1994-1995年}
{narration:你的工厂越做越大。从二十人扩大到一百人，从一间厂房扩大到三间。你的产品不仅在国内卖，还开始接外贸订单。}
{system|系统:工厂经营成功！员工100人，年产值超过500万。}
{narration:一个港商找上门来，想下一笔大额外贸订单。但这需要你扩大产能，投入大量资金。}
{dialogue|港商:林老板，你这个品质不错。我给你下五十万的订单，但你要保证三个月内交货。能做到吗？}
{dialogue|你:能。但我需要预付款。}
{dialogue|港商:没问题，预付三成。}
{narration:你接下了港商的大单，开始扩大产能。工厂从一百人扩大到三百人，日夜不停赶工。三个月后，你按时交了货，港商非常满意。}
{time:1996年}
{narration:你的工厂年产值突破了一千万。但你也面临着新的挑战：劳动力成本在上升，环保要求在提高，外贸市场竞争在加剧。}
{thought:工厂做大了，但天花板也看得见了。我需要决定接下来的方向。}
{narration:你面临一个关键的战略选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 800000;
      state.stats.intelligence += 2;
      state.stats.charisma += 1;
      state.stats.reputation += 5;
    },
    choices: [
      { text: "接大单，扩大产能做出口", next: "90s_lin_export", effects: { boldness: 2 } },
      { text: "专注国内市场，做国民品牌", next: "90s_lin_brand", effects: { intelligence: 1 } },
      { text: "稳健经营，不冒进", next: "90s_lin_steady_factory", effects: { intelligence: 1 } }
    ]
  },

  "90s_lin_realestate": {
    chapter: "第三幕 · 扩张",
    title: "地产掘金",
    text: `{narration:你决定投资房地产。}
{narration:1990年代是中国房地产商品化的起步阶段。住房制度改革正在推进，福利分房逐步取消，商品房开始出现。}
{narration:你知道，未来二十年，中国房地产将经历人类历史上最大规模的上涨。现在买入的地皮和房产，将来会翻几十倍甚至上百倍。}
{time:1993-1995年}
{narration:你用积蓄在江城老城区的拆迁区买了几套旧房子。这些房子破旧不堪，但地段好，价格低。你花了不到十万块买了五套。}
{narration:两年后，旧城改造启动，你的五套旧房被拆迁，补偿了十五套新房。你的资产翻了三倍。}
{system|系统:房地产投资大获成功！资产翻了3倍。}
{narration:尝到甜头后，你开始更大规模地买入地皮和房产。到1996年，你的地产投资组合价值超过了两百万。}
{thought:房地产的钱太好赚了。但我知道，光靠炒房是不够的。我需要做更大的事。}
{narration:你开始思考：是继续炒房，还是做房地产开发？}`,
    onEnter: (state, engine) => {
      state.stats.funds += 500000;
      state.stats.intelligence += 2;
      state.stats.boldness += 1;
      state.flags.realestateSuccess = true;
    },
    choices: [
      { text: "做房地产开发", next: "90s_lin_developer", require: { boldness: 8, charisma: 7 }, effects: { boldness: 2 } },
      { text: "继续炒房买地", next: "90s_lin_flipper", effects: { intelligence: 1 } },
      { text: "卖掉房产，转投其他领域", next: "90s_lin_factory", effects: { charisma: 1 } }
    ]
  },

  // ========== 00年代补丁：延长中间路径 ==========

  "00s_lin_bootstrap_grow": {
    chapter: "第四幕 · 爆发",
    title: "滚动发展",
    text: `{narration:你选择不融资，用利润滚动发展。}
{time:2003-2005年}
{narration:你的网站靠着扎实的收入稳步发展。虽然没有融资的助推，但你的利润率很高，现金流健康。}
{narration:你把利润持续投入到产品优化和市场拓展中。到2005年，你的月活用户达到了三十万，年营收超过五百万，利润超过一百五十万。}
{system|系统:滚动发展成功。年利润150万，现金流健康。}
{time:2006年}
{narration:全国性平台开始进入你的市场。58同城、大众点评等巨头带着雄厚的资本，开始抢占本地生活市场。}
{narration:你虽然没有融资，但你的本地优势和用户忠诚度是你的护城河。你的用户留存率远高于全国平台。}
{thought:全国巨头来了。我要么跟他们正面竞争，要么找到一个他们看不上或者不擅长的领域。}
{narration:到2007年，你站在了新的十字路口。全国性巨头正在蚕食你的市场，你需要做出选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 1000000;
      state.stats.intelligence += 2;
    },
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
{narration:一家全国性互联网公司看中了你的平台，提出了收购意向。}
{dialogue|收购方:你的平台在本地有很好的基础和用户口碑。我们愿意出价收购，你的团队整体保留。}
{narration:你认真考虑了收购要约。你知道，随着全国巨头的进入，本地平台的生存空间会越来越小。在最好的时候卖出，是最理性的选择。}
{dialogue|你:可以。但我有两个条件--第一，我的团队必须整体保留，待遇不低于现有水平。第二，价格不能低于我的预期。}
{narration:经过两周的谈判，双方达成了协议。你的公司以一千五百万的价格被收购。你个人套现超过五百万。}
{system|系统:公司被收购！套现1500万，团队整体保留。}
{narration:收购完成后，你在收购方公司担任了本地业务负责人。你用套现的钱做了多元化投资。}
{thought:适时的退出，也是一种智慧。拿着五百万做投资，比在红海里厮杀更舒服。}
{narration:你用套现的资金，开始思考接下来的投资方向。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 5000000;
      state.stats.charisma += 2;
    },
    choices: [
      { text: "投资房地产", next: "00s_lin_ending_realestate_investor", effects: { intelligence: 1 } },
      { text: "做天使投资人", next: "00s_lin_ending_angel", effects: { charisma: 1 } },
      { text: "重新创业，做移动互联网", next: "00s_lin_ending_restart", require: { boldness: 9 }, effects: { boldness: 2 } }
    ]
  }
});
