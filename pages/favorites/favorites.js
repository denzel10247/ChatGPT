Page({
  data: { favorites: [], history: [], tab: 'favorites' },
  onShow() { this.loadData() },
  loadData() {
    this.setData({
      favorites: wx.getStorageSync('xinyu_favorites') || [],
      history: wx.getStorageSync('xinyu_history') || []
    })
  },
  switchTab(event) { this.setData({ tab: event.currentTarget.dataset.tab }) },
  copy(event) {
    wx.setClipboardData({ data: event.currentTarget.dataset.text, success: () => wx.showToast({ title: '已复制' }) })
  },
  remove(event) {
    const text = event.currentTarget.dataset.text
    const favorites = this.data.favorites.filter(item => item.text !== text)
    wx.setStorageSync('xinyu_favorites', favorites)
    this.setData({ favorites })
  },
  clearHistory() {
    wx.showModal({ title: '清空历史记录？', content: '清空后无法恢复', success: res => {
      if (res.confirm) { wx.removeStorageSync('xinyu_history'); this.setData({ history: [] }) }
    } })
  }
})
