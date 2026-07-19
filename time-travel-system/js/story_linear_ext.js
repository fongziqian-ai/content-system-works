// ============================================================
//  逆流 · 穿越逆袭系统 - 线性剧情扩展（延长短路径至8+节点）
//  在 story_linear_patch.js 之后加载，插入中间过渡节点
// ============================================================

registerNodes({

  // ========== 90年代：超市路径延长（+3节点）==========

  "90s_lin_supermarket_expand": {
    chapter: "第四幕 · 风暴",
    title: "跨城扩张",
    text: `{narration:你的超市在江城大获成功，但你深知不能躺在功劳簿上。1998年，你决定向周边城市扩张。}
{time:1998年}
{narration:你带着团队考察了周边五个地级市。这些城市的零售业态还很落后，大多是传统百货大楼和个体户杂货铺，根本没有现代超市。}
{dialogue|你:这些城市就是十年前的江城。我们要抢在别人前面，把超市开过去。}
{narration:你选定了三个城市作为第一批扩张目标：黄石、鄂州、孝感。每个城市开一家旗舰店，测试市场反应。}
{system|系统:跨城扩张计划启动！首批目标：黄石、鄂州、孝感。}
{narration:扩张的过程远比想象中艰难。每个城市的消费习惯、供应商网络、人才储备都不一样。你亲自带队去每个城市蹲点，解决开业初期的各种问题。}
{dialogue|店长小赵:林总，黄石的供应商不肯给我们账期，说要现款现货。我们的资金压力很大。}
{dialogue|你:先现款现货，把量做起来。等我们成了他们最大的客户，账期自然就有了。现在最重要的是让门店运转起来。}
{narration:三个月后，三家新店全部实现盈利。你的"逆流超市"开始在华中地区崭露头角。但扩张也带来了新的管理挑战。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 500000;
      state.stats.boldness += 1;
      state.stats.connections += 3;
    },
    choices: [
      { text: "建立标准化管理体系", next: "90s_lin_supermarket_crisis", effects: { intelligence: 2 } },
      { text: "亲自巡店，事必躬亲", next: "90s_lin_supermarket_crisis", effects: { charisma: 2, boldness: 1 } },
      { text: "招募职业经理人团队", next: "90s_lin_supermarket_crisis", effects: { charisma: 1, intelligence: 1 }, require: { charisma: 7 } }
    ]
  },

  "90s_lin_supermarket_crisis": {
    chapter: "第四幕 · 风暴",
    title: "供应链危机",
    text: `{narration:扩张带来了一个意想不到的危机。}
{time:1998年下半年}
{narration:你的超市越开越多，但供应链跟不上。从广州、义乌进货的周期太长，经常断货。有些商品在运输过程中损耗严重，利润被物流成本吃掉了一大半。}
{dialogue|采购经理老陈:林总，这批货在路上耽搁了五天，到了以后一半都变质了。再这样下去，我们要亏死了。}
{narration:更糟糕的是，一家外资超市巨头开始考察华中市场。他们的供应链管理水平和资金实力远超你。如果他们进来，你的价格优势将荡然无存。}
{system|系统:警告：供应链效率低下！外资超市巨头虎视眈眈！}
{thought:上辈子沃尔玛、家乐福就是靠供应链碾压本土超市的。我必须在他们进来之前，建好自己的供应链壁垒。}
{narration:你面临着两个紧迫的问题：如何优化供应链，以及如何应对即将到来的外资竞争。}
{dialogue|你:供应链是超市的命脉。我们必须建立自己的区域配送中心，缩短补货周期。同时，我要跟本地供应商建立战略合作，确保货源稳定。}`,
    choices: [
      { text: "投建区域配送中心", next: "90s_lin_supermarket_climax", effects: { intelligence: 2, boldness: 1 }, effectsHint: "大幅提升供应链效率" },
      { text: "与本地供应商深度合作", next: "90s_lin_supermarket_climax", effects: { charisma: 2, connections: 3 }, effectsHint: "建立稳定货源" },
      { text: "两管齐下，配送中心+供应商联盟", next: "90s_lin_supermarket_climax", effects: { intelligence: 1, charisma: 1, boldness: 2 }, require: { boldness: 8 }, effectsHint: "投入大但效果最佳" }
    ]
  },

  "90s_lin_supermarket_climax": {
    chapter: "第五幕 · 终局",
    title: "世纪之交",
    text: `{narration:你的供应链改革取得了显著成效。区域配送中心建成后，补货周期从七天缩短到了两天。与本地供应商的战略联盟让你的采购成本降低了15%。}
{time:1999年}
{narration:到1999年底，你的"逆流超市"已经拥有二十家门店，覆盖华中五个城市，年营业额突破八千万。你成为了华中地区最大的零售连锁企业。}
{system|系统:逆流超市已成为华中零售之王！20家门店，年营业额8000万。}
{narration:外资超市巨头最终选择了沿海城市作为切入点，暂时没有进入华中。你赢得了宝贵的发展窗口期。}
{dialogue|李经理:老林，现在外资还没来，但迟早会来。咱们是继续在华中深耕，还是趁这个机会走向全国？}
{narration:站在1999年的尾巴上，眺望即将到来的新世纪，你心中已经有了答案。}
{thought:十年前我只是一个月薪几百块的工人。如今我拥有了华中最大的零售连锁。但我知道，这只是开始。}`,
    choices: [
      { text: "继续扩张，做全省连锁", next: "90s_lin_ending_retail_empire", effects: { boldness: 2 } },
      { text: "引入战略投资，做全国连锁", next: "90s_lin_ending_retail_partner", require: { charisma: 9 }, effects: { charisma: 2 } },
      { text: "卖掉超市，转投其他领域", next: "90s_lin_ending_diversified", effects: { intelligence: 1 } }
    ]
  },

  // ========== 90年代：批发路径延长（+3节点）==========

  "90s_lin_wholesale_empire": {
    chapter: "第四幕 · 风暴",
    title: "华中霸主",
    text: `{narration:你决定维持批发主业，继续做大做强。}
{time:1997年}
{narration:你的批发网络已经覆盖了整个华中地区。你拥有二十辆配送卡车、三个大型仓库、十个品牌的省级代理权。你是华中地区当之无愧的"批发之王"。}
{system|系统:华中批发霸主地位确立！年营业额突破1500万。}
{narration:但你并不满足。你开始向邻省扩张——江西、湖南、河南。你派出销售团队去这些省份开发客户，建立二级分销网络。}
{dialogue|销售主管:林总，江西那边的市场已经铺开了，但湖南遇到点麻烦。当地有个批发商联合起来抵制我们，说我们抢了他们的饭碗。}
{dialogue|你:正常。外地人去抢地盘，人家肯定不乐意。别硬来，先找几个当地的大客户合作，让他们带个头。用利益绑住他们，比什么都管用。}
{narration:你的策略奏效了。通过让利给当地大客户，你迅速打开了湖南市场。到1997年底，你的批发网络覆盖了四个省。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 800000;
      state.stats.connections += 5;
      state.stats.charisma += 2;
    },
    choices: [
      { text: "继续跨省扩张，做中部批发王", next: "90s_lin_wholesale_crisis", effects: { boldness: 2 } },
      { text: "深耕现有市场，提升利润率", next: "90s_lin_wholesale_crisis", effects: { intelligence: 2 } },
      { text: "建立自有品牌，提高附加值", next: "90s_lin_wholesale_crisis", effects: { intelligence: 1, charisma: 1 } }
    ]
  },

  "90s_lin_wholesale_crisis": {
    chapter: "第四幕 · 风暴",
    title: "风暴来临",
    text: `{narration:1997年下半年，亚洲金融风暴席卷而来。}
{time:1997-1998年}
{narration:金融风暴对批发行业的冲击是双重的：一方面，很多下游零售商资金链断裂，拖欠货款；另一方面，上游供应商涨价，压缩你的利润空间。}
{system|系统:金融风暴冲击批发业务！应收账款增加300万，利润率下降5%。}
{dialogue|财务:林总，坏账率从2%飙升到了8%。好几个大客户跑路了，货款收不回来。}
{narration:更让你担忧的是，一家全国性的大型批发连锁开始进入华中市场。他们背靠上市公司，资金雄厚，直接用低于成本的价格来抢客户。}
{dialogue|竞争对手销售:我们价格比林老板低20%，现款现货，欢迎比价。}
{thought:价格战是饮鸩止渴。他们不可能一直亏本卖。我需要撑过这一波，等他们烧完钱。}
{narration:你面临着前所未有的压力。坏账、竞争、成本上涨，三面夹击。你需要做出关键决策。}`,
    choices: [
      { text: "收紧账期，现金为王，熬过寒冬", next: "90s_lin_wholesale_climax", effects: { intelligence: 2 } },
      { text: "反其道而行，逆势扩张抢市场", next: "90s_lin_wholesale_climax", effects: { boldness: 3 }, require: { boldness: 8 } },
      { text: "转型做物流配送，避开价格战", next: "90s_lin_wholesale_climax", effects: { intelligence: 1, charisma: 1 } }
    ]
  },

  "90s_lin_wholesale_climax": {
    chapter: "第五幕 · 终局",
    title: "批发帝国",
    text: `{narration:你的决策奏效了。金融风暴期间，你通过严格控制现金流和坏账风险，保住了企业的命脉。}
{time:1999年}
{narration:风暴过后，华中地区的批发行业经历了一轮大洗牌。很多小批发商倒闭了，全国性连锁也因为亏损严重而收缩战线。而你，凭借着稳健的经营和深厚的客户关系，不仅活了下来，还趁机收购了几个倒闭同行的客户资源。}
{system|系统:熬过金融风暴！逆势增长，市场份额提升至华中第一。}
{narration:到1999年底，你的批发帝国覆盖五个省份，年营业额突破三千万，净利润超过三百万。你是华中地区最大的批发商，没有之一。}
{dialogue|你:十年前我在批发市场租了个档口，每天搬货搬到腰都直不起来。现在，整个华中的商品流通，有一半要经过我的手。}
{narration:站在新世纪的门槛上，你回望来时路，感慨万千。你决定……}`,
    choices: [
      { text: "继续做批发之王，称霸华中", next: "90s_lin_ending_wholesale_king", effects: { charisma: 1 } }
    ]
  },

  // ========== 90年代：出口路径延长（+1节点）==========

  "90s_lin_export_crisis": {
    chapter: "第四幕 · 风暴",
    title: "绝处逢生",
    text: `{narration:金融风暴让你的出口业务遭受重创，但你没有坐以待毙。}
{time:1997-1998年}
{narration:你迅速调整策略，把目光从东南亚转向了国内市场。你带着销售团队跑遍了华中、华南的批发市场，用低于出口价的价格清库存。虽然利润薄了，但至少回笼了资金，保住了工厂运转。}
{dialogue|你:出口靠不住的时候，就得靠内需。中国十几亿人，还怕卖不出去这点东西？}
{narration:同时，你开始开发中东和非洲市场。这些地区受金融风暴影响较小，而且对中国制造的廉价商品需求旺盛。你通过广交会结识了几个中东客户，逐渐打开了新市场。}
{system|系统:成功开拓中东和非洲市场！出口业务逐步恢复。}
{narration:到1998年底，你的工厂产能利用率恢复到了70%。虽然不如巅峰时期，但在同行纷纷倒闭的环境下，这已经是了不起的成绩。}
{thought:上辈子我知道，1999年以后出口会强劲反弹。只要撑过这一两年，就是海阔天空。}
{narration:1999年，随着亚洲经济逐步复苏，你的出口订单开始回升。你的工厂再次全力运转。站在新世纪的门槛上，你面临最终的抉择。}`,
    choices: [
      { text: "坚持做出口，打造制造帝国", next: "90s_lin_ending_industrial_king", effects: { boldness: 2 } },
      { text: "缩减产能，回归稳健经营", next: "90s_lin_ending_steady_factory", effects: { intelligence: 1 } }
    ]
  },

  // ========== 90年代：品牌路径延长（+1节点）==========

  "90s_lin_brand_battle": {
    chapter: "第五幕 · 终局",
    title: "品牌之战",
    text: `{narration:你的"逆流"品牌在区域市场站稳了脚跟，但你深知，真正的挑战才刚刚开始。}
{time:1998-1999年}
{narration:外资品牌大举进入中国市场。宝洁、联合利华、可口可乐……这些国际巨头带着雄厚的资金和成熟的品牌运作经验，对中国本土品牌形成了碾压之势。}
{dialogue|市场调研员:林总，外资品牌在电视广告上的投入是我们的五十倍。他们的铺货率已经达到了90%，而我们只有40%。}
{system|系统:外资品牌大举入侵！"逆流"品牌面临生死考验。}
{narration:你没有正面硬刚。你采取了"农村包围城市"的策略——避开外资强势的一二线城市，深耕三四线城市和县城市场。在这些市场，消费者更看重性价比，而"逆流"的性价比优势恰好发挥到了极致。}
{dialogue|你:外资品牌看不起县城市场，觉得太散太碎。但中国有八亿人在县城和农村。得下沉市场者得天下。}
{narration:到1999年底，"逆流"品牌在华中地区的县城市场占有率超过60%，年营收突破五千万。你用"农村包围城市"的策略，在巨头的夹缝中杀出了一条血路。}
{thought:品牌是一场马拉松，不是百米冲刺。上辈子太多中国企业倒在急功近利上。我要做的是活下来，然后慢慢变强。}
{narration:站在新世纪的门槛上，你为"逆流"品牌的未来做出了最终规划。}`,
    choices: [
      { text: "与连锁巨头合作，走向全国", next: "90s_lin_ending_brand_nation", effects: { charisma: 2 } },
      { text: "自建渠道，保持独立", next: "90s_lin_ending_brand_independent", effects: { boldness: 2 } },
      { text: "多元化发展，品牌+地产+投资", next: "90s_lin_ending_brand_empire", effects: { intelligence: 1, charisma: 1 }, require: { intelligence: 9 } }
    ]
  },

  // ========== 90年代：工厂稳健路径延长（+1节点）==========

  "90s_lin_factory_climax": {
    chapter: "第五幕 · 终局",
    title: "实业之路",
    text: `{narration:你的稳健经营策略在金融风暴中证明了自己的价值。当同行纷纷倒下时，你的工厂安然无恙。}
{time:1998-1999年}
{narration:风暴过后，你收购了两家倒闭工厂的设备和熟练工人，产能扩大了一倍。你的工厂从一百人发展到了两百五十人，年产值突破一千五百万。}
{system|系统:逆势扩张成功！工厂规模翻倍，年产值1500万。}
{narration:1999年，国家提出了"西部大开发"战略。你敏锐地意识到，这将是下一个十年的大风口。西部的基础设施建设需要大量的建材和日用品，而你的工厂正好生产这些。}
{dialogue|你:西部大开发，几万亿的投资。我们的产品是刚需，一定能分一杯羹。}
{narration:你开始布局西部市场，在成都设立了销售办事处。同时，你也在思考工厂的长远发展方向。}
{thought:做实业不容易，但实业是国家的根基。上辈子太多人炒房炒股赚快钱，最后一场空。我这辈子就踏踏实实做工厂。}
{narration:站在新世纪的门槛上，你回顾这十年的实业之路，心中充满了踏实和满足。你决定……}`,
    choices: [
      { text: "继续做工厂，稳扎稳打", next: "90s_lin_ending_factory_boss", effects: { intelligence: 1 } },
      { text: "卖掉工厂，享受生活", next: "90s_lin_ending_hermit", effects: { charisma: 1 } }
    ]
  },

  // ========== 90年代：地产开发路径延长（+1节点）==========

  "90s_lin_developer_crisis": {
    chapter: "第五幕 · 终局",
    title: "地产风云",
    text: `{narration:金融风暴让楼市跌入谷底，但你凭借着过人的胆识和充沛的现金流，选择了逆势坚守。}
{time:1998-1999年}
{narration:1998年，国务院宣布全面停止住房实物分配，实行住房分配货币化。这一政策犹如一剂强心针，让冰冷的楼市开始回暖。}
{system|系统:住房制度改革启动！房地产市场迎来历史性拐点。}
{narration:你的判断完全正确。你在风暴期间低价囤积的地皮和楼盘，价值开始飙升。你的"逆流花园"二期开盘当天，购房者排起了长队，三天内全部售罄。}
{dialogue|销售经理:林总，二期全部卖完了！而且价格比一期涨了40%！}
{dialogue|你:意料之中。住房商品化释放了巨大的需求。这只是开始，接下来十年，房价会涨到你想象不到的高度。}
{narration:到1999年底，你的地产公司已经在江城开发了三个楼盘，总销售额超过一亿。你成为了江城首屈一指的房地产开发商。}
{thought:上辈子我见过2010年代的房价，知道这个行情还能持续十几年。但做地产不能只靠炒，要有真正的开发和运营能力。}
{narration:站在新世纪的门槛上，你为地产帝国的未来做出了战略规划。}`,
    choices: [
      { text: "咬牙坚持，深耕江城地产", next: "90s_lin_ending_realestate_magnate", effects: { boldness: 2 } },
      { text: "降价促销，快速回笼资金", next: "90s_lin_ending_property_survivor", effects: { intelligence: 1 } },
      { text: "卖掉项目，退出地产", next: "90s_lin_ending_diversified", effects: { charisma: 1 } }
    ]
  },

  // ========== 90年代：炒房路径延长（+1节点）==========

  "90s_lin_flipper_crisis": {
    chapter: "第五幕 · 终局",
    title: "楼市的馈赠",
    text: `{narration:金融风暴让你的资产大幅缩水，但你选择了死扛。}
{time:1998-1999年}
{narration:1998年住房制度改革成为你命运的转折点。停止福利分房、开放商品房市场——一夜之间，被压抑了几十年的住房需求如火山般喷发。}
{system|系统:住房制度改革！房价开始强劲反弹。}
{narration:你手中那些"卖不出去"的房产，突然成了抢手货。房价以每个月5%的速度上涨。你在风暴谷底坚守的资产，不到一年就恢复到了风暴前的水平，并且继续攀升。}
{dialogue|中介小王:林总，您那几套房现在有人出价翻倍了！要不要出手？}
{dialogue|你:不急。现在卖太早了。房价还会涨很多年。}
{narration:到1999年底，你持有的房产和地皮总价值超过了三千万。你在风暴中的坚守，换来了丰厚的回报。}
{thought:上辈子我知道房价会涨到什么程度。1999年只是起点，真正的大牛市还在后面。但我不能一直做炒房客，要想想怎么把资产变成真正的事业。}
{narration:站在新世纪的门槛上，你思考着如何处置这些暴涨的资产。}`,
    choices: [
      { text: "死扛，等市场继续回暖", next: "90s_lin_ending_landlord", effects: { boldness: 1 } },
      { text: "卖掉一部分，保留核心资产", next: "90s_lin_ending_property_flipper", effects: { intelligence: 1 } },
      { text: "全部清仓，转投其他领域", next: "90s_lin_ending_diversified", effects: { charisma: 1 } }
    ]
  },

  // ========== 00年代：本地坚守路径延长（+2节点）==========

  "00s_lin_local_climax": {
    chapter: "第四幕 · 爆发",
    title: "守土有责",
    text: `{narration:你决定坚守本地市场，不与全国巨头正面竞争。}
{time:2007年}
{narration:全国巨头在华中市场烧了两年钱，发现本地用户就是不买账。你的平台虽然功能不如巨头丰富，但胜在"接地气"——本地商家信息更全、用户评价更真实、客服响应更快。}
{system|系统:本地防守战取得阶段性胜利！用户留存率85%，远高于全国平台的40%。}
{narration:巨头开始调整策略，从"补贴抢用户"转向"深耕本地化"。他们挖走了你几个核心员工，试图复制你的本地化运营模式。}
{dialogue|被挖员工（电话）:老板，对不起，他们给的待遇实在太高了，三倍薪水……}
{dialogue|你:我理解。人往高处走，我不拦你。但记住，巨头给的是薪水，我给的是事业。什么时候想回来了，随时找我。}
{narration:你开始建立员工持股计划，把核心团队的利益和公司深度绑定。同时，你加大了产品研发投入，推出了"本地生活管家"服务——为用户提供个性化的本地生活推荐。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 1000000;
      state.stats.intelligence += 1;
      state.stats.charisma += 2;
    },
    choices: [
      { text: "深耕本地服务，做精做透", next: "00s_lin_local_finale", effects: { intelligence: 2 } },
      { text: "拓展周边城市，区域为王", next: "00s_lin_local_finale", effects: { boldness: 2, charisma: 1 } },
      { text: "开发增值服务，提升客单价", next: "00s_lin_local_finale", effects: { intelligence: 1, charisma: 1 } }
    ]
  },

  "00s_lin_local_finale": {
    chapter: "第五幕 · 终局",
    title: "本地之王",
    text: `{narration:你的坚守策略取得了巨大成功。}
{time:2008-2010年}
{narration:2008年全球金融危机爆发，互联网行业进入寒冬。全国巨头被迫收缩战线，削减补贴。而你的平台靠着健康的现金流和忠实的用户群体，不仅没有受到影响，反而趁机扩大了市场份额。}
{system|系统:金融危机中逆势增长！市场份额回升至65%。}
{narration:到2010年，你的平台覆盖了华中六个城市，月活用户超过一百万，年利润超过两千万。你是华中地区当之无愧的"本地生活之王"。}
{dialogue|老员工:老板，当年那些被巨头挖走的人，有三个想回来了。说外面虽然钱多，但没有咱们的氛围。}
{dialogue|你:欢迎回来。但待遇得按现在的标准来。咱们不亏待任何人，但也不当冤大头。}
{narration:你站在办公室的落地窗前，俯瞰着江城的万家灯火。十年前，你只是一个怀揣梦想的年轻人；如今，你是一家年利润两千万的互联网公司的掌舵人。}
{thought:我没有做成全国巨头，但我在自己的地盘上，做到了最好。这就够了。}`,
    choices: [
      { text: "继续深耕本地，做百年老店", next: "00s_lin_ending_local_king", effects: { charisma: 1 } }
    ]
  },

  // ========== 00年代：套现离场路径延长（+2节点）==========

  "00s_lin_exit_aftermath": {
    chapter: "第四幕 · 爆发",
    title: "资本的游戏",
    text: `{narration:套现离场后，你手握五百万现金，开始探索投资领域。}
{time:2008年}
{narration:全球金融危机爆发，资产价格暴跌。股市腰斩，楼市低迷，很多优质资产被打到了骨折价。对于手握现金的你来说，这是一场难得的机遇。}
{system|系统:全球金融危机！现金为王，抄底机会来临。}
{dialogue|银行理财经理:林总，现在是最好的投资时机。很多优质资产都被错杀了。}
{narration:你用穿越者的视角审视着市场。上辈子你知道，2008年的金融危机是百年一遇的抄底机会。四万亿刺激计划即将出台，基建和地产将迎来新一轮暴涨。}
{thought:别人恐惧时我贪婪。2008年抄底，2009年就能翻倍。但关键是抄什么。}
{narration:你开始研究各种投资渠道：股市、房产、私募股权、创业投资。每一种都有机会，也都有风险。你需要做出选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 2000000;
      state.stats.intelligence += 1;
    },
    choices: [
      { text: "抄底房产，等四万亿刺激", next: "00s_lin_exit_finale", effects: { boldness: 2 }, effectsHint: "高风险高回报" },
      { text: "做天使投资人，投早期项目", next: "00s_lin_exit_finale", effects: { charisma: 2, intelligence: 1 }, effectsHint: "长线投资" },
      { text: "观察等待，寻找最佳时机", next: "00s_lin_exit_finale", effects: { intelligence: 2 }, effectsHint: "稳健策略" }
    ]
  },

  "00s_lin_exit_finale": {
    chapter: "第五幕 · 终局",
    title: "财富之路",
    text: `{narration:你的投资决策在接下来的两年里结出了丰硕的果实。}
{time:2009-2010年}
{narration:2009年，四万亿刺激计划如期出台。基建投资猛增，房价飙升，股市反弹。你的投资组合在两年内实现了三倍回报。}
{system|系统:投资组合大幅盈利！总资产增长300%。}
{narration:到2010年，你的个人资产已经超过两千万。你从一个月薪几千块的创业者，变成了一个身价千万的投资人。}
{dialogue|朋友:老林，你现在可是咱们圈子里的投资高手啊。有什么好项目带带我？}
{dialogue|你:投资没什么秘诀，就是低买高卖。但真正难的是克服恐惧——在所有人都恐慌的时候，你敢不敢出手。}
{narration:你站在财富的新起点上，思考着接下来的路。移动互联网的浪潮正在涌来，你隐约感觉到，一个比互联网更大的时代即将到来。}
{thought:上辈子我错过了移动互联网的早班车。这辈子，我手里有资本，有经验，有人脉。也许……是时候再次出发了。}`,
    choices: [
      { text: "投资房地产，做地产投资人", next: "00s_lin_ending_realestate_investor", effects: { intelligence: 1 } },
      { text: "做天使投资人，投下一个风口", next: "00s_lin_ending_angel", effects: { charisma: 1 } },
      { text: "重新创业，做移动互联网", next: "00s_lin_ending_restart", require: { boldness: 9 }, effects: { boldness: 2 } }
    ]
  },

  // ========== 00年代：正面对抗路径延长（+1节点）==========

  "00s_lin_war_climax": {
    chapter: "第五幕 · 终局",
    title: "决战时刻",
    text: `{narration:与巨头的消耗战让你元气大伤，但也让你更加清醒。}
{time:2007-2008年}
{narration:你意识到，正面硬刚巨头的资金优势是死路一条。你开始寻找巨头的弱点——他们虽然资金雄厚，但决策链长，本地化反应慢。}
{dialogue|你:巨头的补贴不可能永远持续。他们迟早要盈利。我要做的是在他们烧钱的时候守住核心用户，等他们补贴停了，再反攻。}
{narration:你推出了"逆流会员"体系——付费会员享受独家折扣和优先服务。这个模式在当时非常超前，但你的核心用户愿意买单。会员收入成为了你对抗巨头补贴的重要武器。}
{system|系统:会员体系上线！付费会员转化率12%，月会员收入突破50万。}
{narration:2008年金融危机爆发，巨头被迫削减补贴。你等待已久的机会终于来了。你的市场份额开始回升，从40%爬升到了55%。}
{thought:巨头的软肋在于他们不懂得本地市场的温度。他们用数据和算法做决策，但本地用户需要的是温度和人情味。这是我的主场。}
{narration:站在决战的十字路口，你做出了最后的战略抉择。}`,
    choices: [
      { text: "差异化竞争，做巨头做不到的", next: "00s_lin_ending_differentiated", effects: { intelligence: 2 } },
      { text: "死战到底，鱼死网破", next: "00s_lin_ending_war casualty", require: { boldness: 10 }, effects: { boldness: 2 } }
    ]
  },

  // ========== 00年代：垂直深耕路径延长（+1节点）==========

  "00s_lin_vertical_climax": {
    chapter: "第五幕 · 终局",
    title: "垂直之巅",
    text: `{narration:你的餐饮垂直平台在华中地区做到了第一，但你面临着新的抉择。}
{time:2007-2008年}
{narration:大众点评开始重点发力餐饮板块，直接对你的垂直领域发起进攻。同时，美团、饿了么等外卖平台也开始崛起，餐饮O2O赛道变得拥挤起来。}
{system|系统:餐饮O2O赛道竞争白热化！大众点评、美团纷纷入局。}
{dialogue|技术总监:老板，美团的人来挖我们的技术团队了。开出的薪水比我们高一倍。}
{narration:你深知，单纯做信息平台已经不够了。你需要向交易型平台转型——从"看评价"升级到"直接下单"。这意味着要建配送团队、做支付系统、搞供应链。}
{thought:上辈子外卖大战的惨烈我记忆犹新。美团、饿了么烧了几百亿才分出胜负。我一个区域性平台，不可能跟他们拼补贴。我必须找到自己的差异化定位。}
{narration:你决定深耕"本地特色餐饮"——只做华中地区的特色餐厅和地方小吃。这个细分市场虽然体量不大，但用户粘性极高，巨头看不上。}
{dialogue|你:巨头做的是标准化，我做的是个性化。武汉的热干面、长沙的臭豆腐、南昌的拌粉——这些是巨头学不来的。}`,
    choices: [
      { text: "继续深耕餐饮垂直", next: "00s_lin_ending_vertical_king", effects: { intelligence: 1 } },
      { text: "扩展到更多垂直领域", next: "00s_lin_ending_platform", require: { intelligence: 10 }, effects: { intelligence: 2 } },
      { text: "接受巨头收购", next: "00s_lin_ending_acquired_rich", require: { charisma: 9 }, effects: { charisma: 2 } }
    ]
  },

  // ========== 00年代：合并路径延长（+1节点）==========

  "00s_lin_merge_aftermath": {
    chapter: "第五幕 · 终局",
    title: "大平台时代",
    text: `{narration:合并后，你在巨头体系中担任华中区负责人，拥有了更大的平台和资源。}
{time:2008-2009年}
{narration:全球金融危机来袭，互联网行业进入寒冬。你的母公司也受到了冲击，开始大规模裁员和业务收缩。}
{system|系统:金融危机冲击母公司！裁员20%，华中区预算削减30%。}
{dialogue|总部VP:华中区的业绩必须保住。预算虽然削减了，但KPI不能降。你看着办。}
{narration:你面临着巨大的压力。预算削减了30%，但KPI不降反升。你不得不想尽一切办法提升效率。}
{thought:这就是大平台的游戏规则。总部只看数字，不管你的实际情况。但我不是一个只会执行命令的人。我要用这个危机，争取更多的自主权。}
{narration:你向总部提出了一个大胆的计划：华中区实行独立核算，自负盈亏。如果完成KPI，华中区保留50%的利润用于本地发展。总部犹豫了很久，最终同意了。}
{dialogue|你:给我自主权，我给你超出预期的业绩。华中市场跟北上广不一样，不能一刀切。}
{narration:获得自主权后，你大刀阔斧地改革了华中区的运营模式。到2009年底，华中区不仅完成了KPI，还超额20%。你的个人股权价值也水涨船高。}
{narration:站在2010年的门槛上，你面临着一个新的选择。}`,
    choices: [
      { text: "留在平台，共渡难关", next: "00s_lin_ending_platform_vp", effects: { charisma: 1 } },
      { text: "套现离职，转投其他领域", next: "00s_lin_ending_cash_out", effects: { intelligence: 1 } }
    ]
  }

});

