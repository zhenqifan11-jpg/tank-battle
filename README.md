# 坦克大战 (Tank Battle)

一个使用 HTML5 Canvas + JavaScript 实现的经典坦克大战游戏，可直接在浏览器中运行。

## 🎮 在线试玩

直接用浏览器打开 `index.html` 即可开始游戏。

## 🕹️ 操作说明

| 按键 | 功能 |
|------|------|
| `W` / `↑` | 向上移动 |
| `S` / `↓` | 向下移动 |
| `A` / `←` | 向左移动 |
| `D` / `→` | 向右移动 |
| `空格` / `J` | 射击 |

## ✨ 游戏特性

- 🎯 经典 26×26 地图，砖墙、钢墙、基地等元素
- 🤖 敌方坦克 AI，会自动巡逻、转向和射击
- 💥 子弹碰撞、墙壁破坏、爆炸粒子效果
- ❤️ 玩家生命系统，基地被毁或生命耗尽则游戏结束
- 🏆 计分系统，消灭敌方坦克获得分数

## 📁 文件结构

```
tank-battle/
├── index.html    # 游戏页面
├── style.css     # 样式文件
├── game.js       # 游戏核心逻辑
├── README.md     # 项目说明
└── .gitignore    # Git 忽略配置
```

## 🚀 本地运行

```bash
git clone https://github.com/YOUR_USERNAME/tank-battle.git
cd tank-battle
# 直接用浏览器打开 index.html
```

或者使用本地服务器：

```bash
python -m http.server 8000
# 然后访问 http://localhost:8000
```

## 📜 许可证

MIT License
