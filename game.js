/**
 * Ezreal Skillshot Aim Trainer - game.js
 * High-performance 2D Canvas game logic with custom sound synthesis,
 * champion controls, and reactive dodge AI.
 */

// --- AUDIO SYNTHESIZER (Web Audio API) ---
class SoundSynth {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playQ() {
    if (!this.enabled || !this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(300, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(800, this.ctx.currentTime + 0.15);

    gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.15);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.15);
  }

  playW() {
    if (!this.enabled || !this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.type = 'sine';
    osc.frequency.setValueAtTime(500, this.ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(1000, this.ctx.currentTime + 0.25);

    gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.25);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.25);
  }

  playE() {
    if (!this.enabled || !this.ctx) return;
    // Blink sound
    const osc1 = this.ctx.createOscillator();
    const gain1 = this.ctx.createGain();
    osc1.connect(gain1);
    gain1.connect(this.ctx.destination);
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(800, this.ctx.currentTime);
    osc1.frequency.exponentialRampToValueAtTime(100, this.ctx.currentTime + 0.15);
    gain1.gain.setValueAtTime(0.12, this.ctx.currentTime);
    gain1.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.15);

    osc1.start();
    osc1.stop(this.ctx.currentTime + 0.15);

    // Homing bolt sound (delay slightly)
    setTimeout(() => {
      if (!this.ctx) return;
      const osc2 = this.ctx.createOscillator();
      const gain2 = this.ctx.createGain();
      osc2.connect(gain2);
      gain2.connect(this.ctx.destination);
      osc2.type = 'sawtooth';
      osc2.frequency.setValueAtTime(600, this.ctx.currentTime);
      osc2.frequency.exponentialRampToValueAtTime(1200, this.ctx.currentTime + 0.12);
      gain2.gain.setValueAtTime(0.04, this.ctx.currentTime);
      gain2.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.12);
      osc2.start();
      osc2.stop(this.ctx.currentTime + 0.12);
    }, 80);
  }

  playRCharge() {
    if (!this.enabled || !this.ctx) return null;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.type = 'sine';
    osc.frequency.setValueAtTime(150, this.ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(800, this.ctx.currentTime + 1.0);

    gain.gain.setValueAtTime(0.01, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.15, this.ctx.currentTime + 0.95);
    gain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 1.0);

    osc.start();
    osc.stop(this.ctx.currentTime + 1.0);
    return osc;
  }

  playRBlast() {
    if (!this.enabled || !this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(300, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(50, this.ctx.currentTime + 0.5);

    gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.5);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.5);
  }

  playHit() {
    if (!this.enabled || !this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(250, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(80, this.ctx.currentTime + 0.1);

    gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.1);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.1);
  }

  playWPop() {
    if (!this.enabled || !this.ctx) return;
    // Exploding bass drop
    const osc1 = this.ctx.createOscillator();
    const gain1 = this.ctx.createGain();
    osc1.connect(gain1);
    gain1.connect(this.ctx.destination);
    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(200, this.ctx.currentTime);
    osc1.frequency.exponentialRampToValueAtTime(40, this.ctx.currentTime + 0.4);
    gain1.gain.setValueAtTime(0.2, this.ctx.currentTime);
    gain1.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.4);
    osc1.start();
    osc1.stop(this.ctx.currentTime + 0.4);

    // High sparkling noise
    const osc2 = this.ctx.createOscillator();
    const gain2 = this.ctx.createGain();
    osc2.connect(gain2);
    gain2.connect(this.ctx.destination);
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(1500, this.ctx.currentTime);
    osc2.frequency.exponentialRampToValueAtTime(2000, this.ctx.currentTime + 0.25);
    gain2.gain.setValueAtTime(0.1, this.ctx.currentTime);
    gain2.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.25);
    osc2.start();
    osc2.stop(this.ctx.currentTime + 0.25);
  }

  playStreak() {
    if (!this.enabled || !this.ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
        gain.gain.setValueAtTime(0.06, this.ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.2);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.2);
      }, idx * 100);
    });
  }
}

const synth = new SoundSynth();

// --- GAME CONFIG & STATE ---
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const STATE_MENU = 'menu';
const STATE_PLAYING = 'playing';
const STATE_GAMEOVER = 'gameover';

let gameState = STATE_MENU;
let gameMode = 'endless'; // endless, timeattack, combo
let difficulty = 'medium'; // easy, medium, hard, challenger
let spawnMinionsOption = true;
let totalTimeLeft = 60; // used for timeattack
let gameTimerInterval = null;

// Game Metrics
let score = 0;
let shotsFired = 0;
let shotsHit = 0;
let currentStreak = 0;
let maxStreak = 0;
let wPopsCount = 0;
let lastComboScoreTime = 0;

// Mouse coordinates
let mouseX = 0;
let mouseY = 0;

// Particles array
let particles = [];
// Floating texts
let floatingTexts = [];

// Screen Shake
let shakeIntensity = 0;
let shakeDecay = 0.9;

// --- CLASS DEFINITIONS ---

class Particle {
  constructor(x, y, vx, vy, color, size, life, decay = 0.95, style = 'circle') {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.color = color;
    this.size = size;
    this.maxSize = size;
    this.life = life; // 0 to 1
    this.decay = decay;
    this.style = style; // circle, line
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.life -= (1 - this.decay);
    this.size = this.maxSize * this.life;
  }

  draw(c) {
    if (this.life <= 0) return;
    c.save();
    c.globalAlpha = this.life;
    c.fillStyle = this.color;
    c.shadowBlur = this.style === 'circle' ? 10 : 0;
    c.shadowColor = this.color;

    if (this.style === 'circle') {
      c.beginPath();
      c.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      c.fill();
    } else if (this.style === 'line') {
      c.strokeStyle = this.color;
      c.lineWidth = this.size;
      c.beginPath();
      c.moveTo(this.x, this.y);
      c.lineTo(this.x - this.vx * 2, this.y - this.vy * 2);
      c.stroke();
    }
    c.restore();
  }
}

class FloatingText {
  constructor(x, y, text, color, fontSize = '18px', bold = true, duration = 1.0) {
    this.x = x;
    this.y = y;
    this.text = text;
    this.color = color;
    this.fontSize = fontSize;
    this.bold = bold;
    this.life = 1.0;
    this.vy = -1.5;
    this.decay = 1 / (duration * 60);
  }

  update() {
    this.y += this.vy;
    this.life -= this.decay;
  }

  draw(c) {
    if (this.life <= 0) return;
    c.save();
    c.globalAlpha = this.life;
    c.fillStyle = this.color;
    c.font = `${this.bold ? 'bold' : ''} ${this.fontSize} ${getComputedStyle(document.body).getPropertyValue('--font-content') || 'sans-serif'}`;
    c.textAlign = 'center';
    c.shadowColor = 'rgba(0,0,0,0.8)';
    c.shadowBlur = 4;
    c.fillText(this.text, this.x, this.y);
    c.restore();
  }
}

