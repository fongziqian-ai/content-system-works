// ============================================================
//  逆流 · 穿越逆袭系统 - 2010年代剧情扩展包
//  灵感来源：重生之APP大亨、重生之移动互联网
// ============================================================

registerNodes({

  // ============================================================
  //  App线扩展 - 从 10s_app_1 起注入新剧情
  // ============================================================

  "10s_app_1": {
    chapter: "第二章 · 代码改变世界",
    title: "第一个App",
    text: `{narration:你决定做App开发。作为一个程序员，这是你最擅长的领域。}
{narration:你白天在公司写外包代码，晚上回到出租屋写自己的App。你选择的切入点是--手机清理工具。}
{thought:2010年的安卓手机卡顿问题极其严重，一个好用的清理工具能解决大量用户的痛点。而且这类工具获客成本低、留存率高。}
{narration:一个月后，你的第一个App--「极速清理大师」上线了。界面简洁，功能实用。}
{time:三个月后}
{narration:你的App下载量突破了一百万。2010年的应用市场竞争还不激烈，一个好产品很容易脱颖而出。}
{system|系统:首个产品验证成功。用户增长超预期。}
{narration:你开始收到广告联盟的收入--每天几百块。虽然不多，但已经超过了你的工资。}
{narration:但你很快发现，工具App的天花板有限。用户用完即走，停留时间短，广告变现效率低。}
{thought:我需要找到更有想象力的方向。}
{narration:你面临一个关键选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds += 5000;
      engine.state.systemPoints += 100;
      state.stats.intelligence += 2;
    },
    choices: [
      { text: "辞职全职创业，做工具矩阵", next: "10s_app_fulltime", require: { boldness: 7 }, effects: { boldness: 1 } },
      { text: "转型做社交App", next: "10s_app_social_prep", require: { charisma: 7 }, effects: { charisma: 1 } },
      { text: "转型做移动游戏", next: "10s_app_game_prep", effects: { intelligence: 1 } },
      { text: "卖掉App，套现做投资", next: "10s_app_sell_prep", effects: { boldness: -1 } }
    ]
  },

  "10s_app_fulltime": {
    chapter: "第三章 · 全职创业",
    title: "辞职",
    text: `{narration:你递交了辞职信。主管很惊讶，同事们觉得你疯了。}
{dialogue|主管:周逸，你一个月薪3000的程序员，辞职能干什么？}
{dialogue|你:我的App一个月的广告收入已经超过工资了。而且我知道，移动App的窗口期就这么几年。}
{narration:你收拾好东西，走出了公司。阳光照在脸上，你感觉自己从未如此清醒。}
{narration:全职创业后，你把所有时间都投入到了App开发中。你开始做工具矩阵--清理、杀毒、电池优化、文件管理，一系列工具App覆盖了手机优化的各个方面。}
{time:2011年}
{narration:你的工具矩阵下载量突破一千万，月广告收入超过五万。你从一个单打独斗的程序员，变成了一个小型创业团队的头。}
{narration:你招了两个程序员帮你写代码，一个客服处理用户反馈。团队虽然只有四个人，但效率很高。}
{system|系统:工具矩阵模式跑通。月收入5万+。}
{narration:但你也意识到了工具App的局限--用户停留时间短，变现方式单一。你需要找到新的增长点。}
{narration:此时，一个消息引起了你的注意：微信用户突破一亿。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 100000;
      state.stats.reputation += 5;
      state.stats.connections += 2;
    },
    choices: [
      { text: "利用工具流量做内容分发", next: "10s_app_content_dist", effects: { intelligence: 1 } },
      { text: "转型做社交或社区App", next: "10s_app_social_prep", require: { charisma: 7 } },
      { text: "做移动游戏，切入高变现赛道", next: "10s_app_game_prep" },
      { text: "继续深耕工具，做到极致", next: "10s_app_tool_king" }
    ]
  },

  "10s_app_content_dist": {
    chapter: "第四章 · 流量变现",
    title: "内容分发",
    text: `{narration:你决定利用工具App的流量做内容分发。}
{narration:你在清理工具里嵌入了一个"推荐"模块，根据用户的兴趣推荐新闻、视频、游戏等内容。用户点击推荐内容时，你可以获得分成收入。}
{thought:这就是后来"今日头条"模式的简化版--用算法推荐内容，用广告变现流量。}
{narration:内容分发模块上线后，你的收入翻了一倍。用户的平均停留时间从30秒增加到了2分钟。}
{time:2012年}
{narration:你的工具矩阵+内容分发模式月收入突破了二十万。你开始引起投资人的注意。}
{dialogue|投资人:周总，你的产品矩阵很有想象力。工具获客，内容留存，广告变现，这是一个完整的商业闭环。}
{system|系统:内容分发策略成功！收入翻倍。}
{narration:你面临一个关键选择：是接受融资加速扩张，还是保持独立稳健发展？}`,
    onEnter: (state, engine) => {
      state.stats.funds = 300000;
      state.stats.intelligence += 2;
      engine.state.systemPoints += 100;
    },
    choices: [
      { text: "接受融资，加速扩张", next: "10s_app_funding", require: { charisma: 7 }, effects: { reputation: 2 } },
      { text: "保持独立，用利润滚动发展", next: "10s_app_organic", effects: { intelligence: 1 } },
      { text: "转型做内容平台", next: "10s_app_platform_prep", require: { intelligence: 10 } }
    ]
  },

  "10s_app_funding": {
    chapter: "第五章 · 融资扩张",
    title: "融资",
    text: `{narration:你决定接受融资，加速扩张。}
{narration:经过多轮谈判，你拿到了五百万美元的A轮融资，估值两千万美元。}
{dialogue|投资人:周总，这笔钱够你把工具矩阵做到亿级用户。但你也得想清楚，下一步往哪里走。}
{narration:有了资金，你加速了产品研发和用户获取。你不仅在国内市场扩张，还开始布局海外市场--东南亚、印度、巴西，这些新兴市场的智能手机正在快速普及。}
{time:2013年}
{narration:你的工具矩阵全球用户突破一亿，月收入超过一百万美元。你从一个在出租屋里写代码的程序员，成长为一家跨国公司的CEO。}
{narration:但规模的扩大也带来了新的挑战：团队管理、国际化运营、竞争加剧……}
{system|系统:融资扩张策略成功！全球用户突破一亿。}
{narration:你面临下一个关键决策。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 5000000;
      state.stats.reputation += 15;
      state.stats.connections += 8;
      engine.state.systemPoints += 300;
    },
    choices: [
      { text: "全力出海，做全球化工具帝国", next: "10s_ending_app_global", require: { intelligence: 10, boldness: 9 } },
      { text: "转型做内容平台", next: "10s_app_platform_prep", require: { intelligence: 10 } },
      { text: "被大公司收购", next: "10s_ending_app_acquired", effects: { funds: 50000000 } },
      { text: "上市套现", next: "10s_ending_app_ipo", require: { boldness: 10, charisma: 9 } }
    ]
  },

  "10s_app_organic": {
    chapter: "第五章 · 稳健发展",
    title: "有机增长",
    text: `{narration:你决定不融资，靠自身利润滚动发展。}
{narration:这个选择意味着更慢的增长，但也意味着更大的控制权和更稳健的节奏。}
{time:2012-2013年}
{narration:你把利润的70%投入产品研发，30%留作储备。公司稳步扩张，没有大起大落。}
{narration:你的工具矩阵用户增长到五千万，月收入稳定在五十万。虽然规模不如融资的同行，但利润率极高--超过60%。}
{dialogue|你:没有融资的压力，我可以按照自己的节奏做事。}
{thought:但移动互联网的竞争越来越激烈。巨头开始入场做工具App，我需要找到差异化。}
{system|系统:有机增长模式稳健。利润率领先行业。}
{narration:你面临一个选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 1000000;
      state.stats.intelligence += 1;
    },
    choices: [
      { text: "深耕工具，做精品", next: "10s_app_tool_king" },
      { text: "转型做内容平台", next: "10s_app_platform_prep", require: { intelligence: 10 } },
      { text: "出海寻找增量", next: "10s_app_overseas", effects: { boldness: 1 } },
      { text: "接受融资，加速扩张", next: "10s_app_funding", require: { charisma: 7 } }
    ]
  },

  "10s_app_overseas": {
    chapter: "第五章 · 稳健发展",
    title: "出海",
    text: `{narration:你决定把目光投向海外市场。}
{narration:2012年，东南亚、印度、巴西等新兴市场的智能手机正在快速普及。这些市场的用户需求和2010年的中国非常相似--手机卡顿、存储不足、需要清理工具。}
{narration:你把工具App翻译成多国语言，发布到Google Play和各国的应用市场。}
{time:2013年}
{narration:海外市场的增长超乎想象。你的App在印度和东南亚多个国家登上了工具榜前列。}
{dialogue|你:海外市场的竞争远没有国内激烈。同样的产品，在海外可以获得十倍于国内的下载量。}
{narration:你的全球用户突破八千万，月收入超过八十万。你用很少的资源撬动了巨大的海外市场。}
{system|系统:出海策略成功！海外用户占比超过60%。}
{narration:你面临下一步的选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 2000000;
      state.stats.intelligence += 2;
      state.stats.connections += 3;
    },
    choices: [
      { text: "融资加速海外扩张", next: "10s_app_funding", require: { charisma: 7 } },
      { text: "深耕海外，做全球化工具", next: "10s_ending_app_global", require: { intelligence: 10, boldness: 9 } },
      { text: "利用海外流量做内容平台", next: "10s_app_platform_prep", require: { intelligence: 10 } }
    ]
  },

  "10s_app_tool_king": {
    chapter: "第六章 · 工具之王",
    title: "深耕工具",
    text: `{narration:你决定深耕工具领域，做到极致。}
{narration:你不再追求用户量的快速增长，而是专注于提升产品的品质和用户满意度。你的每一款工具App都打磨到行业最佳。}
{time:2013-2014年}
{narration:你的工具虽然用户量不是最大的，但用户评分和留存率都是行业第一。你的App被多个应用市场推荐为"精品应用"。}
{narration:你的收入虽然不如融资扩张的同行，但利润率极高，公司运营非常健康。}
{dialogue|你:不是每个公司都需要做大。把一件事做到极致，就是最好的护城河。}
{system|系统:深耕工具策略成功。产品品质行业领先。}
{narration:但2014年之后，手机厂商开始内置清理和优化功能，第三方工具App的市场空间被压缩。}
{thought:工具App的天花板到了。我需要转型。}
{narration:你面临一个关键选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 1500000;
      state.stats.reputation += 8;
      state.stats.intelligence += 1;
    },
    choices: [
      { text: "转型做内容平台", next: "10s_app_platform_prep", require: { intelligence: 10 } },
      { text: "转型做移动游戏", next: "10s_app_game_prep" },
      { text: "出海寻找新市场", next: "10s_app_overseas", effects: { boldness: 1 } },
      { text: "卖掉公司，做投资", next: "10s_ending_app_acquired", effects: { funds: 10000000 } }
    ]
  },

  "10s_app_social_prep": {
    chapter: "第四章 · 社交之路",
    title: "社交",
    text: `{narration:你决定转型做社交App。}
{narration:你知道微信将在2011年诞生并统治社交领域，所以你不做通用社交，而是选择垂直社交。}
{thought:垂直社交是唯一能在微信阴影下生存的社交赛道。}
{narration:经过调研，你选择了一个方向--陌生人社交。你知道陌陌会在2011年上线并迅速走红，但你可以做一个差异化的产品。}
{narration:你选择的切入点是"兴趣社交"--让有共同兴趣的陌生人连接起来。不像陌陌主打"附近的人"，你的App主打"有共同爱好的人"。}
{time:2011年}
{narration:你的兴趣社交App"同好"上线了。你利用工具App的流量为它导流，很快就积累了第一批种子用户。}
{system|系统:社交App方向确定。差异化定位：兴趣社交。}
{narration:但社交App的冷启动极其困难。你需要找到突破点。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 50000;
      state.stats.charisma += 2;
    },
    choices: [
      { text: "通过工具App导流", next: "10s_app_social_growth", effects: { intelligence: 1 } },
      { text: "做校园市场，口碑传播", next: "10s_app_social_campus", effects: { charisma: 1 } },
      { text: "做事件营销，引爆话题", next: "10s_app_social_viral", require: { boldness: 8 }, effects: { boldness: 1 } }
    ]
  },

  "10s_app_social_growth": {
    chapter: "第五章 · 社交之路",
    title: "增长",
    text: `{narration:你利用工具App的流量为"同好"导流。你在清理工具的开屏广告和推荐位中植入社交App的推广。}
{narration:这个策略效果显著。一个月内，"同好"的用户从零增长到了五十万。}
{narration:但你也发现了一个问题：工具导入的用户质量不高，很多用户注册后不活跃。}
{dialogue|你:社交App的核心不是用户量，而是活跃度和匹配效率。}
{narration:你开始优化产品的匹配算法，让有共同兴趣的用户更容易找到彼此。你还增加了语音聊天和兴趣小组功能，提升用户粘性。}
{time:2012年}
{narration:"同好"的日活用户稳定在十万，用户平均日在线时长超过30分钟。虽然规模不大，但用户粘性极强。}
{narration:你的社交App开始引起投资人的关注。}
{system|系统:社交App增长策略见效。用户粘性强。}
{narration:你面临一个选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 200000;
      state.stats.intelligence += 2;
    },
    choices: [
      { text: "融资加速增长", next: "10s_app_social_fund", require: { charisma: 8 } },
      { text: "保持独立，稳健发展", next: "10s_ending_social_niche" },
      { text: "转型做社区+内容", next: "10s_app_platform_prep", require: { intelligence: 10 } }
    ]
  },

  "10s_app_social_campus": {
    chapter: "第五章 · 社交之路",
    title: "校园",
    text: `{narration:你决定从校园市场切入，通过口碑传播获取用户。}
{narration:你在江城几所大学组织了线下活动，推广"同好"App。你还设计了一个"校园大使"计划，招募大学生在校园内推广。}
{narration:校园策略的效果超出了预期。大学生是社交App最活跃的用户群体，他们的口碑传播效率极高。}
{time:2012年}
{narration:"同好"在江城的高校圈子里火了。日活用户突破五万，用户平均日在线时长超过40分钟。}
{dialogue|大学生:这个App太好玩了！我在上面找到了好多有共同爱好的朋友。}
{narration:你开始向其他城市的高校扩张。}
{system|系统:校园市场策略成功！用户活跃度极高。}
{narration:你面临一个选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 100000;
      state.stats.charisma += 3;
      state.stats.connections += 3;
    },
    choices: [
      { text: "融资向全国校园扩张", next: "10s_app_social_fund", require: { charisma: 8 } },
      { text: "从校园扩展到白领市场", next: "10s_app_social_expand", effects: { boldness: 1 } },
      { text: "深耕校园，做精品社区", next: "10s_ending_social_niche" }
    ]
  },

  "10s_app_social_viral": {
    chapter: "第五章 · 社交之路",
    title: "病毒式传播",
    text: `{narration:你决定做一次事件营销，让"同好"一夜爆红。}
{narration:你策划了一个"寻找江城最有意思的人"活动，用户在"同好"上发布自己的兴趣和故事，获得点赞最多的人可以得到一万元奖金。}
{narration:这个活动在微博和论坛上引发了热议。很多自媒体主动报道，大量新用户涌入。}
{time:一周后}
{narration:"同好"的用户从五万暴涨到一百万。服务器差点被挤爆。}
{dialogue|你:这就是病毒式传播的力量。}
{narration:但爆发式增长也带来了问题：服务器承载不住、垃圾信息泛滥、用户体验下降。}
{thought:增长太快也是一种风险。}
{system|系统:病毒式传播成功！用户突破百万。但需要解决增长带来的问题。}
{narration:你面临一个选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 50000;
      state.stats.reputation += 10;
      state.stats.boldness += 1;
    },
    choices: [
      { text: "紧急融资扩容服务器", next: "10s_app_social_fund", require: { charisma: 8 } },
      { text: "控制增长，保住体验", next: "10s_ending_social_niche", effects: { intelligence: 1 } },
      { text: "趁热打铁，继续猛推", next: "10s_app_social_risk", effects: { boldness: 1 } }
    ]
  },

  "10s_app_social_fund": {
    chapter: "第六章 · 社交之路",
    title: "融资",
    text: `{narration:你决定引入融资，加速社交App的增长。}
{narration:你的"同好"App凭借差异化定位和良好的用户数据，吸引了多家投资机构的关注。}
{dialogue|投资人:周总，兴趣社交是一个很好的赛道。微信做不到的事，你可以做。}
{narration:经过谈判，你拿到了一千万美元的B轮融资，估值五千万美元。}
{time:2013-2014年}
{narration:有了充足的资金，你加速了用户增长。你在全国范围内推广"同好"，同时在产品上不断创新--增加了视频社交、语音房、兴趣直播等功能。}
{narration:到2014年底，"同好"注册用户突破两千万，日活三百万。你成为了垂直社交领域的头部玩家。}
{system|系统:社交App融资扩张成功！用户突破两千万。}
{narration:你面临最终的抉择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 5000000;
      state.stats.reputation += 15;
      state.stats.connections += 8;
      engine.state.systemPoints += 300;
    },
    choices: [
      { text: "冲击上市", next: "10s_ending_social_empire", require: { boldness: 10, charisma: 10 } },
      { text: "被巨头收购", next: "10s_ending_app_acquired", effects: { funds: 50000000 } },
      { text: "转型做社交+内容平台", next: "10s_ending_social_platform", require: { intelligence: 10, charisma: 10 } }
    ]
  },

  "10s_app_social_expand": {
    chapter: "第六章 · 社交之路",
    title: "扩张",
    text: `{narration:你决定从校园扩展到白领市场。}
{narration:你在产品中增加了职场兴趣、周末活动、同城社交等功能，吸引白领用户。}
{time:2013年}
{narration:"同好"的用户从校园扩展到了白领群体。日活用户突破五十万，用户画像更加丰富。}
{narration:你的社交App开始产生商业价值--品牌广告、活动合作、会员增值服务。}
{system|系统:市场扩张策略成功！用户群体多元化。}
{narration:你面临一个选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 300000;
      state.stats.charisma += 2;
    },
    choices: [
      { text: "融资加速全国扩张", next: "10s_app_social_fund", require: { charisma: 8 } },
      { text: "稳健发展，深耕现有市场", next: "10s_ending_social_niche" }
    ]
  },

  "10s_app_social_risk": {
    chapter: "第六章 · 社交之路",
    title: "失控",
    text: `{narration:你决定趁热打铁，继续猛推用户增长。}
{narration:你投入大量资金做广告投放和补贴，用户量继续飙升。但服务器问题和垃圾信息问题越来越严重。}
{time:一个月后}
{narration:用户量突破三百万，但日活率从40%下降到了15%。大量用户注册后不再使用。}
{narration:更糟糕的是，一些不法分子开始利用"同好"进行诈骗和骚扰，负面新闻开始出现。}
{dialogue|媒体记者:请问"同好"App如何监管平台上的违法行为？}
{thought:增长太快，管理和安全跟不上……}
{system|系统:⚠️ 过快增长导致管理和安全问题。用户留存率下降。}
{narration:你面临一个危机选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 20000;
      state.stats.reputation -= 3;
    },
    choices: [
      { text: "紧急加强安全和审核", next: "10s_app_social_fix", effects: { intelligence: 1 } },
      { text: "卖掉App，及时止损", next: "10s_ending_social_failed", effects: { funds: 500000 } },
      { text: "不管了，继续冲量", next: "10s_ending_social_crash" }
    ]
  },

  "10s_app_social_fix": {
    chapter: "第六章 · 社交之路",
    title: "修复",
    text: `{narration:你决定紧急加强安全和内容审核。}
{narration:你招了一个十人的审核团队，24小时轮班监控平台内容。你还引入了AI辅助审核系统，自动识别和过滤违规内容。}
{narration:经过一个月的整顿，平台的安全问题得到了控制。负面新闻逐渐减少。}
{dialogue|你:安全是社交App的生命线。没有安全，就没有信任；没有信任，就没有社交。}
{time:2013年}
{narration:平台恢复健康后，用户留存率回升到了25%。虽然不如巅峰时期，但比失控状态好多了。}
{narration:你从中吸取了深刻的教训：增长不能以牺牲用户体验和安全为代价。}
{system|系统:安全整顿完成。平台恢复健康。}
{narration:你面临下一步的选择。}`,
    onEnter: (state, engine) => {
      state.stats.intelligence += 2;
      state.stats.reputation += 2;
    },
    choices: [
      { text: "融资加速增长", next: "10s_app_social_fund", require: { charisma: 8 } },
      { text: "稳健发展，专注品质", next: "10s_ending_social_niche" }
    ]
  },

  "10s_app_game_prep": {
    chapter: "第四章 · 游戏之路",
    title: "移动游戏",
    text: `{narration:你决定转型做移动游戏。}
{narration:2011年，移动游戏市场开始爆发。你知道未来几年里，移动游戏将成为最赚钱的App品类。}
{thought:工具App赚的是辛苦钱，游戏App赚的是快钱和大钱。}
{narration:但你面临一个问题：你是一个程序员，懂技术但不懂游戏设计。你需要找到一个切入点。}
{narration:你决定从最简单的休闲游戏入手。你知道"愤怒的小鸟"和"水果忍者"这类休闲游戏在2010-2011年风靡全球，但中国本土的休闲游戏还很少。}
{narration:你花了一个月，做出了一款简单的消除类游戏"方块消消乐"。游戏机制简单--消除三个以上相同颜色的方块就能得分。}
{time:2011年}
{narration:"方块消消乐"上线了。凭借简洁的画面和上瘾的玩法，游戏很快获得了大量下载。}
{system|系统:移动游戏方向确定。首款产品上线。}
{narration:你面临一个关键选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 50000;
      state.stats.intelligence += 1;
    },
    choices: [
      { text: "免费+广告模式，做大用户量", next: "10s_app_game_free", effects: { intelligence: 1 } },
      { text: "付费下载，赚高品质用户", next: "10s_app_game_paid", effects: { boldness: 1 } },
      { text: "免费+内购，做长线运营", next: "10s_app_game_iap", require: { intelligence: 9 }, effects: { intelligence: 1 } }
    ]
  },

  "10s_app_game_free": {
    chapter: "第五章 · 游戏之路",
    title: "免费",
    text: `{narration:你选择了免费+广告模式。}
{narration:"方块消消乐"免费下载，通过游戏内广告变现。由于游戏上瘾性强，用户停留时间长，广告收入可观。}
{time:2012年}
{narration:游戏下载量突破五百万，月广告收入超过十万。你趁热打铁，又推出了几款类似玩法的休闲游戏。}
{narration:你的休闲游戏矩阵月收入稳定在三十万以上。}
{dialogue|你:免费模式的精髓是降低门槛，用规模换收入。}
{system|系统:免费+广告模式成功。月收入30万+。}
{narration:但你也意识到，休闲游戏的天花板有限。用户忠诚度低，生命周期短。你需要做更有深度的游戏。}
{narration:你面临一个选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 300000;
      state.stats.intelligence += 1;
    },
    choices: [
      { text: "做中重度游戏，提升ARPU", next: "10s_app_game_midcore", require: { intelligence: 9 } },
      { text: "融资做游戏发行平台", next: "10s_app_game_platform", require: { charisma: 8 } },
      { text: "继续做休闲游戏矩阵", next: "10s_ending_casual_king" }
    ]
  },

  "10s_app_game_paid": {
    chapter: "第五章 · 游戏之路",
    title: "付费",
    text: `{narration:你选择了付费下载模式。}
{narration:"方块消消乐"定价6元下载。在免费游戏当道的市场里，这是一个大胆的选择。}
{narration:但你相信，付费模式能筛选出真正喜欢游戏的用户，也能保证游戏品质不被广告体验拖累。}
{time:2012年}
{narration:付费模式的效果出乎意料地好。虽然下载量不如免费模式，但用户满意度和口碑远超同行。}
{narration:你的游戏在App Store付费榜上长期排名前十。月收入稳定在五万以上。}
{dialogue|玩家:这是我花过的最值的6块钱。游戏没有广告，体验太好了。}
{system|系统:付费模式成功。用户口碑极佳。}
{narration:但付费模式的天花板也明显--下载量有限，增长缓慢。你面临一个选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 150000;
      state.stats.reputation += 5;
    },
    choices: [
      { text: "转免费+内购，扩大用户量", next: "10s_app_game_iap", require: { intelligence: 9 } },
      { text: "坚持付费，做精品游戏品牌", next: "10s_ending_indie_game_studio" },
      { text: "做游戏发行平台", next: "10s_app_game_platform", require: { charisma: 8 } }
    ]
  },

  "10s_app_game_iap": {
    chapter: "第五章 · 游戏之路",
    title: "内购",
    text: `{narration:你选择了免费+内购模式。}
{narration:"方块消消乐"免费下载，但增加了内购道具--额外的生命、特殊方块、皮肤等。}
{narration:你知道，免费+内购是移动游戏最赚钱的模式。虽然大部分用户不付费，但少数"鲸鱼用户"的贡献足以覆盖所有成本。}
{time:2012年}
{narration:内购模式的效果惊人。游戏月收入从五万飙升到了五十万。其中，不到1%的付费用户贡献了80%的收入。}
{dialogue|你:这就是移动游戏的商业本质--用免费用户做规模，用付费用户做收入。}
{system|系统:内购模式大获成功！月收入50万+。}
{narration:你的成功引起了投资人的关注。你面临一个选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 500000;
      state.stats.intelligence += 2;
      engine.state.systemPoints += 100;
    },
    choices: [
      { text: "融资做游戏公司", next: "10s_app_game_fund", require: { charisma: 8 } },
      { text: "做中重度游戏，提升ARPU", next: "10s_app_game_midcore", require: { intelligence: 9 } },
      { text: "做游戏发行平台", next: "10s_app_game_platform", require: { charisma: 8 } }
    ]
  },

  "10s_app_game_midcore": {
    chapter: "第六章 · 游戏之路",
    title: "中重度",
    text: `{narration:你决定做中重度游戏，提升ARPU（每用户平均收入）。}
{narration:休闲游戏的ARPU通常只有几毛钱，而中重度游戏可以达到几块甚至几十块。}
{narration:你开始开发一款卡牌策略游戏"三国群英传"。这款游戏融合了卡牌收集、策略对战和社交互动，比休闲游戏有更深的玩法和更长的生命周期。}
{time:2013年}
{narration:"三国群英传"上线后大获成功。月流水突破五百万，ARPU是休闲游戏的二十倍。}
{dialogue|玩家:这游戏太上头了！为了抽到SSR武将，我充了五千块了。}
{narration:你的游戏公司从一个小工作室，成长为了月流水五百万的游戏公司。}
{system|系统:中重度游戏策略成功！月流水500万+。}
{narration:你面临最终的抉择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 3000000;
      state.stats.intelligence += 3;
      state.stats.reputation += 10;
      engine.state.systemPoints += 200;
    },
    choices: [
      { text: "融资扩张，做游戏帝国", next: "10s_app_game_fund", require: { charisma: 8 } },
      { text: "被大游戏公司收购", next: "10s_ending_app_acquired", effects: { funds: 50000000 } },
      { text: "保持独立，做精品游戏", next: "10s_ending_game_studio" }
    ]
  },

  "10s_app_game_fund": {
    chapter: "第七章 · 游戏之路",
    title: "融资",
    text: `{narration:你决定融资扩张，打造游戏帝国。}
{narration:你的游戏公司凭借出色的产品数据，拿到了三千万美元的融资。}
{time:2014-2015年}
{narration:有了资金，你扩张了游戏产品线。你同时运营多款中重度游戏，覆盖了卡牌、策略、RPG等多个品类。}
{narration:你还开始布局海外市场，把游戏翻译成多国语言，发布到全球各地。}
{narration:到2015年，你的游戏公司年流水超过五亿，成为了中国移动游戏领域的头部公司之一。}
{system|系统:游戏融资扩张成功！年流水5亿+。}
{narration:你面临最终的抉择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 20000000;
      state.stats.reputation += 20;
      state.stats.connections += 10;
      engine.state.systemPoints += 500;
    },
    choices: [
      { text: "冲击上市", next: "10s_ending_game_empire_new", require: { boldness: 10, intelligence: 10 } },
      { text: "被巨头收购", next: "10s_ending_app_acquired", effects: { funds: 100000000 } },
      { text: "转型做游戏发行平台", next: "10s_ending_game_platform_new", require: { charisma: 10 } }
    ]
  },

  "10s_app_game_platform": {
    chapter: "第六章 · 游戏之路",
    title: "发行平台",
    text: `{narration:你决定不只做游戏，而是做游戏发行平台。}
{narration:你的逻辑是：做游戏有爆款也有扑街，但做发行平台，不管哪个游戏火，你都能赚钱。}
{narration:你利用自己的游戏开发经验，为其他游戏开发者提供发行服务--包括渠道对接、市场推广、数据分析、变现优化。}
{time:2013-2014年}
{narration:你的发行平台迅速成长。你签下了几十款游戏，其中有几款成为了爆款。}
{narration:你的平台模式让你不依赖于单一产品的成败，收入更加稳定。}
{system|系统:游戏发行平台模式跑通。收入多元化。}
{narration:你面临最终的抉择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 2000000;
      state.stats.connections += 8;
      state.stats.reputation += 8;
    },
    choices: [
      { text: "融资扩张，做最大发行平台", next: "10s_ending_game_platform_new", require: { charisma: 10 } },
      { text: "被大平台收购", next: "10s_ending_app_acquired", effects: { funds: 30000000 } },
      { text: "保持独立，稳健发展", next: "10s_ending_game_publisher" }
    ]
  },

  "10s_app_platform_prep": {
    chapter: "第六章 · 平台之路",
    title: "平台",
    text: `{narration:你决定从单一产品转型为内容平台。}
{narration:你利用工具App积累的流量和用户数据，打造了一个内容推荐平台。}
{narration:你的平台不仅有新闻资讯，还有短视频、小说、漫画等多种内容形式。用户可以根据兴趣定制自己的内容流。}
{thought:这就是"今日头条"+"抖音"的融合体。虽然我做不到它们的规模，但在垂直领域可以有所作为。}
{time:2013年}
{narration:你的内容平台日活用户突破一百万。你通过信息流广告变现，月收入超过五十万。}
{system|系统:内容平台转型初步成功。日活100万+。}
{narration:你面临一个关键选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 500000;
      state.stats.intelligence += 2;
      state.stats.reputation += 5;
    },
    choices: [
      { text: "融资加速平台扩张", next: "10s_app_platform_fund", require: { charisma: 8 } },
      { text: "深耕垂直领域，做精品平台", next: "10s_ending_content_platform" },
      { text: "被大公司收购", next: "10s_ending_app_acquired", effects: { funds: 20000000 } }
    ]
  },

  "10s_app_platform_fund": {
    chapter: "第七章 · 平台之路",
    title: "融资",
    text: `{narration:你决定融资加速内容平台的扩张。}
{narration:你的平台数据和商业模式吸引了投资人的注意。你拿到了一千万美元的融资。}
{time:2014-2015年}
{narration:有了资金，你加速了内容生态的建设。你邀请了大量内容创作者入驻，丰富了平台的内容供给。}
{narration:你还引入了算法推荐系统，根据用户的兴趣和行为精准推荐内容。用户停留时间从平均5分钟增加到了20分钟。}
{narration:到2015年，你的平台日活用户突破五百万，月收入超过三百万。}
{system|系统:内容平台融资扩张成功！日活500万+。}
{narration:你面临最终的抉择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 5000000;
      state.stats.reputation += 15;
      state.stats.connections += 8;
      engine.state.systemPoints += 300;
    },
    choices: [
      { text: "冲击上市", next: "10s_ending_content_empire", require: { boldness: 10, intelligence: 10 } },
      { text: "被巨头收购", next: "10s_ending_app_acquired", effects: { funds: 100000000 } },
      { text: "保持独立，深耕垂直", next: "10s_ending_content_platform" }
    ]
  },

  "10s_app_sell_prep": {
    chapter: "第四章 · 套现之路",
    title: "出售",
    text: `{narration:你决定卖掉App，套现做投资。}
{narration:你的"极速清理大师"有一百万下载量，在2010年的市场里算是一个不错的资产。}
{narration:你接触了几家有意向的买家。一家工具厂商愿意出五十万收购你的App。}
{dialogue|买家:周总，你的App用户量不错，但变现能力有限。五十万是一个合理的价格。}
{thought:五十万……对我来说是一笔巨款，但和未来的价值比，简直是九牛一毛。}
{narration:你面临一个选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 5000;
    },
    choices: [
      { text: "接受五十万，套现离场", next: "10s_app_sell_done", effects: { funds: 500000 } },
      { text: "不卖，自己继续做", next: "10s_app_fulltime", effects: { boldness: 1 } },
      { text: "谈判提高价格", next: "10s_app_sell_negotiate", require: { charisma: 7 } }
    ]
  },

  "10s_app_sell_negotiate": {
    chapter: "第四章 · 套现之路",
    title: "谈判",
    text: `{narration:你决定不接受第一次报价，而是谈判争取更好的价格。}
{narration:你展示了App的详细数据--用户增长曲线、留存率、广告收入趋势。你还暗示有其他买家在接触。}
{dialogue|你:我的App用户还在快速增长，三个月后可能值一百万。你现在出五十万，是在捡便宜。}
{narration:经过多轮谈判，买家同意以八十万收购。}
{system|系统:谈判成功！收购价提高60%。}
{narration:你拿到了八十万，开始寻找投资机会。}`,
    choices: [
      { text: "做天使投资", next: "10s_ending_angel_investor" },
      { text: "再创业，做更大的事", next: "10s_app_fulltime", effects: { funds: -400000, boldness: 2 } }
    ]
  },

  "10s_app_sell_done": {
    chapter: "第四章 · 套现之路",
    title: "套现",
    text: `{narration:你接受了五十万的报价，卖掉了你的第一个App。}
{narration:手里有了五十万现金，你开始寻找投资机会。你利用自己对移动互联网趋势的了解，投资了几个早期项目。}
{time:2012-2013年}
{narration:你的投资命中率很高。你投的几个项目中，有两个后来获得了A轮融资，估值翻了好几倍。}
{narration:你的投资组合价值增长到了两百万。}
{system|系统:转型投资成功。投资组合持续增值。}
{narration:你面临一个选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 500000;
      state.stats.intelligence += 1;
    },
    choices: [
      { text: "继续做天使投资", next: "10s_ending_angel_investor" },
      { text: "用投资收益再创业", next: "10s_app_platform_prep", effects: { boldness: 1 } },
      { text: "做投资人，专注早期项目", next: "10s_ending_vc_partner" }
    ]
  },


  // ============================================================
  //  内容线扩展 - 从 10s_video_1 起注入新剧情
  // ============================================================

  "10s_video_1": {
    chapter: "第二章 · 内容为王",
    title: "内容创业",
    text: `{narration:你决定做内容创作。2010年，微博刚刚兴起，短视频平台还在萌芽阶段。这是内容创作者最好的时代。}
{narration:你注册了微博账号，开始发布科技和互联网行业的内容。你的内容有前瞻性、有深度、有观点，很快在微博上积累了第一批粉丝。}
{time:2011年}
{narration:你的微博粉丝突破了十万。你开始接到商业合作邀请--品牌推广、演讲、专栏写作。}
{thought:但我知道，微博只是开始。真正的内容爆发将在2013-2016年，短视频和直播将彻底改变内容生态。}
{narration:你开始思考下一步的方向。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 20000;
      state.stats.reputation += 5;
      state.stats.charisma += 2;
    },
    choices: [
      { text: "深耕微博，做大V", next: "10s_video_weibo", effects: { charisma: 1 } },
      { text: "提前布局短视频", next: "10s_video_short_prep", effects: { intelligence: 1 } },
      { text: "做微信公众号", next: "10s_video_wechat", effects: { intelligence: 1 } },
      { text: "做直播", next: "10s_video_live_prep", require: { charisma: 8 } }
    ]
  },

  "10s_video_weibo": {
    chapter: "第三章 · 内容为王",
    title: "微博大V",
    text: `{narration:你决定深耕微博，做大V。}
{narration:你每天发布3-5条高质量内容，涵盖科技评论、行业分析、热点点评。你的内容风格独特--既有深度分析，又有幽默表达。}
{time:2012年}
{narration:你的微博粉丝突破五十万。你成了科技领域的知名大V，每条微博都有数千条转发和评论。}
{narration:你的年收入超过三十万，主要来自品牌广告和商业合作。}
{system|系统:微博大V路线成功。粉丝50万+。}
{narration:但你也意识到，微博的流量分配越来越偏向头部账号和热点话题。中腰部创作者的生存空间在压缩。}
{thought:我需要多元化布局，不能只依赖微博。}
{narration:你面临一个选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 150000;
      state.stats.reputation += 8;
      state.stats.charisma += 2;
    },
    choices: [
      { text: "同时布局微信公众号", next: "10s_video_wechat", effects: { intelligence: 1 } },
      { text: "提前布局短视频", next: "10s_video_short_prep", effects: { intelligence: 1 } },
      { text: "做自媒体矩阵", next: "10s_video_matrix", effects: { boldness: 1 } }
    ]
  },

  "10s_video_wechat": {
    chapter: "第三章 · 内容为王",
    title: "公众号",
    text: `{narration:你决定做微信公众号。}
{narration:2012年微信公众号上线，你第一时间注册了账号。你知道公众号将成为未来几年最重要的内容平台之一。}
{narration:你把微博上的深度内容迁移到公众号，同时增加了更多长文和系列专题。公众号的读者更加注重内容质量，你的深度分析在这里找到了最忠实的读者。}
{time:2013年}
{narration:你的公众号粉丝突破二十万。你通过广告和知识付费变现，月收入超过五万。}
{system|系统:微信公众号路线成功。粉丝20万+。}
{narration:你面临一个选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 100000;
      state.stats.intelligence += 2;
      state.stats.reputation += 5;
    },
    choices: [
      { text: "做付费内容，知识付费", next: "10s_video_paid", require: { intelligence: 9 } },
      { text: "做自媒体矩阵，多平台", next: "10s_video_matrix", effects: { boldness: 1 } },
      { text: "提前布局短视频", next: "10s_video_short_prep", effects: { intelligence: 1 } }
    ]
  },

  "10s_video_short_prep": {
    chapter: "第四章 · 短视频时代",
    title: "短视频",
    text: `{narration:你决定提前布局短视频。}
{narration:2013年，短视频还是一个很新的概念。快手刚从GIF工具转型，美拍还没上线，抖音更是三年后才会出现。}
{thought:但我知道，短视频将在2016年后彻底爆发。现在布局，就是最大的先发优势。}
{narration:你开始用手机拍摄简单的科技短视频--产品评测、行业解读、科技小知识。你把视频发布到美拍和秒拍上。}
{narration:由于竞争极少，你的视频很快就获得了大量关注。你是中国最早的科技短视频创作者之一。}
{time:2014年}
{narration:你的短视频粉丝突破五十万。每条视频的播放量都超过十万。}
{system|系统:短视频布局成功！抢占先发优势。}
{narration:你面临一个关键选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 80000;
      state.stats.reputation += 10;
      state.stats.boldness += 2;
      engine.state.systemPoints += 100;
    },
    choices: [
      { text: "继续深耕短视频", next: "10s_video_short_grow", effects: { charisma: 1 } },
      { text: "做MCN，签约其他创作者", next: "10s_video_mcn", require: { charisma: 8 } },
      { text: "同时做直播", next: "10s_video_live_prep", require: { charisma: 8 } }
    ]
  },

  "10s_video_short_grow": {
    chapter: "第五章 · 短视频时代",
    title: "爆发",
    text: `{narration:你继续深耕短视频，不断优化内容质量和发布频率。}
{time:2015-2016年}
{narration:短视频迎来了爆发期。快手用户突破三亿，抖音上线并迅速走红。你的短视频账号也迎来了指数级增长。}
{narration:到2016年底，你的短视频全网粉丝突破五百万。你成了科技短视频领域的头部创作者。}
{narration:品牌广告、平台补贴、电商带货……你的收入来源越来越多元化。年收入突破两百万。}
{dialogue|品牌方:周老师，我们想请您做一条产品推广视频。报价您开。}
{system|系统:短视频创作大获成功！全网粉丝500万+。}
{narration:你面临最终的抉择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 1000000;
      state.stats.reputation += 20;
      state.stats.charisma += 3;
      engine.state.systemPoints += 300;
    },
    choices: [
      { text: "继续做大个人IP", next: "10s_ending_video_superstar" },
      { text: "成立MCN，做内容公司", next: "10s_video_mcn", require: { charisma: 9 } },
      { text: "做短视频平台", next: "10s_ending_video_entrepreneur", require: { intelligence: 10, boldness: 9 } }
    ]
  },

  "10s_video_mcn": {
    chapter: "第六章 · 内容帝国",
    title: "MCN",
    text: `{narration:你决定成立MCN，从个人创作者升级为内容公司。}
{narration:你签约了一批有潜力的短视频创作者，为他们提供内容策划、流量扶持、商业对接等服务。}
{time:2016-2017年}
{narration:你的MCN旗下拥有三十多个创作者账号，总粉丝超过两千万。你的MCN成为了科技和知识类短视频领域的头部机构。}
{narration:品牌广告主开始找你的MCN做整体投放。你的年收入突破五百万。}
{system|系统:MCN模式成功！旗下创作者30+，总粉丝2000万+。}
{narration:你面临最终的抉择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 2000000;
      state.stats.reputation += 15;
      state.stats.connections += 8;
      engine.state.systemPoints += 200;
    },
    choices: [
      { text: "扩大MCN，做内容帝国", next: "10s_ending_mcn_empire", require: { charisma: 10 } },
      { text: "被大公司收购", next: "10s_ending_content_acquired", effects: { funds: 30000000 } },
      { text: "转型做短视频平台", next: "10s_ending_video_entrepreneur", require: { intelligence: 10, boldness: 9 } }
    ]
  },

  "10s_video_live_prep": {
    chapter: "第四章 · 直播时代",
    title: "直播",
    text: `{narration:你决定做直播。}
{narration:2015年，直播平台开始兴起。你知道2016年将是"直播元年"，无数直播平台和主播将涌现。}
{thought:直播的核心是即时互动和人格魅力。我虽然不是最帅的，但我的知识储备和表达能力可以吸引知识型观众。}
{narration:你开始在直播平台上做科技知识直播--解读行业新闻、分析科技趋势、回答观众提问。}
{narration:你的直播风格独特--不像娱乐主播那样靠颜值和表演，而是靠知识和观点吸引观众。}
{time:2016年}
{narration:你的直播间同时在线人数稳定在一万以上，成为了知识类直播的头部主播。}
{narration:你的收入来源包括平台签约费、观众打赏和品牌合作。月收入超过十万。}
{system|系统:直播路线成功！知识类直播头部主播。}
{narration:你面临一个选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 200000;
      state.stats.reputation += 10;
      state.stats.charisma += 3;
    },
    choices: [
      { text: "继续做直播，做大IP", next: "10s_ending_live_star" },
      { text: "同时做短视频", next: "10s_video_short_grow", effects: { intelligence: 1 } },
      { text: "成立MCN，做直播公会", next: "10s_video_mcn", require: { charisma: 9 } }
    ]
  },

  "10s_video_matrix": {
    chapter: "第四章 · 内容为王",
    title: "矩阵",
    text: `{narration:你决定做自媒体矩阵，同时在微博、微信、短视频等多个平台运营。}
{narration:你的每个平台都有专人负责，但内容核心统一--科技和互联网行业分析。你根据不同平台的特点，调整内容的形式和风格。}
{time:2014-2015年}
{narration:你的自媒体矩阵总粉丝突破三百万。多平台布局让你的影响力覆盖了不同圈层的用户。}
{narration:你的年收入超过一百万，来源包括广告、知识付费、商业合作。}
{system|系统:自媒体矩阵模式成功。多平台总粉丝300万+。}
{narration:你面临一个选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 500000;
      state.stats.reputation += 12;
      state.stats.charisma += 2;
    },
    choices: [
      { text: "提前布局短视频", next: "10s_video_short_prep", effects: { intelligence: 1 } },
      { text: "做付费内容", next: "10s_video_paid", require: { intelligence: 9 } },
      { text: "成立MCN", next: "10s_video_mcn", require: { charisma: 8 } }
    ]
  },

  "10s_video_paid": {
    chapter: "第五章 · 知识付费",
    title: "付费",
    text: `{narration:你决定做付费内容，知识付费。}
{narration:2016年，"知识付费"概念开始兴起。你提前布局，在公众号上推出了付费专栏和线上课程。}
{narration:你的付费专栏定价99元/年，内容是深度的互联网行业分析。你的免费内容已经建立了足够的信任和影响力，付费转化率达到了5%。}
{time:2016-2017年}
{narration:你的付费专栏订阅人数突破两万，年收入超过两百万。加上广告和商业合作，你的总收入超过三百万。}
{system|系统:知识付费模式成功！年收入300万+。}
{narration:你面临最终的抉择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 1000000;
      state.stats.intelligence += 2;
      state.stats.reputation += 10;
      engine.state.systemPoints += 200;
    },
    choices: [
      { text: "做知识付费平台", next: "10s_ending_knowledge_platform", require: { intelligence: 10, charisma: 10 } },
      { text: "继续做个人IP", next: "10s_ending_knowledge_ip" },
      { text: "成立MCN，做知识内容矩阵", next: "10s_video_mcn", require: { charisma: 9 } }
    ]
  },


  // ============================================================
  //  共享经济线扩展 - 从 10s_sharing_1 起注入新剧情
  // ============================================================

  "10s_sharing_1": {
    chapter: "第二章 · 共享经济",
    title: "共享出行",
    text: `{narration:你决定做共享经济。2010年，Uber刚成立一年，中国的滴滴还没出现。你知道共享出行将在2012年后彻底改变人们的出行方式。}
{thought:做共享出行需要大量的资本和运营能力。我现在的资源远远不够。}
{narration:但你有一个独特的优势--你知道这个赛道未来的发展轨迹。你可以提前布局，在巨头入场前抢占先机。}
{narration:你面临一个选择：是做共享出行（打车），还是做其他共享经济方向？}
{narration:你知道共享出行最终会是滴滴和Uber的天下，正面竞争胜算不大。但共享单车、共享充电宝等细分赛道，也有巨大的机会。}
{system|系统:共享经济赛道启动。建议宿主选择差异化方向。}
{narration:你思考了很久，做出了决定。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 10000;
      state.stats.boldness += 2;
    },
    choices: [
      { text: "做共享出行（打车）", next: "10s_sharing_ride_prep", effects: { boldness: 2 } },
      { text: "做共享单车", next: "10s_sharing_bike_prep", effects: { intelligence: 1 } },
      { text: "做共享充电宝", next: "10s_sharing_power_prep", effects: { intelligence: 1 } },
      { text: "做共享办公", next: "10s_sharing_office_prep", require: { charisma: 8 } }
    ]
  },

  "10s_sharing_ride_prep": {
    chapter: "第三章 · 共享出行",
    title: "打车",
    text: `{narration:你决定做共享出行（打车）。}
{narration:2010年，中国的打车软件市场还是一片空白。你知道滴滴将在2012年成立，快的也差不多同时出现。如果你能提前两年布局……}
{narration:但你也清楚，做打车软件需要解决很多问题：司机端和乘客端的双重冷启动、支付接入、地图定位、安全监管……}
{thought:我有技术能力做产品，但缺乏资金和运营资源。}
{narration:你决定先做一个简单的打车信息平台，让司机和乘客可以在上面发布和查找打车信息。}
{time:2011年}
{narration:你的打车信息平台上线了。由于功能简单，用户量增长缓慢。但你积累了对出行市场的深刻理解。}
{system|系统:打车平台雏形上线。市场教育阶段。}
{narration:你面临一个选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 5000;
      state.stats.intelligence += 1;
    },
    choices: [
      { text: "找融资，做正式打车App", next: "10s_sharing_ride_fund", require: { charisma: 7 } },
      { text: "自己慢慢做，等技术成熟", next: "10s_sharing_ride_slow", effects: { intelligence: 1 } },
      { text: "放弃打车，做共享单车", next: "10s_sharing_bike_prep", effects: { boldness: -1 } }
    ]
  },

  "10s_sharing_ride_fund": {
    chapter: "第四章 · 共享出行",
    title: "融资",
    text: `{narration:你决定找融资，做正式的打车App。}
{narration:你写了一份商业计划书，开始接触投资人。你对出行市场的深刻理解和对未来趋势的精准判断，打动了几个早期投资人。}
{dialogue|投资人:周总，你对出行市场的分析很有深度。如果滴滴还没出现，你确实有机会。}
{narration:你拿到了一百万天使投资。你开始开发正式的打车App，同时招募司机和推广用户。}
{time:2012年}
{narration:你的打车App在江城上线了。比滴滴早了几个月。}
{narration:你利用先发优势，迅速在江城市场站稳了脚跟。司机端注册了三千人，乘客端日订单超过一千。}
{system|系统:打车App上线！江城市场先发优势。}
{narration:但你知道，真正的战争还没有开始。滴滴和快的很快会进入你的市场。}
{narration:你面临一个关键选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 500000;
      state.stats.connections += 5;
      state.stats.reputation += 5;
      engine.state.systemPoints += 100;
    },
    choices: [
      { text: "融资扩张，抢占全国市场", next: "10s_sharing_ride_expand", require: { boldness: 9 } },
      { text: "深耕区域市场，做地头蛇", next: "10s_sharing_ride_regional", effects: { intelligence: 1 } },
      { text: "卖掉公司，被滴滴收购", next: "10s_ending_sharing_acquired", effects: { funds: 5000000 } }
    ]
  },

  "10s_sharing_ride_expand": {
    chapter: "第五章 · 共享出行",
    title: "扩张",
    text: `{narration:你决定融资扩张，抢占全国市场。}
{narration:你拿到了B轮融资五千万美元。你开始在全国多个城市同时上线，和滴滴、快的展开正面竞争。}
{narration:这是一场烧钱大战。你用补贴吸引司机和乘客，每天烧掉几十万。}
{time:2013-2014年}
{narration:补贴战让你在短期内获得了大量用户，但也烧掉了大部分融资。你的资金只够再撑六个月。}
{narration:与此同时，滴滴背后有腾讯，快的背后有阿里。他们的资金储备远超于你。}
{dialogue|投资人:周总，我们建议你和滴滴合并。正面竞争只会两败俱伤。}
{thought:合并意味着失去控制权。但不合并，可能撑不过明年。}
{system|系统:⚠️ 资金紧张。与巨头的补贴战不可持续。}
{narration:你面临一个生死抉择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 2000000;
      state.stats.reputation += 10;
      state.stats.boldness += 2;
    },
    choices: [
      { text: "接受合并，加入滴滴", next: "10s_ending_sharing_merged", effects: { funds: 10000000 } },
      { text: "拒绝合并，死磕到底", next: "10s_sharing_ride_war", effects: { boldness: 1 } },
      { text: "卖掉公司，及时止损", next: "10s_ending_sharing_acquired", effects: { funds: 5000000 } }
    ]
  },

  "10s_sharing_ride_war": {
    chapter: "第六章 · 共享出行",
    title: "血战",
    text: `{narration:你拒绝了合并，决定和滴滴死磕到底。}
{narration:你利用区域市场的优势，在几个核心城市建立了稳固的司机网络和用户基础。滴滴虽然在全国范围内领先，但在你的核心城市，你的市场份额依然超过50%。}
{time:2014-2015年}
{narration:滴滴和快的合并后，把全部火力对准了你。他们在你的核心城市投入了十倍的补贴，试图把你挤出去。}
{narration:你的市场份额开始下滑。从50%跌到了30%，然后跌到了20%。}
{dialogue|你:我们打不过他们的资本。但我们可以在服务上赢。}
{narration:你放弃了价格战，转而拼服务品质。你推出了"专车"服务，瞄准高端用户。这个差异化策略让你在高端市场站稳了脚跟。}
{time:2016年}
{narration:你的专车服务在几个城市保持了盈利。虽然整体规模远不如滴滴，但你在高端细分市场建立了壁垒。}
{system|系统:差异化策略让你在巨头夹缝中生存了下来。}
{narration:你面临最终的抉择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 5000000;
      state.stats.reputation += 8;
      state.stats.intelligence += 2;
    },
    choices: [
      { text: "接受滴滴收购", next: "10s_ending_sharing_acquired", effects: { funds: 20000000 } },
      { text: "保持独立，做高端专车", next: "10s_ending_sharing_niche" },
      { text: "转型做其他共享业务", next: "10s_sharing_bike_prep", effects: { intelligence: 1 } }
    ]
  },

  "10s_sharing_ride_regional": {
    chapter: "第五章 · 共享出行",
    title: "区域王",
    text: `{narration:你决定不盲目扩张，而是深耕江城区域市场。}
{narration:你把所有资源集中在江城，做到了极致的本地化服务。你的司机网络更密集、响应更快、服务更好。}
{time:2013-2015年}
{narration:滴滴和快的在全国扩张，但在江城，你的市场份额始终保持在60%以上。}
{narration:你的区域策略让你在没有大规模烧钱的情况下保持了盈利。你的年利润超过五百万。}
{dialogue|你:全国市场打不过巨头，但区域市场可以做地头蛇。}
{system|系统:区域深耕策略成功！江城市场份额60%+。}
{narration:你面临一个选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 2000000;
      state.stats.connections += 5;
      state.stats.intelligence += 1;
    },
    choices: [
      { text: "接受巨头收购", next: "10s_ending_sharing_acquired", effects: { funds: 10000000 } },
      { text: "保持独立，做区域王", next: "10s_ending_sharing_regional" },
      { text: "扩展到其他共享业务", next: "10s_sharing_bike_prep", effects: { intelligence: 1 } }
    ]
  },

  "10s_sharing_ride_slow": {
    chapter: "第四章 · 共享出行",
    title: "等待",
    text: `{narration:你决定不急着融资，自己慢慢做，等技术成熟。}
{narration:你一边做打车信息平台，一边完善技术--地图定位、支付接入、智能匹配。}
{time:2012年}
{narration:滴滴和快的相继上线，迅速获得了巨额融资。你的先发优势被资本优势碾压。}
{dialogue|你:技术再好，也打不过资本。}
{thought:也许我应该换一个不需要那么大资本的共享方向。}
{narration:你的打车平台用户被滴滴抢走大半。你面临一个选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 20000;
      state.stats.intelligence += 2;
    },
    choices: [
      { text: "转做共享单车", next: "10s_sharing_bike_prep" },
      { text: "转做共享充电宝", next: "10s_sharing_power_prep" },
      { text: "卖掉平台，做投资", next: "10s_ending_angel_investor", effects: { funds: 100000 } }
    ]
  },

  "10s_sharing_bike_prep": {
    chapter: "第三章 · 共享单车",
    title: "单车",
    text: `{narration:你决定做共享单车。}
{narration:2010年，共享单车还是一个不存在的概念。你知道ofo和摩拜将在2015年前后诞生，并在两年内估值数十亿。}
{thought:如果我提前五年布局共享单车，就能建立巨大的先发优势。}
{narration:但2010年做共享单车面临着巨大的挑战：智能手机普及率还不够高、移动支付还没成熟、物联网技术还不完善。}
{narration:你决定先做技术储备和市场调研，等时机成熟再正式推出。}
{time:2012-2014年}
{narration:你利用这几年时间，研发了智能锁技术、搭建了车辆管理后台、设计了单车原型。你还和几个城市的政府部门建立了关系，为未来的投放做准备。}
{time:2015年}
{narration:时机成熟了。移动支付普及了，智能手机人手一部，物联网技术也成熟了。}
{system|系统:共享单车技术储备完成。市场时机成熟。}
{narration:你面临一个关键选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 100000;
      state.stats.intelligence += 3;
      state.stats.connections += 3;
    },
    choices: [
      { text: "正式推出共享单车", next: "10s_sharing_bike_launch", effects: { boldness: 2 } },
      { text: "先小规模试点", next: "10s_sharing_bike_pilot", effects: { intelligence: 1 } },
      { text: "找融资再推出", next: "10s_sharing_bike_fund", require: { charisma: 8 } }
    ]
  },

  "10s_sharing_bike_launch": {
    chapter: "第四章 · 共享单车",
    title: "上线",
    text: `{narration:你决定正式推出共享单车。}
{narration:你在江城投放了第一批五千辆智能共享单车。鲜艳的橙色车身成为了城市的一道风景线。}
{narration:用户只需要扫码解锁，骑行结束后自动扣费。这个体验在2015年是革命性的。}
{time:一个月后}
{narration:你的共享单车日订单突破两万。用户好评如潮，媒体争相报道。}
{dialogue|用户:太方便了！从地铁站到公司这最后一公里，终于不用走路了。}
{narration:你的成功引起了投资人的疯狂关注。共享单车成了资本市场的"风口"。}
{system|系统:共享单车上线成功！日订单2万+。}
{narration:你面临一个关键选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 200000;
      state.stats.reputation += 15;
      state.stats.boldness += 1;
      engine.state.systemPoints += 200;
    },
    choices: [
      { text: "融资扩张，抢占全国市场", next: "10s_sharing_bike_fund", require: { charisma: 8 } },
      { text: "深耕江城，做区域王", next: "10s_sharing_bike_regional", effects: { intelligence: 1 } },
      { text: "趁热卖掉公司", next: "10s_ending_sharing_acquired", effects: { funds: 5000000 } }
    ]
  },

  "10s_sharing_bike_fund": {
    chapter: "第五章 · 共享单车",
    title: "资本狂潮",
    text: `{narration:你决定融资扩张，抢占全国市场。}
{narration:2015-2016年，共享单车成了最热的赛道。ofo和摩拜相继获得巨额融资，估值飙升。}
{narration:你的公司也拿到了五千万美元的融资。你开始在全国二十多个城市投放单车，日订单突破百万。}
{time:2016-2017年}
{narration:共享单车大战进入白热化。ofo、摩拜、你的公司，以及无数小玩家，在各大城市疯狂投放单车。}
{narration:大街小巷堆满了各种颜色的共享单车。资本疯狂涌入，但也埋下了泡沫的种子。}
{dialogue|投资人:周总，现在每个城市都堆满了单车，供大于求。我们需要考虑盈利模式了。}
{thought:我知道共享单车的泡沫很快就会破裂。ofo会倒下，摩拜会被美团收购。}
{system|系统:⚠️ 共享单车泡沫风险。建议考虑退出策略。}
{narration:你面临一个关键选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 10000000;
      state.stats.reputation += 20;
      state.stats.boldness += 2;
      engine.state.systemPoints += 300;
    },
    choices: [
      { text: "趁高位卖掉公司", next: "10s_ending_sharing_exit_rich", effects: { funds: 50000000 } },
      { text: "坚持独立运营，等泡沫过去", next: "10s_sharing_bike_survive", effects: { boldness: 1 } },
      { text: "和巨头合并", next: "10s_ending_sharing_merged", effects: { funds: 30000000 } }
    ]
  },

  "10s_sharing_bike_survive": {
    chapter: "第六章 · 共享单车",
    title: "寒冬",
    text: `{narration:你决定坚持独立运营，等泡沫过去。}
{time:2017-2018年}
{narration:共享单车泡沫如期破裂。ofo资金链断裂，摩拜被美团收购。无数小玩家倒闭。}
{narration:你的公司也受到了冲击。投资人不再投钱，运维成本居高不下，单车损毁严重。}
{narration:但你提前做了准备。你在泡沫期就控制了投放节奏，没有像ofo那样疯狂烧钱。你还建立了高效的运维团队，把单车的日均使用率做到了行业最高。}
{dialogue|你:别人在疯狂扩张的时候，我在练内功。现在潮水退了，才知道谁在裸泳。}
{time:2019年}
{narration:共享单车行业洗牌完成后，你的公司成为了少数幸存者之一。虽然没有暴富，但你建立了一个可持续盈利的共享单车业务。}
{system|系统:在共享单车寒冬中存活了下来。业务可持续盈利。}
{narration:你面临最终的抉择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 5000000;
      state.stats.intelligence += 2;
      state.stats.reputation += 5;
    },
    choices: [
      { text: "保持独立，稳健经营", next: "10s_ending_sharing_survivor" },
      { text: "被巨头收购", next: "10s_ending_sharing_acquired", effects: { funds: 20000000 } },
      { text: "扩展到其他共享业务", next: "10s_sharing_power_prep" }
    ]
  },

  "10s_sharing_bike_regional": {
    chapter: "第五章 · 共享单车",
    title: "区域",
    text: `{narration:你决定不盲目扩张，深耕江城区域市场。}
{narration:你在江城做到了极致的运营效率--单车投放精准、运维响应快速、用户满意度最高。}
{time:2016-2017年}
{narration:当ofo和摩拜在全国疯狂扩张时，你在江城保持了70%以上的市场份额。}
{narration:你的区域策略让你在泡沫破裂时几乎不受影响。当ofo倒闭、摩拜被收购时，你的公司依然盈利。}
{dialogue|你:全国市场是巨头的游戏，但区域市场可以是我们的根据地。}
{system|系统:区域深耕策略成功！在泡沫中保持盈利。}
{narration:你面临最终的抉择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 3000000;
      state.stats.intelligence += 2;
      state.stats.connections += 3;
    },
    choices: [
      { text: "保持独立，做区域王", next: "10s_ending_sharing_regional" },
      { text: "被巨头收购", next: "10s_ending_sharing_acquired", effects: { funds: 10000000 } },
      { text: "扩展到其他城市", next: "10s_sharing_bike_fund", require: { charisma: 8 } }
    ]
  },

  "10s_sharing_bike_pilot": {
    chapter: "第四章 · 共享单车",
    title: "试点",
    text: `{narration:你决定先小规模试点，验证模式后再大规模推广。}
{narration:你在江城的一个高新区投放了一千辆共享单车，作为试点。}
{time:三个月后}
{narration:试点数据非常好。单车的日均使用次数达到5次，用户留存率超过60%。商业模式验证成功。}
{narration:你拿着试点数据去找投资人，很快就拿到了融资。}
{system|系统:试点验证成功！拿到融资，准备大规模推广。}
{narration:你面临一个选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 500000;
      state.stats.intelligence += 2;
    },
    choices: [
      { text: "大规模推广", next: "10s_sharing_bike_launch", effects: { boldness: 1 } },
      { text: "继续小步快跑", next: "10s_sharing_bike_regional", effects: { intelligence: 1 } }
    ]
  },

  "10s_sharing_power_prep": {
    chapter: "第三章 · 共享充电宝",
    title: "充电宝",
    text: `{narration:你决定做共享充电宝。}
{narration:2010年做共享充电宝太早了--移动支付还没普及，共享经济概念还没流行。但你可以提前布局。}
{thought:我知道共享充电宝会在2017年爆发。现在做技术储备，到时候一鸣惊人。}
{narration:你用几年时间研发了共享充电宝的硬件和软件系统--智能充电柜、扫码租借、自动归还、远程管理。}
{time:2016年}
{narration:时机成熟了。你开始在江城的商场、餐厅、咖啡馆铺设共享充电宝。}
{narration:用户扫码借一个充电宝，用完归还到任意一个柜子。简单、方便、解决痛点。}
{time:2017年}
{narration:共享充电宝成了新的风口。你的先发优势让你成为了行业的头部玩家。}
{system|系统:共享充电宝布局成功！先发优势明显。}
{narration:你面临一个选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 500000;
      state.stats.intelligence += 3;
      engine.state.systemPoints += 200;
    },
    choices: [
      { text: "融资扩张，抢占全国市场", next: "10s_sharing_power_expand", require: { charisma: 8 } },
      { text: "深耕区域，做地头蛇", next: "10s_sharing_power_regional", effects: { intelligence: 1 } },
      { text: "趁热卖掉公司", next: "10s_ending_sharing_acquired", effects: { funds: 10000000 } }
    ]
  },

  "10s_sharing_power_expand": {
    chapter: "第四章 · 共享充电宝",
    title: "扩张",
    text: `{narration:你决定融资扩张，抢占全国市场。}
{narration:你拿到了三千万美元的融资，开始在全国铺设备。你的充电柜出现在了各大城市的商场、餐厅、酒店、机场。}
{time:2017-2018年}
{narration:你的共享充电宝日订单突破五十万，月收入超过两千万。你成为了共享充电宝领域的头部公司。}
{narration:与共享单车不同，共享充电宝的商业模式更加健康--客单价高、损毁率低、运维成本低。你的公司在扩张的同时保持了盈利。}
{dialogue|投资人:周总，你的共享充电宝是我们投资的最健康的共享经济项目。}
{system|系统:共享充电宝扩张成功！月收入2000万+，保持盈利。}
{narration:你面临最终的抉择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 10000000;
      state.stats.reputation += 15;
      state.stats.connections += 5;
      engine.state.systemPoints += 300;
    },
    choices: [
      { text: "冲击上市", next: "10s_ending_power_empire", require: { boldness: 10, intelligence: 10 } },
      { text: "被巨头收购", next: "10s_ending_sharing_acquired", effects: { funds: 50000000 } },
      { text: "保持独立，稳健经营", next: "10s_ending_power_steady" }
    ]
  },

  "10s_sharing_power_regional": {
    chapter: "第四章 · 共享充电宝",
    title: "区域",
    text: `{narration:你决定深耕区域市场，不盲目扩张。}
{narration:你在江城做到了极致的铺设密度和运营效率。你的充电柜出现在了每一个商场、餐厅和咖啡馆。}
{time:2017-2018年}
{narration:当竞争对手在全国铺设备时，你在江城建立了牢不可破的地位。你的市场份额超过80%，竞争对手根本进不来。}
{narration:你的区域策略让你的公司保持了高利润率。年利润超过五百万。}
{system|系统:区域深耕策略成功！江城市场份额80%+。}
{narration:你面临一个选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 2000000;
      state.stats.intelligence += 1;
    },
    choices: [
      { text: "被收购", next: "10s_ending_sharing_acquired", effects: { funds: 10000000 } },
      { text: "保持独立", next: "10s_ending_power_steady" },
      { text: "扩张到其他城市", next: "10s_sharing_power_expand", require: { charisma: 8 } }
    ]
  },

  "10s_sharing_office_prep": {
    chapter: "第三章 · 共享办公",
    title: "办公",
    text: `{narration:你决定做共享办公。}
{narration:2010年，共享办公还是一个新概念。你知道WeWork将在未来几年估值数百亿，中国的优客工场、SOHO 3Q也将涌现。}
{narration:你在江城租了一栋旧厂房，改造成了共享办公空间。提供灵活的工位租赁、会议室预约、前台服务等。}
{time:2012年}
{narration:你的共享办公空间吸引了大量创业团队和自由职业者。入驻率长期保持在90%以上。}
{narration:你不仅赚租金，还通过增值服务--企业服务、活动策划、投资对接--获得了额外收入。}
{system|系统:共享办公模式跑通。入驻率90%+。}
{narration:你面临一个选择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 500000;
      state.stats.charisma += 2;
      state.stats.connections += 5;
    },
    choices: [
      { text: "融资扩张，开更多空间", next: "10s_sharing_office_expand", require: { charisma: 9 } },
      { text: "深耕一个空间，做精品", next: "10s_ending_office_steady" },
      { text: "做创业社区+投资", next: "10s_ending_office_investor", require: { intelligence: 9, charisma: 9 } }
    ]
  },

  "10s_sharing_office_expand": {
    chapter: "第四章 · 共享办公",
    title: "扩张",
    text: `{narration:你决定融资扩张，开更多共享办公空间。}
{narration:你拿到了融资，在江城和周边城市开了十个共享办公空间。总工位超过三千个。}
{time:2015-2016年}
{narration:共享办公成为了热门赛道。你的公司凭借先发优势和良好的运营，在区域市场保持了领先地位。}
{narration:你的年收入超过两千万，利润率约20%。}
{system|系统:共享办公扩张成功！十个空间，年收入2000万+。}
{narration:你面临最终的抉择。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 5000000;
      state.stats.reputation += 10;
      state.stats.connections += 8;
    },
    choices: [
      { text: "被收购", next: "10s_ending_sharing_acquired", effects: { funds: 20000000 } },
      { text: "保持独立，稳健经营", next: "10s_ending_office_steady" },
      { text: "做创业社区+投资", next: "10s_ending_office_investor", require: { intelligence: 9, charisma: 9 } }
    ]
  },


  // ========== AI路径扩展 ==========

  "10s_ai_1": {
    chapter: "第二章 · 智能前夜",
    title: "AI布局",
    text: `{narration:你决定布局人工智能。}
{narration:2010年，深度学习还处于学术研究的早期阶段。大多数人对AI的认知还停留在科幻电影里。但你知道，2012年AlexNet在ImageNet比赛中的突破，将引爆整个AI产业。}
{narration:作为计算机专业出身的你，理解AI的技术原理并不困难。你开始自学深度学习，研究神经网络和机器学习算法。}
{thought:我有未来十年的记忆，我知道哪些AI方向会爆发：计算机视觉、自然语言处理、推荐系统、自动驾驶……}
{narration:你白天上班，晚上研究。你用Python手写了第一个神经网络，在MNIST数据集上跑出了不错的准确率。这种从零构建的感觉让你兴奋不已。}
{time:2011年}
{narration:你开始在技术社区分享自己的研究心得，写了几篇深度学习入门的博客。出乎意料的是，这些文章引起了不小的关注——那时候国内懂深度学习的人寥寥无几。}
{system|系统:检测到宿主在AI领域建立了早期影响力。技术声望+5。}
{narration:一个叫张伟的技术论坛版主联系到你，邀请你参加一个小型的AI技术沙龙。在那里，你认识了几位同样对深度学习感兴趣的工程师和学者。}
{dialogue|张伟:老兄，你的博客我全看了。说实话，国内像你这样能讲清楚反向传播算法的人，不超过十个。}
{dialogue|你:过奖了。我觉得深度学习很快就会有突破性进展，现在入场正是时候。}
{narration:你在沙龙上分享了自己对AI未来发展的预判，包括计算机视觉、自然语言处理和推荐系统的应用前景。在场的人都觉得你说的有道理，但没有人意识到这个浪潮会有多大。}
{thought:只有我知道，几年之后，AI会成为最炙手可热的赛道。现在每多积累一分，未来就多十分的优势。}
{narration:你面临一个选择：是做学术研究，还是做商业化应用？}
{narration:学术研究可以建立深厚的技术壁垒，但变现慢。商业化应用可以快速赚钱，但技术深度不够。}
{system|系统:AI领域技术壁垒极高。建议宿主根据智力属性选择方向。}
{narration:你思考了很久，做出了决定。}`,
    onEnter: (state, engine) => {
      state.stats.intelligence += 2;
      state.stats.reputation += 5;
      engine.state.systemPoints += 100;
    },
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
{narration:你抓住这个机会，辞职创业，成立了一家AI公司，专注于计算机视觉的商业化应用。你的第一个产品是人脸识别SDK，提供给企业和开发者使用。}
{narration:创业初期，你既当CEO又当工程师。白天跑客户，晚上写代码。你的团队只有三个人——你、一个算法工程师、一个前端开发。}
{dialogue|你:我们先做安防市场。这个行业需求明确，付费意愿强。}
{time:2013年}
{narration:凭借着领先的技术和先发优势，你的公司很快拿到了第一个大订单——某市公安局的人脸识别系统。合同金额两百万。}
{narration:这笔订单让你的公司活了下来。你用这笔钱招了几个算法工程师，开始研发更先进的人脸识别算法。}
{time:2014年}
{narration:你的技术不断迭代，准确率从95%提升到99.2%，在业内排名第一。安防、金融、零售……各个行业都开始需要人脸识别。}
{system|系统:计算机视觉商业化取得重大成功。}
{narration:你的公司估值超过一亿。但你面临着新的挑战：大公司开始布局AI，百度、阿里、腾讯纷纷成立AI实验室。人才争夺战愈演愈烈。}
{narration:你的核心算法工程师被大厂以三倍薪水挖角。你不得不给出大量股权来留住团队。}
{thought:我知道AI的竞争最终是人才的竞争。但光靠股权不够，我需要让团队看到更大的愿景。}
{time:2015年}
{narration:你的公司估值超过五亿，是中国最早的CV独角兽之一。你的技术被应用在安防、支付、门禁等各个场景。}
{narration:但竞争也越来越激烈。商汤、旷视等竞争对手纷纷崛起，融资额度一个比一个大。你需要做出关键的战略决策。}
{narration:你面临几个选择：}
{narration:一，继续深耕CV，在安防领域做到行业第一。}
{narration:二，扩展到更多AI领域，做一个全面的AI平台。}
{narration:三，接受巨头收购，套现离场。}
{narration:四，做小而美的技术公司，不追求规模。}
{narration:五，转型做自动驾驶，赌一个更大的未来。}
{thought:自动驾驶是AI最大的应用场景之一。如果我能在这个领域提前布局……但这个方向投入巨大，风险也极大。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 2000000;
      engine.state.systemPoints += 300;
      state.stats.intelligence += 3;
      state.stats.reputation += 10;
    },
    choices: [
      {
        text: "继续深耕CV，做行业第一",
        next: "10s_ai_cv_leader",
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
        next: "10s_ending_steady_ai"
      },
      {
        text: "转型自动驾驶",
        next: "10s_ai_autonomous",
        require: { intelligence: 10, boldness: 9 },
        effects: { funds: -2000000 }
      }
    ]
  },

  "10s_ai_cv_leader": {
    chapter: "第三章 · 智能前夜",
    title: "CV之王",
    text: `{narration:你决定继续深耕计算机视觉，在安防领域做到行业第一。}
{narration:你把全部资源投入到安防CV的研发中。你的团队开发了一套全新的视频分析系统，可以实时检测、追踪和识别人脸，准确率达到了99.8%。}
{time:2016年}
{narration:你的安防系统被全国超过两百个公安部门采用。你的公司成为了中国安防CV领域的龙头企业，年营收超过五亿。}
{system|系统:安防CV领域市占率第一。}
{narration:但你没有止步于此。你知道，CV的应用场景远不止安防。你开始将技术拓展到金融（刷脸支付）、零售（无人超市）、医疗（医学影像分析）等领域。}
{time:2017年}
{narration:你的公司完成了D轮融资，估值超过一百亿。你成为了中国AI领域的标志性人物之一，经常被媒体称为"中国CV之父"。}
{narration:然而，树大招风。美国开始对中国AI企业实施技术封锁，你的公司被列入了观察名单。你面临着芯片断供和技术封锁的风险。}
{thought:我知道这一天会来。但我也有准备——我早就开始布局国产芯片和自主算力。}
{narration:你面临一个关键抉择：}
{narration:一，迎难而上，坚持独立自主，做中国AI的脊梁。}
{narration:二，妥协退让，接受外部投资，换取技术合作。}
{narration:三，提前上市，用资本市场的力量对抗封锁。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 100000000;
      engine.state.systemPoints += 500;
      state.stats.intelligence += 3;
      state.stats.reputation += 20;
    },
    choices: [
      {
        text: "坚持独立自主",
        next: "10s_ending_ai_pioneer",
        require: { intelligence: 12, boldness: 10 },
        effects: { funds: -50000000 }
      },
      {
        text: "接受外部投资",
        next: "10s_ending_ai_strategic",
        require: { charisma: 10 }
      },
      {
        text: "提前上市",
        next: "10s_ending_ai_ipo",
        require: { intelligence: 11, charisma: 10 }
      }
    ]
  },

  "10s_ai_autonomous": {
    chapter: "第三章 · 智能前夜",
    title: "自动驾驶",
    text: `{narration:你做了一个大胆的决定——转型自动驾驶。}
{narration:2015年，自动驾驶还是一个遥不可及的概念。大多数AI公司都在做安防、金融这些容易落地的场景，没有人敢碰自动驾驶这个"烧钱无底洞"。}
{narration:但你知道，自动驾驶将是AI最大的应用场景。十年后，这个市场的规模将达到万亿级别。}
{thought:我有未来记忆。我知道Waymo、Cruise、百度Apollo这些公司最终会成为行业巨头。如果我现在入场，就能抢占先机。}
{narration:你把CV公司的技术积累全部迁移到自动驾驶领域，成立了新的研发团队。你的第一步是做L2级别的辅助驾驶系统——这已经是当时最前沿的技术了。}
{time:2016年}
{narration:你的辅助驾驶系统在测试中表现优异。几家汽车厂商主动找上门来，希望合作搭载你的系统。}
{dialogue|某车企高管:你们的技术确实领先，但自动驾驶这条路太长了。你确定能走到底吗？}
{dialogue|你:我确定。自动驾驶不是会不会来的问题，而是什么时候来的问题。我们要做的就是在它来的时候，站在最前面。}
{narration:你拿到了车企的合作订单，但自动驾驶的研发投入远超预期。你的资金开始紧张。}
{time:2017年}
{narration:你完成了C轮融资，估值二十亿。投资方包括几家顶级VC和一家国有汽车集团。}
{narration:但你的竞争对手也在快速成长。百度Apollo开放平台吸引了大量合作伙伴，Waymo开始了无人出租车测试。你需要做出关键决策。}
{narration:一，专注L2/L3辅助驾驶，做Tier 1供应商。}
{narration:二，直接挑战L4无人驾驶，做Robotaxi。}
{narration:三，做自动驾驶芯片，从底层切入。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 5000000;
      engine.state.systemPoints += 400;
      state.stats.intelligence += 3;
      state.stats.boldness += 3;
    },
    choices: [
      {
        text: "做Tier 1供应商",
        next: "10s_ending_ai_auto_supplier",
        require: { intelligence: 10, charisma: 9 }
      },
      {
        text: "挑战L4无人驾驶",
        next: "10s_ending_ai_robotaxi",
        require: { intelligence: 12, boldness: 10 },
        effects: { funds: -10000000 }
      },
      {
        text: "做自动驾驶芯片",
        next: "10s_ending_ai_chip",
        require: { intelligence: 12, boldness: 9 },
        effects: { funds: -8000000 }
      }
    ]
  },

  "10s_ai_nlp": {
    chapter: "第三章 · 智能前夜",
    title: "自然语言处理",
    text: `{narration:你选择了自然语言处理方向。}
{narration:与计算机视觉不同，NLP在2010年的商业化前景并不明朗。大多数人觉得NLP就是做做搜索引擎、做做分词，没什么大不了的。}
{narration:但你知道，NLP的真正爆发要等到2017年Transformer架构的提出，以及之后BERT和GPT系列的出现。在那之前，你需要先活下来。}
{thought:我先做一些能赚钱的NLP应用，养活团队。等大模型时代到来，再全力冲刺。}
{time:2012年}
{narration:你做了一个智能客服系统，利用NLP技术为企业提供自动化的客户服务。这在2012年还是非常超前的产品。}
{narration:创业初期很艰难。你的智能客服系统虽然技术领先，但很多企业不理解为什么需要AI客服。你跑了三个月客户，只签了两单。}
{dialogue|你:不要急。电商行业马上会迎来爆发式增长，客服需求会成倍增加。我们的产品正好能解决他们的痛点。}
{time:2013年}
{narration:双十一大促，某电商平台的客服系统崩溃了。你的智能客服系统趁机展示了强大的处理能力——同时处理十万条对话，准确率95%以上。}
{narration:这一战让你一战成名。多家电商平台主动找上门来，你的订单排到了半年后。}
{time:2014年}
{narration:你的智能客服产品在电商和金融领域获得了广泛应用。你的公司年营收超过一千万，是NLP商业化最成功的早期公司之一。}
{system|系统:NLP商业化取得初步成功。}
{narration:你的团队扩大到了三十人。你开始投入资源研究更前沿的NLP技术——你知道，2017年将是一个转折点。}
{thought:Transformer、BERT、GPT……我知道这些技术将改变世界。如果我能在这些技术爆发前做好布局……}
{narration:2016年，你在arXiv上看到了一篇论文——《Attention Is All You Need》。你的心跳加速了。}
{dialogue|你:就是它了。Transformer架构。这将彻底改变NLP的格局。}
{narration:你立刻组建了一个特别研发小组，全力研究Transformer架构。你的目标是：在大模型时代到来之前，做好技术储备。}
{time:2017-2018年}
{narration:BERT发布，GPT-1发布。大模型时代正式开启。你的团队凭借提前一年的技术储备，迅速跟上了这波浪潮。}
{narration:你面临一个关键选择：}
{narration:一，投入大模型研究，做中国版GPT。}
{narration:二，继续做应用层产品，用大模型赋能客服。}
{narration:三，做AI写作/内容生成工具。}
{narration:四，做AI翻译，瞄准全球化市场。}
{thought:大模型需要海量算力和数据，投入巨大。但我知道这是未来的方向。如果我不做，别人也会做。}`,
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
      },
      {
        text: "做AI翻译，瞄准全球市场",
        next: "10s_ai_translation",
        require: { intelligence: 10, charisma: 8 }
      }
    ]
  },

  "10s_ai_translation": {
    chapter: "第三章 · 智能前夜",
    title: "AI翻译",
    text: `{narration:你决定做AI翻译产品。}
{narration:你看到一个大趋势：中国企业和个人正在加速走向世界。跨境电商、出海APP、国际交流……都需要翻译。而传统的机器翻译质量太差，无法满足需求。}
{thought:如果我用NLP和深度学习技术做一款高质量的翻译产品，市场空间巨大。}
{narration:你组建了一个专门的翻译团队，结合神经网络机器翻译（NMT）技术，开发了一款实时翻译APP。}
{time:2016年}
{narration:你的翻译APP上线了。支持中英、中日、中韩等十二种语言互译，翻译质量远超谷歌翻译和百度翻译。}
{narration:你的APP在应用商店上线一周就登上了工具榜第一名。下载量突破一百万。}
{system|系统:AI翻译产品上线，市场反响热烈。}
{time:2017年}
{narration:你的翻译APP月活用户超过五百万。你开始商业化：面向个人用户推出付费订阅，面向企业推出API服务。}
{narration:跨境电商、出海企业纷纷成为你的客户。你的年营收突破五千万，利润率超过60%。}
{narration:但你也面临着挑战：谷歌和百度开始加大对AI翻译的投入，试图用免费策略抢占市场。}
{thought:免费策略是大厂的惯用手段。我不能和他们拼免费，但我可以做到他们做不到的——深耕垂直领域的专业翻译。}
{narration:你面临一个选择：}
{narration:一，深耕垂直领域（法律、医疗、技术文档翻译），做专业市场。}
{narration:二，拓展语音翻译和同声传译，做实时沟通工具。}
{narration:三，被大厂收购，套现离场。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 5000000;
      engine.state.systemPoints += 300;
      state.stats.intelligence += 2;
      state.stats.charisma += 2;
    },
    choices: [
      {
        text: "深耕垂直领域专业翻译",
        next: "10s_ending_ai_translation_pro",
        require: { intelligence: 10 }
      },
      {
        text: "做实时语音翻译",
        next: "10s_ending_ai_translation_voice",
        require: { intelligence: 11, boldness: 8 }
      },
      {
        text: "被大厂收购",
        next: "10s_ending_acquired",
        require: { charisma: 9 },
        effects: { funds: 30000000 }
      }
    ]
  },

  "10s_ai_research": {
    chapter: "第三章 · 智能前夜",
    title: "学术研究",
    text: `{narration:你选择了学术研究路线。}
{narration:你考上了研究生，师从一位知名的机器学习教授。你在实验室里研究深度学习的前沿课题。}
{narration:凭借着对未来技术路线的了解，你的研究方向总是走在前沿。你复现了ReLU激活函数、Dropout正则化等关键技术，并在这些基础上提出了自己的改进方案。}
{time:2012年}
{narration:你的第一篇论文被ICML接收——这是机器学习领域的顶级会议。你的导师对你刮目相看。}
{dialogue|导师:你的研究方向很有前瞻性。深度学习这个方向，你是实验室里看得最清楚的。}
{dialogue|你:谢谢老师。我觉得这个领域很快就会有爆发式增长。}
{time:2013-2014年}
{narration:你连续发表了三篇顶会论文，在学术圈崭露头角。你的论文被引用超过五百次，成为了深度学习领域的新星。}
{narration:你的研究涵盖了CNN优化、RNN改进、注意力机制等前沿方向。每一次你的研究方向都恰好踩在了技术发展的节拍上。}
{system|系统:学术影响力持续提升。}
{time:2015年}
{narration:你博士毕业，面临选择：是留在学术界，还是去工业界？}
{narration:留在学术界，你可以继续做前沿研究，但收入有限。去工业界，你可以将研究转化为产品，收入丰厚。}
{system|系统:学术与工业各有优势。建议宿主根据长期目标选择。}
{narration:你知道，AI的未来既需要学术突破，也需要商业落地。你想了想，做出了决定。}
{thought:我知道大模型是未来的方向。如果我能在学术界建立声誉，再转到工业界做落地，可能是最好的路径。}
{narration:你思考着自己的职业规划。}
{narration:一，留在学术界做教授，培养下一代AI人才。}
{narration:二，去大公司做AI研究，享受丰厚薪水和海量算力。}
{narration:三，自己创业，将研究成果商业化。}
{narration:四，去海外顶级实验室（DeepMind/OpenAI），接触最前沿的研究。}`,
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
      },
      {
        text: "去海外顶级实验室",
        next: "10s_ai_overseas_research",
        require: { intelligence: 12, charisma: 8 }
      }
    ]
  },

  "10s_ai_overseas_research": {
    chapter: "第三章 · 智能前夜",
    title: "海外研究",
    text: `{narration:你决定去海外顶级实验室深造。}
{narration:凭借出色的学术背景和顶会论文，你同时收到了DeepMind和OpenAI的邀请。}
{thought:DeepMind在强化学习方面最强，AlphaGo即将震惊世界。OpenAI虽然还很小，但我知道它未来会做出GPT系列。}
{narration:你最终选择了OpenAI——虽然2015年的OpenAI还是一个小型非营利组织，但你知道它将成为改变世界的公司。}
{time:2016年}
{narration:你在OpenAI参与了大语言模型的早期研究。你和团队一起探索了Transformer架构在语言生成中的应用，积累了宝贵的经验。}
{dialogue|同事:你觉得大模型最终能做到什么程度？}
{dialogue|你:我认为，足够大的模型会涌现出我们无法预测的能力。通用人工智能不是梦。}
{time:2017-2018年}
{narration:你在OpenAI参与了GPT-1和GPT-2的研发。你亲眼见证了Scaling Law的发现——模型越大，能力越强。}
{narration:但你也面临一个两难选择：OpenAI正在从非营利转为有限盈利，你持有一些股权期权。同时，国内的AI浪潮正在兴起，很多机会稍纵即逝。}
{thought:我在OpenAI学到了最前沿的技术和理念。如果我回国创业，带着这些经验和技术视野，我能做中国最好的大模型公司。}
{narration:你面临人生最重要的选择之一：}
{narration:一，留在OpenAI，等待期权变现，成为亿万富翁。}
{narration:二，回国创业，做中国版GPT。}
{narration:三，回国加入大厂，做AI实验室负责人。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 200000;
      engine.state.systemPoints += 500;
      state.stats.intelligence += 5;
      state.stats.reputation += 15;
    },
    choices: [
      {
        text: "留在OpenAI，等待期权变现",
        next: "10s_ending_ai_openai_rich",
        require: { intelligence: 11 }
      },
      {
        text: "回国创业，做中国版GPT",
        next: "10s_ending_ai_pioneer",
        require: { intelligence: 13, boldness: 10 },
        effects: { funds: -500000 }
      },
      {
        text: "回国加入大厂做AI负责人",
        next: "10s_ending_ai_lab_head",
        require: { intelligence: 12, charisma: 10 }
      }
    ]
  },

  "10s_ai_application": {
    chapter: "第三章 · 智能前夜",
    title: "AI应用",
    text: `{narration:你选择了AI应用落地方向。}
{narration:你不做底层技术，而是用现有的AI技术解决具体行业的痛点。你的第一个产品是一个「智能推荐系统」，为电商和内容平台提供个性化推荐。}
{narration:你知道推荐系统在未来会成为所有内容平台的核心。你的产品正好切中了这个需求。}
{time:2013年}
{narration:你的推荐系统被一家中型电商平台采用。上线后，该平台的转化率提升了40%，客单价提升了25%。}
{narration:这个案例在业内传开了。多家电商和内容平台主动找上门来，你的订单应接不暇。}
{time:2014年}
{narration:你的推荐系统被多家中型电商和内容平台采用。你的公司年营收超过五百万，利润率超过50%。}
{system|系统:AI应用落地取得成功。}
{narration:你的团队扩大到了二十人。你开始思考扩展方向。}
{narration:你知道，单纯的推荐系统天花板有限。如果想做更大的事情，需要找到新的增长点。}
{thought:AI应用的天花板取决于场景。如果能做一个AI开发平台，让其他开发者可以使用你的AI能力，天花板会高很多。}
{narration:你权衡着各种选择：}
{narration:一，做AI开发平台，提供通用的AI能力API。}
{narration:二，深耕推荐系统，做到行业第一。}
{narration:三，扩展到更多AI应用（智能营销、智能风控等）。}
{narration:四，被大公司收购，加入更大的平台。}
{narration:五，做AI+教育，用AI改变教育行业。}`,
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
        require: { intelligence: 9, charisma: 9 }
      },
      {
        text: "被大公司收购",
        next: "10s_ending_acquired",
        require: { charisma: 9 },
        effects: { funds: 15000000 }
      },
      {
        text: "做AI+教育",
        next: "10s_ai_education",
        require: { intelligence: 10, charisma: 8 }
      }
    ]
  },

  "10s_ai_education": {
    chapter: "第三章 · 智能前夜",
    title: "AI+教育",
    text: `{narration:你决定用AI技术改变教育行业。}
{narration:你看到了教育行业的痛点：优质教师资源稀缺，个性化教学难以实现，学生的学习效率参差不齐。}
{thought:如果我用AI做自适应学习系统——根据每个学生的学习情况，自动调整教学内容和难度——这将彻底改变教育。}
{narration:你组建了一个跨学科团队，包括AI工程师、教育专家和产品经理。你们开发了一款自适应学习平台，覆盖K12数学和英语。}
{time:2015年}
{narration:你的自适应学习平台在几所学校试点。结果显示：使用平台的学生，数学成绩平均提升了15分，学习时间减少了30%。}
{narration:这个成果引起了教育部门的关注。你的平台被推广到更多学校。}
{time:2016年}
{narration:你的平台覆盖了超过五百所学校，月活学生超过一百万。你开始商业化：面向学校收取SaaS费用，面向家长推出付费增值服务。}
{system|系统:AI+教育取得阶段性成功。}
{narration:你的年营收突破三千万，但你也面临着挑战：在线教育巨头（好未来、猿辅导）开始布局AI教育，竞争加剧。}
{narration:你面临一个选择：}
{narration:一，深耕K12，与巨头正面竞争。}
{narration:二，转向成人教育和职业教育，避开巨头。}
{narration:三，做AI教师，直接替代部分教学功能。}
{narration:四，被教育巨头收购。}`,
    onEnter: (state, engine) => {
      state.stats.funds = 3000000;
      engine.state.systemPoints += 300;
      state.stats.intelligence += 2;
      state.stats.reputation += 10;
    },
    choices: [
      {
        text: "深耕K12，正面对抗",
        next: "10s_ending_ai_edu_k12",
        require: { intelligence: 10, boldness: 9 },
        effects: { funds: -1000000 }
      },
      {
        text: "转向成人/职业教育",
        next: "10s_ending_ai_edu_adult",
        require: { intelligence: 10, charisma: 9 }
      },
      {
        text: "做AI教师",
        next: "10s_ending_ai_teacher",
        require: { intelligence: 11, boldness: 8 }
      },
      {
        text: "被教育巨头收购",
        next: "10s_ending_acquired",
        require: { charisma: 9 },
        effects: { funds: 20000000 }
      }
    ]
  },

  // ========== 新增AI结局 ==========

  "10s_ending_ai_strategic": {
    chapter: "终章",
    title: "战略联盟",
    isEnding: true,
    endingRank: "great",
    endingEra: "10s",
    endingTitle: "战略联盟",
    text: `{narration:你选择接受外部投资，引入战略合作伙伴。}
{narration:一家国际科技巨头投资了你的公司，同时带来了技术合作和供应链资源。你的公司不仅获得了资金，还获得了关键的芯片供应和技术支持。}
{time:2018-2019年}
{narration:在合作伙伴的支持下，你的AI公司不仅度过了技术封锁的危机，还实现了逆势增长。你的安防系统覆盖了全国，同时拓展到了东南亚和中东市场。}
{narration:你的公司估值超过两百亿，年营收超过二十亿。你个人持股价值超过五十亿。}
{system|系统:最终评价--辉煌。借力打力，也是一种智慧。}
{narration:虽然你让出了一部分控制权，但你的公司活了下来，并且变得更强大。在国际博弈中，你找到了一条务实的生存之道。}
{thought:有时候，妥协不是软弱，而是智慧。重要的是在妥协中保持核心。}`
  },

  "10s_ending_ai_ipo": {
    chapter: "终章",
    title: "AI上市",
    isEnding: true,
    endingRank: "legendary",
    endingEra: "10s",
    endingTitle: "AI上市",
    text: `{narration:你决定提前推动公司上市。}
{narration:2018年，你的AI公司在科创板上市。IPO首日股价暴涨80%，市值突破五百亿。}
{narration:你个人持股价值超过一百亿，成为中国AI领域的首富。}
{time:2019年}
{narration:上市后，你用资本市场的力量加大研发投入，同时布局国产AI芯片和算力基础设施。你的公司成为了中国AI产业的旗舰企业。}
{system|系统:最终评价--传奇。用资本对抗封锁，用技术改变世界。}
{narration:你在上市敲钟仪式上说了一句话，被媒体广泛引用：}
{dialogue|你:AI不是某一个国家的专利，它是全人类的未来。我们做AI，不是为了对抗谁，而是为了让世界变得更好。}
{narration:你的故事激励了无数创业者。你证明了，即使在最困难的环境下，中国企业也能在AI领域走到世界前列。}
{thought:穿越给我的最大礼物，不是未来的记忆，而是看清趋势的能力。}`
  },

  "10s_ending_ai_auto_supplier": {
    chapter: "终章",
    title: "自动驾驶Tier 1",
    isEnding: true,
    endingRank: "great",
    endingEra: "10s",
    endingTitle: "自动驾驶Tier 1",
    text: `{narration:你选择做Tier 1供应商，为车企提供辅助驾驶系统。}
{narration:你的辅助驾驶系统被超过十家汽车厂商采用。你的公司成为了中国最大的自动驾驶Tier 1供应商，年营收超过十亿。}
{time:2019年}
{narration:随着智能汽车的普及，你的订单量持续增长。你的公司估值超过一百亿，并且已经开始盈利。}
{system|系统:最终评价--辉煌。务实的选择，稳健的成功。}
{narration:你没有去做最酷炫的L4无人驾驶，而是选择了最务实的Tier 1路线。这个选择让你在自动驾驶的马拉松中活了下来，并且跑在了前面。}
{thought:不是每个人都需要做最冒险的事。找到自己的位置，做到最好，也是一种成功。}`
  },

  "10s_ending_ai_robotaxi": {
    chapter: "终章",
    title: "无人出租车",
    isEnding: true,
    endingRank: "legendary",
    endingEra: "10s",
    endingTitle: "无人出租车",
    text: `{narration:你选择直接挑战L4无人驾驶，做Robotaxi。}
{narration:这是最艰难的路。你投入了全部资源，经历了无数次失败和挫折。你的测试车在各种极端路况下反复测试，累计行驶超过一千万公里。}
{time:2019年}
{narration:你的无人出租车在三个城市开始了商业化试运营。乘客坐上没有司机的出租车，在城市的街道上平稳行驶。}
{narration:这是中国第一个商业化的Robotaxi服务。你的公司估值超过三百亿。}
{system|系统:最终评价--传奇。你做到了大多数人认为不可能的事。}
{narration:你知道，真正的无人驾驶普及还需要很多年。但你已经走在了最前面，为未来铺好了路。}
{dialogue|记者:你觉得无人驾驶什么时候能真正普及？}
{dialogue|你:可能还需要十年。但十年后会有人记得，今天有一群疯子在这里开始了这件事。}
{thought:穿越者最大的优势，就是知道哪些"不可能"终将变为"可能"。}`
  },

  "10s_ending_ai_chip": {
    chapter: "终章",
    title: "AI芯片",
    isEnding: true,
    endingRank: "legendary",
    endingEra: "10s",
    endingTitle: "AI芯片",
    text: `{narration:你选择做自动驾驶芯片，从底层切入。}
{narration:这是最难的赛道。芯片设计需要巨额投入和顶尖人才，而且周期极长。但你知道，芯片是AI的底层基础设施，谁掌握了芯片，谁就掌握了AI的未来。}
{time:2017-2018年}
{narration:你的团队设计出了第一代自动驾驶AI芯片，算力达到行业领先水平。这款芯片不仅用于你自己的自动驾驶系统，还开始对外销售。}
{time:2019年}
{narration:你的AI芯片被多家车企和自动驾驶公司采用。你的公司成为了中国AI芯片领域的领军企业，估值超过两百亿。}
{system|系统:最终评价--传奇。掌握核心科技，才能不被卡脖子。}
{narration:在中美科技博弈的大背景下，你的国产AI芯片成为了"中国芯"的代表。你用实际行动证明，中国企业也能做出世界级的芯片。}
{thought:芯片这条路很难，但这是值得走的路。有些事，总要有人做。}`
  },

  "10s_ending_ai_translation_pro": {
    chapter: "终章",
    title: "专业翻译之王",
    isEnding: true,
    endingRank: "great",
    endingEra: "10s",
    endingTitle: "专业翻译之王",
    text: `{narration:你选择深耕垂直领域的专业翻译。}
{narration:你的翻译系统在法律、医疗、技术文档等专业领域做到了行业第一。你的客户包括顶级律所、三甲医院和大型科技企业。}
{time:2018-2019年}
{narration:专业翻译市场虽然不如消费市场大，但利润率极高。你的公司年营收超过三亿，利润率超过70%。}
{system|系统:最终评价--辉煌。在垂直领域做到极致，同样了不起。}
{narration:你没有被大厂的免费策略击败，因为你做到了大厂做不到的事——专业、精准、可靠。在专业翻译领域，你的品牌就是质量的保证。}
{thought:不是所有的成功都需要做大。做精、做深，也是一种胜利。}`
  },

  "10s_ending_ai_translation_voice": {
    chapter: "终章",
    title: "同声传译革命",
    isEnding: true,
    endingRank: "legendary",
    endingEra: "10s",
    endingTitle: "同声传译革命",
    text: `{narration:你选择做实时语音翻译和同声传译。}
{narration:这是一项极具挑战性的技术，需要将语音识别、机器翻译和语音合成三大技术无缝衔接。你的团队花了两年时间，才将延迟降低到可接受的范围内。}
{time:2018年}
{narration:你的实时语音翻译产品上线了。用户戴上耳机，说中文，对方听到的是流利的英语——反之亦然。延迟不到0.5秒。}
{narration:这个产品震撼了整个市场。跨境电商、国际会议、出国旅游……无数场景都需要它。}
{time:2019年}
{narration:你的产品月活用户超过两千万，年营收超过十亿。你的公司估值超过一百亿，成为了AI翻译领域的绝对霸主。}
{system|系统:最终评价--传奇。你用AI打破了语言的壁垒。}
{narration:你的产品被联合国采用，成为了国际会议的官方同传工具。你用技术改变了人类交流的方式。}
{thought:语言是人类最大的隔阂之一。如果能打破这个隔阂，世界会变得更小，也会变得更好。}`
  },

  "10s_ending_ai_openai_rich": {
    chapter: "终章",
    title: "OpenAI元老",
    isEnding: true,
    endingRank: "legendary",
    endingEra: "10s",
    endingTitle: "OpenAI元老",
    text: `{narration:你选择留在OpenAI，等待期权变现。}
{narration:这是一个需要耐心的选择。OpenAI在接下来的几年里经历了从非营利到有限盈利的转型，你的期权也经历了复杂的转换。}
{time:2019年}
{narration:OpenAI发布了GPT-2，震惊了世界。你的期权价值开始飙升。}
{narration:作为OpenAI的早期核心成员，你持有价值数亿美元的股权。你成为了AI浪潮中最大的受益者之一。}
{system|系统:最终评价--传奇。站在了人类技术革命的暴风眼。}
{narration:你参与了改变人类历史的技术革命。虽然你没有回国创业，但你在OpenAI的贡献，同样影响了全世界。}
{narration:后来，你用部分财富成立了AI教育基金，资助发展中国家的AI人才培养。}
{thought:有些选择不需要冒险。站在正确的位置，本身就是最大的智慧。}`
  },

  "10s_ending_ai_lab_head": {
    chapter: "终章",
    title: "AI实验室掌门",
    isEnding: true,
    endingRank: "great",
    endingEra: "10s",
    endingTitle: "AI实验室掌门",
    text: `{narration:你选择回国加入大厂，担任AI实验室负责人。}
{narration:你加入了中国最大的互联网公司之一，组建了AI实验室。你带着在OpenAI积累的经验和视野，迅速搭建起了一支顶级AI团队。}
{time:2018-2019年}
{narration:你的实验室在大模型、计算机视觉和AI应用方面取得了多项突破。你的团队发表的论文被顶会广泛引用，你的实验室成为了中国AI研究的重镇。}
{narration:你的年薪超过一千万，加上股票期权，你的总薪酬超过了五千万。更重要的是，你拥有了影响中国AI发展方向的话语权。}
{system|系统:最终评价--辉煌。在巨头内部推动AI进步，同样改变世界。}
{narration:你用大厂的资源和平台，做了很多创业公司做不到的事。你推动了多项AI技术在产品中的落地，影响了数亿用户。}
{thought:不是所有人都需要创业。找到最适合自己的位置，发挥最大的价值，这才是真正的智慧。}`
  },

  "10s_ending_ai_edu_k12": {
    chapter: "终章",
    title: "K12 AI教育之王",
    isEnding: true,
    endingRank: "great",
    endingEra: "10s",
    endingTitle: "K12 AI教育之王",
    text: `{narration:你选择深耕K12，与教育巨头正面对抗。}
{narration:凭借AI技术的优势，你的自适应学习平台在K12市场站稳了脚跟。你的产品在个性化教学方面的效果远超传统辅导班。}
{time:2018-2019年}
{narration:你的平台覆盖了超过五千所学校，月活学生超过五百万。年营收突破十亿。}
{system|系统:最终评价--辉煌。用AI改变教育，功在当代，利在千秋。}
{narration:你证明了AI可以真正实现"因材施教"——这是两千年来教育者的梦想。你的平台帮助了数百万学生提高成绩、找回自信。}
{thought:教育是改变命运最公平的方式。如果AI能让教育更公平，那这件事就有意义。}`
  },

  "10s_ending_ai_edu_adult": {
    chapter: "终章",
    title: "职业教育新锐",
    isEnding: true,
    endingRank: "good",
    endingEra: "10s",
    endingTitle: "职业教育新锐",
    text: `{narration:你选择转向成人教育和职业教育。}
{narration:成人教育市场虽然不如K12火热，但用户付费意愿强，且竞争相对较小。你的AI自适应学习平台在职业资格认证、技能培训等领域迅速打开市场。}
{time:2019年}
{narration:你的平台覆盖了IT认证、财会、教师等多个职业培训领域，年营收超过五亿，利润率超过40%。}
{system|系统:最终评价--良好。避其锋芒，另辟蹊径，稳扎稳打。}
{narration:你没有成为教育行业的巨头，但你在职业教育细分市场做到了第一。你的公司稳健盈利，团队稳定，是一个健康的企业。}
{thought:不争一时之气，找到自己的蓝海，这同样是一种智慧。}`
  },

  "10s_ending_ai_teacher": {
    chapter: "终章",
    title: "AI教师",
    isEnding: true,
    endingRank: "legendary",
    endingEra: "10s",
    endingTitle: "AI教师",
    text: `{narration:你选择做AI教师——直接用AI替代部分教学功能。}
{narration:这是一个大胆到有些疯狂的想法。你开发了全息AI教师系统，可以通过屏幕与学生进行实时互动教学，回答问题，布置作业，甚至进行情感关怀。}
{time:2018年}
{narration:你的AI教师在偏远地区的学校试点。那些原本没有好老师的乡村学校，第一次有了"AI老师"——知识渊博、永远耐心、从不疲倦。}
{narration:这个项目引起了巨大的社会反响。教育部专门发来了表扬信，多家媒体对你进行了报道。}
{time:2019年}
{narration:你的AI教师系统覆盖了超过一千所乡村学校，惠及超过五十万名学生。你的公司虽然营收只有两亿，但社会价值无法估量。}
{system|系统:最终评价--传奇。用AI点亮了无数孩子的未来。}
{narration:你没有成为最有钱的AI创业者，但你做了最有意义的事。你用技术弥合了教育资源的不平等，改变了无数人的命运。}
{dialogue|乡村学生:谢谢AI老师，你是第一个教我写代码的人。我长大以后也要做AI工程师。}
{thought:这大概就是穿越的意义——不是为自己赚钱，而是让这个世界变得更好一点。}`
  },

  // ========== App路径结局 ==========

  "10s_ending_app_global": {
    chapter: "终章",
    title: "全球出海",
    isEnding: true,
    endingRank: "legendary",
    endingEra: "10s",
    endingTitle: "全球出海",
    text: `{narration:你的APP成功打入海外市场。}
{narration:凭借在东南亚积累的经验，你的APP进一步拓展到中东、拉美和非洲市场。你针对每个市场都做了深度本地化--不仅仅是语言翻译，还包括文化适配、支付接入和运营策略。}
{time:2018-2019年}
{narration:你的APP在全球拥有超过两亿月活用户，覆盖四十多个国家。你成为了中国出海APP的标杆企业。}
{narration:你的公司完成了E轮融资，估值超过五十亿美元。你个人持股价值超过一百亿人民币。}
{system|系统:最终评价--传奇。从中国到世界，你用一款APP连接了全球。}
{narration:你的成功证明了中国开发者不仅能在本土市场取胜，也能在全球市场上与硅谷巨头一较高下。}
{thought:穿越者最大的优势，就是知道趋势的方向。移动互联网的全球化浪潮，我只是提前站对了位置。}`
  },

  "10s_ending_app_acquired": {
    chapter: "终章",
    title: "被巨头收购",
    isEnding: true,
    endingRank: "great",
    endingEra: "10s",
    endingTitle: "被巨头收购",
    text: `{narration:你选择接受巨头的收购要约。}
{narration:某互联网巨头以十五亿的价格收购了你的公司。你的团队整体加入对方，你的APP成为了巨头生态的一部分。}
{narration:你个人套现超过五亿，同时保留了部分股权作为长期激励。}
{time:2019年}
{narration:在巨头的资源加持下，你的APP用户量翻了两倍。你虽然不再是CEO，但你的产品影响了更多人。}
{system|系统:最终评价--辉煌。适时的退出，也是一种智慧。}
{narration:你用套现的资金做了天使投资，帮助了十几个年轻创业者。你从台前走到了幕后，开始享受另一种成就感。}
{thought:创业不是为了当老板，而是为了创造价值。价值创造了，形式并不重要。}`
  },

  "10s_ending_app_ipo": {
    chapter: "终章",
    title: "APP上市",
    isEnding: true,
    endingRank: "legendary",
    endingEra: "10s",
    endingTitle: "APP上市",
    text: `{narration:你的APP公司成功上市。}
{narration:2019年，你的公司在纳斯达克敲钟上市。IPO融资超过五亿美元，市值突破八十亿。}
{narration:你个人持股价值超过二十亿，成为了移动互联网时代的标杆企业家。}
{system|系统:最终评价--传奇。从一个工具APP到上市公司，你走完了创业者的完整旅程。}
{narration:在敲钟仪式上，你回顾了自己从穿越到现在的心路历程。}
{dialogue|你:很多人问我成功的秘诀。其实没有什么秘诀，就是在正确的时间做了正确的事。}
{thought:当然，"正确的时间"和"正确的事"，都是穿越者的特权。}`
  },

  // ========== 社交路径结局 ==========

  "10s_ending_social_niche": {
    chapter: "终章",
    title: "小而美社交",
    isEnding: true,
    endingRank: "good",
    endingEra: "10s",
    endingTitle: "小而美社交",
    text: `{narration:你的校园社交APP虽然没有成为全国性的巨头，但在大学生群体中保持了稳定的影响力。}
{narration:你的月活用户稳定在三百万左右，虽然没有爆发式增长，但用户粘性极高。}
{narration:你通过精准广告和增值服务实现了盈利，年利润超过两千万。公司小而精，团队只有二十人。}
{system|系统:最终评价--良好。不做最大，只做最懂用户。}
{narration:你享受着创业的乐趣，没有资本的裹挟，没有巨头的压力。你的APP像一棵小树，虽然不大，但根深叶茂。}
{thought:不是所有的成功都需要惊天动地。安安静静做一件有意义的事，也是一种幸福。}`
  },

  "10s_ending_social_empire": {
    chapter: "终章",
    title: "社交帝国",
    isEnding: true,
    endingRank: "legendary",
    endingEra: "10s",
    endingTitle: "社交帝国",
    text: `{narration:你的社交APP成功突围，成为了中国社交领域的第三极。}
{narration:凭借校园市场的根基和病毒式传播的策略，你的APP用户量突破了两亿。你成功在微信和QQ的夹缝中杀出了一条血路。}
{time:2019年}
{narration:你的公司估值超过一百亿美元，完成了多轮融资。你成为了中国社交领域最有影响力的企业家之一。}
{system|系统:最终评价--传奇。在巨头的阴影下，你建立了一个社交帝国。}
{narration:你的成功被写入了商学院案例，成为了"以小博大"的经典故事。无数创业者从你的经历中汲取了勇气和灵感。}
{thought:所有人都说社交领域没有机会了，但我做到了。穿越者最大的武器，不是预知未来，而是敢于行动。}`
  },

  "10s_ending_social_platform": {
    chapter: "终章",
    title: "社交+平台",
    isEnding: true,
    endingRank: "great",
    endingEra: "10s",
    endingTitle: "社交+平台",
    text: `{narration:你将社交APP升级为一个综合性的社交+内容平台。}
{narration:你的平台不仅有社交功能，还集成了内容分发、直播、电商等模块。用户在你的平台上可以社交、看内容、买东西，一站式满足所有需求。}
{time:2019年}
{narration:你的平台月活用户超过八千万，年营收超过三十亿。你的公司估值超过三百亿。}
{system|系统:最终评价--辉煌。社交+平台的模式，打开了更大的想象空间。}
{narration:你成功打造了一个"社交+内容+商业"的闭环生态。虽然规模不如微信，但在年轻用户群体中，你的平台是最受欢迎的。}
{thought:社交是入口，平台是生态。入口做好，生态自然就来了。}`
  },

  "10s_ending_social_failed": {
    chapter: "终章",
    title: "社交梦碎",
    isEnding: true,
    endingRank: "bad",
    endingEra: "10s",
    endingTitle: "社交梦碎",
    text: `{narration:你的社交APP最终还是败给了微信。}
{narration:虽然你一度在校园市场取得了成功，但微信的校园小程序直接切断了你的增长路径。用户发现微信上就能做同样的事，为什么要再装一个APP？}
{narration:你的用户量从峰值的三百万断崖式下跌到不足五十万。投资人纷纷要求退出，你的公司陷入了困境。}
{time:2018年}
{narration:你不得不裁掉了大部分团队，只留下五个人苦苦支撑。你的社交梦想，终究还是碎了一地。}
{system|系统:最终评价--失败。在巨头的领地里，小玩家很难生存。}
{narration:你反思了自己的失败：或许不应该在社交领域与微信正面竞争，应该选择一个巨头看不上或者不擅长的细分领域。}
{thought:穿越者的记忆告诉我趋势，但没有告诉我巨头会有多狠。社交这场仗，终究还是太大了。}`
  },

  "10s_ending_social_crash": {
    chapter: "终章",
    title: "资本泡沫",
    isEnding: true,
    endingRank: "tragic",
    endingEra: "10s",
    endingTitle: "资本泡沫",
    text: `{narration:你的社交APP在资本的推动下疯狂扩张，但最终泡沫破裂。}
{narration:为了追求增长，你接受了大量融资，签下了对赌协议。你疯狂买量、烧钱补贴，用户量一度冲到了两千万。}
{narration:但这些都是虚假繁荣。补贴一停，用户就走了。留存率不到10%。你的APP本质上没有解决用户的真实需求。}
{time:2018年}
{narration:资方撤资，对赌失败，你的公司破产清算。你背上了巨额债务，团队解散。}
{system|系统:最终评价--悲剧。被资本裹挟的创业，注定是一场噩梦。}
{narration:你从一夜暴富的幻想中醒来，发现自己一无所有。穿越者的记忆让你看到了机会，但没有让你保持清醒。}
{thought:我以为我知道未来就能赢。但我忘了，知道趋势和做好产品是两回事。资本是助力，也是毒药。}`
  },

  // ========== 游戏路径结局 ==========

  "10s_ending_game_studio": {
    chapter: "终章",
    title: "精品游戏工作室",
    isEnding: true,
    endingRank: "great",
    endingEra: "10s",
    endingTitle: "精品游戏工作室",
    text: `{narration:你的游戏工作室以精品著称，成为了独立游戏领域的标杆。}
{narration:你的团队只有三十人，但每一款游戏都做到了极致。你的游戏多次获得App Store年度推荐，在玩家群体中口碑极佳。}
{time:2019年}
{narration:你的工作室年营收超过两亿，利润率超过60%。虽然规模不大，但每一款产品都是精品。}
{system|系统:最终评价--辉煌。小而精，同样伟大。}
{narration:你拒绝了多家大厂的收购要约，坚持独立运营。你的工作室成为了独立游戏开发者的圣地，无数年轻人梦想加入你的团队。}
{thought:游戏是一门艺术。我不想做流水线产品，我想做能打动人心的游戏。}`
  },

  "10s_ending_indie_game_studio": {
    chapter: "终章",
    title: "独立游戏之光",
    isEnding: true,
    endingRank: "great",
    endingEra: "10s",
    endingTitle: "独立游戏之光",
    text: `{narration:你坚持做独立游戏，用创意和品质赢得了市场。}
{narration:你的独立游戏在Steam上获得了"好评如潮"的评价，销量超过一百万份。你的游戏被多个国际游戏展会邀请展出。}
{time:2019年}
{narration:你的工作室只有十个人，但你的游戏影响了全球数百万玩家。你的年营收超过五千万，对于一个独立游戏团队来说，这已经是巨大的成功。}
{system|系统:最终评价--辉煌。独立游戏也能做出大成绩。}
{narration:你证明了，不需要大团队、大资本，只要有才华和坚持，独立游戏也能在市场上取得成功。你的故事激励了无数独立开发者。}
{thought:独立游戏的意义，不在于赚多少钱，而在于做出自己想做的游戏。}`
  },

  "10s_ending_game_empire_new": {
    chapter: "终章",
    title: "游戏帝国",
    isEnding: true,
    endingRank: "legendary",
    endingEra: "10s",
    endingTitle: "游戏帝国",
    text: `{narration:你的游戏公司成为了中国手游行业的巨头。}
{narration:从休闲游戏到中重度游戏，你的产品线覆盖了所有品类。你有多款月流水过亿的游戏，公司的年营收超过五十亿。}
{time:2019年}
{narration:你的公司成功上市，市值超过三百亿。你个人持股价值超过八十亿，成为了中国游戏行业最有影响力的企业家之一。}
{system|系统:最终评价--传奇。从一个人做小游戏，到建立游戏帝国。}
{narration:你的成功不仅仅在于赚钱。你还推动了中国游戏行业的品质提升，让中国游戏在国际市场上获得了尊重。}
{dialogue|记者:你觉得中国游戏的未来在哪里？}
{dialogue|你:出海和品质。未来的中国游戏，不仅要赚钱，还要让世界看到中国创意的力量。}`
  },

  "10s_ending_game_platform_new": {
    chapter: "终章",
    title: "游戏平台",
    isEnding: true,
    endingRank: "legendary",
    endingEra: "10s",
    endingTitle: "游戏平台",
    text: `{narration:你成功打造了一个游戏分发和社区平台。}
{narration:你的平台汇聚了超过一万款游戏和五千万活跃玩家。你通过精准推荐和社区运营，让每款好游戏都能找到它的受众。}
{time:2019年}
{narration:你的平台年营收超过二十亿，估值超过一百亿。你成为了中国游戏生态中不可或缺的一环。}
{system|系统:最终评价--传奇。做游戏不如做游戏平台。}
{narration:你的平台改变了中国游戏的分发格局。无数独立开发者因为你的平台而获得了曝光和收入，你的生态价值远超你的商业价值。}
{thought:做游戏是做产品，做平台是做生态。生态的力量，远比单个产品更持久。}`
  },

  "10s_ending_game_publisher": {
    chapter: "终章",
    title: "游戏发行商",
    isEnding: true,
    endingRank: "great",
    endingEra: "10s",
    endingTitle: "游戏发行商",
    text: `{narration:你转型为游戏发行商，帮助开发者将好游戏推向市场。}
{narration:你的发行团队拥有强大的市场推广能力和渠道资源。你发行的多款游戏都取得了商业成功，开发者和你实现了双赢。}
{time:2019年}
{narration:你的发行公司年营收超过十亿，利润率超过40%。你成为了中国最有影响力的游戏发行商之一。}
{system|系统:最终评价--辉煌。帮助别人成功，自己也能成功。}
{narration:你发行了超过五十款游戏，其中十款月流水过千万。你的眼光和渠道能力，成为了游戏开发者最信任的合作伙伴。}
{thought:做开发者和玩家之间的桥梁，这件事本身就很有价值。}`
  },

  // ========== 内容路径结局 ==========

  "10s_ending_content_platform": {
    chapter: "终章",
    title: "内容平台",
    isEnding: true,
    endingRank: "great",
    endingEra: "10s",
    endingTitle: "内容平台",
    text: `{narration:你成功打造了一个内容创作与分发平台。}
{narration:你的平台汇聚了超过十万名创作者，月活用户超过三千万。你通过智能推荐算法，让优质内容找到读者，让读者发现好内容。}
{time:2019年}
{narration:你的平台年营收超过五亿，主要通过广告和内容付费变现。你的公司估值超过五十亿。}
{system|系统:最终评价--辉煌。连接创作者和读者，是一件有价值的事。}
{narration:你的平台让无数普通创作者获得了收入和影响力。你改变了内容创作的生态，让好内容不再被埋没。}
{thought:内容为王的时代，平台就是内容的土壤。土壤好了，花自然就开了。}`
  },

  "10s_ending_content_empire": {
    chapter: "终章",
    title: "内容帝国",
    isEnding: true,
    endingRank: "legendary",
    endingEra: "10s",
    endingTitle: "内容帝国",
    text: `{narration:你打造了一个覆盖图文、视频、直播的全媒体内容帝国。}
{narration:你的内容矩阵包括一个图文平台、一个短视频APP和一个直播平台。三大平台相互导流，形成了强大的内容生态。}
{time:2019年}
{narration:你的内容帝国月活用户超过一亿，年营收超过三十亿。你的公司估值超过两百亿，成为了中国内容领域的新巨头。}
{system|系统:最终评价--传奇。从一个人做内容，到建立内容帝国。}
{narration:你的成功被业内称为"内容领域的降维打击"。你用矩阵化的策略，在内容赛道的各个细分领域都占据了领先位置。}
{thought:内容是流量之源，流量是商业之本。掌握了内容，就掌握了整个链条。}`
  },

  "10s_ending_content_acquired": {
    chapter: "终章",
    title: "被收购",
    isEnding: true,
    endingRank: "good",
    endingEra: "10s",
    endingTitle: "内容被收购",
    text: `{narration:你的内容平台被某互联网巨头收购。}
{narration:巨头以八亿的价格收购了你的公司。你的团队和平台整体并入对方的内容生态。}
{narration:你个人套现超过三亿，同时获得了一笔可观的股票期权。}
{system|系统:最终评价--良好。在合适的时间退出，也是一种智慧。}
{narration:你用套现的资金成立了一个内容创作者扶持基金，帮助年轻的创作者成长。你从创业者变成了投资人，开始了新的人生篇章。}
{thought:做内容是热爱，卖公司是理性。热爱和理性之间，我找到了平衡。}`
  },

  // ========== 视频路径结局 ==========

  "10s_ending_video_superstar": {
    chapter: "终章",
    title: "视频超级网红",
    isEnding: true,
    endingRank: "great",
    endingEra: "10s",
    endingTitle: "视频超级网红",
    text: `{narration:你成为了全网最火的视频创作者之一。}
{narration:你的短视频在全网累计播放量超过五十亿，粉丝超过三千万。你的每一条视频都能登上热搜，你的一句话就能引发全网讨论。}
{time:2019年}
{narration:你的年收入超过五千万，主要来自广告代言、直播打赏和自有品牌。你成为了中国最成功的视频网红之一。}
{system|系统:最终评价--辉煌。用镜头记录时代，用创意影响人心。}
{narration:你不仅仅是一个网红，更是一个有影响力的内容创作者。你的视频传递着正能量和思考，改变了很多人对"网红"的偏见。}
{thought:流量是一把双刃剑。用好了，能传递价值；用不好，只会制造噪音。我选择做有价值的流量。}`
  },

  "10s_ending_video_entrepreneur": {
    chapter: "终章",
    title: "视频创业成功",
    isEnding: true,
    endingRank: "great",
    endingEra: "10s",
    endingTitle: "视频创业成功",
    text: `{narration:你从个人视频创作者成功转型为视频创业公司。}
{narration:你成立了一家MCN公司，签约了五十多位优质创作者，覆盖美食、旅行、科技等多个领域。你的公司年营收超过一亿。}
{time:2019年}
{narration:你的MCN公司成为了行业头部，你的创作者矩阵全网粉丝超过一亿。你从"一个人红"变成了"让一群人红"。}
{system|系统:最终评价--辉煌。从个人IP到公司化运营，你完成了华丽的转身。}
{narration:你证明了内容创作可以规模化、公司化。你的模式被很多后来者效仿，你成为了视频内容行业的标杆。}
{thought:一个人能走很快，一群人能走很远。从创作者到创业者，这是自然而然的路。}`
  },

  "10s_ending_live_star": {
    chapter: "终章",
    title: "直播之王",
    isEnding: true,
    endingRank: "great",
    endingEra: "10s",
    endingTitle: "直播之王",
    text: `{narration:你成为了直播行业的头部主播。}
{narration:你的直播间同时在线人数经常超过一百万。你的直播风格幽默风趣、内容有深度，在千篇一律的娱乐直播中独树一帜。}
{time:2019年}
{narration:你的年收入超过三千万，主要来自直播打赏、广告合作和电商带货。你成为了直播行业的标杆人物。}
{system|系统:最终评价--辉煌。直播不只是娱乐，也可以是有价值的内容。}
{narration:你用直播改变了很多人对这个行业的不良印象。你的直播间不仅有娱乐，还有知识分享和公益倡导。}
{thought:直播是一种新的媒介。媒介本身没有好坏，关键在于使用它的人。}`
  },

  "10s_ending_mcn_empire": {
    chapter: "终章",
    title: "MCN帝国",
    isEnding: true,
    endingRank: "legendary",
    endingEra: "10s",
    endingTitle: "MCN帝国",
    text: `{narration:你打造了中国最大的MCN公司之一。}
{narration:你的MCN公司签约了超过两百位创作者，覆盖短视频、直播、图文等所有内容形态。你的创作者矩阵全网粉丝超过五亿。}
{time:2019年}
{narration:你的公司年营收超过十亿，利润率超过30%。你的公司估值超过五十亿，完成了多轮融资。}
{system|系统:最终评价--传奇。打造了内容创作者的商业帝国。}
{narration:你的MCN帝国改变了中国内容创作行业的格局。你建立了标准化的创作者孵化体系，让无数普通人通过内容创作实现了财务自由。}
{dialogue|记者:你觉得MCN的本质是什么？}
{dialogue|你:MCN的本质是服务。服务创作者，服务品牌，服务用户。做好了服务，商业自然就来了。}`
  },

  // ========== 知识付费结局 ==========

  "10s_ending_knowledge_platform": {
    chapter: "终章",
    title: "知识平台",
    isEnding: true,
    endingRank: "great",
    endingEra: "10s",
    endingTitle: "知识平台",
    text: `{narration:你成功打造了一个知识付费平台。}
{narration:你的平台汇聚了超过一千位行业专家和知识创作者，提供课程、专栏、问答等多种知识产品。月活用户超过五百万。}
{time:2019年}
{narration:你的平台年营收超过五亿，利润率超过50%。你的公司估值超过三十亿，成为了知识付费领域的头部企业。}
{system|系统:最终评价--辉煌。让知识有价值，让学习更高效。}
{narration:你的平台改变了很多人获取知识的方式。无数用户通过你的平台学到了新技能、开拓了新视野。}
{thought:知识不应该是免费的。当知识有了价格，创作者才有动力产出更好的内容，这是一个正向循环。}`
  },

  "10s_ending_knowledge_ip": {
    chapter: "终章",
    title: "知识IP",
    isEnding: true,
    endingRank: "good",
    endingEra: "10s",
    endingTitle: "知识IP",
    text: `{narration:你成功打造了个人知识IP。}
{narration:你的知识付费课程累计销售额超过五千万。你成为了某个领域的知名KOL，拥有百万级粉丝。}
{time:2019年}
{narration:你的年收入超过一千万，主要来自课程销售、企业培训和咨询服务。你实现了财务自由，同时做着有意义的工作。}
{system|系统:最终评价--良好。个人IP是一条可持续的路。}
{narration:你没有做大公司，但你的个人品牌价值巨大。你的知识影响了数十万人，你的课程帮助无数人实现了职业成长。}
{thought:个人IP最大的好处是自由。不需要管理团队，不需要应对资本，只需要专注做好内容。}`
  },

  // ========== 共享出行结局 ==========

  "10s_ending_sharing_exit_rich": {
    chapter: "终章",
    title: "成功套现",
    isEnding: true,
    endingRank: "great",
    endingEra: "10s",
    endingTitle: "共享出行套现",
    text: `{narration:你选择在竞争最激烈的时候将公司卖给巨头，成功套现离场。}
{narration:某出行巨头以十二亿的价格收购了你的共享出行公司。你个人套现超过四亿，完美避开了之后的补贴大战。}
{time:2018-2019年}
{narration:你用套现的资金做了多元化投资，布局了多个赛道。你的投资组合在两年内翻了两倍，个人资产超过了十亿。}
{system|系统:最终评价--辉煌。在最高点离场，是一种极高的智慧。}
{narration:你看着曾经的竞争对手在补贴大战中亏损数十亿，有的破产，有的被收购。你庆幸自己在正确的时间做出了正确的选择。}
{thought:穿越者最大的优势，就是知道什么时候该进，什么时候该退。}`
  },

  "10s_ending_sharing_merged": {
    chapter: "终章",
    title: "合并垄断",
    isEnding: true,
    endingRank: "great",
    endingEra: "10s",
    endingTitle: "合并垄断",
    text: `{narration:你的共享出行公司与另一家竞争对手合并，结束了烧钱大战。}
{narration:合并后的公司占据了区域市场70%的份额，你担任联席CEO。你们停止了补贴大战，开始专注于提升服务质量和盈利能力。}
{time:2019年}
{narration:合并后的公司年营收超过十亿，首次实现了盈利。你的个人持股价值超过十五亿。}
{system|系统:最终评价--辉煌。合则两利，分则两败。}
{narration:你用合并的方式结束了无序竞争，让整个行业回到了健康发展的轨道。这个决策让所有人受益--公司、用户和投资者。}
{thought:竞争不是目的，赢也不是目的。创造价值才是。合并不是认输，而是共赢。}`
  },

  "10s_ending_sharing_niche": {
    chapter: "终章",
    title: "区域深耕",
    isEnding: true,
    endingRank: "good",
    endingEra: "10s",
    endingTitle: "区域深耕",
    text: `{narration:你选择在区域市场深耕，不与巨头正面竞争。}
{narration:你的共享出行公司专注于三四个城市，做到了当地市场份额第一。虽然规模不大，但利润稳定。}
{time:2019年}
{narration:你的公司年营收超过一亿，利润率超过25%。你没有成为全国性的巨头，但在区域市场，你是无可争议的王者。}
{system|系统:最终评价--良好。不贪大求全，在自己擅长的领域做到最好。}
{narration:你看着全国性的出行巨头在补贴大战中亏损上百亿，庆幸自己没有盲目扩张。你的公司虽然不大，但健康、稳定、盈利。}
{thought:创业不是比谁更大，而是比谁活得更久。}`
  },

  "10s_ending_sharing_acquired": {
    chapter: "终章",
    title: "共享办公被收购",
    isEnding: true,
    endingRank: "good",
    endingEra: "10s",
    endingTitle: "共享办公被收购",
    text: `{narration:你的共享办公公司被某地产巨头收购。}
{narration:巨头以五亿的价格收购了你的公司，将其纳入自己的商业地产生态。你的团队整体保留，继续运营共享办公业务。}
{time:2019年}
{narration:你在巨头内部继续担任共享办公业务负责人，同时获得了一笔丰厚的现金和股票。你的个人资产超过两亿。}
{system|系统:最终评价--良好。在共享办公泡沫破裂前，找到了好的退出。}
{narration:你看着WeWork在IPO中惨败，估值从四百亿暴跌到不到八十亿。你庆幸自己在泡沫最高点之前就选择了被收购。}
{thought:共享办公是一个好模式，但不是一个好生意。在被市场证伪之前退出，需要清醒的头脑。}`
  },

  // ========== 共享充电宝结局 ==========

  "10s_ending_power_empire": {
    chapter: "终章",
    title: "充电宝帝国",
    isEnding: true,
    endingRank: "great",
    endingEra: "10s",
    endingTitle: "充电宝帝国",
    text: `{narration:你的共享充电宝公司成为了行业龙头。}
{narration:你的充电宝柜机遍布全国三百多个城市的商场、餐厅、酒店和地铁站。日订单超过两百万单，月活用户超过五千万。}
{time:2019年}
{narration:你的公司年营收超过十五亿，利润率超过30%。你的公司估值超过八十亿，完成了多轮融资。}
{system|系统:最终评价--辉煌。看似不起眼的生意，做出了不起的规模。}
{narration:你证明了"刚需+高频+小额支付"的商业模式在共享经济中是最靠谱的。很多人看不上充电宝这个小生意，但你把它做成了大事业。}
{thought:不要小看任何一个小生意。小生意做成规模，就是大生意。}`
  },

  "10s_ending_power_steady": {
    chapter: "终章",
    title: "充电宝稳健经营",
    isEnding: true,
    endingRank: "good",
    endingEra: "10s",
    endingTitle: "充电宝稳健经营",
    text: `{narration:你的共享充电宝公司在区域市场稳健运营。}
{narration:你的充电宝柜机覆盖了五个省份的主要城市，日订单五十万单。虽然没有成为全国龙头，但在区域市场，你的品牌认知度排名第一。}
{time:2019年}
{narration:你的公司年营收超过三亿，利润率超过35%。这是一个现金流畅、利润率高的好生意。}
{system|系统:最终评价--良好。稳健的生意，比烧钱的故事更靠谱。}
{narration:你选择不疯狂扩张，而是精耕细作。你的充电宝柜机维护良好，用户体验好，复购率高。你的公司虽然不轰动，但很赚钱。}
{thought:不是所有生意都需要烧钱。能赚钱的生意，本身就是好生意。}`
  },

  // ========== 共享办公结局 ==========

  "10s_ending_office_steady": {
    chapter: "终章",
    title: "办公空间稳健",
    isEnding: true,
    endingRank: "good",
    endingEra: "10s",
    endingTitle: "办公空间稳健",
    text: `{narration:你选择保持独立运营，稳健经营共享办公空间。}
{narration:你没有盲目追求规模扩张，而是专注于提升每个空间的运营效率和用户体验。你的十个共享办公空间平均出租率超过85%，客户满意度极高。}
{time:2019年}
{narration:你的公司年营收超过两千万，利润率约20%。虽然规模不大，但每一个空间都在赚钱，公司现金流健康。}
{system|系统:最终评价--良好。不追风口，稳扎稳打。}
{narration:你看着WeWork的估值泡沫破裂，无数共享办公公司倒闭。你庆幸自己没有在泡沫最高点时疯狂扩张。}
{thought:共享办公的本质是二房东生意。把这门生意做好，比讲故事更重要。}`
  },

  "10s_ending_office_investor": {
    chapter: "终章",
    title: "办公+投资",
    isEnding: true,
    endingRank: "great",
    endingEra: "10s",
    endingTitle: "办公+投资",
    text: `{narration:你将共享办公升级为"创业社区+投资"模式。}
{narration:你的共享办公空间不仅仅提供工位，还为入驻的创业团队提供导师辅导、资源对接和天使投资。你从入驻的项目中挑选优质项目进行投资。}
{time:2019年}
{narration:你投资的十五个项目中，有三个完成了A轮融资，一个被收购。你的投资回报率超过300%。}
{narration:你的共享办公+投资模式年综合收入超过五千万，其中投资收益占了一半。}
{system|系统:最终评价--辉煌。空间+投资，双重收益。}
{narration:你不仅仅是一个办公空间运营商，更是一个早期创业生态的构建者。你的空间成为了创业者最向往的地方。}
{thought:最好的投资，是近距离观察。共享办公让我每天都能接触到最新的项目和团队，这是别人没有的优势。}`
  },

  // ========== 天使投资/VC结局 ==========

  "10s_ending_vc_partner": {
    chapter: "终章",
    title: "VC合伙人",
    isEnding: true,
    endingRank: "great",
    endingEra: "10s",
    endingTitle: "VC合伙人",
    text: `{narration:你成为了一家顶级VC机构的合伙人。}
{narration:凭借精准的投资眼光和丰富的创业经验，你加入了一家知名VC机构，负责TMT领域的投资。}
{time:2018-2019年}
{narration:你主导投资了多个明星项目，包括一家AI独角兽和两家移动互联网公司。你的投资组合回报率超过500%。}
{narration:你的年薪加carry超过三千万，更重要的是，你拥有了影响中国科技创业方向的话语权。}
{system|系统:最终评价--辉煌。从创业者到投资人，视角的转换带来了更大的影响力。}
{narration:你用投资的方式支持了无数创业者，你的经验和判断帮助了很多公司避免了致命的错误。你的存在，让整个创业生态更健康。}
{thought:创业是做一件事，投资是帮助一百个人各做一件事。后者的影响力，远大于前者。}`
  },

});