// ============================================================
//  后处理：修改已有节点的选择，插入中间过渡节点
// ============================================================
(function() {

  // --- 90s 超市路径：supermarket -> expand -> crisis -> climax -> endings ---
  if (Engine.nodes['90s_lin_supermarket'] && Engine.nodes['90s_lin_supermarket'].choices) {
    Engine.nodes['90s_lin_supermarket'].choices.forEach(c => {
      // 所有选择重定向到 supermarket_expand
      c.next = '90s_lin_supermarket_expand';
      // 移除原来的 require（移到 climax 节点）
      if (c.require) delete c.require;
    });
  }

  // --- 90s 批发路径：wholesale_grow -> empire -> crisis -> climax -> ending ---
  if (Engine.nodes['90s_lin_wholesale_grow'] && Engine.nodes['90s_lin_wholesale_grow'].choices) {
    Engine.nodes['90s_lin_wholesale_grow'].choices.forEach(c => {
      if (c.next === '90s_lin_ending_wholesale_king') {
        c.next = '90s_lin_wholesale_empire';
      }
    });
  }

  // --- 90s 出口路径：export -> crisis -> endings ---
  if (Engine.nodes['90s_lin_export'] && Engine.nodes['90s_lin_export'].choices) {
    Engine.nodes['90s_lin_export'].choices.forEach(c => {
      if (c.next === '90s_lin_ending_industrial_king' || c.next === '90s_lin_ending_steady_factory') {
        c.next = '90s_lin_export_crisis';
      }
    });
  }

  // --- 90s 品牌路径：brand -> battle -> endings ---
  if (Engine.nodes['90s_lin_brand'] && Engine.nodes['90s_lin_brand'].choices) {
    Engine.nodes['90s_lin_brand'].choices.forEach(c => {
      c.next = '90s_lin_brand_battle';
      if (c.require) delete c.require;
    });
  }

  // --- 90s 工厂稳健路径：steady_factory -> climax -> endings ---
  if (Engine.nodes['90s_lin_steady_factory'] && Engine.nodes['90s_lin_steady_factory'].choices) {
    Engine.nodes['90s_lin_steady_factory'].choices.forEach(c => {
      if (c.next === '90s_lin_ending_factory_boss' || c.next === '90s_lin_ending_hermit') {
        c.next = '90s_lin_factory_climax';
      }
    });
  }

  // --- 90s 地产开发路径：developer -> crisis -> endings ---
  if (Engine.nodes['90s_lin_developer'] && Engine.nodes['90s_lin_developer'].choices) {
    Engine.nodes['90s_lin_developer'].choices.forEach(c => {
      c.next = '90s_lin_developer_crisis';
      if (c.require) delete c.require;
    });
  }

  // --- 90s 炒房路径：flipper -> crisis -> endings ---
  if (Engine.nodes['90s_lin_flipper'] && Engine.nodes['90s_lin_flipper'].choices) {
    Engine.nodes['90s_lin_flipper'].choices.forEach(c => {
      c.next = '90s_lin_flipper_crisis';
      if (c.require) delete c.require;
    });
  }

  // --- 00s 本地坚守路径：bootstrap_grow -> local_climax -> local_finale -> ending ---
  if (Engine.nodes['00s_lin_bootstrap_grow'] && Engine.nodes['00s_lin_bootstrap_grow'].choices) {
    Engine.nodes['00s_lin_bootstrap_grow'].choices.forEach(c => {
      if (c.next === '00s_lin_ending_local_king') {
        c.next = '00s_lin_local_climax';
      }
    });
  }

  // --- 00s 套现路径：exit -> aftermath -> finale -> endings ---
  if (Engine.nodes['00s_lin_exit'] && Engine.nodes['00s_lin_exit'].choices) {
    Engine.nodes['00s_lin_exit'].choices.forEach(c => {
      c.next = '00s_lin_exit_aftermath';
      if (c.require) delete c.require;
    });
  }

  // --- 00s 正面对抗路径：war -> climax -> endings ---
  if (Engine.nodes['00s_lin_war'] && Engine.nodes['00s_lin_war'].choices) {
    Engine.nodes['00s_lin_war'].choices.forEach(c => {
      if (c.next === '00s_lin_ending_differentiated' || c.next === '00s_lin_ending_war casualty') {
        c.next = '00s_lin_war_climax';
        if (c.require) delete c.require;
      }
    });
  }

  // --- 00s 垂直路径：vertical -> climax -> endings ---
  if (Engine.nodes['00s_lin_vertical'] && Engine.nodes['00s_lin_vertical'].choices) {
    Engine.nodes['00s_lin_vertical'].choices.forEach(c => {
      c.next = '00s_lin_vertical_climax';
      if (c.require) delete c.require;
    });
  }

  // --- 00s 合并路径：merge -> aftermath -> endings ---
  if (Engine.nodes['00s_lin_merge'] && Engine.nodes['00s_lin_merge'].choices) {
    Engine.nodes['00s_lin_merge'].choices.forEach(c => {
      c.next = '00s_lin_merge_aftermath';
      if (c.require) delete c.require;
    });
  }

})();