// EZREAL (CHAMPION) DEFINITION
const ezreal = {
  x: 200,
  y: 288,
  targetX: 200,
  targetY: 288,
  radius: 20,
  speed: 7.0,
  attackRange: 550,
  baseAttackSpeed: 0.625,
  passiveStacks: 0,
  passiveTimer: 0, // seconds left
  maxHp: 500,
  hp: 500,
  maxMp: 375,
  mp: 375,
  mpRegen: 0.15, // per frame (approx 9 per sec)

  level: 1,
  exp: 0,
  maxExp: 50,
  skillPoints: 0,

  abilities: {
    q: {
      level: 1,
      maxLevel: 5,
      baseCd: 3000,
      baseDmg: 85,
      currCd: 0,
      cost: 28,
      range: 850,
      speed: 20,
      width: 8,
      color: '#00d2ff'
    },
    w: {
      level: 1,
      maxLevel: 5,
      baseCd: 6000,
      baseDmg: 150,
      currCd: 0,
      cost: 50,
      range: 750,
      speed: 15,
      width: 14,
      color: '#f39c12'
    },
    e: {
      level: 1,
      maxLevel: 5,
      baseCd: 12000,
      baseDmg: 80,
      currCd: 0,
      cost: 90,
      range: 400,
      speed: 999, // instant
      boltRange: 600,
      color: '#9b59b6'
    },
    r: {
      level: 0,
      maxLevel: 3,
      baseCd: 30000,
      baseDmg: 350,
      currCd: 0,
      cost: 100,
      range: 9999,
      speed: 18,
      width: 45,
      color: '#f1c40f',
      charging: false,
      chargeProgress: 0,
      chargeTargetX: 0,
      chargeTargetY: 0
    },
    aa: {
      cooldown: 0,
      delay: 0
    }
  },

  getQCd() { return this.abilities.q.baseCd - (this.abilities.q.level - 1) * 300; },
  getQDmg() { return this.abilities.q.baseDmg + (this.abilities.q.level - 1) * 25; },
  getWCd() { return this.abilities.w.baseCd - (this.abilities.w.level - 1) * 500; },
  getWDmg() { return this.abilities.w.baseDmg + (this.abilities.w.level - 1) * 40; },
  getECd() { return this.abilities.e.baseCd - (this.abilities.e.level - 1) * 1000; },
  getEDmg() { return this.abilities.e.baseDmg + (this.abilities.e.level - 1) * 25; },
  getRCd() { return this.abilities.r.level === 0 ? 999999 : this.abilities.r.baseCd - (this.abilities.r.level - 1) * 3000; },
  getRDmg() { return this.abilities.r.level === 0 ? 0 : this.abilities.r.baseDmg + (this.abilities.r.level - 1) * 100; },

  update() {
    // Regenerate Mana
    if (this.mp < this.maxMp) {
      this.mp = Math.min(this.maxMp, this.mp + this.mpRegen);
    }

    // Passive stack decay
    if (this.passiveTimer > 0) {
      this.passiveTimer -= 1 / 60;
      if (this.passiveTimer <= 0) {
        this.passiveStacks = 0;
      }
    }

    // Cooldown ticks
    const dt = 1000 / 60; // ms per frame
    if (this.abilities.q.currCd > 0) this.abilities.q.currCd = Math.max(0, this.abilities.q.currCd - dt);
    if (this.abilities.w.currCd > 0) this.abilities.w.currCd = Math.max(0, this.abilities.w.currCd - dt);
    if (this.abilities.e.currCd > 0) this.abilities.e.currCd = Math.max(0, this.abilities.e.currCd - dt);
    if (this.abilities.r.currCd > 0) this.abilities.r.currCd = Math.max(0, this.abilities.r.currCd - dt);
    if (this.abilities.aa.cooldown > 0) this.abilities.aa.cooldown = Math.max(0, this.abilities.aa.cooldown - dt);

    // If R is charging, do not move
    if (this.abilities.r.charging) {
      this.abilities.r.chargeProgress += 1 / 60;
      if (this.abilities.r.chargeProgress >= 1.0) {
        // Shoot R!
        this.fireR();
      }
      return;
    }

    // Movement (Move towards targetX, targetY)
    const dx = this.targetX - this.x;
    const dy = this.targetY - this.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist > this.speed) {
      const angle = Math.atan2(dy, dx);
      this.x += Math.cos(angle) * this.speed;
      this.y += Math.sin(angle) * this.speed;
      
      // Spawn tiny dust particles occasionally
      if (Math.random() < 0.15) {
        particles.push(new Particle(
          this.x - Math.cos(angle) * this.radius,
          this.y - Math.sin(angle) * this.radius,
          (Math.random() - 0.5) * 0.5,
          (Math.random() - 0.5) * 0.5,
          'rgba(200, 170, 110, 0.25)',
          2,
          0.8
        ));
      }
    } else {
      this.x = this.targetX;
      this.y = this.targetY;
    }
  },

  draw(c) {
    c.save();
    
    // Draw movement path/destination marker if moving
    const dx = this.targetX - this.x;
    const dy = this.targetY - this.y;
    if (Math.sqrt(dx * dx + dy * dy) > 5) {
      c.strokeStyle = 'rgba(0, 210, 255, 0.25)';
      c.setLineDash([5, 5]);
      c.beginPath();
      c.moveTo(this.x, this.y);
      c.lineTo(this.targetX, this.targetY);
      c.stroke();
      
      // Destination X marker
      c.strokeStyle = 'rgba(0, 210, 255, 0.6)';
      c.setLineDash([]);
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(this.targetX - 6, this.targetY - 6);
      c.lineTo(this.targetX + 6, this.targetY + 6);
      c.moveTo(this.targetX + 6, this.targetY - 6);
      c.lineTo(this.targetX - 6, this.targetY + 6);
      c.stroke();
    }

    // Champion body outer glow
    c.shadowBlur = 15;
    c.shadowColor = 'rgba(0, 210, 255, 0.8)';
    
    // Body circle
    c.fillStyle = '#0f1d3a';
    c.strokeStyle = '#00d2ff';
    c.lineWidth = 3;
    c.beginPath();
    c.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    // Inner details (golden gloves/core)
    c.shadowBlur = 0;
    c.fillStyle = '#f1c40f';
    c.beginPath();
    c.arc(this.x, this.y, 8, 0, Math.PI * 2);
    c.fill();

    // Facing direction indicator (towards cursor)
    const faceAngle = Math.atan2(mouseY - this.y, mouseX - this.x);
    c.strokeStyle = '#fff';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(this.x + Math.cos(faceAngle) * 5, this.y + Math.sin(faceAngle) * 5);
    c.lineTo(this.x + Math.cos(faceAngle) * this.radius, this.y + Math.sin(faceAngle) * this.radius);
    c.stroke();

    c.restore();
  },

  getAttackSpeed() {
    // 10% AS per stack, up to 50%
    return this.baseAttackSpeed * (1 + this.passiveStacks * 0.1);
  },

  addPassiveStack() {
    this.passiveStacks = Math.min(5, this.passiveStacks + 1);
    this.passiveTimer = 6.0; // resets duration to 6s
    
    // Trigger flash indicator
    const pIndicator = document.getElementById('passive-indicator').querySelector('.passive-icon');
    pIndicator.classList.add('active');
    setTimeout(() => pIndicator.classList.remove('active'), 200);
  },

  triggerQ(tx, ty) {
    if (this.abilities.q.currCd > 0 || this.mp < this.abilities.q.cost || this.abilities.r.charging) return;
    this.mp -= this.abilities.q.cost;
    this.abilities.q.currCd = this.getQCd();
    synth.playQ();
    shotsFired++;

    const angle = Math.atan2(ty - this.y, tx - this.x);
    projectiles.push(new Projectile(
      this.x, this.y,
      Math.cos(angle) * this.abilities.q.speed,
      Math.sin(angle) * this.abilities.q.speed,
      this.abilities.q.range,
      this.abilities.q.width,
      this.abilities.q.color,
      'Q'
    ));
  },

  triggerW(tx, ty) {
    if (this.abilities.w.currCd > 0 || this.mp < this.abilities.w.cost || this.abilities.r.charging) return;
    this.mp -= this.abilities.w.cost;
    this.abilities.w.currCd = this.getWCd();
    synth.playW();
    shotsFired++;

    const angle = Math.atan2(ty - this.y, tx - this.x);
    projectiles.push(new Projectile(
      this.x, this.y,
      Math.cos(angle) * this.abilities.w.speed,
      Math.sin(angle) * this.abilities.w.speed,
      this.abilities.w.range,
      this.abilities.w.width,
      this.abilities.w.color,
      'W'
    ));
  },

  triggerE(tx, ty) {
    if (this.abilities.e.currCd > 0 || this.mp < this.abilities.e.cost || this.abilities.r.charging) return;
    this.mp -= this.abilities.e.cost;
    this.abilities.e.currCd = this.getECd();
    shotsFired++;

    // Calculate jump vector
    let dx = tx - this.x;
    let dy = ty - this.y;
    let dist = Math.sqrt(dx * dx + dy * dy);
    
    if (dist > this.abilities.e.range) {
      const angle = Math.atan2(dy, dx);
      dx = Math.cos(angle) * this.abilities.e.range;
      dy = Math.sin(angle) * this.abilities.e.range;
    }

    const startX = this.x;
    const startY = this.y;

    // Teleport
    this.x += dx;
    this.y += dy;
    this.targetX = this.x;
    this.targetY = this.y;

    synth.playE();

    // Flash particles at start and end
    for (let i = 0; i < 20; i++) {
      particles.push(new Particle(
        startX, startY,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8,
        'rgba(155, 89, 182, 0.8)',
        4, 0.8, 0.94
      ));
      particles.push(new Particle(
        this.x, this.y,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8,
        'rgba(155, 89, 182, 0.8)',
        4, 0.8, 0.94
      ));
    }

    // Fire auto-homing bolt to nearest target
    setTimeout(() => {
      let nearest = null;
      let minDist = this.abilities.e.boltRange;

      // Check champions (prioritize W-marked)
      enemies.forEach(e => {
        const d = Math.hypot(e.x - this.x, e.y - this.y);
        if (d < minDist) {
          if (e.wMarkTimer > 0) {
            // Priority target
            nearest = e;
            minDist = d - 10000; // Force choice
          } else if (!nearest || nearest.wMarkTimer <= 0) {
            nearest = e;
            minDist = d;
          }
        }
      });

      // If no champion, check minions
      if (!nearest) {
        minions.forEach(m => {
          const d = Math.hypot(m.x - this.x, m.y - this.y);
          if (d < minDist) {
            nearest = m;
            minDist = d;
          }
        });
      }

      if (nearest) {
        projectiles.push(new HomingProjectile(
          this.x, this.y,
          nearest,
          14, // speed
          8, // width
          this.abilities.e.color,
          'E'
        ));
      }
    }, 50);
  },

  triggerR(tx, ty) {
    if (this.abilities.r.level === 0 || this.abilities.r.currCd > 0 || this.mp < this.abilities.r.cost || this.abilities.r.charging) return;
    
    // Stop movement and begin channeling
    this.abilities.r.charging = true;
    this.abilities.r.chargeProgress = 0;
    this.abilities.r.chargeTargetX = tx;
    this.abilities.r.chargeTargetY = ty;
    this.targetX = this.x;
    this.targetY = this.y;

    // Show cast bar UI
    const castBar = document.getElementById('cast-bar-container');
    castBar.classList.remove('hidden');

    synth.playRCharge();
  },

  fireR() {
    this.abilities.r.charging = false;
    this.mp -= this.abilities.r.cost;
    this.abilities.r.currCd = this.getRCd();
    shotsFired++;

    // Hide cast bar UI
    document.getElementById('cast-bar-container').classList.add('hidden');

    synth.playRBlast();
    shakeIntensity = 10;

    const angle = Math.atan2(this.abilities.r.chargeTargetY - this.y, this.abilities.r.chargeTargetX - this.x);
    projectiles.push(new Projectile(
      this.x, this.y,
      Math.cos(angle) * this.abilities.r.speed,
      Math.sin(angle) * this.abilities.r.speed,
      this.abilities.r.range,
      this.abilities.r.width,
      this.abilities.r.color,
      'R'
    ));

    // Heavy particles blast backward
    const oppositeAngle = angle + Math.PI;
    for (let i = 0; i < 25; i++) {
      particles.push(new Particle(
        this.x, this.y,
        Math.cos(oppositeAngle + (Math.random() - 0.5) * 0.8) * (Math.random() * 8 + 4),
        Math.sin(oppositeAngle + (Math.random() - 0.5) * 0.8) * (Math.random() * 8 + 4),
        '#f1c40f',
        5, 0.85, 0.95
      ));
    }
  },

  triggerAA(target) {
    if (this.abilities.aa.cooldown > 0) return;
    
    // AA Cooldown based on Attack Speed
    const cdMs = 1000 / this.getAttackSpeed();
    this.abilities.aa.cooldown = cdMs;

    // Spawn linear projectile towards target
    const angle = Math.atan2(target.y - this.y, target.x - this.x);
    projectiles.push(new Projectile(
      this.x, this.y,
      Math.cos(angle) * 16, // Speed
      Math.sin(angle) * 16,
      this.attackRange,
      6,
      '#ffffaa',
      'AA'
    ));

    // Attack click synth
    if (synth.enabled && synth.ctx) {
      const osc = synth.ctx.createOscillator();
      const gain = synth.ctx.createGain();
      osc.connect(gain);
      gain.connect(synth.ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, synth.ctx.currentTime);
      gain.gain.setValueAtTime(0.03, synth.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.001, synth.ctx.currentTime + 0.1);
      osc.start();
      osc.stop(synth.ctx.currentTime + 0.1);
    }
  }
};

