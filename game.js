/**
 * 坦克大战 - Tank Battle
 * 使用 HTML5 Canvas 实现的经典坦克大战游戏
 */

// ==================== 常量配置 ====================
const TILE_SIZE = 20;
const COLS = 26;
const ROWS = 26;
const FPS = 60;

const DIRECTION = {
  UP: 0,
  RIGHT: 1,
  DOWN: 2,
  LEFT: 3
};

const TILE = {
  EMPTY: 0,
  BRICK: 1,
  STEEL: 2,
  BASE: 3,
  WATER: 4
};

const COLORS = {
  player: '#00d2ff',
  playerTrack: '#0099cc',
  enemy: '#ff4757',
  enemyTrack: '#cc3344',
  bullet: '#fff',
  brick: '#c0392b',
  brickDark: '#8a291e',
  steel: '#7f8c8d',
  steelDark: '#545c5d',
  water: '#3498db',
  base: '#f1c40f',
  baseDark: '#d4ac0d'
};

// 经典关卡地图 (26x26)
const LEVEL_MAP = [
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0],
  [0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0],
  [0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0],
  [0,0,1,1,0,0,1,1,0,0,1,1,2,2,1,1,0,0,1,1,0,0,1,1,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0],
  [0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [2,2,0,0,1,1,1,1,0,0,2,2,0,0,2,2,0,0,1,1,1,1,0,0,2,2],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0],
  [0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0],
  [0,0,1,1,0,0,1,1,0,0,1,1,2,2,1,1,0,0,1,1,0,0,1,1,0,0],
  [0,0,1,1,0,0,1,1,0,0,1,1,2,2,1,1,0,0,1,1,0,0,1,1,0,0],
  [0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,1,3,3,1,0,0,0,0,0,0,0,0,0,0,0]
];

// ==================== 游戏类 ====================
class Game {
  constructor() {
    this.canvas = document.getElementById('game');
    this.ctx = this.canvas.getContext('2d');
    this.messageEl = document.getElementById('message');
    this.scoreEl = document.getElementById('score');
    this.livesEl = document.getElementById('lives');
    this.levelEl = document.getElementById('level');
    this.enemiesEl = document.getElementById('enemies');

    this.keys = {};
    this.state = 'ready'; // ready, playing, paused, gameover, win
    this.score = 0;
    this.level = 1;
    this.lives = 3;
    this.totalEnemies = 20;
    this.maxActiveEnemies = 4;
    this.enemySpawnTimer = 0;
    this.enemySpawnDelay = 180; // 帧

    this.map = [];
    this.player = null;
    this.enemies = [];
    this.bullets = [];
    this.particles = [];
    this.explosions = [];

    this.bindEvents();
    this.resetGame();
    this.render();
  }

  bindEvents() {
    window.addEventListener('keydown', (e) => {
      this.keys[e.code] = true;
      if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','KeyJ'].includes(e.code)) {
        e.preventDefault();
      }
      if (e.code === 'Space' || e.code === 'KeyJ') {
        if (this.state === 'playing') this.playerShoot();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.code] = false;
    });

