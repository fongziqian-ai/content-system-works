// ============================================================
//  逆流 · 穿越逆袭系统 - 1990年代线性主线剧情
//  灵感来源：逆流纯真年代、重生之财源滚滚、大江大河
// ============================================================

registerNodes({

  // ========== 第一幕：风起 (1990-1992) ==========

  "90s_arrival": {
    chapter: "第一幕 · 风起",
    title: "1990年的夏天",
    text: `{narration:你猛地睁开眼，发现自己躺在一张硬板床上。头顶是发黄的天花板，墙上的日历写着：1990年7月。}
{narration:空气中弥漫着煤炉的味道，窗外传来自行车的铃声和早点铺的吆喝。这是1990年的江城--一个中部省会城市，正处于改革开放的浪潮中。}
{thought:我穿越了……回到了1990年。我知道接下来十年会发生什么：南方谈话、下海潮、股票认购证、房地产商品化、亚洲金融风暴……}
{narration:你今年22岁，刚从省城的一所大学毕业，分配到了江城国营纺织厂当技术员。月薪86块，住厂里的单身宿舍。}
{system|系统:逆流系统启动。宿主已穿越至1990年。本系统将辅助宿主在这个激荡年代逆袭改命。}
{dialogue|你（自言自语）:1990年……改革开放才十二年，到处都是机会。上辈子我错过了所有浪潮，这一次，绝不再错过。}
{narration:你走出宿舍，站在纺织厂的大门口。厂里的汽笛声响了，工人们骑着二八大杠鱼贯而入。这是铁饭碗的年代，大多数人一辈子就在一个单位干到退休。}
{thought:但我知道，铁饭碗很快就会打破。1992年南方谈话之后，下海潮会席卷全国。我必须提前准备。}
{system|系统:建议宿主先评估自身资源，制定穿越后的第一个行动计划。}
{narration:你摸了摸口袋--里面有这个月的工资86块钱，外加攒了三个月的积蓄200块。宿舍里还有一辆旧自行车和一台收音机。}
{narration:这就是你全部的家当。你深吸一口气，做出了穿越后的第一个决定。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 286;
      state.stats.intelligence = 6;
      state.stats.charisma = 5;
      state.stats.boldness = 5;
      state.stats.connections = 2;
      state.flags.era = "90s";
      state.flags.linearPath = true;
    },
    choices: [
      { text: "辞职下海，自己干！", next: "90s_lin_xiahai", effects: { boldness: 3 }, effectsHint: "勇气+3" },
      { text: "先在厂里干着，业余时间搞副业", next: "90s_lin_side", effects: { intelligence: 1, charisma: 1 }, effectsHint: "智力+1，人脉+1" },
      { text: "去深圳特区看看，那里遍地是黄金", next: "90s_lin_shenzhen", effects: { boldness: 2, charisma: 1 }, effectsHint: "勇气+2" }
    ]
  },

  "90s_lin_xiahai": {
    chapter: "第一幕 · 风起",
    title: "砸碎铁饭碗",
    text: `{narration:你走进厂长办公室，把辞职报告递了上去。}
{narration:厂长姓王，五十多岁，是个老派的国家干部。他看着你的辞职报告，眼镜差点掉下来。}
{dialogue|王厂长:小同志，你脑子没事吧？国营单位，铁饭碗啊！多少人想进都进不来，你要辞？}
{dialogue|你:王厂长，我想趁年轻出去闯闯。}
{dialogue|王厂长:闯什么？现在外面下海的那些人，十个有九个赔得底掉。你一个技术员，能干什么？}
{narration:你没有多解释。1990年的人很难理解，时代正在发生巨变。再过两年，下海就成了潮流，连很多处级干部都辞了职去经商。}
{thought:上辈子我就是太安分了，在厂里干了一辈子，最后下岗了也没走出去。这一次，我要主动出击。}
{narration:辞职后，你成了一个"待业青年"。在那个年代，辞掉国营单位的工作是需要极大勇气的--没有社保，没有医保，没有退休金，一切只能靠自己。}
{system|系统:宿主已辞职。风险极高，但自由度最大。建议尽快找到第一个赚钱的门路。}
{narration:你用仅有的286块钱，开始思考第一个生意做什么。}`,
    onEnter: (state, engine) => {
      state.flags.quitJob = true;
      state.stats.reputation += 2;
    },
    choices: [
      { text: "去批发市场进货，摆地摊", next: "90s_lin_stall", effects: { boldness: 1 } },
      { text: "利用技术特长，搞维修服务", next: "90s_lin_repair", effects: { intelligence: 1 } },
      { text: "去证券营业部看看股票", next: "90s_lin_stock", effects: { intelligence: 1, boldness: 1 } }
    ]
  },

  "90s_lin_side": {
    chapter: "第一幕 · 风起",
    title: "两条腿走路",
    text: `{narration:你决定先不辞职。白天在厂里上班，晚上和周末搞副业。这是最稳妥的方式。}
{narration:你在纺织厂的技术科工作，负责设备维护。工作不算忙，有大把的业余时间。}
{time:1990年下半年}
{narration:你用业余时间在夜市摆了个小摊，卖从汉正街进的袜子、毛巾和内衣。纺织厂的产品你拿货便宜，质量又有保证，很快就打开了销路。}
{narration:每天下班后，你骑着自行车驮着两大蛇皮袋货去夜市。一晚上能赚二三十块，比工资还高。}
{dialogue|同事老张:小林啊，你天天晚上出去干啥？搞对象了？}
{dialogue|你:嘿嘿，做点小买卖。}
{dialogue|老张:小心点，别让厂里知道了。搞副业可是要挨批的。}
{system|系统:副业模式启动。月收入增加200元。但需要提防厂里发现。}
{narration:半年下来，你攒了两千多块钱。这在1990年是一笔不小的数目--当时普通人一年的工资也就一千出头。}
{thought:钱有了，但还不够。我需要找到更大的机会。}`,
    choices: [
      { text: "辞职，全力做生意", next: "90s_lin_stall", effects: { boldness: 2 } },
      { text: "继续双线操作，攒更多本钱", next: "90s_lin_savings", effects: { intelligence: 1 } },
      { text: "拿积蓄去炒股", next: "90s_lin_stock", effects: { boldness: 1 } }
    ]
  },

  "90s_lin_shenzhen": {
    chapter: "第一幕 · 风起",
    title: "南下深圳",
    text: `{narration:你决定去深圳看看。1990年的深圳是改革开放的前沿阵地，无数人怀揣梦想涌向那里。}
{narration:你坐了二十多个小时的绿皮火车，终于到了深圳。走出火车站的那一刻，你被眼前的景象震撼了。}
{narration:到处都是工地，塔吊林立，机器轰鸣。马路上跑着各种各样的车--货车、面包车、还有罕见的私家车。街头巷尾到处是操着各地口音的年轻人，每个人都行色匆匆，眼中带着渴望。}
{dialogue|你:这就是深圳……跟江城完全是两个世界。}
{narration:你在深圳待了一个月，考察了各种生意模式。你看到了电子厂、服装厂、玩具厂，看到了华强北的电子市场，看到了蛇口的海关贸易。}
{thought:深圳的机会确实多，但竞争也激烈。而且我孤身一人，没有根基。也许我应该先在江城站稳脚跟，再来深圳发展。}
{narration:深圳之行虽然没有直接赚到钱，但大大开阔了你的眼界。你带回了几个生意点子和一些人脉。}
{system|系统:深圳考察完成。眼界大开，获得了新的商业灵感。}
{narration:回到江城后，你开始规划自己的第一个正式生意。}`,
    onEnter: (state, engine) => {
      state.stats.charisma += 2;
      state.stats.connections += 2;
      state.stats.intelligence += 1;
      state.flags.visitedShenzhen = true;
    },
    choices: [
      { text: "在江城开一家批发档口", next: "90s_lin_wholesale", effects: { charisma: 1 } },
      { text: "做深圳-江城的贸易", next: "90s_lin_trade", effects: { intelligence: 1, boldness: 1 } },
      { text: "先摆地摊，从小做起", next: "90s_lin_stall", effects: { boldness: 1 } }
    ]
  },

  "90s_lin_stall": {
    chapter: "第一幕 · 风起",
    title: "地摊起家",
    text: `{narration:你决定从摆地摊开始。这是最低成本的创业方式。}
{narration:你用全部积蓄去汉正街进了货--主要是袜子、手套、围巾等小商品。进货价很低，零售价可以翻两三倍。}
{time:1990年下半年-1991年}
{narration:你每天天不亮就起床，骑着自行车驮着货去市场占位。白天在批发市场卖，晚上去夜市卖。}
{narration:摆地摊的日子很辛苦。夏天顶着烈日，冬天冒着寒风。有时候城管来了，你得扛起货就跑。但你从不抱怨--每一分钱都是用汗水换来的。}
{dialogue|旁边的摊友:小林，你年纪轻轻的，怎么不去找个班上？}
{dialogue|你:上班一个月才一百来块，我摆摊一天就能赚这个数。}
{narration:半年后，你的地摊生意稳定了，每天净赚五六十块。你攒下了五千多块钱。}
{system|系统:地摊生意稳定。月收入约1500元，是普通工人的15倍。}
{thought:五千块够了。接下来不能再摆地摊了，得租个门面，做正规生意。}
{narration:你开始物色合适的门面，准备升级你的生意。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 5000;
      state.stats.boldness += 1;
      state.stats.reputation += 2;
    },
    choices: [
      { text: "租门面开小商品店", next: "90s_lin_shop", effects: { charisma: 1 } },
      { text: "做批发，给其他摊贩供货", next: "90s_lin_wholesale", effects: { intelligence: 1 } },
      { text: "拿积蓄去炒股认购证", next: "90s_lin_stock", effects: { boldness: 2 } }
    ]
  },

  "90s_lin_repair": {
    chapter: "第一幕 · 风起",
    title: "技术致富",
    text: `{narration:你利用自己的技术特长，开了一个电器维修摊。}
{narration:1990年，家电还是稀罕物。谁家的电视坏了、收音机不响了、电风扇不转了，都舍不得扔，一定要修。}
{narration:你在厂门口支了个摊，挂了个"电器维修"的牌子。凭着扎实的技术和公道的价格，很快口碑就传开了。}
{time:1990年下半年-1991年}
{narration:你的维修生意越来越好。从修收音机到修电视机，从修电风扇到修洗衣机，什么都会修。}
{narration:你还发现了一个商机：很多旧家电修好之后，可以低价收进来，翻新后再卖出去。一台旧电视机收进来二十块，修好卖八十块，利润惊人。}
{system|系统:维修+翻新双轨模式。月收入超过2000元。}
{thought:技术是我的优势。但维修的天花板太低了，我需要找到更大的生意。}
{narration:到1991年底，你攒了将近一万块钱。这在当时已经是一笔巨款了。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 10000;
      state.stats.intelligence += 2;
      state.stats.reputation += 3;
    },
    choices: [
      { text: "开一家正规的电器维修店", next: "90s_lin_shop", effects: { charisma: 1 } },
      { text: "转型做家电买卖", next: "90s_lin_wholesale", effects: { boldness: 1 } },
      { text: "拿积蓄去炒股认购证", next: "90s_lin_stock", effects: { boldness: 2 } }
    ]
  },

  "90s_lin_savings": {
    chapter: "第一幕 · 风起",
    title: "积累本钱",
    text: `{narration:你选择继续双线操作，白天上班，晚上做副业，慢慢积累本钱。}
{time:1991年}
{narration:这一年，你的副业越做越大。你不再只是摆夜市摊，开始给一些小商店供货。}
{narration:你利用在纺织厂的关系，拿到了出厂价的纺织品，然后加价卖给城里的个体户。这中间的利润非常可观。}
{narration:到1991年底，你的积蓄已经超过了一万五。这在当时算是一笔不小的财富。}
{system|系统:本钱积累完成。资金15000元，在1991年属于富裕水平。}
{thought:时机快到了。1992年南方谈话之后，整个中国都会掀起下海经商的浪潮。我必须在那之前做好准备。}
{narration:1992年春天，邓小平南方谈话的消息传来。你等待已久的时刻终于到了。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 15000;
      state.stats.intelligence += 1;
      state.stats.connections += 2;
    },
    choices: [
      { text: "辞职下海，开正规商铺", next: "90s_lin_shop", effects: { boldness: 2 } },
      { text: "做批发贸易", next: "90s_lin_wholesale", effects: { intelligence: 1 } },
      { text: "炒股认购证", next: "90s_lin_stock", effects: { boldness: 2 } }
    ]
  },

  "90s_lin_trade": {
    chapter: "第一幕 · 风起",
    title: "南北贸易",
    text: `{narration:你决定做深圳和江城之间的贸易生意。}
{narration:你在深圳进货--电子表、计算器、电子游戏机、随身听……这些在深圳便宜得要命的商品，运到江城可以翻三五倍。}
{narration:你每个月跑一趟深圳，进货后用火车托运回江城，然后在批发市场分销。}
{time:1990-1991年}
{narration:贸易生意利润丰厚，但也很辛苦。每次去深圳都要坐二十多小时的火车，到了之后要跑市场、谈价格、验货、打包、托运。}
{narration:但你的努力没有白费。一年下来，你的净利润超过了三万块。这在1991年简直是一笔天文数字--当时普通工人一年的工资才一千出头。}
{system|系统:贸易生意大获成功！年利润3万元，是普通工人的30倍。}
{thought:贸易赚钱快，但天花板也明显。我不能一辈子做倒爷。我需要建立自己的事业。}
{narration:你开始思考下一步的发展方向。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 30000;
      state.stats.intelligence += 2;
      state.stats.charisma += 2;
      state.stats.connections += 3;
    },
    choices: [
      { text: "在江城开批发公司", next: "90s_lin_wholesale", effects: { charisma: 1 } },
      { text: "开零售店，做品牌", next: "90s_lin_shop", effects: { intelligence: 1 } },
      { text: "拿利润去炒股认购证", next: "90s_lin_stock", effects: { boldness: 2 } }
    ]
  },

  // ========== 第二幕：浪潮 (1992-1994) ==========

  "90s_lin_stock": {
    chapter: "第二幕 · 浪潮",
    title: "认购证",
    text: `{narration:你来到了江城证券营业部门口。}
{narration:1991-1992年，股票认购证是那个年代最疯狂的财富神话。一张30元的认购证，中签后可以买到原始股，上市后翻几倍甚至几十倍。}
{narration:营业部门口挤满了人，有的拿着报纸研究，有的三五成群讨论，有的只是来凑热闹。空气中弥漫着一种躁动的气氛。}
{thought:我知道认购证的疯狂才刚刚开始。1992年上海的认购证更是创造了无数百万富翁。但现在的问题是--我该投入多少？}
{narration:你看到一个瘦高个儿蹲在墙角翻报纸，神情专注。他不像其他人那样急躁，而是在认真地分析什么。}
{system|系统:股票认购证窗口期打开。这是一个高风险高回报的机会。}
{narration:你需要决定：花多少钱买认购证？}`,
    onEnter: (state, engine) => {
      state.flags.atStockMarket = true;
    },
    choices: [
      { text: "花一半积蓄买认购证", next: "90s_lin_stock_buy", effects: { boldness: 1 }, effectsHint: "一半身家押上" },
      { text: "全部积蓄all in", next: "90s_lin_stock_allin", require: { boldness: 7 }, effects: { boldness: 2 }, effectsHint: "破釜沉舟" },
      { text: "只买几张试试水", next: "90s_lin_stock_small", effects: { intelligence: 1 }, effectsHint: "稳妥为主" },
      { text: "不买，太冒险了", next: "90s_lin_stock_pass", effects: { intelligence: 1 } }
    ]
  },

  "90s_lin_stock_buy": {
    chapter: "第二幕 · 浪潮",
    title: "半仓押注",
    text: `{narration:你决定花一半积蓄买认购证。}
{narration:你走进营业部，排了两个小时的队，终于买到了认购证。每一张30元，你买了一百张，花了三千块。}
{time:1992年}
{narration:等待开奖的日子是最煎熬的。你每天守在收音机旁，听财经新闻。}
{narration:终于，开奖结果出来了。你的认购证中签了十五张！这意味着你可以用这些认购证买到十五个账户的原始股。}
{system|系统:认购证中签15张！可以购买原始股。}
{narration:你用中签的认购证买入了原始股。几个月后，股票上市，你的三千块变成了将近两万块。}
{thought:六倍多的回报！但我知道，这只是开始。1995年的327国债期货，才是真正的财富大爆炸。}
{narration:你带着两万块的本金和炒股经验，开始思考下一步的计划。这时候，南方谈话的消息传来，全国掀起了下海经商的浪潮。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 20000;
      state.stats.intelligence += 2;
      state.stats.boldness += 1;
    },
    choices: [
      { text: "继续炒股，等待更大的机会", next: "90s_lin_stock_327", effects: { boldness: 1 } },
      { text: "用赚的钱开商铺做生意", next: "90s_lin_shop", effects: { charisma: 1 } },
      { text: "做批发贸易", next: "90s_lin_wholesale", effects: { intelligence: 1 } }
    ]
  },

  "90s_lin_stock_allin": {
    chapter: "第二幕 · 浪潮",
    title: "全仓押注",
    text: `{narration:你做了一个疯狂的决定--把全部积蓄都拿来买认购证。}
{narration:你把所有的钱换成了认购证。周围的人都觉得你疯了，但你知道，这是一个千载难逢的机会。}
{time:1992年}
{narration:开奖结果出来了。你的认购证中签率超过了平均水平的两倍！你买到了大量的原始股。}
{narration:股票上市后，你的全部身家翻了将近十倍。你从一个万元户，变成了一个十万富翁。}
{system|系统:全仓认购证大获成功！资产暴增至10万元。}
{narration:你在证券营业部一战成名。那个蹲在墙角翻报纸的瘦高个儿主动找你搭话。}
{dialogue|瘦高个:兄弟，我叫张维国。你的运气真好。}
{dialogue|你:不只是运气。我研究过认购证的中签概率和预期收益，这是一笔划算的投资。}
{dialogue|张维国:有意思。我对股票和期货有些研究，不如我们交个朋友，以后多交流？}
{narration:你和张维国交换了联系方式。你感觉这个人不简单，以后可能用得上。}
{thought:张维国……这个名字我好像在哪里听过。不管了，多个朋友多条路。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 100000;
      state.stats.intelligence += 2;
      state.stats.boldness += 2;
      state.stats.connections += 3;
      state.flags.metZhangWeiguo = true;
    },
    choices: [
      { text: "继续炒股，等待327国债期货", next: "90s_lin_stock_327", effects: { boldness: 1 } },
      { text: "用赚的钱做生意", next: "90s_lin_shop", effects: { charisma: 1 } },
      { text: "投资房地产", next: "90s_lin_realestate", effects: { intelligence: 1 } }
    ]
  },

  "90s_lin_stock_small": {
    chapter: "第二幕 · 浪潮",
    title: "小试牛刀",
    text: `{narration:你只买了十张认购证，花了三百块，权当试试水。}
{narration:开奖结果出来了，你中签了两张。赚了两千多块，回报率不错，但总量不大。}
{thought:有点保守了。不过没关系，赚钱的机会多的是。}
{narration:你带着赚到的钱和炒股经验，开始规划下一步。}`,
    choices: [
      { text: "继续关注股市", next: "90s_lin_stock_327", effects: { intelligence: 1 } },
      { text: "用赚的钱做生意", next: "90s_lin_shop", effects: { charisma: 1 } },
      { text: "做批发贸易", next: "90s_lin_wholesale", effects: { intelligence: 1 } }
    ]
  },

  "90s_lin_stock_pass": {
    chapter: "第二幕 · 浪潮",
    title: "按兵不动",
    text: `{narration:你决定不碰股票。太冒险了。你宁愿把赚来的钱投入更实在的生意。}
{narration:你在营业部门口看了一会儿热闹，然后转身离开。}
{thought:股市有风险，我更相信实业。踏踏实实做生意，比炒股靠谱。}
{narration:你带着自己的积蓄，开始寻找更稳妥的生意机会。}`,
    choices: [
      { text: "开商铺做生意", next: "90s_lin_shop", effects: { charisma: 1 } },
      { text: "做批发贸易", next: "90s_lin_wholesale", effects: { intelligence: 1 } },
      { text: "投资房地产", next: "90s_lin_realestate", effects: { intelligence: 1 } }
    ]
  },

  "90s_lin_stock_327": {
    chapter: "第二幕 · 浪潮",
    title: "327国债",
    text: `{narration:你继续关注股市和期货市场。你知道，1995年2月，327国债期货事件将创造中国股市历史上最疯狂的财富神话。}
{time:1993-1994年}
{narration:在等待327的日子里，你没有闲着。你在股市里反复操作，低买高卖，资产稳步增长。你还和张维国成了好朋友，经常一起交流行情。}
{dialogue|张维国:老弟，你觉得327国债会怎么走？}
{dialogue|你:我觉得国家不会让国债跌。通胀虽然在控制，但保增长的需求还在。国家大概率会加息保值。}
{dialogue|张维国:有道理。那你是准备做多了？}
{dialogue|你:看情况。327的杠杆很大，做对了翻几倍，做错了倾家荡产。我需要等到最后时刻再做决定。}
{time:1995年2月}
{narration:327国债期货的关键时刻到了。市场上多空双方激烈博弈，一方是管金生为首的空头，一方是财政部暗中的多头。}
{narration:你知道最终结果：财政部宣布加息，327国债暴涨，空头爆仓，多头大赚。管金生锒铛入狱，而提前布局多头的投资者一夜暴富。}
{system|系统:327国债期货事件即将爆发。这是穿越者最重要的财富机会之一。}
{narration:你站在证券营业部的大厅里，看着跳动的数字，做出了一个将改变你命运的决定。}`,
    onEnter: (state, engine) => {
      state.stats.intelligence += 2;
      state.stats.funds += 50000;
    },
    choices: [
      { text: "满仓做多--赌上一切", next: "90s_lin_327_allin", require: { boldness: 8 }, effects: { boldness: 2 } },
      { text: "半仓做多--留有余地", next: "90s_lin_327_half", effects: { intelligence: 1 } },
      { text: "清仓离场--太危险了", next: "90s_lin_327_exit", effects: { intelligence: 2 } }
    ]
  },

  "90s_lin_327_allin": {
    chapter: "第二幕 · 浪潮",
    title: "财富自由",
    text: `{narration:你满仓做多了327国债期货。}
{narration:1995年2月23日，财政部宣布加息。327国债暴涨。}
{narration:你看着屏幕上飞涨的数字，心跳加速。你的仓位在几个小时内翻了五倍。}
{narration:当尘埃落定时，你的资产从十几万暴增到了将近一百万。你在一天之内，从一个普通的小商人，变成了百万富翁。}
{system|系统:327国债大获全胜！资产突破100万元。宿主已实现初步财务自由。}
{dialogue|张维国（电话）:老弟！你赚疯了吧？我跟着你也赚了不少！}
{dialogue|你:见好就收。327之后，期货市场会整顿，短期内不会再有这么大的机会了。}
{thought:一百万。在1995年，这笔钱可以买十套房子，或者开一家大公司。我终于有了真正的本钱。}
{narration:你带着一百万离开了证券营业部。从此以后，你的舞台不再局限于小打小闹，而是真正的商业世界。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 1000000;
      state.stats.boldness += 3;
      state.stats.reputation += 10;
      state.flags.richFromStock = true;
    },
    choices: [
      { text: "投资房地产，买地买房", next: "90s_lin_realestate", effects: { intelligence: 1 } },
      { text: "开工厂，做实业", next: "90s_lin_factory", effects: { boldness: 1 } },
      { text: "做批发连锁，扩大商业版图", next: "90s_lin_wholesale", effects: { charisma: 1 } }
    ]
  },

  "90s_lin_327_half": {
    chapter: "第二幕 · 浪潮",
    title: "稳健获利",
    text: `{narration:你半仓做多了327国债期货。}
{narration:财政部宣布加息后，327暴涨。你的半仓获得了丰厚的回报，资产翻了三倍。}
{narration:虽然没有满仓那么疯狂，但你也很满意了。你的资产从十几万增长到了将近五十万。}
{system|系统:327半仓获利。资产达到50万元。}
{thought:五十万，在1995年也是一笔巨款了。而且我没有把所有鸡蛋放在一个篮子里，还有一半资金在手里。}
{narration:你带着五十万离开了证券营业部，开始规划下一步的商业布局。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 500000;
      state.stats.intelligence += 2;
      state.stats.boldness += 1;
    },
    choices: [
      { text: "投资房地产", next: "90s_lin_realestate", effects: { intelligence: 1 } },
      { text: "开工厂，做实业", next: "90s_lin_factory", effects: { boldness: 1 } },
      { text: "做批发连锁", next: "90s_lin_wholesale", effects: { charisma: 1 } }
    ]
  },

  "90s_lin_327_exit": {
    chapter: "第二幕 · 浪潮",
    title: "安全第一",
    text: `{narration:你在327之前清仓离场了。你觉得风险太大，不值得赌。}
{narration:事后证明，如果你做了多，可以大赚一笔。但你并不后悔--你保住了本金，而且在接下来的日子里，你把精力放在了更稳妥的生意上。}
{system|系统:宿主选择保守策略。错过了327的暴利，但保住了本金。}
{thought:赚不到的钱不叫亏。我有自己的节奏，不需要跟别人比。}
{narration:你带着手里的积蓄，继续发展你的生意。}`,
    onEnter: (state, engine) => {
      state.stats.intelligence += 2;
    },
    choices: [
      { text: "开商铺做生意", next: "90s_lin_shop", effects: { charisma: 1 } },
      { text: "做批发贸易", next: "90s_lin_wholesale", effects: { intelligence: 1 } },
      { text: "投资房地产", next: "90s_lin_realestate", effects: { intelligence: 1 } }
    ]
  },

  // ========== 第三幕：扩张 (1995-1997) ==========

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
{thought:商铺做到了这个规模，接下来要么开连锁，要么做批发，要么开工厂。我需要选择一条路走到底。}`,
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

  "90s_lin_wholesale": {
    chapter: "第三幕 · 扩张",
    title: "批发大王",
    text: `{narration:你决定做批发生意，给其他零售商供货。}
{narration:你在江城批发市场租了一个大档口，从广州、义乌、深圳进货，然后批发给江城及周边县城的零售商。}
{time:1992-1995年}
{narration:你的批发生意迅速做大。你的货源稳定、价格低、品种全，很快成为了江城最大的批发商之一。}
{narration:你的客户覆盖了周边十几个县城的几千家小商店。每天的出货量以卡车计算。}
{system|系统:批发业务蒸蒸日上！年营业额超过500万，净利润超过50万。}
{narration:你还建立了一个物流配送网络，用自己的货车给客户送货上门。这在当时是非常超前的服务。}
{dialogue|客户老王:林老板，你这送货上门的服务太方便了。以后我家的货全从你这里进。}
{thought:批发做大了，要么往上游走开工厂，要么往下游走开连锁。我需要做出选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 500000;
      state.stats.intelligence += 2;
      state.stats.charisma += 2;
      state.stats.connections += 5;
    },
    choices: [
      { text: "开连锁超市，做零售", next: "90s_lin_supermarket", effects: { boldness: 1 } },
      { text: "开工厂，做自己的品牌", next: "90s_lin_factory", effects: { intelligence: 1 } },
      { text: "继续做大批发，垄断渠道", next: "90s_lin_wholesale_king", effects: { charisma: 2 } }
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

  "90s_lin_factory": {
    chapter: "第三幕 · 扩张",
    title: "办厂兴业",
    text: `{narration:你决定开工厂，做实业。}
{narration:你在江城郊区租了一间旧厂房，招了二十个工人，开了一家日用品加工厂。你的产品主要是毛巾、袜子、内衣等纺织品。}
{narration:凭着之前做批发建立的渠道，你的产品不愁销路。而且自己生产自己卖，利润比从别人那里进货高出一倍。}
{time:1994-1996年}
{narration:你的工厂越做越大。从二十人扩大到一百人，从一间厂房扩大到三间。你的产品不仅在国内卖，还开始接外贸订单。}
{system|系统:工厂经营成功！员工100人，年产值超过800万。}
{narration:一个港商找上门来，想下一笔大额外贸订单。但这需要你扩大产能，投入大量资金。}
{dialogue|港商:林老板，你这个品质不错。我给你下五十万的订单，但你要保证三个月内交货。能做到吗？}
{dialogue|你:能。但我需要预付款。}
{dialogue|港商:没问题，预付三成。}
{narration:你面临一个关键决策：接不接这个大单？接了就要扩大产能，风险和回报都很大。}`,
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

  // ========== 第四幕：风暴 (1997-1999) ==========

  "90s_lin_supermarket": {
    chapter: "第四幕 · 风暴",
    title: "连锁超市",
    text: `{narration:你决定开连锁超市。}
{time:1995-1997年}
{narration:你在江城开了第一家大型超市。这是江城第一家真正意义上的现代超市--自选购物、明码标价、统一收银。开业当天，人山人海，排队结账的人从收银台排到了门口。}
{narration:你的超市模式大获成功。一年内开了三家，两年内开了八家。你的"逆流超市"成了江城最大的零售连锁。}
{system|系统:连锁超市扩张成功！8家门店，年营业额超过3000万。}
{narration:1997年，亚洲金融风暴席卷而来。很多企业倒闭，但你的超市因为主打日用品，需求刚性，受影响不大。}
{dialogue|李经理:老林，这次金融风暴很厉害。好几个跟百货大楼合作的供应商都倒了。你的超市怎么样？}
{dialogue|你:没问题。日用品是刚需，经济再差人也要买东西。而且我手里有现金，没有负债。}
{narration:在别人收缩的时候，你反而逆势扩张。你低价收购了几家倒闭的商铺，扩大了自己的版图。}
{thought:危机就是机会。别人恐惧时我贪婪，这句话放在什么时候都管用。}
{narration:到1999年，你的连锁超市已经拥有了十五家门店，年营业额超过五千万。你面临一个重大决策。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 5000000;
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

  "90s_lin_wholesale_king": {
    chapter: "第四幕 · 风暴",
    title: "批发帝国",
    text: `{narration:你继续做大批发，垄断渠道。}
{time:1995-1997年}
{narration:你的批发业务覆盖了整个江城及周边五个地市。你拥有三十多辆配送货车，一百多个员工，是华中地区最大的日用品批发商。}
{narration:你还开始做总代理--拿到了多个知名品牌的省级代理权。这意味着江城及周边所有的零售商，要进这些品牌的货，都必须经过你。}
{system|系统:批发帝国成型！省级代理10个品牌，年营业额超过5000万。}
{narration:1997年亚洲金融风暴，很多零售商倒闭，你的应收账款出现了坏账。但你凭借雄厚的实力和多元化的客户结构，挺了过来。}
{thought:批发做到这个规模，天花板已经很明显了。要么往上游做工厂，要么往下游做零售。}`,
    choices: [
      { text: "转型开连锁超市", next: "90s_lin_supermarket", effects: { boldness: 1 } },
      { text: "开工厂做自有品牌", next: "90s_lin_brand", effects: { intelligence: 1 } },
      { text: "维持现状，做稳赚的批发王", next: "90s_lin_ending_wholesale_king" }
    ]
  },

  "90s_lin_developer": {
    chapter: "第四幕 · 风暴",
    title: "地产开发",
    text: `{narration:你决定做房地产开发。}
{narration:你成立了一家房地产公司，拍下了江城老城区一块黄金地皮。你计划开发一个集商业和住宅于一体的综合楼盘。}
{time:1995-1997年}
{narration:你的第一个楼盘"逆流花园"开盘即售罄。你凭借着精准的地段选择和过硬的建筑质量，在江城地产界一战成名。}
{narration:但1997年亚洲金融风暴让楼市急剧降温。很多开发商资金链断裂，跑路的跑路，跳楼的跳楼。}
{system|系统:金融风暴冲击房地产市场！多个开发商倒闭。}
{dialogue|银行经理:林总，你的贷款我们需要重新评估。现在市场不好，银行要控制风险。}
{narration:你面临着巨大的压力。你的楼盘还有二期没有开发，但银行在收紧贷款，市场在下滑。你需要做出关键决策。}
{thought:我知道这场风暴是暂时的。1998年住房制度改革后，房地产会迎来更猛烈的上涨。我只需要撑过这一两年。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 3000000;
      state.stats.boldness += 2;
      state.stats.reputation += 8;
    },
    choices: [
      { text: "咬牙坚持，等市场回暖", next: "90s_lin_ending_realestate_magnate", require: { boldness: 9 }, effects: { boldness: 1 } },
      { text: "降价促销，回笼资金", next: "90s_lin_ending_property_survivor", effects: { intelligence: 1 } },
      { text: "卖掉项目，退出地产", next: "90s_lin_ending_diversified" }
    ]
  },

  "90s_lin_flipper": {
    chapter: "第四幕 · 风暴",
    title: "炒房客",
    text: `{narration:你继续炒房买地。}
{time:1995-1997年}
{narration:你在江城大量买入地皮和房产。你的策略很简单：低买高卖，快进快出。}
{narration:到1997年初，你持有的房产和地皮总价值超过了两千万。但亚洲金融风暴来了，市场急转直下。}
{narration:房价暴跌，你的资产缩水了一半。有些房产甚至卖不出去，因为市场上根本没有买家。}
{system|系统:金融风暴重创房地产市场！资产缩水50%。}
{thought:我太贪了。上辈子见过无数次"泡沫破裂"的案例，没想到自己也没躲过。}
{narration:你面临一个艰难的选择：是割肉卖出，还是死扛等回暖？}`,
    choices: [
      { text: "死扛，等市场回暖", next: "90s_lin_ending_landlord", effects: { boldness: 1 } },
      { text: "割肉卖掉一部分，保留核心资产", next: "90s_lin_ending_property_flipper", effects: { intelligence: 1 } },
      { text: "全部清仓，转投其他领域", next: "90s_lin_ending_diversified" }
    ]
  },

  "90s_lin_export": {
    chapter: "第四幕 · 风暴",
    title: "出口外贸",
    text: `{narration:你接下了港商的大单，扩大产能做出口。}
{time:1995-1997年}
{narration:你的工厂全力运转，为港商生产外贸订单。你的产品质量过硬，交货及时，港商非常满意，后续又下了更多订单。}
{narration:你的工厂从一百人扩大到三百人，年产值超过两千万。你的产品出口到东南亚、中东和非洲。}
{system|系统:出口业务蓬勃发展！年出口额超过2000万。}
{narration:但1997年亚洲金融风暴爆发，东南亚货币大幅贬值。你的出口订单急剧减少，很多客户违约取消订单。}
{dialogue|港商（电话）:林老板，不好意思，这次风暴太厉害了。我的资金链断了，下半年的订单只能取消了。}
{narration:你面临着产能过剩、订单减少、库存积压的困境。你需要迅速做出调整。}
{thought:金融风暴的影响是暂时的，但我不能坐以待毙。我需要找到新的出路。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 2000000;
      state.stats.boldness += 2;
      state.stats.reputation += 8;
    },
    choices: [
      { text: "转型做国内市场，创立品牌", next: "90s_lin_brand", effects: { intelligence: 2 } },
      { text: "坚持做出口，等风暴过去", next: "90s_lin_ending_industrial_king", require: { boldness: 9 } },
      { text: "缩减产能，保守经营", next: "90s_lin_ending_steady_factory" }
    ]
  },

  "90s_lin_brand": {
    chapter: "第四幕 · 风暴",
    title: "品牌之路",
    text: `{narration:你决定转型做国内市场，创立自己的品牌。}
{time:1997-1999年}
{narration:你注册了一个品牌--"逆流"。你的产品从低端代工转向中高端自有品牌。}
{narration:你在电视台打了广告，在各大商场开了专柜。你的品牌定位是"品质生活，逆流而上"--主打性价比和品质。}
{narration:品牌建设是一个漫长的过程，但你的坚持开始得到回报。到1999年，"逆流"品牌在江城及周边地区已经有了相当的知名度。}
{system|系统:品牌建设初见成效！"逆流"品牌区域知名度排名前三。}
{narration:你的年营收超过三千万，品牌价值开始显现。你面临一个新的选择：是继续深耕区域市场，还是走向全国？}
{thought:品牌是长期的事业。我需要决定接下来的战略方向。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 3000000;
      state.stats.intelligence += 2;
      state.stats.charisma += 2;
      state.stats.reputation += 10;
    },
    choices: [
      { text: "与连锁巨头合作，走向全国", next: "90s_lin_ending_brand_nation", require: { charisma: 9 } },
      { text: "自建渠道，保持独立", next: "90s_lin_ending_brand_independent" },
      { text: "多元化发展，品牌+地产+投资", next: "90s_lin_ending_brand_empire", require: { intelligence: 10, charisma: 9 } }
    ]
  },

  "90s_lin_steady_factory": {
    chapter: "第四幕 · 风暴",
    title: "稳健经营",
    text: `{narration:你选择稳健经营，不冒进。}
{time:1995-1999年}
{narration:你没有接大额外贸订单，而是专注于国内市场，稳步扩大产能。你的工厂员工一百人，年产值八百万，利润率稳定在15%左右。}
{narration:1997年金融风暴对你影响不大，因为你的客户都在国内，而且你的产品是刚需日用品。}
{system|系统:稳健经营策略成功。工厂在金融风暴中安然无恙。}
{narration:到1999年，你的工厂已经发展成为江城最大的日用品生产企业之一。你的资产超过五百万，在当地颇有名望。}
{thought:虽然没有一夜暴富，但稳稳当当赚到的钱，才是最踏实的。}
{narration:站在1999年的门槛上，你回顾这十年的创业历程，心中感慨万千。}`,
    choices: [
      { text: "继续做工厂，稳扎稳打", next: "90s_lin_ending_factory_boss" },
      { text: "转型做品牌，寻求突破", next: "90s_lin_brand", effects: { boldness: 1 } },
      { text: "卖掉工厂，享受生活", next: "90s_lin_ending_hermit" }
    ]
  },

  // ========== 第五幕：终局结局 ==========

  "90s_lin_ending_retail_empire": {
    chapter: "终章 · 逆流十年",
    title: "零售帝国",
    isEnding: true,
    endingRank: "legendary",
    endingEra: "90s",
    endingTitle: "零售帝国",
    text: `{narration:你选择继续扩张，做全省连锁。}
{time:1999年}
{narration:到1999年底，你的"逆流超市"已经拥有了三十家门店，覆盖了整个华中地区。年营业额超过一亿，净利润超过一千万。}
{system|系统:最终评价--传奇。从286块钱到零售帝国，你用十年时间完成了逆袭。}
{narration:你成为了江城最成功的企业家之一。你的超市解决了上千人的就业，改变了无数家庭的购物方式。}
{dialogue|记者:林总，您成功的秘诀是什么？}
{dialogue|你:没有秘诀。就是在对的时间做了对的事。1990年下海，1992年开店，1995年做连锁，1997年逆势扩张。每一步都踩在了时代的节拍上。}
{thought:穿越给了我地图，但路是自己走的。感谢那个1990年夏天敢砸铁饭碗的自己。}`
  },

  "90s_lin_ending_retail_partner": {
    chapter: "终章 · 逆流十年",
    title: "全国连锁",
    isEnding: true,
    endingRank: "great",
    endingEra: "90s",
    endingTitle: "全国连锁",
    text: `{narration:你引入了战略投资，开始向全国扩张。}
{time:1999年}
{narration:一家大型零售集团投资了你的超市，你利用对方的资金和资源，迅速在全国铺开了五十家门店。}
{system|系统:最终评价--辉煌。你的超市从区域品牌走向了全国。}
{narration:虽然你出让了一部分股权，但你的事业版图扩大了十倍。你的个人身家超过了五千万。}
{thought:一个人的力量终究有限。借助资本的力量，才能走得更远。}`
  },

  "90s_lin_ending_diversified": {
    chapter: "终章 · 逆流十年",
    title: "多元发展",
    isEnding: true,
    endingRank: "good",
    endingEra: "90s",
    endingTitle: "多元发展",
    text: `{narration:你选择卖掉部分资产，转投其他领域。}
{time:1999年}
{narration:你把超市和工厂的股份卖了一部分，套现了一大笔钱。你用这些钱做了多元化投资：买了一些地皮、投了几家小公司、在银行存了一大笔定期。}
{system|系统:最终评价--良好。多元化的资产配置让你在各个领域都有收获。}
{narration:你的总资产超过了两千万，而且分布在不同领域，风险很低。你过上了富足而安稳的生活。}
{thought:不把鸡蛋放在一个篮子里。这是我穿越后学到的最重要的一课。}`
  },

  "90s_lin_ending_wholesale_king": {
    chapter: "终章 · 逆流十年",
    title: "批发之王",
    isEnding: true,
    endingRank: "great",
    endingEra: "90s",
    endingTitle: "批发之王",
    text: `{narration:你选择维持现状，做稳赚的批发王。}
{time:1999年}
{narration:到1999年，你的批发公司已经是华中地区最大的日用品批发商。年营业额超过五千万，净利润超过五百万。}
{system|系统:最终评价--辉煌。你是华中地区的批发之王。}
{narration:你没有追求最大的规模，但你做到了最稳的生意。你的批发帝国像一棵大树，根基深厚，枝繁叶茂。}
{thought:做生意不一定要做到最大。做到最稳，也是一种成功。}`
  },

  "90s_lin_ending_realestate_magnate": {
    chapter: "终章 · 逆流十年",
    title: "地产大亨",
    isEnding: true,
    endingRank: "legendary",
    endingEra: "90s",
    endingTitle: "地产大亨",
    text: `{narration:你咬牙坚持，等市场回暖。}
{time:1998-1999年}
{narration:1998年，住房制度改革全面推行，福利分房取消，商品房市场爆发。你的楼盘二期在市场回暖后开盘，价格比一期翻了一倍。}
{narration:到1999年，你的房地产公司已经是江城最大的开发商之一。你开发的楼盘遍布江城，总销售额超过两亿。}
{system|系统:最终评价--传奇。在最低谷时坚持，在最高峰时收获。}
{narration:你的个人资产超过五千万。你用地产赚的钱又投了几块地皮，为未来二十年的房地产黄金时代做好了布局。}
{dialogue|你:房地产的黄金时代才刚刚开始。未来二十年，这块地皮会翻五十倍。}
{thought:穿越者最大的优势，就是知道冬天后面是春天。}`
  },

  "90s_lin_ending_property_survivor": {
    chapter: "终章 · 逆流十年",
    title: "楼市幸存者",
    isEnding: true,
    endingRank: "good",
    endingEra: "90s",
    endingTitle: "楼市幸存者",
    text: `{narration:你选择降价促销，回笼资金。}
{time:1997-1999年}
{narration:你的降价策略奏效了。虽然利润大打折扣，但你成功回笼了资金，度过了最艰难的时期。}
{narration:当1998年楼市回暖时，你手里有充足的现金，又拿了几块新地皮。你的资产稳步增长到两千万。}
{system|系统:最终评价--良好。在危机中活下来，就是最大的胜利。}
{narration:你没有成为最大的地产商，但你在风暴中活了下来，并且变得更强大。}
{thought:做生意，活着比赚钱更重要。活下来了，就还有机会。}`
  },

  "90s_lin_ending_property_flipper": {
    chapter: "终章 · 逆流十年",
    title: "炒房达人",
    isEnding: true,
    endingRank: "good",
    endingEra: "90s",
    endingTitle: "炒房达人",
    text: `{narration:你选择割肉卖掉一部分，保留核心资产。}
{time:1997-1999年}
{narration:你在低位卖掉了一半房产，损失了不少钱。但保留下来的核心资产，在1998年楼市回暖后大幅升值。}
{narration:到1999年，你的房产总价值恢复到了一千五百万。虽然没有之前两千万的巅峰，但也算不错的成绩。}
{system|系统:最终评价--良好。及时止损，保住核心，东山再起。}
{thought:贪字头上一把刀。如果不是太贪心，就不会在泡沫最高点还加仓。这个教训，值一千万。}`
  },

  "90s_lin_ending_landlord": {
    chapter: "终章 · 逆流十年",
    title: "逍遥房东",
    isEnding: true,
    endingRank: "good",
    endingEra: "90s",
    endingTitle: "逍遥房东",
    text: `{narration:你选择死扛，等市场回暖。}
{time:1998-1999年}
{narration:1998年住房制度改革后，楼市回暖。你持有的房产价值大幅回升。到1999年，你的房产总价值超过了一千万。}
{narration:你不再炒房，而是把房产全部出租，做起了包租公。每月的租金收入超过五万块，过着逍遥自在的生活。}
{system|系统:最终评价--良好。从炒房客到逍遥房东，你找到了最舒服的位置。}
{narration:你每天喝茶遛鸟收房租，过着让人羡慕的生活。你的房产在未来二十年还会持续升值，但你已经不在意了。}
{thought:人这一辈子，赚多少钱不是最重要的。最重要的是活得自在。}`
  },

  "90s_lin_ending_industrial_king": {
    chapter: "终章 · 逆流十年",
    title: "制造之王",
    isEnding: true,
    endingRank: "great",
    endingEra: "90s",
    endingTitle: "制造之王",
    text: `{narration:你坚持做出口，等风暴过去。}
{time:1998-1999年}
{narration:亚洲金融风暴过后，出口市场逐渐恢复。你的工厂凭借过硬的品质和良好的信誉，重新获得了大量订单。}
{narration:到1999年，你的工厂员工超过五百人，年产值超过五千万。你的产品出口到二十多个国家。}
{system|系统:最终评价--辉煌。你是江城的制造之王，中国制造的一份子。}
{narration:你的工厂成为了当地的纳税大户和就业大户。你用实业改变了无数人的命运--他们从农民变成了产业工人，从贫困走向了小康。}
{thought:实业兴国。这是穿越者最该做的事--不是炒股炒房，而是做实业，创造真正的价值。}`
  },

  "90s_lin_ending_steady_factory": {
    chapter: "终章 · 逆流十年",
    title: "工厂老板",
    isEnding: true,
    endingRank: "good",
    endingEra: "90s",
    endingTitle: "工厂老板",
    text: `{narration:你选择缩减产能，保守经营。}
{time:1997-1999年}
{narration:金融风暴期间，你缩减了产能，裁掉了一部分工人。虽然痛苦，但保住了公司的核心。}
{narration:风暴过后，你的工厂恢复到了正常水平。到1999年，你的工厂年产值六百万，利润一百万。}
{system|系统:最终评价--良好。稳健经营，渡过难关。}
{narration:你没有成为最大的工厂主，但你的工厂在风雨中屹立不倒。你的资产超过五百万，在当地颇有名望。}
{thought:做实业不容易，但踏实。每一分钱都是实实在在赚来的。}`
  },

  "90s_lin_ending_factory_boss": {
    chapter: "终章 · 逆流十年",
    title: "实业报国",
    isEnding: true,
    endingRank: "great",
    endingEra: "90s",
    endingTitle: "实业报国",
    text: `{narration:你选择继续做工厂，稳扎稳打。}
{time:1999年}
{narration:到1999年底，你的工厂已经发展成为江城最大的日用品生产企业。员工三百人，年产值一千五百万，利润两百万。}
{system|系统:最终评价--辉煌。用实业改变命运，用产品服务千家万户。}
{narration:你的工厂解决了三百人的就业，带动了周边的配套产业。你用实业证明了自己的价值。}
{dialogue|你:我做不了首富，但我能养活三百个家庭。这就够了。}
{thought:穿越给我最大的启示：做实业虽然慢，但每一步都踩在实地上。}`
  },

  "90s_lin_ending_brand_nation": {
    chapter: "终章 · 逆流十年",
    title: "国民品牌",
    isEnding: true,
    endingRank: "legendary",
    endingEra: "90s",
    endingTitle: "国民品牌",
    text: `{narration:你选择与连锁巨头合作，走向全国。}
{time:1999年}
{narration:你的"逆流"品牌通过与全国连锁超市的合作，迅速铺向了全国各地。到1999年底，你的品牌产品在全国超过一千家商场销售。}
{narration:你的年营收突破一亿，品牌估值超过五千万。你从一个摆地摊的小贩，变成了一个国民品牌的创始人。}
{system|系统:最终评价--传奇。从地摊到国民品牌，这是最励志的逆袭故事。}
{narration:"逆流"品牌成为了90年代中国制造业崛起的缩影。你的故事被写进了教材，激励了无数创业者。}
{thought:品牌是穿越者最好的遗产。产品会过时，但品牌会传承下去。}`
  },

  "90s_lin_ending_brand_independent": {
    chapter: "终章 · 逆流十年",
    title: "独立品牌",
    isEnding: true,
    endingRank: "great",
    endingEra: "90s",
    endingTitle: "独立品牌",
    text: `{narration:你选择自建渠道，保持独立。}
{time:1999年}
{narration:你没有接受外部投资，而是自建了销售渠道。你在全国开了二十家品牌专卖店，主打品质和性价比。}
{narration:虽然规模不如跟巨头合作的方案大，但你的品牌完全独立，不受制于人。年营收五千万，利润八百万。}
{system|系统:最终评价--辉煌。独立自主，走自己的路。}
{narration:你的品牌在区域市场有着极高的忠诚度。你证明了，不靠大树也能长成大树。}
{thought:独立的好处是自由。我的品牌，我说了算。}`
  },

  "90s_lin_ending_brand_empire": {
    chapter: "终章 · 逆流十年",
    title: "商业帝国",
    isEnding: true,
    endingRank: "legendary",
    endingEra: "90s",
    endingTitle: "商业帝国",
    text: `{narration:你选择多元化发展，品牌+地产+投资。}
{time:1999年}
{narration:你打造了一个多元化的商业帝国：品牌年营收一亿，地产资产三千万，投资组合两千万。总资产超过五千万。}
{system|系统:最终评价--传奇。你打造了一个跨越多个领域的商业帝国。}
{narration:你的商业帝国涵盖了制造、零售、地产和投资四大板块。你在每个领域都不是最大的，但你的多元化布局让你在任何危机中都能屹立不倒。}
{dialogue|记者:林总，您的商业帝国是怎么建起来的？}
{dialogue|你:一步一步来。先是地摊，然后是商铺，然后是工厂，然后是品牌，然后是地产和投资。每一步都是上一步的延伸。}
{thought:穿越者最大的优势，就是知道每一步该往哪里走。方向对了，剩下的就是时间和努力。}`
  },

  "90s_lin_ending_hermit": {
    chapter: "终章 · 逆流十年",
    title: "功成身退",
    isEnding: true,
    endingRank: "good",
    endingEra: "90s",
    endingTitle: "功成身退",
    text: `{narration:你选择卖掉工厂，享受生活。}
{time:1999年}
{narration:你把工厂卖了一个好价钱，拿着几百万的现金，过上了半退休的生活。}
{narration:你在江城买了一栋别墅，开了两家小店打发时间。剩下的钱存银行吃利息，每年光利息就有几十万。}
{system|系统:最终评价--良好。功成身退，享受人生。}
{narration:你不再为生意操心，把更多的时间花在了家人身上。你陪着孩子长大，陪着爱人变老。这是你上辈子没有做到的事。}
{thought:人生不只有赚钱。赚够了，就该享受生活。这才是穿越的意义--不是为了成为首富，而是为了过上想过的生活。}`
  }
});