// PROJECTILE DEFINITIONS
let projectiles = [];

class Projectile {
  constructor(startX, startY, vx, vy, maxRange, width, color, type) {
    this.startX = startX;
    this.startY = startY;
    this.x = startX;
    this.y = startY;
    this.vx = vx;
    this.vy = vy;
    this.maxRange = maxRange;
    this.width = width;
    this.color = color;
    this.type = type; // 'Q', 'W', 'R', 'AA'
    this.active = true;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;

    // Check range limit
    const dist = Math.hypot(this.x - this.startX, this.y - this.startY);
    if (dist >= this.maxRange || this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
      this.active = false;
      if (this.type !== 'AA') {
        currentStreak = 0; // Break streak on misses
      }
    }

    // Spark trails
    if (Math.random() < 0.4) {
      particles.push(new Particle(
        this.x, this.y,
        -this.vx * 0.2 + (Math.random() - 0.5) * 2,
        -this.vy * 0.2 + (Math.random() - 0.5) * 2,
        this.color,
        this.width * 0.3,
        0.7, 0.95
      ));
    }
  }

  draw(c) {
    c.save();
    c.shadowBlur = 12;
    c.shadowColor = this.color;
    c.fillStyle = this.color;

    if (this.type === 'R') {
      // Large crescent wave
      const angle = Math.atan2(this.vy, this.vx);
      c.translate(this.x, this.y);
      c.rotate(angle);
      
      c.beginPath();
      // Draw a crescent arc
      c.arc(0, 0, this.width, -Math.PI / 3, Math.PI / 3);
      c.lineTo(-10, 0);
      c.closePath();
      c.fill();
    } else if (this.type === 'W') {
      // Circle outline
      c.strokeStyle = this.color;
      c.lineWidth = 3;
      c.beginPath();
      c.arc(this.x, this.y, this.width / 2, 0, Math.PI * 2);
      c.stroke();
      c.fillStyle = 'rgba(243, 156, 18, 0.15)';
      c.fill();
    } else {
      // Standard bullet (Q, AA)
      const speedNorm = Math.hypot(this.vx, this.vy);
      c.beginPath();
      c.arc(this.x, this.y, this.width / 2, 0, Math.PI * 2);
      c.fill();
      
      // Tail
      c.strokeStyle = this.color;
      c.lineWidth = this.width / 2;
      c.beginPath();
      c.moveTo(this.x, this.y);
      c.lineTo(this.x - (this.vx / speedNorm) * 25, this.y - (this.vy / speedNorm) * 25);
      c.stroke();
    }
    c.restore();
  }
}

class HomingProjectile {
  constructor(x, y, target, speed, width, color, type) {
    this.x = x;
    this.y = y;
    this.target = target;
    this.speed = speed;
    this.width = width;
    this.color = color;
    this.type = type; // 'E'
    this.active = true;
  }

  update() {
    // If target has died, target another one or become inactive
    if (!this.target.active) {
      this.active = false;
      return;
    }

    const dx = this.target.x - this.x;
    const dy = this.target.y - this.y;
    const dist = Math.hypot(dx, dy);

    if (dist < 15) {
      // Collision
      this.active = false;
      handleCollision(this, this.target);
    } else {
      const angle = Math.atan2(dy, dx);
      this.x += Math.cos(angle) * this.speed;
      this.y += Math.sin(angle) * this.speed;

      // Spawn homing energy sparkles
      particles.push(new Particle(
        this.x, this.y,
        (Math.random() - 0.5) * 1.5,
        (Math.random() - 0.5) * 1.5,
        this.color,
        this.width * 0.4,
        0.7, 0.95
      ));
    }
  }

  draw(c) {
    c.save();
    c.shadowBlur = 10;
    c.shadowColor = this.color;
    c.fillStyle = this.color;
    c.beginPath();
    c.arc(this.x, this.y, this.width / 2, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }
}

// ENEMIES & MINIONS DEFINITIONS
let enemies = [];
let minions = [];

class EnemyDummy {
  constructor(x, y, moveType = 'horizontal', moveDir = 1) {
    this.x = x;
    this.y = y;
    this.moveType = moveType; // 'horizontal' or 'vertical'
    this.moveDir = moveDir; // 1 (forward/down) or -1 (backward/up)
    this.radius = 22;
    this.speed = 2.2;
    this.maxHp = 300;
    this.hp = 300;
    this.active = true;
    this.wMarkTimer = 0; // seconds left
    this.dodgeCooldown = 0; // frames

    // Dodge state overrides standard movement
    this.isDodging = false;
    this.dodgeTimer = 0;
    this.vxDodge = 0;
    this.vyDodge = 0;
  }

