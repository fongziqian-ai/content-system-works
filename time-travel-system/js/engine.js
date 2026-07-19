// ============================================================
//  逆流 · 穿越逆袭系统 - 游戏引擎
// ============================================================

const Engine = {
  // 游戏状态
  state: null,

  // 故事节点（由各 story_*.js 文件填充）
  nodes: {},

  // 商城物品
  shopItems: {
    future_hint: {
      name: "预知碎片",
      desc: "获得下一步选择的隐约提示",
      cost: 30,
      once: false
    },
    stat_potion: {
      name: "属性药剂",
      desc: "随机提升一项属性+2",
      cost: 50,
      once: false
    },
    luck_aura: {
      name: "好运光环",
      desc: "下一次随机事件必定为正面",
      cost: 40,
      once: true
    },
    time_rewind: {
      name: "时间回溯",
      desc: "回退到上一个选择节点",
      cost: 80,
      once: true
    },
    insight: {
      name: "洞察之眼",
      desc: "查看当前所有隐藏选项的解锁条件",
      cost: 35,
      once: false
    },
    charm_boost: {
      name: "魅力强化",
      desc: "魅力+3",
      cost: 45,
      once: false
    }
  },

  // 属性配置
  statConfig: {
    intelligence: { name: "智力", color: "#00d4ff", max: 30 },
    charisma:     { name: "魅力", color: "#a78bfa", max: 30 },
    boldness:     { name: "胆识", color: "#fb923c", max: 30 },
    funds:        { name: "资金", color: "#4ade80", max: 9999 },
    connections:  { name: "人脉", color: "#ffd700", max: 30 },
    reputation:   { name: "名望", color: "#ff6b6b", max: 30 }
  },

  // 年代配置
  eraConfig: {
    "90s": { name: "1992年", desc: "改革春风吹满地" },
    "00s": { name: "2000年", desc: "千禧之年新机遇" },
    "10s": { name: "2010年", desc: "移动互联新纪元" }
  },

  // 结局等级
  endingRanks: {
    legendary: { name: "✦ 传奇结局 ✦", color: "#ffd700" },
    great:     { name: "★★ 辉煌结局 ★★", color: "#4ade80" },
    good:      { name: "★ 美好结局 ★", color: "#00d4ff" },
    neutral:   { name: "—— 平凡结局 ——", color: "#a78bfa" },
    bad:       { name: "△ 遗憾结局 △", color: "#fb923c" },
    tragic:    { name: "✕ 悲剧结局 ✕", color: "#ff6b6b" },
    hidden:    { name: "◆ 隐藏结局 ◆", color: "#a78bfa" }
  },

  // 初始化新游戏
  initNewGame() {
    this.state = {
      currentNode: "start",
      era: null,
      stats: {
        intelligence: 5,
        charisma: 5,
        boldness: 5,
        funds: 500,
        connections: 3,
        reputation: 0
      },
      systemPoints: 0,
      systemLevel: 1,
      inventory: [],
      achievements: [],
      flags: {},
      history: [],
      quests: { active: [], completed: [] },
      relationships: {},
      day: 1,
      luckAura: false,
      log: [],
      playerName: "",
      startedAt: Date.now()
    };
  },

  // 获取当前节点
  getNode(id) {
    return this.nodes[id];
  },

  // 获取节点文本（支持函数类型）
  getNodeText(node) {
    if (!node || !node.text) return "";
    if (typeof node.text === 'function') {
      if (!this.state) return "";
      return node.text(this.state, this) || "";
    }
    return node.text;
  },

  // 获取节点选项（支持函数类型）
  getNodeChoices(node) {
    if (!node || !node.choices) return [];
    if (typeof node.choices === 'function') {
      if (!this.state) return [];
      return node.choices(this.state, this) || [];
    }
    return node.choices;
  },

  // 进入节点
  enterNode(id) {
    const node = this.nodes[id];
    if (!node) {
      console.error("节点不存在:", id);
      return;
    }

    // 记录历史
    this.state.history.push(this.state.currentNode);
    this.state.currentNode = id;

    // 记录到日志
    if (node.chapter) {
      this.state.log.push({
        chapter: node.chapter,
        title: node.title || "",
        text: this.stripTags(this.getNodeText(node)),
        time: Date.now()
      });
    }

    // 执行进入节点的效果
    if (node.onEnter) {
      try {
        node.onEnter(this.state, this);
      } catch(e) {
        console.error('onEnter error in node ' + id + ':', e);
      }
    }

    // 处理结局
    if (node.isEnding) {
      this.handleEnding(node);
    }
  },

  // 处理选择
  makeChoice(choiceIndex) {
    const node = this.getNode(this.state.currentNode);
    if (!node || !node.choices) return;

    const choices = this.getNodeChoices(node);
    const choice = choices[choiceIndex];
    if (!choice) return;

    // 检查条件
    if (choice.require && !this.checkRequirement(choice.require)) {
      return;
    }

    // 应用效果
    if (choice.effects) {
      this.applyEffects(choice.effects);
    }

    // 检查物品消耗
    if (choice.consumeItem) {
      this.removeItem(choice.consumeItem);
    }

    // 跳转到下一节点
    if (choice.next) {
      this.enterNode(choice.next);
    }
  },

  // 检查属性要求
  checkRequirement(req) {
    for (const key in req) {
      if (this.state.stats[key] !== undefined) {
        if (this.state.stats[key] < req[key]) return false;
      }
      if (key === 'item') {
        if (!this.hasItem(req[key])) return false;
      }
      if (key === 'flag') {
        if (!this.state.flags[req[key]]) return false;
      }
    }
    return true;
  },

  // 应用效果
  applyEffects(effects) {
    for (const key in effects) {
      const val = effects[key];
      if (typeof val === 'function') {
        val(this.state, this);
      } else if (this.state.stats[key] !== undefined) {
        this.state.stats[key] += val;
        if (key !== 'funds' && this.state.stats[key] > this.statConfig[key].max) {
          this.state.stats[key] = this.statConfig[key].max;
        }
        if (this.state.stats[key] < 0) {
          this.state.stats[key] = 0;
        }
      } else if (key === 'systemPoints') {
        this.state.systemPoints += val;
        if (this.state.systemPoints < 0) this.state.systemPoints = 0;
      } else if (key === 'systemLevel') {
        this.state.systemLevel += val;
      } else if (key === 'item') {
        if (Array.isArray(val)) {
          val.forEach(i => this.addItem(i));
        } else {
          this.addItem(val);
        }
      } else if (key === 'removeItem') {
        this.removeItem(val);
      } else if (key === 'flag') {
        if (Array.isArray(val)) {
          val.forEach(f => this.state.flags[f] = true);
        } else {
          this.state.flags[val] = true;
        }
      } else if (key === 'quest') {
        this.addQuest(val);
      } else if (key === 'completeQuest') {
        this.completeQuest(val);
      } else if (key === 'relationship') {
        for (const npc in val) {
          if (!this.state.relationships[npc]) {
            this.state.relationships[npc] = { level: 0, name: val[npc].name || npc };
          }
          this.state.relationships[npc].level += val[npc].level || 0;
          if (this.state.relationships[npc].level > 100) this.state.relationships[npc].level = 100;
          if (this.state.relationships[npc].level < 0) this.state.relationships[npc].level = 0;
          if (val[npc].name) this.state.relationships[npc].name = val[npc].name;
        }
      } else if (key === 'day') {
        this.state.day += val;
      } else if (key === 'luckAura') {
        this.state.luckAura = val;
      } else if (key === 'achievement') {
        this.unlockAchievement(val);
      }
    }
  },

  // 添加物品
  addItem(item) {
    const existing = this.state.inventory.find(i => i.id === item.id);
    if (existing) {
      existing.qty = (existing.qty || 1) + 1;
    } else {
      this.state.inventory.push({ ...item, qty: 1 });
    }
  },

  // 移除物品
  removeItem(itemId) {
    const idx = this.state.inventory.findIndex(i => i.id === itemId);
    if (idx >= 0) {
      const item = this.state.inventory[idx];
      if (item.qty > 1) {
        item.qty--;
      } else {
        this.state.inventory.splice(idx, 1);
      }
    }
  },

  // 检查是否有物品
  hasItem(itemId) {
    return this.state.inventory.some(i => i.id === itemId);
  },

  // 添加任务
  addQuest(quest) {
    if (!this.state.quests.active.find(q => q.id === quest.id)) {
      this.state.quests.active.push(quest);
    }
  },

  // 完成任务
  completeQuest(questId) {
    const idx = this.state.quests.active.findIndex(q => q.id === questId);
    if (idx >= 0) {
      const quest = this.state.quests.active[idx];
      this.state.quests.completed.push(quest);
      this.state.quests.active.splice(idx, 1);
      // 任务奖励
      if (quest.reward) {
        this.applyEffects(quest.reward);
      }
    }
  },

  // 解锁成就
  unlockAchievement(ach) {
    if (!this.state.achievements.find(a => a.id === ach.id)) {
      this.state.achievements.push(ach);
    }
    // 持久化到全局
    const global = this.loadGlobal();
    if (!global.achievements) global.achievements = [];
    if (!global.achievements.find(a => a.id === ach.id)) {
      global.achievements.push(ach);
      this.saveGlobal(global);
    }
  },

  // 处理结局
  handleEnding(node) {
    try {
    const global = this.loadGlobal();
    if (!global.endings) global.endings = [];

    const endingRecord = {
      id: node.id,
      title: node.endingTitle || node.title || "未知结局",
      rank: node.endingRank || "neutral",
      era: this.state.era,
      stats: { ...this.state.stats },
      systemPoints: this.state.systemPoints,
      systemLevel: this.state.systemLevel,
      time: Date.now()
    };

    if (!global.endings.find(e => e.id === node.id)) {
      global.endings.push(endingRecord);
    }

    // 先保存，确保后续成就检测能读到最新数据
    this.saveGlobal(global);

    // 检查成就
    if (global.endings.length === 1) {
      this.unlockAchievement({ id: "first_ending", name: "初次穿越", desc: "达成第一个结局" });
    }
    if (global.endings.length >= 10) {
      this.unlockAchievement({ id: "ten_endings", name: "百态人生", desc: "达成10个不同结局" });
    }
    if (global.endings.length >= 20) {
      this.unlockAchievement({ id: "twenty_endings", name: "命运编织者", desc: "达成20个不同结局" });
    }
    if (node.endingRank === "legendary") {
      this.unlockAchievement({ id: "legendary_ending", name: "传奇降临", desc: "达成一个传奇结局" });
    }
    if (node.endingRank === "hidden") {
      this.unlockAchievement({ id: "hidden_ending", name: "秘境探索者", desc: "达成一个隐藏结局" });
    }
    } catch(e) {
      console.error('handleEnding error:', e);
    }
  },

  // 购买商城物品
  buyShopItem(itemId) {
    const item = this.shopItems[itemId];
    if (!item) return false;
    if (this.state.systemPoints < item.cost) return false;

    this.state.systemPoints -= item.cost;

    switch (itemId) {
      case 'future_hint':
        return { type: 'hint', msg: this.getFutureHint() };
      case 'stat_potion':
        const stats = ['intelligence', 'charisma', 'boldness', 'connections', 'reputation'];
        const randomStat = stats[Math.floor(Math.random() * stats.length)];
        this.state.stats[randomStat] += 2;
        return { type: 'success', msg: `${this.statConfig[randomStat].name}+2！` };
      case 'luck_aura':
        this.state.luckAura = true;
        return { type: 'success', msg: '好运光环已激活！下一次随机事件将必定为正面。' };
      case 'time_rewind':
        if (this.state.history.length > 0) {
          const prev = this.state.history.pop();
          this.state.currentNode = prev;
          return { type: 'success', msg: '时间回溯成功！' };
        }
        return { type: 'fail', msg: '无法回溯！' };
      case 'insight':
        return { type: 'insight', msg: '洞察之眼已激活' };
      case 'charm_boost':
        this.state.stats.charisma += 3;
        return { type: 'success', msg: '魅力+3！' };
    }
    return false;
  },

  // 获取未来提示
  getFutureHint() {
    const node = this.getNode(this.state.currentNode);
    if (!node || !node.choices) return "前方迷雾重重……";
    const choices = this.getNodeChoices(node);
    const hints = [];
    choices.forEach((c, i) => {
      if (c.hint) {
        hints.push(`选项${i + 1}：${c.hint}`);
      }
    });
    if (hints.length === 0) {
      return "命运在此分岔，但具体走向难以窥探……";
    }
    return hints.join('；');
  },

  // 去除标签
  stripTags(text) {
    if (!text || typeof text !== 'string') return "";
    return text.replace(/\{[^}]+\}/g, '').trim();
  },

  // ============ 存档系统 ============

  saveGame(slot) {
    if (!this.state) return false;
    try {
      const saves = this.loadAllSaves();
      saves[slot] = {
        ...this.state,
        savedAt: Date.now()
      };
      localStorage.setItem('niliu_saves', JSON.stringify(saves));
      return true;
    } catch(e) {
      console.error('存档失败:', e);
      return false;
    }
  },

  loadGame(slot) {
    const saves = this.loadAllSaves();
    if (saves[slot]) {
      this.state = saves[slot];
      return true;
    }
    return false;
  },

  deleteSave(slot) {
    try {
      const saves = this.loadAllSaves();
      delete saves[slot];
      localStorage.setItem('niliu_saves', JSON.stringify(saves));
    } catch(e) {
      console.error('删除存档失败:', e);
    }
  },

  loadAllSaves() {
    try {
      return JSON.parse(localStorage.getItem('niliu_saves') || '{}');
    } catch {
      return {};
    }
  },

  // 全局数据（结局图鉴、成就等，跨存档）
  loadGlobal() {
    try {
      return JSON.parse(localStorage.getItem('niliu_global') || '{}');
    } catch {
      return {};
    }
  },

  saveGlobal(data) {
    try {
      localStorage.setItem('niliu_global', JSON.stringify(data));
    } catch(e) {
      console.error('保存全局数据失败:', e);
    }
  },

  // 自动保存
  autoSave() {
    if (this.state && this.state.currentNode !== "start") {
      this.saveGame('auto');
    }
  }
};

// 注册故事节点
function registerNodes(nodeObj) {
  for (const id in nodeObj) {
    Engine.nodes[id] = nodeObj[id];
  }
}