    document.getElementById('startBtn').addEventListener('click', () => this.start());
    document.getElementById('pauseBtn').addEventListener('click', () => this.togglePause());
    document.getElementById('restartBtn').addEventListener('click', () => this.resetGame());
  }

  resetGame() {
    this.state = 'ready';
    this.score = 0;
    this.level = 1;
    this.lives = 3;
    this.totalEnemies = 20;
    this.loadMap();
    this.spawnPlayer();
    this.enemies = [];
    this.bullets = [];
    this.particles = [];
    this.explosions = [];
    this.enemySpawnTimer = 0;
    this.updateUI();
    this.hideMessage();
    this.render();
  }

  start() {
    if (this.state === 'ready' || this.state === 'gameover' || this.state === 'win') {
      this.resetGame();
    }
    this.state = 'playing';
    this.hideMessage();
    this.loop();
  }

  togglePause() {
    if (this.state === 'playing') {
      this.state = 'paused';
      this.showMessage('游戏暂停', '点击"开始游戏"继续');
    } else if (this.state === 'paused') {
      this.state = 'playing';
      this.hideMessage();
      this.loop();
    }
  }

  loadMap() {
    this.map = LEVEL_MAP.map(row => [...row]);
  }

  spawnPlayer() {
    this.player = new Tank(8 * TILE_SIZE, 24 * TILE_SIZE, DIRECTION.UP, 'player', this);
  }

  spawnEnemy() {
    const spawnPoints = [0, 12, 24].map(c => c * TILE_SIZE);
    const x = spawnPoints[Math.floor(Math.random() * spawnPoints.length)];
    const y = 0;
    const enemy = new Tank(x, y, DIRECTION.DOWN, 'enemy', this);
    this.enemies.push(enemy);
  }

  playerShoot() {
    if (!this.player || !this.player.alive) return;
    this.player.shoot();
  }

  update() {
    if (this.state !== 'playing') return;

    // 玩家输入
    this.handlePlayerInput();

    // 生成敌人
    this.enemySpawnTimer++;
    if (this.enemySpawnTimer >= this.enemySpawnDelay) {
      this.enemySpawnTimer = 0;
      if (this.enemies.length < this.maxActiveEnemies && this.totalEnemies > 0) {
        this.spawnEnemy();
        this.totalEnemies--;
      }
    }

    // 更新坦克
    if (this.player && this.player.alive) this.player.update();
    this.enemies.forEach(enemy => enemy.update());

    // 更新子弹
    this.bullets.forEach(b => b.update());
    this.bullets = this.bullets.filter(b => b.active);

    // 更新爆炸和粒子
    this.explosions.forEach(e => e.update());
    this.explosions = this.explosions.filter(e => e.active);
    this.particles.forEach(p => p.update());
    this.particles = this.particles.filter(p => p.active);

    // 移除死亡的敌人
    this.enemies = this.enemies.filter(e => e.alive);

    // 检查游戏状态
    this.checkGameStatus();
    this.updateUI();
  }

  handlePlayerInput() {
    if (!this.player || !this.player.alive) return;

    let moved = false;
    if (this.keys['ArrowUp'] || this.keys['KeyW']) {
      this.player.direction = DIRECTION.UP;
      moved = true;
    } else if (this.keys['ArrowDown'] || this.keys['KeyS']) {
      this.player.direction = DIRECTION.DOWN;
      moved = true;
    } else if (this.keys['ArrowLeft'] || this.keys['KeyA']) {
      this.player.direction = DIRECTION.LEFT;
      moved = true;
    } else if (this.keys['ArrowRight'] || this.keys['KeyD']) {
      this.player.direction = DIRECTION.RIGHT;
      moved = true;
    }

    if (moved) {
      this.player.move();
    }
  }

  checkGameStatus() {
    // 检查基地是否被毁
    if (this.map[ROWS - 1][12] !== TILE.BASE && this.map[ROWS - 1][13] !== TILE.BASE) {
      this.gameOver('基地被毁，游戏结束！');
      return;
    }

    // 检查玩家是否死亡且生命耗尽
    if ((!this.player || !this.player.alive) && this.lives <= 0 && this.enemies.length > 0) {
      this.gameOver('生命耗尽，游戏结束！');
      return;
    }

    // 检查胜利
    if (this.totalEnemies <= 0 && this.enemies.length === 0) {
      this.win();
    }
  }

  gameOver(reason) {
    this.state = 'gameover';
    this.showMessage('游戏结束', reason + '\n最终得分: ' + this.score);
  }

  win() {
    this.state = 'win';
    this.showMessage('恭喜通关！', '最终得分: ' + this.score);
  }

  showMessage(title, subtitle) {
    this.messageEl.innerHTML = `<div>${title}</div><div style="font-size:1rem;color:#aaa;margin-top:10px;">${subtitle || ''}</div>`;
    this.messageEl.classList.remove('hidden');
  }

  hideMessage() {
    this.messageEl.classList.add('hidden');
  }

  updateUI() {
    this.scoreEl.textContent = this.score;
    this.livesEl.textContent = this.lives;
    this.levelEl.textContent = this.level;
    this.enemiesEl.textContent = this.totalEnemies + this.enemies.length;
  }

  render() {
    // 清空画布
    this.ctx.fillStyle = '#000';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // 绘制地图
    this.drawMap();

    // 绘制坦克
    if (this.player && this.player.alive) this.player.draw(this.ctx);
    this.enemies.forEach(enemy => enemy.draw(this.ctx));

    // 绘制子弹
    this.bullets.forEach(b => b.draw(this.ctx));

    // 绘制爆炸和粒子
    this.explosions.forEach(e => e.draw(this.ctx));
    this.particles.forEach(p => p.draw(this.ctx));
  }

  drawMap() {
    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        const tile = this.map[row][col];
        const x = col * TILE_SIZE;
        const y = row * TILE_SIZE;

        switch (tile) {
          case TILE.BRICK:
            this.drawBrick(x, y);
            break;
          case TILE.STEEL:
            this.drawSteel(x, y);
            break;
          case TILE.BASE:
            this.drawBase(x, y);
            break;
          case TILE.WATER:
            this.drawWater(x, y);
            break;
        }
      }
    }
  }

  drawBrick(x, y) {
    this.ctx.fillStyle = COLORS.brick;
    this.ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
    this.ctx.fillStyle = COLORS.brickDark;
    this.ctx.fillRect(x + 2, y + 2, TILE_SIZE - 4, 4);
    this.ctx.fillRect(x + 2, y + 10, TILE_SIZE - 4, 4);
    this.ctx.strokeStyle = '#5a1a12';
    this.ctx.strokeRect(x, y, TILE_SIZE, TILE_SIZE);
  }

  drawSteel(x, y) {
    this.ctx.fillStyle = COLORS.steel;
    this.ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
    this.ctx.fillStyle = COLORS.steelDark;
    this.ctx.fillRect(x + 4, y + 4, TILE_SIZE - 8, TILE_SIZE - 8);
    this.ctx.strokeStyle = '#333';
    this.ctx.strokeRect(x, y, TILE_SIZE, TILE_SIZE);
  }

  drawBase(x, y) {
    this.ctx.fillStyle = COLORS.base;
    this.ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
    this.ctx.fillStyle = COLORS.baseDark;
    this.ctx.beginPath();
    this.ctx.moveTo(x + TILE_SIZE/2, y + 4);
    this.ctx.lineTo(x + TILE_SIZE - 4, y + TILE_SIZE - 4);
    this.ctx.lineTo(x + 4, y + TILE_SIZE - 4);
    this.ctx.closePath();
    this.ctx.fill();
    this.ctx.strokeStyle = '#fff';
    this.ctx.strokeRect(x + 2, y + 2, TILE_SIZE - 4, TILE_SIZE - 4);
  }

  drawWater(x, y) {
    this.ctx.fillStyle = COLORS.water;
    this.ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
    this.ctx.fillStyle = '#2980b9';
    this.ctx.fillRect(x + 4, y + 8, TILE_SIZE - 8, 4);
  }

  loop() {
    if (this.state !== 'playing') return;
    this.update();
    this.render();
    requestAnimationFrame(() => this.loop());
  }
}

