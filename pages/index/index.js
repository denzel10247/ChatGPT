const { generate } = require('../../utils/content')

const categories = [
  { id: 'gentle', name: '温柔', emoji: '☁️' },
  { id: 'healing', name: '治愈', emoji: '🌿' },
  { id: 'courage', name: '勇气', emoji: '✨' },
  { id: 'love', name: '心动', emoji: '💗' },
  { id: 'funny', name: '快乐', emoji: '🍬' }
]

Page({
  data: {
    categories,
    active: 'gentle',
    keyword: '',
    result: '不必追赶所有的光，你本身就在发亮。',
    displayResult: '不必追赶所有的光，你本身就在发亮。',
    generating: false,
    saved: false
  },

  onUnload() { this.stopTyping() },

  selectCategory(event) {
    this.setData({ active: event.currentTarget.dataset.id, saved: false })
  },

  onKeyword(event) { this.setData({ keyword: event.detail.value }) },

  createSentence() {
    if (this.data.generating) return
    const result = generate(this.data.active, this.data.keyword, this.data.result)
    this.setData({ result, displayResult: '', generating: true, saved: false })
    let index = 0
    this.stopTyping()
    this.typingTimer = setInterval(() => {
      index += 1
      this.setData({ displayResult: result.slice(0, index) })
      if (index >= result.length) {
        this.stopTyping()
        this.setData({ generating: false })
        this.addHistory(result)
      }
    }, 45)
  },

  stopTyping() {
    if (this.typingTimer) clearInterval(this.typingTimer)
    this.typingTimer = null
  },

  addHistory(text) {
    const history = wx.getStorageSync('xinyu_history') || []
    const item = { id: Date.now(), text, category: this.data.active, time: '刚刚' }
    wx.setStorageSync('xinyu_history', [item, ...history.filter(row => row.text !== text)].slice(0, 30))
  },

  copyText() {
    wx.setClipboardData({ data: this.data.result, success: () => wx.showToast({ title: '已复制心语' }) })
  },

  toggleFavorite() {
    const list = wx.getStorageSync('xinyu_favorites') || []
    const exists = list.some(item => item.text === this.data.result)
    const next = exists
      ? list.filter(item => item.text !== this.data.result)
      : [{ id: Date.now(), text: this.data.result, category: this.data.active }, ...list]
    wx.setStorageSync('xinyu_favorites', next)
    this.setData({ saved: !exists })
    wx.showToast({ title: exists ? '已取消收藏' : '收藏成功', icon: 'none' })
  },

  onShareAppMessage() {
    return { title: `送你一句心语：${this.data.result}`, path: '/pages/index/index' }
  }
})