  update() {
    // Tick W mark
    if (this.wMarkTimer > 0) {
      this.wMarkTimer -= 1 / 60;
    }

    if (this.dodgeCooldown > 0) this.dodgeCooldown--;

    // Dodge AI
    if (difficulty !== 'easy' && this.dodgeCooldown <= 0 && !this.isDodging) {
      this.checkForIncomingSkillshots();
    }

    // Movement
    if (this.isDodging) {
      this.x += this.vxDodge;
      this.y += this.vyDodge;

      // Clamp to screen boundaries to avoid dodging off screen
      this.x = Math.max(this.radius + 20, Math.min(canvas.width - this.radius - 20, this.x));
      this.y = Math.max(this.radius + 20, Math.min(canvas.height - this.radius - 20, this.y));

      this.dodgeTimer--;
      if (this.dodgeTimer <= 0) {
        this.isDodging = false;
      }
    } else {
      // Normal crossing movement
      if (this.moveType === 'horizontal') {
        this.x += this.moveDir * this.speed;
        
        // Wrap/Reset when going off-screen
        if (this.moveDir === 1 && this.x > canvas.width + 40) {
          this.x = -40;
          this.y = Math.random() * (canvas.height - 200) + 100;
        } else if (this.moveDir === -1 && this.x < -40) {
          this.x = canvas.width + 40;
          this.y = Math.random() * (canvas.height - 200) + 100;
        }
      } else {
        // Vertical
        this.y += this.moveDir * this.speed;

        // Wrap/Reset when going off-screen
        if (this.moveDir === 1 && this.y > canvas.height + 40) {
          this.y = -40;
          this.x = Math.random() * (canvas.width - 450) + 350;
        } else if (this.moveDir === -1 && this.y < -40) {
          this.y = canvas.height + 40;
          this.x = Math.random() * (canvas.width - 450) + 350;
        }
      }
    }
  }

  checkForIncomingSkillshots() {
    // Check all skillshots (Q, W) and R if near
    projectiles.forEach(p => {
      if (p.type === 'AA') return; // Don't dodge autoattacks

      // Calculate distance from enemy to projectile
      const dist = Math.hypot(this.x - p.x, this.y - p.y);
      
      // Calculate closing speed / vector
      const dx = this.x - p.x;
      const dy = this.y - p.y;
      
      // Dot product to check if projectile is moving towards enemy
      const projSpeed = Math.hypot(p.vx, p.vy);
      if (projSpeed === 0) return;
      const dotProduct = (dx * p.vx + dy * p.vy) / projSpeed;

      // If projectile is within 250px and approaching
      if (dist < 260 && dotProduct > 0) {
        // Decide whether to dodge based on difficulty
        let dodgeChance = 0;
        let responseTime = 0; // frames to delay

        if (difficulty === 'medium') {
          dodgeChance = 0.35;
          responseTime = 12;
        } else if (difficulty === 'hard') {
          dodgeChance = 0.70;
          responseTime = 6;
        } else if (difficulty === 'challenger') {
          dodgeChance = 0.95;
          responseTime = 1;
        }

        if (Math.random() < dodgeChance) {
          setTimeout(() => {
            if (!this.active || this.isDodging) return;
            // Dodge perpendicular to projectile trajectory
            const pAngle = Math.atan2(p.vy, p.vx);
            const dodgeAngle = pAngle + (Math.random() > 0.5 ? Math.PI / 2 : -Math.PI / 2);
            
            const dodgeSpeed = difficulty === 'challenger' ? 7.5 : 5.5; // temporary dodge dash speed
            
            this.isDodging = true;
            this.dodgeTimer = 25; // Dodge duration in frames
            this.vxDodge = Math.cos(dodgeAngle) * dodgeSpeed;
            this.vyDodge = Math.sin(dodgeAngle) * dodgeSpeed;
            this.dodgeCooldown = 75; // 1.25 sec internal cd
          }, responseTime * 16.6); // 16.6ms per frame
        }
      }
    });
  }

  draw(c) {
    c.save();
    
    // Draw W mark ring if active
    if (this.wMarkTimer > 0) {
      c.shadowBlur = 15;
      c.shadowColor = '#f39c12';
      c.strokeStyle = '#f39c12';
      c.lineWidth = 3;
      c.beginPath();
      // Shrinking/expanding ring effect
      const radiusOffset = 5 + Math.sin(Date.now() / 100) * 3;
      c.arc(this.x, this.y, this.radius + radiusOffset, 0, Math.PI * 2);
      c.stroke();

      // Draw active timer wedge
      c.shadowBlur = 0;
      c.strokeStyle = 'rgba(243, 156, 18, 0.4)';
      c.lineWidth = 6;
      c.beginPath();
      c.arc(this.x, this.y, this.radius + radiusOffset, -Math.PI/2, -Math.PI/2 + (this.wMarkTimer / 4.0) * Math.PI * 2);
      c.stroke();
    }

    // Outer glow
    c.shadowBlur = 10;
    c.shadowColor = 'rgba(231, 76, 60, 0.5)';

    // Enemy body
    c.fillStyle = '#2c1e21';
    c.strokeStyle = '#e74c3c';
    c.lineWidth = 3;
    c.beginPath();
    c.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    // Crown or center target cross
    c.shadowBlur = 0;
    c.fillStyle = '#e74c3c';
    c.beginPath();
    c.arc(this.x, this.y, 6, 0, Math.PI * 2);
    c.fill();

    // HP Bar above head
    const barW = 40;
    const barH = 5;
    const bx = this.x - barW / 2;
    const by = this.y - this.radius - 12;

    c.fillStyle = '#111';
    c.fillRect(bx, by, barW, barH);
    
    c.fillStyle = '#e74c3c';
    const hpRatio = this.hp / this.maxHp;
    c.fillRect(bx, by, barW * hpRatio, barH);

    c.strokeStyle = '#444';
    c.lineWidth = 1;
    c.strokeRect(bx, by, barW, barH);

    c.restore();
  }
}

class Minion {
  constructor(x, y, vy) {
    this.x = x;
    this.y = y;
    this.vy = vy; // travels vertically
    this.radius = 14;
    this.speed = 1.0;
    this.active = true;
  }

  update() {
    this.y += this.vy * this.speed;

    // Remove if goes off screen
    if (this.y < -20 || this.y > canvas.height + 20) {
      this.active = false;
    }
  }