// ==================== 坦克类 ====================
class Tank {
  constructor(x, y, direction, type, game) {
    this.x = x;
    this.y = y;
    this.width = TILE_SIZE * 2 - 4;
    this.height = TILE_SIZE * 2 - 4;
    this.direction = direction;
    this.type = type; // 'player' 或 'enemy'
    this.game = game;
    this.alive = true;
    this.speed = type === 'player' ? 2 : 1;
    this.cooldown = 0;
    this.maxCooldown = type === 'player' ? 20 : 60;
    this.aiTimer = 0;
    this.aiChangeDirTime = 40;
    this.color = type === 'player' ? COLORS.player : COLORS.enemy;
    this.trackColor = type === 'player' ? COLORS.playerTrack : COLORS.enemyTrack;
  }

  update() {
    if (this.cooldown > 0) this.cooldown--;

    if (this.type === 'enemy') {
      this.aiUpdate();
    }
  }

  aiUpdate() {
    this.aiTimer++;

    // 随机转向
    if (this.aiTimer >= this.aiChangeDirTime || !this.canMove(this.direction)) {
      this.aiTimer = 0;
      this.aiChangeDirTime = 30 + Math.floor(Math.random() * 60);
      const dirs = [DIRECTION.UP, DIRECTION.RIGHT, DIRECTION.DOWN, DIRECTION.LEFT];
      // 优先选择能走的方向
      const validDirs = dirs.filter(d => this.canMove(d));
      if (validDirs.length > 0) {
        this.direction = validDirs[Math.floor(Math.random() * validDirs.length)];
      } else {
        this.direction = dirs[Math.floor(Math.random() * dirs.length)];
      }
    }

    // 移动
    this.move();

    // 随机射击，如果对准玩家则提高射击概率
    let shootChance = 0.015;
    if (this.alignedWithPlayer()) shootChance = 0.06;
    if (Math.random() < shootChance) {
      this.shoot();
    }
  }

