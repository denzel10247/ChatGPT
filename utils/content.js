const content = {
  gentle: [
    '慢一点也没关系，属于你的风景不会错过你。',
    '愿你把今天的小确幸，悄悄装进口袋里。',
    '世界偶尔有些嘈杂，你要记得听见自己的声音。',
    '不必追赶所有的光，你本身就在发亮。'
  ],
  healing: [
    '今天已经很辛苦了，先好好抱抱自己吧。',
    '没有盛开的日子，也是在认真扎根。',
    '允许一切发生，也允许自己暂时不快乐。',
    '晚风会吹散疲惫，明天仍有新的花开。'
  ],
  courage: [
    '别怕走得慢，每一步都算数。',
    '你比想象中勇敢，也比昨天更接近答案。',
    '去做让心跳加速的事，故事会从这一刻开始。',
    '山高路远，但你的脚步自有回响。'
  ],
  love: [
    '想把落日和晚风都寄给你，再附上一句想念。',
    '见到你的那一刻，平常的日子忽然有了名字。',
    '人间很大，我最想停靠的地方是你身旁。',
    '喜欢是藏不住的，连晚风都替我说了出来。'
  ],
  funny: [
    '烦恼先暂停一下，我去给快乐充个电。',
    '生活偶尔为难我，我就先吃点好吃的为难回去。',
    '今天的目标：快乐、可爱，以及准时下班。',
    '好运正在派送，请保持手机畅通和心情美丽。'
  ]
}

function generate(category, keyword, previous) {
  const pool = content[category] || content.gentle
  const available = pool.filter(item => item !== previous)
  const sentence = available[Math.floor(Math.random() * available.length)] || pool[0]
  if (!keyword.trim()) return sentence
  return `写给「${keyword.trim()}」：${sentence}`
}

module.exports = { content, generate }