  draw(c) {
    c.save();
    c.fillStyle = '#4a2c58';
    c.strokeStyle = '#9b59b6';
    c.lineWidth = 2;
    c.beginPath();
    c.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    // Health bar
    const barW = 20;
    const barH = 3;
    const bx = this.x - barW / 2;
    const by = this.y - this.radius - 8;
    c.fillStyle = '#111';
    c.fillRect(bx, by, barW, barH);
    c.fillStyle = '#9b59b6';
    c.fillRect(bx, by, barW, barH); // Minions die in 1 hit in trainer
    c.restore();
  }
}

// --- INITIALIZE & GAME CONTROLS ---

function spawnEnemy(forceType = null) {
  // Pick movement type: horizontal or vertical, balancing the active count of each
  let moveType = forceType;
  if (!moveType) {
    const horizCount = enemies.filter(e => e.moveType === 'horizontal').length;
    const vertCount = enemies.filter(e => e.moveType === 'vertical').length;
    moveType = horizCount <= vertCount ? 'horizontal' : 'vertical';
  }
  const moveDir = Math.random() > 0.5 ? 1 : -1;
  let ex, ey;

  if (moveType === 'horizontal') {
    // Spawn off-screen left or right
    ex = moveDir === 1 ? -30 : canvas.width + 30;
    ey = Math.random() * (canvas.height - 200) + 100;
  } else {
    // Spawn off-screen top or bottom
    ey = moveDir === 1 ? -30 : canvas.height + 30;
    ex = Math.random() * (canvas.width - 450) + 350;
  }

  const dummy = new EnemyDummy(ex, ey, moveType, moveDir);
  
  // Speed multiplier based on difficulty
  const speedMultiplier = difficulty === 'hard' ? 1.4 : (difficulty === 'challenger' ? 1.8 : 1.0);
  dummy.speed = (Math.random() * 1.0 + 1.2) * speedMultiplier;
  
  enemies.push(dummy);
}

let minionSpawnTimer = 0;
function handleMinionSpawning() {
  if (!spawnMinionsOption) return;

  minionSpawnTimer++;
  if (minionSpawnTimer >= 180) { // every 3 seconds
    minionSpawnTimer = 0;
    
    // Spawn minion line in the middle column
    const laneX = 450 + (Math.random() - 0.5) * 60;
    const spawnTop = Math.random() > 0.5;
    
    minions.push(new Minion(
      laneX,
      spawnTop ? -10 : canvas.height + 10,
      spawnTop ? 1 : -1
    ));
  }
}

// Setup Event Listeners
function setupInput() {
  // Bind Level Up buttons clicks
  document.querySelectorAll('.btn-levelup').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      const skill = btn.dataset.skill;
      levelUpSkill(skill);
    });
  });

  // Prevent context menu on canvas (Right-click moves character)
  canvas.addEventListener('contextmenu', e => e.preventDefault());

  // Mouse move listener
  canvas.addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect();
    // Scale according to actual element size
    mouseX = (e.clientX - rect.left) * (canvas.width / rect.width);
    mouseY = (e.clientY - rect.top) * (canvas.height / rect.height);
  });

  // Mouse Down listener
  canvas.addEventListener('mousedown', e => {
    e.preventDefault();
    synth.init();

    const rect = canvas.getBoundingClientRect();
    const clickX = (e.clientX - rect.left) * (canvas.width / rect.width);
    const clickY = (e.clientY - rect.top) * (canvas.height / rect.height);

    if (e.button === 2) {
      // Right Click: Move
      ezreal.targetX = clickX;
      ezreal.targetY = clickY;

      // Spawn ground movement particles
      for (let i = 0; i < 6; i++) {
        particles.push(new Particle(
          clickX, clickY,
          (Math.random() - 0.5) * 4,
          (Math.random() - 0.5) * 4,
          '#00d2ff',
          3, 0.6, 0.9
        ));
      }
    } else if (e.button === 0) {
      // Left Click: Auto-Attack nearest champion in range
      let nearest = null;
      let minDist = ezreal.attackRange;

      enemies.forEach(enemy => {
        const d = Math.hypot(enemy.x - ezreal.x, enemy.y - ezreal.y);
        if (d < minDist) {
          nearest = enemy;
          minDist = d;
        }
      });

      if (nearest) {
        ezreal.triggerAA(nearest);
      }
    }
  });

  // Keyboard Quick-Cast Spell Listeners
  window.addEventListener('keydown', e => {
    if (gameState !== STATE_PLAYING) return;
    
    const key = e.key.toLowerCase();
    
    if (key === 'q') {
      ezreal.triggerQ(mouseX, mouseY);
    } else if (key === 'w') {
      ezreal.triggerW(mouseX, mouseY);
    } else if (key === 'e') {
      ezreal.triggerE(mouseX, mouseY);
    } else if (key === 'r') {
      ezreal.triggerR(mouseX, mouseY);
    } else if (key === 'a') {
      // Find the enemy (dummy or minion) closest to the mouse cursor within range
      let closestToMouse = null;
      let mouseDist = 999999;

      enemies.forEach(enemy => {
        const d = Math.hypot(enemy.x - ezreal.x, enemy.y - ezreal.y);
        if (d <= ezreal.attackRange) {
          const mD = Math.hypot(enemy.x - mouseX, enemy.y - mouseY);
          if (mD < mouseDist) {
            closestToMouse = enemy;
            mouseDist = mD;
          }
        }
      });

      minions.forEach(minion => {
        const d = Math.hypot(minion.x - ezreal.x, minion.y - ezreal.y);
        if (d <= ezreal.attackRange) {
          const mD = Math.hypot(minion.x - mouseX, minion.y - mouseY);
          if (mD < mouseDist) {
            closestToMouse = minion;
            mouseDist = mD;
          }
        }
      });

      if (closestToMouse) {
        ezreal.triggerAA(closestToMouse);
      } else {
        // Fallback: Find closest to Ezreal in range
        let closestToEz = null;
        let ezDist = ezreal.attackRange;

        enemies.forEach(enemy => {
          const d = Math.hypot(enemy.x - ezreal.x, enemy.y - ezreal.y);
          if (d < ezDist) {
            closestToEz = enemy;
            ezDist = d;
          }
        });

        if (!closestToEz) {
          minions.forEach(minion => {
            const d = Math.hypot(minion.x - ezreal.x, minion.y - ezreal.y);
            if (d < ezDist) {
              closestToEz = minion;
              ezDist = d;
            }
          });
        }

        if (closestToEz) {
          ezreal.triggerAA(closestToEz);
        }
      }
    }
  });
}

// --- COLLISION DETECTION & RESOLUTION ---

function handleCollision(projectile, target) {
  // If target is minion
  if (target instanceof Minion) {
    if (projectile.type === 'Q' || projectile.type === 'AA') {
      projectile.active = false;
      target.active = false;
      synth.playHit();
      gainExp(2); // +2 EXP for killing minions
      
      // Spark splash
      for (let i = 0; i < 8; i++) {
        particles.push(new Particle(
          projectile.x, projectile.y,
          (Math.random() - 0.5) * 5,
          (Math.random() - 0.5) * 5,
          projectile.color,
          3, 0.7, 0.92
        ));
      }
    }
    // W and R pass through minions without colliding
    return;
  }

  // Target is Enemy Dummy
  if (projectile.type === 'AA') {
    projectile.active = false;
    synth.playHit();
    
    let isWPushed = false;
    let dmg = 45;
    
    // Detonate W if target is marked
    if (target.wMarkTimer > 0) {
      target.wMarkTimer = 0;
      dmg += ezreal.getWDmg();
      isWPushed = true;
      wPopsCount++;
      synth.playWPop();
      shakeIntensity = 5;
      
      // Explosion particles
      for (let i = 0; i < 18; i++) {
        particles.push(new Particle(
          target.x, target.y,
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 10,
          '#f39c12',
          6, 0.8, 0.93
        ));
      }

      // Restore mana on W proc
      ezreal.mp = Math.min(ezreal.maxMp, ezreal.mp + 60);
      floatingTexts.push(new FloatingText(ezreal.x, ezreal.y - 30, '+60 Mana', '#3498db', '14px', true, 1.2));
    }

    target.hp = Math.max(0, target.hp - dmg);
    shotsHit++;
    updateAccuracy();

    // Damage floating text
    floatingTexts.push(new FloatingText(target.x, target.y - 25, `${dmg}`, isWPushed ? '#f39c12' : '#ffffaa', isWPushed ? '24px' : '18px'));

    if (isWPushed) {
      awardPoints('W_DETONATE');
    } else {
      awardPoints('AA_HIT');
    }

  } else if (projectile.type === 'Q') {
    projectile.active = false;
    synth.playHit();
    shotsHit++;
    updateAccuracy();

    let isWPushed = false;
    let dmg = ezreal.getQDmg();

    // CD Refund on Q Hit (-1.5s to all abilities)
    ezreal.abilities.q.currCd = Math.max(0, ezreal.abilities.q.currCd - 1500);
    ezreal.abilities.w.currCd = Math.max(0, ezreal.abilities.w.currCd - 1500);
    ezreal.abilities.e.currCd = Math.max(0, ezreal.abilities.e.currCd - 1500);
    ezreal.abilities.r.currCd = Math.max(0, ezreal.abilities.r.currCd - 1000);

    // Add Passive Stack
    ezreal.addPassiveStack();

    // Restore mana on Q Hit
    ezreal.mp = Math.min(ezreal.maxMp, ezreal.mp + 15);

    if (target.wMarkTimer > 0) {
      target.wMarkTimer = 0;
      dmg += ezreal.getWDmg();
      isWPushed = true;
      wPopsCount++;
      synth.playWPop();
      shakeIntensity = 6;
      
      // Explosion particles
      for (let i = 0; i < 18; i++) {
        particles.push(new Particle(
          target.x, target.y,
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 10,
          '#f39c12',
          6, 0.8, 0.93
        ));
      }
      ezreal.mp = Math.min(ezreal.maxMp, ezreal.mp + 60);
      floatingTexts.push(new FloatingText(ezreal.x, ezreal.y - 30, '+75 Mana', '#3498db', '14px', true, 1.2));
    }

    target.hp = Math.max(0, target.hp - dmg);
    
    // Spark splash
    for (let i = 0; i < 12; i++) {
      particles.push(new Particle(
        projectile.x, projectile.y,
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 6,
        projectile.color,
        4, 0.75, 0.92
      ));
    }

    floatingTexts.push(new FloatingText(target.x, target.y - 25, `${dmg}`, isWPushed ? '#f39c12' : '#00d2ff', isWPushed ? '26px' : '20px'));
    
    currentStreak++;
    maxStreak = Math.max(maxStreak, currentStreak);
    if (currentStreak > 0 && currentStreak % 5 === 0) {
      synth.playStreak();
      announceStreak(currentStreak);
    }

    if (isWPushed) {
      awardPoints('W_Q_COMBO');
    } else {
      awardPoints('Q_HIT');
    }

  } else if (projectile.type === 'W') {
    projectile.active = false;
    synth.playHit();
    shotsHit++;
    updateAccuracy();

    // Attach W Mark
    target.wMarkTimer = 4.0; // 4 seconds duration
    ezreal.addPassiveStack();

    // Floating text W Mark
    floatingTexts.push(new FloatingText(target.x, target.y - 25, 'FLUX MARKED', '#f39c12', '16px', true));
    
    // Sparks
    for (let i = 0; i < 10; i++) {
      particles.push(new Particle(
        projectile.x, projectile.y,
        (Math.random() - 0.5) * 5,
        (Math.random() - 0.5) * 5,
        projectile.color,
        3.5, 0.8, 0.94
      ));
    }

    awardPoints('W_HIT');

  } else if (projectile.type === 'E') {
    projectile.active = false;
    synth.playHit();

    let isWPushed = false;
    let dmg = ezreal.getEDmg();

    // Add Passive stack on E hit
    ezreal.addPassiveStack();

    if (target.wMarkTimer > 0) {
      target.wMarkTimer = 0;
      dmg += ezreal.getWDmg();
      isWPushed = true;
      wPopsCount++;
      synth.playWPop();
      shakeIntensity = 6;
      
      for (let i = 0; i < 18; i++) {
        particles.push(new Particle(
          target.x, target.y,
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 10,
          '#f39c12',
          6, 0.8, 0.93
        ));
      }
      ezreal.mp = Math.min(ezreal.maxMp, ezreal.mp + 60);
      floatingTexts.push(new FloatingText(ezreal.x, ezreal.y - 30, '+60 Mana', '#3498db', '14px', true, 1.2));
    }

    target.hp = Math.max(0, target.hp - dmg);

    // Sparks
    for (let i = 0; i < 10; i++) {
      particles.push(new Particle(
        projectile.x, projectile.y,
        (Math.random() - 0.5) * 5,
        (Math.random() - 0.5) * 5,
        projectile.color,
        4, 0.75, 0.92
      ));
    }

    floatingTexts.push(new FloatingText(target.x, target.y - 25, `${dmg}`, isWPushed ? '#f39c12' : '#9b59b6', isWPushed ? '26px' : '20px'));
    
    if (isWPushed) {
      awardPoints('W_E_COMBO');
    } else {
      awardPoints('E_HIT');
    }

  } else if (projectile.type === 'R') {
    // R passes through targets, doesn't deactivate projectile
    synth.playHit();
    shotsHit++;
    updateAccuracy();

    let isWPushed = false;
    let dmg = ezreal.getRDmg();

    ezreal.addPassiveStack();

    if (target.wMarkTimer > 0) {
      target.wMarkTimer = 0;
      dmg += ezreal.getWDmg();
      isWPushed = true;
      wPopsCount++;
      synth.playWPop();
      shakeIntensity = 10;
      
      for (let i = 0; i < 25; i++) {
        particles.push(new Particle(
          target.x, target.y,
          (Math.random() - 0.5) * 12,
          (Math.random() - 0.5) * 12,
          '#f39c12',
          7, 0.85, 0.92
        ));
      }
      ezreal.mp = Math.min(ezreal.maxMp, ezreal.mp + 60);
    }

    target.hp = Math.max(0, target.hp - dmg);

    // Massive sparks
    for (let i = 0; i < 20; i++) {
      particles.push(new Particle(
        target.x, target.y,
        (Math.random() - 0.5) * 8 + projectile.vx * 0.1,
        (Math.random() - 0.5) * 8 + projectile.vy * 0.1,
        projectile.color,
        6, 0.8, 0.95
      ));
    }

    floatingTexts.push(new FloatingText(target.x, target.y - 30, `${dmg} (R)`, isWPushed ? '#f39c12' : '#f1c40f', '28px', true, 1.5));
    
    if (isWPushed) {
      awardPoints('W_R_COMBO');
    } else {
      awardPoints('R_HIT');
    }
  }

  // Respawn enemy if dead
  if (target.hp <= 0) {
    target.active = false;
    gainExp(5); // +5 EXP for killing dummy champions
    
    // Death blast particles
    for (let i = 0; i < 25; i++) {
      particles.push(new Particle(
        target.x, target.y,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10,
        'rgba(231, 76, 60, 0.7)',
        5, 0.85, 0.94
      ));
    }

    floatingTexts.push(new FloatingText(target.x, target.y, 'SLAYED', '#e74c3c', '22px', true, 1.5));
    awardPoints('KILL');

    // Spawn new one after a short delay
    setTimeout(() => {
      if (gameState === STATE_PLAYING) {
        spawnEnemy();
      }
    }, 1000);
  }
}