  alignedWithPlayer() {
    if (!this.game.player || !this.game.player.alive) return false;
    const p = this.game.player;
    const centerX = this.x + this.width / 2;
    const centerY = this.y + this.height / 2;
    const pCenterX = p.x + p.width / 2;
    const pCenterY = p.y + p.height / 2;

    const tolerance = TILE_SIZE;
    if (this.direction === DIRECTION.UP || this.direction === DIRECTION.DOWN) {
      return Math.abs(centerX - pCenterX) < tolerance;
    } else {
      return Math.abs(centerY - pCenterY) < tolerance;
    }
  }

  move() {
    if (!this.canMove(this.direction)) return;

    switch (this.direction) {
      case DIRECTION.UP:
        this.y -= this.speed;
        break;
      case DIRECTION.DOWN:
        this.y += this.speed;
        break;
      case DIRECTION.LEFT:
        this.x -= this.speed;
        break;
      case DIRECTION.RIGHT:
        this.x += this.speed;
        break;
    }

    // 边界限制
    this.x = Math.max(0, Math.min(this.x, COLS * TILE_SIZE - this.width));
    this.y = Math.max(0, Math.min(this.y, ROWS * TILE_SIZE - this.height));
  }

  canMove(direction) {
    let nx = this.x;
    let ny = this.y;
    const step = this.speed;

    switch (direction) {
      case DIRECTION.UP: ny -= step; break;
      case DIRECTION.DOWN: ny += step; break;
      case DIRECTION.LEFT: nx -= step; break;
      case DIRECTION.RIGHT: nx += step; break;
    }

    // 边界检查
    if (nx < 0 || ny < 0 || nx + this.width > COLS * TILE_SIZE || ny + this.height > ROWS * TILE_SIZE) {
      return false;
    }

    // 地图碰撞
    if (this.checkWallCollision(nx, ny)) {
      return false;
    }

    // 坦克间碰撞
    if (this.type === 'player') {
      for (const enemy of this.game.enemies) {
        if (this.collidesWith(nx, ny, enemy)) return false;
      }
    } else {
      if (this.game.player && this.game.player.alive && this.collidesWith(nx, ny, this.game.player)) return false;
      for (const enemy of this.game.enemies) {
        if (enemy !== this && this.collidesWith(nx, ny, enemy)) return false;
      }
    }

    return true;
  }

