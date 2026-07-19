// ============================================================
//  逆流 · 穿越逆袭系统 - 2010年代剧情线
// ============================================================

registerNodes({
  // ==================== 到达 ====================
  "10s_arrival": {
    chapter: "第一章 · 2010",
    title: "移动时代",
    text: `{narration:你睁开眼，发现自己趴在一张凌乱的工位上。屏幕上是一个还没写完的代码编辑器，旁边是一杯凉透的速溶咖啡。}
{thought:穿越成功。这一次，我是周逸，25岁，计算机专业毕业，在一家软件外包公司做程序员，月薪3000块。}
{system|系统:穿越完成。宿主已成功附身于载体「周逸」。}
{system|系统:当前时间：2010年6月1日。地点：江城市。}
{narration:你看了看手机--一部诺基亚全键盘手机。2010年，iPhone 4刚刚发布，安卓还在2.x版本，微信还没有诞生，微博刚刚兴起。}
{thought:移动互联网的大幕刚刚拉开。未来十年，无数App将改变世界，无数创业者将一战成名。}
{narration:你的脑海中闪过无数名字：微信、美团、滴滴、今日头条、快手、抖音、B站……这些未来的巨头们，有些刚刚成立，有些还只是一个idea。}
{thought:而我，一个手握未来十年记忆的程序员，正站在这个时代的起点。}
{system|系统:主线任务已更新：在移动互联网浪潮中找到自己的位置。}
{narration:下班后，你坐在出租屋里思考。你的优势是懂技术、知道未来趋势。劣势是没钱、没人脉。}
{dialogue|室友:周逸，周末去看iPhone 4不？听说排队都排到门口了。}
{narration:你微微一笑。iPhone 4的发布标志着移动互联网真正进入大众视野。你知道，接下来的十年，将是App的黄金时代。}
{thought:但我不该盲目跟风。我需要找到最适合我的切入点。}
{narration:你打开电脑，开始梳理思路。2010年的移动互联网，有几个方向值得关注。}`,
    choices: [
      { text: "深入研究各赛道", next: "10s_choice_1", effects: { intelligence: 1 } },
      { text: "先做一个简单的App练手", next: "10s_choice_1", effects: { intelligence: 1, funds: 100 }, effectsHint: "智力+1，资金+100" }
    ]
  },

  // ==================== 第一选择 ====================
  "10s_choice_1": {
    chapter: "第一章 · 2010",
    title: "赛道抉择",
    text: `{narration:经过深入研究，你理清了2010年移动互联网的四大机遇。}
{narration:第一，App开发。智能手机刚刚普及，App Store和安卓市场还处于早期。一个简单的工具App就能获得百万下载。这是程序员最容易切入的赛道。}
{narration:第二，内容创作。微博、短视频平台正在兴起。如果你能成为第一批内容创作者，未来的影响力不可估量。你知道直播和短视频将在2016年前后彻底爆发。}
{narration:第三，共享经济。共享出行、共享单车、共享充电宝……你知道这些概念将在2014-2017年疯狂涌现，资本会疯狂涌入。}
{narration:第四，人工智能。深度学习在2012年ImageNet比赛后开始爆发。如果你提前布局AI，可能在下一个十年占据先机。}
{system|系统:每条路都有不同的风险回报比。请根据宿主属性优势选择。}
{narration:你坐在电脑前，做出了决定。}`,
    choices: [
      { text: "📱 开发App，做移动产品", next: "10s_app_1", hint: "技术驱动，需要智力和执行力" },
      { text: "🎬 做内容创作者", next: "10s_video_1", hint: "个人IP，需要魅力和创意" },
      { text: "🚲 做共享经济", next: "10s_sharing_1", hint: "资本驱动，需要胆识和人脉", require: { boldness: 7 }, effectsHint: "需要胆识≥7" },
      { text: "🧠 布局人工智能", next: "10s_ai_1", hint: "技术前沿，需要高智力", require: { intelligence: 8 }, effectsHint: "需要智力≥8" }
    ]
  },

  // ==================== A线：App开发 ====================
  "10s_app_1": {
    chapter: "第二章 · 代码改变世界",
    title: "第一个App",
    text: `{narration:你决定做App开发。作为一个程序员，这是你最擅长的领域。}
{narration:但你面临一个选择：做哪个方向的App？}
{narration:你知道未来最赚钱的App类型：社交、工具、游戏、电商。但每个方向的竞争和门槛都不同。}
{thought:社交App赢者通吃，我知道微信会在2011年诞生，不应该和它正面竞争。但垂直社交可能有机会。}
{thought:工具App门槛低，但变现难。不过作为起步，它是最好的选择。}
{thought:游戏App最赚钱，但需要美术和策划能力。}
{thought:电商App需要供应链，门槛太高。}
{narration:你权衡再三，决定先做一个工具类App作为起步。你选择的切入点是--手机清理工具。}
{narration:你知道，2010年的安卓手机卡顿问题极其严重，一个好用的清理工具能解决大量用户的痛点。而且这类工具的获客成本低、留存率高。}
{system|系统:工具类App在移动早期具有流量红利。建议宿主关注用户获取效率。}
{narration:你白天上班，晚上加班写代码。一个月后，你的第一个App--「极速清理大师」上线了。}
{narration:界面简洁，功能实用。你把它发布到了各大应用市场。}
{time:三个月后}
{narration:你的App下载量突破了一百万。这个数字让你自己都吃了一惊--2010年的应用市场竞争还不激烈，一个好产品很容易脱颖而出。}
{system|系统:首个产品验证成功。用户增长超预期。}
{narration:你开始收到广告联盟的收入--每天几百块。虽然不多，但已经超过了你的工资。}
{narration:更重要的是，你开始思考下一步：是继续做工具，还是利用积累的用户做更大的事？}`,
    onEnter: (state, engine) => {
      state.stats.funds += 5000;
      engine.state.systemPoints += 100;
      state.stats.intelligence += 2;
    },
    choices: [
      {
        text: "辞职全职创业，做工具矩阵",
        next: "10s_app_fulltime",
        require: { boldness: 7 },
        effects: { boldness: 1 },
        effectsHint: "需要胆识≥7"
      },
      {
        text: "利用工具流量，转型做社交",
        next: "10s_app_social",
        require: { intelligence: 9, charisma: 7 },
        effects: { intelligence: 1 }
      },
      {
        text: "转型做手游",
        next: "10s_app_game",
        require: { intelligence: 8 },
        effects: { intelligence: 1 }
      },
      {
        text: "卖掉App，套现走人",
        next: "10s_app_sell",
        effects: { funds: 200000 }
      }
    ]
  },

  "10s_app_fulltime": {
    chapter: "第三章 · 创业之路",
    title: "全职创业",
    text: `{narration:你辞掉了工作，全职做App开发。}
{narration:你把「极速清理大师」的成功经验复制到其他工具品类：省电大师、文件管理器、应用锁……你做了一个工具App矩阵。}
{narration:每个App都在各自的细分领域做到了头部位置。你的工具矩阵总用户超过三千万，月广告收入超过十万。}
{time:2012年}
{narration:你的工具矩阵已经覆盖了上亿用户，月收入稳定在五十万以上。你在家里租了一间大办公室，招了五个程序员。}
{system|系统:工具矩阵战略成功。建议宿主考虑下一步扩张方向。}
{narration:这时候，几家大型互联网公司注意到了你。他们看中的不是你的工具本身，而是你的用户量--上亿的安装量，在移动互联网时代是最宝贵的资源。}
{narration:有公司出价两千万收购你的工具矩阵。也有公司想投资你，让你独立发展。}
{thought:两千万……在2012年是一笔巨款。但我知道，如果能把这些用户转化为社交或内容平台的用户，价值可能是几十亿。}
{narration:你陷入了思考。卖还是不卖？}`,
    onEnter: (state, engine) => {
      state.stats.funds = 500000;
      engine.state.systemPoints += 200;
      state.stats.reputation += 5;
    },
    choices: [
      {
        text: "接受收购，套现两千万",
        next: "10s_ending_acquired",
        effects: { funds: 2000000 }
      },
      {
        text: "拒绝收购，转型做平台",
        next: "10s_app_platform",
        require: { intelligence: 10, boldness: 8 },
        effects: { boldness: 2 },
        effectsHint: "需要智力≥10且胆识≥8"
      },
      {
        text: "接受投资，保持独立",
        next: "10s_app_invest",
        require: { charisma: 8 },
        effects: { funds: 5000000 }
      }
    ]
  },

  "10s_app_social": {
    chapter: "第三章 · 创业之路",
    title: "社交App",
    text: `{narration:你利用工具App积累的用户，转型做了一个垂直社交App。}
{narration:你选择的垂直领域是「兴趣社交」--让有共同兴趣的人聚集在一起。你知道，虽然微信垄断了通用社交，但垂直社交一直有机会。}
{narration:你的社交App主打「图片+兴趣」的模式，用户可以分享自己的兴趣内容，找到同好。这个模式介于Pinterest和早期的Instagram之间。}
{narration:凭借着工具App的导流，你的社交App上线一个月就获得了百万用户。}
{time:2012年}
{narration:你的社交App用户突破五百万，日活超过五十万。你拿到了A轮融资一千万。}
{system|系统:社交App用户增长显著。}
{narration:但你也面临着挑战：社交App的留存率不如工具App，用户来了容易走。你需要找到提高粘性的方法。}
{thought:我知道短视频是未来提高社交粘性的杀手锏。但现在短视频的技术和生态还不够成熟。也许应该先做内容社区，再引入短视频。}
{narration:你开始思考App的下一步迭代方向。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 1000000;
      engine.state.systemPoints += 200;
      state.stats.reputation += 5;
      state.stats.charisma += 2;
    },
    choices: [
      {
        text: "引入短视频功能",
        next: "10s_ending_app_king",
        require: { intelligence: 10, charisma: 9 },
        effects: { funds: -500000, intelligence: 2 }
      },
      {
        text: "深耕图片社区",
        next: "10s_ending_community_app"
      },
      {
        text: "接受大公司收购",
        next: "10s_ending_acquired",
        require: { charisma: 8 },
        effects: { funds: 3000000 }
      }
    ]
  },

  "10s_app_game": {
    chapter: "第三章 · 创业之路",
    title: "手游",
    text: `{narration:你转型做手游。}
{narration:2010年的手游市场还在萌芽期，但你知道这个市场将在未来五年爆发到千亿规模。你的切入点是--休闲游戏。}
{narration:你开发了一款简单的消除类休闲游戏。界面清新，玩法上瘾。你借鉴了未来爆款游戏的设计理念--「三分钟一局，随时随地玩」。}
{narration:游戏上线后，凭借着工具App的导流和社交平台的传播，下载量迅速攀升。}
{time:2012年}
{narration:你的休闲游戏月活超过一千万，月收入超过五十万。你从广告变现转向了内购+广告的混合模式，收入翻倍。}
{system|系统:手游业务取得成功。}
{narration:你开始思考下一步：是继续做休闲游戏，还是挑战中重度游戏？}
{narration:你知道，未来的手游市场将被中重度游戏（MMORPG、MOBA）统治。但中重度游戏的开发成本和风险都远高于休闲游戏。}
{thought:如果我提前布局中重度游戏，有可能在2014-2015年的手游爆发期占据先机。但需要大量资金和人才。}
{narration:你面临着重要的战略选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 500000;
      engine.state.systemPoints += 200;
      state.stats.intelligence += 2;
    },
    choices: [
      {
        text: "布局中重度游戏",
        next: "10s_ending_game_mogul",
        require: { intelligence: 10, boldness: 8, funds: 300000 },
        effects: { funds: -300000 }
      },
      {
        text: "深耕休闲游戏",
        next: "10s_ending_casual_king"
      },
      {
        text: "做游戏发行平台",
        next: "10s_ending_game_platform",
        require: { intelligence: 9, charisma: 9 },
        effects: { funds: -200000 }
      }
    ]
  },

  "10s_app_sell": {
    chapter: "第三章 · 创业之路",
    title: "套现",
    text: `{narration:你把App卖给了的一家互联网公司，拿到了两百万。}
{narration:你没有选择继续创业，而是拿这笔钱做了投资。}
{narration:你投资了几个你看好的早期项目--都是你用未来眼光筛选的。}
{time:2015年}
{narration:你的投资组合中，有两个项目成长为独角兽。你的两百万变成了两千万。}
{system|系统:投资回报率极高。}
{narration:你成了一个低调的天使投资人。你很少出现在公众视野中，但在创业圈子里，你的名字意味着「火眼金睛」。}
{thought:虽然我没有成为App时代的大佬，但作为投资人，我也算是站在了风口上。}
{narration:你坐在咖啡厅里，听一个年轻创业者讲他的项目。你微微点头。}
{narration:「这个项目，我投了。」}`,
    onEnter: (state, engine) => {
      state.stats.funds = 2000000;
      engine.state.systemPoints += 150;
      state.stats.connections += 5;
    },
    choices: [
      { text: "继续做天使投资", next: "10s_ending_angel_investor" },
      { text: "用投资赚的钱再创业", next: "10s_app_platform", require: { intelligence: 10, boldness: 9 } }
    ]
  },

  "10s_app_platform": {
    chapter: "第四章 · 平台之路",
    title: "平台化",
    text: `{narration:你拒绝了收购，决定把工具矩阵转型为一个综合平台。}
{narration:你的策略是：用工具积累的用户为基础，逐步引入内容、社区和服务，把工具用户转化为平台用户。}
{narration:这是一个艰难的转型。工具用户和平台用户的行为模式完全不同，转化率不高。但你知道这是必须走的一步--纯工具的天花板太低。}
{time:2014年}
{narration:经过两年的努力，你的平台转型初见成效。日活用户从工具时代的五百万提升到了一千万，用户时长翻了三倍。}
{system|系统:平台转型取得阶段性成功。}
{narration:你拿到了C轮融资两个亿，公司估值二十亿。你从一个月薪3000的程序员，成长为独角兽公司的创始人。}
{narration:但前方的路依然充满挑战。巨头们开始注意到你的平台，有的想合作，有的想打压。你需要在这个夹缝中找到自己的生存空间。}
{thought:我知道我的平台永远无法成为微信那样的超级App。但我可以做一个垂直领域的平台，在巨头的缝隙中找到自己的位置。}
{narration:你看着公司的数据看板，做出了关键决策。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 20000000;
      engine.state.systemPoints += 300;
      state.stats.reputation += 15;
      state.stats.connections += 5;
    },
    choices: [
      {
        text: "接受巨头战略投资",
        next: "10s_ending_strategic_partner",
        require: { charisma: 10 },
        effects: { funds: 50000000 }
      },
      {
        text: "坚持独立，冲击上市",
        next: "10s_ending_app_king",
        require: { intelligence: 10, boldness: 10 },
        effects: { boldness: 2 }
      },
      {
        text: "被巨头收购，加入大生态",
        next: "10s_ending_acquired",
        effects: { funds: 100000000 }
      }
    ]
  },

  "10s_app_invest": {
    chapter: "第四章 · 平台之路",
    title: "融资",
    text: `{narration:你接受了投资机构的融资，保持着公司的独立性。}
{narration:有了充足的资金，你开始加速扩张。你不仅继续做工具矩阵，还开始布局内容和服务。}
{time:2015年}
{narration:你的公司估值十亿，成了独角兽。你的工具矩阵覆盖了三亿用户，内容平台日活两千万。}
{system|系统:公司估值达到独角兽级别。}
{narration:但随着公司规模扩大，管理问题开始显现。你是一个优秀的程序员和产品经理，但不一定是一个优秀的管理者。}
{narration:你的投资人也开始施压，要求你加快商业化进程。但你认为，过早商业化会伤害用户体验。}
{thought:我知道未来哪些商业模式会成功，但投资人不懂。他们只看短期数据。}
{narration:你面临着创业者和资本之间的永恒矛盾。}`,
    choices: [
      {
        text: "向资本妥协，加速商业化",
        next: "10s_ending_commercialized",
        effects: { funds: 5000000 }
      },
      {
        text: "坚持产品优先，拒绝过度商业化",
        next: "10s_ending_product_first",
        require: { intelligence: 10, boldness: 9 }
      },
      {
        text: "寻找平衡点，商业化+产品并重",
        next: "10s_ending_app_king",
        require: { intelligence: 10, charisma: 9 }
      }
    ]
  },

  // ==================== B线：内容创作 ====================
  "10s_video_1": {
    chapter: "第二章 · 流量为王",
    title: "内容创业",
    text: `{narration:你决定做内容创作者。}
{narration:2010年，微博刚刚兴起，短视频平台还在萌芽期。但你知道，未来十年最赚钱的个人职业之一就是「网红」。}
{narration:你的优势是：你来自未来，知道什么内容会火，什么平台会崛起。你可以提前布局，在平台红利期入场。}
{narration:你面临一个选择：是做图文内容（微博、公众号），还是做视频内容（短视频、直播）？}
{thought:图文内容的红利期在2010-2013年，短视频的红利期在2016-2019年。直播的红利期在2016-2017年。}
{thought:如果先做图文积累粉丝，等短视频平台起来后再转型，可以吃到两波红利。}
{narration:你决定先从微博入手，同时为未来的短视频转型做准备。}
{system|系统:内容创业建议关注平台红利期。先发优势至关重要。}
{narration:你在微博上注册了账号，开始发内容。你的内容方向是--科技与互联网评论。}
{narration:你写的每一条微博都像是一篇微型行业分析。你对移动互联网趋势的预测精准到令人震惊，很快就吸引了大量关注。}
{time:2012年}
{narration:你的微博粉丝突破五十万。你成了科技圈的知名KOL，经常被邀请参加行业活动。}
{narration:你开始接到商业合作--品牌推广、演讲、专栏。年收入超过五十万。}
{narration:但你知道，这只是开始。真正的红利还在后面。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 100000;
      engine.state.systemPoints += 150;
      state.stats.reputation += 10;
      state.stats.charisma += 2;
    },
    choices: [
      {
        text: "布局短视频平台",
        next: "10s_video_short",
        require: { intelligence: 9, charisma: 8 },
        effects: { charisma: 1 }
      },
      {
        text: "布局直播",
        next: "10s_video_live",
        require: { charisma: 9, boldness: 7 },
        effects: { charisma: 1 }
      },
      {
        text: "深耕图文，做公众号矩阵",
        next: "10s_video_text",
        effects: { intelligence: 1 }
      }
    ]
  },

  "10s_video_short": {
    chapter: "第三章 · 流量为王",
    title: "短视频",
    text: `{narration:你提前布局短视频。}
{narration:2013年，短视频平台还很少，但你知道快手即将崛起，抖音将在2016年诞生。你提前注册了所有主流短视频平台的账号。}
{narration:你的短视频内容是「科技知识科普」--用通俗易懂的方式讲解互联网和科技知识。你的内容风格独特：节奏快、干货多、制作精良。}
{narration:你借鉴了未来爆款短视频的叙事模式--前3秒抓住注意力，15秒讲完一个知识点，结尾留一个钩子。}
{time:2016年}
{narration:短视频风口来了。你的账号在快手和抖音上同时爆发，粉丝总数突破五百万。}
{system|系统:短视频内容爆发式增长。}
{narration:你的每条视频播放量都在百万以上。商业合作纷至沓来，年收入超过三百万。}
{narration:你面临一个选择：是继续做个人创作者，还是成立MCN机构，签约更多创作者？}
{thought:个人创作有天花板，但MCN可以规模化。而且我知道哪些赛道的内容会火，可以精准地孵化创作者。}
{narration:你开始思考下一步的战略。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 1000000;
      engine.state.systemPoints += 200;
      state.stats.reputation += 15;
      state.stats.charisma += 3;
    },
    choices: [
      {
        text: "成立MCN，孵化更多创作者",
        next: "10s_ending_mcn_boss",
        require: { intelligence: 9, charisma: 10 },
        effects: { funds: -300000 }
      },
      {
        text: "继续做个人大V",
        next: "10s_ending_video_king"
      },
      {
        text: "做短视频工具/平台",
        next: "10s_ending_video_tool",
        require: { intelligence: 10 },
        effects: { funds: -500000 }
      }
    ]
  },

  "10s_video_live": {
    chapter: "第三章 · 流量为王",
    title: "直播",
    text: `{narration:你布局直播领域。}
{narration:2016年被称为「中国直播元年」，各大直播平台如雨后春笋般涌现。你提前一年就开始准备，研究直播的玩法和变现模式。}
{narration:你的直播内容是「科技脱口秀」--用幽默风趣的方式讲科技和互联网的故事。这种内容在直播平台上非常稀缺，你很快脱颖而出。}
{time:2016年}
{narration:直播风口爆发。你的直播间同时在线人数稳定在十万以上，每月打赏收入超过五十万。}
{system|系统:直播业务取得重大成功。}
{narration:你成了直播平台的头部主播，被网友称为「科技界的段子手」。}
{narration:但你也注意到了直播行业的隐忧--打赏经济的可持续性存疑，监管政策可能收紧。你需要思考长期的发展方向。}
{thought:直播不会永远火下去。我需要在风口期赚够钱，同时为转型做准备。}
{narration:你开始思考下一步：是继续做直播，还是转型做MCN或短视频？}`,
    onEnter: (state, engine) => {
      state.stats.funds = 1000000;
      engine.state.systemPoints += 200;
      state.stats.reputation += 10;
      state.stats.charisma += 3;
    },
    choices: [
      {
        text: "转型做MCN",
        next: "10s_ending_mcn_boss",
        require: { intelligence: 9, charisma: 10 },
        effects: { funds: -200000 }
      },
      {
        text: "继续做头部主播",
        next: "10s_ending_live_king"
      },
      {
        text: "用直播赚的钱做投资",
        next: "10s_ending_angel_investor",
        effects: { funds: 3000000 }
      }
    ]
  },

  "10s_video_text": {
    chapter: "第三章 · 流量为王",
    title: "图文矩阵",
    text: `{narration:你深耕图文内容，做了一个公众号矩阵。}
{narration:你利用微博积累的粉丝基础，快速做起了公众号。你的内容涵盖科技、商业、职场等多个领域，每个领域一个号，形成了矩阵效应。}
{narration:你的公众号矩阵在2013-2015年享受了微信公号最大的流量红利。总粉丝超过两百万，月广告收入超过三十万。}
{time:2016年}
{narration:公众号的红利期开始衰退，但你的矩阵已经建立了稳固的读者群。你开始思考转型。}
{system|系统:图文内容红利期接近尾声。建议宿主关注视频化转型。}
{thought:我知道图文的红利在消退，短视频在崛起。但转型需要新的技能和团队。}
{narration:你面临选择：是转型做短视频，还是继续深耕图文，或者做知识付费？}`,
    onEnter: (state, engine) => {
      state.stats.funds = 500000;
      engine.state.systemPoints += 150;
      state.stats.reputation += 10;
    },
    choices: [
      {
        text: "转型做短视频",
        next: "10s_video_short",
        require: { charisma: 8 },
        effects: { funds: -100000 }
      },
      {
        text: "做知识付费",
        next: "10s_ending_knowledge_paid",
        require: { intelligence: 9, charisma: 8 }
      },
      {
        text: "继续深耕图文",
        next: "10s_ending_text_master"
      }
    ]
  },

  // ==================== C线：共享经济 ====================
  "10s_sharing_1": {
    chapter: "第二章 · 共享浪潮",
    title: "共享经济",
    text: `{narration:你决定布局共享经济。}
{narration:2010年，共享经济在中国还是一个非常超前的概念。但你知道，2014-2017年将是中国共享经济的疯狂爆发期。}
{narration:你提前几年就开始思考切入点。共享出行（网约车）、共享单车、共享充电宝、共享办公……你知道哪些会成功，哪些是伪需求。}
{thought:共享出行需要大量资金和政府关系，门槛太高。共享单车虽然火，但我知道最终会是一地鸡毛。}
{thought:真正能赚钱的是那些被忽视的垂直共享领域。比如共享充电宝--虽然看起来不起眼，但刚需、高频、可盈利。}
{narration:你决定提前布局。你用自己攒的钱，加上借来的资金，开始了共享充电宝的早期探索。}
{narration:你设计了一款简易的充电宝租赁设备，放在餐厅和商场里。用户扫码租借，用完归还。}
{system|系统:共享经济早期布局。建议宿主关注场景渗透率和设备利用率。}
{time:2014年}
{narration:你的共享充电宝已经在江城铺了五百个点位，日订单超过两千。虽然还在亏损，但数据在快速改善。}
{narration:这时候，你面临一个选择：是继续深耕共享充电宝，还是趁着风口做更大的事？}
{narration:你听说有团队在做共享单车，已经有资本在关注。你知道共享单车会经历疯狂烧钱到一地鸡毛的过程，但如果你参与早期……}
{thought:共享充电宝是稳妥的生意，但天花板有限。共享单车虽然疯狂，但如果在泡沫破裂前套现……}
{narration:你陷入了思考。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 100000;
      engine.state.systemPoints += 150;
      state.stats.boldness += 2;
      state.stats.connections += 3;
    },
    choices: [
      {
        text: "专注共享充电宝",
        next: "10s_sharing_power",
        effects: { intelligence: 1 }
      },
      {
        text: "转型做共享单车",
        next: "10s_sharing_bike",
        require: { boldness: 9 },
        effects: { boldness: 2 },
        effectsHint: "高风险高回报"
      },
      {
        text: "做共享充电宝+共享单车双线",
        next: "10s_sharing_dual",
        require: { intelligence: 9, boldness: 9, funds: 50000 },
        effects: { funds: -50000 }
      }
    ]
  },

  "10s_sharing_power": {
    chapter: "第三章 · 共享浪潮",
    title: "充电宝",
    text: `{narration:你专注做共享充电宝。}
{narration:你不断优化设备设计、提升用户体验、拓展合作场景。你的设备从餐厅扩展到商场、医院、火车站、机场。}
{narration:你知道共享充电宝的核心竞争力不是技术，而是点位。谁占据了最好的位置，谁就赢了。}
{time:2016年}
{narration:共享充电宝风口来了。多家公司涌入市场，资本疯狂砸钱。但因为你提前两年布局，已经占据了江城及周边城市最好的点位。}
{system|系统:共享充电宝业务占据先发优势。}
{narration:你的公司在区域内拥有五千个点位，日订单超过两万。月收入超过三百万，已经实现盈利。}
{narration:这时候，几家大型资本和互联网公司找你谈。有人想投资你做全国扩张，有人想直接收购你的区域市场。}
{thought:我知道共享充电宝最终会被几家大公司整合。我可以选择被收购套现，也可以接受投资做全国扩张。}
{narration:你面临关键选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 1000000;
      engine.state.systemPoints += 200;
      state.stats.reputation += 5;
    },
    choices: [
      {
        text: "接受投资，全国扩张",
        next: "10s_ending_sharing_empire",
        require: { intelligence: 9, boldness: 8 },
        effects: { funds: 5000000 }
      },
      {
        text: "被收购，套现离场",
        next: "10s_ending_sharing_exit",
        require: { charisma: 8 },
        effects: { funds: 5000000 }
      },
      {
        text: "坚持区域，稳健盈利",
        next: "10s_ending_sharing_regional"
      }
    ]
  },

  "10s_sharing_bike": {
    chapter: "第三章 · 共享浪潮",
    title: "共享单车",
    text: `{narration:你转型做共享单车。}
{narration:你把共享充电宝的生意交给合伙人打理，自己全力投入共享单车。}
{narration:你知道共享单车的疯狂时间线：2016年爆发，2017年巅峰，2018年泡沫破裂。你的策略是：在疯狂期快速融资扩张，在泡沫破裂前套现离场。}
{time:2016年}
{narration:你的共享单车品牌在江城上线。凭借着你的运营能力和对市场的精准判断，你的品牌很快在区域市场站稳脚跟。}
{narration:资本疯狂涌入。你在半年内完成了三轮融资，估值超过五亿。}
{system|系统:共享单车业务处于高速增长期。警告--行业泡沫风险极高。}
{narration:你看着后台疯狂增长的数据，心中既兴奋又警惕。你知道这场狂欢不会持续太久。}
{thought:我需要在泡沫破裂前做好两件事：一是确保个人能套现，二是不要被资本裹挟到无法脱身。}
{narration:你面临一个关键选择：是继续疯狂扩张，还是开始为退出做准备？}`,
    onEnter: (state, engine) => {
      state.stats.funds = 2000000;
      engine.state.systemPoints += 200;
      state.stats.boldness += 3;
      state.stats.reputation += 10;
    },
    choices: [
      {
        text: "疯狂扩张，争全国第一",
        next: "10s_sharing_bike_crazy",
        effects: { boldness: 2 }
      },
      {
        text: "稳健运营，为退出做准备",
        next: "10s_sharing_bike_exit",
        require: { intelligence: 9 },
        effects: { intelligence: 1 }
      },
      {
        text: "寻找买家，提前套现",
        next: "10s_ending_sharing_exit",
        require: { charisma: 9, intelligence: 8 },
        effects: { funds: 10000000 }
      }
    ]
  },

  "10s_sharing_bike_crazy": {
    chapter: "第四章 · 狂欢与泡沫",
    title: "疯狂扩张",
    text: `{narration:你选择了疯狂扩张。}
{narration:你的共享单车品牌在全国铺开，投放量从几万辆飙升到几百万辆。你的估值从五亿涨到五十亿，又涨到一百亿。}
{narration:资本疯狂追捧你，媒体铺天盖地报道你。你成了「共享经济新贵」，出入各种高端场合。}
{time:2018年}
{narration:泡沫开始破裂。}
{narration:运营成本远超预期，损坏率居高不下，政府开始收紧监管。你的公司开始出现严重的资金链问题。}
{system|警告:公司资金链即将断裂！建议宿主立即采取行动。}
{narration:你看着后台的财务数据，脸色铁青。每个月的运营成本超过一亿，而收入不到三千万。账上的现金只够撑两个月。}
{thought:我知道这一刻会来，但我没想到来得这么快。}
{narration:你面临最后的抉择。}`,
    choices: [
      {
        text: "紧急出售，能卖多少卖多少",
        next: "10s_ending_bike_crash",
        effects: { funds: 2000000 }
      },
      {
        text: "坚持不卖，试图力挽狂澜",
        next: "10s_ending_bike_tragic",
        require: { boldness: 10 }
      },
      {
        text: "个人套现，放弃公司",
        next: "10s_ending_bike_fraud",
        require: { boldness: 10, charisma: 9 }
      }
    ]
  },

  "10s_sharing_bike_exit": {
    chapter: "第四章 · 狂欢与泡沫",
    title: "及时退出",
    text: `{narration:你选择了稳健运营，为退出做准备。}
{narration:在其他共享单车品牌疯狂烧钱扩张的时候，你保持着克制。你控制投放量，优化运营效率，确保每个城市的单车都能盈利或接近盈利。}
{narration:这种策略让你的增长速度不如竞品，但财务状况远好于同行。}
{time:2018年}
{narration:共享单车泡沫破裂。多家头部品牌倒闭或被收购。你的公司因为财务健康，成了行业洗牌中的「最后赢家」。}
{system|系统:稳健策略在行业洗牌中获得回报。}
{narration:你收购了几家倒闭竞品的资产和用户，市场份额不降反升。你的公司成为了共享单车行业为数不多的幸存者。}
{thought:当所有人都在疯狂的时候，保持理性是最难的。但我做到了。}
{narration:你看着公司稳健的财务报表，长舒一口气。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 10000000;
      engine.state.systemPoints += 300;
      state.stats.reputation += 15;
    },
    choices: [
      { text: "继续运营，做行业标杆", next: "10s_ending_sharing_survivor" },
      { text: "接受巨头收购", next: "10s_ending_sharing_exit", effects: { funds: 50000000 } }
    ]
  },

  "10s_sharing_dual": {
    chapter: "第三章 · 共享浪潮",
    title: "双线作战",
    text: `{narration:你同时做共享充电宝和共享单车。}
{narration:充电宝业务提供稳定的现金流，单车业务负责讲故事拉融资。这是你的「一体两翼」战略。}
{narration:这个策略在早期非常有效。充电宝业务的利润补贴了单车的亏损，而单车的增长故事帮你拿到了大笔融资。}
{time:2017年}
{narration:你的公司估值超过十亿，拥有全国最大的共享充电宝网络和一个区域性的共享单车品牌。}
{system|系统:双线战略取得阶段性成功。}
{narration:但随着单车烧钱越来越厉害，充电宝的利润已经无法补贴。你需要做出取舍。}
{thought:我知道单车泡沫会破裂。我应该收缩单车业务，把重心放回充电宝。}
{narration:你果断做出了决策。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 3000000;
      engine.state.systemPoints += 200;
      state.stats.intelligence += 2;
    },
    choices: [
      {
        text: "收缩单车，聚焦充电宝",
        next: "10s_ending_sharing_empire",
        require: { intelligence: 9 },
        effects: { intelligence: 1 }
      },
      {
        text: "卖掉充电宝，全力做单车",
        next: "10s_sharing_bike_crazy",
        effects: { funds: 5000000, boldness: 2 }
      }
    ]
  },

  // ==================== D线：AI/科技 ====================
  "10s_ai_1": {
    chapter: "第二章 · 智能前夜",
    title: "AI布局",
    text: `{narration:你决定布局人工智能。}
{narration:2010年，深度学习还处于学术研究的早期阶段。大多数人对AI的认知还停留在科幻电影里。但你知道，2012年AlexNet在ImageNet比赛中的突破，将引爆整个AI产业。}
{narration:作为计算机专业出身的你，理解AI的技术原理并不困难。你开始自学深度学习，研究神经网络和机器学习算法。}
{thought:我有未来十年的记忆，我知道哪些AI方向会爆发：计算机视觉、自然语言处理、推荐系统、自动驾驶……}
{narration:你面临一个选择：是做学术研究，还是做商业化应用？}
{narration:学术研究可以建立深厚的技术壁垒，但变现慢。商业化应用可以快速赚钱，但技术深度不够。}
{系统|系统:AI领域技术壁垒极高。建议宿主根据智力属性选择方向。}
{narration:你思考了很久，做出了决定。}
{thought:我知道2012年之后，深度学习会在图像识别领域率先突破。如果我能提前布局计算机视觉……}`,
    choices: [
      {
        text: "做计算机视觉商业化",
        next: "10s_ai_cv",
        require: { intelligence: 9 },
        effects: { intelligence: 1 }
      },
      {
        text: "做自然语言处理",
        next: "10s_ai_nlp",
        require: { intelligence: 9 },
        effects: { intelligence: 1 }
      },
      {
        text: "做学术研究，发论文",
        next: "10s_ai_research",
        effects: { intelligence: 2 }
      },
      {
        text: "做AI+应用，找落地场景",
        next: "10s_ai_application",
        require: { intelligence: 8, charisma: 7 },
        effects: { charisma: 1 }
      }
    ]
  },

  "10s_ai_cv": {
    chapter: "第三章 · 智能前夜",
    title: "计算机视觉",
    text: `{narration:你选择了计算机视觉方向。}
{narration:你利用下班时间研究深度学习和卷积神经网络。你复现了几个经典的CV模型，并在此基础上做了优化。}
{time:2012年}
{narration:AlexNet在ImageNet比赛中夺冠，深度学习一战成名。你的研究方向突然成了全世界的热点。}
{system|系统:AI技术拐点到来。宿主的研究方向被验证。}
{narration:你抓住这个机会，成立了一家AI公司，专注于计算机视觉的商业化应用。你的第一个产品是人脸识别SDK，提供给企业和开发者使用。}
{narration:凭借着领先的技术和先发优势，你的公司很快拿到了订单。安防、金融、零售……各个行业都开始需要人脸识别。}
{time:2015年}
{narration:你的AI公司估值超过五亿，是中国最早的CV独角兽之一。你的技术被应用在安防、支付、门禁等各个场景。}
{system|系统:计算机视觉商业化取得重大成功。}
{narration:但你也面临着挑战：大公司开始布局AI，人才争夺战愈演愈烈。你的核心工程师被高薪挖角，你需要想办法留住人才。}
{thought:我知道AI的竞争最终是人才的竞争。我需要用股权和愿景来留住核心团队。}
{narration:你开始思考公司的长期战略。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 2000000;
      engine.state.systemPoints += 300;
      state.stats.intelligence += 3;
      state.stats.reputation += 10;
    },
    choices: [
      {
        text: "继续深耕CV，做行业第一",
        next: "10s_ending_ai_pioneer",
        require: { intelligence: 10, boldness: 8 },
        effects: { intelligence: 1 }
      },
      {
        text: "扩展到更多AI领域",
        next: "10s_ending_ai_empire",
        require: { intelligence: 10, charisma: 9 },
        effects: { funds: -1000000 }
      },
      {
        text: "接受巨头收购",
        next: "10s_ending_acquired",
        require: { charisma: 9 },
        effects: { funds: 20000000 }
      },
      {
        text: "专注核心技术，做小而美的公司",
        next: "10s_ending_steady_ai",
        effectsHint: "不求规模，求深度"
      }
    ]
  },

  "10s_ending_steady_ai": {
    chapter: "终章",
    title: "技术至上",
    isEnding: true,
    endingRank: "great",
    endingEra: "10s",
    endingTitle: "技术至上",
    text: `{narration:你选择不盲目扩张，而是专注于核心技术的深耕。}
{narration:你的AI公司虽然规模不大，但在计算机视觉的细分领域做到了行业顶尖。你们的技术被各大企业采用，成为行业标准的制定者之一。}
{system|系统:最终评价--辉煌。技术信仰者有自己的道路。}
{narration:你没有成为估值百亿的独角兽，但你的公司利润丰厚，团队精干，每个工程师都是行业的顶尖人才。}
{thought:改变世界的不一定是最大的公司，而是最好的技术。}`
  },

  "10s_ai_nlp": {
    chapter: "第三章 · 智能前夜",
    title: "自然语言处理",
    text: `{narration:你选择了自然语言处理方向。}
{narration:你研究的是机器翻译和文本理解。你知道，NLP在2010年还远不如CV成熟，但在未来十年会有巨大突破。}
{narration:你做了一个智能客服系统，利用NLP技术为企业提供自动化的客户服务。这在2012年还是非常超前的产品。}
{time:2014年}
{narration:你的智能客服产品在电商和金融领域获得了广泛应用。你的公司年营收超过一千万，是NLP商业化最成功的早期公司之一。}
{system|系统:NLP商业化取得初步成功。}
{narration:你知道，更大的机会还在后面。2017年Transformer架构的提出，将彻底改变NLP的格局。你需要为这个转折做好准备。}
{thought:Transformer、BERT、GPT……我知道这些技术将改变世界。如果我能在这些技术爆发前做好布局……}
{narration:你开始思考公司的技术路线图。}
{narration:你面临一个选择：是继续做应用层的NLP产品，还是投入资源研究底层的大模型？}
{thought:大模型需要海量算力和数据，投入巨大。但我知道这是未来的方向。}
{narration:你陷入了深思。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 1000000;
      engine.state.systemPoints += 200;
      state.stats.intelligence += 3;
    },
    choices: [
      {
        text: "投入大模型研究",
        next: "10s_ending_ai_pioneer",
        require: { intelligence: 10, boldness: 9 },
        effects: { funds: -800000, intelligence: 2 }
      },
      {
        text: "继续做应用层产品",
        next: "10s_ending_nlp_app"
      },
      {
        text: "做AI写作/内容生成工具",
        next: "10s_ending_ai_content",
        require: { intelligence: 9, charisma: 8 }
      }
    ]
  },

  "10s_ai_research": {
    chapter: "第三章 · 智能前夜",
    title: "学术研究",
    text: `{narration:你选择了学术研究路线。}
{narration:你考上了研究生，师从一位知名的机器学习教授。你在实验室里研究深度学习的前沿课题。}
{narration:凭借着对未来技术路线的了解，你的研究方向总是走在前沿。你发表了几篇高影响力的论文，在学术圈崭露头角。}
{time:2015年}
{narration:你博士毕业，面临选择：是留在学术界，还是去工业界？}
{narration:留在学术界，你可以继续做前沿研究，但收入有限。去工业界，你可以将研究转化为产品，收入丰厚。}
{system|系统:学术与工业各有优势。建议宿主根据长期目标选择。}
{narration:你知道，AI的未来既需要学术突破，也需要商业落地。你想了想，做出了决定。}
{thought:我知道大模型是未来的方向。如果我能在学术界建立声誉，再转到工业界做落地，可能是最好的路径。}
{narration:你思考着自己的职业规划。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 50000;
      engine.state.systemPoints += 200;
      state.stats.intelligence += 5;
      state.stats.reputation += 8;
    },
    choices: [
      {
        text: "留在学术界，做教授",
        next: "10s_ending_professor"
      },
      {
        text: "去大公司做AI研究",
        next: "10s_ending_ai_researcher",
        effects: { funds: 500000 }
      },
      {
        text: "创业，将研究商业化",
        next: "10s_ai_cv",
        require: { boldness: 8 },
        effects: { boldness: 1 }
      }
    ]
  },

  "10s_ai_application": {
    chapter: "第三章 · 智能前夜",
    title: "AI应用",
    text: `{narration:你选择了AI应用落地方向。}
{narration:你不做底层技术，而是用现有的AI技术解决具体行业的痛点。你的第一个产品是一个「智能推荐系统」，为电商和内容平台提供个性化推荐。}
{narration:你知道推荐系统在未来会成为所有内容平台的核心。你的产品正好切中了这个需求。}
{time:2014年}
{narration:你的推荐系统被多家中型电商和内容平台采用。你的公司年营收超过五百万，利润率超过50%。}
{system|系统:AI应用落地取得成功。}
{narration:你开始思考扩展方向：}
{narration:一，从推荐系统扩展到更多AI应用。}
{narration:二，做一个AI开发平台，让其他开发者可以使用你的AI能力。}
{narration:三，被大公司收购，加入更大的平台。}
{thought:AI应用的天花板取决于场景。如果能做一个AI开发平台，天花板会高很多。}
{narration:你权衡着各种选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 1000000;
      engine.state.systemPoints += 200;
      state.stats.intelligence += 2;
      state.stats.charisma += 2;
    },
    choices: [
      {
        text: "做AI开发平台",
        next: "10s_ending_ai_platform",
        require: { intelligence: 10, charisma: 9 },
        effects: { funds: -500000 }
      },
      {
        text: "深耕推荐系统",
        next: "10s_ending_recommendation"
      },
      {
        text: "扩展到更多AI应用",
        next: "10s_ending_ai_empire",
        require: { intelligence: 9, charisma: 9 },
        effects: { funds: -300000 }
      }
    ]
  },

  // ==================== 10年代结局 ====================
  "10s_ending_app_king": {
    isEnding: true,
    endingRank: "legendary",
    endingTitle: "App之王",
    endingEra: "10s",
    chapter: "终章",
    title: "App之王",
    text: `{narration:你成功将公司推上了上市之路。}
{narration:你的平台在垂直领域站稳了脚跟，日活用户超过三千万。2018年，你的公司在香港上市，市值超过两百亿。}
{system|系统:最终评价--传奇。}
{narration:你站在港交所的敲钟台上，看着大屏幕上跳动的股票代码，恍惚间想起了八年前那个在外包公司加班的夜晚。}
{thought:那时候我月薪三千，写着自己不感兴趣的代码。现在，我是一家上市公司的创始人。}
{narration:你的员工们在台下欢呼，赵明（如果你选了合伙人路线）或者你的核心团队站在你身边。}
{narration:你深吸一口气，敲响了那面铜锣。}
{narration:回声响彻大厅。这是你穿越以来，最辉煌的一刻。}
{system|系统:成就解锁：「App之王」。感谢游玩，宿主。}`,
    onEnter: (state, engine) => {
      engine.unlockAchievement({ id: "10s_app_king", name: "App之王", desc: "在10年代成为App时代的巨头" });
    }
  },

  "10s_ending_acquired": {
    isEnding: true,
    endingRank: "good",
    endingTitle: "功成身退",
    endingEra: "10s",
    chapter: "终章",
    title: "功成身退",
    text: `{narration:你接受了巨头的收购，拿着巨额现金退出了战场。}
{narration:你用一部分钱做了投资，投了几个你看好的项目。另一部分用来改善生活。}
{system|系统:最终评价--美好。}
{narration:你成了一个低调的投资人。你偶尔会出席一些行业活动，分享自己的创业经验。但更多时候，你享受着自由自在的生活。}
{narration:你坐在自己海边的别墅里，看着窗外的海浪，心中平静。}
{thought:有人说我卖早了。但我觉得，能在三十岁前实现财务自由，已经很幸运了。}
{narration:你笑了笑，拿起手机刷了刷新闻。新的创业浪潮正在涌动，但这一次，你选择做一个旁观者。}`
  },

  "10s_ending_strategic_partner": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "战略合作者",
    endingEra: "10s",
    chapter: "终章",
    title: "战略合作者",
    text: `{narration:你接受了巨头的战略投资，成为了其生态的一部分。}
{narration:你的公司保持着独立运营，但在流量、资源、技术上得到了巨头的全方位支持。你的业务在巨头的加持下快速扩张。}
{system|系统:最终评价--辉煌。}
{narration:到了2018年，你的公司估值超过五十亿，是巨头生态中最成功的合作伙伴之一。你个人持股价值数十亿。}
{narration:你站在巨头的年会上，作为「年度最佳生态伙伴」上台领奖。台下掌声雷动。}
{thought:不是每个人都需要做主角。做一个强大的配角，也是一种成功。}
{narration:你微笑着举起奖杯，向台下致意。}`
  },

  "10s_ending_commercialized": {
    isEnding: true,
    endingRank: "neutral",
    endingTitle: "资本的游戏",
    endingEra: "10s",
    chapter: "终章",
    title: "资本的游戏",
    text: `{narration:你向资本妥协，加速商业化。}
{narration:你的公司开始疯狂追求营收和利润。广告满天飞，付费墙到处竖，用户体验直线下滑。}
{system|系统:最终评价--平凡。}
{narration:短期来看，你的营收确实增长了。但用户流失也越来越严重。你的公司变成了一家「赚钱但没人喜欢」的公司。}
{narration:到了2018年，你的公司虽然盈利，但增长停滞。投资人开始失去耐心，竞争对手趁机抢走了你的用户。}
{thought:我向资本妥协的那一刻，就输了。赚钱容易，但做好产品很难。}
{narration:你坐在办公室里，看着不断下滑的数据，心中苦涩。}`
  },

  "10s_ending_product_first": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "产品至上",
    endingEra: "10s",
    chapter: "终章",
    title: "产品至上",
    text: `{narration:你坚持产品优先，拒绝了投资人的过度商业化要求。}
{narration:你用更慢但更健康的方式增长。你的产品口碑极好，用户忠诚度远超同行。}
{system|系统:最终评价--辉煌。}
{narration:到了2018年，当同行们因为过度商业化而流失用户时，你的产品反而因为良好的口碑迎来了增长。你的公司虽然规模不是最大，但用户满意度和留存率行业第一。}
{narration:你最终以一种健康的方式实现了商业化--不是靠骚扰用户，而是靠提供真正的价值。}
{narration:你站在公司的产品评审会上，看着团队展示的新功能，微微点头。}
{thought:做正确的事，而不是容易的事。这是我作为穿越者最后的坚持。}
{narration:你微微笑了。这是你选择的道路。}`
  },

  "10s_ending_community_app": {
    isEnding: true,
    endingRank: "good",
    endingTitle: "社区产品",
    endingEra: "10s",
    chapter: "终章",
    title: "社区产品",
    text: `{narration:你深耕图片社区，做出了一个有调性的兴趣社交平台。}
{narration:虽然规模不如后来的短视频巨头，但你的社区有着极高的用户粘性和独特的文化氛围。}
{system|系统:最终评价--美好。}
{narration:到了2018年，你的社区月活超过两千万，虽然不是最大的社交平台，但被认为是最有「灵魂」的。}
{narration:你的用户们自发地维护着社区的文化，抵制着低质内容和过度商业化。你的社区成了一个「互联网乌托邦」。}
{thought:也许我成不了巨头，但我做了一个让用户真正热爱的产品。}
{narration:你坐在办公室里，翻看着用户的反馈邮件，微微笑了。}`
  },

  "10s_ending_game_mogul": {
    isEnding: true,
    endingRank: "legendary",
    endingTitle: "手游大亨",
    endingEra: "10s",
    chapter: "终章",
    title: "手游大亨",
    text: `{narration:你提前布局中重度手游，在2014年手游爆发期占据了先机。}
{narration:你的公司推出了一款MMORPG手游，凭借着对玩家心理的精准把握和优秀的游戏设计，一炮而红。月流水突破一亿。}
{narration:到了2018年，你的游戏公司拥有多款月流水过亿的手游，年营收超过五十亿。你成了中国手游行业的头部企业家。}
{system|系统:最终评价--传奇。}
{narration:你的公司成功上市，市值超过三百亿。你从一个写休闲游戏的外包程序员，成长为游戏行业的巨头。}
{narration:你站在公司年会的舞台上，看着台下的几千名员工，心中豪迈。}
{thought:八年前，我用一个月薪3000的业余时间写了第一个消除游戏。}
{narration:你举起酒杯，向全场致意。}`,
    onEnter: (state, engine) => {
      engine.unlockAchievement({ id: "10s_game", name: "手游大亨", desc: "在10年代成为手游行业巨头" });
    }
  },

  "10s_ending_casual_king": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "休闲游戏之王",
    endingEra: "10s",
    chapter: "终章",
    title: "休闲游戏之王",
    text: `{narration:你深耕休闲游戏，做出了一个又一个爆款。}
{narration:你的游戏以「简单、上瘾、解压」著称，在全球应用商店的下载榜上长期霸榜。}
{system|系统:最终评价--辉煌。}
{narration:到了2018年，你的休闲游戏公司年营收超过十亿，是全球最大的休闲游戏开发商之一。你的游戏被翻译成三十多种语言，全球月活超过一亿。}
{narration:你坐在办公室里，看着后台全球各地的数据，心中感慨。}
{thought:虽然没有做中重度游戏那么风光，但休闲游戏才是真正的大众市场。}
{narration:你微微笑了。这是你选择的赛道，你赢了。}`
  },

  "10s_ending_game_platform": {
    isEnding: true,
    endingRank: "legendary",
    endingTitle: "游戏发行平台",
    endingEra: "10s",
    chapter: "终章",
    title: "游戏发行平台",
    text: `{narration:你转型做游戏发行平台，帮助中小游戏开发者发行和推广他们的作品。}
{narration:你的平台汇聚了上千款游戏和数百万玩家，成了中国最大的第三方游戏发行平台之一。}
{narration:到了2018年，你的平台年营收超过二十亿，帮助了无数独立游戏开发者实现了梦想。}
{system|系统:最终评价--传奇。}
{narration:你被业界称为「中国独立游戏的守护者」。很多经典的游戏都是通过你的平台被发现的。}
{narration:你站在游戏开发者大会的舞台上，台下坐满了你帮助过的开发者。}
{thought:做游戏让我快乐，但帮助别人做游戏，让我更快乐。}
{narration:你微笑着说：「下一个爆款，也许就在你们中间。」}`,
    onEnter: (state, engine) => {
      engine.unlockAchievement({ id: "10s_platform", name: "游戏平台", desc: "打造游戏发行平台" });
    }
  },

  "10s_ending_video_king": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "短视频之王",
    endingEra: "10s",
    chapter: "终章",
    title: "短视频之王",
    text: `{narration:你继续做个人大V，在短视频领域持续输出高质量内容。}
{narration:到了2018年，你在各大平台的粉丝总数超过两千万，是中国最具影响力的科技内容创作者之一。}
{system|系统:最终评价--辉煌。}
{narration:你的年收入超过一千万，主要来自品牌合作、内容付费和平台分成。你成了「内容创业」的标杆人物。}
{narration:你的视频影响了无数人。很多年轻人因为看了你的视频，选择了互联网和科技行业。}
{narration:你坐在自己的工作室里，剪辑着新的一期视频。}
{thought:从月薪三千的程序员，到千万粉丝的内容创作者。内容改变了我的人生。}
{narration:你点击发布，看着播放量再次飙升，微微笑了。}`
  },

  "10s_ending_mcn_boss": {
    isEnding: true,
    endingRank: "legendary",
    endingTitle: "MCN大佬",
    endingEra: "10s",
    chapter: "终章",
    title: "MCN大佬",
    text: `{narration:你成立了MCN机构，签约和孵化了大量内容创作者。}
{narration:凭借着对未来内容趋势的精准判断，你孵化了一个又一个爆款账号。你的MCN签约了超过两百位创作者，总粉丝量超过一亿。}
{narration:到了2018年，你的MCN年营收超过两亿，是中国最大的MCN机构之一。}
{system|系统:最终评价--传奇。}
{narration:你被业界称为「网红制造机」。你的MCN培养出了无数头部主播和短视频博主，他们中的很多人都是从零开始，被你一手发掘和培养的。}
{narration:你站在MCN的年会上，看着台下一张张年轻而充满希望的面孔，心中感慨。}
{thought:从一个人做内容，到管理几百个创作者。这条路走了六年。}
{narration:你举起酒杯：「让我们一起，创造下一个时代的内容。」}`,
    onEnter: (state, engine) => {
      engine.unlockAchievement({ id: "10s_mcn", name: "网红制造机", desc: "打造MCN帝国" });
    }
  },

  "10s_ending_video_tool": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "视频工具",
    endingEra: "10s",
    chapter: "终章",
    title: "视频工具",
    text: `{narration:你转型做短视频工具，为内容创作者提供剪辑、特效、配乐等一站式服务。}
{narration:你的工具凭借着简单易用和强大的功能，迅速成为了短视频创作者的必备工具。}
{system|系统:最终评价--辉煌。}
{narration:到了2018年，你的视频工具月活超过三千万，是全球最大的短视频创作工具之一。你的公司估值超过十亿。}
{narration:你成了「创作者经济」的基础设施提供者。无数爆款视频都是用你的工具制作的。}
{narration:你坐在办公室里，看着后台不断增长的数据，心中满足。}
{thought:不做内容的创作者，而做创作者的工具。这是更高维的生意。}
{narration:你微微笑了。}`
  },

  "10s_ending_live_king": {
    isEnding: true,
    endingRank: "good",
    endingTitle: "直播之王",
    endingEra: "10s",
    chapter: "终章",
    title: "直播之王",
    text: `{narration:你继续做头部主播，在直播领域保持着极高的影响力。}
{narration:你的直播间同时在线人数稳定在二十万以上，每月收入超过一百万。你成了直播平台的「一哥」。}
{system|系统:最终评价--美好。}
{narration:虽然直播行业在2018年后开始降温，但你凭借着优质的内容和忠实的粉丝群体，依然保持着头部地位。}
{narration:你开始尝试直播带货，再一次踩准了风口。你的带货直播间成了行业标杆，单场销售额经常破亿。}
{thought:从科技脱口秀到直播带货，内容的形式在变，但影响力的本质没变。}
{narration:你坐在直播间里，对着镜头微笑：「家人们，今天给大家带来一款好产品……」}`
  },

  "10s_ending_text_master": {
    isEnding: true,
    endingRank: "neutral",
    endingTitle: "图文老兵",
    endingEra: "10s",
    chapter: "终章",
    title: "图文老兵",
    text: `{narration:你继续深耕图文内容，没有转型视频。}
{narration:虽然图文的红利期已过，但你的公众号矩阵依然有着稳定的读者群。你靠着忠实的粉丝和高质量的内容，维持着可观的收入。}
{system|系统:最终评价--平凡。}
{narration:到了2018年，你的年收入稳定在五十万左右。虽然不如短视频大V那么风光，但也过着体面的生活。}
{narration:你有时会想，如果当初转型做短视频，结果会不会不同。但你很快释然了。}
{thought:每个时代有每个时代的红利。我抓住了图文的红利，已经比大多数人幸运了。}
{narration:你打开电脑，开始写今天的推送。文字是你的武器，也是你的信仰。}`
  },

  "10s_ending_knowledge_paid": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "知识付费",
    endingEra: "10s",
    chapter: "终章",
    title: "知识付费",
    text: `{narration:你转型做知识付费，开设了线上课程和付费社群。}
{narration:你的课程以「互联网创业实战」为主题，结合了你的亲身经历和对行业的深刻洞察。课程上线后大受欢迎，单课销售额超过五百万。}
{system|系统:最终评价--辉煌。}
{narration:到了2018年，你的知识付费业务年收入超过一千万。你成了知识付费领域的头部创作者之一。}
{narration:你的课程帮助了无数创业者。很多学员后来成了行业精英，他们会回来感谢你。}
{narration:你站在线下训练营的讲台上，看着台下一双双渴望知识的眼睛，心中温暖。}
{thought:把知识变成价值，把经验变成财富。这是我找到的最好的路。}
{narration:你微笑着开始了新的一课。}`
  },

  "10s_ending_sharing_empire": {
    isEnding: true,
    endingRank: "legendary",
    endingTitle: "共享帝国",
    endingEra: "10s",
    chapter: "终章",
    title: "共享帝国",
    text: `{narration:你接受投资，将共享充电宝业务推向全国。}
{narration:凭借着先发优势和精细化运营，你的公司在全国铺设了超过十万个点位，日订单超过五十万。你成了共享充电宝行业的绝对龙头。}
{narration:到了2018年，当共享单车泡沫破裂时，你的充电宝业务依然稳健盈利。你的公司年营收超过五亿，净利润超过一亿。}
{system|系统:最终评价--传奇。}
{narration:你成功在纳斯达克上市，市值超过五十亿。你成了「共享经济」中为数不多的真正赚到钱的企业家。}
{narration:你站在纽约时代广场，看着大屏幕上自己公司的广告，心中感慨。}
{thought:当所有人都在追逐共享单车的风口时，我选择了不起眼的充电宝。最终，不起眼的才是最赚钱的。}
{narration:你微微笑了。这是你作为穿越者最正确的判断之一。}`,
    onEnter: (state, engine) => {
      engine.unlockAchievement({ id: "10s_sharing", name: "共享帝国", desc: "在共享经济浪潮中成为最终赢家" });
    }
  },

  "10s_ending_sharing_exit": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "及时套现",
    endingEra: "10s",
    chapter: "终章",
    title: "及时套现",
    text: `{narration:你在泡沫破裂前成功将公司卖给了巨头，套现离场。}
{narration:你的判断再次被验证--在你卖出后不久，共享经济泡沫破裂，无数公司倒闭。而你拿着数千万的现金，全身而退。}
{system|系统:最终评价--辉煌。}
{narration:你用套现的钱做了投资，投了几个你看好的项目。到了2018年，你的投资组合价值翻了好几倍。}
{narration:你成了一个低调的投资人，过着自由自在的生活。}
{thought:在别人贪婪时恐惧，在别人恐惧时贪婪。这是穿越者最大的优势。}
{narration:你坐在海边别墅的阳台上，喝着咖啡看书。阳光正好。}`
  },

  "10s_ending_sharing_regional": {
    isEnding: true,
    endingRank: "good",
    endingTitle: "区域之王",
    endingEra: "10s",
    chapter: "终章",
    title: "区域之王",
    text: `{narration:你坚持区域运营，没有接受外部资本做全国扩张。}
{narration:你的共享充电宝业务在江城及周边城市深耕，占据了区域市场的绝对优势。}
{system|系统:最终评价--美好。}
{narration:到了2018年，你的公司虽然在规模上不是全国最大，但在区域内无人能敌。年营收稳定在五千万，净利润超过一千万。}
{narration:你过着安稳而富足的生活，不用面对全国扩张的压力和资本的催促。}
{thought:不是每个生意都需要做到全国。做一个区域之王，也挺好的。}
{narration:你坐在自己的办公室里，看着稳健的财务数据，微微笑了。}`
  },

  "10s_ending_sharing_survivor": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "行业幸存者",
    endingEra: "10s",
    chapter: "终章",
    title: "行业幸存者",
    text: `{narration:你在共享单车泡沫中幸存了下来，成了行业的最终赢家之一。}
{narration:你的公司通过收购倒闭竞品的资产，市场份额不降反升。到了2018年底，你成了全国前三的共享单车品牌。}
{system|系统:最终评价--辉煌。}
{narration:你开始优化运营模型，提高单车利用率，降低损耗率。你的公司是行业内第一家实现单城盈利的企业。}
{narration:你站在城市的街头，看着一排排整齐的单车，心中感慨。}
{thought:当所有人都在疯狂的时候，保持理性是最难的。但我做到了。}
{narration:你微微笑了。有时候，活着本身就是最大的胜利。}`
  },

  "10s_ending_bike_crash": {
    isEnding: true,
    endingRank: "bad",
    endingTitle: "泡沫破裂",
    endingEra: "10s",
    chapter: "终章",
    title: "泡沫破裂",
    text: `{narration:你紧急出售了公司，但价格已经大打折扣。}
{narration:曾经的百亿估值，最终只卖出了两千万。你的投资人血本无归，你个人也损失惨重。}
{system|系统:最终评价--遗憾。}
{narration:你看着新闻里关于共享单车泡沫破裂的报道，心中苦涩。成堆的废弃单车堆积在城市角落，成了这个疯狂时代最讽刺的注脚。}
{thought:我知道泡沫会破裂，但我没能控制住自己的贪婪。}
{narration:你用剩余的钱重新开始，但这一次，你变得更加谨慎了。}
{narration:也许，失败也是一种成长。}`
  },

  "10s_ending_bike_tragic": {
    isEnding: true,
    endingRank: "tragic",
    endingTitle: "一地鸡毛",
    endingEra: "10s",
    chapter: "终章",
    title: "一地鸡毛",
    text: `{narration:你坚持不卖，试图力挽狂澜。}
{narration:但资金链断裂的速度远超你的想象。三个月后，你的公司宣告破产。}
{narration:数百万辆单车成了城市的垃圾，你的名字成了「共享经济泡沫」的代名词。}
{system|系统:最终评价--悲剧。}
{narration:你背负着巨额债务，从「创业明星」变成了「失信被执行人」。}
{narration:你站在堆满废弃单车的垃圾场前，看着曾经引以为豪的产品变成了废铁，眼中满是苦涩。}
{thought:我以为我能改变结局。但有些泡沫，注定要破裂。}
{narration:你转身离开，背影在夕阳下拉得很长。这一次，你输得很彻底。}`,
    onEnter: (state, engine) => {
      engine.unlockAchievement({ id: "10s_tragic", name: "泡沫之子", desc: "在共享经济泡沫中失败" });
    }
  },

  "10s_ending_bike_fraud": {
    isEnding: true,
    endingRank: "hidden",
    endingTitle: "金蝉脱壳",
    endingEra: "10s",
    chapter: "终章",
    title: "金蝉脱壳",
    text: `{narration:你选择了个人套现，放弃公司。}
{narration:在公司破产前，你通过各种方式转移了个人资产。当公司最终倒闭时，投资人血本无归，而你却全身而退，甚至还赚了不少。}
{system|系统:最终评价--隐藏结局。}
{system|系统:警告--宿主的行为涉嫌违法违规。本系统不鼓励此类行为。}
{narration:你拿着钱出国了，在东南亚的一个小岛上过着隐姓埋名的生活。}
{narration:你每天坐在海边，看着日落。海风拂面，椰树摇曳。这里是天堂，也是牢笼。}
{thought:我逃出来了。但我永远回不去了。}
{narration:你看着手机上的新闻--曾经的合伙人被追债，投资人血本无归。你关掉了手机，闭上眼睛。}
{narration:海浪声很大，大到可以淹没一切。但你心里清楚，有些东西，是海浪冲不走的。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 50000000;
      engine.unlockAchievement({ id: "10s_hidden", name: "金蝉脱壳", desc: "发现隐藏结局" });
    }
  },

  "10s_ending_angel_investor": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "天使投资人",
    endingEra: "10s",
    chapter: "终章",
    title: "天使投资人",
    text: `{narration:你用赚来的钱转型做天使投资人。}
{narration:凭借着对未来的了解，你投出了多个明星项目。你知道哪些赛道会火，哪些团队有潜力。你的投资回报率远超行业平均。}
{system|系统:最终评价--辉煌。}
{narration:到了2018年，你的投资组合中有五个独角兽，总回报超过十亿。你成了中国最成功的天使投资人之一。}
{narration:你的投资风格是「投人投趋势」--你更看重创业者的品质和行业的长期趋势。这种风格让你投出了很多别人看不懂但后来大成的项目。}
{narration:你坐在咖啡厅里，对面坐着一个年轻创业者，正在兴奋地讲述他的AI项目。你听着，微微点头。}
{thought:当年我也是这样，坐在咖啡厅里，给人讲我的创业梦想。}
{narration:「这个项目，我投了。」}`
  },

  "10s_ending_ai_pioneer": {
    isEnding: true,
    endingRank: "legendary",
    endingTitle: "AI先驱",
    endingEra: "10s",
    chapter: "终章",
    title: "AI先驱",
    text: `{narration:你投入大模型研究，在别人还没意识到AI潜力的时候就布局了未来。}
{narration:当2017年Transformer论文发表时，你的团队已经有了充足的技术积累。你是国内最早研究大模型的公司之一。}
{narration:到了2018年，你的AI公司在计算机视觉和自然语言处理两个领域都处于领先地位。你的大模型研究取得了突破性进展。}
{system|系统:最终评价--传奇。}
{narration:你的公司估值超过一百亿，是中国AI行业的领军企业。你的技术被应用在安防、医疗、金融、教育等各个领域。}
{narration:你站在公司的AI实验室里，看着服务器集群上跑着的大模型训练任务，心中豪迈。}
{thought:当所有人都在追逐移动互联网的红利时，我选择了AI这条路。现在，时间证明我是对的。}
{narration:你知道，AI的故事才刚刚开始。未来还有更大的浪潮在等着你。}
{system|系统:成就解锁：「AI先驱」。感谢游玩，宿主。}`,
    onEnter: (state, engine) => {
      engine.unlockAchievement({ id: "10s_ai", name: "AI先驱", desc: "在10年代成为AI行业先驱" });
    }
  },

  "10s_ending_ai_empire": {
    isEnding: true,
    endingRank: "legendary",
    endingTitle: "AI帝国",
    endingEra: "10s",
    chapter: "终章",
    title: "AI帝国",
    text: `{narration:你将AI技术扩展到多个领域，打造了一个AI帝国。}
{narration:你的公司不仅有计算机视觉和NLP，还布局了推荐系统、自动驾驶、机器人、AI芯片。你建立了一个覆盖AI全产业链的技术帝国。}
{narration:到了2018年，你的AI集团估值超过两百亿，员工超过五千人。你成了中国AI产业的标志性人物。}
{system|系统:最终评价--传奇。}
{narration:你被《时代》杂志评为「全球AI领军人物」。你的公司被业界称为「中国AI的黄埔军校」，培养了大量AI人才。}
{narration:你站在公司的展厅里，看着墙上展示的各种AI应用案例，心中感慨。}
{thought:八年前，我只是一个在外包公司写代码的程序员。现在，我在改变世界。}
{narration:你深吸一口气，转身走向实验室。AI的未来，还有无限可能。}`,
    onEnter: (state, engine) => {
      engine.unlockAchievement({ id: "10s_ai_empire", name: "AI帝国", desc: "打造AI全产业链帝国" });
    }
  },

  "10s_ending_nlp_app": {
    isEnding: true,
    endingRank: "good",
    endingTitle: "NLP应用",
    endingEra: "10s",
    chapter: "终章",
    title: "NLP应用",
    text: `{narration:你继续做NLP应用层产品，没有投入大模型研究。}
{narration:你的智能客服和文本分析产品在行业内保持着领先地位。虽然技术壁垒不如大模型那么高，但商业化更加成熟。}
{system|系统:最终评价--美好。}
{narration:到了2018年，你的公司年营收超过两亿，利润稳定。你是NLP应用领域最成功的公司之一。}
{narration:虽然你没有成为大模型时代的先驱，但你的应用层产品服务了数百万用户和数千家企业。}
{thought:不是每个人都需要做底层技术。把技术变成产品，解决实际问题，也很有价值。}
{narration:你坐在办公室里，看着产品后台稳定运行的数据，心中踏实。}`
  },

  "10s_ending_ai_content": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "AI内容生成",
    endingEra: "10s",
    chapter: "终章",
    title: "AI内容生成",
    text: `{narration:你做了一个AI写作和内容生成工具。}
{narration:这个工具利用NLP技术，帮助用户自动生成文章、文案、邮件等内容。在2016年，这是一个非常超前的产品。}
{narration:凭借着先发优势和你对内容创作的理解，你的产品很快获得了大量用户。}
{system|系统:最终评价--辉煌。}
{narration:到了2018年，你的AI内容生成工具月活超过五百万，年营收超过一亿。你的公司估值超过十亿。}
{narration:你的产品被内容创作者、营销人员、企业广泛使用。你成了「AI+内容」领域的先驱。}
{narration:你坐在办公室里，看着用户用你的工具生成的内容，心中感慨。}
{thought:AI不会取代创作者，但会赋能创作者。我做的就是这个赋能的工具。}
{narration:你微微笑了。}`
  },

  "10s_ending_professor": {
    isEnding: true,
    endingRank: "good",
    endingTitle: "AI教授",
    endingEra: "10s",
    chapter: "终章",
    title: "AI教授",
    text: `{narration:你留在学术界，成为了一名大学教授。}
{narration:你在深度学习和AI领域发表了大量高影响力论文，培养了数十名博士和硕士。你的学生遍布各大AI公司和研究机构。}
{system|系统:最终评价--美好。}
{narration:到了2018年，你成了国内AI领域最有影响力的学者之一。你的研究经费充足，实验室设备先进，团队强大。}
{narration:虽然你的收入不如工业界的同行，但你在学术界享有崇高的声誉。你的名字被写进了教科书。}
{thought:不是所有成功都需要用钱来衡量。培养人才、推动科学进步，这才是真正的价值。}
{narration:你站在讲台上，给新一届研究生上第一堂课。台下是一双双渴望知识的眼睛。}
{narration:你微笑着说：「欢迎来到AI的世界。」}`
  },

  "10s_ending_ai_researcher": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "首席科学家",
    endingEra: "10s",
    chapter: "终章",
    title: "首席科学家",
    text: `{narration:你去了大公司做AI研究，成为了首席科学家。}
{narration:你领导着公司的AI研究院，拥有顶级的算力和数据资源。你的研究在多个方向取得了突破。}
{system|系统:最终评价--辉煌。}
{narration:到了2018年，你成了中国工业界最有影响力的AI研究者之一。你的团队发表的论文在国际顶会上屡获佳绩，你的技术被应用在公司的核心产品中。}
{narration:你拿着丰厚的薪酬和股权，同时还能做自己热爱的研究。这是学术和工业的最佳结合。}
{thought:在大公司做研究，有资源、有平台、有影响力。这是最适合我的路。}
{narration:你站在公司的AI峰会上，做主题演讲。台下坐满了行业精英。}
{narration:你微笑着说：「AI的未来，才刚刚开始。」}`
  },

  "10s_ending_ai_platform": {
    isEnding: true,
    endingRank: "legendary",
    endingTitle: "AI平台",
    endingEra: "10s",
    chapter: "终章",
    title: "AI平台",
    text: `{narration:你做了一个AI开发平台，让其他开发者可以使用你的AI能力。}
{narration:你的平台提供了计算机视觉、自然语言处理、语音识别等AI能力的API，开发者只需要几行代码就能调用。}
{narration:这个模式后来被称为「AI即服务」。你是中国最早做AI平台的公司之一。}
{system|系统:最终评价--传奇。}
{narration:到了2018年，你的AI平台服务了超过十万开发者和数千家企业。你的公司估值超过五十亿，是中国AI基础设施的提供者之一。}
{narration:你站在公司的开发者大会上，看着台下坐满的开发者，心中豪迈。}
{thought:做AI应用只能服务一个行业，做AI平台可以服务所有行业。这是更高维的生意。}
{narration:你微笑着宣布：「我们的AI平台，今天正式开放给所有开发者。」}
{narration:台下掌声雷动。}`,
    onEnter: (state, engine) => {
      engine.unlockAchievement({ id: "10s_ai_platform", name: "AI平台", desc: "打造AI开发平台" });
    }
  },

  "10s_ending_recommendation": {
    isEnding: true,
    endingRank: "good",
    endingTitle: "推荐系统专家",
    endingEra: "10s",
    chapter: "终章",
    title: "推荐系统专家",
    text: `{narration:你深耕推荐系统，成为了行业最顶尖的推荐系统服务商。}
{narration:你的推荐系统被多家头部电商和内容平台采用，每天处理数十亿次推荐请求。}
{system|系统:最终评价--美好。}
{narration:到了2018年，你的公司年营收超过五千万，利润率超过60%。推荐系统是你的核心壁垒，竞争对手很难复制。}
{narration:你成了一个低调但极其赚钱的技术公司创始人。}
{narration:你坐在办公室里，看着后台实时跳动的推荐数据，心中踏实。}
{thought:推荐系统看似简单，但做到极致就是一门大生意。}
{narration:你微微笑了。这是你选择的路，一条「闷声发大财」的路。}`
  }
});
