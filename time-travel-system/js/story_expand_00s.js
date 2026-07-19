// ============================================================
//  逆流 · 穿越逆袭系统 - 2000年代剧情扩展包
//  灵感来源：重生之财源滚滚、俗人回档、重生之官路商途
// ============================================================

registerNodes({

  // ============================================================
  //  互联网线扩展 — 从 00s_internet_expand 起注入新剧情
  // ============================================================

  "00s_internet_expand": {
    chapter: "第四章 · 帝国崛起",
    title: "团队危机",
    text: `{narration:融资到账的那一刻，你在公司简陋的办公室里开了一瓶啤酒。赵明举杯的手在微微发抖。}
{narration:但欢庆没有持续多久。拿到钱意味着更大的责任，也意味着更复杂的局面。}
{time:2003年秋}
{narration:公司扩张到二十人，问题接踵而至。你挖来的运营总监周琳和赵明在产品方向上产生了严重分歧。}
{dialogue|周琳:用户要的是简单好玩的游戏，不是你们技术宅眼里的"完美架构"。}
{dialogue|赵明:没有扎实的技术底座，流量来了服务器就崩，到时候谁负责？}
{narration:两人吵得不可开交。办公室气氛降到了冰点，其他员工面面相觑。}
{thought:创业最怕的不是外部竞争，而是内部裂痕。}
{system|系统:团队凝聚力下降。建议尽快处理内部矛盾。}
{narration:你知道，这个问题处理不好，公司可能在起飞前就分崩离析。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 5000000;
      engine.state.systemPoints += 300;
      state.stats.reputation += 10;
      state.stats.connections += 5;
      engine.state.relationships['zhou_lin'] = { name: '周琳（运营总监）', level: 45 };
    },
    choices: [
      { text: "支持赵明，技术优先", next: "00s_int_tech_route", effects: { intelligence: 1 }, effectsHint: "智力+1" },
      { text: "支持周琳，用户优先", next: "00s_int_user_route", effects: { charisma: 1 }, effectsHint: "魅力+1" },
      { text: "两边调解，寻找平衡点", next: "00s_int_balance", require: { charisma: 8 }, effectsHint: "需要魅力≥8" }
    ]
  },

  "00s_int_tech_route": {
    chapter: "第四章 · 帝国崛起",
    title: "技术至上",
    text: `{narration:你拍了板：技术是根基，先夯实底座再谈扩张。}
{narration:周琳面色铁青，摔门而去。第二天她递交了辞呈。你试图挽留，但她去意已决。}
{dialogue|周琳:林远，你是个好老板，但你太偏执于技术了。用户不关心你的架构多优雅，他们只关心好不好玩。}
{narration:周琳走后，带走了三个运营骨干。公司元气大伤。}
{thought:也许我错了……但现在骑虎难下。}
{narration:赵明带着技术团队日夜攻坚，重构了整个后台架构。新架构确实稳定了许多，但产品迭代速度明显变慢。}
{time:2004年春}
{narration:大半年过去了，你的游戏平台用户增长停滞。竞争对手"乐游网"趁机抢占了大量市场份额。}
{narration:赵明也开始焦虑：也许我们重构的时间太长了，错过了窗口期。}
{system|系统:市场份额下滑。需要做出战略调整。}`,
    choices: [
      { text: "加速产品迭代，夺回市场", next: "00s_int_catchup", effects: { boldness: 2 } },
      { text: "换一条赛道，做垂直领域", next: "00s_int_pivot", effects: { intelligence: 1 } },
      { text: "找周琳道歉，请她回来", next: "00s_int_apologize", require: { charisma: 7 } }
    ]
  },

  "00s_int_user_route": {
    chapter: "第四章 · 帝国崛起",
    title: "用户为王",
    text: `{narration:你站在了周琳一边：产品要快、要糙、要让用户爽。技术可以慢慢优化，但市场不等人。}
{narration:赵明沉默了很久，最终点了头。但他眼里的光暗了一些。}
{dialogue|赵明:行，听你的。但我丑话说在前头，出了技术事故别怪我。}
{narration:周琳如鱼得水，主导了产品的快速迭代。你们一个月内上线了三款新游戏，每一款都踩中了用户的爽点。}
{narration:用户量飙升，服务器却频频宕机。最严重的一次，平台停机六个小时，用户论坛骂声一片。}
{thought:这就是赵明担心的问题……}
{narration:你不得不花大价钱紧急扩容服务器，又从外面挖了一个运维高手来救场。}
{time:2004年夏}
{narration:阵痛期过后，平台稳住了。日活用户突破五十万，收入也开始起飞。}
{narration:但赵明变得沉默寡言，你们之间的默契似乎出现了裂痕。}`,
    choices: [
      { text: "找赵明深谈一次，修复关系", next: "00s_int_heart_to_heart", effects: { charisma: 1 } },
      { text: "趁势追击，继续猛冲用户", next: "00s_int_aggressive", effects: { boldness: 2 } },
      { text: "引入新一轮融资，加速扩张", next: "00s_int_series_b", require: { reputation: 8 } }
    ]
  },

  "00s_int_balance": {
    chapter: "第四章 · 帝国崛起",
    title: "平衡之道",
    text: `{narration:你没有急着站队，而是分别找赵明和周琳单独谈话。}
{narration:你对赵明说：技术是护城河，我理解。但护城河建好了，城里没人住，城还有什么意义？}
{narration:你对周琳说：用户体验重要，但如果地基塌了，用户体验再好也是空中楼阁。}
{narration:你提出了一个折中方案：技术团队分两组，一组维护现有架构的稳定，一组做新架构的预研。产品端快速迭代，但每次上线前必须通过压力测试。}
{dialogue|周琳:……行，这个方案我能接受。}
{dialogue|赵明:分两组……可以。但我需要多招两个人。}
{narration:两人虽然还是不太对付，但至少不再剑拔弩张了。公司回到了正轨。}
{system|系统:团队危机化解。凝聚力恢复。}
{time:2004年}
{narration:双轨制运行了半年，效果出奇地好。产品迭代速度没落下，技术底座也在稳步夯实。}
{narration:你的平台在网页游戏领域站稳了脚跟，日活用户突破八十万。}`,
    onEnter: (state, engine) => {
      state.stats.reputation += 5;
      engine.state.systemPoints += 50;
      state.stats.connections += 2;
    },
    choices: [
      { text: "趁热打铁，引入B轮融资", next: "00s_int_series_b", effects: { reputation: 2 } },
      { text: "不急融资，先靠利润滚动发展", next: "00s_int_organic", effects: { intelligence: 1 } },
      { text: "利用流量尝试新业务", next: "00s_int_new_biz", effects: { boldness: 1 } }
    ]
  },

  "00s_int_catchup": {
    chapter: "第五章 · 破局",
    title: "追赶",
    text: `{narration:你决定加速产品迭代，夺回被"乐游网"抢走的市场。}
{narration:赵明带着团队连续加班两个月，推出了三款新游戏。其中一款"农场连连看"意外走红，日活用户一周内翻了三倍。}
{narration:但好景不长，"乐游网"立刻山寨了你的游戏，还用更激进的补贴策略抢用户。}
{dialogue|赵明:他们抄袭我们的创意，还砸钱补贴，这不公平！}
{dialogue|你:商场没有公平不公平，只有活下来的人才有资格谈公平。}
{thought:历史上的互联网大战，从来都是资本和速度的较量。}
{narration:你面临一个艰难的选择：跟对方打补贴战烧钱，还是另辟蹊径？}`,
    choices: [
      { text: "正面对抗，打补贴战", next: "00s_int_price_war", effects: { funds: -500000, boldness: 2 } },
      { text: "差异化竞争，做社交游戏", next: "00s_int_social_game", effects: { intelligence: 1 } },
      { text: "暗中接触乐游网的投资人", next: "00s_int_undermine", require: { connections: 8 } }
    ]
  },

  "00s_int_pivot": {
    chapter: "第五章 · 破局",
    title: "转型",
    text: `{narration:与其在红海里和对手厮杀，不如换个赛道。}
{narration:你注意到一个现象：你的游戏平台上有大量的女性用户，但市面上的游戏几乎都是面向男性的。}
{thought:女性向游戏……2004年这还是一片蓝海。}
{narration:你决定做一款面向女性用户的社交养成游戏。赵明一开始很怀疑，但被你说服了。}
{narration:三个月后，"梦幻花园"上线。精美的画面、轻松的玩法、社交互动的设计，精准击中了女性用户的痛点。}
{narration:游戏上线一个月，日活突破三十万，其中80%是女性用户。更重要的是，女性用户的付费率远高于男性。}
{system|系统:差异化策略成功！开辟了新的细分市场。}
{narration:你的公司从一个普通的游戏平台，变成了"女性向游戏第一品牌"。}`,
    choices: [
      { text: "深耕女性向，做到极致", next: "00s_int_female_king" },
      { text: "利用女性用户优势，扩展社区", next: "00s_int_community", effects: { charisma: 1 } },
      { text: "趁机融资，加速扩张", next: "00s_int_series_b", effects: { reputation: 2 } }
    ]
  },

  "00s_int_apologize": {
    chapter: "第五章 · 破局",
    title: "破镜重圆",
    text: `{narration:你放下身段，亲自去找周琳道歉。}
{narration:周琳跳槽到了一家传统软件公司，做得很不开心。你在她公司楼下的咖啡厅等了一下午。}
{dialogue|你:周琳，之前的事是我判断失误。技术确实重要，但没有好的运营，技术再好也没用。}
{dialogue|周琳:你现在是来求我回去的？}
{dialogue|你:不是求，是邀请。我给你更高的职位和股份，让你全权负责运营。}
{narration:周琳沉默了很久，最终叹了口气：你以为我是为了钱走的吗？我走是因为你不信任我。}
{dialogue|你:现在我相信了。平台走到今天这一步，我比谁都清楚运营的价值。}
{narration:周琳回来了。她带回了对竞争对手的情报，带回了对市场的敏锐嗅觉，也带回了对团队的凝聚力。}
{system|系统:核心团队成员回归。团队凝聚力大幅提升。}
{narration:周琳一回来就大刀阔斧地改革运营体系，一个月内用户留存率提升了15%。}`,
    onEnter: (state, engine) => {
      state.stats.connections += 3;
      state.stats.charisma += 2;
      engine.state.relationships['zhou_lin'] = { name: '周琳（运营总监·回归）', level: 80 };
    },
    choices: [
      { text: "全力反攻，夺回市场", next: "00s_int_catchup", effects: { boldness: 1 } },
      { text: "稳扎稳打，等待对手犯错", next: "00s_int_wait_enemy", effects: { intelligence: 1 } }
    ]
  },

  "00s_int_heart_to_heart": {
    chapter: "第五章 · 破局",
    title: "交心",
    text: `{narration:你约赵明在公司天台喝酒。夜风微凉，远处东海市的灯火辉煌。}
{dialogue|你:老赵，我知道你心里不舒服。你觉得我为了速度牺牲了质量。}
{dialogue|赵明:……}
{dialogue|你:但你想想，如果我们慢悠悠地打磨，等产品完美了，市场早被别人占了。我们先占坑，再填坑，这是互联网的生存法则。}
{dialogue|赵明:我知道你说的有道理。但我做技术的，看到那些hack就觉得难受。}
{dialogue|你:给我一年时间。等我们站稳了，我给你足够的时间和资源重构整个架构。到时候你想怎么改就怎么改。}
{narration:赵明沉默良久，最终举起啤酒罐：一言为定。}
{narration:你们碰了碰罐子，冰凉的啤酒入喉，心结似乎解开了一些。}
{system|系统:与合伙人修复了关系。团队凝聚力提升。}`,
    onEnter: (state, engine) => {
      engine.state.relationships['zhao_ming'] = { name: '赵明（技术合伙人）', level: 75 };
      state.stats.connections += 1;
    },
    choices: [
      { text: "趁势追击，继续猛冲用户", next: "00s_int_aggressive" },
      { text: "稳一稳，消化增长", next: "00s_int_organic", effects: { intelligence: 1 } }
    ]
  },

  "00s_int_aggressive": {
    chapter: "第五章 · 破局",
    title: "猛冲",
    text: `{narration:你决定趁热打铁，用最激进的方式抢占市场。}
{narration:你们密集上线新游戏，疯狂投放广告，甚至在各大网吧张贴海报。营销费用像流水一样花出去。}
{narration:用户量确实飙升了，但烧钱速度也令人心惊。账上的钱在三个月内烧掉了一半。}
{dialogue|赵明:账上的钱还能撑六个月。如果收入不能覆盖成本……}
{dialogue|你:我知道。但互联网的窗口期就这几年，错过了就再也追不上了。}
{thought:赌一把。赌用户习惯一旦养成，就不会轻易流失。}
{narration:你赌对了。用户的游戏习惯一旦养成，留存率就稳住了。广告投放带来的新用户中，有30%成为了长期付费用户。}
{time:2005年}
{narration:你的平台日活突破两百万，年收入超过三千万。烧钱阶段终于过去了。}
{narration:但就在你准备松口气的时候，一个意想不到的人找上了门。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 3000000;
      state.stats.reputation += 8;
    },
    choices: [
      { text: "看看来人是谁", next: "00s_int_buyout_offer" }
    ]
  },

  "00s_int_series_b": {
    chapter: "第五章 · 破局",
    title: "B轮融资",
    text: `{narration:你决定引入B轮融资，用资本加速扩张。}
{narration:2004年的风险投资市场已经回暖，你的平台数据漂亮，融资进展顺利。}
{narration:红杉资本中国基金的投资人亲自飞到东海市，和你谈了一整天。}
{dialogue|投资人:林总，你的平台数据很好，但我想问一个问题——你的护城河在哪里？}
{dialogue|你:护城河不是技术，不是资金，而是用户习惯。当一个人每天打开电脑第一件事就是上你的平台，这个习惯比任何技术壁垒都坚固。}
{narration:投资人满意地点了点头。}
{time:2005年初}
{narration:你拿到了五百万美元的B轮融资，估值五千万美元。}
{system|系统:B轮融资成功！公司估值大幅提升。}
{narration:有了充足的弹药，你面临下一个关键决策。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 20000000;
      engine.state.systemPoints += 200;
      state.stats.reputation += 10;
      state.stats.connections += 5;
    },
    choices: [
      { text: "提前布局移动互联网", next: "00s_int_mobile", require: { intelligence: 10 }, effectsHint: "需要智力≥10" },
      { text: "深耕网页游戏做到极致", next: "00s_int_web_king" },
      { text: "横向扩展，做综合娱乐平台", next: "00s_int_platform", require: { charisma: 9 } }
    ]
  },

  "00s_int_organic": {
    chapter: "第五章 · 破局",
    title: "有机增长",
    text: `{narration:你决定不急着融资，靠自身的利润滚动发展。}
{narration:这个选择意味着更慢的增长，但也意味着更大的控制权和更稳健的节奏。}
{time:2004-2005年}
{narration:你把利润的70%投入产品研发和团队建设，30%留作储备金。公司稳步扩张，没有大起大落。}
{narration:赵明利用这段时间完成了架构重构，技术底座变得坚实可靠。周琳（如果你留下了她）则深耕运营，用户留存率稳步提升。}
{narration:到2005年底，你的平台日活稳定在一百万，年收入两千万，利润率超过40%。}
{thought:没有融资的压力，我们可以更从容地做决策。}
{narration:但你心里清楚，不融资意味着增长速度受限。市场上的竞争对手正在用资本快速扩张。}
{system|系统:有机增长模式运行良好，但市场份额面临竞争压力。}
{narration:2006年初，一个消息传来：你的主要竞争对手"乐游网"刚拿到了一千万美元的融资。`,
    choices: [
      { text: "立刻跟进融资，不能落后", next: "00s_int_series_b", effects: { boldness: 1 } },
      { text: "坚守阵地，用利润对抗资本", next: "00s_int_david_vs_goliath" },
      { text: "考虑被收购，落袋为安", next: "00s_int_buyout_offer", effects: { intelligence: -1 } }
    ]
  },

  "00s_int_new_biz": {
    chapter: "第五章 · 破局",
    title: "新业务",
    text: `{narration:你决定利用游戏平台的流量，尝试新的业务方向。}
{narration:你注意到，游戏用户有强烈的社交需求——他们在游戏里认识朋友，想保持联系，但当时的即时通讯工具并不能很好地满足游戏社交的需求。}
{thought:如果我们做一个游戏内嵌的社交系统……}
{narration:你让赵明开发了一个轻量级的社交模块，嵌入到游戏平台中。用户可以加好友、建公会、发动态。}
{narration:这个功能上线后，用户粘性大幅提升。平均在线时长从30分钟增加到了60分钟。}
{narration:更让你惊喜的是，社交模块本身也开始产生价值——公会之间的PK催生了大量的付费需求。}
{system|系统:新业务尝试成功，打开了社交化变现的新路径。}
{narration:你开始思考：社交功能只是一个模块，还是可以独立成一个产品？}`,
    choices: [
      { text: "把社交做成独立产品", next: "00s_int_social_product", effects: { boldness: 1 } },
      { text: "保持社交作为游戏的一部分", next: "00s_int_web_king", effects: { intelligence: 1 } },
      { text: "融资加速社交产品开发", next: "00s_int_series_b" }
    ]
  },

  "00s_int_social_game": {
    chapter: "第五章 · 破局",
    title: "社交游戏",
    text: `{narration:你决定做社交游戏——把社交和游戏结合起来，让用户在玩游戏的同时建立社交关系。}
{narration:这个方向在2004年还很超前，但你知道，2008年的开心网"偷菜"游戏会席卷全国，证明社交游戏的巨大潜力。}
{narration:你和团队花了三个月，开发了一款名为"好友庄园"的社交游戏。用户可以经营自己的虚拟庄园，去好友的庄园"帮忙"或"捣乱"。}
{narration:游戏上线后，传播速度超乎想象。用户为了"偷菜"甚至定闹钟半夜起床。}
{time:2005年}
{narration:"好友庄园"日活突破三百万，成为现象级产品。你的公司名声大噪。}
{dialogue|赵明:我们火了……真的火了。}
{dialogue|你:这才刚刚开始。}
{narration:社交游戏的成功让你站在了一个新的十字路口。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 8000000;
      state.stats.reputation += 15;
    },
    choices: [
      { text: "趁势融资，打造社交游戏帝国", next: "00s_int_series_b" },
      { text: "把社交游戏做成社交平台", next: "00s_int_social_product", effects: { intelligence: 1 } },
      { text: "见好就收，考虑出售公司", next: "00s_int_buyout_offer", effects: { boldness: -1 } }
    ]
  },

  "00s_int_undermine": {
    chapter: "第五章 · 破局",
    title: "釜底抽薪",
    text: `{narration:你通过人脉关系，打听到了"乐游网"的投资人背景。}
{narration:他们的主要投资方是一家港资基金，而这家基金的合伙人恰好和你认识的一个商会会长有交情。}
{narration:你通过中间人安排了一次"偶遇"，和那位合伙人在高尔夫球场碰了面。}
{dialogue|合伙人:林总，你的平台数据我看过，确实不错。但你知道，投资是要看回报的。}
{dialogue|你:正因为如此，我才想提醒您——乐游网的产品同质化严重，长期烧钱补贴不可持续。而我们的平台已经有了稳定的盈利模型。}
{narration:你没有直接诋毁竞争对手，而是用数据和逻辑让对方重新审视投资决策。}
{narration:几天后，你听说乐游网的下一轮融资进展不顺。他们的补贴力度开始减弱。}
{thought:商战不一定要正面厮杀，有时候釜底抽薪更有效。}
{system|系统:通过人脉影响了竞争对手的融资。}
{narration:失去了资本支撑的乐游网开始走下坡路，你的平台趁机抢回了市场份额。}`,
    onEnter: (state, engine) => {
      state.stats.connections += 3;
      engine.state.systemPoints += 100;
    },
    choices: [
      { text: "趁机收购乐游网", next: "00s_int_acquisition", require: { funds: 3000000 } },
      { text: "让他们自生自灭，专注自身", next: "00s_int_web_king", effects: { intelligence: 1 } }
    ]
  },

  "00s_int_price_war": {
    chapter: "第五章 · 破局",
    title: "补贴大战",
    text: `{narration:你决定正面对抗，用补贴战夺回用户。}
{narration:这是一场烧钱的游戏。你把公司大部分现金都投入了补贴——新用户注册送游戏币，充值返利，邀请好友得奖励。}
{narration:用户的确实回来了，但每一天都在烧钱。赵明每天看着财务报表眉头紧锁。}
{dialogue|赵明:照这个速度，三个月后账上的钱就见底了。}
{dialogue|你:三个月够了。我赌他们比我们先撑不住。}
{narration:你的判断基于一个关键信息：乐游网的融资还没有到账，他们的现金流比你更紧张。}
{time:两个月后}
{narration:乐游网果然扛不住了，大幅削减补贴。你的平台用户量反弹，重新夺回市场第一的位置。}
{narration:但你也为这场胜利付出了代价——公司账上的钱只剩不到三分之一。}
{system|系统:补贴战胜利，但资金消耗严重。建议尽快补充资金。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 1000000;
      state.stats.reputation += 5;
      state.stats.boldness += 2;
    },
    choices: [
      { text: "趁胜追击，引入融资", next: "00s_int_series_b", effects: { reputation: 2 } },
      { text: "收缩战线，恢复元气", next: "00s_int_organic", effects: { intelligence: 1 } }
    ]
  },

  "00s_int_wait_enemy": {
    chapter: "第五章 · 破局",
    title: "以逸待劳",
    text: `{narration:你决定不打正面对抗，而是稳守阵地，等待对手犯错。}
{narration:你把精力放在提升产品品质和用户体验上，而不是和对手比拼补贴。}
{time:2005年}
{narration:你的耐心得到了回报。乐游网在激进扩张中暴露出越来越多的问题——产品质量参差不齐，客服跟不上，用户投诉激增。}
{narration:而你这边，靠着扎实的产品和良好的口碑，用户留存率反而稳步上升。}
{narration:不少乐游网的用户开始流向你的平台。}
{dialogue|周琳:我们的口碑策略见效了。用户用脚投票，选择了我们。}
{thought:商战有时候不是比谁更猛，而是比谁犯错更少。}
{narration:到2005年底，你的平台市场份额反超了乐游网，成为行业第一。}
{system|系统:以逸待劳策略成功！市场份额重回第一。}`,
    onEnter: (state, engine) => {
      state.stats.reputation += 8;
      state.stats.intelligence += 2;
    },
    choices: [
      { text: "趁势融资，巩固领先地位", next: "00s_int_series_b" },
      { text: "收购衰退中的乐游网", next: "00s_int_acquisition", require: { funds: 2000000 } },
      { text: "专注产品，探索新方向", next: "00s_int_mobile", effects: { intelligence: 1 } }
    ]
  },

  "00s_int_acquisition": {
    chapter: "第六章 · 版图",
    title: "收购",
    text: `{narration:你决定趁乐游网衰退之际将其收购。}
{narration:谈判过程比想象中顺利——乐游网的创始人已经心灰意冷，投资人也急于止损。你以一个合理的价格完成了收购。}
{narration:收购完成后，你整合了两家的用户和技术，市场份额一举突破60%。}
{dialogue|赵明:我们现在确实是行业老大了。但老大有老大的烦恼——接下来往哪里走？}
{thought:网页游戏的天花板已经可见。真正的未来在移动端。}
{narration:你看着整合后的数据看板，开始思考下一个十年的方向。}
{system|系统:完成行业整合。公司成为细分领域龙头。}`,
    onEnter: (state, engine) => {
      state.stats.funds -= 2000000;
      state.stats.reputation += 10;
      state.stats.connections += 5;
    },
    choices: [
      { text: "提前布局移动互联网", next: "00s_int_mobile", require: { intelligence: 10 } },
      { text: "深耕网页游戏做到极致", next: "00s_int_web_king" },
      { text: "横向扩展，做综合娱乐平台", next: "00s_int_platform", require: { charisma: 9 } }
    ]
  },

  "00s_int_buyout_offer": {
    chapter: "第六章 · 版图",
    title: "收购邀约",
    text: `{narration:来人是一家大型互联网公司的高管。他们看中了你的平台，开出了一个令人心动的收购价。}
{dialogue|高管:林总，我们可以出三千万美元收购你的公司。你和团队都可以留下，职位和薪酬好商量。}
{narration:三千万美元。这在2005年的中国互联网行业，是一笔巨款。}
{thought:卖了，我可以财务自由，去做更大的事。不卖，我可能成为巨头，也可能在下一波浪潮中被淘汰。}
{dialogue|赵明:三千万美元……说实话，我很心动。}
{dialogue|周琳:但如果我们卖了，就等于承认了天花板。}
{narration:你陷入了沉思。这是一个关乎公司命运和个人选择的十字路口。}
{system|系统:重大抉择。出售或独立发展，各有不同结局。}`,
    choices: [
      { text: "接受收购，套现离场", next: "00s_ending_acquired_rich", effects: { funds: 3000000 } },
      { text: "拒绝收购，独立发展", next: "00s_int_independent", effects: { boldness: 2 } },
      { text: "谈判提高价格和条件", next: "00s_int_negotiate", require: { charisma: 9, connections: 8 } }
    ]
  },

  "00s_int_negotiate": {
    chapter: "第六章 · 版图",
    title: "谈判",
    text: `{narration:你决定不接受对方的第一次报价，而是谈判争取更好的条件。}
{narration:你利用自己对行业的深刻理解和对方迫切的收购意愿，在价格、团队保留、业务独立性等方面争取了最大利益。}
{narration:最终，对方同意以五千万美元收购，保留你的CEO职位和团队的独立性，并承诺三年内不干涉运营。}
{dialogue|高管:林总，你是我见过最难缠的谈判对手。}
{dialogue|你:我只是知道自己的价值。}
{system|系统:谈判成功！获得更优厚的收购条件。}
{narration:收购完成后，你获得了充裕的资金和更大的平台资源。但你保留了独立运营权，可以在巨头体系内继续追梦。}
{time:2006-2008年}
{narration:借助母公司的流量和资源，你的平台用户量突破了千万级别。同时，你利用收购获得的资金，悄悄布局了移动端产品。}
{narration:当2008年智能手机开始普及时，你已经准备好了。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 5000000;
      state.stats.reputation += 15;
      state.stats.connections += 8;
      engine.state.systemPoints += 200;
    },
    choices: [
      { text: "全力进军移动互联网", next: "00s_int_mobile", effects: { boldness: 1 } },
      { text: "在巨头体系内安稳发展", next: "00s_ending_corporate_vp" }
    ]
  },

  "00s_int_independent": {
    chapter: "第六章 · 版图",
    title: "独立",
    text: `{narration:你拒绝了收购邀约，选择独立发展。}
{dialogue|你:谢谢你们的好意，但我的公司不卖。我要自己把它做成巨头。}
{narration:高管遗憾地摇了摇头，离开了。}
{thought:我知道拒绝收购意味着更大的风险。但穿越一次，不就是为了活出不一样的人生吗？}
{narration:你的决定让团队既兴奋又忐忑。兴奋的是跟着一个有野心的老板，忐忑的是前路充满未知。}
{narration:你开始重新审视公司的战略方向。网页游戏的红利期还能持续几年，但移动互联网的浪潮已经在地平线上隐约可见。}
{system|系统:选择独立发展。前方机遇与风险并存。}
{narration:2006年，你面临一个关键的战略决策。}`,
    choices: [
      { text: "提前布局移动互联网", next: "00s_int_mobile", require: { intelligence: 10 } },
      { text: "深耕网页游戏做到极致", next: "00s_int_web_king" },
      { text: "横向扩展，做综合娱乐平台", next: "00s_int_platform", require: { charisma: 9 } }
    ]
  },

  "00s_int_mobile": {
    chapter: "第七章 · 移动浪潮",
    title: "提前布局",
    text: `{narration:你做出了一个大胆的决定：在所有人都还在做网页游戏的时候，提前布局移动端。}
{narration:2005年的智能手机还是稀罕物，塞班系统统治着市场，iPhone还没诞生。但你知道，两年后一切都会改变。}
{dialogue|赵明:移动端？现在手机上跑个贪吃蛇都费劲，做什么游戏？}
{dialogue|你:相信我，两年后会有一个东西叫iPhone，它会彻底改变一切。到时候，手机游戏会成为一个百亿级的市场。}
{narration:赵明半信半疑，但还是听从了你的安排。你抽调了团队里最精锐的三个人，成立了一个秘密的移动端项目组。}
{time:2006-2007年}
{narration:你的移动项目组在塞班平台上开发了几款简单的小游戏。虽然收入不多，但积累了宝贵的移动开发经验。}
{narration:2007年1月，iPhone发布。你看着新闻，嘴角微微上扬。}
{dialogue|你:时代变了。}
{time:2008年}
{narration:App Store上线。你的团队凭借两年多的移动开发经验，在第一时间推出了三款iPhone游戏。}
{narration:由于竞争极少，你的游戏迅速冲上了排行榜。其中一个休闲游戏在上线第一个月就获得了百万下载。}
{system|系统:移动端布局成功！抢占先发优势。}
{narration:你站在了移动互联网的浪潮之巅。但你知道，真正的巨头之战才刚刚开始。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 10000000;
      state.stats.reputation += 20;
      engine.state.systemPoints += 500;
    },
    choices: [
      { text: "全力all in移动端", next: "00s_int_all_in_mobile", effects: { boldness: 3 } },
      { text: "移动+网页双线并行", next: "00s_int_dual_line", effects: { intelligence: 1 } },
      { text: "趁机融资，准备打大仗", next: "00s_int_mobile_funding" }
    ]
  },

  "00s_int_all_in_mobile": {
    chapter: "第八章 · 巅峰之路",
    title: "All In",
    text: `{narration:你做出了一个疯狂的决定：把网页游戏业务全部交给周琳打理，自己带着核心团队全力转向移动端。}
{narration:这是一个豪赌。如果移动端没有如期爆发，公司将面临灭顶之灾。}
{dialogue|赵明:你确定要这么激进？网页游戏还在赚钱呢。}
{dialogue|你:赚钱的业务交给周琳，我们去做赚大钱的业务。}
{time:2008-2009年}
{narration:你的豪赌得到了回报。App Store的生态飞速发展，你的公司成为了中国最早一批成功的移动游戏开发商。}
{narration:你开发的一款策略游戏在App Store全球排行榜上停留了三个月，月收入超过百万美元。}
{narration:媒体开始称你为"中国移动游戏第一人"。各路投资人蜂拥而至。}
{time:2010年}
{narration:你的公司估值突破五亿美元。你从一个月薪800的业务员，成为了身家数亿的互联网新贵。}
{narration:但成功也带来了新的烦恼。大公司开始觊觎你的地盘，挖人、抄袭、打压……商业世界的丛林法则开始显现。}
{thought:穿越者的优势还能维持多久？我必须趁现在建立真正的壁垒。}
{narration:你面临最终的抉择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 50000000;
      state.stats.reputation += 25;
      engine.state.systemPoints += 500;
    },
    choices: [
      { text: "接受巨头收购，功成身退", next: "00s_ending_internet_legend" },
      { text: "拒绝收购，独立上市", next: "00s_ending_internet_giant", require: { boldness: 10, intelligence: 12 } },
      { text: "转型做移动社交平台", next: "00s_ending_mobile_social", require: { charisma: 10 } }
    ]
  },

  "00s_int_dual_line": {
    chapter: "第八章 · 巅峰之路",
    title: "双线并行",
    text: `{narration:你选择了一条更稳健的路：网页游戏和移动游戏双线并行。}
{narration:网页游戏继续产生稳定的现金流，移动游戏则作为未来的增长引擎。}
{time:2008-2009年}
{narration:双线策略让公司既保持了稳定的收入，又在移动端抢占了先机。}
{narration:你的网页游戏业务年收入稳定在五千万以上，移动游戏业务也快速增长，到2009年底月收入突破五百万。}
{dialogue|周琳:双线策略的弊端也开始显现——资源分散，两个方向都做不到极致。}
{dialogue|你:我知道。但现在还不是all in的时候。等移动端的收入超过网页端，我们再做调整。}
{time:2010年}
{narration:2010年，你的公司年收入突破一亿，成为少数几家在网页和移动两个领域都取得成功的游戏公司。}
{narration:你开始考虑公司的下一步——上市。}
{system|系统:双线并行策略成功。公司财务稳健。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 20000000;
      state.stats.reputation += 15;
    },
    choices: [
      { text: "推动公司上市", next: "00s_ending_internet_giant", require: { intelligence: 10 } },
      { text: "保持私有，稳健经营", next: "00s_ending_steady_internet" },
      { text: "趁高位出售公司", next: "00s_ending_acquired_rich" }
    ]
  },

  "00s_int_mobile_funding": {
    chapter: "第八章 · 巅峰之路",
    title: "融资备战",
    text: `{narration:你决定引入新一轮融资，为即将到来的移动端大战储备弹药。}
{narration:你的移动端成绩引起了顶级VC的关注。经过多轮谈判，你拿到了一千万美元的C轮融资，估值一亿美元。}
{dialogue|投资人:林总，我们看好你在移动端的先发优势。但你要做好准备——BAT很快会进入这个领域。}
{dialogue|你:我知道。但先发优势就是最大的壁垒。}
{time:2009-2010年}
{narration:有了充足的资金，你加速了移动端的布局。你不仅做游戏，还开始尝试工具类和社交类应用。}
{narration:到2010年底，你的移动产品矩阵覆盖了游戏、工具、社交三个领域，总用户数突破三千万。}
{narration:你的公司成为了中国移动互联领域不可忽视的力量。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 30000000;
      state.stats.reputation += 20;
      state.stats.connections += 8;
    },
    choices: [
      { text: "全力扩张，冲击上市", next: "00s_ending_internet_giant", require: { boldness: 10 } },
      { text: "稳健发展，等待时机", next: "00s_ending_steady_internet" },
      { text: "转型做平台型公司", next: "00s_ending_mobile_social", require: { charisma: 10, intelligence: 10 } }
    ]
  },

  "00s_int_web_king": {
    chapter: "第八章 · 巅峰之路",
    title: "网页之王",
    text: `{narration:你选择深耕网页游戏领域，做到极致。}
{narration:你把所有资源都投入到网页游戏的研发和运营中，打造了一系列精品游戏。}
{time:2006-2009年}
{narration:你的平台成为了中国最大的网页游戏平台，月活用户超过千万，年收入突破两亿。}
{narration:你的成功吸引了大量的模仿者，但你的先发优势和用户粘性让竞争对手难以撼动你的地位。}
{time:2010年}
{narration:移动互联网开始侵蚀网页游戏的市场。你的收入增速明显放缓。}
{dialogue|赵明:移动端的冲击比我们预想的要快。}
{dialogue|你:我知道。但我们的基本盘还在。网页游戏不会消失，只是增速放缓了。}
{narration:你面临一个选择：是继续守着网页游戏的基本盘，还是转型？}`,
    onEnter: (state, engine) => {
      state.stats.funds = 15000000;
      state.stats.reputation += 10;
    },
    choices: [
      { text: "转型移动端", next: "00s_int_mobile", require: { intelligence: 10 } },
      { text: "坚守网页游戏", next: "00s_ending_web_game_king" },
      { text: "出售公司，套现离场", next: "00s_ending_acquired_rich" }
    ]
  },

  "00s_int_platform": {
    chapter: "第八章 · 巅峰之路",
    title: "平台化",
    text: `{narration:你选择横向扩展，把游戏平台升级为综合娱乐平台。}
{narration:你在游戏的基础上，增加了视频、音乐、社区等功能，打造一个一站式的娱乐平台。}
{time:2006-2009年}
{narration:平台化战略取得了一定的成功。你的用户量从游戏用户扩展到了更广泛的娱乐用户。}
{narration:但你也发现，平台化意味着更多的竞争对手——视频要和优酷土豆竞争，音乐要和百度音乐竞争，每一个领域都有巨头。}
{dialogue|周琳:我们的战线太长了，每个领域都做不深。}
{dialogue|你:但平台的用户粘性是单个产品比不了的。一个用户可能只用我们的游戏，但如果是综合平台，他会一天用好几个功能。}
{time:2010年}
{narration:你的综合娱乐平台用户突破两千万，年收入五千万。虽然规模不如 BAT，但在垂直领域站稳了脚跟。}
{narration:此时，一个更大的机遇出现了——移动互联网。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 10000000;
      state.stats.reputation += 12;
    },
    choices: [
      { text: "把平台搬到移动端", next: "00s_int_mobile", require: { intelligence: 10 } },
      { text: "继续深耕网页端平台", next: "00s_ending_platform_empire" },
      { text: "出售给大公司", next: "00s_ending_acquired_rich" }
    ]
  },

  "00s_int_social_product": {
    chapter: "第八章 · 巅峰之路",
    title: "社交产品",
    text: `{narration:你决定把社交功能独立出来，做一个专门的社交产品。}
{narration:这在2005年是一个大胆的想法——当时中国还没有真正成功的社交网络。}
{thought:校内网（后来的开心网）2005年才刚成立，Facebook也还在大学校园里。这是最好的时机。}
{narration:你和赵明开发了一款基于游戏关系的社交网络——"友聚"。用户可以用游戏账号登录，和游戏里的朋友保持联系，分享游戏成就。}
{time:2006年}
{narration:"友聚"上线后，凭借游戏平台导入的用户，迅速积累了百万级用户。}
{narration:但你很快发现，做社交和做游戏是完全不同的逻辑。社交需要网络效应——用户越多价值越大，但冷启动极其困难。}
{dialogue|赵明:我们的社交产品用户增长停滞了。游戏用户转化到社交的比率不到20%。}
{dialogue|你:因为社交的核心不是功能，而是关系链。我们的用户关系链太窄了——只有游戏里认识的人。}
{narration:你开始思考如何扩大关系链。}`,
    choices: [
      { text: "开放注册，扩大用户群", next: "00s_int_social_open", effects: { boldness: 1 } },
      { text: "和游戏深度绑定，做游戏社交", next: "00s_ending_game_social", effects: { intelligence: 1 } },
      { text: "放弃社交，回归游戏", next: "00s_int_web_king", effects: { boldness: -1 } }
    ]
  },

  "00s_int_social_open": {
    chapter: "第八章 · 巅峰之路",
    title: "开放",
    text: `{narration:你决定开放注册，把"友聚"从一个游戏社交平台扩展为通用社交网络。}
{narration:这是一个艰难的决定——开放意味着直面人人网、开心网等竞争对手。}
{time:2007年}
{narration:开放注册后，"友聚"的用户增长了一波，但很快遇到了瓶颈。}
{narration:人人网在校园市场有着天然优势，开心网的"偷菜"游戏引爆了白领市场。而你的"友聚"夹在中间，定位模糊。}
{dialogue|周琳:我们的用户画像太杂了。游戏用户和社交用户的需求完全不同。}
{thought:也许我应该找到一个差异化的定位。}
{narration:你想到了一个方向——垂直社交。不做大而全的社交网络，而是做某个垂直领域的社交。}
{narration:经过调研，你发现了一个被忽视的市场：中小城市用户的社交需求。大城市的用户有人人网和开心网，但三四线城市的用户还没有专属的社交平台。}
{dialogue|你:我们下沉！做三四线城市的社交平台。}
{narration:这个决定在当时看来有些反直觉——所有人都觉得互联网的用户在大城市。但你知道，未来的移动互联网会让下沉市场成为最大的增量。}`,
    onEnter: (state, engine) => {
      state.stats.intelligence += 2;
    },
    choices: [
      { text: "全力下沉，做下沉市场社交", next: "00s_ending_community_king", require: { charisma: 9 } },
      { text: "先试水，再决定", next: "00s_int_web_king", effects: { intelligence: 1 } }
    ]
  },

  "00s_int_david_vs_goliath": {
    chapter: "第五章 · 破局",
    title: "大卫与歌利亚",
    text: `{narration:你决定不融资，用自身的利润对抗资本充足的乐游网。}
{narration:这是一场大卫与歌利亚的不对称战争。你的资金不如对手，但你有着更深的行业理解和更灵活的决策。}
{time:2005-2006年}
{narration:乐游网拿着融资大举扩张，但在快速扩张中暴露出管理混乱、产品同质化、用户留存低等问题。}
{narration:你则专注于打磨产品和提升用户体验。你的用户虽然增长慢，但留存率和付费率远高于对手。}
{narration:到2006年底，乐游网的融资烧完，用户大量流失。你的平台逆势增长，市场份额反超。}
{dialogue|赵明:我们赢了。不是因为我们更强，而是因为我们更稳。}
{dialogue|你:在互联网行业，活得久比跑得快更重要。}
{system|系统:以弱胜强！在资本压力下坚持独立发展并取得胜利。}`,
    onEnter: (state, engine) => {
      state.stats.reputation += 10;
      state.stats.boldness += 2;
      state.stats.intelligence += 2;
    },
    choices: [
      { text: "趁势融资，加速发展", next: "00s_int_series_b" },
      { text: "收购衰退的乐游网", next: "00s_int_acquisition", require: { funds: 2000000 } },
      { text: "专注产品，布局移动端", next: "00s_int_mobile", require: { intelligence: 10 } }
    ]
  },

  "00s_int_female_king": {
    chapter: "第八章 · 巅峰之路",
    title: "女性向之王",
    text: `{narration:你决定深耕女性向游戏，把这个细分市场做到极致。}
{time:2005-2009年}
{narration:你陆续推出了多款女性向游戏，涵盖了养成、换装、模拟经营等多个品类。每一款都精心打磨，画面精美、剧情丰富。}
{narration:你的公司成为了中国女性向游戏的代名词。在那个男性向游戏主导的年代，你开辟了一片蓝海。}
{narration:到2009年，你的女性向游戏用户超过五百万，年收入突破一亿。更让你自豪的是，你的用户忠诚度极高——很多用户从大学玩到工作，从单身玩到结婚。}
{time:2010年}
{narration:移动互联网来了。你的女性用户率先拥抱了智能手机——她们是移动社交和移动游戏最活跃的群体。}
{narration:你提前为移动端做了准备，第一批推出了女性向手机游戏。由于在网页端积累的品牌和用户基础，你的移动游戏一经推出就获得了巨大成功。}
{system|系统:女性向游戏战略大获成功！在细分市场建立了霸主地位。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 20000000;
      state.stats.reputation += 15;
      state.stats.charisma += 3;
    },
    choices: [
      { text: "推动公司上市", next: "00s_ending_internet_giant", require: { intelligence: 10 } },
      { text: "保持私有，稳健经营", next: "00s_ending_female_game_king" },
      { text: "扩展到女性社区和电商", next: "00s_ending_female_ecom", require: { charisma: 10, intelligence: 9 } }
    ]
  },

  "00s_int_community": {
    chapter: "第八章 · 巅峰之路",
    title: "社区化",
    text: `{narration:你决定利用女性用户的优势，扩展社区功能。}
{narration:你在游戏平台的基础上，增加了一个女性社区模块。用户可以分享穿搭、讨论情感、交流生活。}
{narration:社区很快活跃起来。女性用户天生喜欢分享和交流，你的平台成为了她们的精神家园。}
{time:2008年}
{narration:你的女性社区月活突破两百万，成为了中国最大的女性在线社区之一。}
{narration:社区的高粘性吸引了广告主的关注——美妆、服饰、母婴品牌纷纷投放广告。你的广告收入甚至超过了游戏收入。}
{dialogue|周琳:我们无意中发现了一个金矿——女性社区的商业价值远超游戏。}
{thought:社区+游戏+广告，这是一个完美的商业闭环。}
{narration:你开始考虑下一步——是继续深耕社区，还是利用社区流量拓展电商？}`,
    choices: [
      { text: "拓展女性电商", next: "00s_ending_female_ecom", require: { charisma: 10, intelligence: 9 } },
      { text: "深耕社区和内容", next: "00s_ending_female_community" },
      { text: "保持游戏+社区双轮驱动", next: "00s_ending_female_game_king" }
    ]
  },


  // ============================================================
  //  电商线扩展 - 从 00s_ecom_1 起注入新剧情
  // ============================================================

  "00s_ecom_1": {
    chapter: "第二章 · 电商浪潮",
    title: "网上卖货",
    text: `{narration:2003年春，非典爆发。城市封锁，街道冷清，人们被困在家里。线下商业遭受重创，但你却从中嗅到了机遇。}
{thought:非典会催熟电商。淘宝就在这一年成立，京东也在转型线上。这是千载难逢的窗口期。}
{narration:你用全部积蓄--三万块钱，进了一批3C数码配件：MP3播放器、U盘、读卡器、数据线。}
{narration:你在淘宝上开了一家店，取名"远数码"。店铺页面简陋，但你对品类的选择充满信心。}
{dialogue|你:先从配件切入，客单价低、复购率高、物流成本低。等积累了用户和信誉，再做高客单价的产品。}
{system|系统:电商赛道启动。初始资金3万元。}
{narration:开店第一周，你接到了第一个订单。一个买家买了一根数据线，成交价15元。}
{narration:你激动得差点跳起来。虽然利润只有几块钱，但这是你在互联网上赚到的第一笔钱。}
{narration:然而，好景不长。第二周，你发现同款数据线有人卖12元，比你便宜3块。你的订单量骤降。}
{thought:价格战……这是电商永恒的主题。我不能靠低价竞争，要靠差异化。}
{narration:你开始思考如何在价格战中脱颖而出。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 30000;
      engine.state.systemPoints += 100;
      state.stats.intelligence += 1;
    },
    choices: [
      { text: "去深圳华强北找更便宜的货源", next: "00s_ecom_sourcing", effects: { boldness: 1 } },
      { text: "提升服务，做差异化", next: "00s_ecom_service", effects: { charisma: 1 } },
      { text: "换品类，找蓝海市场", next: "00s_ecom_niche", effects: { intelligence: 1 } }
    ]
  },

  "00s_ecom_sourcing": {
    chapter: "第二章 · 电商浪潮",
    title: "华强北",
    text: `{narration:你坐了二十多个小时的火车，来到深圳华强北。}
{narration:2003年的华强北，是中国电子产品的集散地。赛格大厦里密密麻麻的柜台，卖着从山寨到正品的各种电子产品。空气里弥漫着焊锡和塑料的味道。}
{narration:你一家一家地比价、谈量、看样品。脚底磨出了水泡，嗓子说到沙哑。}
{dialogue|档口老板:你要多少量？散拿一块五，一百条以上一块二，一千条以上九毛。}
{narration:你咬了咬牙，把身上带的两万块钱全压了进去，拿了一千五百根数据线和其他配件。}
{thought:赌一把。如果卖不出去，我就真的一无所有了。}
{narration:回去之后，你把成本降到了同行以下。同时，你做了一个别人没想到的事--你在每根数据线的外包装上贴了一张小卡片，写着"如有质量问题，无条件退换"。}
{narration:2003年的淘宝，大多数卖家的售后意识极差。你的这张小卡片，成了杀手锏。}
{time:一个月后}
{narration:你的店铺好评率100%，回头客越来越多。订单量从每天几单增长到每天几十单。}
{system|系统:供应链优化成功！成本降低，服务提升。}
{narration:但你也发现了一个新问题：发货效率跟不上。你一个人打包、填单、发货，每天忙到凌晨。}`,
    choices: [
      { text: "雇人帮忙，扩大规模", next: "00s_ecom_team", effects: { funds: -5000, charisma: 1 } },
      { text: "优化流程，提升效率", next: "00s_ecom_efficiency", effects: { intelligence: 1 } },
      { text: "控制规模，保证质量", next: "00s_ecom_quality", effects: { reputation: 1 } }
    ]
  },

  "00s_ecom_service": {
    chapter: "第二章 · 电商浪潮",
    title: "服务为王",
    text: `{narration:你决定不拼价格，拼服务。}
{narration:你在店铺里增加了一系列服务承诺：24小时内发货、七天无理由退换、终身质保、在线技术支持。}
{narration:这些在今天看来是标配的服务，在2003年的淘宝上简直是降维打击。}
{narration:你还主动给每个买家发一条短信，确认收货地址，提醒发货时间。买家收到货后，你还会打电话回访，询问使用体验。}
{dialogue|买家:老板，你是第一个打电话问我用得好不好的卖家。冲你这态度，我以后买数码产品就找你了。}
{narration:口碑效应开始显现。你的店铺评分远高于同行，老客户带新客户，订单量稳步增长。}
{time:2004年}
{narration:你的店铺月销售额稳定在十万以上，净利润超过三万。在当时的淘宝上，你已经算是中腰部卖家了。}
{system|系统:服务差异化策略成功！建立了良好的店铺口碑。}
{narration:但你心里清楚，光靠服务还不够。你需要找到更便宜更稳定的货源，才能在规模扩大的同时保持利润。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 150000;
      state.stats.reputation += 3;
      state.stats.charisma += 2;
    },
    choices: [
      { text: "去深圳找一手货源", next: "00s_ecom_sourcing", effects: { boldness: 1 } },
      { text: "扩大品类，寻找新增长点", next: "00s_ecom_niche", effects: { intelligence: 1 } },
      { text: "搭建小型团队，准备扩张", next: "00s_ecom_team", effects: { funds: -10000 } }
    ]
  },

  "00s_ecom_niche": {
    chapter: "第二章 · 电商浪潮",
    title: "蓝海",
    text: `{narration:你决定换一个思路：不和大家在3C配件的红海里厮杀，去找一个竞争小但需求大的蓝海品类。}
{narration:你花了一周时间研究淘宝上各类目的销售数据和竞争情况。你发现了一个被忽视的市场--汽车用品。}
{thought:2003-2004年，中国汽车保有量正在爆发式增长。但汽车用品的线上销售还几乎是空白。}
{narration:你进了一批汽车香水、座垫、手机支架、车载充电器等用品，开了一家新店"车管家"。}
{narration:和3C配件不同，汽车用品的客单价更高、利润空间更大，而且竞争卖家极少。}
{time:2004年}
{narration:你的汽车用品店迅速成为该类目的TOP3卖家。月销售额突破二十万，净利润超过八万。}
{dialogue|你:蓝海策略成功了。但蓝海不会永远是蓝海，迟早会有人跟风进来。}
{thought:我需要在竞争者涌入之前，建立自己的壁垒。}
{narration:你开始思考如何建立护城河。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 200000;
      state.stats.intelligence += 2;
      engine.state.systemPoints += 100;
    },
    choices: [
      { text: "注册自有品牌，做品牌溢价", next: "00s_ecom_brand_prep", effects: { intelligence: 1 } },
      { text: "深耕供应链，做价格壁垒", next: "00s_ecom_supply_prep", effects: { boldness: 1 } },
      { text: "多品类扩张，做综合店铺", next: "00s_ecom_expand_cat", effects: { charisma: 1 } }
    ]
  },

  "00s_ecom_team": {
    chapter: "第三章 · 电商扩张",
    title: "团队",
    text: `{narration:你决定雇人帮忙，把生意从一个人做变成团队做。}
{narration:你在网上发了招聘帖，很快来了几个人应聘。你选了两个刚毕业的大学生，一个负责客服，一个负责打包发货。月薪800块。}
{narration:有了人手，你的精力可以解放出来，专注于选品和运营。但你很快发现，管理团队比一个人干活难多了。}
{dialogue|客服小刘:老板，有个买家非要退货，但商品已经拆封了，按规定不能退。}
{dialogue|你:他为什么要退？}
{dialogue|客服小刘:他说买错了型号。}
{dialogue|你:给他退。一个退货的损失是几十块，一个差评的损失是几千块。}
{narration:你花了很多时间培训客服，教他们如何与买家沟通、如何处理纠纷、如何引导好评。}
{time:2004年}
{narration:团队扩大到五人。你的店铺月销售额稳定在三十万以上，在淘宝3C配件类目排名前十。}
{narration:但规模的扩大也带来了新的挑战：库存管理混乱、发货偶尔出错、客服响应速度下降。}
{system|系统:团队扩张带来管理挑战。建议优化流程。}
{narration:你意识到，需要系统化的管理，而不能只靠人海战术。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 300000;
      state.stats.connections += 2;
      state.stats.charisma += 1;
    },
    choices: [
      { text: "引入ERP系统，数字化管理", next: "00s_ecom_efficiency", effects: { intelligence: 1 } },
      { text: "扩张品类，寻找新增长", next: "00s_ecom_niche", effects: { intelligence: 1 } },
      { text: "注册品牌，提升溢价", next: "00s_ecom_brand_prep", effects: { charisma: 1 } }
    ]
  },

  "00s_ecom_efficiency": {
    chapter: "第三章 · 电商扩张",
    title: "效率",
    text: `{narration:你决定引入系统化的管理工具，提升运营效率。}
{narration:2004年，市面上还没有成熟的电商ERP系统。你根据自己的经验，让学计算机的朋友帮你写了一套简单的库存管理和订单处理工具。}
{narration:这套工具虽然简陋，但效果立竿见影：库存准确率从70%提升到99%，发货错误率降到了几乎为零，客服响应时间从平均30分钟降到了5分钟。}
{dialogue|你:效率就是利润。每节省一分钟，就多服务一个客户。}
{time:2005年}
{narration:你的运营效率远超同行。当别人还在手工处理订单的时候，你已经实现了半自动化。}
{narration:你的店铺月销售额突破五十万，净利润超过十五万。你的团队虽然只有七个人，但效率堪比二十人的团队。}
{system|系统:数字化运营领先同行。效率优势转化为利润优势。}
{narration:你开始思考下一步：是继续优化运营效率，还是利用效率优势扩张规模？}`,
    onEnter: (state, engine) => {
      state.stats.funds = 500000;
      state.stats.intelligence += 2;
      engine.state.systemPoints += 100;
    },
    choices: [
      { text: "注册自有品牌，做品牌电商", next: "00s_ecom_brand_prep", effects: { intelligence: 1 } },
      { text: "扩张品类，做多店铺矩阵", next: "00s_ecom_expand_cat", effects: { boldness: 1 } },
      { text: "做供应链服务，给其他卖家供货", next: "00s_ecom_supply_prep", effects: { connections: 1 } }
    ]
  },

  "00s_ecom_quality": {
    chapter: "第三章 · 电商扩张",
    title: "品质",
    text: `{narration:你决定不盲目扩张规模，而是把精力放在保证产品质量和服务品质上。}
{narration:你对每一款产品都严格把关，亲自测试后才上架销售。你甚至飞到工厂，检查生产流程和品控标准。}
{dialogue|工厂老板:林老板，你是我见过最较真的买家。别人只问价格，你问的全是质量。}
{dialogue|你:因为我要对买家负责。一根劣质数据线可能烧坏一台手机，这个责任我担不起。}
{narration:你的较真换来了买家的信任。你的店铺好评率长期保持在99.8%以上，成为了淘宝3C配件类目的标杆。}
{time:2005年}
{narration:你的店铺虽然规模不是最大的，但利润率和复购率都是同类目第一。}
{narration:不少买家在评价里写道："这家店的东西贵一点，但质量靠谱，买得放心。"}
{system|系统:品质路线建立了良好的品牌形象。}
{narration:你的品质口碑开始吸引一些品牌的关注。有几家3C厂商找到你，希望你能做他们的线上代理商。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 400000;
      state.stats.reputation += 5;
    },
    choices: [
      { text: "接受品牌代理，扩张品类", next: "00s_ecom_brand_prep", effects: { connections: 1 } },
      { text: "自创品牌，做自己产品", next: "00s_ecom_brand_prep", effects: { intelligence: 1 } },
      { text: "继续做品质卖家", next: "00s_ending_quality_seller" }
    ]
  },

  "00s_ecom_brand_prep": {
    chapter: "第四章 · 品牌之路",
    title: "品牌之路",
    text: `{narration:你决定从"卖别人的货"升级为"卖自己的品牌"。}
{narration:你注册了一个品牌--"极物"，定位为高品质3C数码配件。}
{narration:你找到了一家愿意配合的工厂，按照你的设计要求生产产品。你的设计理念领先于时代：极简的包装、统一的视觉风格、注重开箱体验。}
{dialogue|工厂老板:林总，你这些要求会增加成本。包装就要多花两块钱。}
{dialogue|你:两块钱换来的是品牌辨识度。消费者看到这个包装就知道是"极物"，这比任何广告都值钱。}
{time:2006年}
{narration:"极物"品牌上线。你的产品价格比杂牌贵30%，但凭借出色的设计和品质，很快赢得了消费者的青睐。}
{narration:你的品牌产品在淘宝上做到了类目前三，月销售额突破一百万。}
{system|系统:自有品牌成功创立！从渠道商升级为品牌商。}
{narration:但品牌化也带来了新的挑战：山寨模仿者层出不穷，你的设计被抄袭，价格被压低。}
{narration:你面临一个选择：是打维权战，还是用持续创新甩开模仿者？}`,
    onEnter: (state, engine) => {
      state.stats.funds = 1000000;
      state.stats.reputation += 5;
      state.stats.intelligence += 2;
    },
    choices: [
      { text: "持续创新，快速迭代甩开模仿者", next: "00s_ecom_brand_innovate", effects: { intelligence: 1 } },
      { text: "打知识产权维权战", next: "00s_ecom_brand_ip", effects: { funds: -100000, reputation: 2 } },
      { text: "多平台布局，扩大品牌影响力", next: "00s_ecom_brand_platform", effects: { boldness: 1 } }
    ]
  },

  "00s_ecom_brand_innovate": {
    chapter: "第四章 · 品牌之路",
    title: "创新",
    text: `{narration:你决定用持续创新来甩开模仿者。}
{narration:你每个月都推出新品，从数据线扩展到充电器、手机壳、支架、蓝牙耳机等品类。每一款产品都在设计或功能上有独特之处。}
{narration:你甚至开始研究一些超前的概念--比如磁吸充电线、多合一扩展坞。这些产品在2006年还很超前，但你知道几年后会成为爆款。}
{time:2007年}
{narration:"极物"品牌已经覆盖了二十多个SKU，年销售额突破两千万。山寨者永远在模仿你的上一代产品，而你已经推出了下一代。}
{dialogue|你:创新是最好的防守。当他们抄到我的第一代产品时，我已经在做第三代了。}
{narration:你的品牌开始在线下渠道引起关注。一些数码连锁店主动联系你，希望进货销售。}
{thought:线上品牌走向线下，这是品牌成熟的必经之路。}
{system|系统:创新驱动策略成功！品牌建立了技术壁垒。}
{narration:你面临一个战略选择。}`,
    choices: [
      { text: "拓展线下渠道，做全渠道品牌", next: "00s_ecom_brand_offline", effects: { boldness: 1 } },
      { text: "专注线上，做到电商第一品牌", next: "00s_ending_brand_ecom", require: { intelligence: 9 } },
      { text: "融资扩张，打造品牌帝国", next: "00s_ecom_brand_funding", require: { charisma: 8 } }
    ]
  },

  "00s_ecom_brand_ip": {
    chapter: "第四章 · 品牌之路",
    title: "维权",
    text: `{narration:你决定拿起法律武器，维护品牌权益。}
{narration:你注册了商标、申请了外观设计专利，然后开始对山寨者发起维权。}
{narration:2006年的知识产权保护环境远不如今天完善。维权过程漫长而痛苦，你花了大量时间和金钱打官司。}
{dialogue|律师:林总，告一个山寨者可能要花几万块律师费，但赔偿可能只有几千块。从经济角度来说不划算。}
{dialogue|你:不是为了钱，是为了立规矩。让所有人知道，"极物"的品牌不是随便可以蹭的。}
{narration:你的维权行动虽然成本高昂，但在行业内树立了标杆。一些山寨者开始避开你的产品，转而模仿其他没有维权意识的品牌。}
{time:2007年}
{narration:维权的效果逐渐显现。你的品牌在消费者心中建立了"正品"的形象，愿意为品牌溢价买单的用户越来越多。}
{system|系统:知识产权保护策略见效。品牌价值提升。}
{narration:你的品牌年销售额突破一千五百万。虽然规模不如不做维权的同行增长快，但品牌溢价和用户忠诚度远高于同行。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 800000;
      state.stats.reputation += 8;
    },
    choices: [
      { text: "拓展线下渠道", next: "00s_ecom_brand_offline", effects: { boldness: 1 } },
      { text: "专注线上品牌", next: "00s_ending_brand_ecom", require: { intelligence: 9 } },
      { text: "利用品牌影响力做生态", next: "00s_ending_brand_ecosystem", require: { charisma: 9, intelligence: 9 } }
    ]
  },

  "00s_ecom_brand_platform": {
    chapter: "第四章 · 品牌之路",
    title: "多平台",
    text: `{narration:你决定不把鸡蛋放在一个篮子里，同时在淘宝、京东、拍拍等多个平台开设品牌旗舰店。}
{narration:2006年京东开始拓展第三方平台业务，你是最早入驻的品牌之一。}
{dialogue|京东招商:林总，京东的用户更注重品质和服务，和你的品牌定位非常匹配。}
{narration:你的判断再次被验证。京东渠道的用户客单价更高、退货率更低，品牌溢价空间更大。}
{time:2007年}
{narration:你的品牌在多个平台都取得了成功。淘宝渠道占销售额的50%，京东占30%，其他渠道占20%。}
{narration:多平台布局分散了风险--当某个平台政策变化时，你不会受到致命打击。}
{system|系统:多平台布局成功！渠道多元化降低了平台依赖风险。}
{narration:你的品牌年销售额突破两千万，成为了3C配件领域的头部品牌。}
{narration:此时，你面临一个更大的机遇和挑战。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 1500000;
      state.stats.connections += 3;
    },
    choices: [
      { text: "拓展线下渠道", next: "00s_ecom_brand_offline", effects: { boldness: 1 } },
      { text: "融资扩张，打造品牌帝国", next: "00s_ecom_brand_funding", require: { charisma: 8 } },
      { text: "被大公司收购", next: "00s_ending_ecom_acquired", effects: { funds: 5000000 } }
    ]
  },

  "00s_ecom_brand_offline": {
    chapter: "第五章 · 品牌帝国",
    title: "线下",
    text: `{narration:你决定把线上品牌拓展到线下渠道。}
{narration:你开始和数码连锁店、超市、手机专卖店谈合作。你的品牌产品凭借出色的设计和品质，很快进入了线下渠道。}
{narration:但线下渠道和线上完全不同。线下需要业务员跑市场、需要陈列展示、需要渠道维护。你的团队第一次面临线下运营的挑战。}
{dialogue|业务员:林总，线下渠道的利润空间比线上低太多了。经销商要抽30%的利润。}
{dialogue|你:线下不只是卖货，更是品牌展示。消费者在线下看到我们的产品，回去线上也会搜索购买。}
{time:2008年}
{narration:你的品牌产品进入了全国三百多家线下门店。线上线下双线发展，年销售额突破五千万。}
{narration:你的"极物"品牌成为了3C配件领域少有的线上线下通吃品牌。}
{system|系统:线下渠道拓展成功！品牌实现全渠道覆盖。}
{narration:你开始考虑更长远的发展。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 3000000;
      state.stats.reputation += 10;
      state.stats.connections += 5;
    },
    choices: [
      { text: "融资扩张，冲击上市", next: "00s_ecom_brand_funding", require: { charisma: 9 } },
      { text: "开自营品牌体验店", next: "00s_ending_new_retail", require: { boldness: 9, funds: 2000000 } },
      { text: "稳健发展，做百年品牌", next: "00s_ending_brand_ecom" }
    ]
  },

  "00s_ecom_brand_funding": {
    chapter: "第五章 · 品牌帝国",
    title: "融资",
    text: `{narration:你决定引入资本，加速品牌扩张。}
{narration:你的品牌在3C配件领域的成绩引起了投资人的关注。一家消费基金主动找上门来。}
{dialogue|投资人:林总，我们看好消费品牌的长期价值。你的"极物"品牌有很好的基础，如果注入资本，可以快速做大。}
{narration:经过谈判，你拿到了两千万人民币的投资，出让20%的股份。}
{time:2008-2010年}
{narration:有了资本加持，你加速了品牌扩张。你扩展了产品线，从3C配件延伸到智能家居、个人护理等品类。你还在全国开了二十家品牌体验店。}
{narration:到2010年，"极物"品牌年销售额突破一亿，成为了中国消费品牌的新星。}
{narration:你从一个月薪800的业务员，成长为身家过亿的品牌创始人。}
{system|系统:品牌融资成功！公司进入快速发展通道。}
{narration:你面临最终的抉择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 10000000;
      state.stats.reputation += 15;
      state.stats.connections += 8;
      engine.state.systemPoints += 300;
    },
    choices: [
      { text: "推动公司上市", next: "00s_ending_brand_empire", require: { intelligence: 10, charisma: 10 } },
      { text: "保持私有，稳健经营", next: "00s_ending_brand_steady" },
      { text: "出售公司，套现离场", next: "00s_ending_ecom_acquired", effects: { funds: 20000000 } }
    ]
  },

  "00s_ecom_supply_prep": {
    chapter: "第四章 · 供应链之路",
    title: "供应链",
    text: `{narration:你决定不碰品牌，而是做供应链--给其他电商卖家供货。}
{narration:你的逻辑很简单：卖货有天花板，但卖货的人永远需要货源。谁控制了供应链，谁就控制了电商的命脉。}
{narration:你在深圳华强北租了一个小仓库，开始做批发业务。你利用之前积累的工厂关系，拿到了低价货源，然后加价批发给淘宝上的小卖家。}
{time:2005-2006年}
{narration:你的批发业务迅速增长。从最初的几个客户，发展到服务上百个淘宝卖家。}
{narration:你不仅提供货源，还提供选品建议、物流代发、售后支持等增值服务。你的客户粘性极强--一旦用了你的供应链服务，就很难换掉。}
{system|系统:供应链业务模式跑通！从卖家升级为卖家服务商。}
{narration:但你也面临新的挑战：库存积压风险、资金周转压力、客户违约风险。}
{narration:你需要决定如何管理这些风险，同时扩大规模。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 800000;
      state.stats.connections += 5;
      state.stats.intelligence += 1;
    },
    choices: [
      { text: "建仓储中心，做专业供应链", next: "00s_ecom_supply_warehouse", effects: { funds: -300000, boldness: 1 } },
      { text: "做代发服务，轻资产运营", next: "00s_ecom_supply_dropship", effects: { intelligence: 1 } },
      { text: "深耕工厂关系，做独家货源", next: "00s_ecom_supply_factory", effects: { connections: 1 } }
    ]
  },

  "00s_ecom_supply_warehouse": {
    chapter: "第五章 · 供应链帝国",
    title: "仓储",
    text: `{narration:你决定投入资金建仓储中心，做专业的供应链服务商。}
{narration:你在深圳租了一个五百平米的仓库，引进了简易的货架和分拣系统。你雇了十个人负责仓储和发货。}
{narration:专业的仓储让你的代发效率大幅提升。客户下单后，你可以在两小时内完成拣货、打包、发货。}
{dialogue|客户:林老板，你的发货速度太快了。我的买家还以为是我自己发的货呢。}
{narration:你的仓储能力成为了核心竞争力。越来越多的卖家选择你的供应链服务。}
{time:2007年}
{narration:你的仓库从五百平米扩展到两千平米，服务的卖家超过五百个，月发货量超过十万单。}
{system|系统:仓储供应链模式成功！规模效应显现。}
{narration:你的年营收突破两千万，净利润超过五百万。你从一个小卖家，变成了电商背后的"隐形冠军"。}
{narration:但规模的扩大也带来了管理挑战。你开始考虑引入信息化系统。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 2000000;
      state.stats.connections += 5;
    },
    choices: [
      { text: "引入WMS系统，数字化仓储", next: "00s_ecom_supply_digital", effects: { intelligence: 1 } },
      { text: "扩展到其他城市建仓", next: "00s_ecom_supply_multi_city", effects: { boldness: 1 } },
      { text: "做自有品牌，向上游延伸", next: "00s_ecom_brand_prep", effects: { intelligence: 1 } }
    ]
  },

  "00s_ecom_supply_dropship": {
    chapter: "第五章 · 供应链帝国",
    title: "代发",
    text: `{narration:你决定走轻资产路线，做一件代发服务。}
{narration:你不囤货，而是和工厂直接对接。卖家下单后，你通知工厂直接发货到买家地址。你赚取中间的差价。}
{narration:这个模式的优点是资金压力小、库存风险低。缺点是对工厂的掌控力弱，品质和发货速度难以保证。}
{dialogue|你:我需要找到一种平衡--既不囤太多货，又能保证品质和速度。}
{narration:你设计了一套"虚拟库存"系统：工厂把库存数据同步给你，你实时掌握每个SKU的库存情况。卖家下单时，系统自动匹配最近的工厂发货。}
{time:2007年}
{narration:你的代发业务覆盖了深圳、东莞、义乌三个产业带，服务的卖家超过三百个。}
{narration:你的年营收突破一千万，净利润超过三百万。虽然规模不如建仓储的同行，但你的资金效率极高--用很少的资金撬动了很大的业务。}
{system|系统:轻资产供应链模式成功！资金效率领先行业。}
{narration:你开始思考下一步。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 1500000;
      state.stats.intelligence += 2;
    },
    choices: [
      { text: "建仓储，做重资产供应链", next: "00s_ecom_supply_warehouse", effects: { boldness: 1 } },
      { text: "开发供应链SaaS系统", next: "00s_ending_supply_saaS", require: { intelligence: 10 } },
      { text: "做自有品牌", next: "00s_ecom_brand_prep", effects: { intelligence: 1 } }
    ]
  },

  "00s_ecom_supply_factory": {
    chapter: "第五章 · 供应链帝国",
    title: "工厂",
    text: `{narration:你决定深耕工厂关系，获取独家货源。}
{narration:你花大量时间走访工厂，和工厂老板建立深厚的个人关系。你不仅帮工厂找销路，还帮他们优化产品、改进工艺。}
{dialogue|工厂老板:林总，你是唯一一个真正懂我们工厂的电商人。别人只压价格，你帮我们提升品质。}
{narration:你的真诚换来了工厂的信任。几家核心工厂同意给你独家货源和最优价格。}
{narration:有了独家货源，你的供应链竞争力大幅提升。其他卖家想拿同样的货，只能通过你。}
{time:2007年}
{narration:你控制了十几个核心SKU的独家货源，成为了这些品类的事实垄断者。}
{system|系统:独家供应链策略成功！建立了货源壁垒。}
{narration:你的年营收突破一千五百万，净利润超过五百万。利润率远高于同行。}
{narration:但独家货源也带来了风险--如果工厂翻脸或倒闭，你的供应链就会断裂。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 1800000;
      state.stats.connections += 8;
    },
    choices: [
      { text: "收购工厂，彻底掌控供应链", next: "00s_ecom_supply_acquire", require: { funds: 1000000, boldness: 8 } },
      { text: "建仓储，做全链条服务", next: "00s_ecom_supply_warehouse", effects: { boldness: 1 } },
      { text: "做自有品牌", next: "00s_ecom_brand_prep", effects: { intelligence: 1 } }
    ]
  },

  "00s_ecom_supply_digital": {
    chapter: "第六章 · 供应链帝国",
    title: "数字化",
    text: `{narration:你决定引入专业的WMS（仓储管理系统），把供应链业务数字化。}
{narration:你花了五十万定制开发了一套WMS系统，覆盖了入库、盘点、拣货、打包、发货、售后全流程。}
{narration:系统上线后，仓库效率提升了三倍。以前十个人干的活，现在四个人就能搞定。错误率也从千分之五降到了万分之一。}
{dialogue|你:数字化不是成本，是投资。每一分花在系统上的钱，都会以效率提升的形式回报。}
{time:2008-2009年}
{narration:你的数字化供应链成为了行业标杆。很多卖家慕名而来，专程参观你的仓库。}
{narration:你甚至开始把WMS系统开放给其他仓储服务商使用，收取软件服务费。}
{thought:供应链+软件服务，这是"aws for 电商"的模式。}
{system|系统:数字化供应链模式跑通！从卖货升级为卖服务。}
{narration:到2009年，你的供应链+软件服务年营收突破三千万。你成为了电商基础设施的提供者。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 5000000;
      state.stats.intelligence += 3;
      state.stats.reputation += 5;
    },
    choices: [
      { text: "把SaaS独立出来，做科技公司", next: "00s_ending_supply_saaS", require: { intelligence: 10 } },
      { text: "供应链+SaaS双轮驱动", next: "00s_ending_supply_king" },
      { text: "融资扩张，做全国仓储网络", next: "00s_ecom_supply_multi_city", effects: { boldness: 1 } }
    ]
  },

  "00s_ecom_supply_multi_city": {
    chapter: "第六章 · 供应链帝国",
    title: "全国网络",
    text: `{narration:你决定在深圳之外的城市建仓，打造全国仓储网络。}
{narration:你在义乌、广州、成都各建了一个仓库，覆盖华东、华南、西南三大区域。}
{narration:全国布仓让你能够实现"就近发货"，大幅缩短了物流时间。买家从下单到收货的时间从平均四天缩短到两天。}
{time:2008-2010年}
{narration:你的全国仓储网络成为了核心竞争力。服务的卖家超过两千个，月发货量超过五十万单。}
{narration:你的公司从一个小仓库，发展成了全国性的电商供应链企业。年营收突破五千万。}
{system|系统:全国仓储网络建成！规模效应全面显现。}
{narration:你的成功引起了资本的注意。多家基金找你谈投资。}
{narration:你面临一个关键决策。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 5000000;
      state.stats.connections += 10;
      state.stats.reputation += 8;
    },
    choices: [
      { text: "融资扩张，冲击上市", next: "00s_ending_supply_king", require: { charisma: 9 } },
      { text: "被物流巨头收购", next: "00s_ending_supply_acquired", effects: { funds: 10000000 } },
      { text: "保持独立，稳健经营", next: "00s_ending_supply_steady" }
    ]
  },

  "00s_ecom_supply_acquire": {
    chapter: "第六章 · 供应链帝国",
    title: "收购工厂",
    text: `{narration:你决定收购一家核心合作工厂，彻底掌控供应链上游。}
{narration:你花了一百万收购了一家小型注塑工厂。这家工厂虽然规模不大，但设备齐全、工人熟练，是你最重要的货源之一。}
{dialogue|工厂老师傅:林老板，你是做电商的，懂工厂吗？}
{dialogue|你:我不懂工厂，但我懂市场。我告诉你做什么、做多少，你负责怎么做好。}
{narration:你把工厂改造成了"专属生产基地"，只为你自己的供应链生产。你引入了现代化的品控流程和生产管理，产品质量大幅提升。}
{time:2008-2009年}
{narration:有了自己的工厂，你的供应链竞争力更上一层楼。你不仅能控制成本和品质，还能根据市场需求快速开发新品。}
{narration:你的供应链+工厂模式年营收突破两千万，净利润超过六百万。}
{system|系统:供应链纵向整合成功！从贸易商升级为制造商。}
{narration:你开始考虑下一步。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 2000000;
      state.stats.connections += 3;
      state.stats.boldness += 2;
    },
    choices: [
      { text: "做自有品牌，打通全链条", next: "00s_ecom_brand_prep", effects: { intelligence: 1 } },
      { text: "继续扩大供应链规模", next: "00s_ecom_supply_multi_city", effects: { boldness: 1 } },
      { text: "稳健经营，做隐形冠军", next: "00s_ending_supply_king" }
    ]
  },

  "00s_ecom_expand_cat": {
    chapter: "第四章 · 品牌之路",
    title: "品类扩张",
    text: `{narration:你决定扩张品类，做多店铺矩阵。}
{narration:你在3C配件之外，又开了几家不同类目的店铺：家居用品、厨房小工具、个人护理。每家店都有专人负责运营。}
{narration:多店铺矩阵的好处是分散风险--某个类目的淡季可能是另一个类目的旺季。而且不同店铺之间可以交叉引流。}
{time:2006-2007年}
{narration:你的店铺矩阵发展顺利。五家店铺合计月销售额突破一百万，净利润超过二十万。}
{narration:但你也发现，多店铺管理消耗了大量精力。每家店都需要选品、运营、客服，团队压力很大。}
{dialogue|运营:老板，五个店我都管不过来了，每个店都做不到最优。}
{thought:也许应该聚焦，而不是分散。}
{system|系统:多店铺矩阵模式运转中。规模增长但效率下降。}
{narration:你面临一个选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 800000;
      state.stats.charisma += 1;
    },
    choices: [
      { text: "砍掉表现差的店，聚焦头部", next: "00s_ecom_brand_prep", effects: { intelligence: 1 } },
      { text: "引入管理系统，提升多店效率", next: "00s_ecom_efficiency", effects: { intelligence: 1 } },
      { text: "做供应链，服务其他卖家", next: "00s_ecom_supply_prep", effects: { connections: 1 } }
    ]
  },


  // ============================================================
  //  房地产线扩展 - 从 00s_realestate_1 起注入新剧情
  // ============================================================

  "00s_realestate_1": {
    chapter: "第二章 · 地产黄金十年",
    title: "入市",
    text: `{narration:2000年，住房商品化改革全面推开。东海市的商品房均价还在两千八一平米。}
{narration:你花了三天时间，骑着自行车把东海市的新楼盘跑了个遍。你发现大多数人还没有"买房投资"的概念--房子是用来住的，不是用来炒的。}
{thought:但我知道，未来十五年，中国房价会经历人类历史上最大的一轮上涨。现在不入场，就是错过了最大的财富列车。}
{narration:你盘算了一下手里的钱。林远的积蓄加上借的钱，凑了十五万。}
{narration:十五万在2000年可以做什么？全款买一套五十平的小户型，或者按揭买两套八十平的中户型。}
{dialogue|你:按揭。用银行的钱赚钱，这才是杠杆的力量。}
{system|系统:房地产投资启动。当前资金15万元。}
{narration:你在市中心选了两套八十平的期房，首付各七万五，贷款二十年。月供加起来一千二，而你的月薪只有八百。}
{dialogue|同事:林远，你疯了？月供比你工资还高，你吃什么？}
{dialogue|你:我有副业。而且，一年后这两套房的租金就能覆盖月供了。}
{narration:你当然不会告诉他，一年后这两套房的价值会翻倍。}
{time:2001年}
{narration:房子交付了。你简单装修后出租，两套房的月租金加起来一千五，刚好覆盖月供还有盈余。}
{narration:但你也发现，做房东并不轻松--租客拖欠房租、房屋维修、物业纠纷……各种琐事让你疲于奔命。}
{thought:投资容易，管理难。我需要找到更高效的方式。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 50000;
      engine.state.systemPoints += 100;
      state.stats.boldness += 2;
    },
    choices: [
      { text: "自己管理，省成本", next: "00s_re_manage", effects: { intelligence: 1 } },
      { text: "委托中介管理，省精力", next: "00s_re_agent", effects: { funds: -200, charisma: 1 } },
      { text: "卖掉一套，减轻压力", next: "00s_re_flip_first", effects: { funds: 100000, boldness: -1 } }
    ]
  },

  "00s_re_manage": {
    chapter: "第二章 · 地产黄金十年",
    title: "房东",
    text: `{narration:你决定自己管理两套出租房。}
{narration:你学会了修水管、换灯泡、通下水道。你和租客打交道，学会了如何筛选靠谱的租客、如何制定合理的租金、如何处理纠纷。}
{dialogue|租客:林老板，马桶又堵了，能来修一下吗？}
{dialogue|你:行，我下午过来。}
{thought:堂堂穿越者，沦落到修马桶……但这都是过程。}
{time:2002-2003年}
{narration:非典爆发，房地产市场短暂遇冷。但你反而看到了机会--房价暂时下跌，正是加仓的好时机。}
{narration:你利用这两年的租金积累，加上又借了一些钱，在房价低谷时又买入了第三套房。}
{system|系统:利用市场低谷加仓。持房数量3套。}
{narration:非典过后，房地产市场报复性反弹。你的三套房价值开始飙升。}
{time:2004年}
{narration:东海市房价已经涨到了四千五一平米。你的三套房总价值超过一百万。你投入的十五万，已经变成了百万资产。}
{narration:你开始思考下一步：是继续持有等升值，还是卖掉套现做更大的事？}`,
    onEnter: (state, engine) => {
      state.stats.funds = 100000;
      state.stats.intelligence += 1;
    },
    choices: [
      { text: "继续持有，等升值", next: "00s_re_hold", effects: { intelligence: 1 } },
      { text: "卖掉一套套现，加杠杆买更多", next: "00s_re_leverage", require: { boldness: 8 } },
      { text: "卖掉所有房，转投其他领域", next: "00s_re_exit", effects: { funds: 1000000 } }
    ]
  },

  "00s_re_agent": {
    chapter: "第二章 · 地产黄金十年",
    title: "委托",
    text: `{narration:你决定委托房屋中介管理出租事宜，自己专注于更重要的事。}
{narration:你选了一家靠谱的中介公司，签了托管协议。中介负责找租客、收租金、处理维修，你每个月支付管理费。}
{dialogue|中介:林先生，您放心交给我们。找租客、收租金、维修，我们全包了。}
{narration:有了中介打理，你的精力解放了出来。你开始研究东海市的城市规划和房地产政策，寻找下一个投资机会。}
{time:2002-2003年}
{narration:非典期间，你注意到政府出台了一系列刺激房地产的政策--降低首付比例、减免契税、放松信贷。}
{thought:政策底就是市场底。这是加仓的信号。}
{narration:你利用政策红利，以更低的首付比例又买入了第三套房。}
{system|系统:利用政策窗口加仓。持房数量3套。}
{narration:非典过后，房价报复性上涨。你的投资组合价值飙升。}
{time:2004年}
{narration:你的三套房总价值超过一百二十万。你开始思考如何进一步扩大投资规模。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 120000;
      state.stats.connections += 3;
    },
    choices: [
      { text: "继续持有，等升值", next: "00s_re_hold", effects: { intelligence: 1 } },
      { text: "加杠杆，买更多房", next: "00s_re_leverage", require: { boldness: 8 } },
      { text: "研究城市规划，买潜力地段", next: "00s_re_research", effects: { intelligence: 2 } }
    ]
  },

  "00s_re_flip_first": {
    chapter: "第二章 · 地产黄金十年",
    title: "套现",
    text: `{narration:你决定卖掉一套房套现，减轻压力。}
{narration:2001年的东海市二手房市场还不成熟，你费了不少劲才找到买家。最终以二十八万的价格卖出，净赚十三万。}
{narration:手里有了现金，你感觉踏实了许多。但你心里清楚，卖掉的那套房几年后会值上百万。}
{thought:短线套现虽然安全，但错过了最大的涨幅。不过现在手里有现金，可以做更多操作。}
{narration:你用套现的钱，加上剩余一套房的租金收入，开始寻找新的投资机会。}
{time:2003年}
{narration:非典爆发，房价短暂下跌。你手里有现金，正好抄底。}
{narration:你在房价低谷时，以低价买入了三套小户型。加上原来持有的一套，你手里有四套房。}
{system|系统:利用市场波动低买高卖。持房数量4套。}
{narration:非典过后房价飙升，你的四套房价值飞速增长。}
{time:2004年}
{narration:你的房产组合总价值超过一百五十万。你从最初的十五万，做到了百万资产。}
{narration:你开始思考下一步。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 150000;
      state.stats.boldness += 1;
    },
    choices: [
      { text: "继续持有，等升值", next: "00s_re_hold", effects: { intelligence: 1 } },
      { text: "加杠杆，买更多房", next: "00s_re_leverage", require: { boldness: 8 } },
      { text: "研究城市规划，买潜力地段", next: "00s_re_research", effects: { intelligence: 2 } }
    ]
  },

  "00s_re_research": {
    chapter: "第三章 · 地产黄金十年",
    title: "城市规划",
    text: `{narration:你决定深入研究城市规划，寻找被低估的潜力地段。}
{narration:你跑规划局、查政府文件、和拆迁办的人聊天。你画了一张东海市的规划地图，标注了未来五年的地铁线路、商业中心、学校、医院的位置。}
{thought:买房最重要的三件事：地段、地段、地段。而好地段在被规划覆盖之前，就是最便宜的时候。}
{narration:你发现城东的一片农田被规划为未来的高新技术开发区。现在那里的地价几乎为零，但五年后会成为东海市最热门的地段。}
{dialogue|你:我要在城东买地。}
{dialogue|中介:林先生，城东那片地方荒得连路都没有，谁会去那里买房？}
{dialogue|你:信我，五年后那里就是东海市的浦东。}
{narration:你用手里所有的钱，加上银行贷款，在城东买了几块地皮和几套老房子。}
{time:2005-2007年}
{narration:你的判断被完美验证。城东高新技术开发区落地，地铁开通，商业中心建成。你买的地皮和房子价值翻了十倍。}
{system|系统:城市规划投资大获成功！资产价值翻了十倍。}
{narration:你的总资产从一百多万暴涨到一千多万。你从一个普通的房产投资者，变成了真正的地产赢家。}
{narration:你面临一个关键的战略选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 1500000;
      state.stats.intelligence += 3;
      state.stats.connections += 3;
      engine.state.systemPoints += 200;
    },
    choices: [
      { text: "继续炒房，加杠杆到极致", next: "00s_re_leverage", require: { boldness: 9 } },
      { text: "拍地做开发商", next: "00s_re_develop_prep", require: { boldness: 9, funds: 800000 } },
      { text: "买商铺，做商业地产", next: "00s_re_commercial", require: { intelligence: 8 } },
      { text: "套现离场，转投互联网", next: "00s_internet_1", effects: { funds: 2000000 } }
    ]
  },

  "00s_re_hold": {
    chapter: "第三章 · 地产黄金十年",
    title: "持有",
    text: `{narration:你决定继续持有房产，等待升值。}
{time:2005-2007年}
{narration:这是中国房价涨得最猛的几年。东海市的房价从四千多一路飙升到一万多。你的房产组合价值翻了三四倍。}
{narration:你每天看房产新闻，看着自己的资产不断膨胀，心情既兴奋又忐忑。}
{dialogue|你:房价不可能一直涨……但我知道，2010年之前都还有空间。}
{narration:你的耐心得到了丰厚回报。到2007年底，你的房产组合总价值超过五百万。}
{thought:从十五万到五百万，这就是杠杆和时间的力量。}
{system|系统:长期持有策略获得丰厚回报。资产增值超过30倍。}
{narration:但2008年金融危机来了。房地产市场突然遇冷，成交量暴跌，房价开始松动。}
{dialogue|中介:林先生，现在市场不好，要不要先卖几套避险？}
{narration:你知道，2008年的下跌是暂时的。四万亿刺激计划会让房价在2009年报复性反弹。}
{thought:别人恐惧我贪婪。这是加仓的最佳时机。}
{narration:你面临一个选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 500000;
      state.stats.intelligence += 2;
    },
    choices: [
      { text: "逆势加仓，抄底买房", next: "00s_re_crisis_buy", require: { boldness: 9 }, effects: { funds: -300000 } },
      { text: "按兵不动，等危机过去", next: "00s_re_wait_crisis", effects: { intelligence: 1 } },
      { text: "卖掉部分房产，锁定利润", next: "00s_re_take_profit", effects: { funds: 1000000 } }
    ]
  },

  "00s_re_leverage": {
    chapter: "第三章 · 地产黄金十年",
    title: "杠杆",
    text: `{narration:你决定加大杠杆，用银行的钱买更多的房。}
{narration:你把已有的房产抵押贷款，套出现金再买房。然后再把新买的房抵押，再贷款买房。}
{dialogue|银行经理:林先生，您的负债率已经很高了，再贷款风险很大。}
{dialogue|你:放心，房价每年涨20%以上，我的资产增速远超负债增速。}
{narration:你像一个走钢丝的人，在杠杆的钢丝上越走越远。}
{time:2005-2007年}
{narration:房价飙升让你的赌注获得了巨大回报。你的房产组合从四套扩展到十二套，总价值超过两千万。}
{narration:但你的负债也达到了一千多万。每个月的月供超过三万，靠租金只能覆盖一半。}
{thought:只要房价继续涨，这些都不是问题。但如果房价跌……}
{narration:你心里隐隐不安，但贪婪战胜了恐惧。}
{time:2008年}
{narration:金融危机爆发。房地产市场急剧降温，成交量暴跌。你的房产市值在三个月内缩水了30%。}
{narration:银行开始收紧信贷，要求你补充抵押物。你的资金链开始紧张。}
{system|系统:⚠️ 高杠杆风险爆发！资金链面临断裂危险。}
{narration:你站在悬崖边上。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 2000000;
      state.stats.boldness += 3;
      state.stats.reputation += 5;
    },
    choices: [
      { text: "咬牙撑住，等四万亿救市", next: "00s_re_crisis_hold", require: { boldness: 10 } },
      { text: "紧急卖房，降低杠杆", next: "00s_re_crisis_sell", effects: { funds: -500000 } },
      { text: "借高利贷周转", next: "00s_re_loan_shark", effects: { boldness: 1 } }
    ]
  },

  "00s_re_crisis_buy": {
    chapter: "第四章 · 危机与机遇",
    title: "抄底",
    text: `{narration:你决定逆势加仓，在金融危机中抄底。}
{narration:2008年底，东海市的房价比峰值下跌了约20%。很多人恐慌性抛售，你却在捡漏。}
{dialogue|卖家:林先生，我这套房峰値时值一百二十万，现在八十万就卖。现金交易，明天过户。}
{dialogue|你:成交。}
{narration:你在低谷期以低价买入了好几套优质房产。你的现金几乎全部投入了抄底。}
{time:2009年}
{narration:四万亿刺激计划出台，房地产市场报复性反弹。房价在半年内恢复了跌幅，并继续创新高。}
{narration:你抄底买入的房产，在一年内价值翻了50%以上。你的总资产突破了八百万。}
{system|系统:危机中的抄底大获成功！资产实现跨越式增长。}
{narration:你从危机中不仅没有受损，反而变得更加强大。这让你对自己的判断力更加自信。}
{narration:你开始思考更长远的战略。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 800000;
      state.stats.boldness += 2;
      state.stats.intelligence += 2;
      engine.state.systemPoints += 200;
    },
    choices: [
      { text: "继续炒房，到2010年清仓", next: "00s_ending_property_flipper", require: { boldness: 8 } },
      { text: "转型做开发商", next: "00s_re_develop_prep", require: { boldness: 9, funds: 800000 } },
      { text: "买商铺做商业地产", next: "00s_re_commercial", require: { intelligence: 8 } }
    ]
  },

  "00s_re_wait_crisis": {
    chapter: "第四章 · 危机与机遇",
    title: "等待",
    text: `{narration:你决定按兵不动，等待危机过去。}
{narration:你不再买入新的房产，也不卖出已有的房产。你把精力放在了优化租金收入上，确保现金流能够覆盖月供。}
{time:2008-2009年}
{narration:你的策略被验证是正确的。虽然房价暂时下跌，但你的租金收入没有受到太大影响。}
{narration:2009年四万亿刺激计划出台后，房价报复性反弹，你的资产很快恢复了价值并继续增长。}
{system|系统:稳健策略度过了危机。资产未受损失。}
{narration:到2010年，你的房产组合总价值超过六百万。虽然没有抄底那么暴利，但你睡得很安稳。}
{narration:你开始思考下一步。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 600000;
      state.stats.intelligence += 1;
    },
    choices: [
      { text: "继续持有到2010年", next: "00s_ending_property_flipper" },
      { text: "转型做开发商", next: "00s_re_develop_prep", require: { boldness: 9, funds: 800000 } },
      { text: "卖房套现，转投互联网", next: "00s_internet_1", effects: { funds: 1000000 } }
    ]
  },

  "00s_re_take_profit": {
    chapter: "第四章 · 危机与机遇",
    title: "落袋为安",
    text: `{narration:你决定卖掉部分房产，锁定利润。}
{narration:你在2008年初房价还在高位时，卖掉了三套房产，套现了近三百万。}
{dialogue|朋友:林远，你疯了吗？房价还在涨，你卖了干嘛？}
{dialogue|你:涨了这么多了，该歇歇了。落袋为安比纸面富贵踏实。}
{narration:你的套现时机恰到好处。几个月后金融危机爆发，房价暴跌。}
{thought:手里有现金，危机就是机遇。}
{narration:2009年房价低谷时，你用套现的钱抄底买入了更好的房产。}
{time:2010年}
{narration:你的精准操作让总资产突破了一千万。从最初的十五万到千万资产，你用了十年。}
{system|系统:精准的高抛低吸策略大获成功！资产突破千万。}
{narration:你面临最终的抉择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 1000000;
      state.stats.intelligence += 2;
      state.stats.reputation += 3;
    },
    choices: [
      { text: "转型做开发商", next: "00s_re_develop_prep", require: { boldness: 9, funds: 800000 } },
      { text: "买商铺做商业地产", next: "00s_re_commercial", require: { intelligence: 8 } },
      { text: "套现离场，做投资人", next: "00s_ending_realestate_retire", effects: { funds: 5000000 } }
    ]
  },

  "00s_re_crisis_hold": {
    chapter: "第四章 · 危机与机遇",
    title: "硬扛",
    text: `{narration:你决定咬牙撑住，等待政府救市。}
{narration:这是你人生中最煎熬的几个月。每天看着房价下跌，银行的催款电话一个接一个。你的负债率已经超过了70%。}
{dialogue|银行经理:林先生，如果一个月内不能补充抵押物，我们可能要处置您的房产。}
{narration:你四处借钱，东拼西凑，好不容易撑过了最艰难的两个月。}
{time:2009年初}
{narration:四万亿刺激计划出台，银行信贷全面放松。你的压力瞬间减轻。}
{narration:房价报复性反弹，半年内就恢复了跌幅并创新高。你的资产不仅回来了，还创了新高。}
{dialogue|你:撑过来了……终于撑过来了。}
{narration:你的总资产突破了三千万。但这次危机也给你上了深刻的一课：杠杆是双刃剑。}
{system|系统:危机中坚持到底，资产创新高。但高杠杆的教训刻骨铭心。}
{narration:你开始重新审视自己的投资策略。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 3000000;
      state.stats.boldness += 2;
      state.stats.reputation += 5;
      engine.state.systemPoints += 300;
    },
    choices: [
      { text: "降低杠杆，稳健发展", next: "00s_re_develop_prep", require: { boldness: 9, funds: 800000 } },
      { text: "趁高价清仓，落袋为安", next: "00s_ending_realestate_retire" },
      { text: "继续高杠杆操作", next: "00s_re_leverage_again", effects: { boldness: 1 } }
    ]
  },

  "00s_re_crisis_sell": {
    chapter: "第四章 · 危机与机遇",
    title: "断臂求生",
    text: `{narration:你决定紧急卖房，降低杠杆。}
{narration:在房价低谷期卖房是痛苦的--你不得不以低于买入价的价格卖出几套房产。每卖一套，都在割肉。}
{dialogue|中介:林先生，现在卖房真的亏太多了。要不再等等？}
{dialogue|你:不等了。再等下去，银行就要收我的房子了。亏点钱总比破产强。}
{narration:你卖掉了六套房产，偿还了大部分银行贷款。虽然亏了不少，但你保住了基本盘。}
{time:2009年}
{narration:四万亿刺激计划出台，房价报复性反弹。你看着曾经低价卖掉的房产价格翻倍，心里五味杂陈。}
{thought:如果当初扛住了……但没有如果。保命比赚钱重要。}
{system|系统:断臂求生保住了基本盘，但错过了反弹红利。}
{narration:你的剩余资产价值约五百万。虽然没有暴富，但你活了下来。}
{narration:你开始重新思考投资策略。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 500000;
      state.stats.boldness -= 1;
    },
    choices: [
      { text: "稳健投资，不再加杠杆", next: "00s_ending_property_flipper" },
      { text: "转型做开发商，用经验赚钱", next: "00s_re_develop_prep", require: { boldness: 9, funds: 800000 } },
      { text: "退出房地产，转投互联网", next: "00s_internet_1", effects: { funds: 500000 } }
    ]
  },

  "00s_re_loan_shark": {
    chapter: "第四章 · 危机与机遇",
    title: "饮鸩止渴",
    text: `{narration:你做了一个疯狂的决定：借高利贷周转。}
{narration:银行不肯再贷款，你只能找民间借贷。月息三分，年化36%。你知道这是饮鸩止渴，但你已经没有别的选择了。}
{dialogue|放贷人:林老板，钱随时可以拿。但你得用房本做抵押。到时候还不上钱，房本可就是我的了。}
{narration:你借了两百万高利贷，填补了资金缺口。你赌的是房价会在几个月内反弹。}
{time:2009年}
{narration:四万亿刺激计划出台，房价果然反弹了。但高利贷的利息像滚雪球一样增长，你赚的房价涨幅大部分都被利息吃掉了。}
{dialogue|你:高利贷的利息太高了，我得尽快还清。}
{narration:你卖掉了两套房还清了高利贷。虽然保住了大部分资产，但这次经历让你心有余悸。}
{thought:再也不碰高利贷了。这是最危险的赌博。}
{system|系统:⚠️ 高利贷周转风险极高。虽然度过危机，但付出了沉重代价。}
{narration:你的剩余资产价值约八百万。你决定从此稳健经营。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 800000;
      state.stats.boldness -= 1;
      state.stats.reputation -= 2;
    },
    choices: [
      { text: "转型做开发商", next: "00s_re_develop_prep", require: { boldness: 9, funds: 800000 } },
      { text: "清仓离场，不再碰房地产", next: "00s_ending_realestate_retire" },
      { text: "稳健持有，等待升值", next: "00s_ending_property_flipper" }
    ]
  },

  "00s_re_leverage_again": {
    chapter: "第五章 · 地产帝国",
    title: "再赌一把",
    text: `{narration:危机过后，你没有吸取教训，反而变本加厉地加杠杆。}
{narration:2009年的房价反弹让你赚得盆满钵满，你觉得自己的判断永远是对的。}
{narration:你又开始疯狂抵押买房，杠杆率比危机前更高。}
{time:2010年}
{narration:你的房产组合扩展到二十多套，总市值超过五千万。但你的负债也超过了三千万。}
{dialogue|你:怕什么？房价只会涨不会跌。}
{thought:穿越者的自信让我忽视了风险……但这次也许真的不同。}
{narration:你站在了财富的巅峰，也站在了风险的边缘。}
{system|系统:⚠️ 极高杠杆率。任何市场波动都可能导致毁灭性后果。}
{narration:你面临最终的抉择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 5000000;
      state.stats.boldness += 2;
    },
    choices: [
      { text: "清仓离场，落袋为安", next: "00s_ending_realestate_tycoon", effects: { funds: 10000000 } },
      { text: "继续持有，赌房价永远涨", next: "00s_ending_realestate_gambler" },
      { text: "降低杠杆，转型开发商", next: "00s_re_develop_prep", require: { boldness: 9, funds: 800000 } }
    ]
  },

  "00s_re_develop_prep": {
    chapter: "第五章 · 地产帝国",
    title: "开发商之路",
    text: `{narration:你决定从炒房客升级为开发商。}
{narration:你成立了一家小型房地产开发公司。你利用自己对城市规划的深刻理解，在城东高新区拍下了一块住宅用地。}
{narration:你知道，做开发商和做炒房客完全不同。炒房只需要判断涨跌，做开发商需要管设计、管施工、管销售、管资金。}
{dialogue|你:我要做一个面向年轻家庭的精品社区。不是当时流行的大户型豪宅，而是高性价比的小户型。}
{narration:你的设计理念领先于时代。在大多数开发商还在做大户型的时候，你敏锐地捕捉到了年轻购房者的需求--总价低、设计好、配套全。}
{time:2008-2009年}
{narration:金融危机期间，你的项目施工受到了一定影响。但你利用低谷期压低了建材和施工成本。}
{narration:项目开盘时正值四万亿刺激后的市场反弹期，售楼处排起了长队。你的小户型社区因为精准的定位和出色的设计，开盘当天就卖出了70%。}
{system|系统:首个开发项目大获成功！从投资者升级为开发商。}
{narration:你的第一个项目净利润超过一千万。你从一个炒房客，正式成为了一名房地产开发商。}
{narration:你面临下一步的战略选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 3000000;
      state.stats.reputation += 8;
      state.stats.connections += 5;
      engine.state.systemPoints += 200;
    },
    choices: [
      { text: "继续拿地开发，做大规模", next: "00s_ending_realestate_empire", require: { boldness: 10, intelligence: 9 } },
      { text: "精耕细作，做精品开发商", next: "00s_ending_quality_developer" },
      { text: "多元化发展，进军商业地产", next: "00s_re_commercial", require: { intelligence: 9 } }
    ]
  },

  "00s_re_commercial": {
    chapter: "第五章 · 地产帝国",
    title: "商业地产",
    text: `{narration:你决定从住宅转向商业地产。}
{narration:你注意到，东海市的商业地产还处于早期阶段。购物中心、写字楼、商业街的发展空间巨大。}
{narration:你在城东高新区买了一栋小型商业楼，改造成了创意办公空间，出租给创业公司。}
{dialogue|你:住宅地产是赚差价，商业地产是赚租金。租金虽然慢，但更稳定。}
{time:2008-2010年}
{narration:你的创意办公空间受到了创业公司的欢迎。入驻率长期保持在90%以上。}
{narration:你陆续又收购了几栋商业楼，打造了一个小型商业地产组合。到2010年，你的商业地产年租金收入超过两百万。}
{system|系统:商业地产转型成功！从买卖差价升级为持续租金收入。}
{narration:你的资产组合总价值超过三千万，年现金流两百万以上。你从一个炒房客，变成了一个稳健的商业地产投资者。}
{narration:你面临最终的抉择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 2000000;
      state.stats.intelligence += 2;
      state.stats.connections += 5;
    },
    choices: [
      { text: "扩大商业地产规模", next: "00s_ending_commercial_realestate", require: { intelligence: 9 } },
      { text: "转型做商业地产开发商", next: "00s_ending_realestate_empire", require: { boldness: 10, intelligence: 9 } },
      { text: "稳健经营，做收租公", next: "00s_ending_realestate_retire" }
    ]
  },

  "00s_re_exit": {
    chapter: "第三章 · 地产黄金十年",
    title: "退出",
    text: `{narration:你决定卖掉所有房产，退出房地产市场。}
{narration:你以一百多万的价格卖掉了三套房，手里有了大笔现金。}
{dialogue|朋友:林远，房价还在涨，你现在卖是不是太早了？}
{dialogue|你:钱赚到一定程度就该换个赛道了。房地产赚的是时代的钱，但时代不会永远站在一边。}
{thought:虽然我知道房价还会涨几年，但我不想把所有筹码都压在一个篮子里。}
{narration:你手里有了一百多万现金，可以去做更大的事。}
{system|系统:退出房地产市场。持有大量现金，可以转向其他领域。}
{narration:你面临新的选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 1000000;
      state.stats.intelligence += 1;
    },
    choices: [
      { text: "转投互联网创业", next: "00s_internet_1", effects: { funds: 500000 } },
      { text: "做电商生意", next: "00s_ecom_1", effects: { funds: 500000 } },
      { text: "做天使投资人", next: "00s_ending_angel_investor", effects: { funds: 500000 } }
    ]
  },


  // ============================================================
  //  内容线扩展 - 从 00s_content_1 起注入新剧情
  // ============================================================

  "00s_content_1": {
    chapter: "第二章 · 内容为王",
    title: "键盘上的江湖",
    text: `{narration:你决定做内容创作。这是门槛最低、灵活性最高的创业方式--一台电脑、一根网线，就能开始。}
{narration:2003年的中国互联网，论坛文化正处鼎盛。天涯社区、猫扑、西祠胡同，这些BBS聚集了中国最活跃的网民。}
{narration:你在天涯论坛注册了账号，开始写帖子。}
{thought:写什么？这是关键。我不能写无病呻吟的东西，要写有信息量、有前瞻性、有传播力的内容。}
{narration:你选择了"互联网商业分析"这个方向。你用通俗易懂的语言，结合生动的案例，分析了中国互联网的格局和未来趋势。}
{narration:你的第一篇帖子标题是《马云、马化腾、李彦宏：谁会成为中国互联网的王者？》。在2003年，这三个人还远没有后来的地位，你的分析引发了热烈讨论。}
{system|系统:内容创作启动。当前平台：天涯论坛。}
{narration:帖子发出后，第一天只有几十个回复。你有些失望，但你知道，内容创作需要耐心。}
{time:一周后}
{narration:你的帖子被版主加精推荐，阅读量突破了十万。评论区里有人说："这个作者的分析太准了，简直是先知。"}
{narration:你趁热打铁，开始连载系列文章。每篇都聚焦一个互联网话题，深度分析、逻辑清晰、语言风趣。}
{time:2004年}
{narration:你成了天涯论坛的红人。每篇帖子都有数十万的阅读量，上千条回复。你开始接到媒体采访和商业合作的邀请。}
{narration:但你也意识到，论坛的天花板有限。你需要找到更大的舞台。}
{narration:你想到了几个方向：}`,
    choices: [
      { text: "做独立博客，打造个人品牌", next: "00s_content_blog_prep", effects: { charisma: 1 } },
      { text: "做垂直社区，聚集用户", next: "00s_content_community_prep", require: { intelligence: 8, charisma: 7 }, effects: { intelligence: 1 } },
      { text: "写网文小说，走IP路线", next: "00s_content_novel_prep", require: { intelligence: 8 }, effects: { intelligence: 1 } },
      { text: "做视频内容，抢占新媒体", next: "00s_content_video_prep", effects: { boldness: 1 } }
    ]
  },

  "00s_content_blog_prep": {
    chapter: "第三章 · 内容为王",
    title: "博客",
    text: `{narration:你决定做独立博客，打造个人品牌。}
{narration:2004年的博客还很少见。你用WordPress搭建了一个独立博客，取名为"远见"。}
{narration:你的博客内容涵盖科技评论、商业分析、互联网趋势预测。你的文章总是能提前指出未来的方向，让读者惊叹不已。}
{dialogue|读者留言:博主的分析太准了！你上次预测的社交网络爆发，现在真的应验了。}
{narration:但独立博客的流量增长很慢。没有平台的推荐，你只能靠自己一篇一篇地写，一个一个地积累读者。}
{time:2005年}
{narration:转机来了。新浪博客上线，邀请你入驻。你的博客流量在新浪平台的加持下暴涨。}
{dialogue|新浪编辑:林老师，您的文章质量非常高，我们想邀请您成为新浪博客的首批签约作者。}
{narration:你接受了邀请。新浪博客的流量让你的影响力指数级增长。}
{system|系统:个人品牌影响力快速扩大。粉丝数突破十万。}
{narration:但随着粉丝增长，你面临一个新的问题：如何变现？}`,
    choices: [
      { text: "接广告和商业合作", next: "00s_content_monetize", effects: { funds: 50000 } },
      { text: "做付费内容，知识付费", next: "00s_content_paid", require: { intelligence: 9 }, effects: { intelligence: 1 } },
      { text: "利用影响力创业", next: "00s_content_startup", require: { charisma: 9 }, effects: { boldness: 1 } }
    ]
  },

  "00s_content_monetize": {
    chapter: "第四章 · 变现之路",
    title: "广告",
    text: `{narration:你决定通过广告和商业合作变现。}
{narration:你的博客流量大了之后，自然有不少广告主找上门来。但你很挑剔--你只接和自己内容调性相符的广告，拒绝了一切垃圾广告。}
{dialogue|广告商:林老师，这条软文五千块，您只需要发一下就行。}
{dialogue|你:抱歉，这个产品我不了解，不能推荐给我的读者。我的信誉比五千块值钱。}
{narration:你的坚持换来了读者的信任。你的广告虽然不多，但每一条都被读者认真对待，转化率远高于同行。}
{time:2006-2007年}
{narration:你的年收入稳定在三十万以上。对于一个内容创作者来说，这已经是很不错的成绩了。}
{narration:但你知道，广告变现的天花板有限。你需要找到更有想象力的变现方式。}
{thought:2009年微博诞生，2010年微信诞生。新的平台意味着新的机会。}
{system|系统:广告变现模式稳定运行。年收入30万+。}
{narration:你面临一个关键选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 150000;
      state.stats.reputation += 5;
    },
    choices: [
      { text: "提前布局微博和微信", next: "00s_content_weibo", effects: { intelligence: 1 } },
      { text: "做付费内容，知识付费", next: "00s_content_paid", require: { intelligence: 9 } },
      { text: "利用影响力创业", next: "00s_content_startup", require: { charisma: 9 } }
    ]
  },

  "00s_content_paid": {
    chapter: "第四章 · 变现之路",
    title: "知识付费",
    text: `{narration:你决定做付费内容--在所有人都还在免费写博客的时候，你开始尝试知识付费。}
{narration:你把深度分析文章做成了付费专栏，每篇收费5元。你还在博客上开设了"互联网创业训练营"，收费99元/期。}
{dialogue|读者:博主，你的文章一直免费看，为什么突然收费了？}
{dialogue|你:免费的是浅层分析，付费的是深度内容。付费不是目的，是筛选--真正需要这些知识的人，不会在意99块钱。}
{narration:你的判断是对的。虽然有不少人抱怨，但付费用户的质量远高于免费用户。他们更认真地阅读、更积极地互动、更愿意分享。}
{time:2007-2008年}
{narration:你的付费专栏订阅人数突破一万，训练营开了十期，每期100人。你的年收入突破了五十万。}
{narration:更重要的是，付费用户形成了高质量社群，社群本身又产生了新的商业价值。}
{system|系统:知识付费模式跑通！年收入突破50万。}
{narration:你开始思考如何放大这个模式。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 300000;
      state.stats.intelligence += 2;
      state.stats.reputation += 5;
    },
    choices: [
      { text: "做付费社区，扩大规模", next: "00s_ending_paid_community", require: { intelligence: 8, charisma: 8 } },
      { text: "出书+线下演讲，做知识IP", next: "00s_ending_knowledge_ip", require: { charisma: 9 } },
      { text: "做知识付费平台", next: "00s_content_platform", require: { intelligence: 10, charisma: 9 } }
    ]
  },

  "00s_content_startup": {
    chapter: "第四章 · 变现之路",
    title: "创业",
    text: `{narration:你决定利用影响力创业。}
{narration:你的博客粉丝中不乏创业者和投资人。你利用这个网络，找到了一个创业方向--做一个互联网行业的信息聚合平台。}
{narration:你招了三个程序员，花了三个月做出了产品。你的博客粉丝成为了第一批种子用户。}
{dialogue|投资人:林总，你的个人影响力是最大的资产。我们愿意投你。}
{narration:你拿到了一百万天使投资。你的公司正式成立了。}
{time:2007-2008年}
{narration:你的信息聚合平台在行业内获得了不错的口碑。用户量稳步增长到十万。}
{narration:但你很快发现，做产品和做内容是两回事。你的内容能力很强，但产品能力不足。平台的功能和体验远远落后于竞争对手。}
{dialogue|程序员:林总，用户反馈说我们的产品太难用了。}
{thought:内容人的通病--会讲故事，但不会做产品。}
{narration:你面临一个艰难的选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 200000;
      state.stats.connections += 5;
      state.stats.reputation += 3;
    },
    choices: [
      { text: "找技术合伙人，补齐短板", next: "00s_content_tech_partner", require: { charisma: 9 } },
      { text: "放弃产品，回归内容", next: "00s_ending_media_pioneer", effects: { intelligence: 1 } },
      { text: "转型做媒体公司", next: "00s_content_media", effects: { boldness: 1 } }
    ]
  },

  "00s_content_tech_partner": {
    chapter: "第四章 · 变现之路",
    title: "合伙人",
    text: `{narration:你决定找一位技术合伙人来补齐产品短板。}
{narration:你在博客上发了一篇文章《寻找改变世界的技术合伙人》，引发了广泛关注。}
{narration:你从上百封简历中选出了一位叫陈浩的程序员。陈浩之前在一家互联网大厂工作，技术能力强，而且对你的内容理念非常认同。}
{dialogue|陈浩:林总，我看了你所有的文章。你对互联网的理解比大多数从业者都深。如果你能负责内容和运营，我负责技术和产品，我们一定能做出好东西。}
{narration:有了陈浩的加入，产品的体验迅速改善。你们重构了整个平台，从信息聚合升级为行业数据库+社区。}
{time:2009年}
{narration:你们的产品在互联网行业垂直领域做到了第一，用户量突破五十万。}
{narration:你们拿到了A轮融资五百万美元，公司估值两千万美元。}
{system|系统:内容+技术的组合模式成功！公司估值两千万美元。}
{narration:你从一个博客作者，变成了互联网公司的CEO。}
{narration:你面临下一步的选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 2000000;
      state.stats.connections += 5;
      state.stats.reputation += 10;
      engine.state.systemPoints += 200;
    },
    choices: [
      { text: "全力发展平台", next: "00s_ending_media_entrepreneur", require: { intelligence: 9, charisma: 9 } },
      { text: "同时做自媒体矩阵", next: "00s_ending_media_pioneer" },
      { text: "被大公司收购", next: "00s_ending_acquired_rich", effects: { funds: 5000000 } }
    ]
  },

  "00s_content_media": {
    chapter: "第四章 · 变现之路",
    title: "媒体公司",
    text: `{narration:你决定转型做媒体公司，而不是互联网产品公司。}
{narration:你意识到，你的核心能力是内容，不是产品。与其做一个半吊子的产品公司，不如做一个专业的内容公司。}
{narration:你开始组建内容团队，招募了一批优秀的写手和编辑。你们从一个博客扩展为一个小型媒体矩阵，覆盖科技、商业、互联网等多个垂直领域。}
{time:2008-2009年}
{narration:你的媒体矩阵在行业内建立了影响力。多个垂直领域的博客都做到了头部位置。}
{narration:你开始接到大品牌的广告合作和内容定制需求。年收入突破两百万。}
{system|系统:媒体矩阵模式成功！从个人创作者升级为媒体公司。}
{narration:你面临下一步的战略选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 500000;
      state.stats.reputation += 8;
      state.stats.connections += 3;
    },
    choices: [
      { text: "扩大媒体矩阵，做新媒体帝国", next: "00s_ending_media_entrepreneur", require: { intelligence: 9, charisma: 9 } },
      { text: "提前布局微博和微信", next: "00s_content_weibo", effects: { intelligence: 1 } },
      { text: "被大媒体集团收购", next: "00s_ending_acquired_rich", effects: { funds: 3000000 } }
    ]
  },

  "00s_content_weibo": {
    chapter: "第五章 · 新媒体时代",
    title: "微博",
    text: `{narration:你决定提前布局微博和微信。}
{narration:2009年微博内测时，你就通过人脉拿到了内测邀请码。你成为了微博上最早的一批科技大V。}
{narration:你的微博粉丝从零开始飞速增长。你的每一条微博都能引发大量转发和讨论。}
{time:2010年}
{narration:你的微博粉丝突破两百万。你成为了中国最具影响力的科技自媒体之一。}
{narration:同时，你也在微信上开设了公众号，把深度内容迁移到微信生态。}
{dialogue|你:微博做传播，微信做沉淀。两个平台互相补充。}
{narration:你的多平台布局让你的影响力达到了前所未有的高度。年收入突破三百万。}
{system|系统:多平台布局成功！影响力达到巅峰。}
{narration:你面临最终的抉择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 500000;
      state.stats.reputation += 15;
      state.stats.charisma += 3;
      engine.state.systemPoints += 200;
    },
    choices: [
      { text: "继续做大自媒体", next: "00s_ending_media_pioneer" },
      { text: "利用影响力创业", next: "00s_content_startup", require: { charisma: 9 } },
      { text: "做知识付费+社群", next: "00s_ending_knowledge_ip", require: { charisma: 9 } }
    ]
  },

  "00s_content_platform": {
    chapter: "第五章 · 新媒体时代",
    title: "知识平台",
    text: `{narration:你决定不只做自己的付费内容，而是做一个知识付费平台，让更多的创作者可以在上面变现。}
{narration:这个想法在2008年非常超前。当时还没有"知识付费"这个概念，但你看到了这个趋势。}
{dialogue|陈浩:林总，这个产品的技术难度不小。而且，我们有足够的内容创作者入驻吗？}
{dialogue|你:我有十万付费用户和百万粉丝。我可以用自己的影响力冷启动这个平台。}
{narration:你用半年时间做出了产品原型，然后利用自己的影响力邀请了一批优质创作者入驻。}
{time:2009-2010年}
{narration:你的知识付费平台在内容创作者圈子里引起了轰动。很多创作者第一次发现，原来知识可以直接变现。}
{narration:平台用户突破二十万，入驻创作者超过一千人，年交易额突破五百万。}
{system|系统:知识付费平台模式跑通！开创了一个新的赛道。}
{narration:你从一个内容创作者，变成了一个平台型公司的创始人。你不仅改变了自己的命运，也改变了无数创作者的命运。}
{narration:你面临最终的抉择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 2000000;
      state.stats.reputation += 15;
      state.stats.intelligence += 3;
      engine.state.systemPoints += 300;
    },
    choices: [
      { text: "融资扩张，做知识付费第一平台", next: "00s_ending_knowledge_platform", require: { intelligence: 10, charisma: 10 } },
      { text: "保持小而美，做精品平台", next: "00s_ending_knowledge_ip", require: { charisma: 9 } },
      { text: "被大公司收购", next: "00s_ending_acquired_rich", effects: { funds: 10000000 } }
    ]
  },

  "00s_content_community_prep": {
    chapter: "第三章 · 内容为王",
    title: "社区",
    text: `{narration:你决定做一个垂直社区，把你在天涯积累的读者聚集到自己的平台上。}
{narration:你选择了一个你非常了解的垂直领域--互联网创业。你建了一个论坛"创业邦"，让创业者们可以交流经验、分享资源、寻找合作伙伴。}
{narration:凭借着你个人的影响力和精准的社区运营，论坛很快就聚集了第一批种子用户。}
{time:2005年}
{narration:你的创业社区拥有五万注册用户，日均活跃用户超过五千。}
{narration:但社区运营比内容创作复杂得多。你需要处理垃圾信息、调节用户纠纷、维护社区氛围、策划社区活动。}
{dialogue:你一个人根本忙不过来。}
{thought:社区的核心不是内容，而是人和关系。我需要找到合适的社区运营人才。}
{narration:你面临一个选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 50000;
      state.stats.connections += 5;
      state.stats.reputation += 5;
    },
    choices: [
      { text: "招募社区运营团队", next: "00s_content_community_grow", effects: { funds: -20000, charisma: 1 } },
      { text: "自己做运营，慢慢来", next: "00s_content_community_solo", effects: { intelligence: 1 } },
      { text: "做线下活动，增强粘性", next: "00s_content_community_offline", effects: { boldness: 1 } }
    ]
  },

  "00s_content_community_grow": {
    chapter: "第四章 · 社区之路",
    title: "团队",
    text: `{narration:你招募了一个三人小团队：一个社区运营、一个内容编辑、一个技术开发。}
{narration:有了团队，社区的发展速度明显加快。你们策划了一系列社区活动--创业故事征集、在线问答、资源对接会。}
{time:2006年}
{narration:你的社区注册用户突破二十万，日均活跃用户超过两万。这里成了中国互联网创业者的"线上聚集地"。}
{narration:很多后来成为大佬的创业者，在你的社区里发过帖子、找过合伙人、分享过失败的经验。}
{system|系统:社区运营成功。用户粘性极高。}
{narration:你开始思考变现模式。社区不能只烧钱不赚钱。你想到了几个方向。}
{narration:你决定做线下创业沙龙和创业服务，把线上的关系延伸到线下。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 100000;
      state.stats.connections += 10;
      state.stats.reputation += 8;
    },
    choices: [
      { text: "做创业服务+投资", next: "00s_ending_community_king", require: { intelligence: 9, charisma: 9 } },
      { text: "做付费会员+知识社区", next: "00s_ending_paid_community", require: { intelligence: 8, charisma: 8 } },
      { text: "卖掉社区，做投资人", next: "00s_ending_angel_investor", effects: { funds: 5000000 } }
    ]
  },

  "00s_content_community_solo": {
    chapter: "第四章 · 社区之路",
    title: "独行",
    text: `{narration:你决定自己一个人运营社区，不急着招人。}
{narration:你每天花十几个小时在社区里--发帖、回帖、审核、策划活动。你的付出换来了用户的认可，但也让你身心俱疲。}
{time:2006年}
{narration:社区注册用户十万，日均活跃一万。虽然增长稳健，但规模明显不如有团队的同行。}
{dialogue:你一个人终究做不了太多事。}
{thought:也许我应该放下掌控欲，找帮手。}
{narration:你开始考虑招募团队或寻求合作。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 80000;
      state.stats.connections += 3;
    },
    choices: [
      { text: "招募团队，加速发展", next: "00s_content_community_grow", effects: { funds: -20000 } },
      { text: "卖掉社区，回归内容创作", next: "00s_ending_media_pioneer", effects: { funds: 200000 } },
      { text: "做付费会员，小而美运营", next: "00s_ending_paid_community", require: { intelligence: 8, charisma: 8 } }
    ]
  },

  "00s_content_community_offline": {
    chapter: "第四章 · 社区之路",
    title: "线下",
    text: `{narration:你决定通过线下活动增强社区粘性。}
{narration:你在东海市组织了第一场线下创业沙龙。原本预计三十人参加，结果来了一百多人。}
{dialogue|创业者:我在社区里潜水了很久，今天终于见到活人了！}
{narration:线下活动的效果超出预期。参与者之间的面对面交流，产生了线上无法比拟的信任和连接。}
{narration:你开始定期举办线下沙龙，从每月一次到每周一次。你的社区从线上延伸到了线下，形成了一个真正的创业生态。}
{time:2007年}
{narration:你的线上线下社区成为了东海市创业圈的核心。不少创业者通过你的社区找到了合伙人、投资人、客户。}
{system|系统:线上线下融合的社区模式成功！社区影响力大幅提升。}
{narration:你的社区注册用户突破十五万，线下活动覆盖了五个城市。}
{narration:你开始思考如何把社区影响力转化为商业价值。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 100000;
      state.stats.connections += 15;
      state.stats.reputation += 8;
    },
    choices: [
      { text: "做创业服务+投资", next: "00s_ending_community_king", require: { intelligence: 9, charisma: 9 } },
      { text: "做付费会员+知识社区", next: "00s_ending_paid_community", require: { intelligence: 8, charisma: 8 } },
      { text: "卖掉社区，做天使投资人", next: "00s_ending_angel_investor", effects: { funds: 5000000 } }
    ]
  },

  "00s_content_novel_prep": {
    chapter: "第三章 · 内容为王",
    title: "网文",
    text: `{narration:你决定写网络小说，走IP路线。}
{narration:你在起点中文网注册了账号，开始连载你的第一部小说。}
{narration:你的第一部小说是一部都市重生文。主角也是一个穿越者，利用未来记忆在90年代逆袭人生。}
{thought:写自己最熟悉的故事，这算不算是一种元叙事？不过我会加入更多虚构的元素，让故事更精彩。}
{narration:你每天更新五千字，雷打不动。你的写作技巧来源于多年来阅读的大量网文和小说--你知道什么样的情节让读者爽，什么样的节奏让人欲罢不能。}
{time:2004年}
{narration:你的小说在起点上逐渐积累了人气。订阅数稳步增长，评论区也越来越活跃。}
{dialogue|读者:大大，你的小说太好看了！每天等更等得心痒痒。}
{narration:但写网文是一项极其消耗精力的工作。每天五千字意味着你几乎没有时间做其他事。}
{thought:我需要决定是继续一个人写，还是组建工作室。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 30000;
      state.stats.intelligence += 1;
    },
    choices: [
      { text: "继续单干，做网文大神", next: "00s_content_novel_solo", effects: { intelligence: 1 } },
      { text: "组建写作工作室", next: "00s_content_novel_studio", require: { charisma: 7 }, effects: { charisma: 1 } },
      { text: "同时做自媒体，多渠道发展", next: "00s_content_novel_multi", effects: { boldness: 1 } }
    ]
  },

  "00s_content_novel_solo": {
    chapter: "第四章 · 网文之路",
    title: "单干",
    text: `{narration:你决定继续一个人写，把所有精力投入到小说创作中。}
{narration:你的第一部小说完结时，总订阅超过两百万，成了起点年度作品。你一跃成为网文界的新星。}
{dialogue|编辑:林老师，你的成绩太好了！起点想和你签一份更优厚的独家合同。}
{narration:你趁热打铁，开始写第二部、第三部。你的作品以节奏快、爽点多、设定新颖著称，每部都是爆款。}
{time:2007年}
{narration:你的三部小说总订阅超过一千万，年收入突破五十万。你成了网文界的大神级作者。}
{narration:但长期高强度写作也让你的身体亮起了红灯。颈椎病、腱鞘炎、视力下降……}
{dialogue|你:再这样下去，我怕写不了几年就得退休了。}
{thought:也许我应该换一种方式--不只是自己写，而是把写作变成一门生意。}
{system|系统:网文创作取得巨大成功。但健康问题值得关注。}
{narration:你面临一个选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 200000;
      state.stats.reputation += 10;
      state.stats.intelligence += 2;
    },
    choices: [
      { text: "组建工作室，做IP运营", next: "00s_content_novel_studio", require: { charisma: 8 } },
      { text: "继续自己写，做网文之神", next: "00s_ending_novel_god", effects: { intelligence: 1 } },
      { text: "转型做影视编剧", next: "00s_ending_screenwriter", require: { charisma: 8 } }
    ]
  },

  "00s_content_novel_studio": {
    chapter: "第四章 · 网文之路",
    title: "工作室",
    text: `{narration:你决定组建写作工作室，把个人创作升级为团队作战。}
{narration:你招募了几个有潜力的年轻写手，教他们你的写作方法和故事框架。你负责大纲和核心情节，他们负责扩写和填充细节。}
{dialogue:你从"作者"变成了"主笔+编辑"的角色。}
{narration:工作室模式让你的产出效率提升了三倍。你同时连载三部小说，每部都保持着高质量。}
{time:2008年}
{narration:你的工作室年产小说超过十部，总订阅突破三千万。你的年收入突破两百万。}
{narration:更重要的是，你开始把小说IP进行多版权运营--游戏改编、漫画改编、有声书。}
{system|系统:工作室模式成功！从个人创作升级为IP工厂。}
{narration:你面临下一步的战略选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 800000;
      state.stats.reputation += 10;
      state.stats.connections += 5;
      engine.state.systemPoints += 100;
    },
    choices: [
      { text: "成立IP运营公司", next: "00s_ending_ip_operator", require: { intelligence: 9, charisma: 8 } },
      { text: "转型做影视改编", next: "00s_ending_screenwriter", require: { charisma: 8 } },
      { text: "扩大工作室，做网文矩阵", next: "00s_ending_novel_god" }
    ]
  },

  "00s_content_novel_multi": {
    chapter: "第四章 · 网文之路",
    title: "多渠道",
    text: `{narration:你决定在写网文的同时，也做自媒体。}
{narration:你在写小说之余，还在博客和论坛上分享网文写作技巧和行业分析。你的"网文大神教你写小说"系列文章大受欢迎。}
{narration:多渠道发展让你的影响力从网文圈扩展到了更广泛的内容创作领域。}
{time:2008年}
{narration:你的网文订阅稳定在年入五十万，自媒体收入也有三十万。双线收入让你比纯写网文的同行更从容。}
{narration:你的自媒体粉丝中也孵化出了一批网文写手，他们成为了你的工作室成员。}
{system|系统:多渠道发展策略成功！影响力从网文圈扩展到内容创作领域。}
{narration:你面临下一步的选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 400000;
      state.stats.reputation += 8;
      state.stats.charisma += 2;
    },
    choices: [
      { text: "组建工作室+IP运营", next: "00s_content_novel_studio", require: { charisma: 8 } },
      { text: "转型做知识付费，教人写作", next: "00s_ending_knowledge_ip", require: { charisma: 9 } },
      { text: "继续双线发展", next: "00s_ending_novel_god" }
    ]
  },

  "00s_content_video_prep": {
    chapter: "第三章 · 内容为王",
    title: "视频",
    text: `{narration:你决定做视频内容。这是一个大胆的选择--2004年的视频内容几乎不存在，宽带普及率还很低，在线视频技术也不成熟。}
{thought:但我知道，视频是未来内容的主流形态。现在布局，就是最大的先发优势。}
{narration:你买了一台DV摄像机，开始制作简单的科技评测和行业分析视频。你把视频上传到当时为数不多的视频分享网站上。}
{narration:由于竞争极少，你的视频很快就获得了大量关注。你是中国最早的科技视频创作者之一。}
{time:2006年}
{narration:优酷和土豆上线。你的视频内容在新平台上如鱼得水，粉丝快速增长。}
{dialogue|优酷编辑:林老师，您的视频质量在平台上名列前茅。我们想和您签约，给您流量扶持。}
{system|系统:视频内容布局成功！抢占先发优势。}
{narration:到2008年，你的视频频道订阅超过五十万，每期视频播放量超过十万。你成为了视频领域的头部创作者。}
{narration:你面临变现和扩张的选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 100000;
      state.stats.reputation += 8;
      state.stats.boldness += 2;
    },
    choices: [
      { text: "做视频+自媒体矩阵", next: "00s_ending_video_pioneer" },
      { text: "成立MCN，签约其他创作者", next: "00s_content_mcn", require: { charisma: 8 } },
      { text: "转型做短视频平台", next: "00s_content_video_platform", require: { intelligence: 10, boldness: 9 } }
    ]
  },

  "00s_content_mcn": {
    chapter: "第五章 · 新媒体时代",
    title: "MCN",
    text: `{narration:你决定成立MCN（多频道网络），签约其他视频创作者。}
{narration:你的逻辑很简单：一个人做视频产能有限，但如果签约一批创作者，就能形成一个内容矩阵。}
{narration:你利用自己的行业影响力，签约了十几个有潜力的视频创作者。你为他们提供流量扶持、商业对接、内容策划等服务，抽取一定比例的收入。}
{time:2009-2010年}
{narration:你的MCN旗下拥有二十多个创作者频道，总订阅超过五百万。你的MCN成为了中国最早的视频内容MCN之一。}
{narration:品牌广告主开始找你的MCN做整体投放。你的年收入突破三百万。}
{system|系统:MCN模式成功！从个人创作者升级为内容管理机构。}
{narration:你面临最终的抉择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 500000;
      state.stats.reputation += 10;
      state.stats.connections += 8;
    },
    choices: [
      { text: "扩大MCN，做内容帝国", next: "00s_ending_mcn_empire", require: { charisma: 10 } },
      { text: "被大公司收购", next: "00s_ending_acquired_rich", effects: { funds: 5000000 } },
      { text: "保持小而美", next: "00s_ending_video_pioneer" }
    ]
  },

  "00s_content_video_platform": {
    chapter: "第五章 · 新媒体时代",
    title: "视频平台",
    text: `{narration:你做了一个极其大胆的决定：自己做一个视频平台。}
{dialogue|朋友:林远，做视频平台？你知道那要烧多少钱吗？服务器、带宽、版权……每一样都是无底洞。}
{dialogue|你:正因为门槛高，所以一旦做成了，壁垒就极高。}
{narration:你利用自己的影响力和人脉，找到了一笔天使投资。你组建了技术团队，开始开发一个面向垂直领域的视频平台--专注于科技和商业内容的视频平台。}
{time:2009年}
{narration:你的视频平台上线了。和优酷土豆的大众路线不同，你的平台走的是专业内容路线。}
{narration:由于你在这个领域的深厚积累和影响力，平台很快就吸引了大量优质创作者和观众。}
{system|系统:视频平台上线。垂直领域差异化策略。}
{narration:到2010年，你的平台月活用户突破一百万，成为了科技和商业视频领域的头部平台。}
{narration:你面临最终的抉择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 2000000;
      state.stats.reputation += 15;
      state.stats.intelligence += 2;
      state.stats.connections += 5;
    },
    choices: [
      { text: "融资扩张，做大众视频平台", next: "00s_ending_video_platform", require: { intelligence: 10, boldness: 10 } },
      { text: "保持垂直，做专业内容平台", next: "00s_ending_video_pioneer" },
      { text: "被大公司收购", next: "00s_ending_acquired_rich", effects: { funds: 10000000 } }
    ]
  },


  // ============================================================
  //  00年代新结局
  // ============================================================

  "00s_ending_internet_legend": {
    isEnding: true,
    endingRank: "legendary",
    endingTitle: "互联网传奇",
    endingEra: "00s",
    chapter: "终章",
    title: "互联网传奇",
    text: `{narration:2012年，你的公司在香港联交所敲钟上市。}
{narration:从一个月薪800的业务员，到身家数十亿的互联网公司创始人，你用了十二年。}
{narration:你的公司从网页游戏起步，在移动互联网爆发前夜提前布局，成为了中国移动游戏领域的先行者和领导者。}
{dialogue|记者:林总，您成功的秘诀是什么？}
{dialogue|你:没有秘诀。只是在别人恐惧时贪婪，在别人贪婪时恐惧。}
{thought:当然，真正的秘诀是--我看到了未来。但这个秘密，只有我自己知道。}
{narration:你站在港交所的敲钟台上，看着大屏幕上跳动的股票代码。掌声雷动，闪光灯此起彼落。}
{narration:你想起十二年前那个格子间里月薪800的业务员，想起第一次在天涯论坛发帖时的忐忑，想起赵明第一次给你看代码时的兴奋。}
{narration:这一切，恍如隔世，又真实得让人想哭。}
{system|系统:最终评价--传奇。宿主利用穿越者的先知优势，在互联网黄金时代建立了商业帝国。}
{narration:逆流系统缓缓消失。你知道，从这一刻起，你不再是穿越者，而是这个时代真正的一份子。}
{narration:你走出交易所大楼，阳光正好。}
{dialogue|你:新的故事，才刚刚开始。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 500000000;
      state.stats.reputation = 30;
      engine.state.systemPoints += 1000;
      engine.unlockAchievement({ id: "00s_legend", name: "互联网传奇", desc: "在00年代建立互联网商业帝国并上市" });
    }
  },

  "00s_ending_acquired_rich": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "功成身退",
    endingEra: "00s",
    chapter: "终章",
    title: "功成身退",
    text: `{narration:你接受了巨头的收购邀约，套现离场。}
{narration:数千万美元的收购款打入你的账户。你从一个创业者，变成了一个财务自由的"前创业者"。}
{narration:你没有选择闲着。你用套现的钱做起了天使投资，投资了一批有潜力的早期项目。}
{narration:凭借你对互联网趋势的精准判断，你的投资命中率远高于同行。你投的几个项目后来都成了独角兽。}
{time:2010年}
{narration:你成为了东海市最有名的天使投资人。你的投资组合价值超过一亿。}
{dialogue|创业者:林总，您的投资眼光太准了。您是怎么做到的？}
{dialogue|你:直觉。有时候直觉比分析更可靠。}
{thought:当然，我的"直觉"来自未来二十年的记忆。}
{system|系统:最终评价--辉煌。出售公司后转型投资，同样取得了巨大成功。}
{narration:你坐在投资公司的办公室里，看着窗外东海市的天际线。当年那间逼仄的格子间，早已不复存在。}
{narration:但你知道，你的人生还有很多可能。也许，是时候开始新的冒险了。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 100000000;
      state.stats.reputation = 20;
      engine.state.systemPoints += 600;
    }
  },

  "00s_ending_corporate_vp": {
    isEnding: true,
    endingRank: "good",
    endingTitle: "高管人生",
    endingEra: "00s",
    chapter: "终章",
    title: "高管人生",
    text: `{narration:你在巨头体系内安稳发展，从被收购公司的CEO变成了集团副总裁。}
{narration:你的年薪数百万，加上股票期权，身家过亿。你住进了东海市最好的小区，开着豪车，出入高端场所。}
{narration:但你心里总觉得少了点什么。在巨头体系内，你不需要再为生存而战，但也没有了创业时的激情和自由。}
{dialogue|你:也许这就是安稳的代价。}
{system|系统:最终评价--美好。在巨头体系内获得了高管职位和财富，但失去了创业的激情。}
{narration:你坐在宽敞的副总裁办公室里，看着窗外的城市。偶尔会想起当年在出租屋里写代码的日子。}
{narration:那些日子虽然艰苦，但每一天都充满了可能性。而现在，一切都很安稳，也很……平淡。}
{narration:你摇了摇头，打开电脑开始处理邮件。这就是你选择的人生。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 50000000;
      state.stats.reputation = 15;
      engine.state.systemPoints += 400;
    }
  },

  "00s_ending_mobile_social": {
    isEnding: true,
    endingRank: "legendary",
    endingTitle: "移动社交之王",
    endingEra: "00s",
    chapter: "终章",
    title: "移动社交之王",
    text: `{narration:你把游戏平台转型为移动社交平台，在移动互联网爆发前夜抢占了先机。}
{narration:你的社交平台以游戏关系为切入点，逐渐扩展到更广泛的社交领域。到2012年，你的平台月活用户突破五千万。}
{narration:虽然你无法取代微信的地位，但在垂直社交领域，你建立了一个稳固的王国。}
{dialogue|记者:林总，在微信统治社交领域的今天，您的平台是如何生存的？}
{dialogue|你:微信解决的是"通讯"问题，我们解决的是"连接"问题。不是所有社交都需要像微信那样大而全。}
{narration:你的公司估值超过五十亿。你从一个游戏开发者，成长为社交平台的开创者。}
{system|系统:最终评价--传奇。在移动互联网时代建立了垂直社交帝国。}
{narration:你站在公司的年会上，看着台下数百名员工，心中百感交集。}
{narration:从一个人写代码，到带领数百人改变数千万人的社交方式。这就是穿越者的力量--不是作弊，而是提前看到了未来的方向。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 200000000;
      state.stats.reputation = 25;
      engine.state.systemPoints += 800;
    }
  },

  "00s_ending_steady_internet": {
    isEnding: true,
    endingRank: "good",
    endingTitle: "稳健前行",
    endingEra: "00s",
    chapter: "终章",
    title: "稳健前行",
    text: `{narration:你选择保持公司私有，稳健经营。没有上市的压力，没有资本的裹挟，你可以按照自己的节奏发展。}
{narration:到2010年，你的公司年收入稳定在一亿以上，利润丰厚。公司规模不大，只有一百多人，但每个人都精干高效。}
{narration:你没有成为互联网巨头，但你活得很自在。你不需要看投资人的脸色，不需要为了增长而烧钱，不需要在竞争中焦虑。}
{dialogue|赵明:老林，有时候我觉得咱们这样也挺好。}
{dialogue|你:是啊。不是每个公司都需要上市，不是每个创业者都需要成为巨头。}
{system|系统:最终评价--美好。稳健经营，活出了自己的节奏。}
{narration:你每天准时下班，陪家人吃饭，周末带孩子去公园。在创业圈里，你是个异类--一个不焦虑的老板。}
{narration:但你知道，这种"不焦虑"本身就是最大的奢侈。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 50000000;
      state.stats.reputation = 12;
      engine.state.systemPoints += 400;
    }
  },

  "00s_ending_web_game_king": {
    isEnding: true,
    endingRank: "neutral",
    endingTitle: "网页游戏之王",
    endingEra: "00s",
    chapter: "终章",
    title: "网页游戏之王",
    text: `{narration:你选择坚守网页游戏领域，做到极致。}
{narration:到2010年，你的平台仍然是中国最大的网页游戏平台。但移动互联网的冲击越来越明显--用户时间正在从PC端向手机端迁移。}
{narration:你的收入增速明显放缓。虽然依然赚钱，但你知道，如果不转型，未来几年会越来越难。}
{dialogue|赵明:老林，咱们得转型了。网页游戏的红利期结束了。}
{dialogue|你:我知道。但我总是舍不得放下做了这么多年的东西。}
{system|系统:最终评价--平凡。在网页游戏领域建立了地位，但错失了移动互联网的转型窗口。}
{narration:你看着后台不断下滑的数据，心中五味杂陈。你曾经是行业的先行者，但时代的车轮不会因为任何人而停下。}
{narration:也许，是时候放下过去，重新开始了。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 20000000;
      state.stats.reputation = 10;
      engine.state.systemPoints += 200;
    }
  },

  "00s_ending_game_social": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "游戏社交先锋",
    endingEra: "00s",
    chapter: "终章",
    title: "游戏社交先锋",
    text: `{narration:你把社交功能和游戏深度绑定，打造了一个"游戏即社交"的平台。}
{narration:你的平台不像传统社交网络那样大而全，而是以游戏为纽带，让用户在玩游戏的过程中自然地建立社交关系。}
{narration:到2010年，你的平台月活用户突破一千万，用户平均日在线时长超过两小时。}
{narration:你的商业模式被后来者广泛模仿，但你的先发优势和用户粘性让竞争对手难以撼动。}
{system|系统:最终评价--辉煌。开创了"游戏社交"这一细分赛道，建立了稳固的竞争壁垒。}
{narration:你坐在办公室里，看着后台稳定增长的数据，露出了满意的微笑。}
{narration:不是每个穿越者都需要做巨头。在一个细分领域做到第一，同样是一种成功。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 30000000;
      state.stats.reputation = 15;
      engine.state.systemPoints += 500;
    }
  },

  "00s_ending_female_game_king": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "女性游戏女王/王",
    endingEra: "00s",
    chapter: "终章",
    title: "女性游戏之王",
    text: `{narration:你深耕女性向游戏，在这个被忽视的细分市场建立了霸主地位。}
{narration:到2010年，你的公司拥有五百万女性游戏用户，年收入超过一亿。你的品牌成为了"女性游戏"的代名词。}
{narration:当移动互联网到来时，你的女性用户率先拥抱了智能手机。你的移动游戏一经推出就获得了巨大成功。}
{dialogue|记者:林总，当初为什么选择做女性向游戏？}
{dialogue|你:因为被忽视的市场往往藏着最大的金矿。所有人都盯着男性用户的时候，女性用户的需求没有人满足。}
{system|系统:最终评价--辉煌。在女性向游戏细分市场建立了霸主地位。}
{narration:你用事实证明了一个道理：在商业世界里，差异化比跟风更有价值。}
{narration:你站在公司的落地窗前，看着城市的灯火。你知道，你的故事才刚刚开始。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 50000000;
      state.stats.reputation = 18;
      engine.state.systemPoints += 500;
    }
  },

  "00s_ending_female_ecom": {
    isEnding: true,
    endingRank: "legendary",
    endingTitle: "女性生态帝国",
    endingEra: "00s",
    chapter: "终章",
    title: "女性生态帝国",
    text: `{narration:你利用女性用户优势，从游戏扩展到社区和电商，打造了一个女性生态帝国。}
{narration:你的平台集游戏、社区、电商于一体，为女性用户提供了一站式的在线生活服务。}
{narration:到2010年，你的平台月活女性用户超过一千万，年交易额突破五亿。你成为了"她经济"的标杆企业。}
{dialogue|投资人:林总，你的女性生态平台是我们见过最有想象力的商业模式。}
{system|系统:最终评价--传奇。打造了"她经济"生态帝国，开创了一个全新的商业范式。}
{narration:你用穿越者的视野，提前十年布局了"她经济"。当所有人都在追逐男性用户的时候，你悄悄地建立了一个面向女性的商业帝国。}
{narration:你站在公司的年会上，看着台下的团队。你的高管团队中，女性占比超过一半--这也是你成功的原因之一。}
{narration:你举杯致意：敬所有被忽视的需求，敬所有被低估的市场。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 200000000;
      state.stats.reputation = 25;
      engine.state.systemPoints += 800;
    }
  },

  "00s_ending_female_community": {
    isEnding: true,
    endingRank: "good",
    endingTitle: "女性社区之主",
    endingEra: "00s",
    chapter: "终章",
    title: "女性社区之主",
    text: `{narration:你深耕女性社区，把它做成了中国最大的女性在线社区。}
{narration:到2010年，你的社区月活用户突破五百万，广告收入超过两千万。}
{narration:你的社区成为了美妆、穿搭、母婴品牌必投的营销阵地。}
{system|系统:最终评价--美好。在女性社区领域建立了领先地位。}
{narration:你没有做电商，没有做游戏，只是专注做好社区。但正是这份专注，让你的社区拥有了极高的用户粘性和商业价值。}
{narration:你坐在办公室里，看着社区里热闹的讨论，心中满足。有时候，简单的事情做到极致，就是最大的成功。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 20000000;
      state.stats.reputation = 15;
      engine.state.systemPoints += 400;
    }
  },

  "00s_ending_brand_empire": {
    isEnding: true,
    endingRank: "legendary",
    endingTitle: "品牌帝国",
    endingEra: "00s",
    chapter: "终章",
    title: "品牌帝国",
    text: `{narration:你推动了公司上市，"极物"品牌成为了中国消费品牌的新星。}
{narration:从3C配件起步，你的品牌已经扩展到智能家居、个人护理、生活家居等多个品类。}
{narration:到2012年，"极物"品牌年销售额突破十亿，在全国拥有超过一百家品牌体验店。你成为了中国"新消费品牌"的标杆。}
{dialogue|记者:林总，"极物"成功的秘诀是什么？}
{dialogue|你:没有秘诀。只是在这个急功近利的时代，愿意花时间做好产品、做好品牌。}
{system|系统:最终评价--传奇。从淘宝小卖家成长为消费品牌帝国的掌门人。}
{narration:你站在"极物"第一家品牌体验店门前，看着门庭若市的场景。十年前，你在这里开了一家淘宝店，卖15块钱一根的数据线。}
{narration:十年后，你的品牌估值超过五十亿。你用穿越者的视野和创业者的坚持，书写了一个属于中国品牌的传奇。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 200000000;
      state.stats.reputation = 25;
      engine.state.systemPoints += 800;
    }
  },

  "00s_ending_brand_steady": {
    isEnding: true,
    endingRank: "good",
    endingTitle: "稳健品牌",
    endingEra: "00s",
    chapter: "终章",
    title: "稳健品牌",
    text: `{narration:你选择保持公司私有，稳健经营"极物"品牌。}
{narration:没有上市的压力，你可以按照自己的节奏发展品牌。你不用为了迎合资本市场而做短视的决策。}
{narration:到2010年，"极物"品牌年销售额稳定在三亿以上，利润率超过20%。你的品牌在3C配件领域稳居前三。}
{dialogue|你:不是每个品牌都需要上市。做好产品，服务好用户，自然就有回报。}
{system|系统:最终评价--美好。稳健经营品牌，活出了自己的节奏。}
{narration:你每天按时下班，周末陪家人。在创业圈里，你的"佛系"是出了名的。但你的品牌，却是市场上最扎实的。}
{narration:有时候，慢就是快。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 30000000;
      state.stats.reputation = 15;
      engine.state.systemPoints += 400;
    }
  },

  "00s_ending_brand_ecosystem": {
    isEnding: true,
    endingRank: "legendary",
    endingTitle: "品牌生态",
    endingEra: "00s",
    chapter: "终章",
    title: "品牌生态",
    text: `{narration:你利用品牌影响力，打造了一个消费品牌生态系统。}
{narration:"极物"不再只是一个3C配件品牌，而是一个涵盖多个品类的消费品牌孵化平台。你投资和孵化了十几个子品牌，每个都聚焦一个细分市场。}
{narration:到2010年，你的品牌矩阵年销售额突破五亿，覆盖了3C、家居、个护、食品等多个领域。}
{dialogue|你:单一品牌有天花板，但品牌生态没有。}
{system|系统:最终评价--传奇。从单一品牌升级为品牌生态系统。}
{narration:你用穿越者的视野，提前布局了"品牌矩阵"模式。当大多数企业还在做单一品牌时，你已经在构建一个品牌帝国。}
{narration:你站在品牌矩阵的展示墙前，看着十几个子品牌的logo，心中自豪。这不只是一个商业成就，更是一个关于远见的证明。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 100000000;
      state.stats.reputation = 22;
      engine.state.systemPoints += 700;
    }
  },

  "00s_ending_ecom_acquired": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "被收购的品牌",
    endingEra: "00s",
    chapter: "终章",
    title: "被收购的品牌",
    text: `{narration:你选择将公司出售给大企业，套现离场。}
{narration:你的品牌被一家大型科技集团收购，收购价超过一亿。你的品牌在更大的平台上继续发展，而你则带着丰厚的回报开始新的生活。}
{narration:你用套现的钱做了天使投资人，投资了多个消费品牌和电商项目。}
{system|系统:最终评价--辉煌。出售品牌后转型投资，同样取得了成功。}
{narration:你坐在投资公司的办公室里，回顾自己的创业历程。从淘宝小卖家到品牌创始人再到投资人，每一次转型都是一次成长。}
{narration:你知道，你的故事还没有结束。也许下一个冒险，就在不远处。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 50000000;
      state.stats.reputation = 15;
      engine.state.systemPoints += 500;
    }
  },

  "00s_ending_quality_seller": {
    isEnding: true,
    endingRank: "neutral",
    endingTitle: "品质卖家",
    endingEra: "00s",
    chapter: "终章",
    title: "品质卖家",
    text: `{narration:你选择继续做品质卖家，不追求规模扩张，只追求品质和口碑。}
{narration:到2010年，你的店铺虽然规模不大，但利润率和复购率都是同类目第一。你的好评率长期保持在99.9%以上。}
{narration:你成了一个"小而美"的淘宝卖家。没有融资，没有上市，没有品牌帝国，但活得自在而踏实。}
{dialogue|你:不是每个生意都需要做大。有时候，小而美才是最舒服的状态。}
{system|系统:最终评价--平凡。在电商领域建立了品质口碑，但规模有限。}
{narration:你每天处理几十个订单，和每一个买家认真沟通。你的店铺不大，但每一个顾客都满意而归。}
{narration:这也许不是最辉煌的结局，但却是最真实的生活。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 5000000;
      state.stats.reputation = 10;
      engine.state.systemPoints += 200;
    }
  },

  "00s_ending_quality_developer": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "精品开发商",
    endingEra: "00s",
    chapter: "终章",
    title: "精品开发商",
    text: `{narration:你选择精耕细作，做精品开发商。}
{narration:你不追求规模扩张，每年只做一到两个项目，但每个项目都做到极致。你的楼盘以设计好、品质高、配套全著称，在东海市树立了精品开发商的口碑。}
{narration:到2010年，你的公司虽然规模不大，但利润率远高于同行。你的楼盘总是开盘即售罄，不需要降价促销。}
{dialogue|购房者:林总的楼盘，贵是贵了点，但住着放心。}
{system|系统:最终评价--辉煌。在房地产领域建立了精品口碑，利润率领先行业。}
{narration:你没有成为地产大鳄，但你的每一个项目都经得起时间的检验。在急功近利的房地产行业，这本身就是一种成就。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 50000000;
      state.stats.reputation = 18;
      engine.state.systemPoints += 500;
    }
  },

  "00s_ending_realestate_tycoon": {
    isEnding: true,
    endingRank: "legendary",
    endingTitle: "地产大亨",
    endingEra: "00s",
    chapter: "终章",
    title: "地产大亨",
    text: `{narration:你在房价高点清仓离场，套现了数千万。}
{narration:从最初的十五万到数千万资产，你用十年时间和极致的杠杆，完成了财富的跨越式增长。}
{narration:你用套现的钱转型做了房地产开发和投资，在接下来的几年里继续赚得盆满钵满。}
{dialogue|记者:林总，您是东海市最成功的房地产投资者之一。您的秘诀是什么？}
{dialogue|你:低买高卖，知进退。}
{system|系统:最终评价--传奇。在房地产黄金十年完成了财富的跨越式增长。}
{narration:你站在自己的别墅阳台上，俯瞰着东海市的灯火。十年前，你骑着自行车在这座城市里看楼盘。}
{narration:十年后，这座城市的天际线上，有好几栋楼是你的。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 100000000;
      state.stats.reputation = 20;
      engine.state.systemPoints += 700;
    }
  },

  "00s_ending_realestate_gambler": {
    isEnding: true,
    endingRank: "bad",
    endingTitle: "赌徒的末路",
    endingEra: "00s",
    chapter: "终章",
    title: "赌徒的末路",
    text: `{narration:你选择了继续高杠杆持有，赌房价永远涨。}
{narration:2010年之后，房地产调控政策开始收紧。限购、限贷、限价……一系列政策让房价增速放缓。}
{narration:你的高杠杆开始反噬。月供压力越来越大，租金收入已经完全覆盖不了月供。你不得不不断借新还旧，债务雪球越滚越大。}
{time:2012年}
{narration:资金链终于断裂。银行收走了你大部分房产，你从千万富翁变成了负债累累的"前富翁"。}
{dialogue|银行经理:林先生，非常遗憾，您的房产将被依法拍卖。}
{narration:你站在曾经属于自己的楼盘前，看着"司法拍卖"的告示，百感交集。}
{thought:穿越者也会输……当我以为自己是神的时候，就已经输了。}
{system|系统:最终评价--遗憾。过度自信和极高杠杆导致了毁灭性的失败。}
{narration:你拖着行李箱，走出了最后一套被拍卖的房子。身后是空荡荡的房间，和一段跌宕起伏的穿越人生。}
{narration:也许，是时候重新开始了。}`,
    onEnter: (state, engine) => {
      state.stats.funds = -2000000;
      state.stats.reputation = 5;
      engine.state.systemPoints += 100;
    }
  },

  "00s_ending_realestate_retire": {
    isEnding: true,
    endingRank: "good",
    endingTitle: "收租公的悠闲生活",
    endingEra: "00s",
    chapter: "终章",
    title: "收租公",
    text: `{narration:你选择清仓离场，套现数千万，过上了悠闲的收租公生活。}
{narration:你保留了几套优质商铺和写字楼，每月租金收入十几万。你不需要工作，不需要操心，每天的生活就是收租、喝茶、遛鸟。}
{dialogue|朋友:林远，你才三十多岁就退休了？不无聊吗？}
{dialogue|你:无聊？你试试每天睡到自然醒，想去哪就去哪，想吃什么就吃什么。这叫享受人生。}
{system|系统:最终评价--美好。在房地产黄金十年积累了足够财富，提前退休享受生活。}
{narration:你坐在自家阳台上，泡了一壶龙井，看着远处的山景。}
{narration:穿越一场，你用十年时间换来了别人一辈子都赚不到的财富。现在，你只想好好享受这个属于你的人生。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 30000000;
      state.stats.reputation = 10;
      engine.state.systemPoints += 400;
    }
  },

  "00s_ending_supply_saaS": {
    isEnding: true,
    endingRank: "legendary",
    endingTitle: "电商基础设施",
    endingEra: "00s",
    chapter: "终章",
    title: "电商基础设施",
    text: `{narration:你把供应链SaaS系统独立出来，做成了一家科技公司。}
{narration:你的SaaS平台为电商卖家提供仓储管理、订单处理、物流对接、数据分析等一站式服务。}
{narration:到2012年，你的SaaS平台服务了超过一万家电商卖家，年营收突破五千万。你从供应链服务商，变成了电商基础设施的提供者。}
{dialogue|投资人:林总，你的SaaS平台是电商领域的"卖水人"。不管谁在电商里淘金，你都能赚到钱。}
{system|系统:最终评价--传奇。从供应链服务升级为电商基础设施提供者。}
{narration:你用穿越者的视野，提前布局了电商SaaS赛道。当所有人都盯着卖货的时候，你选择了为卖货的人提供工具。}
{narration:你站在公司的数据中心里，看着闪烁的服务器指示灯。每一个指示灯背后，都是一家正在运转的电商企业。}
{narration:你不是最大的电商玩家，但你是所有电商玩家都离不开的人。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 100000000;
      state.stats.reputation = 20;
      engine.state.systemPoints += 700;
    }
  },

  "00s_ending_supply_acquired": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "被收购的供应链",
    endingEra: "00s",
    chapter: "终章",
    title: "被收购",
    text: `{narration:你的供应链企业被一家大型物流集团收购。}
{narration:收购价超过一亿。你的供应链网络和仓储能力成为了大集团电商物流版图的重要补充。}
{narration:你带着丰厚的回报离开了公司，开始做天使投资。你投资的几个电商供应链项目都取得了不错的回报。}
{system|系统:最终评价--辉煌。出售供应链企业后转型投资。}
{narration:你从一个月薪800的业务员，到供应链企业创始人，再到天使投资人。每一次转型都恰到好处。}
{narration:你知道，你的穿越者优势让你在每一步都做出了正确的选择。但你也知道，真正的成功不仅靠先知，还靠执行力。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 50000000;
      state.stats.reputation = 15;
      engine.state.systemPoints += 500;
    }
  },

  "00s_ending_supply_steady": {
    isEnding: true,
    endingRank: "good",
    endingTitle: "隐形冠军",
    endingEra: "00s",
    chapter: "终章",
    title: "隐形冠军",
    text: `{narration:你选择保持独立，稳健经营供应链业务。}
{narration:你没有融资扩张，也没有被收购，而是按照自己的节奏稳步发展。}
{narration:到2010年，你的供应链企业年营收稳定在五千万以上，利润丰厚。你服务的卖家超过一千个，在行业内有口皆碑。}
{dialogue|你:不是每个企业都需要做大。在细分领域做深做透，就是最好的护城河。}
{system|系统:最终评价--美好。在供应链细分领域建立了"隐形冠军"地位。}
{narration:你不是行业里最大的，也不是最出名的。但在你服务的领域里，你是不可替代的。}
{narration:这就是"隐形冠军"的力量--不张扬，但不可或缺。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 20000000;
      state.stats.reputation = 12;
      engine.state.systemPoints += 400;
    }
  },

  "00s_ending_knowledge_platform": {
    isEnding: true,
    endingRank: "legendary",
    endingTitle: "知识付费先驱",
    endingEra: "00s",
    chapter: "终章",
    title: "知识付费先驱",
    text: `{narration:你融资扩张，把知识付费平台做成了行业第一。}
{narration:到2012年，你的平台拥有超过一百万付费用户，入驻创作者超过五千人，年交易额突破一亿。}
{narration:你开创了"知识付费"这个赛道，比行业主流早了整整三年。当知乎、得到等平台纷纷入局时，你已经是领域的领导者。}
{dialogue|记者:林总，您是怎么想到做知识付费的？}
{dialogue|你:因为我相信，知识是有价值的。当免费内容泛滥到一定程度，优质内容的付费需求就会爆发。}
{system|系统:最终评价--传奇。开创了知识付费赛道，比行业早三年布局。}
{narration:你站在公司的年会上，看着台下数百名员工和台上的创作者代表。}
{narration:你不仅改变了自己的命运，也改变了无数知识创作者的命运。这也许比赚钱更有意义。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 100000000;
      state.stats.reputation = 25;
      engine.state.systemPoints += 800;
    }
  },

  "00s_ending_mcn_empire": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "MCN帝国",
    endingEra: "00s",
    chapter: "终章",
    title: "MCN帝国",
    text: `{narration:你扩大MCN规模，打造了一个内容创作者帝国。}
{narration:到2012年，你的MCN旗下拥有超过一百个创作者频道，总粉丝超过两千万，覆盖科技、商业、生活、娱乐等多个领域。}
{narration:你的MCN成为了品牌广告主的首选合作对象，年广告收入超过五千万。}
{system|系统:最终评价--辉煌。打造了中国最早的MCN帝国之一。}
{narration:你用穿越者的视野，提前布局了MCN模式。当短视频时代到来时，你的MCN已经积累了丰富的创作者管理经验。}
{narration:你站在公司的内容矩阵墙前，看着一百多个频道的logo。每一个频道背后，都是一个创作者的梦想。而你的工作，就是帮他们实现梦想。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 50000000;
      state.stats.reputation = 20;
      engine.state.systemPoints += 600;
    }
  },

  "00s_ending_video_platform": {
    isEnding: true,
    endingRank: "legendary",
    endingTitle: "视频平台先驱",
    endingEra: "00s",
    chapter: "终章",
    title: "视频平台先驱",
    text: `{narration:你融资扩张，把垂直视频平台升级为大众视频平台。}
{narration:虽然你无法取代优酷土豆的地位，但在垂直领域--科技和商业视频--你建立了稳固的领先地位。}
{narration:到2012年，你的平台月活用户突破五百万，年广告收入超过三千万。你的平台成为了科技和商业领域的"必看"视频平台。}
{system|系统:最终评价--传奇。在视频领域建立了垂直平台的领先地位。}
{narration:你用穿越者的视野，提前布局了视频内容赛道。当短视频时代到来时，你已经在视频领域积累了深厚的内容和用户基础。}
{narration:你站在公司的演播室里，看着正在录制的节目。从一个人拿DV拍视频，到拥有专业演播室和制作团队，你用了八年。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 50000000;
      state.stats.reputation = 20;
      engine.state.systemPoints += 700;
    }
  },

  "00s_ending_web_game_king": {
    isEnding: true,
    endingRank: "neutral",
    endingTitle: "网页游戏之王",
    endingEra: "00s",
    chapter: "终章",
    title: "网页游戏之王",
    text: `{narration:你坚守网页游戏领域，做到了行业第一。}
{narration:但移动互联网的浪潮不可逆转。到2012年，你的平台用户开始明显流失，收入增速持续下滑。}
{narration:你意识到，属于网页游戏的时代正在落幕。}
{dialogue|赵明:老林，该转型了。再不转就来不及了。}
{dialogue|你:我知道……但放弃做了这么多年的东西，心里不甘。}
{system|系统:最终评价--平凡。在网页游戏领域建立了地位，但错失了移动转型的窗口。}
{narration:你看着后台不断下滑的数据，心中充满了遗憾。你曾经是行业的先行者，但在时代变革面前，你选择了留守而不是变革。}
{narration:也许，这就是穿越者的傲慢--以为知道未来，就能掌控未来。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 20000000;
      state.stats.reputation = 10;
      engine.state.systemPoints += 200;
    }
  }

});