  checkWallCollision(nx, ny) {
    const points = [
      { x: nx, y: ny },
      { x: nx + this.width - 1, y: ny },
      { x: nx, y: ny + this.height - 1 },
      { x: nx + this.width - 1, y: ny + this.height - 1 }
    ];

    for (const p of points) {
      const col = Math.floor(p.x / TILE_SIZE);
      const row = Math.floor(p.y / TILE_SIZE);
      if (row < 0 || row >= ROWS || col < 0 || col >= COLS) continue;
      const tile = this.game.map[row][col];
      if (tile === TILE.BRICK || tile === TILE.STEEL || tile === TILE.BASE || tile === TILE.WATER) {
        return true;
      }
    }
    return false;
  }

  collidesWith(nx, ny, other) {
    return nx < other.x + other.width &&
           nx + this.width > other.x &&
           ny < other.y + other.height &&
           ny + this.height > other.y;
  }

  shoot() {
    if (this.cooldown > 0) return;
    this.cooldown = this.maxCooldown;

    const cx = this.x + this.width / 2;
    const cy = this.y + this.height / 2;
    let bx = cx, by = cy;
    const offset = this.width / 2 + 4;

    switch (this.direction) {
      case DIRECTION.UP: by -= offset; break;
      case DIRECTION.DOWN: by += offset; break;
      case DIRECTION.LEFT: bx -= offset; break;
      case DIRECTION.RIGHT: bx += offset; break;
    }

    this.game.bullets.push(new Bullet(bx, by, this.direction, this.type, this.game));
  }

  hit() {
    if (this.type === 'player') {
      this.game.lives--;
      this.game.explosions.push(new Explosion(this.x + this.width/2, this.y + this.height/2));
      if (this.game.lives > 0) {
        this.game.spawnPlayer();
      } else {
        this.alive = false;
      }
    } else {
      this.alive = false;
      this.game.score += 100;
      this.game.explosions.push(new Explosion(this.x + this.width/2, this.y + this.height/2));
    }
  }

  draw(ctx) {
    const x = this.x;
    const y = this.y;
    const w = this.width;
    const h = this.height;

    ctx.save();
    ctx.translate(x + w/2, y + h/2);
    ctx.rotate(this.direction * Math.PI / 2);
    ctx.translate(-w/2, -h/2);

    // 履带
    ctx.fillStyle = this.trackColor;
    ctx.fillRect(0, 0, 6, h);
    ctx.fillRect(w - 6, 0, 6, h);

    // 车身
    ctx.fillStyle = this.color;
    ctx.fillRect(8, 4, w - 16, h - 8);

    // 炮塔
    ctx.fillStyle = this.color;
    ctx.fillRect(w/2 - 6, h/2 - 6, 12, 12);

    // 炮管
    ctx.fillStyle = '#fff';
    ctx.fillRect(w/2 - 2, 0, 4, h/2 - 6);

    ctx.restore();
  }
}

// ==================== 子弹类 ====================
class Bullet {
  constructor(x, y, direction, owner, game) {
    this.x = x;
    this.y = y;
    this.direction = direction;
    this.owner = owner; // 'player' 或 'enemy'
    this.game = game;
    this.speed = 5;
    this.active = true;
    this.radius = 2;
  }

  update() {
    switch (this.direction) {
      case DIRECTION.UP: this.y -= this.speed; break;
      case DIRECTION.DOWN: this.y += this.speed; break;
      case DIRECTION.LEFT: this.x -= this.speed; break;
      case DIRECTION.RIGHT: this.x += this.speed; break;
    }

    // 边界检查
    if (this.x < 0 || this.y < 0 || this.x > COLS * TILE_SIZE || this.y > ROWS * TILE_SIZE) {
      this.active = false;
      return;
    }

    this.checkCollisions();
  }