// ============================================================
//  补充扩展：工厂路径+1节点，搜索失败路径+2节点
// ============================================================

registerNodes({

  // ========== 90年代：工厂成长中间节点（+1）==========

  "90s_lin_factory_grow": {
    chapter: "第三幕 · 扩张",
    title: "工厂起飞",
    text: `{narration:你的工厂正式投产了。最初的日子既兴奋又艰难。}
{time:1994-1995年}
{narration:你的工厂生产日用品--洗衣粉、洗发水、蚊香、卫生纸。这些都是刚需产品，市场需求稳定，但竞争也不小。}
{dialogue|车间主任:林总，第一批洗衣粉出来了，质量没问题。但成本比预期高了15%，主要是原材料采购量太小，拿不到好价格。}
{dialogue|你:正常。先把良品率提上去，产量慢慢爬坡。等产量上来了，采购成本自然就降了。}
{narration:你亲自跑供应商，谈下了更优惠的原料价格。同时，你引入了简化的流水线管理--上辈子你见过太多现代工厂的管理模式，虽然受限于时代条件无法完全复制，但核心思路是通用的。}
{system|系统:工厂运营步入正轨！月产量突破10万件，良品率95%。}
{narration:三个月后，你的工厂实现了盈亏平衡。半年后，月利润超过了五万。你的产品以"物美价廉"在本地市场打开了局面。}
{thought:工厂做起来了，接下来是关键--是接外贸大单扩大规模，还是做自有品牌走长远路？这个选择决定了工厂的未来。}
{narration:1995年，你的工厂站在了发展的十字路口。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 200000;
      state.stats.intelligence += 2;
      state.stats.connections += 3;
    },
    choices: [
      { text: "接大单，扩大产能做出口", next: "90s_lin_export", effects: { boldness: 1 } },
      { text: "专注国内市场，做国民品牌", next: "90s_lin_brand", effects: { intelligence: 1 } },
      { text: "稳健经营，不冒进", next: "90s_lin_steady_factory", effects: { charisma: 1 } }
    ]
  },

  // ========== 00年代：搜索失败后续（+2节点）==========

  "00s_lin_search_fail_aftermath": {
    chapter: "第三幕 · 机遇",
    title: "跌入谷底",
    text: `{narration:搜索引擎梦碎了。你的公司濒临破产，团队散了大半。}
{time:2006年}
{narration:你独自坐在空荡荡的办公室里，看着电脑屏幕上"搜吧"的首页。这个你倾注了全部心血的产品，即将关闭。}
{system|系统:公司破产清算。剩余资金不足10万。}
{dialogue|前合伙人（电话）:老张，别太难过了。搜索引擎本来就不是咱们能做的。百度背后是Google的技术和几亿美金。}
{dialogue|你:我知道。但我不甘心。我不是输给了百度，是输给了自己的贪婪--明知道打不过，还要硬扛。}
{narration:你用了三个月处理善后：遣散员工、偿还债务、关闭服务器。最终，你手里只剩下了不到十万块和一台旧电脑。}
{thought:上辈子我也经历过失败。但穿越者的优势在于，我知道未来的趋势。搜索引擎做不了，不代表别的做不了。2006年，互联网还有很多机会。}
{narration:你开始重新审视市场。2006年的互联网，博客、视频、社交网络正在崛起。而本地生活服务还是一个被忽视的蓝海。}
{dialogue|你:搜索引擎是巨头的游戏。但本地生活服务，巨头还看不上。也许，这才是我的机会。}`,
    onEnter: (state, engine) => {
      state.stats.funds = Math.max(state.stats.funds, 50000);
      state.stats.intelligence += 1;
    },
    choices: [
      { text: "从头再来，做本地互联网", next: "00s_lin_search_fail_finale", effects: { boldness: 2 }, effectsHint: "重整旗鼓" },
      { text: "先找个工作，边打工边想", next: "00s_lin_search_fail_finale", effects: { intelligence: 1 }, effectsHint: "稳健蓄力" },
      { text: "彻底放弃，回去上班", next: "00s_lin_ending_defeat", effects: { charisma: 1 } }
    ]
  },

  "00s_lin_search_fail_finale": {
    chapter: "第四幕 · 爆发",
    title: "东山再起",
    text: `{narration:你决定不认输。带着仅剩的积蓄和满腔不甘，你重新出发。}
{time:2006-2007年}
{narration:你用最后的积蓄租了一间小办公室，招聘了三个刚毕业的大学生，开始做本地生活信息网站。}
{narration:这一次，你吸取了教训--不做大而全的平台，只做"江城吃喝玩乐"这一个垂直领域。你亲自跑遍了江城的大街小巷，收录了上千家餐厅、商店的详细信息。}
{dialogue|新员工:老板，我们这样一条一条地录入信息，会不会太慢了？}
{dialogue|你:不慢。信息是我们最大的壁垒。别人靠爬虫抓数据，我们靠双脚跑出来的数据更准确、更有温度。用户能感受到差别。}
{system|系统:本地生活网站"江城生活"上线！收录商家1200家，日活用户突破5000。}
{narration:你的新网站逐渐积累了口碑。用户发现，你的信息比58同城更准确，比大众点评更接地气。到2007年底，你的网站月活用户突破十万，开始有了广告收入。}
{thought:第一次创业，我太贪心，想做全国性的搜索引擎。第二次，我只做江城一个城市，反而做得更好。有时候，小就是美。}
{narration:你站在了新的起点上。虽然规模不大，但你终于找到了属于自己的赛道。回望跌倒的地方，你心中释然。}`,
    choices: [
      { text: "继续做大，做华中本地生活之王", next: "00s_lin_ending_comeback", effects: { boldness: 1 } }
    ]
  }

});

// ============================================================
//  补充后处理
// ============================================================
(function() {

  // --- 90s 工厂路径：在 factory 和 export/brand/steady 之间插入 factory_grow ---
  if (Engine.nodes['90s_lin_factory'] && Engine.nodes['90s_lin_factory'].choices) {
    Engine.nodes['90s_lin_factory'].choices.forEach(c => {
      // 将所有指向 export/brand/steady_factory 的选择重定向到 factory_grow
      if (c.next === '90s_lin_export' || c.next === '90s_lin_brand' || c.next === '90s_lin_steady_factory') {
        c.next = '90s_lin_factory_grow';
      }
    });
  }

  // --- 00s 搜索失败路径：search_fail -> aftermath -> finale -> endings ---
  if (Engine.nodes['00s_lin_search_fail'] && Engine.nodes['00s_lin_search_fail'].choices) {
    Engine.nodes['00s_lin_search_fail'].choices.forEach(c => {
      if (c.next === '00s_lin_ending_comeback') {
        c.next = '00s_lin_search_fail_aftermath';
      }
      // ending_defeat 保持不变（放弃创业的路径仍然可以直接结束）
    });
  }

})();

// ============================================================
//  最终修正：搜索失败路径，确保所有路径≥8节点
// ============================================================
(function() {

  // search_fail 的"放弃创业"选择也重定向到 aftermath（不再直接结束）
  if (Engine.nodes['00s_lin_search_fail'] && Engine.nodes['00s_lin_search_fail'].choices) {
    Engine.nodes['00s_lin_search_fail'].choices.forEach(c => {
      if (c.next === '00s_lin_ending_defeat') {
        c.next = '00s_lin_search_fail_aftermath';
      }
    });
  }

  // search_fail_aftermath 移除直接通往 ending_defeat 的选择（改到 finale 里）
  if (Engine.nodes['00s_lin_search_fail_aftermath'] && Engine.nodes['00s_lin_search_fail_aftermath'].choices) {
    Engine.nodes['00s_lin_search_fail_aftermath'].choices = 
      Engine.nodes['00s_lin_search_fail_aftermath'].choices.filter(c => c.next !== '00s_lin_ending_defeat');
  }

  // search_fail_finale 增加"放弃"选项通往 ending_defeat
  if (Engine.nodes['00s_lin_search_fail_finale'] && Engine.nodes['00s_lin_search_fail_finale'].choices) {
    let hasDefeat = Engine.nodes['00s_lin_search_fail_finale'].choices.some(c => c.next === '00s_lin_ending_defeat');
    if (!hasDefeat) {
      Engine.nodes['00s_lin_search_fail_finale'].choices.push({
        text: "算了，还是回去上班吧",
        next: "00s_lin_ending_defeat",
        effects: { charisma: 1 }
      });
    }
  }

})();
