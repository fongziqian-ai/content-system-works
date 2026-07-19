// ============================================================
//  逆流 · 穿越逆袭系统 - 2000年代剧情线
// ============================================================

registerNodes({
  // ==================== 到达 ====================
  "00s_arrival": {
    chapter: "第一章 · 2000",
    title: "千禧年",
    text: `{narration:你睁开眼睛，发现自己坐在一间逼仄的格子间里。}
{narration:电脑屏幕上是一个Excel表格，旁边放着一杯已经凉了的茶。墙上贴着一张日历--2000年3月。}
{thought:穿越成功了。这一次，我成了林远，24岁，大学毕业后在一家小贸易公司做业务员，月薪800块。}
{system|系统:穿越完成。宿主已成功附身于载体「林远」。}
{system|系统:当前时间：2000年3月20日。地点：东海市。}
{narration:你环顾四周。办公室里还在用着奔腾处理器的台式机，同事们正围着收音机听新闻。窗外，东海市的天际线还没有那么多高楼。}
{narration:你打开电脑，拨号上网。那令人窒息的「吱吱」声过后，浏览器缓缓打开了新浪的首页。}
{thought:2000年……互联网泡沫正在破裂，但中国的互联网才刚刚开始。}
{narration:你的脑海中闪过无数名字：马化腾的QQ刚改名叫这个不久，马云还在湖畔花园创业，李彦宏刚从硅谷回国准备做搜索，刘强东还在中关村卖光盘……}
{thought:这些未来的巨头们，现在还都是籍籍无名的小人物。而我，手握未来二十年的记忆。}
{system|系统:主线任务已更新：在互联网或房地产浪潮中站稳脚跟。}
{narration:下班后，你走在东海市的街头。这座城市正在经历剧变--到处是工地，到处是机会。}
{dialogue|同事:林远，周末去网吧不？现在流行一个叫OICQ的聊天软件，可好玩了。}
{narration:你微微一笑。OICQ？你知道它后来会变成市值万亿的腾讯。}
{thought:但我现在只是一个月薪800的业务员。要钱没钱，要人没人。该怎么起步？}
{narration:你想了想，这个年代的机遇主要集中在几个方向。你需要做出选择。}`,
    choices: [
      { text: "观察市场，寻找最佳切入点", next: "00s_choice_1", effects: { intelligence: 1 } },
      { text: "先攒点钱再说", next: "00s_choice_1", effects: { funds: 200 }, effectsHint: "资金+200" }
    ]
  },

  // ==================== 第一选择 ====================
  "00s_choice_1": {
    chapter: "第一章 · 2000",
    title: "风口之上",
    text: `{narration:经过几天的观察和思考，你理清了思路。2000年的中国，最大的机遇集中在四个方向。}
{narration:第一，互联网。虽然全球互联网泡沫正在破裂，但中国的互联网普及率还很低，增长空间巨大。做社交、做门户、做游戏，都有可能成为下一个巨头。}
{narration:第二，电子商务。淘宝还没成立，但网上购物的种子已经埋下。如果能提前布局电商，未来可期。}
{narration:第三，房地产。住房商品化刚刚全面推开，未来十五年是中国房地产的黄金时代。现在入手，闭着眼睛都能赚钱。}
{narration:第四，内容创作。天涯论坛、博客正在兴起，自媒体时代即将到来。如果能成为第一批内容创作者，影响力不可估量。}
{system|系统:宿主，每条路都有其独特的机遇和风险。请根据自身优势选择。}
{narration:你坐在出租屋里，看着窗外东海市的夜景，做出了决定。}`,
    choices: [
      { text: "💻 辞职创业，做互联网", next: "00s_internet_1", hint: "高风险高回报，需要智力和胆识" },
      { text: "🛒 布局电商，做线上生意", next: "00s_ecom_1", hint: "新兴赛道，需要眼光和执行力" },
      { text: "🏠 投资房地产", next: "00s_realestate_1", hint: "稳赚不赔，需要资金", require: { boldness: 6 }, effectsHint: "需要胆识≥6" },
      { text: "✍️ 做内容创作", next: "00s_content_1", hint: "轻资产，需要智力和魅力" }
    ]
  },

  // ==================== A线：互联网创业 ====================
  "00s_internet_1": {
    chapter: "第二章 · 代码与梦想",
    title: "辞职",
    text: `{narration:你递交了辞职信。老板很惊讶，同事们都觉得你疯了--2000年的互联网泡沫正在破裂，多少人避之不及。}
{dialogue|老板:林远，你疯了吗？现在互联网公司天天倒闭，你一个业务员跑去做什么互联网？}
{dialogue|你:正因为大家都在逃离，才是最好的入场时机。}
{narration:你收拾好东西，走出了公司大门。阳光照在脸上，你感觉自己从未如此清醒。}
{thought:2000年，互联网泡沫破裂，无数公司倒闭。但这也意味着，泡沫挤掉之后，真正的价值才会浮现。}
{narration:问题是，你虽然知道未来的方向，但编程技术有限。林远大学学的是国际贸易，对代码一窍不通。}
{narration:你有两个选择：一是自学编程，从零开始做产品；二是找到一个技术合伙人，你负责方向和运营，他负责技术。}
{narration:你知道几个后来成为大佬的程序员，现在还在大学里或者小公司打工。如果能找到他们……}
{system|系统:建议宿主合理分配资源。技术能力是互联网创业的核心壁垒。}
{narration:你决定先去网吧和大学校园转转，寻找可能的合作伙伴。}
{narration:在东海大学的BBS上，你看到了一个帖子：「寻志同道合者，一起做点改变世界的事」。发帖人叫「码农小赵」，自称计算机系大四学生，精通C++和Java，正在做一个即时通讯工具的原型。}
{thought:即时通讯……2000年，QQ已经有了，但体验还很差。如果做一个更好的……不对，我不该和腾讯硬碰硬。应该做垂直领域的社交，或者干脆做游戏。}
{narration:你给「码农小赵」发了站内信。}`,
    choices: [
      { text: "约见小赵，聊聊合作", next: "00s_internet_partner", effects: { charisma: 1 } },
      { text: "先自学编程，自己动手", next: "00s_internet_self", require: { intelligence: 8 }, effectsHint: "需要智力≥8" },
      { text: "换个方向，做网站导航", next: "00s_internet_portal", effects: { intelligence: 1 } }
    ]
  },

  "00s_internet_partner": {
    chapter: "第二章 · 代码与梦想",
    title: "合伙人",
    text: `{narration:你在大学旁边的小饭馆见到了「码农小赵」。}
{narration:他真名叫赵明，瘦瘦高高，戴着一副厚厚的眼镜，说话时总是习惯性地推眼镜。他面前放着一台旧笔记本电脑，屏幕上是密密麻麻的代码。}
{dialogue|赵明:你就是发站内信的那位？你说你对互联网有独到的见解？}
{dialogue|你:我知道即时通讯是未来，但我不建议和QQ正面竞争。腾讯现在虽然小，但它的用户增长速度很恐怖。}
{dialogue|赵明:那你觉得该做什么？}
{narration:你思考了一下。你知道未来最赚钱的互联网赛道是游戏和电商。社交虽然大，但赢者通吃，腾讯的壁垒太高。}
{dialogue|你:两个方向。一是做网页游戏，现在还几乎没有人在做，但未来这是一个百亿级的市场。二是做垂直社区，先聚集用户，再想办法变现。}
{narration:赵明听你分析得头头是道，眼睛越来越亮。}
{dialogue|赵明:你说的网页游戏……我之前确实没想过。但仔细一想，如果能用浏览器直接玩游戏，不需要下载安装，确实有市场。}
{narration:你们聊了整整一个下午。赵明的技术能力极强，而你的未来视野和对市场的判断让他心服口服。}
{system|系统:检测到潜在核心团队成员。}
{narration:最终，赵明同意和你合伙。你们在出租屋里成立了公司，你负责方向和运营，赵明负责技术。}
{thought:万事俱备，只欠资金。}
{narration:你们凑了全部积蓄，加起来不到一万块。这点钱要做互联网公司，杯水车薪。}
{narration:你开始思考融资。2000年的风险投资在中国还很罕见，但你知道，有一些早期基金正在寻找项目。}`,
    onEnter: (state, engine) => {
      engine.state.relationships['zhao_ming'] = { name: '赵明（技术合伙人）', level: 60 };
      state.stats.connections += 2;
    },
    choices: [
      {
        text: "找天使投资",
        next: "00s_internet_funding",
        require: { charisma: 7 },
        effects: { charisma: 1 },
        effectsHint: "需要魅力≥7"
      },
      {
        text: "先做一个简单产品，用收入养团队",
        next: "00s_internet_mvp",
        effects: { intelligence: 1 }
      },
      {
        text: "参加创业大赛，博取关注",
        next: "00s_internet_competition",
        effects: { reputation: 2 }
      }
    ]
  },

  "00s_internet_funding": {
    chapter: "第三章 · 风口浪尖",
    title: "融资",
    text: `{narration:你写了一份商业计划书。虽然格式粗糙，但你对市场的判断精准得吓人。}
{narration:你四处奔波，参加各种创业沙龙和投资见面会。终于，一家早期投资机构对你的项目表示了兴趣。}
{dialogue|投资人:你说的网页游戏市场，真的有那么大？现在连网络游戏都还在起步阶段。}
{dialogue|你:网络游戏需要客户端下载，门槛高。网页游戏即开即玩，用户基数会大得多。而且随着宽带普及，网页游戏的技术瓶颈会被突破。我预计，五年内这个市场会达到几十亿规模。}
{narration:投资人将信将疑，但你的自信和逻辑说服了他。最终，他决定投五十万，占股20%。}
{system|系统:融资成功！获得50万元天使投资。}
{narration:有了资金，你们搬进了正式的办公室，招了几个程序员和美术。赵明开始带队开发你们的第一个产品--一款网页版的棋牌游戏。}
{thought:2001年，联众游戏已经火了，但网页游戏还是蓝海。我们的切入点很精准。}
{narration:三个月后，产品上线。你凭借着对用户心理的理解，设计了极具粘性的社交功能和排行榜系统。}
{time:2002年}
{narration:你们的网页游戏用户突破了五十万，月收入超过十万。这在当时是一个了不起的成绩。}
{system|系统:产品验证成功。建议宿主考虑扩张策略。}
{narration:这时候，几个大型互联网公司注意到了你们。有人想收购，有人想投资。你需要做出选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 50000;
      engine.state.systemPoints += 200;
      state.stats.reputation += 5;
    },
    choices: [
      {
        text: "接受大公司收购，套现离场",
        next: "00s_ending_acquired",
        require: { charisma: 8 },
        effects: { funds: 500000, charisma: 2 }
      },
      {
        text: "拒绝收购，接受B轮融资继续做大",
        next: "00s_internet_expand",
        require: { boldness: 8, intelligence: 8 },
        effects: { boldness: 2 },
        effectsHint: "需要胆识≥8且智力≥8"
      },
      {
        text: "拒绝外部资本，自己慢慢做",
        next: "00s_ending_indie_dev",
        effects: { reputation: 3 }
      }
    ]
  },

  "00s_internet_mvp": {
    chapter: "第三章 · 风口浪尖",
    title: "最小可行产品",
    text: `{narration:你决定不融资，先做一个最小的产品验证市场。}
{narration:赵明用一个月时间，做了一个简易的网页版五子棋游戏。界面粗糙，但核心功能可用。}
{narration:你把它发布到了几个论坛上，免费让玩家试玩。出乎意料的是，玩家反馈很好，服务器很快就爆满了。}
{system|系统:MVP验证成功。用户增长超出预期。}
{narration:你开始加入收费元素--VIP会员、虚拟道具、棋盘皮肤。这个年代的人对虚拟付费还很陌生，但你的设计让付费变得自然而不突兀。}
{narration:第一个月，收入两千块。第二个月，五千。第三个月，一万。}
{narration:你和赵明激动得睡不着觉。这是真金白银的收入，不是PPT上的数字。}
{time:2002年}
{narration:你们的网页游戏月收入稳定在五万以上，用户超过三十万。虽然没有融资，但靠自身的利润已经可以维持团队运转。}
{narration:这时候，一个大型的游戏公司找上门来，想收购你们的产品和团队。报价两百万。}
{thought:两百万……在2002年是一笔巨款。但如果我不卖，未来可能值几个亿。}
{narration:你陷入了沉思。卖还是不卖？}`,
    onEnter: (state, engine) => {
      state.stats.funds = 20000;
      engine.state.systemPoints += 150;
    },
    choices: [
      {
        text: "卖掉，拿两百万走人",
        next: "00s_ending_acquired",
        effects: { funds: 200000 }
      },
      {
        text: "不卖，自己继续做大",
        next: "00s_internet_expand",
        require: { boldness: 7 },
        effects: { boldness: 2 }
      },
      {
        text: "部分出售，保留团队独立性",
        next: "00s_ending_indie_dev",
        require: { charisma: 8, intelligence: 7 },
        effects: { funds: 100000 }
      }
    ]
  },

  "00s_internet_competition": {
    chapter: "第三章 · 风口浪尖",
    title: "创业大赛",
    text: `{narration:你报名参加了东海市举办的青年创业大赛。}
{narration:你的项目在路演环节惊艳了评委。你对互联网趋势的判断精准到令人咋舌，商业模式清晰而富有想象力。}
{narration:你获得了大赛一等奖，奖金十万。更重要的是，你获得了媒体曝光和投资人关注。}
{system|系统:创业大赛获奖！获得奖金和曝光。}
{narration:比赛结束后，三家投资机构找你谈。但与此同时，你的创意也被竞争对手盯上了。}
{narration:有一个团队在做类似的产品，而且他们的技术实力更强、资金更充裕。你需要尽快拿到融资，抢占市场先机。}
{thought:时间就是生命。在这个赛道上，先发优势极其重要。}
{narration:你选择了出价最高、资源最丰富的一家投资机构，拿下了百万级的天使投资。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 100000;
      engine.state.systemPoints += 150;
      state.stats.reputation += 8;
    },
    choices: [
      {
        text: "全力扩张，抢占市场",
        next: "00s_internet_expand",
        effects: { funds: -50000, boldness: 2 }
      },
      {
        text: "稳健发展，打磨产品",
        next: "00s_ending_indie_dev",
        effects: { intelligence: 2 }
      }
    ]
  },

  "00s_internet_expand": {
    chapter: "第四章 · 帝国崛起",
    title: "扩张",
    text: `{narration:你拿到了融资，开始全力扩张。}
{narration:你把单一产品扩展为游戏平台，引入了更多品类的网页游戏。同时，你开始布局社交功能，让玩家可以在平台上交友、组队、聊天。}
{narration:你的判断再次被验证--网页游戏在2004-2005年迎来了爆发期。你的平台成为了行业的先行者之一。}
{time:2005年}
{narration:你的游戏平台用户突破五百万，年收入超过五千万。你从一个辞职的业务员，成长为互联网新贵。}
{narration:这时候，你面临一个重大决策。你的平台虽然成功，但你知道，移动互联网即将到来。如果你不提前布局，可能在下一个时代被淘汰。}
{system|系统:检测到技术变革前夜。建议宿主关注移动端。}
{narration:你有三个选择：}
{narration:一，继续深耕网页游戏，做到极致。}
{narration:二，转型做移动游戏，提前布局手机端。}
{narration:三，利用游戏平台的流量，做一个综合娱乐平台，涵盖游戏、社交、内容。}
{thought:我知道2010年后移动互联网会彻底改变游戏规则。但现在才2005年，太早转型可能烧钱无果。}
{narration:你看着公司的数据看板，陷入了深思。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 5000000;
      engine.state.systemPoints += 300;
      state.stats.reputation += 10;
      state.stats.connections += 5;
    },
    choices: [
      {
        text: "提前布局移动游戏",
        next: "00s_ending_internet_giant",
        require: { intelligence: 10, boldness: 9 },
        effects: { funds: -2000000, intelligence: 2 }
      },
      {
        text: "深耕网页游戏，做到极致",
        next: "00s_ending_game_empire"
      },
      {
        text: "转型综合娱乐平台",
        next: "00s_ending_platform_empire",
        require: { intelligence: 9, charisma: 9 },
        effects: { funds: -1000000 }
      }
    ]
  },

  "00s_internet_self": {
    chapter: "第二章 · 代码与梦想",
    title: "自学成才",
    text: `{narration:你决定自学编程。}
{narration:作为穿越者，你知道未来哪些技术会流行。你没有去学那些即将淘汰的语言，而是直接学习了HTML、JavaScript和PHP--这些在2000年还是小众技术，但你知道它们会在未来二十年统治互联网。}
{narration:你白天上班，晚上在出租屋里对着教程敲代码。三个月后，你已经能独立做一个简单的网站了。}
{narration:你做的第一个项目是一个网址导航站。这个创意来自你对未来hao123的了解--一个简单到极致的网址导航，却能为 millions of 用户提供价值。}
{narration:你的导航站上线后，凭借着精准的网站分类和简洁的界面，很快在网民中传播开来。}
{time:2002年}
{narration:你的导航站日均访问量突破十万。你开始通过广告和推广位获得收入，月收入稳定在两万以上。}
{system|系统:个人创业取得初步成功。}
{narration:这时候，百度找上门来，想收购你的导航站。}
{narration:你知道，hao123在历史上被百度以1190万收购。而你的导航站，流量和质量都不逊于hao123。}
{thought:卖还是不卖？卖了，我有一大笔钱可以做更大的事。不卖，我可能面临巨头的竞争压力。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 50000;
      engine.state.systemPoints += 150;
      state.stats.intelligence += 3;
    },
    choices: [
      {
        text: "卖给百度，套现做更大的事",
        next: "00s_internet_after_sale",
        effects: { funds: 1000000 }
      },
      {
        text: "不卖，自己做大",
        next: "00s_ending_portal_king",
        require: { boldness: 8 },
        effects: { boldness: 2 }
      }
    ]
  },

  "00s_internet_portal": {
    chapter: "第二章 · 代码与梦想",
    title: "导航站",
    text: `{narration:你决定做一个网址导航站。}
{narration:这个创意简单而有效：把常用的网站分类整理在一个页面上，让用户一键直达。对于2000年还不熟悉互联网的普通用户来说，这是刚需。}
{narration:你花了一个月时间，用最简单的HTML做出了导航站。界面朴素，但分类清晰、链接准确。}
{narration:你通过论坛和口碑传播推广导航站。用户增长虽然不快，但留存率极高--一旦用习惯了这个导航站，就很难换掉。}
{time:2003年}
{narration:你的导航站已经成为了东海市网民的「上网入口」，日均访问量稳定在二十万以上。}
{system|系统:导航站业务稳定增长。}
{narration:你的收入主要来自广告和搜索引擎的推广分成。月收入稳定在三万以上，对于一个个人项目来说已经很可观了。}
{narration:但你也知道，导航站的天花板有限。搜索引擎正在崛起，未来用户获取信息的方式会改变。}
{thought:导航站是很好的现金流业务，但不能是全部。我需要用这个业务赚的钱，去布局未来。}
{narration:你开始思考下一步：是继续优化导航站，还是利用现有流量做新的产品？}`,
    onEnter: (state, engine) => {
      state.stats.funds = 80000;
      engine.state.systemPoints += 100;
    },
    choices: [
      {
        text: "利用流量，转型做社区",
        next: "00s_ending_community_king",
        require: { intelligence: 8, charisma: 7 },
        effects: { intelligence: 1 }
      },
      {
        text: "卖掉导航站，转做电商",
        next: "00s_ecom_1",
        effects: { funds: 500000 }
      },
      {
        text: "继续做导航站，稳扎稳打",
        next: "00s_ending_portal_king"
      }
    ]
  },

  "00s_internet_after_sale": {
    chapter: "第四章 · 帝国崛起",
    title: "卖站之后",
    text: `{narration:你把导航站卖给百度，拿到了一笔巨款。}
{narration:你没有选择安逸，而是立刻投入了下一个项目。}
{narration:你知道，2003年之后，中国互联网将进入爆发期。社交网络、视频网站、电子商务……每一个赛道都有可能诞生巨头。}
{system|系统:资金充裕，建议宿主选择有长期增长潜力的赛道。}
{narration:你仔细思考后，决定做一个视频分享网站。你知道YouTube将在2005年诞生，而中国的优酷、土豆会在2006年前后出现。如果你提前布局，有可能抢得先机。}
{narration:你招募了一个技术团队，开始开发视频网站。你的资金充足，可以撑过漫长的烧钱期。}
{time:2005年}
{narration:你的视频网站上线了。比优酷早了半年，比土豆晚了几个月，但你的产品体验更好，内容运营也更专业。}
{narration:凭借着充足的资金和精准的运营策略，你的视频网站很快成为了行业前三。}
{thought:视频是个烧钱的无底洞，但我知道它的终局--流量入口+广告变现+会员付费。只要撑过去，就是百亿级的生意。}
{narration:你看着后台不断攀升的用户数据，心中既兴奋又忐忑。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 2000000;
      engine.state.systemPoints += 200;
      state.stats.reputation += 10;
    },
    choices: [
      {
        text: "继续烧钱扩张，争做行业第一",
        next: "00s_ending_internet_giant",
        require: { boldness: 9, funds: 1000000 },
        effects: { funds: -1000000, boldness: 2 }
      },
      {
        text: "稳健运营，寻求盈利",
        next: "00s_ending_video_pioneer"
      },
      {
        text: "接受巨头战略投资",
        next: "00s_ending_strategic_partner",
        require: { charisma: 9 },
        effects: { funds: 5000000 }
      }
    ]
  },

  // ==================== B线：电商 ====================
  "00s_ecom_1": {
    chapter: "第二章 · 电商浪潮",
    title: "网上卖货",
    text: `{narration:你决定布局电子商务。}
{narration:2003年，非典爆发。人们被困在家里，线下商业受到重创，但这反而成了电商的催化剂。淘宝在这一年成立，京东也在转型线上。}
{narration:你敏锐地抓住了这个机会。你用积蓄进了一批3C产品--MP3播放器、U盘、数码相机配件，在网上开店销售。}
{system|系统:电商赛道启动。建议宿主关注平台选择和供应链管理。}
{narration:你面临一个选择：是在淘宝开店，还是自建独立站？}
{narration:淘宝在2003年还刚刚起步，免费开店、流量扶持，但平台规则不稳定。自建独立站成本高，但拥有完全的控制权。}
{thought:历史告诉我，淘宝会成为电商霸主。早期入驻的卖家，很多都吃到了最大的红利。}
{narration:你决定先在淘宝开店，利用平台的流量红利快速起量，同时为未来布局独立品牌做准备。}
{narration:你的第一家淘宝店开业了。你卖的是3C数码配件--这是你用未来眼光选定的品类。你知道这个品类在接下来的十年里会持续高增长。}
{narration:凭借着精准的选品和出色的店铺运营，你的店铺很快做到了类目前列。}
{time:2005年}
{narration:你的淘宝店年销售额突破了五百万，净利润超过一百万。你成了淘宝上的头部卖家。}
{system|系统:电商业务取得显著成功。}
{narration:但你也意识到，单纯做淘宝卖家有天花板。平台流量成本越来越高，竞争越来越激烈。你需要思考下一步。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 1000000;
      engine.state.systemPoints += 200;
      state.stats.intelligence += 2;
      state.stats.connections += 3;
    },
    choices: [
      {
        text: "自创品牌，做独立电商",
        next: "00s_ecom_brand",
        require: { intelligence: 8, charisma: 7 },
        effects: { funds: -300000 }
      },
      {
        text: "做供应链，给其他卖家供货",
        next: "00s_ecom_supply",
        effects: { funds: -200000 }
      },
      {
        text: "开线下体验店，做O2O",
        next: "00s_ending_o2o_pioneer",
        require: { boldness: 8, funds: 500000 },
        effects: { funds: -500000 }
      },
      {
        text: "继续做淘宝大卖家",
        next: "00s_ending_ecom_king"
      }
    ]
  },

  "00s_ecom_brand": {
    chapter: "第三章 · 品牌电商",
    title: "自有品牌",
    text: `{narration:你用赚来的钱注册了自己的品牌，开始做自主设计的3C配件。}
{narration:你的设计理念领先于时代--你知道未来消费者会重视产品的颜值和体验，而不仅仅是价格。你的产品在外观设计、包装、用户体验上都远超同行。}
{narration:同时，你建立了自己的独立电商网站，开始摆脱对淘宝的完全依赖。}
{time:2007年}
{narration:你的品牌已经成了3C配件领域的头部品牌，线上线下渠道双线发展。年营收突破三千万。}
{system|系统:品牌电商战略成功。}
{narration:这时候，一个机会出现了：京东正在拓展第三方平台业务，邀请你的品牌入驻。这是一个巨大的流量入口。}
{narration:但京东的入驻条件苛刻，需要你投入大量资源做仓储和物流对接。}
{thought:我知道京东未来会成为3C电商的霸主。入驻京东是必须的，但也要保持自己渠道的独立性。}
{narration:你开始思考品牌的长期战略：是走多平台分销路线，还是坚持自有渠道为主？}`,
    choices: [
      {
        text: "全平台布局，做大销量",
        next: "00s_ending_ecom_king",
        require: { intelligence: 9 },
        effects: { funds: 2000000, reputation: 5 }
      },
      {
        text: "坚持自有渠道为主，品牌溢价",
        next: "00s_ending_brand_ecom",
        require: { charisma: 9, intelligence: 8 },
        effects: { funds: -500000 }
      },
      {
        text: "线下线上融合，做新零售",
        next: "00s_ending_new_retail",
        require: { intelligence: 10, boldness: 8, funds: 1000000 },
        effects: { funds: -1000000 }
      },
      {
        text: "专注现有业务，稳步发展不冒进",
        next: "00s_ending_steady_ecom",
        effectsHint: "稳扎稳打"
      }
    ]
  },

  "00s_ending_steady_ecom": {
    chapter: "终章",
    title: "垂直龙头",
    isEnding: true,
    endingRank: "good",
    endingEra: "00s",
    endingTitle: "垂直龙头",
    text: `{narration:你选择专注现有业务，不急于扩张。}
{narration:你的3C配件品牌在电商领域做到了垂直类目前三，年营收稳定在五千万左右。}
{system|系统:最终评价--美好。专注是一种力量。}
{narration:你没有成为互联网巨头，但你的公司健康、盈利、可持续。团队稳定，生活富足。}
{thought:不是每家公司都需要改变世界。把一件事做到极致，也是一种成功。}`
  },

  "00s_ecom_supply": {
    chapter: "第三章 · 品牌电商",
    title: "供应链",
    text: `{narration:你转型做供应链，在义乌和深圳建立了采购和仓储中心，给全国各地的电商卖家供货。}
{narration:你深知供应链是电商的核心竞争力。谁掌握了供应链，谁就掌握了定价权。}
{narration:你利用对未来的了解，提前布局了几个即将爆发的品类：手机壳、充电宝、蓝牙耳机。当这些品类的需求爆发时，你已经是最大的供应商之一。}
{time:2008年}
{narration:你的供应链公司年营收超过五千万，服务了上千家电商卖家。你成了行业里有名的「供应链大王」。}
{system|系统:供应链战略取得重大成功。}
{narration:这时候，几个大型电商平台找你谈战略合作。他们想把你变成独家供应商，条件是给你更好的流量和政策倾斜，但要求你不能给竞争对手供货。}
{thought:独家合作有风险也有诱惑。如果绑定一个平台，可能失去灵活性。但如果不合作，可能被平台边缘化。}
{narration:你陷入了思考。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 3000000;
      engine.state.systemPoints += 200;
      state.stats.connections += 5;
    },
    choices: [
      {
        text: "与最大平台独家合作",
        next: "00s_ending_supply_partner",
        effects: { funds: 2000000, reputation: 5 }
      },
      {
        text: "保持独立，做多平台供应商",
        next: "00s_ending_supply_king",
        require: { intelligence: 9 },
        effects: { intelligence: 2 }
      },
      {
        text: "向上游延伸，自己开工厂",
        next: "00s_ending_manufacturing_ecom",
        require: { intelligence: 9, boldness: 8 },
        effects: { funds: -1000000 }
      }
    ]
  },

  // ==================== C线：房地产 ====================
  "00s_realestate_1": {
    chapter: "第二章 · 地产黄金十年",
    title: "买房",
    text: `{narration:2000年，住房商品化改革刚刚全面推开。东海市的房价还在两三千一平米，但你清楚，这只是黄金十年的起点。}
{narration:你拿出全部积蓄，又借了一些钱，凑了十五万首付，按揭买下了两套市中心的房子。}
{narration:周围的人都觉得你疯了。2000年买房的人不多，按揭买房的人更少。大家宁愿把钱存银行吃利息。}
{dialogue|朋友:林远，你借钱买房？房价万一跌了呢？}
{dialogue|你:不会跌的。城市化在加速，人口在流入，需求只会越来越大。}
{narration:你当然不会告诉他，你看到了未来十五年房价翻了十倍的剧本。}
{time:2005年}
{narration:五年过去了，东海市的房价已经涨到了六七千一平米。你当初买的两套房，价值翻了三倍。}
{system|系统:房地产投资回报显著。}
{narration:你卖掉了一套，套现了近百万。手里有了大笔资金，你开始思考下一步。}
{narration:你知道，2005-2010年是中国房价涨得最猛的五年。如果你继续加大投入……}
{thought:但我不应该只做一个炒房客。我可以利用房地产赚的钱，做更大的事。}
{narration:你面临几个选择：继续炒房，做房地产开发，还是把资金投入其他领域？}
{system|系统:建议宿主考虑资金利用效率。房地产虽然稳定，但杠杆率过高存在风险。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 1000000;
      engine.state.systemPoints += 200;
      state.stats.boldness += 2;
    },
    choices: [
      {
        text: "继续炒房，加杠杆",
        next: "00s_ending_property_flipper",
        require: { boldness: 8 },
        effects: { funds: -500000, boldness: 1 }
      },
      {
        text: "拍地做开发商",
        next: "00s_realestate_develop",
        require: { boldness: 9, funds: 800000 },
        effects: { funds: -800000 },
        effectsHint: "需要胆识≥9且资金≥800000"
      },
      {
        text: "买商铺，做商业地产",
        next: "00s_ending_commercial_realestate",
        require: { intelligence: 8, funds: 500000 },
        effects: { funds: -500000 }
      },
      {
        text: "卖房套现，转投互联网",
        next: "00s_internet_1",
        effects: { funds: 1000000, intelligence: 1 }
      }
    ]
  },

  "00s_realestate_develop": {
    chapter: "第三章 · 地产黄金十年",
    title: "开发商",
    text: `{narration:你用全部身家加上银行贷款，拍下了城东一块住宅用地。}
{narration:你成立了一家小型房地产开发公司，从设计、施工到销售都亲自把关。}
{narration:你凭借着对未来城市规划和购房者需求的了解，做出了一个差异化产品--不是当时流行的大户型，而是面向年轻家庭的高性价比小户型社区。}
{narration:项目开盘当天，售楼处排起了长队。你的小户型因为总价低、设计好，深受年轻购房者欢迎。}
{time:2008年}
{narration:你已经在东海市开发了三个楼盘，公司年营收超过两亿。你从一个炒房客，蜕变成了真正的开发商。}
{system|系统:房地产开发业务成功扩张。}
{narration:2008年全球金融危机爆发，房地产市场一度低迷。但你知道，2009年四万亿刺激计划会让房价再次暴涨。}
{narration:你在低谷期逆势拿地，等来了2009-2010年的暴涨。你的资产再次翻倍。}
{thought:但我也知道，房地产的黄金时代终将结束。不能永远靠房价上涨赚钱。}
{narration:你开始思考转型。是用地产赚的钱做多元化投资，还是继续深耕地产？}`,
    onEnter: (state, engine) => {
      state.stats.funds = 10000000;
      engine.state.systemPoints += 300;
      state.stats.reputation += 10;
    },
    choices: [
      {
        text: "继续深耕地产，做区域龙头",
        next: "00s_ending_realestate_empire"
      },
      {
        text: "地产+互联网，做房产平台",
        next: "00s_ending_prop_tech",
        require: { intelligence: 10, charisma: 8 },
        effects: { funds: -3000000 }
      },
      {
        text: "套现离场，转做投资",
        next: "00s_ending_investor",
        effects: { funds: 5000000 }
      }
    ]
  },

  // ==================== D线：内容创作 ====================
  "00s_content_1": {
    chapter: "第二章 · 内容为王",
    title: "键盘上的江湖",
    text: `{narration:你决定做内容创作。这是门槛最低、灵活性最高的创业方式。}
{narration:2003年的中国互联网，论坛和博客正在兴起。天涯社区、猫扑、西祠胡同，这些论坛聚集了中国最活跃的网民。}
{narration:你开始在天涯论坛上写帖子。你写的不是无病呻吟的散文，而是兼具信息量和娱乐性的长篇连载。}
{narration:你的第一个系列是关于「互联网创业」的连载文章。你用通俗易懂的语言，结合生动的案例，分析了中国互联网的格局和未来趋势。}
{narration:这些文章的洞察力远超当时的认知水平。很多读者惊为天人，纷纷转发讨论。}
{system|系统:内容创作获得初步关注。}
{time:2004年}
{narration:你成了天涯论坛的红人，每篇帖子都有数十万的阅读量。你开始接到媒体采访和商业合作的邀请。}
{narration:这时候，你需要做出选择：是继续做自媒体，还是利用影响力做更大的事？}
{narration:你想到了几个方向：}
{narration:一，做独立博客，打造个人品牌。}
{narration:二，做一个垂直社区，把读者聚集起来。}
{narration:三，写网文小说，走IP路线。}
{thought:2004年还没有「自媒体」这个概念，但我知道这个赛道未来会有多火。提前布局，就是先发优势。}`,
    choices: [
      {
        text: "做独立博客，打造个人IP",
        next: "00s_content_blog",
        effects: { charisma: 1 }
      },
      {
        text: "做垂直社区，聚集用户",
        next: "00s_content_community",
        require: { intelligence: 8, charisma: 7 },
        effects: { intelligence: 1 }
      },
      {
        text: "写网文小说，走IP路线",
        next: "00s_content_novel",
        require: { intelligence: 8 },
        effects: { intelligence: 1 }
      }
    ]
  },

  "00s_content_blog": {
    chapter: "第三章 · 内容为王",
    title: "博客时代",
    text: `{narration:你建立了自己的独立博客，开始系统性地输出内容。}
{narration:你的博客内容涵盖科技评论、商业分析、互联网趋势预测。你的文章总是能提前指出未来的方向，让读者惊叹不已。}
{narration:2005年，新浪博客上线，邀请你入驻。你的博客流量在新浪平台的加持下暴涨。}
{narration:你成了中国最早的「科技博主」之一，粉丝遍布全国。}
{time:2008年}
{narration:微博即将诞生。你知道这将是下一个巨大的内容平台。你提前准备，在微博上线第一天就注册了账号。}
{system|系统:个人品牌影响力持续扩大。}
{narration:到了2010年，你的微博粉丝超过两百万，是中国最具影响力的科技自媒体之一。你的每一条微博都能引发行业讨论。}
{narration:你开始接到大量的商业合作：品牌推广、演讲邀请、出书邀约。年收入超过三百万。}
{thought:从天涯论坛的一个帖子，到百万粉丝的大V。内容的力量，真的可以改变人生。}
{narration:你坐在电脑前，看着不断增长的后台数据，微微笑了。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 500000;
      engine.state.systemPoints += 200;
      state.stats.reputation += 15;
      state.stats.charisma += 3;
    },
    choices: [
      { text: "继续做大自媒体", next: "00s_ending_media_pioneer" },
      { text: "利用影响力创业", next: "00s_ending_media_entrepreneur", require: { intelligence: 9, charisma: 9 } },
      { text: "出书+演讲，做知识付费", next: "00s_ending_knowledge_ip", require: { charisma: 9 } }
    ]
  },

  "00s_content_community": {
    chapter: "第三章 · 内容为王",
    title: "社区",
    text: `{narration:你决定做一个垂直社区。}
{narration:你选择了一个你非常了解的垂直领域--互联网创业。你建了一个论坛，让创业者们可以交流经验、分享资源、寻找合作伙伴。}
{narration:凭借着你个人的影响力和精准的社区运营，论坛很快就聚集了大量的创业者。}
{time:2006年}
{narration:你的创业社区已经拥有二十万注册用户，日均活跃用户超过两万。这里成了中国互联网创业者的「线上聚集地」。}
{narration:很多后来成为大佬的创业者，在你的社区里发过帖子、找过合伙人、分享过失败的经验。}
{system|系统:社区运营成功。用户粘性极高。}
{narration:你开始思考变现模式。社区不能只烧钱不赚钱。你想到了几个方向：会员制、广告、线下活动、创业服务。}
{thought:我知道社区最值钱的不是流量，而是人和关系。如果能把这些创业者连接起来，价值不可估量。}
{narration:你决定做线下创业沙龙和创业服务，把线上的关系延伸到线下。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 100000;
      engine.state.systemPoints += 150;
      state.stats.connections += 10;
      state.stats.reputation += 8;
    },
    choices: [
      {
        text: "做创业服务+投资",
        next: "00s_ending_community_king",
        require: { intelligence: 9, charisma: 9 },
        effects: { intelligence: 2 }
      },
      {
        text: "做付费会员+知识社区",
        next: "00s_ending_paid_community",
        require: { intelligence: 8, charisma: 8 },
        effects: { funds: -50000 }
      },
      {
        text: "卖掉社区，做投资人",
        next: "00s_ending_angel_investor",
        effects: { funds: 5000000 }
      }
    ]
  },

  "00s_content_novel": {
    chapter: "第三章 · 内容为王",
    title: "网文大神",
    text: `{narration:你开始在起点中文网写网络小说。}
{narration:作为一个穿越者，你脑子里有无数未来的爆款故事。你不需要抄袭，只需要把未来的叙事模式、爽点设计用这个时代能接受的方式写出来。}
{narration:你的第一部小说是一部都市重生文。主角也是一个穿越者，利用未来记忆在90年代逆袭人生。}
{thought:写自己最熟悉的故事，这算不算是一种元叙事？}
{narration:你的小说一上线就引起了轰动。读者们被新颖的设定和紧凑的节奏吸引，追更人数迅速攀升。}
{time:2005年}
{narration:你的第一部小说完结，总订阅超过五百万，成了起点年度作品。你一跃成为网文界的大神级作者。}
{system|系统:网文创作取得巨大成功。}
{narration:你趁热打铁，开始写第二部、第三部。你的作品以节奏快、爽点多、设定新颖著称，每部都是爆款。}
{narration:到了2010年，你的作品总订阅超过五千万，多部作品被改编成游戏和影视。你成了网文界的顶级IP。}
{narration:你看着后台不断增长的订阅数字，心中感慨。}
{thought:写穿越小说的穿越者……这大概是最有元意味的事了。}
{narration:你打开文档，开始写新的一章。键盘的敲击声在深夜的房间里回荡。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 1000000;
      engine.state.systemPoints += 200;
      state.stats.reputation += 10;
      state.stats.intelligence += 3;
    },
    choices: [
      { text: "继续写作，做网文大神", next: "00s_ending_novel_god" },
      { text: "成立工作室，做IP运营", next: "00s_ending_ip_operator", require: { intelligence: 9, charisma: 8 } },
      { text: "转型做影视编剧", next: "00s_ending_screenwriter", require: { charisma: 8 } }
    ]
  },

  // ==================== 00年代结局 ====================
  "00s_ending_internet_giant": {
    isEnding: true,
    endingRank: "legendary",
    endingTitle: "互联网巨头",
    endingEra: "00s",
    chapter: "终章",
    title: "互联网巨头",
    text: `{narration:你提前布局了移动游戏，在iPhone诞生之前就开始研究触摸屏交互和移动端游戏设计。}
{narration:当2010年移动互联网爆发时，你已经是国内移动游戏领域的先行者。你的游戏在App Store上线后，迅速登顶免费榜。}
{narration:到了2012年，你的公司已经成为中国最大的移动游戏公司之一，年营收超过十亿。你成功在香港上市，市值超过百亿。}
{system|系统:最终评价--传奇。}
{narration:你站在港交所的敲钟台上，看着大屏幕上跳动的股票代码，恍如隔世。}
{thought:十二年前，我辞掉月薪800的工作，所有人觉得我疯了。}
{narration:赵明站在你身边，这个当年的大四学生，如今已是身价数亿的技术副总裁。他推了推眼镜，笑着说：「老林，当年你请我吃的那碗面，值了。」}
{narration:你也笑了。}`,
    onEnter: (state, engine) => {
      engine.unlockAchievement({ id: "00s_giant", name: "时代弄潮", desc: "在00年代成为互联网巨头" });
    }
  },

  "00s_ending_acquired": {
    isEnding: true,
    endingRank: "good",
    endingTitle: "财务自由",
    endingEra: "00s",
    chapter: "终章",
    title: "财务自由",
    text: `{narration:你接受了收购，拿着一大笔钱「退休」了。}
{narration:你用一部分钱在东海市买了别墅和商铺，靠着租金和理财收入过着优渥的生活。}
{system|系统:最终评价--美好。}
{narration:你偶尔会做做天使投资，帮帮年轻创业者。你没有再创业，因为你知道自己的能力边界。}
{thought:有人说我卖早了，错过了成为巨头的机会。但我觉得，能在三十岁前实现财务自由，已经很幸运了。}
{narration:你坐在自家别墅的花园里，喝着咖啡看书。阳光温暖，岁月静好。}
{narration:这就是你选择的人生。不轰轰烈烈，但自由自在。}`
  },

  "00s_ending_indie_dev": {
    isEnding: true,
    endingRank: "neutral",
    endingTitle: "独立开发者",
    endingEra: "00s",
    chapter: "终章",
    title: "独立开发者",
    text: `{narration:你拒绝了收购和外部资本，坚持做一家小而美的独立游戏公司。}
{narration:你的公司只有十几个人，但每个人都是精英。你们做出的游戏虽然体量不大，但品质极高，在玩家群体中有口皆碑。}
{system|系统:最终评价--平凡。}
{narration:你没有成为商业上的巨头，但你的游戏拿过多个国际奖项，被玩家称为「中国独立游戏的标杆」。}
{narration:你的收入不算多，但足够维持团队运转和体面的生活。更重要的是，你做着自己热爱的事，没有被资本裹挟。}
{thought:有人说我太理想主义了。但我觉得，能做自己想做的游戏，这才是最幸福的事。}
{narration:你坐在办公室里，看着团队在讨论新游戏的方案，脸上露出满足的微笑。}`
  },

  "00s_ending_game_empire": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "游戏帝国",
    endingEra: "00s",
    chapter: "终章",
    title: "游戏帝国",
    text: `{narration:你深耕网页游戏，在别人纷纷转型的时候坚持做精品化页游。}
{narration:你的判断再次被验证--虽然移动游戏崛起，但网页游戏在很长一段时间内仍有稳定的市场。你的精品化策略让你在红海中保持盈利。}
{narration:到了2010年，你的游戏公司年营收稳定在两亿以上，是国内页游领域的头部企业之一。}
{system|系统:最终评价--辉煌。}
{narration:你最终还是在2011年开始了移动游戏布局，虽然不是最早，但凭借着丰富的游戏开发经验和雄厚的资金，很快在手游市场站稳了脚跟。}
{narration:你站在公司年会的舞台上，看着台下的几百名员工，心中感慨。}
{thought:从出租屋里的两个人，到几百人的游戏公司。这条路走了整整十年。}
{narration:你举起酒杯，向全场致意。}`
  },

  "00s_ending_platform_empire": {
    isEnding: true,
    endingRank: "legendary",
    endingTitle: "平台帝国",
    endingEra: "00s",
    chapter: "终章",
    title: "平台帝国",
    text: `{narration:你将游戏平台扩展为综合娱乐平台，涵盖了游戏、社交、直播、短视频等多个板块。}
{narration:你的平台成为了中国互联网用户日常娱乐的入口，日活用户超过千万。}
{narration:到了2012年，你的公司成功上市，市值超过两百亿。你成了中国互联网行业的新贵。}
{system|系统:最终评价--传奇。}
{narration:你的平台孵化了无数创作者和游戏开发者，被业界称为「中国娱乐生态的基石」。}
{narration:你站在公司的顶楼，俯瞰着东海市的天际线。十二年前，你还是一个在网吧里发站内信的年轻人。}
{thought:未来还有很长的路要走。移动互联网、AI、元宇宙……每一个浪潮都是新的战场。}
{narration:你深吸一口气，转身回到办公室。还有太多的仗要打。}`,
    onEnter: (state, engine) => {
      engine.unlockAchievement({ id: "00s_platform", name: "平台之王", desc: "在00年代打造平台帝国" });
    }
  },

  "00s_ending_portal_king": {
    isEnding: true,
    endingRank: "good",
    endingTitle: "流量之王",
    endingEra: "00s",
    chapter: "终章",
    title: "流量之王",
    text: `{narration:你坚持做导航站，凭借着先发优势和用户粘性，你的导航站成为了国内排名前三的网址导航。}
{narration:虽然搜索引擎的崛起分流了一部分流量，但导航站对于初级网民来说仍然是刚需。你的用户基数稳定，广告收入可观。}
{system|系统:最终评价--美好。}
{narration:到了2010年，你的导航站年广告收入超过两千万。你过着自由自在的生活，不需要管理大团队，不需要融资，不需要996。}
{narration:你有时会在论坛上分享自己的创业经历，鼓励年轻人去尝试互联网创业。}
{thought:导航站虽然不是什么改变世界的产品，但它养活了我，让我过上了自由的生活。这就够了。}
{narration:你坐在家里的书房里，看着后台稳定的数据，微微笑了。}`
  },

  "00s_ending_video_pioneer": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "视频先驱",
    endingEra: "00s",
    chapter: "终章",
    title: "视频先驱",
    text: `{narration:你稳健运营视频网站，在烧钱大战中保持理性。}
{narration:当其他视频网站疯狂烧钱抢版权时，你选择了另一条路--UGC（用户生成内容）。你鼓励用户上传原创视频，培养了一批优秀的内容创作者。}
{narration:这个策略让你的网站在版权大战中存活了下来，而且成本远低于竞争对手。}
{time:2012年}
{narration:你的视频网站已经成为行业前五，并且在UGC领域排名第一。你的月活用户超过五千万。}
{system|系统:最终评价--辉煌。}
{narration:你成功在纳斯达克上市，成为继优酷之后第二家上市的中国视频网站。}
{narration:你站在纽约时代广场，看着大屏幕上自己公司的广告，心中感慨万千。}
{thought:当年卖掉导航站的钱，全部投入了视频网站。这是我人生中最正确的一次冒险。}
{narration:你微微笑了，转身走向下一个会议。}`
  },

  "00s_ending_strategic_partner": {
    isEnding: true,
    endingRank: "good",
    endingTitle: "战略合作者",
    endingEra: "00s",
    chapter: "终章",
    title: "战略合作者",
    text: `{narration:你接受了互联网巨头的战略投资，换取了流量和资源支持。}
{narration:虽然出让了部分股份，但你的视频网站在巨头的加持下快速发展，很快跻身行业前三。}
{system|系统:最终评价--美好。}
{narration:你保留了创始人的位置和日常经营决策权，只是在战略层面接受巨头的指导。这种平衡让你既能享受巨头的资源，又不至于完全失去控制。}
{narration:到了2012年，你的视频网站估值超过十亿，你个人持股价值数亿。}
{narration:你坐在办公室里，看着窗外，心中平静。}
{thought:不是每个人都能成为独立的巨头。能站在巨人的肩膀上，也是一种智慧。}
{narration:你笑了笑，打开电脑继续工作。}`
  },

  "00s_ending_community_king": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "社区之王",
    endingEra: "00s",
    chapter: "终章",
    title: "社区之王",
    text: `{narration:你将创业社区转型为创业服务+投资平台。}
{narration:你利用社区积累的创业者人脉，做起了早期投资和创业孵化。你投了十几个项目，其中三个后来成为独角兽。}
{narration:你的社区成了中国互联网创业者的「黄埔军校」，无数大佬在你的社区里发过帖子、找过合伙人。}
{system|系统:最终评价--辉煌。}
{narration:到了2012年，你的创业服务公司管理着超过五亿的基金，投出了三家上市公司。你成了中国最知名的创业导师和天使投资人之一。}
{narration:你每年举办大型创业者大会，台上坐着你当年社区里的「老用户」，如今已是行业大佬。他们都会感谢你当年提供的平台。}
{thought:连接人，比连接信息更有价值。这是我悟出的道理。}
{narration:你站在会场的后排，看着台上的大佬们谈笑风生，微微笑了。}`
  },

  "00s_ending_paid_community": {
    isEnding: true,
    endingRank: "good",
    endingTitle: "知识付费先驱",
    endingEra: "00s",
    chapter: "终章",
    title: "知识付费先驱",
    text: `{narration:你将社区升级为付费会员制，提供高质量的创业知识和资源对接服务。}
{narration:这个模式在2010年之前还很少见，但你提前布局了「知识付费」赛道。你的付费社区拥有数千名年费会员，年收入超过千万。}
{system|系统:最终评价--美好。}
{narration:到了2012年，当知识付费概念开始流行时，你已经是这个领域的先行者和标杆。}
{narration:你的社区培养了大量创业者，很多人后来成为行业精英。他们都说，你的社区是他们创业路上最重要的一站。}
{thought:虽然规模不大，但影响了很多人的命运。这比赚钱更有成就感。}
{narration:你坐在办公室里，翻看着会员的感谢信，心中温暖。}`
  },

  "00s_ending_angel_investor": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "天使投资人",
    endingEra: "00s",
    chapter: "终章",
    title: "天使投资人",
    text: `{narration:你卖掉了社区，拿着一大笔钱转型做天使投资人。}
{narration:凭借着在创业社区积累的人脉和眼光，你投出了多个明星项目。你知道哪些赛道会火，哪些团队有潜力。}
{system|系统:最终评价--辉煌。}
{narration:到了2012年，你的投资组合中有三个独角兽，回报率超过五十倍。你成了中国最成功的天使投资人之一。}
{narration:你的投资风格是「投人不投事」--你更看重创业者的品质和潜力，而不是项目本身。这种风格让你投出了很多别人看不懂但后来大成的项目。}
{narration:你坐在咖啡厅里，对面坐着一个年轻创业者，正在兴奋地讲述他的项目。你听着，微微笑了。}
{thought:当年我也是这样，坐在咖啡厅里，给人讲我的创业梦想。}
{narration:你点了点头：「我投了。」}`
  },

  "00s_ending_ecom_king": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "电商之王",
    endingEra: "00s",
    chapter: "终章",
    title: "电商之王",
    text: `{narration:你全平台布局，在淘宝、京东、当当等所有电商平台都开设了店铺。你的品牌成了3C配件领域的全网销售冠军。}
{narration:到了2012年，你的电商公司年营收超过两亿，净利润超过三千万。你从一个月薪800的业务员，成长为电商行业的头部企业家。}
{system|系统:最终评价--辉煌。}
{narration:你的成功被写进了电商行业的教材，你的运营方法论被无数卖家学习模仿。}
{narration:你站在公司的仓库里，看着流水线上不断打包发出的包裹，心中感慨。}
{thought:十二年前，我在网上卖第一个U盘的时候，谁能想到会走到今天？}
{narration:你拍了拍身边的员工肩膀，笑着说：「继续干，双十一要冲销量！」}`
  },

  "00s_ending_brand_ecom": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "品牌电商",
    endingEra: "00s",
    chapter: "终章",
    title: "品牌电商",
    text: `{narration:你坚持自有渠道为主，打造了一个有调性、有溢价能力的3C配件品牌。}
{narration:虽然规模不如全平台布局的竞品，但你的品牌利润率更高，用户忠诚度也更强。}
{narration:到了2012年，你的品牌年营收超过八千万，净利润超过两千万。在3C配件领域，你的品牌被认为是「高端」的代名词。}
{system|系统:最终评价--辉煌。}
{narration:你开了十几家线下品牌体验店，线上线下融合，打造了完整的品牌生态。}
{narration:你站在自己的品牌体验店里，看着精心设计的陈列和排队购买的顾客，心中自豪。}
{thought:做品牌比做渠道难，但一旦做成了，价值更持久。}
{narration:你微微笑了，这是你一手打造的品牌，这是你的人生。}`
  },

  "00s_ending_new_retail": {
    isEnding: true,
    endingRank: "legendary",
    endingTitle: "新零售先驱",
    endingEra: "00s",
    chapter: "终章",
    title: "新零售先驱",
    text: `{narration:你在2010年之前就开始布局线上线下融合的「新零售」模式--比马云提出这个概念早了好几年。}
{narration:你的品牌体验店不仅是销售渠道，更是用户体验中心、服务中心和社交空间。线上下单、线下体验，数据打通，库存共享。}
{narration:到了2012年，你的新零售模式已经成熟，在全国拥有五十家体验店，线上线下年营收合计超过三亿。}
{system|系统:最终评价--传奇。}
{narration:你的新零售模式被业界广泛研究，马云在一次演讲中甚至提到了你的公司作为「新零售」的典型案例。}
{narration:你站在公司的战略会议室里，看着大屏幕上的全国门店分布图，心中豪迈。}
{thought:提前十年布局新零售，这是我作为穿越者最大的优势。}
{narration:你深吸一口气，准备下一个战略会议。未来还有更多的仗要打。}`,
    onEnter: (state, engine) => {
      engine.unlockAchievement({ id: "00s_retail", name: "新零售先驱", desc: "在00年代提前布局新零售" });
    }
  },

  "00s_ending_o2o_pioneer": {
    isEnding: true,
    endingRank: "good",
    endingTitle: "O2O先驱",
    endingEra: "00s",
    chapter: "终章",
    title: "O2O先驱",
    text: `{narration:你开了线下体验店，做线上线下的融合。}
{narration:你的模式在2010年之前还很超前，但随着移动互联网的普及，越来越被市场认可。}
{system|系统:最终评价--美好。}
{narration:你的线下体验店成了品牌展示和用户服务的窗口，线上渠道负责销售和引流。两者相互促进，形成了良性循环。}
{narration:到了2012年，你的线上线下融合业务年营收超过一亿，在当地市场有很强的品牌影响力。}
{narration:你站在体验店里，看着顾客在试用产品，心中满足。}
{thought:虽然规模不如全国性的大品牌，但在区域市场，我是当之无愧的领先者。}
{narration:你微微笑了。这种踏实的成功，让你心安。}`
  },

  "00s_ending_supply_partner": {
    isEnding: true,
    endingRank: "neutral",
    endingTitle: "独家供应商",
    endingEra: "00s",
    chapter: "终章",
    title: "独家供应商",
    text: `{narration:你选择了与最大电商平台独家合作，成为了它的核心供应商。}
{narration:短期内，你的订单量暴增，利润丰厚。但长期来看，你失去了与其他平台合作的机会，高度依赖单一客户。}
{system|系统:最终评价--平凡。}
{narration:到了2012年，你的公司年营收超过一亿，但90%的订单来自那一个平台。平台的话语权越来越大，你的利润空间被不断压缩。}
{thought:当年选择独家合作时，我以为找到了靠山。现在才发现，我把命运交到了别人手里。}
{narration:你坐在办公室里，看着刚收到的平台降价通知，眉头紧锁。}
{narration:你开始后悔当初的决定，但已经很难回头了。}`
  },

  "00s_ending_supply_king": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "供应链之王",
    endingEra: "00s",
    chapter: "终章",
    title: "供应链之王",
    text: `{narration:你坚持做多平台供应商，保持着独立性。}
{narration:这个策略让你在电商行业的多次洗牌中始终立于不败之地。无论哪个平台崛起或衰落，你都能找到买家。}
{narration:到了2012年，你的供应链公司年营收超过三亿，服务了全国上万家电商卖家，是行业内最大的3C配件供应商之一。}
{system|系统:最终评价--辉煌。}
{narration:你建立了完善的仓储物流网络和质量管控体系，成为了行业标准的制定者之一。}
{narration:你站在自己的仓储中心里，看着一排排货架和穿梭的叉车，心中踏实。}
{thought:供应链是电商的地基。我虽然不在台前，但台前的每个人都离不开我。}
{narration:你微微笑了。这种「隐形冠军」的感觉，很好。}`
  },

  "00s_ending_manufacturing_ecom": {
    isEnding: true,
    endingRank: "legendary",
    endingTitle: "制造电商",
    endingEra: "00s",
    chapter: "终章",
    title: "制造电商",
    text: `{narration:你向上游延伸，自己开了工厂，从设计、制造到销售全链条打通。}
{narration:你的垂直整合模式让你拥有了极致的成本控制能力和产品迭代速度。别人需要三个月开发的新品，你只需要两周。}
{narration:到了2012年，你的公司已经拥有三家工厂、一个供应链中心和一个电商运营中心。年营收超过五亿，净利润超过一亿。}
{system|系统:最终评价--传奇。}
{narration:你成了3C配件领域唯一的「制造+电商」垂直整合企业，竞争对手无法复制你的模式。}
{narration:你站在自己的工厂车间里，看着全自动化的生产线，心中豪迈。}
{thought:从网上卖U盘，到拥有自己的工厂和品牌。这条路走了十二年。}
{narration:你深吸一口气，转身走向研发中心。下一个新品已经在路上了。}`,
    onEnter: (state, engine) => {
      engine.unlockAchievement({ id: "00s_manufacturing", name: "制造电商", desc: "实现制造与电商的垂直整合" });
    }
  },

  "00s_ending_property_flipper": {
    isEnding: true,
    endingRank: "neutral",
    endingTitle: "炒房团",
    endingEra: "00s",
    chapter: "终章",
    title: "炒房团",
    text: `{narration:你继续加杠杆炒房，在房价暴涨的浪潮中如鱼得水。}
{narration:到了2010年，你手中的房产总价值超过五千万。你成了东海市有名的「炒房团长」，身边围着一群跟着你买房的人。}
{system|系统:最终评价--平凡。}
{narration:但你的生活被炒房绑架了。你每天都在看政策、看楼盘、算杠杆。你的精神高度紧张，因为你知道调控政策随时可能来。}
{thought:我知道房价什么时候见顶，但我不想在见顶前卖掉。人总是贪婪的。}
{narration:你坐在新买的豪宅里，看着满桌的房产证，却觉得空虚。}
{narration:钱是赚到了，但除了钱，你好像什么都没有。}`
  },

  "00s_ending_realestate_empire": {
    isEnding: true,
    endingRank: "legendary",
    endingTitle: "地产帝国",
    endingEra: "00s",
    chapter: "终章",
    title: "地产帝国",
    text: `{narration:你深耕东海及周边城市的房地产市场，在黄金十年中不断扩张。}
{narration:你精准地踩准了每一次市场节奏：低谷拿地，高点卖房。你的公司从一个小开发商，成长为区域性的地产龙头。}
{narration:到了2012年，你的地产集团年营收超过五十亿，在五个城市拥有项目。你是东海市最大的民营地产企业。}
{system|系统:最终评价--传奇。}
{narration:你知道房地产的黄金时代终将结束，所以你在2012年开始了多元化转型--商业地产、物业管理、产业园区。}
{narration:你站在集团总部的顶楼，俯瞰着东海市。这座城市的天际线上，有好几栋楼是你建的。}
{thought:我知道未来房地产会面临调控。但我已经提前布局了转型，不怕。}
{narration:你深吸一口气，转身回到办公室。未来的路，你已经想清楚了。}`,
    onEnter: (state, engine) => {
      engine.unlockAchievement({ id: "00s_realestate", name: "地产帝国", desc: "在00年代打造地产帝国" });
    }
  },

  "00s_ending_commercial_realestate": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "商业地产",
    endingEra: "00s",
    chapter: "终章",
    title: "商业地产",
    text: `{narration:你投资了商铺和写字楼，做商业地产。}
{narration:你的判断很精准--你买的商铺位置都在未来商圈的核心。随着城市发展，这些商铺的价值翻了十倍以上。}
{narration:到了2012年，你的商业地产组合价值超过两亿，每年的租金收入超过两千万。}
{system|系统:最终评价--辉煌。}
{narration:你成了一个低调的商业地产投资人，很少有人知道你的真实身家。你靠租金过着优渥的生活，同时保持着充裕的现金流。}
{narration:你坐在自己投资的商场里喝咖啡，看着熙熙攘攘的人群，心中平静。}
{thought:商业地产比住宅更稳定，因为租约长期，收入可预期。这种生活很踏实。}
{narration:你微微笑了。这是你选择的人生。}`
  },

  "00s_ending_prop_tech": {
    isEnding: true,
    endingRank: "legendary",
    endingTitle: "房产科技",
    endingEra: "00s",
    chapter: "终章",
    title: "房产科技",
    text: `{narration:你将地产和互联网结合，做了一个房产信息平台。}
{narration:这个平台汇集了楼盘信息、价格走势、学区分布等数据，为购房者和中介提供信息服务。你知道，未来的贝壳找房就是这种模式。}
{narration:凭借着你在地产行业的资源和互联网思维，你的平台很快成为了东海市最大的房产信息平台。}
{time:2012年}
{narration:你的房产平台已经覆盖了十个城市，月活用户超过五百万。平台估值超过十亿。}
{system|系统:最终评价--传奇。}
{narration:你成了「房产科技」概念的先驱者。你的模式被全国复制，但没有人能做到你的数据和资源深度。}
{narration:你站在公司的数据大屏前，看着实时跳动的房产交易数据，心中豪迈。}
{thought:地产赚的钱用来做互联网，互联网反过来服务地产。这是一个完美的闭环。}
{narration:你微微笑了，转身走向下一场战略会议。}`,
    onEnter: (state, engine) => {
      engine.unlockAchievement({ id: "00s_proptech", name: "房产科技", desc: "将地产与互联网结合" });
    }
  },

  "00s_ending_investor": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "投资人",
    endingEra: "00s",
    chapter: "终章",
    title: "投资人",
    text: `{narration:你在地产黄金十年赚够了钱，然后果断套现离场，转型做投资。}
{narration:你用地产赚的钱投资了互联网、消费、医疗等多个领域。你的投资风格稳健而精准，回报率远超行业平均。}
{system|系统:最终评价--辉煌。}
{narration:到了2012年，你的投资组合总价值超过十亿。你投出了两家上市公司和三个独角兽。}
{narration:你成了东海市最知名的投资人之一。很多创业者都以能拿到你的投资为荣。}
{thought:地产给了我第一桶金，但投资让我实现了真正的财富自由。}
{narration:你坐在自己的投资办公室里，翻看着一个创业项目的商业计划书，微微点头。}
{narration:你拿起电话：「这个项目，我投了。」}`
  },

  "00s_ending_media_pioneer": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "自媒体先驱",
    endingEra: "00s",
    chapter: "终章",
    title: "自媒体先驱",
    text: `{narration:你继续做大自媒体，在微博、微信公众号等平台全面布局。}
{narration:你成了中国最具影响力的科技自媒体之一，粉丝总数超过五百万。你的每一条内容都能引发行业讨论。}
{system|系统:最终评价--辉煌。}
{narration:到了2012年，你的自媒体年收入超过五百万，主要来自品牌合作、广告和内容付费。你成了「自媒体第一梯队」的代表人物。}
{narration:你的成功激励了无数人投身自媒体行业。你被称为「自媒体教父」。}
{narration:你坐在电脑前，写完了一篇关于移动互联网趋势的文章，点击发布。}
{thought:从天涯论坛的一个帖子，到百万粉丝的自媒体。内容改变了我的人生。}
{narration:你看着后台不断增长的阅读量，微微笑了。}`
  },

  "00s_ending_media_entrepreneur": {
    isEnding: true,
    endingRank: "legendary",
    endingTitle: "媒体创业者",
    endingEra: "00s",
    chapter: "终章",
    title: "媒体创业者",
    text: `{narration:你利用自媒体的影响力，创办了一家新媒体公司。}
{narration:你的公司孵化了多个垂直领域的自媒体账号，形成了一个新媒体矩阵。从科技到财经，从生活方式到娱乐，你的内容覆盖了数千万用户。}
{narration:到了2012年，你的新媒体公司年营收超过一亿，估值超过十亿。你成了新媒体行业的标杆。}
{system|系统:最终评价--传奇。}
{narration:你的公司被业界称为「新媒体工厂」，你的方法论被无数人学习和模仿。}
{narration:你站在公司的年会上，看着台下的几百名员工和签约创作者，心中豪迈。}
{thought:从一个人写帖子，到管理几百人的新媒体公司。这条路走了八年。}
{narration:你举起酒杯：「感谢每一个人，是你们让这一切成为可能。」}`,
    onEnter: (state, engine) => {
      engine.unlockAchievement({ id: "00s_media", name: "新媒体之王", desc: "打造新媒体帝国" });
    }
  },

  "00s_ending_knowledge_ip": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "知识IP",
    endingEra: "00s",
    chapter: "终章",
    title: "知识IP",
    text: `{narration:你利用个人影响力，做起了知识付费和出版。}
{narration:你出了三本书，都是畅销书。你还开设了付费课程和线下训练营，教创业者如何做互联网。}
{system|系统:最终评价--辉煌。}
{narration:到了2012年，你的知识付费年收入超过一千万。你成了中国最早成功的「知识IP」之一。}
{narration:你的课程帮助了无数创业者，你的书影响了整整一代互联网人。很多人说，是看了你的书才决定创业的。}
{thought:把知识变成产品，把经验变成价值。这条路虽然慢，但影响深远。}
{narration:你站在签售会的现场，看着排队的读者，心中温暖。}`
  },

  "00s_ending_novel_god": {
    isEnding: true,
    endingRank: "great",
    endingTitle: "网文大神",
    endingEra: "00s",
    chapter: "终章",
    title: "网文大神",
    text: `{narration:你继续写网文，一部接一部，每部都是爆款。}
{narration:你的作品总订阅超过一亿，是起点中文网的顶级白金作家。你的读者遍布全国，每部新书上架都会引发追更热潮。}
{system|系统:最终评价--辉煌。}
{narration:到了2012年，你的年收入超过两千万，主要来自订阅、打赏和版权收入。你成了网文界收入最高的作家之一。}
{narration:你坐在电脑前，敲下了新书的最后一章。}
{thought:写穿越小说的穿越者……这大概是最有元意味的人生了。}
{narration:你看着屏幕上的「全书完」三个字，长舒一口气。然后打开新文档，开始构思下一部作品。}
{narration:故事永远没有终点。}`
  },

  "00s_ending_ip_operator": {
    isEnding: true,
    endingRank: "legendary",
    endingTitle: "IP运营大师",
    endingEra: "00s",
    chapter: "终章",
    title: "IP运营大师",
    text: `{narration:你成立了IP运营工作室，将自己的网文IP进行全产业链开发。}
{narration:你的作品被改编成游戏、动漫、影视，每一个改编都取得了商业成功。你建立了一套成熟的IP开发和运营体系。}
{narration:到了2012年，你的IP工作室年营收超过三亿，管理着十几个头部IP。你成了中国IP产业的标杆人物。}
{system|系统:最终评价--传奇。}
{narration:你的模式被业界称为「IP工厂」，你的方法论被写进了商学院的案例。}
{narration:你站在工作室的IP墙前，看着自己创造的一个个角色和世界，心中自豪。}
{thought:文字是最廉价的创作工具，但也是最强大的IP源头。}
{narration:你微微笑了。这些故事，这些世界，都是你创造的。}`,
    onEnter: (state, engine) => {
      engine.unlockAchievement({ id: "00s_ip", name: "IP大师", desc: "打造IP运营帝国" });
    }
  },

  "00s_ending_screenwriter": {
    isEnding: true,
    endingRank: "good",
    endingTitle: "金牌编剧",
    endingEra: "00s",
    chapter: "终章",
    title: "金牌编剧",
    text: `{narration:你转型做了影视编剧，将自己的网文改编成电视剧和电影。}
{narration:你对故事节奏和人物塑造的理解远超同行--毕竟你脑子里装着未来二十年的经典作品结构。你的剧本总是能打动观众。}
{system|系统:最终评价--美好。}
{narration:到了2012年，你已经写了五部电视剧和两部电影的剧本，其中三部电视剧成了当年的收视冠军。你成了影视圈炙手可热的金牌编剧。}
{narration:你坐在片场，看着自己的文字变成画面，心中感慨。}
{thought:从写网文到写剧本，介质变了，但讲故事的本质没变。}
{narration:你看着监视器里的演员表演，微微笑了。这就是你想要的生活。}`
  }
});
