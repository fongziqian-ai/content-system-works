// ============================================================
//  逆流 · 穿越逆袭系统 - 1990年代剧情线
// ============================================================

registerNodes({
  // ==================== 到达 ====================
  "90s_arrival": {
    chapter: "第一章 · 1992",
    title: "醒来",
    text: `{narration:刺眼的阳光穿过糊着报纸的窗户，照在你的脸上。}
{narration:你猛地坐起来，环顾四周--一间不到十平米的小屋，水泥地面，一张木板床，墙角堆着几本发黄的杂志。空气里弥漫着煤炉和老旧木头混合的气味。}
{thought:这是……哪里？}
{narration:你低头看了看自己的手--年轻、粗糙、指节分明。完全不是你三十多岁的手。}
{narration:脑海中涌入一段不属于自己的记忆：你叫陈默，22岁，南方小城云岭市人，高中毕业，工厂倒闭后待业在家。父母都是普通工人，家里穷得叮当响。}
{system|系统:穿越完成。宿主已成功附身于载体「陈默」。}
{system|系统:当前时间：1992年3月15日。地点：云岭市。}
{system|系统:初始属性已加载。}
{narration:你走到窗前，推开窗户。外面的街道上，自行车铃铃声此起彼伏，有人推着板车叫卖，路边的小摊贩正在支摊子。远处，一栋栋六层筒子楼排列着，阳台上挂满了被单和腊肉。}
{thought:1992年……南巡讲话刚过，整个中国都在躁动。}
{narration:你想起未来的记忆：股票认购证、下海经商、房地产改革、VCD浪潮……这个年代遍地是黄金，就看你弯不弯腰捡。}
{system|系统:主线任务已更新：在1992年赚到第一桶金（至少1万元）。}
{dialogue|你:一万块……92年的一万块，相当于……}
{narration:你快速心算了一下。92年全国职工年均工资也就两千多块。一万块，对普通人来说是天文数字。}
{thought:但对知道未来的人来说，这根本不算什么。}
{narration:你深吸一口气，推开房门走了出去。陈默的母亲正在外屋煮稀饭，看到你出来，露出关切的神情。}
{dialogue|陈母:小默，今天打算干啥？隔壁老张家的儿子说批发市场在招人……}
{narration:你看了看母亲花白的头发和粗糙的手，心中一酸。}`,
    choices: [
      { text: "去街上转转，观察这个年代的机遇", next: "90s_choice_1", effects: { intelligence: 1 } },
      { text: "先去批发市场打工，攒点本钱", next: "90s_choice_1", effects: { funds: 50, boldness: 1 }, effectsHint: "资金+50，胆识+1" }
    ]
  },

  // ==================== 第一选择 ====================
  "90s_choice_1": {
    chapter: "第一章 · 1992",
    title: "十字路口",
    text: `{narration:云岭市的街头比你想象的还要热闹。改革开放的春风吹到这里，一切都充满了一种野蛮生长的活力。}
{narration:你走到市中心，四个方向各有什么东西吸引着你的注意。}
{narration:东边，是刚开业的证券营业部。门口排着长队，人们手里攥着身份证和现金，叽叽喳喳地讨论着什么「认购证」。你心里一动--92年的股票认购证，中签率极高，一张30元的认购证后来能翻几十倍。}
{narration:南边，是新建的小商品批发市场。一个个摊位前人头攒动，从南方广州深圳进来的时髦商品--电子表、蛤蟆镜、喇叭裤--在这里卖出好几倍的利润。摆地摊，是这个年代门槛最低的生意。}
{narration:西边，是一片正在拆迁的老城区。工地上挂着「住房改革，安居乐业」的横幅。你知道，房改刚刚开始，单位分房正在向商品房过渡，现在买入的地皮和房子，十年后价值翻几十倍。}
{narration:北边，是一家新开的录像厅，门口贴着港片海报，里面传出震耳的武打声。旁边还有一家卡拉OK，几个年轻人正在门口聊天。文化娱乐，是这个年代精神生活匮乏的人们最渴望的消费。}
{thought:四条路，四条完全不同的人生。}
{system|系统:宿主，选择权在你。但本系统建议你根据自己的属性优势来决策。}`,
    choices: [
      { text: "📈 东去证券营业部--股票认购证", next: "90s_stock_1", hint: "高风险高回报，需要资金和胆识" },
      { text: "🏪 南下批发市场--摆地摊做生意", next: "90s_biz_1", hint: "稳扎稳打，需要勤劳和眼光" },
      { text: "🏠 西行拆迁区--房地产", next: "90s_realestate_1", hint: "长线投资，需要资金和远见", require: { boldness: 6 }, effectsHint: "需要胆识≥6" },
      { text: "🎬 北往录像厅--文化娱乐", next: "90s_culture_1", hint: "另辟蹊径，需要魅力和创意" }
    ]
  },

  // ==================== A线：股票 ====================
  "90s_stock_1": {
    chapter: "第二章 · 股海风云",
    title: "认购证",
    text: `{narration:证券营业部门口排着长长的队伍，从柜台一直延伸到马路边上。空气中弥漫着汗味和旱烟味。}
{narration:你挤到窗口，看到告示上写着：「1992年股票认购证发售，每张30元，全年共发行四期，凭认购证摇号申购新股。」}
{narration:你心中狂跳。作为穿越者，你太清楚这段历史了--92年上海的认购证，中签率超过10%，一张中签的认购证可以买到1000股新股，上市后普遍翻几倍甚至几十倍。运气好的话，30元变几千块。}
{dialogue|你:同志，认购证怎么买？}
{dialogue|营业员:三十块一张，要几张？身份证带着没？}
{narration:你摸了摸口袋--陈默的全部身家不多。你盘算着，如果多买几张，中签的概率就更大。但万一一张都没中，钱就打了水漂。}
{thought:历史告诉我，92年的认购证中签率极高。但系统规则不允许我完全照搬未来……不过大趋势是确定的。}
{system|系统:提示--历史趋势可以作为参考，但具体结果存在随机偏差。宿主需自行判断风险。}`,
    choices: [
      {
        text: "倾其所有，买10张认购证（花费300元）",
        next: "90s_stock_buy",
        require: { funds: 300 },
        effects: { funds: -300 },
        effectsHint: "花费300元，高风险赌一把"
      },
      {
        text: "稳妥起见，买3张（花费90元）",
        next: "90s_stock_buy",
        require: { funds: 90 },
        effects: { funds: -90 },
        effectsHint: "花费90元，小试牛刀"
      },
      {
        text: "不碰股票，太冒险了",
        next: "90s_biz_1",
        effects: { boldness: -1 }
      }
    ]
  },

  "90s_stock_buy": {
    chapter: "第二章 · 股海风云",
    title: "等待摇号",
    text: `{narration:你把现金和身份证递进窗口，换回了几张薄薄的认购证。纸张粗糙，印着红色的编号和公章。}
{narration:接下来的日子，你一边在批发市场打零工维持生计，一边等待摇号结果。陈默的母亲看你有事做了，也没再多问。}
{time:三个月后}
{system|系统:时间推进3个月。当前时间：1992年6月。}
{narration:摇号结果出来的那天，你挤在营业部大厅里，看着大屏幕上滚动的中签号码。}
{narration:你的手心全是汗。周围的人有的欣喜若狂，有的垂头丧气。这是1992年，一个魔幻的年代，一张纸可以改变一个人的命运。}
{narration:你紧盯着屏幕--}`,
    onEnter: (state, engine) => {
      // 判断买了多少张
      const fundsSpent = 300; // 默认
      // 根据已花金额判断（从flags或简单随机）
      const luck = state.luckAura;
      state.luckAura = false;
      const isBigBuy = state.flags['90s_big_stock_buy'];
      // 随机决定中签
      const winRate = luck ? 1.0 : (state.stats.boldness >= 7 ? 0.75 : 0.55);
      state.flags['90s_stock_won'] = Math.random() < winRate;
    },
    choices: [
      { text: "查看结果……", next: "90s_stock_result" }
    ]
  },

  "90s_stock_result": {
    chapter: "第二章 · 股海风云",
    title: "命运的骰子",
    text: function(state) {
      if (state.flags['90s_stock_won']) {
        return `{reward:中签了！}
{narration:屏幕上赫然出现了你的认购证编号！你不敢相信自己的眼睛，反复核对了三遍。}
{narration:周围的人投来羡慕甚至嫉妒的目光。你紧紧攥着认购证，感觉心脏要从嗓子眼蹦出来。}
{system|系统:恭喜宿主！认购证中签，可申购新股1000股。}
{narration:新股上市后，你的投入翻了整整二十倍。从几百块变成了上万元。}
{system|系统:第一桶金任务完成！获得系统积分×200。}
{narration:你揣着厚厚一沓钞票走出营业部，阳光照在脸上，整个世界都不一样了。}
{thought:有了这笔钱，我有了更多的选择。是继续在股市里搏杀，还是转做实业？}
{narration:你想起了历史上著名的「327国债事件」--1995年，一场惊心动魄的金融大战。如果你提前布局……}
{thought:但那是三年后的事了。中间还有无数变数。}`;
      } else {
        return `{warning:没有中签。}
{narration:你反复看了三遍屏幕，确认没有自己的号码。周围有人抱头痛哭，有人骂骂咧咧地离开。}
{narration:你攥着没中的认购证，苦笑了一下。虽然知道历史大趋势，但具体的随机性，系统也无法完全消除。}
{system|系统:很遗憾，认购证未中签。投入的资金已损失。}
{system|系统:但本系统提醒宿主--1992年的机遇远不止于此。条条大路通罗马。}
{narration:你走出营业部，阳光有些刺眼。钱没了，但人还在，未来的记忆还在。}
{thought:炒股这条路走不通，那就换一条。这个年代，遍地是机会。}`;
      }
    },
    onEnter: (state, engine) => {
      if (state.flags['90s_stock_won']) {
        state.stats.funds += 8000;
        engine.state.systemPoints += 200;
        engine.completeQuest('q_90s_main');
        state.flags['90s_first_pot'] = true;
      }
    },
    choices: function(state) {
      if (state.flags['90s_stock_won']) {
        return [
          { text: "继续深耕股市，等待327国债事件", next: "90s_stock_327", effectsHint: "高风险，可能成为金融巨鳄" },
          { text: "稳健投资，见好就收", next: "90s_stock_steady", effectsHint: "安稳但上限有限" },
          { text: "拿着钱转做实业", next: "90s_biz_1", effects: { intelligence: 1 }, effectsHint: "换一条赛道" }
        ];
      } else {
        return [
          { text: "认输，去批发市场做生意", next: "90s_biz_1", effects: { boldness: 1 }, effectsHint: "换一条路" },
          { text: "不甘心，去文化娱乐行业闯闯", next: "90s_culture_1" },
          { text: "回老家种地算了", next: "90s_ending_ordinary" }
        ];
      }
    }
  },

  "90s_stock_327": {
    chapter: "第三章 · 金融赌局",
    title: "327",
    text: `{time:三年后 · 1995年2月}
{narration:三年间，你没有离开股市。你用第一桶金不断滚动操作，资金规模已经膨胀到了数十万。}
{narration:你知道，命运的节点即将到来--1995年2月23日，「327国债事件」。}
{narration:这是新中国金融史上最惊心动魄的一天。327国债到期保值贴补率的争议，让多空双方在国债期货市场上展开了殊死搏斗。}
{narration:作为穿越者，你知道最终的结果：多方大胜，空方爆仓。万国证券的管金生因此身败名裂。}
{system|系统:警告--历史事件参与存在重大风险。系统无法保证事件走向与宿主记忆完全一致。}
{system|系统:本系统检测到，当前宿主资金规模足以影响局部市场。请谨慎决策。}
{narration:2月22日深夜，你坐在营业部的贵宾室里，面前是行情终端。}
{thought:如果做多，我有九成把握赢。但万一历史出现了偏差……我可能倾家荡产。}
{thought:但如果我不赌这一把，就永远只是个小散户。}
{narration:你看着屏幕上跳动的数字，手心全是汗。}`,
    choices: [
      {
        text: "满仓做多--赌上一切",
        next: "90s_stock_327_result",
        require: { boldness: 8 },
        effects: { boldness: 2 },
        effectsHint: "需要胆识≥8，全力一搏"
      },
      {
        text: "半仓做多--留有余地",
        next: "90s_stock_327_half",
        effectsHint: "稳一些，赢面也小一些"
      },
      {
        text: "太危险了，清仓离场",
        next: "90s_stock_steady",
        effects: { intelligence: 1 },
        effectsHint: "保住利润，见好就收"
      }
    ]
  },

  "90s_stock_327_result": {
    chapter: "第三章 · 金融赌局",
    title: "惊天逆转",
    text: `{narration:2月23日，开盘。}
{narration:你坐在终端前，看着327国债的价格在多空双方拉锯中剧烈波动。你的心跳加速，但手没有抖。}
{narration:下午，行情开始向多方倾斜。你屏住呼吸，紧紧盯着屏幕。}
{narration:然后--最后一分钟，行情疯狂拉升。多方大胜！}
{reward:你赢了！}
{narration:你的账户数字在疯狂跳动，最终停在一个让你目眩的数字上。你从一个小散户，一跃成为百万级别的投资人。}
{narration:那天晚上，你一个人坐在天台上，看着城市璀璨的灯火，感觉像做了一场梦。}
{system|系统:恭喜宿主！327国债事件做多大胜，资产规模突破百万。}
{system|系统:成就解锁：「金融巨鳄」。}
{narration:消息在圈子里不胫而走。有人称你为天才，有人骂你是赌徒。但没有人能否认，你赢了。}
{thought:但这只是开始。我手里握着百万资金，未来还有太多机会--互联网、房地产、科技……}
{narration:你站在天台上，夜风吹过。1995年的中国，一切皆有可能。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 1000000;
      engine.state.systemPoints += 500;
      engine.unlockAchievement({ id: "stock_master", name: "股海弄潮", desc: "在327国债事件中获胜" });
    },
    choices: [
      { text: "继续扩张，进军更多领域", next: "90s_ending_finance_tycoon" },
      { text: "功成身退，回归平淡", next: "90s_ending_hermit" }
    ]
  },

  "90s_stock_327_half": {
    chapter: "第三章 · 金融赌局",
    title: "稳健获利",
    text: `{narration:2月23日，你以半仓做多。}
{narration:行情如你记忆中一样发展，多方大胜。你的半仓获利颇丰，虽然没有满仓那么夸张，但也足以让资金翻了好几倍。}
{system|系统:半仓做多获利。资产规模大幅增长。}
{narration:你没有成为百万富翁，但手握数十万资金，在这个年代已经是妥妥的有钱人了。}
{narration:你选择了见好就收。国债期货市场在327事件后被关闭，你提前离场，避免了后续的波澜。}
{thought:够用了。与其在金融市场刀口舔血，不如把资金投入到更踏实的领域。}
{narration:你开始思考下一步。手中的资金可以投资实业，也可以买入地皮房产。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 300000;
      engine.state.systemPoints += 200;
    },
    choices: [
      { text: "投资实业，开工厂", next: "90s_biz_factory", effects: { funds: -100000 } },
      { text: "买入地皮，投资房地产", next: "90s_realestate_invest", effects: { funds: -150000 } },
      { text: "存银行吃利息，过安稳日子", next: "90s_ending_stock_winner" }
    ]
  },

  "90s_stock_steady": {
    chapter: "第三章 · 稳健之路",
    title: "见好就收",
    text: `{narration:你选择了稳健投资。不碰国债期货，不追涨杀跌，只做看得懂的交易。}
{narration:几年下来，你的资产稳步增长。虽然没能暴富，但也积累了一笔可观的财富。}
{narration:你买入了几只后来成为蓝筹股的股票，然后基本不再操作。你知道，这些股票在十年后会涨几十倍。}
{time:1995年底}
{system|系统:稳健投资策略执行完毕。资产稳步增长。}
{narration:你看着账户里的数字，心中平静。没有惊心动魄，但也没有血本无归的风险。}
{thought:也许我不是那种赌徒性格的人。这样也挺好的。}
{narration:你用赚来的钱给父母买了新房，改善了家里的生活。母亲逢人就说自己的儿子出息了。}
{narration:你还年轻，未来的路还很长。也许该考虑做点实业了？}`,
    onEnter: (state, engine) => {
      state.stats.funds = 200000;
      engine.state.systemPoints += 150;
    },
    choices: [
      { text: "用积蓄开一家小店", next: "90s_ending_stock_winner" },
      { text: "买入商铺，做房东", next: "90s_ending_landlord" }
    ]
  },

  // ==================== B线：做生意 ====================
  "90s_biz_1": {
    chapter: "第二章 · 下海经商",
    title: "地摊经济",
    text: `{narration:小商品批发市场人声鼎沸。你花了两天时间观察，发现从广州进货的电子表、计算器和太阳镜在云岭非常好卖，利润能翻三到五倍。}
{narration:问题是路费和进货需要本钱。你盘算了一下手里的资金，咬了咬牙。}
{dialogue|你:妈，我想去广州进货，在这边摆摊卖。}
{dialogue|陈母:去广州？那得多远啊……要花不少钱吧？}
{dialogue|你:放心，我心里有数。我研究过了，这个生意能做。}
{narration:母亲犹豫了很久，最终从枕头底下摸出一个布包，里面是她攒了多年的私房钱。}
{dialogue|陈母:拿着吧，别亏了你妈的养老钱。}
{narration:你接过沉甸甸的布包，鼻子一酸。}
{thought:妈，我一定不会让你失望的。}
{narration:你坐上了去广州的绿皮火车，硬座，二十多个小时。车厢里挤满了和你一样怀揣梦想的年轻人，空气中是方便面和汗味混合的味道。}
{narration:到达广州后，你直奔进货市场。凭借未来的审美眼光，你挑选了最畅销的款式--知道哪些会流行，哪些会滞销，这是穿越者最大的优势。}`,
    choices: [
      {
        text: "全部投入，大量进货",
        next: "90s_biz_sell",
        effects: { funds: -200, boldness: 2 },
        effectsHint: "大胆进货，可能大赚也可能积压"
      },
      {
        text: "少量进货，先试水",
        next: "90s_biz_sell",
        effects: { funds: -80 },
        effectsHint: "保守起步"
      }
    ]
  },

  "90s_biz_sell": {
    chapter: "第二章 · 下海经商",
    title: "第一桶金",
    text: `{narration:你在批发市场门口支了个摊。}
{narration:第一个顾客是个年轻女孩，她拿起一副蛤蟆镜爱不释手。}
{dialogue|女孩:老板，这个多少钱？}
{dialogue|你:十五块。}
{narration:进价三块五。你报了一个不低不高的价格。}
{dialogue|女孩:便宜点嘛，十二块行不行？}
{dialogue|你:行，看你喜欢，十二就十二。}
{narration:第一单生意成了。女孩走的时候脚步轻快，你则把十二块钱小心地收好。}
{narration:接下来的日子，你的摊位前总是围满了人。你进的货款式新颖、紧跟潮流，很快就成了批发市场里生意最好的摊位之一。}
{time:一个月后}
{narration:你数着这个月的收入，露出了笑容。扣除成本，净利润超过了两千块--相当于普通人一年的工资。}
{system|系统:第一桶金任务进度更新。当前资金已接近目标。}
{narration:但你也注意到了问题：摆地摊不是长久之计。城管开始管了，天气不好就没法出摊，而且利润空间越来越小，因为模仿者越来越多。}
{thought:是时候考虑下一步了。开一家正式的店铺？还是干脆办个工厂？}`,
    onEnter: (state, engine) => {
      state.stats.funds += 3000;
      state.stats.connections += 2;
      engine.state.relationships['market_boss'] = { name: '批发市场老王', level: 40 };
    },
    choices: [
      {
        text: "开一家正规店铺，做零售",
        next: "90s_biz_shop",
        require: { funds: 2000 },
        effects: { funds: -2000, reputation: 2 },
        effectsHint: "需要资金≥2000，正式经营"
      },
      {
        text: "办个小工厂，自己生产",
        next: "90s_biz_factory",
        require: { funds: 5000, intelligence: 7 },
        effects: { funds: -5000 },
        effectsHint: "需要资金≥5000且智力≥7"
      },
      {
        text: "做批发代理，发展下线",
        next: "90s_biz_wholesale",
        require: { funds: 3000, charisma: 7 },
        effects: { funds: -3000 },
        effectsHint: "需要资金≥3000且魅力≥7"
      },
      {
        text: "继续摆地摊，稳扎稳打慢慢积累",
        next: "90s_ending_steady_trader",
        effectsHint: "不冒险，稳稳当当"
      }
    ]
  },

  "90s_ending_steady_trader": {
    chapter: "终章",
    title: "小富即安",
    isEnding: true,
    endingRank: "neutral",
    endingEra: "90s",
    endingTitle: "小富即安",
    text: `{narration:你没有急于扩张，而是继续在批发市场摆摊。}
{narration:凭着眼光和勤奋，你的摊位生意一直不错。几年下来，你攒下了一笔可观的积蓄，在云岭市买了房，娶了妻。}
{system|系统:最终评价--平稳。宿主选择了安稳但有限的人生。}
{narration:你没有成为大富翁，但日子过得踏实。偶尔想起那些年的机遇，你会想：如果当初胆子大一点……}
{thought:但人生没有如果。平凡，也是一种答案。}`
  },

  "90s_biz_shop": {
    chapter: "第三章 · 实业之路",
    title: "陈记百货",
    text: `{narration:你在市中心租下了一间三十平米的店面，挂上了「陈记百货」的招牌。}
{narration:这是云岭市最早的个体百货店之一。你凭借着对未来消费趋势的判断，总是能进到最畅销的商品。}
{narration:生意越做越大。一年后，你已经开了三家分店，雇了十几个员工。}
{time:1994年}
{narration:你开始思考品牌的未来。90年代的中国，品牌意识正在觉醒。你可以选择做一个连锁零售帝国，也可以转型做自己的产品品牌。}
{narration:这时候，一个机会出现了--一家港资企业想和你合作，在云岭开一家大型超市。这是云岭市第一家真正意义上的超市。}
{system|系统:检测到重要商业机遇。}
{narration:但合作也意味着你要让出部分控制权，而且港资企业的条件并不算优厚。}
{thought:如果做超市，云岭的市场太小。如果做连锁便利店……不对，现在还不是时候。也许做品牌更有前途。}`,
    choices: [
      {
        text: "与港资合作，开大型超市",
        next: "90s_biz_supermarket",
        effects: { connections: 3, charisma: 1 },
        effectsHint: "借助外资力量"
      },
      {
        text: "自创品牌，做自有产品",
        next: "90s_biz_brand",
        require: { intelligence: 8 },
        effects: { intelligence: 2 },
        effectsHint: "需要智力≥8"
      },
      {
        text: "继续做连锁零售",
        next: "90s_ending_chain_empire"
      }
    ]
  },

  "90s_biz_factory": {
    chapter: "第三章 · 实业之路",
    title: "办厂",
    text: `{narration:你用积蓄租下了一间废弃的厂房，招了十几个工人，办起了一家小电器加工厂。}
{narration:你生产的是简易电子计算器和电子手表--在这个年代，这些东西供不应求。}
{narration:凭借着对未来产品趋势的了解，你的工厂总是能做出最对路的产品。品质不算顶尖，但性价比极高，深受三四线市场欢迎。}
{time:1994年}
{narration:工厂规模扩大了三倍，工人超过百人。你开始面临一个重要的选择：是继续做内销，还是开拓出口市场？}
{narration:90年代中后期，中国即将加入WTO的前景已经显现。出口加工贸易正在蓬勃发展，沿海地区的工厂订单接到手软。}
{system|系统:建议宿主关注外贸出口领域。历史数据显示，1995-2005年是中国出口制造业的黄金十年。}
{narration:但做出口需要懂英语、懂外贸流程，还需要找到可靠的海外客户。这对于一个小城市的工厂来说并不容易。}
{thought:我知道未来哪些产品会热销。如果能搭上出口这班车……}`,
    choices: [
      {
        text: "转型做出口外贸",
        next: "90s_biz_export",
        require: { intelligence: 8, charisma: 7 },
        effects: { boldness: 2 },
        effectsHint: "需要智力≥8且魅力≥7"
      },
      {
        text: "专注国内市场，做国民品牌",
        next: "90s_biz_brand",
        effects: { reputation: 3 },
        effectsHint: "深耕国内"
      },
      {
        text: "扩大产能，薄利多销",
        next: "90s_ending_factory_boss"
      }
    ]
  },

  "90s_biz_wholesale": {
    chapter: "第三章 · 实业之路",
    title: "批发帝国",
    text: `{narration:你没有开实体店，而是做起了批发代理。你从广州大量进货，然后分销给云岭及周边县市的小商贩。}
{narration:凭借着出色的交际能力和对市场的判断，你很快就建立起了覆盖半个省的销售网络。}
{narration:你的下线经销商有几十个，从县城到乡镇，都有人帮你卖货。你成了云岭批发市场的「陈总」。}
{time:1994年}
{narration:生意做大了，问题也随之而来。有竞争对手开始挖你的下线，有人开始仿冒你的货源渠道。}
{narration:更关键的是，你听说省城要建一个大型的批发集散中心，如果能在那里拿下档口，你的生意可以再上一个台阶。}
{system|系统:建议宿主巩固渠道优势。在90年代，渠道为王。}
{narration:但拿下省城的档口需要大笔资金，而且要离开云岭，意味着放弃本地的基本盘。}`,
    choices: [
      {
        text: "进军省城，做大渠道",
        next: "90s_ending_wholesale_king",
        require: { funds: 8000, boldness: 8 },
        effects: { funds: -8000, connections: 5 },
        effectsHint: "需要资金≥8000且胆识≥8"
      },
      {
        text: "深耕本地，稳扎稳打",
        next: "90s_ending_chain_empire"
      },
      {
        text: "转型开工厂，自产自销",
        next: "90s_biz_factory",
        effects: { intelligence: 1 }
      }
    ]
  },

  "90s_biz_supermarket": {
    chapter: "第四章 · 商业版图",
    title: "云岭第一超市",
    text: `{narration:你和港资企业合作，在云岭市中心开了一家八百平米的大型超市。这是云岭市有史以来第一家自选超市。}
{narration:开业当天，人山人海。人们第一次体验到「自己从货架上拿商品」的购物方式，新奇又兴奋。}
{narration:超市的生意火爆异常。你凭借着对商品结构的精准把控，总是能保证最畅销的商品不断货。}
{time:1996年}
{narration:超市的成功引起了连锁反应。周边县市纷纷有人来找你合作开店。你开始考虑要不要做连锁超市。}
{narration:但港资合作方这时候提出了新的条件：他们想增持股份，取得控股权。}
{thought:如果让他们控股，我就失去了主导权。但如果不合作，我自己的资金又不足以快速扩张。}
{narration:你陷入了沉思。这是一场关于控制权和扩张速度的博弈。}`,
    choices: [
      {
        text: "拒绝港资，自己慢慢做连锁",
        next: "90s_ending_retail_king",
        effects: { boldness: 3, reputation: 5 }
      },
      {
        text: "接受条件，换取快速扩张",
        next: "90s_ending_retail_partner",
        effects: { funds: 50000, connections: 5 }
      },
      {
        text: "买断港资股份，独资经营",
        next: "90s_ending_retail_king",
        require: { funds: 30000, boldness: 9 },
        effects: { funds: -30000, reputation: 8 },
        effectsHint: "需要资金≥30000且胆识≥9"
      }
    ]
  },

  "90s_biz_brand": {
    chapter: "第四章 · 商业版图",
    title: "品牌之路",
    text: `{narration:你决定做自己的品牌。}
{narration:1994年的中国，品牌意识正在萌芽。海尔、长虹、娃哈哈……一个个国民品牌正在崛起。你决定打造一个属于自己的电器品牌。}
{narration:你注册了商标，设计了品牌形象，开始有意识地投放广告--在地方电视台买时段，在报纸上登整版。}
{narration:凭借着过硬的品质和精准的营销，你的品牌在区域市场逐渐打响了知名度。}
{time:1997年}
{narration:亚洲金融危机爆发。很多出口企业受到冲击，订单锐减。但你的内销品牌反而因为价格优势，抢占了更多市场份额。}
{system|系统:金融危机中逆势增长。宿主的判断力得到验证。}
{narration:你开始思考品牌的下一步：是继续深耕电器领域，还是利用品牌效应拓展到其他品类？}
{thought:未来的趋势是多元化。但多元化也意味着分散精力。也许应该先把主业做到极致。}
{narration:这时候，一个家电连锁巨头找上门来，想在全国铺你的产品。这是一个巨大的机会，但也意味着你要接受对方主导的渠道策略。}`,
    choices: [
      {
        text: "与连锁巨头合作，走向全国",
        next: "90s_ending_brand_nation",
        require: { charisma: 9 },
        effects: { reputation: 10, connections: 5 }
      },
      {
        text: "自建渠道，保持独立",
        next: "90s_ending_brand_independent",
        require: { intelligence: 9, funds: 20000 },
        effects: { funds: -20000, boldness: 3 }
      },
      {
        text: "利用品牌效应，多元化发展",
        next: "90s_ending_brand_empire",
        require: { intelligence: 10, charisma: 8 },
        effects: { intelligence: 2 }
      },
      {
        text: "稳健经营，守住基本盘不冒进",
        next: "90s_ending_steady_brand",
        effectsHint: "不扩张，稳稳当当"
      }
    ]
  },

  "90s_ending_steady_brand": {
    chapter: "终章",
    title: "区域名牌",
    isEnding: true,
    endingRank: "good",
    endingEra: "90s",
    endingTitle: "区域名牌",
    text: `{narration:你选择了稳健经营，没有盲目扩张。}
{narration:你的品牌在区域市场站稳了脚跟，虽然没能走向全国，但在云岭及周边几个城市，你的产品家喻户晓。}
{system|系统:最终评价--美好。稳健是一种智慧。}
{narration:工厂规模适中，员工稳定，你过着富足而不张扬的生活。}
{thought:不是每个品牌都需要成为全国巨头。做好自己能掌控的事，就够了。}`
  },

  "90s_biz_export": {
    chapter: "第四章 · 走向世界",
    title: "出口创汇",
    text: `{narration:你自学了英语和外贸流程，通过广交会结识了几个海外客户。}
{narration:你的工厂开始接外贸订单。第一批出口的电子计算器发往东南亚，利润是内销的三倍。}
{narration:消息传开后，云岭的同行们都眼红了。但你不在乎--你知道，这只是开始。}
{time:1997年}
{narration:亚洲金融危机爆发，东南亚客户大量取消订单。很多出口企业一夜之间倒闭。}
{narration:但你提前布局了欧美市场，受到的冲击相对较小。更重要的是，你利用危机期间的低价原材料，逆势扩产。}
{system|系统:危机中的逆势扩张，高风险高回报。}
{narration:危机过后，你的工厂订单暴增。因为你是在同行倒闭时抢占的市场份额。}
{time:2000年}
{narration:千禧之年，你的工厂已经成为云岭市最大的出口企业，年出口额过千万美元。工人超过五百人。}
{narration:你站在工厂门口，看着一辆辆装满货物的卡车驶出大门，心中感慨万千。}
{thought:八年前，我还是一个摆地摊的待业青年。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 500000;
      engine.state.systemPoints += 300;
      state.stats.reputation += 10;
    },
    choices: [
      { text: "继续扩大出口，打造制造帝国", next: "90s_ending_industrial_king" },
      { text: "利用资金优势，投资其他领域", next: "90s_ending_diversified" }
    ]
  },

  // ==================== C线：房地产 ====================
  "90s_realestate_1": {
    chapter: "第二章 · 地产风云",
    title: "拆迁区",
    text: `{narration:你来到西边的拆迁区。工地上尘土飞扬，几台挖掘机正在作业。}
{narration:一块写着「云岭市城市建设开发公司」的牌子立在路边。你看到有人在旁边的临时办公室里办理购房手续。}
{narration:你走进去了解情况。原来这是云岭市第一批商品房项目--拆迁户回迁后剩余的房源，正在向市民出售。价格低得惊人：每平米只要三百多块。}
{narration:你心中一震。你知道，十年后这里的房价会涨到三千，二十年后会涨到一万。这是稳赚不赔的投资。}
{dialogue|你:同志，这个房子首付多少？}
{dialogue|售楼员:全款优先，按揭也行，首付三成，大概一万多块。}
{narration:你盘算了一下手里的资金。如果全款买，只能买一套小户型。如果按揭，可以买两到三套，但每个月要还房贷。}
{thought:92年就能按揭买房了？这个政策刚出来不久，大多数人还不敢贷款。}
{narration:你注意到，旁边还有一块地皮正在挂牌出让--面积不大，但位置极好，就在未来的市中心。}
{system|系统:检测到房地产投资机遇。历史数据显示，该区域房产15年内增值超过30倍。}
{narration:但地皮的价格远超你目前的承受能力。也许可以先买房积累，再考虑地皮。}`,
    choices: [
      {
        text: "全款买一套小户型",
        next: "90s_realestate_buy",
        require: { funds: 5000 },
        effects: { funds: -5000 },
        effectsHint: "花费5000元，稳妥投资"
      },
      {
        text: "按揭买两套房",
        next: "90s_realestate_buy",
        require: { funds: 3000, boldness: 7 },
        effects: { funds: -3000, boldness: 1 },
        effectsHint: "需要胆识≥7，杠杆投资"
      },
      {
        text: "资金不够，先去做生意攒钱",
        next: "90s_biz_1",
        effects: { intelligence: 1 }
      }
    ]
  },

  "90s_realestate_buy": {
    chapter: "第三章 · 地产风云",
    title: "坐等升值",
    text: `{narration:你买下了房子。虽然房子还在建设中，但你一点也不担心--你知道它未来的价值。}
{narration:接下来的日子，你一边做着小生意维持生计，一边密切关注着房地产市场的动向。}
{narration:1993年，国家开始宏观调控，房地产市场一度降温。很多人慌了，纷纷抛售手中的房产。}
{narration:但你没有慌。你知道这只是暂时的。}
{thought:93年的调控反而是买入的好机会。等风头过去，房价会涨得更猛。}
{narration:你利用低价机会，又入手了两套房产。}
{time:1998年}
{narration:福利分房制度正式取消，房地产全面市场化。你手中的房产价值已经翻了十倍。}
{system|系统:房地产投资回报率远超预期。}
{narration:你卖掉了一套房子，套现了十几万。手里有了大笔资金，你开始考虑下一步。}
{narration:这时候，一个机会出现了--城东有一块地皮在拍卖。面积不大，但紧邻规划中的地铁站。}
{thought:地铁？1998年的云岭还没有地铁。但我知道，五年后这里会通地铁。到时候地价至少翻五倍。}
{narration:问题是，这块地皮的起拍价就不低，而且有竞争对手。}`,
    choices: [
      {
        text: "拍下地皮，做房地产开发",
        next: "90s_realestate_develop",
        require: { funds: 100000, boldness: 9 },
        effects: { funds: -100000, boldness: 2 },
        effectsHint: "需要资金≥100000且胆识≥9"
      },
      {
        text: "继续炒房，低买高卖",
        next: "90s_ending_property_flipper",
        effects: { funds: 100000 }
      },
      {
        text: "卖掉所有房产，落袋为安",
        next: "90s_ending_landlord"
      }
    ]
  },

  "90s_realestate_develop": {
    chapter: "第四章 · 地产风云",
    title: "开发商",
    text: `{narration:你成功拍下了城东的地皮。}
{narration:接下来是最困难的阶段--你需要找建筑公司、办各种手续、筹措建设资金。}
{narration:你把手中剩余的房产全部抵押贷款，又找了几个人合伙，凑够了开发资金。}
{narration:这是你人生中最大的一次赌注。如果成功，你将从投资人蜕变为开发商。如果失败，你将背上巨额债务。}
{time:2000年}
{narration:你的楼盘「未来城」竣工了。正如你预测的那样，地铁站的建设消息在楼盘完工后不久就公布了。}
{narration:房价应声而涨。你的楼盘开盘即售罄，利润超过三倍。}
{system|系统:房地产开发大获成功。}
{narration:你站在「未来城」的楼顶，俯瞰着云岭市。八年前你站在这里的时候，这里还是一片荒地。}
{thought:这就是改变城市面貌的感觉吗？}
{narration:你的成功引来了更多的关注。有人想和你合作开发更大的项目，也有政府部门邀请你参与城市改造。}
{narration:与此同时，你注意到房地产市场开始出现过热的迹象。未来的调控政策你知道得一清二楚。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 500000;
      engine.state.systemPoints += 300;
      state.stats.reputation += 15;
    },
    choices: [
      { text: "继续扩张，打造地产帝国", next: "90s_ending_realestate_magnate" },
      { text: "参与城市改造，回馈社会", next: "90s_ending_city_builder" },
      { text: "见好就收，转投其他领域", next: "90s_ending_diversified" }
    ]
  },

  "90s_realestate_invest": {
    chapter: "第四章 · 地产风云",
    title: "资产配置",
    text: `{narration:你用手中的资金买入了多套房产和一块商业用地。}
{narration:你清楚中国房地产未来二十年的大趋势，所以你的策略很简单：买入，持有，等待。}
{time:2000年}
{narration:千禧之年，你的房产资产组合已经增值了五倍以上。}
{narration:你成了云岭市小有名气的「包租公」。每个月光租金收入就有好几万，完全实现了财务自由。}
{narration:但你也知道，房地产的红利不会永远持续。什么时候该退出，是一个需要深思的问题。}
{thought:我知道房价大概在2015-2017年见顶。在那之前，我还有足够的时间变现。}
{narration:你决定在持有房产的同时，用租金收入投资其他领域，分散风险。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 300000;
      engine.state.systemPoints += 200;
    },
    choices: [
      { text: "投资互联网公司", next: "90s_ending_diversified" },
      { text: "继续持有房产，做逍遥房东", next: "90s_ending_landlord" }
    ]
  },

  // ==================== D线：文化娱乐 ====================
  "90s_culture_1": {
    chapter: "第二章 · 文化浪潮",
    title: "录像厅",
    text: `{narration:你来到北边的录像厅。门口贴着《英雄本色》和《赌神》的海报，里面传出周润发的经典台词。}
{narration:录像厅里坐满了人，烟雾缭绕。两块钱一张票，可以看一整天。}
{narration:你找老板聊了聊。老板姓刘，是个香港电影迷，靠着这间录像厅养活了一家老小。}
{dialogue|你:刘叔，生意不错啊。}
{dialogue|刘老板:还行吧，就是片子不好弄。现在港片来得慢，好的片源都被人抢走了。}
{narration:你心中一动。90年代是中国录像厅的黄金时代，VCD即将普及。如果你能抓住这条线……}
{thought:录像厅只是开始。VCD、卡拉OK、台球室……90年代的文化娱乐市场是一片蓝海。}
{narration:你决定从文化娱乐行业入手。但具体做哪个方向，需要仔细考虑。}
{system|系统:文化娱乐产业在90年代处于爆发期。宿主可根据自身优势选择方向。}
{narration:你思考着三个方向：}
{narration:一是做录像厅连锁--门槛低，但生命周期有限，VCD普及后就会被淘汰。}
{narration:二是做卡拉OK--90年代KTV开始流行，如果能做成连锁，利润可观。}
{narration:三是做内容创作--写小说、写歌、做出版，虽然慢，但一旦成功，影响力持久。}`,
    choices: [
      { text: "🎬 做录像厅/VCD连锁", next: "90s_culture_video", effectsHint: "快钱，但需要及时转型" },
      { text: "🎤 做卡拉OK/KTV", next: "90s_culture_music", effectsHint: "需要魅力和经营能力" },
      { text: "✍️ 做内容创作/出版", next: "90s_culture_write", effectsHint: "需要智力，慢热型" }
    ]
  },

  "90s_culture_video": {
    chapter: "第三章 · 光影梦",
    title: "VCD王国",
    text: `{narration:你花了五千块钱盘下了刘老板的录像厅，又租了两间门面，准备做连锁。}
{narration:你的优势在于：你知道未来哪些电影会火，哪些明星会红。所以你的选片眼光总是比别人准。}
{narration:录像厅生意火爆。三个月后，你开了第二家。半年后，第三家。}
{time:1995年}
{narration:VCD开始普及。你敏锐地意识到，录像厅的时代即将结束。}
{narration:你果断转型，开始销售VCD影碟和播放机。同时，你把录像厅改造成了小型影吧，提供更好的观影体验。}
{narration:你的VCD店成了云岭市最大的影音产品销售点。你甚至开始从香港直接进货，利润惊人。}
{system|系统:及时转型，避免了行业衰退风险。宿主的判断力得到验证。}
{time:1997年}
{narration:盗版问题日益严重，VCD利润下滑。你需要考虑下一步了。}
{narration:你知道，DVD即将取代VCD。而且，更远的未来，流媒体会取代一切实体媒介。}
{thought:不能只做硬件销售，得往内容和服务方向走。}
{narration:你开始考虑：是转型做DVD，还是干脆做院线？又或者，利用积累的资本去做其他行业？}`,
    onEnter: (state, engine) => {
      state.stats.funds = 80000;
      engine.state.systemPoints += 150;
      state.stats.reputation += 5;
      state.stats.connections += 3;
    },
    choices: [
      {
        text: "转型做影院/院线",
        next: "90s_ending_cinema_king",
        require: { funds: 50000, charisma: 8 },
        effects: { funds: -50000, reputation: 5 },
        effectsHint: "需要资金≥50000且魅力≥8"
      },
      {
        text: "转型做KTV娱乐",
        next: "90s_culture_music",
        effects: { funds: -30000 }
      },
      {
        text: "卖掉生意，转投其他行业",
        next: "90s_ending_entertainment_exit",
        effects: { funds: 100000 }
      }
    ]
  },

  "90s_culture_music": {
    chapter: "第三章 · 光影梦",
    title: "KTV时代",
    text: `{narration:你投入资金，在市中心开了一家KTV。}
{narration:90年代的KTV是真正的社交场所。你精心设计了装修风格，引进了最先进的点歌系统，还请了专业的音响师。}
{narration:你的KTV一开业就成了云岭市最火的娱乐场所。每天晚上门口都排着队。}
{narration:你还别出心裁地推出了会员制和包时段优惠，培养了一批忠实客户。}
{time:1996年}
{narration:你的KTV已经开了三家分店，成为云岭市最大的娱乐连锁品牌。}
{narration:这时候，一个音乐学院的毕业生来找你，说他写了一批歌，想请你帮忙推广。}
{narration:你听了听那些歌--旋律简单上口，歌词直白动人。以你来自未来的眼光判断，这些歌如果包装得好，完全有可能火遍全国。}
{thought:这也许是从娱乐场所老板转型为音乐产业大佬的机会。}
{narration:但做音乐产业和开KTV完全不同。你需要组建团队、联系唱片公司、做营销推广。风险不小。}`,
    choices: [
      {
        text: "签约歌手，进军音乐产业",
        next: "90s_ending_music_mogul",
        require: { charisma: 8, funds: 30000 },
        effects: { funds: -30000, charisma: 2 },
        effectsHint: "需要魅力≥8且资金≥30000"
      },
      {
        text: "专注KTV连锁，稳妥发展",
        next: "90s_ending_ktv_chain"
      },
      {
        text: "KTV+餐饮，做综合娱乐",
        next: "90s_ending_entertainment_empire",
        require: { charisma: 9, intelligence: 7 },
        effects: { funds: -20000 }
      }
    ]
  },

  "90s_culture_write": {
    chapter: "第三章 · 光影梦",
    title: "笔耕不辍",
    text: `{narration:你选择了最不寻常的一条路--写作。}
{narration:作为一个穿越者，你脑子里装着无数未来的爆款故事。你不需要抄袭，只需要把未来的叙事模式、故事结构用这个时代能接受的方式写出来。}
{narration:你白天打零工，晚上在昏暗的台灯下写作。你写的第一部小说是一部商战题材的故事，融合了你对未来的了解和这个时代的特色。}
{narration:三个月后，你把稿子投给了省出版社。}
{time:一个月后}
{narration:编辑打来电话，说你的稿子通过了初审，但需要修改。你欣喜若狂。}
{narration:经过两轮修改，你的第一部小说正式出版。首印五千册，很快就卖完了。}
{system|系统:第一部作品出版成功。获得文化领域初始影响力。}
{narration:你趁热打铁，开始创作第二部、第三部。你的作品以情节紧凑、商战描写真实著称，在读者中逐渐积累了口碑。}
{time:1996年}
{narration:你的小说已经出版了五部，总销量超过五十万册。你成了小有名气的畅销书作家。}
{narration:这时候，有电视台来找你，想把你的小说改编成电视剧。}
{thought:如果电视剧成功，我的影响力会再上一个台阶。但改编意味着我要让出部分创作控制权。}
{narration:你开始思考未来的方向。是继续写作，还是向影视行业延伸？}`,
    onEnter: (state, engine) => {
      state.stats.funds = 50000;
      engine.state.systemPoints += 150;
      state.stats.reputation += 10;
      state.stats.intelligence += 3;
    },
    choices: [
      {
        text: "接受影视改编，进军影视圈",
        next: "90s_ending_bestseller_author",
        require: { charisma: 7 },
        effects: { reputation: 5, charisma: 2 }
      },
      {
        text: "专注写作，做纯文学作家",
        next: "90s_ending_pure_writer"
      },
      {
        text: "创办文化公司，做出版+影视",
        next: "90s_ending_culture_mogul",
        require: { intelligence: 10, charisma: 8 },
        effects: { funds: -30000 }
      }
    ]
  },

  // ==================== 90年代结局 ====================
  "90s_ending_finance_tycoon": {
    isEnding: true,
    endingRank: "legendary",
    endingTitle: "金融巨鳄",
    endingEra: "90s",
    chapter: "终章",
    title: "金融巨鳄",
    text: `{narration:你利用股市积累的巨额资本，在接下来的十年里不断布局。}
{narration:你在互联网泡沫前精准退出，在房地产黄金期大举买入，在2008年金融危机前做空市场。每一次，你都踩准了节奏。}
{narration:到了2010年，你已经成为中国最神秘的投资人之一。没有人知道你的资金从何而来，但所有人都知道，你的每一次出手都会引起市场震动。}
{narration:你很少出现在公众视野中。你的名字只在少数金融圈顶层人士之间流传。}
{system|系统:最终评价--传奇。}
{system|系统:宿主利用未来记忆，在金融市场取得了远超常人的成就。}
{narration:你站在陆家嘴的顶层办公室里，俯瞰着黄浦江。二十年前，你还在一个六平米的出租屋里醒来。}
{thought:重来一次的人生，我没有辜负这个机会。}
{narration:系统面板缓缓浮现。}
{system|系统:任务完成度：S级。结局评级：传奇。}
{system|系统:感谢游玩，宿主。}
{narration:你微微一笑，关掉了系统面板。窗外，2010年的阳光正好。}`,
    onEnter: (state, engine) => {
      engine.unlockAchievement({ id: "90s_legend", name: "92年传奇", desc: "在90年代达成传奇结局" });
    }
  },

  "90s_ending_hermit": {
    isEnding: true,
    endingRank: "good",
    endingTitle: "功成身退",
    endingEra: "90s",
    chapter: "终章",
    title: "功成身退",
    text: `{narration:你在327事件中大胜后，选择了急流勇退。}
{narration:你没有继续在金融市场搏杀，而是把大部分资金存入银行和购买稳健的国债。}
{narration:你回到云岭，给父母盖了一栋小楼，在院子里种了花草。每天泡茶、看书、散步，偶尔做一点小额投资。}
{narration:邻居们只知道你在外面赚了钱回来了，但没人知道你到底多有钱。你刻意保持着低调。}
{system|系统:最终评价--美好。}
{narration:你看着母亲在院子里浇花的背影，心中无比平静。}
{thought:也许，这才是穿越的意义。不是要成为多大的大佬，而是有能力选择自己想要的生活。}
{narration:下午的阳光温暖地照在院子里。你端着茶杯，靠在藤椅上，微微笑了。}
{narration:这一次的人生，你很满意。}`,
    onEnter: (state, engine) => {
      engine.unlockAchievement({ id: "90s_hermit", name: "归隐田园", desc: "在90年代选择功成身退" });
    }
  },

  "90s_ending_stock_winner": {
    isEnding: true,
    endingRank: "good",
    endingTitle: "股市赢家",
    endingEra: "90s",
    chapter: "终章",
    title: "股市赢家",
    text: `{narration:你用稳健的策略在股市中积累了可观的财富。}
{narration:你没有成为呼风唤雨的金融大鳄，但你的投资回报率远超大多数人。}
{narration:你用赚来的钱改善了家人的生活，在云岭买了房买了车，过上了体面的生活。}
{narration:你还开了一家小小的投资咨询公司，帮身边的人做理财规划。虽然规模不大，但在当地口碑很好。}
{system|系统:最终评价--美好。}
{narration:你偶尔也会想起那个在十字路口犹豫的自己。如果当时满仓做多327，人生会不会完全不同？}
{thought:也许会。但我不后悔。稳健也是一种智慧。}
{narration:你看着账户里稳步增长的数字，心中踏实。这一次的人生，虽然不算轰轰烈烈，但很安稳。}`
  },

  "90s_ending_landlord": {
    isEnding: true,
    endingRank: "good",
    endingTitle: "逍遥房东",
    endingEra: "90s",
    chapter: "终章",
    title: "逍遥房东",
    text: `{narration:你把手中的房产持有到了千禧年。}
{narration:靠着不断升值的房产和稳定的租金收入，你过上了许多人羡慕的生活。}
{narration:每个月收租的日子是你最悠闲的时候。你穿着拖鞋，拎着茶壶，挨家挨户地收租金，和老租客们聊聊天。}
{narration:你不再是那个穷困潦倒的待业青年，而是云岭市小有名气的「陈房东」。}
{system|系统:最终评价--美好。}
{narration:有人问你为什么不继续扩大投资，你只是笑笑。}
{thought:够花就行了。人生不是只有赚钱。}
{narration:你在院子里养了花，养了鱼，还养了一只猫。日子过得慢悠悠的，像云岭老街上的阳光一样温暖。}`
  },

  "90s_ending_ordinary": {
    isEnding: true,
    endingRank: "neutral",
    endingTitle: "平凡人生",
    endingEra: "90s",
    chapter: "终章",
    title: "平凡人生",
    text: `{narration:你回到了云岭市郊的老家，跟着父亲种地。}
{narration:日子平淡如水。日出而作，日落而息。你偶尔也会想起那些在股市和商海里搏杀的日子，但很快就释然了。}
{narration:你没有成为大富大贵的人，但你把父母的晚年照顾得很好。你娶了隔壁村的姑娘，有了一双儿女，过着最普通的中国人的生活。}
{system|系统:最终评价--平凡。}
{narration:有时候，你会站在田埂上发呆，想着如果当初做了不同的选择，人生会不会不一样。}
{thought:也许会吧。但这样的日子，也没什么不好。}
{narration:夕阳西下，你扛着锄头走在田埂上。远处，炊烟升起。你的妻子在门口喊你回家吃饭。}
{narration:你笑了笑，加快了脚步。}`,
    onEnter: (state, engine) => {
      engine.unlockAchievement({ id: "90s_ordinary", name: "归于平淡", desc: "选择平凡的人生" });
    }
  },

  "90s_ending_chain_empire": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "连锁帝国",
    endingEra: "90s",
    chapter: "终章",
    title: "连锁帝国",
    text: `{narration:你坚持做连锁零售，在接下来的十年里不断扩张。}
{narration:从云岭到省城，从省城到周边省份。你的连锁便利店和百货店遍布大街小巷。}
{narration:你建立了完善的供应链体系和加盟管理制度，成为了区域零售龙头。}
{narration:到了2005年，你的连锁品牌拥有超过两百家门店，年营业额过亿。}
{system|系统:最终评价--辉煌。}
{narration:你成了云岭市的名人，经常受邀参加商业论坛和公益活动。}
{narration:有人问你成功的秘诀，你想了想，说：「没什么秘诀，就是坚持做对的事。」}
{thought:其实最大的秘诀是，我知道未来。但这个秘密，我会带进棺材。}
{narration:你看着自己的连锁帝国，心中充满了成就感。这一次的人生，你没有辜负。}`
  },

  "90s_ending_wholesale_king": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "渠道之王",
    endingEra: "90s",
    chapter: "终章",
    title: "渠道之王",
    text: `{narration:你成功进军省城，在大型批发集散中心拿下了黄金档口。}
{narration:凭借着在云岭积累的渠道网络和在省城的辐射能力，你很快成为了全省最大的日用品批发商之一。}
{narration:你的下线经销商遍布全省，从县城到乡镇，都有人帮你卖货。你掌握着商品的流通命脉。}
{system|系统:最终评价--辉煌。}
{narration:到了2000年，你开始拥抱电子商务。虽然电商还处于萌芽期，但你知道它的未来。你提前布局了线上渠道，在同行还在观望时就抢占了先机。}
{narration:你从一个摆地摊的小商贩，成长为掌控全省渠道网络的商业大佬。}
{thought:渠道为王，这是90年代的铁律。而我，恰好赶上了最好的时候。}`
  },

  "90s_ending_factory_boss": {
    isEnding: true,
    endingRank: "good",
    endingTitle: "工厂老板",
    endingEra: "90s",
    chapter: "终章",
    title: "工厂老板",
    text: `{narration:你专注做工厂，不断扩大产能。}
{narration:你的电器加工厂从十几个工人发展到了三百多人，产品覆盖了整个省内市场。}
{narration:你没有做出口，也没有创品牌，就是踏踏实实地做代工和生产。利润不算最高，但胜在稳定。}
{system|系统:最终评价--美好。}
{narration:你给工人们买了保险，改善了食堂和宿舍，在厂区里种了树。工人们都说你是个好老板。}
{narration:你看着一箱箱产品从流水线上下来，装上卡车运往各地，心中踏实。}
{thought:也许我成不了大企业家，但养活了几百号人，这也算是一种成就。}
{narration:夕阳照在工厂的烟囱上，你站在办公室窗前，微微笑了。}`
  },

  "90s_ending_industrial_king": {
    isEnding: true,
    endingRank: "legendary",
    endingTitle: "实业大王",
    endingEra: "90s",
    chapter: "终章",
    title: "实业大王",
    text: `{narration:你的出口工厂在千禧之年已经成为云岭乃至全省的标杆企业。}
{narration:在接下来的十年里，你不断扩大产能，从简单的电子产品扩展到家电、零部件、甚至机械设备。你的工厂群成了一个庞大的制造帝国。}
{narration:你率先引入了现代化管理系统，改善了工人待遇，建立了企业文化。你的工厂成了求职者最向往的地方。}
{narration:到了2008年，你的企业年产值超过十亿，员工超过五千人。你是云岭市乃至全省最大的民营企业。}
{system|系统:最终评价--传奇。}
{narration:当2008年金融危机来临时，很多出口企业倒下了。但你的企业凭借着多元的市场布局和充裕的现金流，不仅挺了过来，还逆势收购了几家濒临倒闭的工厂。}
{narration:你站在新建成的总部大楼前，看着院子里飘扬的旗帜。}
{thought:从摆地摊到实业大王，这条路走了十六年。}
{narration:你深吸一口气，转身走进了大楼。还有太多的工作等着你。}
{system|系统:成就解锁：「实业大王」。感谢游玩。}`,
    onEnter: (state, engine) => {
      engine.unlockAchievement({ id: "90s_industry", name: "实业兴邦", desc: "在90年代成为实业大王" });
    }
  },

  "90s_ending_brand_nation": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "国民品牌",
    endingEra: "90s",
    chapter: "终章",
    title: "国民品牌",
    text: `{narration:你与连锁巨头合作，将自己的品牌推向了全国。}
{narration:你的产品出现在全国各地的商场和超市货架上。从云岭一个小工厂的产品，变成了家喻户晓的国民品牌。}
{narration:你建立了完善的品牌管理体系，请了明星代言，在央视投放广告。你的品牌成为了「中国制造」的一个缩影。}
{system|系统:最终评价--辉煌。}
{narration:到了2005年，你的品牌年销售额突破五亿，成为了行业前三。}
{narration:你坐在品牌总部的会议室里，看着墙上挂着的全国各地经销商送来的锦旗，心中感慨万千。}
{thought:当年那个在批发市场摆地摊的年轻人，做梦也没想到能走到今天。}
{narration:你笑了笑，起身走向下一场会议。品牌之路还很长，你不能停下。}`
  },

  "90s_ending_brand_independent": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "独立品牌",
    endingEra: "90s",
    chapter: "终章",
    title: "独立品牌",
    text: `{narration:你拒绝了连锁巨头的渠道策略，选择自建渠道。}
{narration:这条路更难走，但你坚持了下来。你在全国各大城市开设了品牌专卖店，建立了一支强大的销售团队。}
{narration:你的品牌虽然规模不如那些依附大渠道的竞品，但利润率更高，品牌形象也更独立。}
{system|系统:最终评价--辉煌。}
{narration:到了2005年，你的品牌虽然不是最大的，但被认为是最有调性的。你的专卖店成了城市里的一道风景线。}
{narration:有记者采访你，问为什么不接受大渠道的合作。你说：「因为我想做一个真正属于自己的品牌，而不是别人的附庸。」}
{thought:独立意味着更多的付出，但也意味着更大的自由。}
{narration:你看着自己品牌的logo，心中自豪。这是你的品牌，你的人生。}`
  },

  "90s_ending_brand_empire": {
    isEnding: true,
    endingRank: "legendary",
    endingTitle: "品牌帝国",
    endingEra: "90s",
    chapter: "终章",
    title: "品牌帝国",
    text: `{narration:你利用品牌的势能，开始了多元化扩张。}
{narration:从电器到小家电，从厨具到个人护理，你的品牌覆盖了消费者生活的方方面面。}
{narration:你甚至跨界进入了快消品领域，推出了食品和饮料产品。你的品牌成了一个庞大的消费品帝国。}
{narration:到了2008年，你的品牌集团年营收超过二十亿，旗下拥有十几个子品牌。你是全省乃至全国消费品行业的领军人物。}
{system|系统:最终评价--传奇。}
{narration:你出席各种商业论坛和颁奖典礼，你的故事被写进了商学院的案例。}
{narration:但你知道，这一切的起点，不过是1992年批发市场里的一个小地摊。}
{thought:十六年，从零到二十亿。重来一次的人生，果然不同。}
{narration:你站在品牌总部的落地窗前，看着城市的灯火，微微笑了。}`,
    onEnter: (state, engine) => {
      engine.unlockAchievement({ id: "90s_brand", name: "品牌之王", desc: "在90年代打造品牌帝国" });
    }
  },

  "90s_ending_retail_king": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "零售之王",
    endingEra: "90s",
    chapter: "终章",
    title: "零售之王",
    text: `{narration:你拒绝了港资的控股要求，坚持独立经营。}
{narration:你用更慢但更稳的方式扩张连锁超市。每开一家店，你都亲自选址、亲自把关。}
{narration:你的超市以「物美价廉、服务贴心」著称，在每个开店的城市都深受欢迎。}
{system|系统:最终评价--辉煌。}
{narration:到了2005年，你的连锁超市拥有五十家门店，覆盖了三个省份。虽然没有成为全国巨头，但在区域市场上，你是当之无愧的零售之王。}
{narration:你的超市养活了几千名员工，带动了周边的供应链和小商户。}
{thought:也许我成不了沃尔玛，但做一个区域的零售之王，也挺好的。}
{narration:你看着超市里熙熙攘攘的顾客，心中满足。}`
  },

  "90s_ending_retail_partner": {
    isEnding: true,
    endingRank: "neutral",
    endingTitle: "合资之路",
    endingEra: "90s",
    chapter: "终章",
    title: "合资之路",
    text: `{narration:你接受了港资的控股条件，换取了快速扩张的资金。}
{narration:超市在全国各地迅速铺开，规模效应开始显现。但你也逐渐失去了对公司的控制权。}
{narration:到了2000年，港资方完全接管了经营决策。你被安排了一个「顾问」的虚职，虽然收入不菲，但已经无法参与核心决策。}
{system|系统:最终评价--平凡。}
{narration:你坐在宽敞的办公室里，看着窗外，有些怅然。}
{thought:钱是赚到了，但这个企业已经不再是我的了。}
{narration:你有时会想，如果当初坚持独立，结果会不会不同。但世上没有如果。}
{narration:你提前退休了。靠着分红和积蓄，过着富足但有些无聊的生活。}`
  },

  "90s_ending_realestate_magnate": {
    isEnding: true,
    endingRank: "legendary",
    endingTitle: "地产大亨",
    endingEra: "90s",
    chapter: "终章",
    title: "地产大亨",
    text: `{narration:你继续在房地产开发领域扩张。}
{narration:从云岭到省城，从省城到一线城市。你精准地踩准了中国房地产的每一个节点。}
{narration:你知道哪里的地价会涨，知道什么时候该加杠杆，什么时候该收缩。这种「先知先觉」的能力让你在地产圈里如鱼得水。}
{narration:到了2010年，你的地产集团在全国拥有超过二十个楼盘项目，总资产超过百亿。你是中国地产界的新贵。}
{system|系统:最终评价--传奇。}
{narration:你站在集团的顶层办公室里，俯瞰着城市的天际线。那些高楼大厦中，有好几栋是你建的。}
{thought:我知道房地产的黄金时代终将结束。但在那之前，我要把每一分红利都赚到手。}
{narration:你看着远方，目光深邃。这场穿越，你赢麻了。}`,
    onEnter: (state, engine) => {
      engine.unlockAchievement({ id: "90s_realestate", name: "地产风云", desc: "在90年代成为地产大亨" });
    }
  },

  "90s_ending_city_builder": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "城市建造者",
    endingEra: "90s",
    chapter: "终章",
    title: "城市建造者",
    text: `{narration:你接受了政府的邀请，参与了云岭市的城市改造项目。}
{narration:你不仅建楼盘，还投资了公园、学校、社区服务中心。你的理念是「造城而非造楼」，要让居民有归属感。}
{narration:你的项目成了全省的标杆，经常有其他城市的领导来参观学习。}
{system|系统:最终评价--辉煌。}
{narration:你成了云岭市的名人。走在街上，经常有人认出你来，说「谢谢陈总给我们建了这么好的社区」。}
{narration:你的企业虽然规模不是最大，但口碑极好。你获得了多项荣誉，甚至被选为人大代表。}
{thought:赚钱很重要，但能为家乡做点事，这种满足感是钱买不到的。}
{narration:你站在自己建造的社区公园里，看着老人在下棋，孩子在玩耍，心中温暖。}`
  },

  "90s_ending_property_flipper": {
    isEnding: true,
    endingRank: "neutral",
    endingTitle: "炒房客",
    endingEra: "90s",
    chapter: "终章",
    title: "炒房客",
    text: `{narration:你选择了继续炒房。低买高卖，不断滚动。}
{narration:你的资产在房地产牛市中快速膨胀。到了2005年，你已经是一个身家千万的职业炒房客。}
{narration:但炒房的生活并不像表面那么光鲜。你每天都在关注政策动向，计算杠杆，应对银行和中介。你的精神长期处于紧绷状态。}
{system|系统:最终评价--平凡。}
{narration:你的身边没有真正的朋友，只有利益关系。家人也因为你长期不在家而疏远。}
{thought:钱是赚到了，但好像丢了什么更重要的东西。}
{narration:你坐在刚买下的豪宅里，空荡荡的大厅里只有你一个人。窗外灯火璀璨，但你觉得冷。}
{narration:也许，该停下来了。}`
  },

  "90s_ending_diversified": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "多元巨头",
    endingEra: "90s",
    chapter: "终章",
    title: "多元巨头",
    text: `{narration:你将资金分散投资到多个领域：房地产、制造业、互联网、文化娱乐。}
{narration:你建立了一个多元化的投资集团，虽然每个领域都不是最大的，但整体抗风险能力极强。}
{narration:2008年金融危机时，很多单一领域的企业倒下了，但你的集团因为有对冲布局，几乎没受影响。}
{system|系统:最终评价--辉煌。}
{narration:你成了云岭市乃至全省的商界标杆。你的投资眼光被同行称道，你的多元化战略被写进了教材。}
{narration:你坐在集团总部的会议室里，看着大屏幕上各业务板块的数据，心中平稳。}
{thought:不把鸡蛋放在一个篮子里。这是穿越者最大的优势--我知道每个篮子的未来。}
{narration:你微微一笑，起身走向下一个会议。}`
  },

  "90s_ending_cinema_king": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "院线之王",
    endingEra: "90s",
    chapter: "终章",
    title: "院线之王",
    text: `{narration:你转型做影院，在云岭建了第一家现代化多厅影院。}
{narration:你精准地预判了中国电影市场的爆发。在别人还在做录像厅的时候，你已经开始布局院线。}
{narration:到了2005年，你的院线已经覆盖了五个城市，拥有二十块银幕。你赶上了中国电影票房黄金增长的起点。}
{system|系统:最终评价--辉煌。}
{narration:到了2010年，你的院线已经是区域龙头，年票房收入过亿。你还开始涉足电影投资和发行，构建了完整的产业链。}
{narration:你坐在自己影院的VIP厅里，看着大银幕上的首映礼，心中感慨。}
{thought:从一间烟雾缭绕的录像厅到现代化院线，这条路走了十八年。}
{narration:灯光暗下来，电影开始了。你靠在座椅上，微微笑了。}`
  },

  "90s_ending_entertainment_exit": {
    isEnding: true,
    endingRank: "neutral",
    endingTitle: "急流勇退",
    endingEra: "90s",
    chapter: "终章",
    title: "急流勇退",
    text: `{narration:你在VCD生意最好的时候卖掉了所有门店，套现离场。}
{narration:你的判断是对的--VCD市场在两年后就开始衰退，很多同行血本无归。你成功逃顶。}
{narration:但你卖掉生意后，没有找到新的方向。你拿着一大笔钱，过着吃喝玩乐的生活，渐渐变得颓废。}
{system|系统:最终评价--平凡。}
{narration:你有时会想起当初的雄心壮志，但已经被安逸的生活磨平了棱角。}
{thought:钱够花了，何必再折腾呢？}
{narration:你躺在沙发上看电视，窗外是2010年的阳光。你的生活安逸，但也有些空虚。}
{narration:也许，这就是穿越者的另一种活法吧。}`
  },

  "90s_ending_music_mogul": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "音乐教父",
    endingEra: "90s",
    chapter: "终章",
    title: "音乐教父",
    text: `{narration:你签约了那个音乐学院毕业生，并成立了自己的音乐厂牌。}
{narration:你的眼光没有错--那个年轻人的歌在1997年火遍全国，成了那个年代的经典。}
{narration:你趁势签约了更多歌手，打造了一个在华语乐坛有影响力的音乐厂牌。你不仅做唱片，还涉足了音乐版权管理和艺人经纪。}
{system|系统:最终评价--辉煌。}
{narration:到了2005年，你的音乐公司已经是国内排名前十的厂牌，旗下有多个一线歌手。}
{narration:你坐在公司的录音棚里，听着新人的demo，心中满足。}
{thought:从一间KTV到音乐帝国，这条路虽然曲折，但风景很好。}
{narration:你拿起电话，打给那个已经成名的歌手：「新专辑的编曲再改改，第二段的鼓点太重了。」}
{narration:电话那头传来爽朗的笑声：「老板，您还是这么挑剔。」}
{narration:你笑了。这就是你想要的生活。}`
  },

  "90s_ending_ktv_chain": {
    isEnding: true,
    endingRank: "good",
    endingTitle: "KTV大亨",
    endingEra: "90s",
    chapter: "终章",
    title: "KTV大亨",
    text: `{narration:你专注做KTV连锁，没有进军音乐产业。}
{narration:你的KTV在省内开了十几家分店，成为了最大的娱乐连锁品牌。}
{narration:到了2005年，你开始升级门店，引入量贩式KTV概念，生意更上一层楼。}
{system|系统:最终评价--美好。}
{narration:你的KTV成了城市的地标，朋友聚会、公司团建、生日派对都首选你的店。}
{narration:你看着KTV门口排队的人群，心中满足。}
{thought:虽然没做成音乐大佬，但让这么多人开心，也挺有成就感的。}
{narration:你走进自己的KTV，点了一首老歌。麦克风握在手里，你唱得很大声。}`
  },

  "90s_ending_entertainment_empire": {
    isEnding: true,
    endingRank: "legendary",
    endingTitle: "娱乐帝国",
    endingEra: "90s",
    chapter: "终章",
    title: "娱乐帝国",
    text: `{narration:你将KTV、餐饮、影院整合在一起，打造了一个综合娱乐品牌。}
{narration:你的娱乐综合体成了城市年轻人的聚集地。吃喝玩乐一站式搞定，每个周末都人满为患。}
{narration:到了2005年，你的综合娱乐品牌在全国拥有三十多家门店，年营业额超过五亿。}
{narration:你还涉足了演艺经纪和活动策划，打造了一个完整的娱乐产业链。}
{system|系统:最终评价--传奇。}
{narration:你成了娱乐行业的标杆人物，被称为「娱乐教父」。}
{narration:你站在自己的娱乐综合体门口，看着熙熙攘攘的人群，心中感慨。}
{thought:从北边那间录像厅开始，到今天的娱乐帝国，这条路走了十三年。}
{narration:你深吸一口气，走进了自己打造的娱乐世界。灯光、音乐、人群--这一切都是你创造的。}`,
    onEnter: (state, engine) => {
      engine.unlockAchievement({ id: "90s_entertainment", name: "娱乐教父", desc: "在90年代打造娱乐帝国" });
    }
  },

  "90s_ending_bestseller_author": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "畅销书作家",
    endingEra: "90s",
    chapter: "终章",
    title: "畅销书作家",
    text: `{narration:你接受了影视改编，你的小说被拍成了电视剧，在央视黄金档播出，收视率极高。}
{narration:一夜之间，你成了家喻户晓的名字。你的小说销量暴增，新书出版社抢着要。}
{narration:你趁势推出了更多作品，每一部都被改编成影视。你成了「IP之王」，在文学和影视两个领域都大获成功。}
{system|系统:最终评价--辉煌。}
{narration:到了2005年，你的作品总销量超过一千万册，改编的影视剧超过十部。你是中国最成功的畅销书作家之一。}
{narration:你坐在书房里，看着满墙的书和奖杯，心中满足。}
{thought:当初选择写作这条路，是对的。文字的力量，远比我想象的更大。}
{narration:你打开电脑，开始写下一部小说。故事的开头是：「如果有一次重来的机会，你会怎么做？」}`
  },

  "90s_ending_pure_writer": {
    isEnding: true,
    endingRank: "neutral",
    endingTitle: "纯文学作家",
    endingEra: "90s",
    chapter: "终章",
    title: "纯文学作家",
    text: `{narration:你拒绝了影视改编，坚持做纯文学创作。}
{narration:你的作品销量不大，但在文学圈内口碑极好。你获得了几项重要的文学奖项，被评论家称为「这个时代少有的真诚写作者」。}
{system|系统:最终评价--平凡。}
{narration:你的生活并不富裕，但精神世界极其丰富。你每天写作、读书、散步，偶尔参加文学沙龙。}
{narration:你没有成为商业上成功的作家，但你的文字影响了一批读者。有人写信告诉你，你的小说改变了他们的人生。}
{thought:这就够了。}
{narration:你坐在书桌前，窗外的梧桐叶落了又长，长了又落。你写着写着，忘了时间。}
{narration:墨水干了，故事还在继续。}`
  },

  "90s_ending_culture_mogul": {
    isEnding: true,
    endingRank: "legendary",
    endingTitle: "文化巨擘",
    endingEra: "90s",
    chapter: "终章",
    title: "文化巨擘",
    text: `{narration:你创办了一家文化公司，同时经营出版和影视业务。}
{narration:你不仅写自己的书，还签约了一批优秀的作者。你的出版品牌成了品质的代名词。}
{narration:在影视方面，你精准地投资了多部后来大卖的电影和电视剧。你知道哪些故事会打动人心，因为那些故事在你的记忆中已经被时间验证过。}
{narration:到了2008年，你的文化集团已经成为国内最大的民营文化企业之一，业务覆盖出版、影视、动漫、游戏。}
{system|系统:最终评价--传奇。}
{narration:你成了文化产业的标志性人物，被称为「文化巨擘」。你的公司培养了一大批创作者，改变了中国文化产业的格局。}
{narration:你站在公司的大厅里，看着墙上挂着的各种作品海报和奖杯，心中感慨。}
{thought:从一个在台灯下写作的年轻人，到文化帝国的掌舵者。文字的力量，真的可以改变世界。}
{narration:你微笑着，走向下一场作品发布会。}`,
    onEnter: (state, engine) => {
      engine.unlockAchievement({ id: "90s_culture", name: "文化巨擘", desc: "在90年代打造文化帝国" });
    }
  }
});