  checkCollisions() {
    const col = Math.floor(this.x / TILE_SIZE);
    const row = Math.floor(this.y / TILE_SIZE);

    if (row >= 0 && row < ROWS && col >= 0 && col < COLS) {
      const tile = this.game.map[row][col];
      if (tile === TILE.BRICK) {
        this.game.map[row][col] = TILE.EMPTY;
        this.active = false;
        this.createParticles(col * TILE_SIZE + TILE_SIZE/2, row * TILE_SIZE + TILE_SIZE/2, COLORS.brick);
        return;
      } else if (tile === TILE.STEEL) {
        this.active = false;
        this.createParticles(col * TILE_SIZE + TILE_SIZE/2, row * TILE_SIZE + TILE_SIZE/2, COLORS.steel, 3);
        return;
      } else if (tile === TILE.BASE) {
        this.game.map[row][col] = TILE.EMPTY;
        this.active = false;
        this.game.explosions.push(new Explosion(col * TILE_SIZE + TILE_SIZE/2, row * TILE_SIZE + TILE_SIZE/2, 40));
        return;
      }
    }

    // 子弹与坦克
    if (this.owner === 'player') {
      for (const enemy of this.game.enemies) {
        if (this.hitTank(enemy)) {
          enemy.hit();
          this.active = false;
          return;
        }
      }
    } else {
      if (this.game.player && this.game.player.alive && this.hitTank(this.game.player)) {
        this.game.player.hit();
        this.active = false;
        return;
      }
    }

    // 子弹互碰
    for (const other of this.game.bullets) {
      if (other !== this && other.active) {
        const dx = this.x - other.x;
        const dy = this.y - other.y;
        if (Math.sqrt(dx*dx + dy*dy) < this.radius * 3) {
          this.active = false;
          other.active = false;
          this.createParticles(this.x, this.y, '#fff', 4);
          return;
        }
      }
    }
  }

  hitTank(tank) {
    return this.x >= tank.x && this.x <= tank.x + tank.width &&
           this.y >= tank.y && this.y <= tank.y + tank.height;
  }

  createParticles(x, y, color, count = 8) {
    for (let i = 0; i < count; i++) {
      this.game.particles.push(new Particle(x, y, color));
    }
  }

  draw(ctx) {
    ctx.fillStyle = COLORS.bullet;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

// ==================== 爆炸效果 ====================
class Explosion {
  constructor(x, y, maxRadius = 30) {
    this.x = x;
    this.y = y;
    this.radius = 4;
    this.maxRadius = maxRadius;
    this.active = true;
    this.life = 20;
  }

  update() {
    this.life--;
    this.radius += (this.maxRadius - this.radius) * 0.15;
    if (this.life <= 0) this.active = false;
  }

  draw(ctx) {
    const alpha = this.life / 20;
    ctx.fillStyle = `rgba(255, 100, 0, ${alpha})`;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = `rgba(255, 200, 0, ${alpha * 0.7})`;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius * 0.6, 0, Math.PI * 2);
    ctx.fill();
  }
}

// ==================== 粒子效果 ====================
class Particle {
  constructor(x, y, color) {
    this.x = x;
    this.y = y;
    this.color = color;
    const angle = Math.random() * Math.PI * 2;
    const speed = 1 + Math.random() * 3;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.life = 20 + Math.floor(Math.random() * 20);
    this.active = true;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vx *= 0.95;
    this.vy *= 0.95;
    this.life--;
    if (this.life <= 0) this.active = false;
  }

  draw(ctx) {
    const alpha = this.life / 40;
    ctx.fillStyle = this.color.replace(')', `, ${alpha})`).replace('rgb', 'rgba').replace('#', '');
    // 处理十六进制颜色
    let color = this.color;
    if (color.startsWith('#')) {
      const r = parseInt(color.slice(1, 3), 16);
      const g = parseInt(color.slice(3, 5), 16);
      const b = parseInt(color.slice(5, 7), 16);
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
    ctx.fillRect(this.x - 2, this.y - 2, 4, 4);
  }
}

// ==================== 启动游戏 ====================
window.addEventListener('DOMContentLoaded', () => {
  new Game();
});