function gainExp(amount) {
  if (ezreal.level >= 18) return;

  ezreal.exp += amount;
  if (ezreal.exp >= ezreal.maxExp) {
    ezreal.level++;
    ezreal.exp -= ezreal.maxExp;
    ezreal.skillPoints++;

    // Floating text for level up
    floatingTexts.push(new FloatingText(ezreal.x, ezreal.y - 45, 'LEVEL UP!', '#f1c40f', '24px', true, 1.8));

    // Play streak/level up sound
    if (synth.enabled && synth.ctx) {
      synth.playStreak();
    }

    // Spawn level up spark particles
    for (let i = 0; i < 30; i++) {
      particles.push(new Particle(
        ezreal.x, ezreal.y,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8,
        '#f1c40f',
        5, 0.9, 0.94
      ));
    }

    // Display announcer Level up
    const announcer = document.getElementById('game-announcer');
    announcer.textContent = `LEVEL UP! (Level ${ezreal.level})`;
    announcer.className = 'announce';
    setTimeout(() => { announcer.className = ''; }, 1500);
  }
}

function updateLevelUpButtons() {
  const qSlot = document.getElementById('slot-q');
  const wSlot = document.getElementById('slot-w');
  const eSlot = document.getElementById('slot-e');
  const rSlot = document.getElementById('slot-r');

  const qLevelUp = qSlot.querySelector('.btn-levelup');
  const wLevelUp = wSlot.querySelector('.btn-levelup');
  const eLevelUp = eSlot.querySelector('.btn-levelup');
  const rLevelUp = rSlot.querySelector('.btn-levelup');

  const hasPoints = ezreal.skillPoints > 0;

  if (hasPoints && ezreal.abilities.q.level < ezreal.abilities.q.maxLevel) {
    qLevelUp.classList.remove('hidden');
    qSlot.classList.add('can-upgrade');
  } else {
    qLevelUp.classList.add('hidden');
    qSlot.classList.remove('can-upgrade');
  }

  if (hasPoints && ezreal.abilities.w.level < ezreal.abilities.w.maxLevel) {
    wLevelUp.classList.remove('hidden');
    wSlot.classList.add('can-upgrade');
  } else {
    wLevelUp.classList.add('hidden');
    wSlot.classList.remove('can-upgrade');
  }

  if (hasPoints && ezreal.abilities.e.level < ezreal.abilities.e.maxLevel) {
    eLevelUp.classList.remove('hidden');
    eSlot.classList.add('can-upgrade');
  } else {
    eLevelUp.classList.add('hidden');
    eSlot.classList.remove('can-upgrade');
  }

  if (hasPoints && ezreal.abilities.r.level < ezreal.abilities.r.maxLevel) {
    rLevelUp.classList.remove('hidden');
    rSlot.classList.add('can-upgrade');
  } else {
    rLevelUp.classList.add('hidden');
    rSlot.classList.remove('can-upgrade');
  }
}

function levelUpSkill(skillKey) {
  if (ezreal.skillPoints <= 0) return;
  const skill = ezreal.abilities[skillKey];
  if (skill.level >= skill.maxLevel) return;

  skill.level++;
  ezreal.skillPoints--;

  // Visual indicators pips update
  const pipsContainer = document.getElementById(`pips-${skillKey}`);
  const pips = pipsContainer.querySelectorAll('.pip');
  pips.forEach((pip, idx) => {
    if (idx < skill.level) {
      pip.classList.add('active');
    } else {
      pip.classList.remove('active');
    }
  });

  // Remove LOCKED overlay for R if it's unlocked
  if (skillKey === 'r' && skill.level === 1) {
    const slotR = document.getElementById('slot-r');
    const overlay = slotR.querySelector('.cooldown-overlay');
    overlay.classList.add('hidden');
  }

  // Play click/upgrade sound
  if (synth.enabled && synth.ctx) {
    const osc = synth.ctx.createOscillator();
    const gain = synth.ctx.createGain();
    osc.connect(gain);
    gain.connect(synth.ctx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, synth.ctx.currentTime); // C5
    osc.frequency.exponentialRampToValueAtTime(1046.5, synth.ctx.currentTime + 0.15); // C6
    gain.gain.setValueAtTime(0.08, synth.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.001, synth.ctx.currentTime + 0.15);
    osc.start();
    osc.stop(synth.ctx.currentTime + 0.15);
  }

  floatingTexts.push(new FloatingText(ezreal.x, ezreal.y - 30, `${skillKey.toUpperCase()} UPGRADED!`, '#f1c40f', '18px', true));

  updateLevelUpButtons();
}

