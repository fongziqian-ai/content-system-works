// ============================================================
//  逆流 · 穿越逆袭系统 - 界面渲染
// ============================================================

const UI = {
  typingTimer: null,
  isTyping: false,
  fullText: "",
  insightActive: false,
  renderGen: 0,        // 渲染代次：每次 renderNode / handleChoice 递增，旧回调自动失效
  _onTypingDone: null, // 打字机完成后的回调

  // 开始新游戏（观看序章）
  startNewGame() {
    Engine.initNewGame();
    this.showScreen('game-screen');
    this.renderNode();
  },

  // 直接选择年代开始游戏（跳过序章）
  startEra(era) {
    Engine.initNewGame();
    // 进入年代选择节点（触发 onEnter 设置年代和任务）
    Engine.state.currentNode = 'start';
    Engine.enterNode('select_' + era);
    // 直接进入年代到达节点
    Engine.enterNode(era + '_arrival');
    this.showScreen('game-screen');
    this.renderNode();
  },

  // 切换界面
  showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
  },

  // 渲染当前节点
  renderNode() {
    const node = Engine.getNode(Engine.state.currentNode);
    if (!node) {
      console.error('renderNode: node not found:', Engine.state.currentNode);
      return;
    }

    // 递增渲染代次，使所有旧定时器/回调失效
    this.renderGen++;
    const gen = this.renderGen;

    // 清除残留定时器
    if (this.typingTimer) {
      clearTimeout(this.typingTimer);
      this.typingTimer = null;
    }
    this.isTyping = false;
    this._onTypingDone = null;

    // 更新系统面板
    this.updateSystemPanel();

    // 章节信息
    const chapterEl = document.getElementById('chapter-info');
    if (node.chapter) {
      chapterEl.textContent = node.chapter + (node.title ? ' · ' + node.title : '');
      chapterEl.style.display = 'block';
    } else {
      chapterEl.style.display = 'none';
    }

    // 获取文本和选项
    let text = '';
    try {
      text = Engine.getNodeText(node);
    } catch(e) {
      console.error('getNodeText error:', e);
      text = '{warning:文本加载出错}';
    }

    // 先渲染选项（设置回调），再启动打字机
    this._setupChoices(node, gen);

    // 渲染故事文本（带打字机效果）
    this.renderText(text, gen);
  },

  // 设置选项（注册回调，等打字完成后显示）
  _setupChoices(node, gen) {
    const container = document.getElementById('choices-container');
    container.innerHTML = '';

    let nodeChoices = [];
    try {
      nodeChoices = Engine.getNodeChoices(node);
    } catch(e) {
      console.error('getNodeChoices error:', e);
      nodeChoices = [];
    }
    node._resolvedChoices = nodeChoices;

    // 构建渲染按钮的函数
    const renderButtons = () => {
      // 代次检查：如果已经跳到新节点，放弃渲染
      if (gen !== this.renderGen) return;

      this.isTyping = false;
      const cont = document.getElementById('choices-container');
      cont.innerHTML = '';

      if (!nodeChoices || nodeChoices.length === 0) {
        // 没有选项的节点
        if (node.isEnding) {
          // 结局弹窗（延迟一点让用户读完文字）
          setTimeout(() => {
            if (gen !== this.renderGen) return;
            this.showEndingModal(node);
          }, 1200);
        }
        return;
      }

      nodeChoices.forEach((choice, i) => {
        const btn = document.createElement('button');
        btn.className = 'choice-btn';
        btn.style.animationDelay = (i * 0.08) + 's';

        let locked = false;
        let lockInfo = '';

        if (choice.require) {
          if (!Engine.checkRequirement(choice.require)) {
            locked = true;
            for (const key in choice.require) {
              if (Engine.statConfig[key]) {
                lockInfo += `${Engine.statConfig[key].name}≥${choice.require[key]} `;
              } else if (key === 'item') {
                lockInfo += `需要物品 `;
              } else if (key === 'flag') {
                lockInfo += `需要特定条件 `;
              }
            }
          }
        }

        if (choice.special) {
          btn.classList.add('special');
        }

        if (locked) {
          btn.classList.add('locked');
          btn.innerHTML = choice.text + `<span class="lock-info">🔒 ${lockInfo}</span>`;
          btn.disabled = true;
        } else {
          let html = choice.text;
          if (choice.hint && this.insightActive) {
            html += `<span class="choice-hint">💡 ${choice.hint}</span>`;
          }
          if (choice.effectsHint) {
            html += `<span class="choice-hint">${choice.effectsHint}</span>`;
          }
          btn.innerHTML = html;
          btn.onclick = () => this.handleChoice(i);
        }

        cont.appendChild(btn);
      });
    };

    // 始终注册回调，由 renderText / skipTyping 触发
    this._onTypingDone = renderButtons;

    // 兜底：如果 30 秒后回调还没被触发，强制渲染选项
    setTimeout(() => {
      if (gen !== this.renderGen) return;
      if (this._onTypingDone === renderButtons) {
        console.warn('Fallback: forcing choices render after timeout');
        this._onTypingDone = null;
        this.isTyping = false;
        renderButtons();
      }
    }, 30000);
  },

  // 渲染文本（支持富文本标签）
  renderText(text, gen) {
    const container = document.getElementById('story-text');
    container.innerHTML = '';

    // 触发打字完成回调的辅助函数
    const fireDone = () => {
      if (this._onTypingDone) {
        const cb = this._onTypingDone;
        this._onTypingDone = null;
        cb();
      }
    };

    // 自动滚动到底部
    const autoScroll = () => {
      const area = document.getElementById('story-text');
      if (area) {
        area.scrollTop = area.scrollHeight;
      }
    };

    if (!text) {
      this.isTyping = false;
      fireDone();
      return;
    }

    // 解析富文本
    const segments = this.parseRichText(text);
    this.fullText = text;

    if (segments.length === 0) {
      this.isTyping = false;
      fireDone();
      return;
    }

    // 打字机效果
    this.isTyping = true;
    let segIdx = 0;
    let charIdx = 0;
    let displayHTML = '';
    let currentSegmentHTML = '';

    const typeNext = () => {
      // 代次检查：如果已经跳到新节点，停止打字
      if (gen !== this.renderGen) return;

      if (!this.isTyping) {
        // 被跳过了，直接显示全部
        container.innerHTML = this.renderFullText(text);
        autoScroll();
        return;
      }

      if (segIdx >= segments.length) {
        // 打字完成
        this.isTyping = false;
        document.getElementById('skip-hint').style.opacity = '0';
        autoScroll();
        // 触发回调
        fireDone();
        return;
      }

      const seg = segments[segIdx];
      if (charIdx < seg.text.length) {
        charIdx++;
        currentSegmentHTML = this.wrapSegment(seg.type, seg.tag, seg.text.substring(0, charIdx));
        container.innerHTML = displayHTML + currentSegmentHTML + '<span class="typing-cursor"></span>';
        // 自动滚动跟随文字
        if (charIdx % 3 === 0) autoScroll();
        const ch = seg.text[charIdx - 1];
        const delay = (ch === '。' || ch === '！' || ch === '？' || ch === '\n') ? 60 : 20;
        this.typingTimer = setTimeout(typeNext, delay);
      } else {
        displayHTML += this.wrapSegment(seg.type, seg.tag, seg.text);
        currentSegmentHTML = '';
        segIdx++;
        charIdx = 0;
        typeNext();
      }
    };

    document.getElementById('skip-hint').style.opacity = '0.6';
    typeNext();
  },

  // 解析富文本标签
  parseRichText(text) {
    const segments = [];
    // 标签格式：{type:文本} 或 {type|tag:文本}
    const regex = /\{(\w+)(?:\|([^:}]+))?:([^}]+)\}/g;
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        segments.push({
          type: 'narration',
          tag: null,
          text: text.substring(lastIndex, match.index)
        });
      }
      segments.push({
        type: match[1],
        tag: match[2] || null,
        text: match[3]
      });
      lastIndex = regex.lastIndex;
    }

    if (lastIndex < text.length) {
      segments.push({
        type: 'narration',
        tag: null,
        text: text.substring(lastIndex)
      });
    }

    return segments.filter(s => s.text && s.text.trim().length > 0);
  },

  // 包裹段落
  wrapSegment(type, tag, text) {
    switch (type) {
      case 'system':
        return `<div class="system-msg"><span class="sys-tag">【${tag || '系统提示'}】</span> ${text}</div>`;
      case 'thought':
        return `<div class="thought">${text}</div>`;
      case 'dialogue':
        return `<div class="dialogue"><span class="speaker">${tag || '???'}：</span>${text}</div>`;
      case 'warning':
        return `<div class="warning">${text}</div>`;
      case 'reward':
        return `<div class="reward">${text}</div>`;
      case 'time':
        return `<div class="time-pass">- ${text} -</div>`;
      default:
        return `<div class="narration">${text}</div>`;
    }
  },

  // 渲染完整文本（跳过打字机）
  renderFullText(text) {
    const segments = this.parseRichText(text);
    return segments.map(s => this.wrapSegment(s.type, s.tag, s.text)).join('');
  },

  // 处理选择
  handleChoice(index) {
    const node = Engine.getNode(Engine.state.currentNode);
    if (!node) return;

    const choices = node._resolvedChoices || Engine.getNodeChoices(node);
    const choice = choices[index];
    if (!choice) return;

    // 递增代次，使旧打字机/回调全部失效
    this.renderGen++;
    this.isTyping = false;
    this._onTypingDone = null;
    if (this.typingTimer) {
      clearTimeout(this.typingTimer);
      this.typingTimer = null;
    }

    // 清空选项区，防止重复点击
    document.getElementById('choices-container').innerHTML = '';

    // 显示选择后的系统提示
    if (choice.systemText) {
      this.showSystemPopup(choice.systemText, 'cyan');
    }

    // 应用效果并跳转（包裹 try-catch 防止异常中断）
    try {
      Engine.makeChoice(index);
    } catch(e) {
      console.error('makeChoice error:', e);
      this.showSystemPopup('⚠ 选择处理出错，请重试', 'red');
      this.renderNode();
      return;
    }

    // 自动保存（包裹 try-catch）
    try {
      Engine.autoSave();
    } catch(e) {
      console.error('autoSave error:', e);
    }

    // 重置洞察
    this.insightActive = false;

    // 渲染新节点
    const delay = choice.systemText ? 800 : 150;
    setTimeout(() => {
      if (Engine.state.currentNode) {
        this.renderNode();
      }
    }, delay);
  },

  // 更新系统面板
  updateSystemPanel() {
    const s = Engine.state;
    if (!s) return;

    document.getElementById('sys-level').textContent = 'Lv.' + s.systemLevel;
    document.getElementById('sys-points-val').textContent = s.systemPoints;

    const eraEl = document.getElementById('era-display');
    if (s.era && Engine.eraConfig[s.era]) {
      eraEl.textContent = Engine.eraConfig[s.era].name + ' · ' + Engine.eraConfig[s.era].desc;
      eraEl.style.display = 'block';
    } else {
      eraEl.style.display = 'none';
    }

    const statsGrid = document.getElementById('stats-grid');
    statsGrid.innerHTML = '';
    for (const key in Engine.statConfig) {
      const cfg = Engine.statConfig[key];
      const val = s.stats[key] || 0;
      const pct = key === 'funds' ? 100 : Math.min(100, (val / cfg.max) * 100);
      const item = document.createElement('div');
      item.className = 'stat-item';
      item.innerHTML = `
        <div class="stat-name">${cfg.name}</div>
        <div class="stat-val" style="color:${cfg.color}">${val}</div>
        <div class="stat-bar"><div class="stat-bar-fill" style="width:${pct}%;background:${cfg.color}"></div></div>
      `;
      statsGrid.appendChild(item);
    }

    const questList = document.getElementById('quest-list');
    let questHTML = '';
    if (s.quests.active.length === 0 && s.quests.completed.length === 0) {
      questHTML = '<div style="color:var(--text-dim);font-size:0.78rem">暂无任务</div>';
    } else {
      s.quests.active.forEach(q => {
        questHTML += `<div class="quest-item"><div class="quest-name">▶ ${q.name}</div><div class="quest-desc">${q.desc || ''}</div></div>`;
      });
      s.quests.completed.forEach(q => {
        questHTML += `<div class="quest-item completed"><div class="quest-name">✓ ${q.name}</div></div>`;
      });
    }
    questList.innerHTML = questHTML;

    const invList = document.getElementById('inventory-list');
    if (s.inventory.length === 0) {
      invList.innerHTML = '<div style="color:var(--text-dim);font-size:0.78rem">空空如也</div>';
    } else {
      invList.innerHTML = s.inventory.map(i =>
        `<div class="inv-item"><span>${i.name}</span><span class="inv-qty">×${i.qty || 1}</span></div>`
      ).join('');
    }

    const relList = document.getElementById('relationship-list');
    if (Object.keys(s.relationships).length === 0) {
      relList.innerHTML = '<div style="color:var(--text-dim);font-size:0.78rem">尚未建立关系</div>';
    } else {
      relList.innerHTML = Object.values(s.relationships).map(r => {
        const pct = Math.min(100, Math.max(0, r.level));
        const color = r.level >= 70 ? '#4ade80' : r.level >= 30 ? '#ffd700' : '#ff6b6b';
        return `<div class="rel-item"><span>${r.name}</span><span><span class="rel-bar"><span class="rel-bar-fill" style="width:${pct}%;background:${color}"></span></span></span></div>`;
      }).join('');
    }
  },

  // 系统弹窗
  showSystemPopup(text, color = 'cyan') {
    const popup = document.getElementById('system-popup');
    popup.className = 'system-popup ' + (color === 'gold' ? 'gold' : color === 'red' ? 'red' : '');
    popup.innerHTML = `<div class="popup-body">${text}</div>`;
    popup.classList.add('show');
    setTimeout(() => popup.classList.remove('show'), 2500);
  },

  // 折叠/展开面板
  toggleSection(id) {
    const body = document.getElementById(id);
    const title = body.previousElementSibling;
    body.classList.toggle('show');
    title.classList.toggle('expanded');
  },

  // 商城
  openShop() {
    document.getElementById('shop-points-val').textContent = Engine.state.systemPoints;
    const container = document.getElementById('shop-items');
    container.innerHTML = '';

    for (const id in Engine.shopItems) {
      const item = Engine.shopItems[id];
      const canAfford = Engine.state.systemPoints >= item.cost;
      const div = document.createElement('div');
      div.className = 'shop-item' + (canAfford ? '' : ' disabled');
      div.innerHTML = `
        <div class="shop-item-name">${item.name}</div>
        <div class="shop-item-desc">${item.desc}</div>
        <div class="shop-item-cost">消耗积分：${item.cost}</div>
      `;
      if (canAfford) {
        div.onclick = () => this.purchaseItem(id);
      }
      container.appendChild(div);
    }

    document.getElementById('shop-modal').classList.add('show');
  },

  closeShop() {
    document.getElementById('shop-modal').classList.remove('show');
  },

  purchaseItem(id) {
    const result = Engine.buyShopItem(id);
    if (!result) return;

    document.getElementById('shop-points-val').textContent = Engine.state.systemPoints;

    if (result.type === 'hint') {
      this.showSystemPopup('🔮 ' + result.msg, 'cyan');
    } else if (result.type === 'success') {
      this.showSystemPopup('✓ ' + result.msg, 'gold');
    } else if (result.type === 'insight') {
      this.insightActive = true;
      this.showSystemPopup('👁 洞察之眼已激活，选项提示已显示', 'cyan');
    } else if (result.type === 'fail') {
      this.showSystemPopup(result.msg, 'red');
    }

    this.updateSystemPanel();

    // 重新渲染当前选项
    const node = Engine.getNode(Engine.state.currentNode);
    if (node && !this.isTyping) {
      this._setupChoices(node, this.renderGen);
      // 不在打字中，立即触发回调渲染选项
      if (this._onTypingDone) {
        const cb = this._onTypingDone;
        this._onTypingDone = null;
        cb();
      }
    }
  },

  // 保存
  saveGame() {
    const slots = Engine.loadAllSaves();
    const container = document.getElementById('save-slots');
    container.innerHTML = '';

    const slotNames = ['auto', 'slot1', 'slot2', 'slot3'];
    const slotLabels = ['自动存档', '存档槽 1', '存档槽 2', '存档槽 3'];

    slotNames.forEach((slot, i) => {
      const save = slots[slot];
      const div = document.createElement('div');
      div.className = 'save-slot';
      let info = `<div class="save-slot-name">${slotLabels[i]}</div>`;
      if (save) {
        const era = save.era ? Engine.eraConfig[save.era]?.name || save.era : '序章';
        const date = new Date(save.savedAt).toLocaleString('zh-CN');
        info += `<div class="save-slot-detail">${era} · ${date}</div>`;
      } else {
        info += `<div class="save-slot-detail">空</div>`;
      }
      div.innerHTML = `<div class="save-slot-info">${info}</div>`;

      const actions = document.createElement('div');
      actions.className = 'save-slot-actions';

      const saveBtn = document.createElement('button');
      saveBtn.className = 'btn-slot';
      saveBtn.textContent = '保存';
      saveBtn.onclick = () => {
        Engine.saveGame(slot);
        this.showSystemPopup('💾 存档成功！', 'gold');
        this.closeSaveModal();
      };
      actions.appendChild(saveBtn);

      if (save && slot !== 'auto') {
        const delBtn = document.createElement('button');
        delBtn.className = 'btn-slot danger';
        delBtn.textContent = '删除';
        delBtn.onclick = () => {
          Engine.deleteSave(slot);
          this.saveGame();
        };
        actions.appendChild(delBtn);
      }

      div.appendChild(actions);
      container.appendChild(div);
    });

    document.getElementById('save-modal').classList.add('show');
  },

  closeSaveModal() {
    document.getElementById('save-modal').classList.remove('show');
  },

  showLoadScreen() {
    const slots = Engine.loadAllSaves();
    const hasSaves = Object.keys(slots).length > 0;

    if (!hasSaves) {
      this.showSystemPopup('暂无存档', 'red');
      return;
    }

    const container = document.getElementById('save-slots');
    container.innerHTML = '';

    const slotNames = ['auto', 'slot1', 'slot2', 'slot3'];
    const slotLabels = ['自动存档', '存档槽 1', '存档槽 2', '存档槽 3'];

    slotNames.forEach((slot, i) => {
      const save = slots[slot];
      if (!save) return;

      const div = document.createElement('div');
      div.className = 'save-slot';
      const era = save.era ? Engine.eraConfig[save.era]?.name || save.era : '序章';
      const date = new Date(save.savedAt).toLocaleString('zh-CN');
      div.innerHTML = `
        <div class="save-slot-info">
          <div class="save-slot-name">${slotLabels[i]}</div>
          <div class="save-slot-detail">${era} · ${date}</div>
        </div>
        <div class="save-slot-actions">
          <button class="btn-slot" onclick="UI.loadSlot('${slot}')">读取</button>
        </div>
      `;
      container.appendChild(div);
    });

    document.getElementById('save-modal').classList.add('show');
  },

  loadSlot(slot) {
    if (Engine.loadGame(slot)) {
      this.closeSaveModal();
      this.showScreen('game-screen');
      this.renderNode();
    }
  },

  toggleLog() {
    const content = document.getElementById('log-content');
    content.innerHTML = Engine.state.log.map(entry =>
      `<div class="log-entry"><div class="log-chapter">${entry.chapter}${entry.title ? ' · ' + entry.title : ''}</div><div>${entry.text}</div></div>`
    ).join('');
    content.scrollTop = content.scrollHeight;
    document.getElementById('log-modal').classList.add('show');
  },

  closeLog() {
    document.getElementById('log-modal').classList.remove('show');
  },

  // 结局弹窗
  showEndingModal(node) {
    // 确保打字机停止
    this.isTyping = false;
    if (this.typingTimer) {
      clearTimeout(this.typingTimer);
      this.typingTimer = null;
    }

    const content = document.getElementById('ending-content');
    const rank = Engine.endingRanks[node.endingRank] || Engine.endingRanks.neutral;
    const s = Engine.state;

    let descText = '';
    try {
      descText = node.endingDesc || Engine.getNodeText(node);
    } catch(e) {
      descText = node.endingTitle || node.title || '';
    }

    content.innerHTML = `
      <div class="ending-rank" style="color:${rank.color}">${rank.name}</div>
      <div class="ending-title" style="color:${rank.color}">${node.endingTitle || node.title}</div>
      <div class="ending-desc">${this.renderFullText(descText)}</div>
      <div class="ending-stats">
        ${Object.keys(Engine.statConfig).map(k => {
          const cfg = Engine.statConfig[k];
          return `<span class="ending-stat" style="color:${cfg.color}">${cfg.name}: ${s.stats[k]}</span>`;
        }).join('')}
        <span class="ending-stat" style="color:var(--accent-gold)">积分: ${s.systemPoints}</span>
        <span class="ending-stat" style="color:var(--accent-cyan)">系统等级: Lv.${s.systemLevel}</span>
      </div>
    `;

    const buttons = document.getElementById('ending-buttons');
    buttons.innerHTML = `
      <button class="btn-ending" onclick="UI.backToTitle()">返回标题</button>
      <button class="btn-ending" onclick="UI.showEndingGallery()">查看图鉴</button>
    `;

    document.getElementById('ending-modal').classList.add('show');
  },

  // 结局图鉴
  showEndingGallery() {
    const global = Engine.loadGlobal();
    const endings = global.endings || [];

    const allEndings = this.getAllEndingsList();
    const unlockedIds = endings.map(e => e.id);

    const stats = document.getElementById('gallery-stats');
    stats.innerHTML = `已解锁结局：<span class="unlocked">${endings.length}</span> / ${allEndings.length}`;

    const grid = document.getElementById('gallery-grid');
    grid.innerHTML = '';

    allEndings.forEach(e => {
      const unlocked = unlockedIds.includes(e.id);
      const rank = Engine.endingRanks[e.rank] || Engine.endingRanks.neutral;
      const card = document.createElement('div');
      card.className = 'gallery-card ' + (unlocked ? 'unlocked' : 'locked');
      card.innerHTML = `
        <div class="card-rank" style="color:${rank.color}">${unlocked ? rank.name : '???'}</div>
        <div class="card-title">${unlocked ? e.title : '??????'}</div>
        <div class="card-era">${unlocked ? (Engine.eraConfig[e.era]?.name || e.era || '通用') : ''}</div>
      `;
      grid.appendChild(card);
    });

    const achievements = global.achievements || [];
    if (achievements.length > 0) {
      const achDiv = document.createElement('div');
      achDiv.style.cssText = 'grid-column:1/-1;margin-top:1rem';
      achDiv.innerHTML = `<div style="color:var(--accent-gold);font-size:0.85rem;margin-bottom:0.5rem">🏆 成就（${achievements.length}）</div>` +
        achievements.map(a => `<div style="font-size:0.8rem;color:var(--text-dim);margin:0.2rem 0">✓ ${a.name} - ${a.desc}</div>`).join('');
      grid.appendChild(achDiv);
    }

    // 关闭结局弹窗（如果开着）
    document.getElementById('ending-modal').classList.remove('show');
    this.showScreen('gallery-screen');
  },

  getAllEndingsList() {
    const list = [];
    for (const id in Engine.nodes) {
      const node = Engine.nodes[id];
      if (node.isEnding) {
        list.push({
          id: id,
          title: node.endingTitle || node.title || '未知结局',
          rank: node.endingRank || 'neutral',
          era: node.endingEra || null
        });
      }
    }
    return list;
  },

  showAbout() {
    this.showScreen('about-screen');
  },

  // 返回标题
  backToTitle() {
    // 停止一切打字机
    this.renderGen++;
    this.isTyping = false;
    if (this.typingTimer) {
      clearTimeout(this.typingTimer);
      this.typingTimer = null;
    }
    this._onTypingDone = null;

    // 关闭所有弹窗
    document.getElementById('ending-modal').classList.remove('show');
    document.getElementById('save-modal').classList.remove('show');
    document.getElementById('shop-modal').classList.remove('show');
    document.getElementById('log-modal').classList.remove('show');

    // 自动保存
    try {
      Engine.autoSave();
    } catch(e) {
      console.error('autoSave error:', e);
    }

    this.showScreen('title-screen');
  },

  confirmExit() {
    if (confirm('确定返回标题界面吗？当前进度将自动保存。')) {
      this.backToTitle();
    }
  },

  // 点击文字快进 / 跳过按钮（兼做兜底：如果选项没出现，点此强制显示）
  skipTyping() {
    // 清除定时器
    if (this.typingTimer) {
      clearTimeout(this.typingTimer);
      this.typingTimer = null;
    }

    const wasTyping = this.isTyping;
    this.isTyping = false;

    // 如果正在打字，显示完整文本
    if (wasTyping) {
      const node = Engine.getNode(Engine.state.currentNode);
      if (node) {
        let text = '';
        try {
          text = Engine.getNodeText(node);
        } catch(e) {
          text = '';
        }
        document.getElementById('story-text').innerHTML = this.renderFullText(text);
      }
    }
    document.getElementById('skip-hint').style.opacity = '0';

    // 自动滚动到底部
    const area = document.getElementById('story-text');
    if (area) area.scrollTop = area.scrollHeight;

    // 始终触发回调（如果回调还在，说明选项还没显示过）
    if (this._onTypingDone) {
      const cb = this._onTypingDone;
      this._onTypingDone = null;
      cb();
    }
  }
};

// 点击故事文本快进
document.addEventListener('DOMContentLoaded', () => {
  const storyText = document.getElementById('story-text');
  if (storyText) {
    storyText.addEventListener('click', () => UI.skipTyping());
  }
});
