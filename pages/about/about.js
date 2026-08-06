Page({
  copyFeedback() { wx.setClipboardData({ data: 'xinyu-feedback', success: () => wx.showToast({ title: '联系方式已复制' }) }) },
  onShareAppMessage() { return { title: '心语｜送给此刻的你', path: '/pages/index/index' } }
})