function updateCollisions() {
  projectiles.forEach(p => {
    if (!p.active) return;

    // Check against Enemies
    enemies.forEach(enemy => {
      if (!enemy.active) return;
      
      const dx = enemy.x - p.x;
      const dy = enemy.y - p.y;
      const dist = Math.hypot(dx, dy);

      // Collide if inside radius
      if (dist < enemy.radius + p.width / 2) {
        // R projectile can hit target only once
        if (p.type === 'R') {
          if (!p.hitTargets) p.hitTargets = new Set();
          if (!p.hitTargets.has(enemy)) {
            p.hitTargets.add(enemy);
            handleCollision(p, enemy);
          }
        } else {
          handleCollision(p, enemy);
        }
      }
    });

    // Check Q/AA against Minions
    if (p.type === 'Q' || p.type === 'AA') {
      minions.forEach(minion => {
        if (!minion.active) return;

        const dx = minion.x - p.x;
        const dy = minion.y - p.y;
        const dist = Math.hypot(dx, dy);

        if (dist < minion.radius + p.width / 2) {
          handleCollision(p, minion);
        }
      });
    }
  });
}

// --- GAMEPLAY SYSTEM & UI REFRESH ---

function awardPoints(action) {
  let pts = 0;
  if (gameMode === 'combo') {
    // ONLY combo hits score points
    if (action === 'W_Q_COMBO') pts = 300;
    else if (action === 'W_E_COMBO') pts = 250;
    else if (action === 'W_R_COMBO') pts = 500;
    else if (action === 'W_DETONATE') pts = 150;
  } else {
    // Standard Modes
    switch (action) {
      case 'Q_HIT': pts = 100; break;
      case 'W_HIT': pts = 50; break;
      case 'E_HIT': pts = 50; break;
      case 'R_HIT': pts = 250; break;
      case 'AA_HIT': pts = 20; break;
      case 'W_Q_COMBO': pts = 350; break;
      case 'W_E_COMBO': pts = 300; break;
      case 'W_R_COMBO': pts = 600; break;
      case 'W_DETONATE': pts = 200; break;
      case 'KILL': pts = 500; break;
    }
  }

  // Apply Streak multiplier
  if (pts > 0) {
    const mult = 1 + Math.floor(currentStreak / 5) * 0.1; // +10% score per 5 streak
    const finalPts = Math.round(pts * mult);
    score += finalPts;
    
    // UI update
    document.getElementById('score-val').textContent = String(score).padStart(5, '0');
  }
}

function updateAccuracy() {
  if (shotsFired === 0) return;
  const pct = Math.round((shotsHit / shotsFired) * 100);
  document.getElementById('accuracy-val').textContent = `${pct}%`;
}

function announceStreak(streakVal) {
  const announcer = document.getElementById('game-announcer');
  
  let msg = 'STREAKING!';
  if (streakVal === 5) msg = 'KILLING SPREE!';
  else if (streakVal === 10) msg = 'Rampage!';
  else if (streakVal === 15) msg = 'UNSTOPPABLE!';
  else if (streakVal === 20) msg = 'DOMINATING!';
  else if (streakVal === 25) msg = 'GODLIKE!';
  else if (streakVal >= 30) msg = 'LEGENDARY!!!';

  announcer.textContent = `${msg} (${streakVal} Hits)`;
  announcer.className = 'announce';
  
  setTimeout(() => {
    announcer.className = '';
  }, 1500);
}

function updateHUD() {
  // Update HP/MP Bars
  document.getElementById('hp-current').textContent = Math.round(ezreal.hp);
  document.getElementById('hp-fill').style.width = `${(ezreal.hp / ezreal.maxHp) * 100}%`;
  
  document.getElementById('mp-current').textContent = Math.round(ezreal.mp);
  document.getElementById('mp-fill').style.width = `${(ezreal.mp / ezreal.maxMp) * 100}%`;

  // Update Level and EXP
  document.getElementById('level-circle').textContent = ezreal.level;
  document.getElementById('exp-fill').style.width = `${(ezreal.exp / ezreal.maxExp) * 100}%`;
  document.getElementById('exp-current').textContent = `${ezreal.exp} / ${ezreal.maxExp} XP`;

  // Update Level Up Buttons
  updateLevelUpButtons();

  // Update Streak
  document.getElementById('streak-val').textContent = currentStreak;

  // Update Passive
  document.getElementById('passive-count').textContent = ezreal.passiveStacks;
  const pIcon = document.getElementById('passive-indicator').querySelector('.passive-icon');
  if (ezreal.passiveStacks > 0) {
    pIcon.style.opacity = '1';
    pIcon.style.borderColor = `rgba(0, 210, 255, ${0.4 + (ezreal.passiveStacks * 0.12)})`;
  } else {
    pIcon.style.opacity = '0.5';
    pIcon.style.borderColor = 'var(--gold-primary)';
  }

  // Update Cast Bar
  if (ezreal.abilities.r.charging) {
    document.getElementById('cast-progress').style.width = `${ezreal.abilities.r.chargeProgress * 100}%`;
  }

  // Update Cooldowns (Q, W, E, R)
  updateCooldownOverlay('q');
  updateCooldownOverlay('w');
  updateCooldownOverlay('e');
  updateCooldownOverlay('r');
}

function updateCooldownOverlay(skillKey) {
  const skill = ezreal.abilities[skillKey];
  const slot = document.getElementById(`slot-${skillKey}`);
  const overlay = slot.querySelector('.cooldown-overlay');
  const txt = slot.querySelector('.cooldown-text');

  if (skill.level === 0) {
    overlay.classList.remove('hidden');
    txt.textContent = 'LOCKED';
    txt.style.fontSize = '0.65rem';
    slot.style.filter = 'grayscale(1) brightness(0.6)';
    return;
  }

  txt.style.fontSize = ''; // reset font-size

  if (skill.currCd > 0) {
    overlay.classList.remove('hidden');
    txt.textContent = (skill.currCd / 1000).toFixed(1);
    overlay.style.background = `rgba(0, 0, 0, 0.65)`;
  } else {
    overlay.classList.add('hidden');
  }

  // Mana color check
  if (ezreal.mp < skill.cost) {
    slot.classList.add('no-mana');
    slot.style.filter = 'grayscale(1) brightness(0.6)';
  } else {
    slot.classList.remove('no-mana');
    slot.style.filter = 'none';
  }
}

// --- GAME LOOPS ---

function gameLoop() {
  if (gameState !== STATE_PLAYING) return;

  // 1. UPDATE STATE
  ezreal.update();

  projectiles.forEach(p => p.update());
  projectiles = projectiles.filter(p => p.active);

  enemies.forEach(e => e.update());
  // (Filter out inactive enemies, they are respawned asynchronously)
  enemies = enemies.filter(e => e.active);

  minions.forEach(m => m.update());
  minions = minions.filter(m => m.active);

  particles.forEach(p => p.update());
  particles = particles.filter(p => p.life > 0);

  floatingTexts.forEach(t => t.update());
  floatingTexts = floatingTexts.filter(t => t.life > 0);

  updateCollisions();
  handleMinionSpawning();
  updateHUD();

  // Screen shake decay
  if (shakeIntensity > 0) {
    shakeIntensity *= shakeDecay;
    if (shakeIntensity < 0.1) shakeIntensity = 0;
  }

  // 2. RENDER STAGE
  ctx.save();
  // Clear with background color
  ctx.fillStyle = '#121921';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Apply Screen Shake
  if (shakeIntensity > 0) {
    const dx = (Math.random() - 0.5) * shakeIntensity;
    const dy = (Math.random() - 0.5) * shakeIntensity;
    ctx.translate(dx, dy);
  }

  // Draw background details (Summoner's Rift style)
  drawArenaBackground();

  // Draw entities
  minions.forEach(m => m.draw(ctx));
  enemies.forEach(e => e.draw(ctx));
  projectiles.forEach(p => p.draw(ctx));
  particles.forEach(p => p.draw(ctx));
  
  // Draw auto attack range circle
  drawAttackRangeCircle();

  ezreal.draw(ctx);
  floatingTexts.forEach(t => t.draw(ctx));

  // Range indicators / reticles
  drawAimReticle();

  ctx.restore();

  // Loop
  requestAnimationFrame(gameLoop);
}

function drawArenaBackground() {
  ctx.save();
  // Vertical River center lines
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
  ctx.lineWidth = 150;
  ctx.beginPath();
  ctx.moveTo(500, 0);
  ctx.lineTo(500, canvas.height);
  ctx.stroke();

  // Faint circle in center
  ctx.strokeStyle = 'rgba(200, 170, 110, 0.05)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(500, canvas.height / 2, 180, 0, Math.PI * 2);
  ctx.stroke();

  // Lane borders (horizontal lines)
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 100);
  ctx.lineTo(canvas.width, 100);
  ctx.moveTo(0, canvas.height - 100);
  ctx.lineTo(canvas.width, canvas.height - 100);
  ctx.stroke();
  ctx.restore();
}

function drawAttackRangeCircle() {
  ctx.save();
  ctx.strokeStyle = 'rgba(200, 170, 110, 0.08)'; // faint gold
  ctx.lineWidth = 1.5;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.arc(ezreal.x, ezreal.y, ezreal.attackRange, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawAimReticle() {
  ctx.save();
  
  // Outer glowing target cursor
  ctx.strokeStyle = 'rgba(200, 170, 110, 0.3)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(mouseX, mouseY, 15, 0, Math.PI * 2);
  crosspoint(mouseX, mouseY, 8);
  ctx.stroke();

  // Draw skill indicator path if holding/aiming
  // (In quick cast, we can just draw a faint line from Ezreal to mouse to assist aim)
  ctx.strokeStyle = 'rgba(0, 210, 255, 0.08)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(ezreal.x, ezreal.y);
  ctx.lineTo(mouseX, mouseY);
  ctx.stroke();

  ctx.restore();
}

function crosspoint(x, y, size) {
  ctx.moveTo(x - size, y);
  ctx.lineTo(x + size, y);
  ctx.moveTo(x, y - size);
  ctx.lineTo(x, y + size);
}

// --- STATE MANAGEMENT ---

function startGame() {
  synth.init();

  // 1. Get user configuration
  gameMode = document.querySelector('input[name="game-mode"]:checked').value;
  spawnMinionsOption = document.getElementById('spawn-minions').checked;
  synth.enabled = document.getElementById('sound-effects').checked;

  // Difficulty parameters
  difficulty = document.querySelector('.btn-diff.active').dataset.diff;

  // 2. Reset States
  score = 0;
  shotsFired = 0;
  shotsHit = 0;
  currentStreak = 0;
  maxStreak = 0;
  wPopsCount = 0;
  
  ezreal.x = 150;
  ezreal.y = canvas.height / 2;
  ezreal.targetX = ezreal.x;
  ezreal.targetY = ezreal.y;
  ezreal.hp = ezreal.maxHp;
  ezreal.mp = ezreal.maxMp;
  ezreal.passiveStacks = 0;
  ezreal.passiveTimer = 0;

  // Reset levels, exp, skillPoints
  ezreal.level = 1;
  ezreal.exp = 0;
  ezreal.skillPoints = 0;
  ezreal.abilities.q.level = 1;
  ezreal.abilities.w.level = 1;
  ezreal.abilities.e.level = 1;
  ezreal.abilities.r.level = 0;

  // Reset skills cooldowns
  ezreal.abilities.q.currCd = 0;
  ezreal.abilities.w.currCd = 0;
  ezreal.abilities.e.currCd = 0;
  ezreal.abilities.r.currCd = 0;
  ezreal.abilities.r.charging = false;

  // Reset visual indicator pips
  ['q', 'w', 'e', 'r'].forEach(skillKey => {
    const pipsContainer = document.getElementById(`pips-${skillKey}`);
    const pips = pipsContainer.querySelectorAll('.pip');
    const skillLevel = ezreal.abilities[skillKey].level;
    pips.forEach((pip, idx) => {
      if (idx < skillLevel) {
        pip.classList.add('active');
      } else {
        pip.classList.remove('active');
      }
    });
  });

  projectiles = [];
  enemies = [];
  minions = [];
  particles = [];
  floatingTexts = [];

  // Update UI Elements
  document.getElementById('score-val').textContent = '00000';
  document.getElementById('accuracy-val').textContent = '100%';
  document.getElementById('streak-val').textContent = '0';
  
  // Timer Box setup
  const timerVal = document.getElementById('time-val');
  if (gameMode === 'timeattack') {
    totalTimeLeft = 60;
    timerVal.textContent = '60s';
    
    // Clear previous timer
    if (gameTimerInterval) clearInterval(gameTimerInterval);
    gameTimerInterval = setInterval(() => {
      totalTimeLeft--;
      timerVal.textContent = `${totalTimeLeft}s`;
      
      if (totalTimeLeft <= 0) {
        endGame();
      }
    }, 1000);
  } else {
    timerVal.textContent = '∞';
    if (gameTimerInterval) clearInterval(gameTimerInterval);
  }

  // Announcer text
  document.getElementById('game-announcer').textContent = '';
  document.getElementById('game-announcer').className = '';

  // Spawn Initial Targets (2 for Easy, 3 for Medium, 4 for Hard/Challenger)
  let spawnCount = 2;
  if (difficulty === 'medium') spawnCount = 3;
  else if (difficulty === 'hard' || difficulty === 'challenger') spawnCount = 4;

  for (let i = 0; i < spawnCount; i++) {
    spawnEnemy();
  }

  // 3. Switch screens
  document.getElementById('start-menu').classList.remove('active');
  document.getElementById('game-over-screen').classList.remove('active');
  document.getElementById('game-stage').classList.add('active');

  gameState = STATE_PLAYING;
  
  // Trigger game loop
  requestAnimationFrame(gameLoop);
  
  // Announce Start!
  const ann = document.getElementById('game-announcer');
  ann.textContent = '연습 시작!';
  ann.className = 'announce';
  setTimeout(() => { ann.className = ''; }, 1000);
}

function endGame() {
  gameState = STATE_GAMEOVER;
  if (gameTimerInterval) clearInterval(gameTimerInterval);

  // Stop charging R if active
  ezreal.abilities.r.charging = false;
  document.getElementById('cast-bar-container').classList.add('hidden');

  // Switch screens
  document.getElementById('game-stage').classList.remove('active');
  document.getElementById('game-over-screen').classList.add('active');

  // Fill stats summary
  document.getElementById('res-score').textContent = score;
  const accPct = shotsFired === 0 ? 0 : Math.round((shotsHit / shotsFired) * 100);
  document.getElementById('res-accuracy').textContent = `${accPct}%`;
  document.getElementById('res-shots').textContent = `${shotsFired} (적중: ${shotsHit} / 빗나감: ${shotsFired - shotsHit})`;
  document.getElementById('res-combo').textContent = maxStreak;
  document.getElementById('res-w-pops').textContent = wPopsCount;

  // Title update
  let modeText = '무한 연습 모드';
  if (gameMode === 'timeattack') modeText = '타임 어택 모드 (60초)';
  else if (gameMode === 'combo') modeText = '콤보 챌린지 모드';
  document.getElementById('result-mode-title').textContent = modeText;

  // Determine Rank
  let rank = 'IRON';
  let rankColor = '#90a4ae';

  if (score >= 12000) {
    rank = 'CHALLENGER';
    rankColor = '#f1c40f';
  } else if (score >= 8000) {
    rank = 'DIAMOND';
    rankColor = '#3498db';
  } else if (score >= 5000) {
    rank = 'PLATINUM';
    rankColor = '#1abc9c';
  } else if (score >= 3000) {
    rank = 'GOLD';
    rankColor = '#f39c12';
  } else if (score >= 1500) {
    rank = 'SILVER';
    rankColor = '#bdc3c7';
  } else if (score >= 500) {
    rank = 'BRONZE';
    rankColor = '#e67e22';
  }

  const rVal = document.getElementById('rank-value');
  rVal.textContent = rank;
  rVal.style.background = `linear-gradient(135deg, #fff 0%, ${rankColor} 100%)`;
  rVal.style.webkitBackgroundClip = 'text';
  rVal.style.webkitTextFillColor = 'transparent';

  // Play Level up / Fanfare sound
  if (synth.enabled && synth.ctx) {
    synth.playStreak();
  }
}

function quitGame() {
  gameState = STATE_MENU;
  if (gameTimerInterval) clearInterval(gameTimerInterval);
  
  document.getElementById('game-stage').classList.remove('active');
  document.getElementById('game-over-screen').classList.remove('active');
  document.getElementById('start-menu').classList.add('active');
}

// Bind UI click buttons
document.getElementById('btn-start').addEventListener('click', startGame);
document.getElementById('btn-restart').addEventListener('click', startGame);
document.getElementById('btn-menu').addEventListener('click', quitGame);
document.getElementById('btn-back-menu').addEventListener('click', quitGame);

// Handle game mode cards toggle active class
const modeSelector = document.getElementById('mode-selector');
modeSelector.addEventListener('change', e => {
  const cards = modeSelector.querySelectorAll('.radio-card');
  cards.forEach(card => card.classList.remove('active'));
  
  const checkedInput = modeSelector.querySelector('input[name="game-mode"]:checked');
  if (checkedInput) {
    checkedInput.closest('.radio-card').classList.add('active');
  }
});

// Handle difficulty selector active class
const diffSelector = document.getElementById('diff-selector');
diffSelector.addEventListener('click', e => {
  if (e.target.classList.contains('btn-diff')) {
    const btns = diffSelector.querySelectorAll('.btn-diff');
    btns.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
  }
});

// Setup Inputs on startup
setupInput();
