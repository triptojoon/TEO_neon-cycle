(() => {
  'use strict';

  // =========================================================
  // 1. SHOP & BIKE TIERS
  // =========================================================
  const BIKE_TIERS = [
    {
      id: 'standard',
      name: '스탠다드',
      tierLabel: 'TIER 1 · DEFAULT',
      colorHex: 0xdbe6f2,
      cssColor: '#dbe6f2',
      price: 0,
      speedMult: 1.0,
      accelMult: 1.0,
      turnMult: 1.0,
      boostChargeMult: 1.0,
      rainbow: false,
      perkText: '기본 균형형 네온 오토바이'
    },
    {
      id: 'green',
      name: '네온 그린',
      tierLabel: 'TIER 2',
      colorHex: 0x00ff77,
      cssColor: '#00ff77',
      price: 100,
      speedMult: 1.04,
      accelMult: 1.06,
      turnMult: 1.10,
      boostChargeMult: 1.05,
      rainbow: false,
      perkText: '코너링 +10% · 가속 +6% · 속도 +4%'
    },
    {
      id: 'cyan',
      name: '일렉트릭 시안',
      tierLabel: 'TIER 3',
      colorHex: 0x00f0ff,
      cssColor: '#00f0ff',
      price: 220,
      speedMult: 1.07,
      accelMult: 1.10,
      turnMult: 1.12,
      boostChargeMult: 1.10,
      rainbow: false,
      perkText: '속도 +7% · 가속 +10% · 코너링 +12%'
    },
    {
      id: 'blue',
      name: '코발트 블루',
      tierLabel: 'TIER 4',
      colorHex: 0x2979ff,
      cssColor: '#2979ff',
      price: 380,
      speedMult: 1.10,
      accelMult: 1.13,
      turnMult: 1.15,
      boostChargeMult: 1.16,
      rainbow: false,
      perkText: '속도 +10% · 코너링 +15% · 부스터 충전 +16%'
    },
    {
      id: 'purple',
      name: '사이버 퍼플',
      tierLabel: 'TIER 5',
      colorHex: 0xb84dff,
      cssColor: '#b84dff',
      price: 580,
      speedMult: 1.13,
      accelMult: 1.16,
      turnMult: 1.18,
      boostChargeMult: 1.24,
      rainbow: false,
      perkText: '부스터 충전 +24% · 속도 +13% · 코너링 +18%'
    },
    {
      id: 'magenta',
      name: '네온 마젠타',
      tierLabel: 'TIER 6',
      colorHex: 0xff2ae6,
      cssColor: '#ff2ae6',
      price: 820,
      speedMult: 1.15,
      accelMult: 1.19,
      turnMult: 1.20,
      boostChargeMult: 1.26,
      rainbow: false,
      perkText: '속도 +15% · 가속 +19% · 날렵한 드리프트'
    },
    {
      id: 'orange',
      name: '선셋 오렌지',
      tierLabel: 'TIER 7',
      colorHex: 0xff7b00,
      cssColor: '#ff7b00',
      price: 1100,
      speedMult: 1.17,
      accelMult: 1.21,
      turnMult: 1.21,
      boostChargeMult: 1.28,
      rainbow: false,
      perkText: '속도 +17% · 가속 +21% · 부스터 +28%'
    },
    {
      id: 'red',
      name: '블레이즈 레드',
      tierLabel: 'TIER 8',
      colorHex: 0xff2a55,
      cssColor: '#ff2a55',
      price: 1450,
      speedMult: 1.20,
      accelMult: 1.24,
      turnMult: 1.23,
      boostChargeMult: 1.32,
      rainbow: false,
      perkText: '속도 +20% · 가속 +24% · 공격형 섀시'
    },
    {
      id: 'gold',
      name: '로열 골드',
      tierLabel: 'TIER 9',
      colorHex: 0xffd700,
      cssColor: '#ffd700',
      price: 1900,
      speedMult: 1.24,
      accelMult: 1.28,
      turnMult: 1.26,
      boostChargeMult: 1.38,
      rainbow: false,
      perkText: '속도 +24% · 코너링 +26% · 부스터 +38%'
    },
    {
      id: 'rainbow',
      name: '프리즘 레인보우',
      tierLabel: 'TIER 10 · ULTIMATE',
      colorHex: 0xffffff,
      cssColor: '#ffffff',
      price: 2600,
      speedMult: 1.30,
      accelMult: 1.34,
      turnMult: 1.30,
      boostChargeMult: 1.48,
      rainbow: true,
      perkText: '무지개 네온 진화 · 전 스탯 최강 (+30% 속도)'
    }
  ];

  const AI_PRESETS = [
    { name: 'VIPER-X', color: 0xff3b9a },
    { name: 'NOVA-9', color: 0x39ff14 },
    { name: 'PULSE', color: 0xff9f1c },
    { name: 'SPECTRE', color: 0x9d4edd },
    { name: 'KAIJU', color: 0x00d2ff },
    { name: 'BLITZ', color: 0xff5555 },
    { name: 'PHANTOM', color: 0x00ffaa },
    { name: 'VOLT', color: 0xffe600 },
    { name: 'APEX', color: 0xff70a6 }
  ];

  const TRAIL_STYLES = [
    {
      id: 'neon',
      name: '기본 네온',
      icon: '⚡',
      cssColor: '#00f0ff',
      price: 0,
      desc: '오토바이 색상의 기본 4초 네온 빛 벽'
    },
    {
      id: 'fire',
      name: '불꽃 꼬리',
      icon: '🔥',
      cssColor: '#ff5500',
      price: 300,
      desc: '이글거리는 화염 벽과 타오르는 불꽃 파티클'
    },
    {
      id: 'water',
      name: '물결 꼬리',
      icon: '💧',
      cssColor: '#00c8ff',
      price: 450,
      desc: '파도처럼 출렁이는 물결 벽과 물보라'
    },
    {
      id: 'flower',
      name: '꽃잎 꼬리',
      icon: '🌸',
      cssColor: '#ff77bb',
      price: 650,
      desc: '화사한 벚꽃빛 벽과 흩날리는 꽃잎'
    },
    {
      id: 'leaf',
      name: '나뭇잎 바람',
      icon: '🍃',
      cssColor: '#4dff88',
      price: 900,
      desc: '에메랄드 바람 벽과 춤추는 나뭇잎'
    },
    {
      id: 'dragon',
      name: '드래곤 오라',
      icon: '🐉',
      cssColor: '#ffd700',
      price: 1600,
      desc: '황금과 진홍빛 용의 비늘 벽과 용염 오라'
    }
  ];

  const STORAGE_KEY = 'neon_cycle_survival_save_v1';
  let saveData = loadSave();

  function loadSave() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          coins: typeof parsed.coins === 'number' ? parsed.coins : 0,
          unlocked: Array.isArray(parsed.unlocked) ? parsed.unlocked : ['standard'],
          equipped: typeof parsed.equipped === 'string' ? parsed.equipped : 'standard',
          unlockedTrails: Array.isArray(parsed.unlockedTrails) ? parsed.unlockedTrails : ['neon'],
          equippedTrail: typeof parsed.equippedTrail === 'string' ? parsed.equippedTrail : 'neon'
        };
      }
    } catch (_) {}
    return {
      coins: 0,
      unlocked: ['standard'],
      equipped: 'standard',
      unlockedTrails: ['neon'],
      equippedTrail: 'neon'
    };
  }

  function persistSave() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saveData));
    } catch (_) {}
  }

  function getEquippedTier() {
    return BIKE_TIERS.find(t => t.id === saveData.equipped) || BIKE_TIERS[0];
  }

  function getEquippedTrail() {
    return TRAIL_STYLES.find(t => t.id === saveData.equippedTrail) || TRAIL_STYLES[0];
  }

  // =========================================================
  // 2. WEB AUDIO SYNTHESIZER (ENGINE + CRASH + FX)
  // =========================================================
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.engineOsc1 = null;
      this.engineOsc2 = null;
      this.engineGain = null;
      this.engineFilter = null;
      this.running = false;
    }

    init() {
      if (this.ctx) {
        if (this.ctx.state === 'suspended') this.ctx.resume();
        return;
      }
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();

      this.engineOsc1 = this.ctx.createOscillator();
      this.engineOsc2 = this.ctx.createOscillator();
      this.engineFilter = this.ctx.createBiquadFilter();
      this.engineGain = this.ctx.createGain();

      this.engineOsc1.type = 'sawtooth';
      this.engineOsc2.type = 'triangle';
      this.engineOsc1.frequency.value = 65;
      this.engineOsc2.frequency.value = 130;

      this.engineFilter.type = 'lowpass';
      this.engineFilter.frequency.value = 280;
      this.engineFilter.Q.value = 3.5;

      this.engineGain.gain.value = 0.0;

      this.engineOsc1.connect(this.engineFilter);
      this.engineOsc2.connect(this.engineFilter);
      this.engineFilter.connect(this.engineGain);
      this.engineGain.connect(this.ctx.destination);

      this.engineOsc1.start();
      this.engineOsc2.start();

      // Tire skid (drift squeal): looping noise + wobbling squeal tone
      const skidLen = this.ctx.sampleRate * 2;
      const skidBuf = this.ctx.createBuffer(1, skidLen, this.ctx.sampleRate);
      const skidData = skidBuf.getChannelData(0);
      for (let i = 0; i < skidLen; i++) skidData[i] = Math.random() * 2 - 1;
      this.skidNoise = this.ctx.createBufferSource();
      this.skidNoise.buffer = skidBuf;
      this.skidNoise.loop = true;
      this.skidFilter = this.ctx.createBiquadFilter();
      this.skidFilter.type = 'bandpass';
      this.skidFilter.frequency.value = 1700;
      this.skidFilter.Q.value = 4.5;

      this.skidTone = this.ctx.createOscillator();
      this.skidTone.type = 'sawtooth';
      this.skidTone.frequency.value = 980;
      this.skidToneFilter = this.ctx.createBiquadFilter();
      this.skidToneFilter.type = 'bandpass';
      this.skidToneFilter.frequency.value = 1150;
      this.skidToneFilter.Q.value = 8;
      this.skidToneGain = this.ctx.createGain();
      this.skidToneGain.gain.value = 0.35;
      this.skidLfo = this.ctx.createOscillator();
      this.skidLfo.frequency.value = 13;
      this.skidLfoGain = this.ctx.createGain();
      this.skidLfoGain.gain.value = 55;
      this.skidLfo.connect(this.skidLfoGain);
      this.skidLfoGain.connect(this.skidTone.frequency);

      this.skidGain = this.ctx.createGain();
      this.skidGain.gain.value = 0;
      this.skidNoise.connect(this.skidFilter);
      this.skidFilter.connect(this.skidGain);
      this.skidTone.connect(this.skidToneFilter);
      this.skidToneFilter.connect(this.skidToneGain);
      this.skidToneGain.connect(this.skidGain);
      this.skidGain.connect(this.ctx.destination);
      this.skidNoise.start();
      this.skidTone.start();
      this.skidLfo.start();

      this.running = true;
    }

    updateSkid(intensity) {
      if (!this.ctx || !this.running) return;
      const now = this.ctx.currentTime;
      const k = Math.max(0, Math.min(1, intensity));
      // Fast attack, slightly slower release so the screech tails off
      this.skidGain.gain.setTargetAtTime(k * 0.16, now, k > 0 ? 0.03 : 0.09);
      this.skidFilter.frequency.setTargetAtTime(1400 + k * 900 + Math.random() * 250, now, 0.05);
      this.skidTone.frequency.setTargetAtTime(880 + k * 260, now, 0.08);
    }

    playCountdownBeep(isGo) {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(isGo ? 1046 : 523, now);
      const dur = isGo ? 0.55 : 0.22;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.12, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    }

    playVictory() {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const notes = [523, 659, 784, 1046, 784, 1046, 1318];
      const times = [0, 0.12, 0.24, 0.36, 0.56, 0.68, 0.84];
      notes.forEach((f, i) => {
        const t = now + times[i];
        const dur = i === notes.length - 1 ? 0.9 : 0.18;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(0.16, t + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + dur + 0.02);
      });
    }

    playFirework() {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const len = Math.floor(this.ctx.sampleRate * 0.4);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        // Crackly pops: sparse random impulses decaying over time
        d[i] = (Math.random() < 0.08 ? (Math.random() * 2 - 1) : 0) * Math.exp(-i / (this.ctx.sampleRate * 0.12));
      }
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      const hp = this.ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 1200;
      const gain = this.ctx.createGain();
      gain.gain.value = 0.22;
      src.connect(hp);
      hp.connect(gain);
      gain.connect(this.ctx.destination);
      src.start(now);
    }

    updateEngine(speedRatio, isBoosting, isWheelie, active) {
      if (!this.ctx || !this.running) return;
      const now = this.ctx.currentTime;
      if (!active) {
        this.engineGain.gain.setTargetAtTime(0, now, 0.08);
        return;
      }
      const baseFreq = 58 + speedRatio * 95 + (isBoosting ? 38 : 0) + (isWheelie ? 14 : 0);
      this.engineOsc1.frequency.setTargetAtTime(baseFreq, now, 0.05);
      this.engineOsc2.frequency.setTargetAtTime(baseFreq * 2.02, now, 0.05);
      this.engineFilter.frequency.setTargetAtTime(240 + speedRatio * 680 + (isBoosting ? 500 : 0), now, 0.06);
      this.engineGain.gain.setTargetAtTime(0.055 + speedRatio * 0.045, now, 0.05);
    }

    playCrash() {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      // Noise burst (shattering metal/neon)
      const bufferSize = this.ctx.sampleRate * 0.55;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.ctx.sampleRate * 0.14));
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(950, now);
      filter.frequency.exponentialRampToValueAtTime(120, now + 0.5);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.32, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.52);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      noise.start(now);

      // Sub impact thud
      const sub = this.ctx.createOscillator();
      const subGain = this.ctx.createGain();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(140, now);
      sub.frequency.exponentialRampToValueAtTime(32, now + 0.35);
      subGain.gain.setValueAtTime(0.35, now);
      subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
      sub.connect(subGain);
      subGain.connect(this.ctx.destination);
      sub.start(now);
      sub.stop(now + 0.4);
    }

    playTurn90() {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(360, now);
      osc.frequency.exponentialRampToValueAtTime(640, now + 0.08);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.11);
    }

    playBoost() {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.22);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.26);
    }

    playCoin() {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.setValueAtTime(1320, now + 0.06);
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.19);
    }

    playPowerup() {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(980, now + 0.22);
      gain.gain.setValueAtTime(0.13, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.27);
    }
  }

  const sound = new SoundEngine();

  // =========================================================
  // 3. THREE.JS SCENE SETUP
  // =========================================================
  const container = document.getElementById('game-container');
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x040711);
  scene.fog = new THREE.FogExp2(0x040711, 0.0042);

  const camera = new THREE.PerspectiveCamera(68, window.innerWidth / window.innerHeight, 0.2, 600);
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, window.TEO_TOUCH ? 1.5 : 2));
  container.appendChild(renderer.domElement);

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // Lights
  const ambientLight = new THREE.AmbientLight(0x3a4f7a, 1.3);
  scene.add(ambientLight);
  const dirLight = new THREE.DirectionalLight(0xaad8ff, 1.4);
  dirLight.position.set(40, 90, 30);
  scene.add(dirLight);

  // Arena constants & Maps
  const INITIAL_RADIUS = 135;
  const MIN_RADIUS = 34;
  const MATCH_DURATION = 60.0;
  const WALL_LIFETIME = 4.0;
  const BLUE_ZONE_LIFETIME = 3.2;
  const DECK_Y = 6.5;
  const DECK_RADIUS = 44;
  const RAMP_OUTER = 74;
  const RAMP_INNER = 42;
  const RAMP_HALF_W = 6.5;

  const MAPS = [
    { id: 'circle', name: '원형 아레나', sub: '클래식', icon: '⭕', color: 0x00f0ff },
    { id: 'square', name: '사각 그리드', sub: '직각 턴', icon: '⬜', color: 0x00ffaa },
    { id: 'hexagon', name: '육각 돔', sub: '6각 전장', icon: '⬡', color: 0xb84dff },
    { id: 'two_tier', name: '2층 브릿지', sub: '입체 복층', icon: '🏗️', color: 0xff9f1c },
    { id: 'cross', name: '크로스 존', sub: '십자 난투', icon: '➕', color: 0xff2a55 }
  ];
  let selectedMapId = 'circle';

  // Floor & Grid
  const floorGeo = new THREE.CircleGeometry(INITIAL_RADIUS + 40, 72);
  floorGeo.rotateX(-Math.PI / 2);
  const floorMat = new THREE.MeshStandardMaterial({
    color: 0x070c18,
    roughness: 0.75,
    metalness: 0.35
  });
  const floorMesh = new THREE.Mesh(floorGeo, floorMat);
  scene.add(floorMesh);

  const gridHelper = new THREE.GridHelper(320, 48, 0x00aaff, 0x0e1d3a);
  gridHelper.position.y = 0.02;
  scene.add(gridHelper);

  // Dynamic Arena Group (boundary + 2nd floor / ramps)
  const arenaGroup = new THREE.Group();
  scene.add(arenaGroup);
  let boundaryMesh = null;
  let boundaryRing = null;
  let crossWallMeshes = [];

  function buildArenaGeometry(mapId) {
    while (arenaGroup.children.length > 0) {
      const ch = arenaGroup.children[0];
      arenaGroup.remove(ch);
    }
    boundaryMesh = null;
    boundaryRing = null;
    crossWallMeshes = [];

    const mapMeta = MAPS.find(m => m.id === mapId) || MAPS[0];
    const bMat = new THREE.MeshBasicMaterial({
      color: mapMeta.color,
      transparent: true,
      opacity: 0.36,
      side: THREE.DoubleSide
    });
    const rMat = new THREE.MeshBasicMaterial({ color: mapMeta.color, side: THREE.DoubleSide });

    if (mapId === 'circle' || mapId === 'two_tier') {
      const bGeo = new THREE.CylinderGeometry(1, 1, 7.5, 72, 1, true);
      boundaryMesh = new THREE.Mesh(bGeo, bMat);
      boundaryMesh.position.y = 3.75;
      arenaGroup.add(boundaryMesh);

      const rGeo = new THREE.RingGeometry(0.985, 1.0, 72);
      rGeo.rotateX(-Math.PI / 2);
      boundaryRing = new THREE.Mesh(rGeo, rMat);
      boundaryRing.position.y = 0.05;
      arenaGroup.add(boundaryRing);
    } else if (mapId === 'square') {
      const s = 0.88 * Math.SQRT2;
      const bGeo = new THREE.CylinderGeometry(s, s, 7.5, 4, 1, true);
      bGeo.rotateY(Math.PI / 4);
      boundaryMesh = new THREE.Mesh(bGeo, bMat);
      boundaryMesh.position.y = 3.75;
      arenaGroup.add(boundaryMesh);

      const rGeo = new THREE.RingGeometry(s * 0.985, s, 4);
      rGeo.rotateX(-Math.PI / 2);
      rGeo.rotateY(Math.PI / 4);
      boundaryRing = new THREE.Mesh(rGeo, rMat);
      boundaryRing.position.y = 0.05;
      arenaGroup.add(boundaryRing);
    } else if (mapId === 'hexagon') {
      // Apothem = 0.9 => circumradius = 0.9 / cos(PI/6) = 1.0392
      const hR = 0.9 / Math.cos(Math.PI / 6);
      const bGeo = new THREE.CylinderGeometry(hR, hR, 7.5, 6, 1, true);
      bGeo.rotateY(Math.PI / 6);
      boundaryMesh = new THREE.Mesh(bGeo, bMat);
      boundaryMesh.position.y = 3.75;
      arenaGroup.add(boundaryMesh);

      const rGeo = new THREE.RingGeometry(hR * 0.985, hR, 6);
      rGeo.rotateX(-Math.PI / 2);
      rGeo.rotateY(Math.PI / 6);
      boundaryRing = new THREE.Mesh(rGeo, rMat);
      boundaryRing.position.y = 0.05;
      arenaGroup.add(boundaryRing);
    } else if (mapId === 'cross') {
      // 12 segments forming a '+' shape normalized to radius=1
      const L = 0.96;
      const W = 0.44;
      const pts = [
        [-W, -L], [W, -L], [W, -W], [L, -W], [L, W], [W, W],
        [W, L], [-W, L], [-W, W], [-L, W], [-L, -W], [-W, -W]
      ];
      const segGeo = new THREE.BoxGeometry(1, 7.5, 0.25);
      for (let i = 0; i < pts.length; i++) {
        const [x1, z1] = pts[i];
        const [x2, z2] = pts[(i + 1) % pts.length];
        const mesh = new THREE.Mesh(segGeo, bMat);
        arenaGroup.add(mesh);
        crossWallMeshes.push({ mesh, x1, z1, x2, z2 });
      }
    }

    // 2nd Floor Deck & 4 Ramps for Two-Tier Map
    if (mapId === 'two_tier') {
      const deckGeo = new THREE.CylinderGeometry(DECK_RADIUS, DECK_RADIUS, 0.5, 48);
      const deckMat = new THREE.MeshStandardMaterial({
        color: 0x0c1a33,
        emissive: 0x002244,
        emissiveIntensity: 0.45,
        roughness: 0.3,
        metalness: 0.6,
        transparent: true,
        opacity: 0.88
      });
      const deckMesh = new THREE.Mesh(deckGeo, deckMat);
      deckMesh.position.y = DECK_Y - 0.25;
      arenaGroup.add(deckMesh);

      const deckRimGeo = new THREE.RingGeometry(DECK_RADIUS - 0.9, DECK_RADIUS, 48);
      deckRimGeo.rotateX(-Math.PI / 2);
      const deckRim = new THREE.Mesh(deckRimGeo, new THREE.MeshBasicMaterial({ color: 0xff9f1c, side: THREE.DoubleSide }));
      deckRim.position.y = DECK_Y + 0.03;
      arenaGroup.add(deckRim);

      // Support pillars
      const pillarGeo = new THREE.CylinderGeometry(1.1, 1.1, DECK_Y, 12);
      const pillarMat = new THREE.MeshStandardMaterial({ color: 0x1a2847, emissive: 0xff9f1c, emissiveIntensity: 0.35 });
      [[-24, -24], [24, -24], [-24, 24], [24, 24]].forEach(([px, pz]) => {
        const p = new THREE.Mesh(pillarGeo, pillarMat);
        p.position.set(px, DECK_Y / 2, pz);
        arenaGroup.add(p);
      });

      // 4 Ramps along +X, -X, +Z, -Z
      const rampLen = Math.hypot(RAMP_OUTER - RAMP_INNER, DECK_Y);
      const rampSlope = Math.atan2(DECK_Y, RAMP_OUTER - RAMP_INNER);
      const rampGeo = new THREE.BoxGeometry(RAMP_HALF_W * 2, 0.4, rampLen);
      const rampMat = new THREE.MeshStandardMaterial({
        color: 0x162b4d,
        emissive: 0xff9f1c,
        emissiveIntensity: 0.42,
        roughness: 0.35
      });

      const rampAngles = [0, Math.PI / 2, Math.PI, -Math.PI / 2];
      rampAngles.forEach(ang => {
        const midR = (RAMP_OUTER + RAMP_INNER) / 2;
        const ramp = new THREE.Mesh(rampGeo, rampMat);
        ramp.position.set(Math.sin(ang) * midR, DECK_Y / 2 - 0.15, Math.cos(ang) * midR);
        ramp.rotation.y = ang;
        ramp.rotation.x = rampSlope;
        arenaGroup.add(ramp);
      });
    }
  }

  function updateBoundaryVisuals(radius) {
    if (boundaryMesh) boundaryMesh.scale.set(radius, 1, radius);
    if (boundaryRing) boundaryRing.scale.set(radius, radius, 1);
    for (let i = 0; i < crossWallMeshes.length; i++) {
      const cw = crossWallMeshes[i];
      const x1 = cw.x1 * radius;
      const z1 = cw.z1 * radius;
      const x2 = cw.x2 * radius;
      const z2 = cw.z2 * radius;
      const len = Math.hypot(x2 - x1, z2 - z1);
      cw.mesh.scale.set(len, 1, 1);
      cw.mesh.position.set((x1 + x2) / 2, 3.75, (z1 + z2) / 2);
      cw.mesh.rotation.y = -Math.atan2(z2 - z1, x2 - x1);
    }
  }

  function clampToArena(x, z, radius, mapId, margin = 1.2) {
    if (mapId === 'square') {
      const lim = radius * 0.88 - margin;
      return {
        x: Math.max(-lim, Math.min(lim, x)),
        z: Math.max(-lim, Math.min(lim, z))
      };
    }
    if (mapId === 'hexagon') {
      const apothem = radius * 0.9 - margin;
      let cx = x;
      let cz = z;
      for (let k = 0; k < 6; k++) {
        const ang = (k * Math.PI) / 3;
        const nx = Math.cos(ang);
        const nz = Math.sin(ang);
        const d = cx * nx + cz * nz;
        if (d > apothem) {
          cx -= (d - apothem) * nx;
          cz -= (d - apothem) * nz;
        }
      }
      return { x: cx, z: cz };
    }
    if (mapId === 'cross') {
      const L = radius * 0.96 - margin;
      const W = radius * 0.44 - margin;
      let cx = Math.max(-L, Math.min(L, x));
      let cz = Math.max(-L, Math.min(L, z));
      if (Math.abs(cx) > W && Math.abs(cz) > W) {
        const dx = Math.abs(cx) - W;
        const dz = Math.abs(cz) - W;
        if (dx < dz) cx = Math.sign(cx) * W;
        else cz = Math.sign(cz) * W;
      }
      return { x: cx, z: cz };
    }
    // circle / two_tier
    const dist = Math.hypot(x, z);
    const maxD = radius - margin;
    if (dist > maxD) {
      return { x: (x / dist) * maxD, z: (z / dist) * maxD };
    }
    return { x, z };
  }

  function isInsideArena(x, z, radius, mapId, margin = 2.0) {
    const clamped = clampToArena(x, z, radius, mapId, margin);
    return Math.hypot(x - clamped.x, z - clamped.z) < 0.05;
  }

  function getSurfaceHeight(x, z, currentY, mapId) {
    if (mapId !== 'two_tier') return 0;
    // Check 4 ramps (+X, -X, +Z, -Z)
    if (Math.abs(x) <= RAMP_HALF_W && Math.abs(z) >= RAMP_INNER && Math.abs(z) <= RAMP_OUTER) {
      return DECK_Y * ((RAMP_OUTER - Math.abs(z)) / (RAMP_OUTER - RAMP_INNER));
    }
    if (Math.abs(z) <= RAMP_HALF_W && Math.abs(x) >= RAMP_INNER && Math.abs(x) <= RAMP_OUTER) {
      return DECK_Y * ((RAMP_OUTER - Math.abs(x)) / (RAMP_OUTER - RAMP_INNER));
    }
    // Check 2nd floor deck (only land/stay on top if already elevated >= 3.0)
    if (Math.hypot(x, z) <= DECK_RADIUS && currentY >= 3.0) {
      return DECK_Y;
    }
    return 0;
  }

  buildArenaGeometry(selectedMapId);
  updateBoundaryVisuals(INITIAL_RADIUS);

  // =========================================================
  // 4. 3D NEON MOTORCYCLE BUILDER
  // =========================================================
  function createBikeMesh(colorHex, isRainbow = false) {
    const root = new THREE.Group();
    const tiltGroup = new THREE.Group(); // Left/Right lean
    const pitchGroup = new THREE.Group(); // Wheelie pitch around rear wheel
    // Rear wheel is at z = +0.95 (since forward is -Z), so pivot around (0, 0.45, 0.95)
    pitchGroup.position.set(0, 0.45, 0.95);
    const bikeBody = new THREE.Group();
    bikeBody.position.set(0, -0.45, -0.95);

    const neonMat = new THREE.MeshStandardMaterial({
      color: colorHex,
      emissive: colorHex,
      emissiveIntensity: 0.95,
      roughness: 0.2,
      metalness: 0.6
    });
    const darkMat = new THREE.MeshStandardMaterial({
      color: 0x111726,
      roughness: 0.35,
      metalness: 0.85
    });
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x051525,
      emissive: 0x003355,
      emissiveIntensity: 0.4,
      transparent: true,
      opacity: 0.72,
      roughness: 0.1,
      metalness: 0.9
    });
    const headlightMat = new THREE.MeshBasicMaterial({ color: 0xe6ffff });

    // Wheels (wider rear racing tire + glowing rims & hubs)
    const frontWheelGeo = new THREE.CylinderGeometry(0.44, 0.44, 0.24, 20);
    frontWheelGeo.rotateZ(Math.PI / 2);
    const rearWheelGeo = new THREE.CylinderGeometry(0.47, 0.47, 0.34, 20);
    rearWheelGeo.rotateZ(Math.PI / 2);
    const rimGeo = new THREE.TorusGeometry(0.37, 0.055, 10, 24);
    rimGeo.rotateY(Math.PI / 2);
    const hubGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.36, 12);
    hubGeo.rotateZ(Math.PI / 2);

    const frontWheel = new THREE.Mesh(frontWheelGeo, darkMat);
    frontWheel.position.set(0, 0.44, -0.95);
    const frontRim = new THREE.Mesh(rimGeo, neonMat);
    frontRim.position.set(0, 0.44, -0.95);
    const frontHub = new THREE.Mesh(hubGeo, neonMat);
    frontHub.position.set(0, 0.44, -0.95);

    const rearWheel = new THREE.Mesh(rearWheelGeo, darkMat);
    rearWheel.position.set(0, 0.47, 0.95);
    const rearRim = new THREE.Mesh(rimGeo, neonMat);
    rearRim.position.set(0, 0.47, 0.95);
    const rearHub = new THREE.Mesh(hubGeo, neonMat);
    rearHub.position.set(0, 0.47, 0.95);

    // Front Fork & Handlebars
    const forkGeo = new THREE.CylinderGeometry(0.045, 0.045, 0.72, 8);
    const forkL = new THREE.Mesh(forkGeo, darkMat);
    forkL.position.set(-0.15, 0.72, -0.78);
    forkL.rotation.x = 0.42;
    const forkR = new THREE.Mesh(forkGeo, darkMat);
    forkR.position.set(0.15, 0.72, -0.78);
    forkR.rotation.x = 0.42;

    const handleBarGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.78, 8);
    handleBarGeo.rotateZ(Math.PI / 2);
    const handleBar = new THREE.Mesh(handleBarGeo, neonMat);
    handleBar.position.set(0, 1.04, -0.58);

    // Main Chassis & Fuel Tank
    const chassisGeo = new THREE.BoxGeometry(0.46, 0.42, 1.85);
    const chassis = new THREE.Mesh(chassisGeo, darkMat);
    chassis.position.set(0, 0.66, 0.02);

    const tankGeo = new THREE.BoxGeometry(0.42, 0.24, 0.72);
    const tank = new THREE.Mesh(tankGeo, darkMat);
    tank.position.set(0, 0.92, -0.25);
    tank.rotation.x = -0.15;

    // Neon Side Trim & Tail Wing
    const stripGeo = new THREE.BoxGeometry(0.52, 0.1, 1.7);
    const strip = new THREE.Mesh(stripGeo, neonMat);
    strip.position.set(0, 0.72, 0.05);

    const tailGeo = new THREE.BoxGeometry(0.32, 0.16, 0.58);
    const tail = new THREE.Mesh(tailGeo, darkMat);
    tail.position.set(0, 0.92, 0.85);
    tail.rotation.x = -0.32;

    // Twin Exhaust Pipes + Glowing Thrusters
    const exhaustGeo = new THREE.CylinderGeometry(0.06, 0.08, 0.52, 10);
    exhaustGeo.rotateX(Math.PI / 2);
    const exhaustL = new THREE.Mesh(exhaustGeo, darkMat);
    exhaustL.position.set(-0.2, 0.58, 1.02);
    const exhaustR = new THREE.Mesh(exhaustGeo, darkMat);
    exhaustR.position.set(0.2, 0.58, 1.02);

    const thrusterGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.08, 10);
    thrusterGeo.rotateX(Math.PI / 2);
    const thrusterL = new THREE.Mesh(thrusterGeo, neonMat);
    thrusterL.position.set(-0.2, 0.58, 1.28);
    const thrusterR = new THREE.Mesh(thrusterGeo, neonMat);
    thrusterR.position.set(0.2, 0.58, 1.28);

    // Aerodynamic Front Cowl + Windshield + Headlight
    const cowlGeo = new THREE.BoxGeometry(0.42, 0.34, 0.76);
    const cowl = new THREE.Mesh(cowlGeo, neonMat);
    cowl.position.set(0, 0.86, -0.72);
    cowl.rotation.x = 0.34;

    const shieldWindGeo = new THREE.BoxGeometry(0.34, 0.28, 0.06);
    const windshield = new THREE.Mesh(shieldWindGeo, glassMat);
    windshield.position.set(0, 1.08, -0.68);
    windshield.rotation.x = -0.72;

    const headlightGeo = new THREE.BoxGeometry(0.28, 0.1, 0.08);
    const headlight = new THREE.Mesh(headlightGeo, headlightMat);
    headlight.position.set(0, 0.82, -1.08);

    // Rider Silhouette + Neon Spine + Helmet with Glowing Visor
    const torsoGeo = new THREE.BoxGeometry(0.42, 0.56, 0.34);
    const torso = new THREE.Mesh(torsoGeo, darkMat);
    torso.position.set(0, 1.18, 0.14);
    torso.rotation.x = -0.45;

    const spineGeo = new THREE.BoxGeometry(0.1, 0.44, 0.08);
    const spine = new THREE.Mesh(spineGeo, neonMat);
    spine.position.set(0, 1.22, 0.3);
    spine.rotation.x = -0.45;

    const headGeo = new THREE.SphereGeometry(0.21, 16, 14);
    const head = new THREE.Mesh(headGeo, darkMat);
    head.position.set(0, 1.52, -0.05);

    const visorGeo = new THREE.BoxGeometry(0.32, 0.12, 0.22);
    const visor = new THREE.Mesh(visorGeo, neonMat);
    visor.position.set(0, 1.52, -0.17);

    bikeBody.add(
      frontWheel, frontRim, frontHub,
      rearWheel, rearRim, rearHub,
      forkL, forkR, handleBar,
      chassis, tank, strip, tail,
      exhaustL, exhaustR, thrusterL, thrusterR,
      cowl, windshield, headlight,
      torso, spine, head, visor
    );
    pitchGroup.add(bikeBody);
    tiltGroup.add(pitchGroup);
    root.add(tiltGroup);

    const shieldGeo = new THREE.SphereGeometry(1.75, 18, 14);
    const shieldMat = new THREE.MeshBasicMaterial({
      color: 0x00ff99,
      transparent: true,
      opacity: 0.28,
      wireframe: true
    });
    const shieldMesh = new THREE.Mesh(shieldGeo, shieldMat);
    shieldMesh.position.set(0, 0.9, 0);
    shieldMesh.visible = false;
    root.add(shieldMesh);

    return { root, tiltGroup, pitchGroup, neonMat, shieldMesh, isRainbow };
  }

  // =========================================================
  // 5. GAME STATE & ENTITIES
  // =========================================================
  let gameState = 'lobby'; // 'lobby' | 'playing' | 'ended'
  let isPracticeMode = false;
  let isObbyMode = false;
  let lastPlayMode = 'survival'; // 'survival' | 'practice' | 'obby'
  let racers = [];
  let lightWalls = [];
  let blueZones = [];
  let particles = [];
  let pickups = [];
  let obbyObstacles = [];
  let obbyPads = [];
  const obbyGroup = new THREE.Group();
  scene.add(obbyGroup);
  const OBBY_LENGTH = 580;
  const OBBY_HALF_W = 18;
  let pickupSpawnTimer = 0;
  let timeLeft = MATCH_DURATION;
  let elapsedMatch = 0;
  let currentRadius = INITIAL_RADIUS;

  // Start-light countdown (racers frozen until GO)
  const COUNTDOWN_DURATION = 3.0;
  let countdownTimer = 0;
  let countdownStep = -1;
  let goFlashTimer = 0;
  let pendingStartBanner = null;

  // Camera modes: chase (default) / wide (high & far) / top (overhead)
  const CAMERA_MODES = [
    { id: 'chase', label: '기본 추적' },
    { id: 'wide', label: '와이드' },
    { id: 'top', label: '탑뷰' }
  ];
  let cameraModeIdx = Math.max(0, CAMERA_MODES.findIndex(m => m.id === localStorage.getItem('neon_cycle_camera_mode')));
  let spectateIdx = 0;
  const camLook = new THREE.Vector3();

  // Victory celebration
  let celebrateTimer = 0;
  let celebrateAngle = 0;
  let fireworkTimer = 0;
  let celebrateDone = null;
  let celebrateTarget = null;

  // Shared geometries for trails & pickups
  const wallBoxGeo = new THREE.BoxGeometry(0.32, 1.55, 1);
  const blueZoneGeo = new THREE.CylinderGeometry(1.45, 1.45, 0.14, 14);
  const particleGeo = new THREE.BoxGeometry(0.28, 0.28, 0.28);
  const coinGeo = new THREE.CylinderGeometry(0.85, 0.85, 0.22, 18);
  coinGeo.rotateX(Math.PI / 2);
  const itemGeo = new THREE.OctahedronGeometry(0.95, 0);

  // Input tracking
  const keys = {};
  let shiftHeld = false;
  let ctrlHeld = false;
  let qPressedLast = false;
  let ePressedLast = false;

  window.addEventListener('keydown', (e) => {
    const code = e.code;
    keys[code] = true;
    shiftHeld = e.shiftKey || !!(keys['ShiftLeft'] || keys['ShiftRight']);
    ctrlHeld = e.ctrlKey || !!(keys['ControlLeft'] || keys['ControlRight']);
    if (code === 'Escape' && gameState === 'playing' && (isPracticeMode || isObbyMode)) {
      exitPracticeToLobby();
    }
    if (gameState === 'playing' && !e.repeat) {
      if (code === 'KeyC') cycleCameraMode();
      // While spectating (player eliminated): ←/→ or Tab switches the watched rider
      const p = racers[0];
      if (p && !p.alive && (code === 'ArrowLeft' || code === 'ArrowRight' || code === 'Tab')) {
        cycleSpectate(code === 'ArrowLeft' ? -1 : 1);
      }
    }
    if (gameState === 'playing' && ['Space', 'Tab', 'ControlLeft', 'ControlRight', 'ShiftLeft', 'ShiftRight', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(code)) {
      e.preventDefault();
    }
  });

  window.addEventListener('keyup', (e) => {
    keys[e.code] = false;
    shiftHeld = e.shiftKey || !!(keys['ShiftLeft'] || keys['ShiftRight']);
    ctrlHeld = e.ctrlKey || !!(keys['ControlLeft'] || keys['ControlRight']);
  });

  window.addEventListener('blur', () => {
    Object.keys(keys).forEach(k => { keys[k] = false; });
    shiftHeld = false;
    ctrlHeld = false;
  });

  function createRacer({ id, name, isPlayer, colorHex, isRainbow, trailStyle = 'neon', stats, startAngle, startRadius }) {
    const meshObj = createBikeMesh(colorHex, isRainbow);
    const x = Math.cos(startAngle) * startRadius;
    const z = Math.sin(startAngle) * startRadius;
    // Face inward toward center
    const heading = Math.atan2(-x, -z);
    meshObj.root.position.set(x, 0, z);
    meshObj.root.rotation.y = heading;
    scene.add(meshObj.root);

    return {
      id,
      name,
      isPlayer,
      colorHex,
      isRainbow,
      trailStyle,
      stats,
      meshObj,
      x,
      y: 0,
      vy: 0,
      z,
      heading, // 0 faces -Z, +PI/2 faces -X (Three.js rotation.y convention: forward = (-sin(h), -cos(h)))
      speed: 24,
      alive: true,
      kills: 0,
      survivalTime: 0,
      // Trail sampling
      lastWallX: x,
      lastWallY: 0,
      lastWallZ: z,
      lastBlueX: x,
      lastBlueZ: z,
      // Boost
      boostGauge: 60,
      isBoosting: false,
      boostCooldown: 0,
      // Wheelie
      isWheelie: false,
      wheelieActiveTime: 0,
      wheelieCooldown: 0,
      // Visual lean / drift
      leanAngle: 0,
      driftSlipAngle: 0,
      isDrifting: false,
      slowedTimer: 0,
      turn90Cooldown: 0,
      // Coins & Power-ups
      collectedCoins: 0,
      shieldTimer: 0,
      overdriveTimer: 0,
      obbySpeedTimer: 0,
      obbyPadCooldown: 0,
      obbyFinished: false,
      obbyFinishTime: 0,
      // AI memory
      aiDecisionTimer: 0,
      aiSteer: 0
    };
  }

  function clearWorldEntities() {
    clearSparks();
    for (const r of racers) {
      scene.remove(r.meshObj.root);
    }
    for (const w of lightWalls) {
      scene.remove(w.mesh);
    }
    for (const b of blueZones) {
      scene.remove(b.mesh);
    }
    for (const p of particles) {
      scene.remove(p.mesh);
    }
    for (const pk of pickups) {
      scene.remove(pk.mesh);
    }
    while (obbyGroup.children.length > 0) {
      obbyGroup.remove(obbyGroup.children[0]);
    }
    racers = [];
    lightWalls = [];
    blueZones = [];
    particles = [];
    pickups = [];
    obbyObstacles = [];
    obbyPads = [];
  }

  function buildObbyCourse() {
    // Track floor
    const trackGeo = new THREE.PlaneGeometry(OBBY_HALF_W * 2, OBBY_LENGTH + 40);
    trackGeo.rotateX(-Math.PI / 2);
    const trackMat = new THREE.MeshStandardMaterial({
      color: 0x0a1224,
      roughness: 0.65,
      metalness: 0.4
    });
    const trackMesh = new THREE.Mesh(trackGeo, trackMat);
    trackMesh.position.set(0, 0.04, -OBBY_LENGTH / 2);
    obbyGroup.add(trackMesh);

    // Side rails
    const railGeo = new THREE.BoxGeometry(0.6, 2.2, OBBY_LENGTH + 40);
    const railMat = new THREE.MeshBasicMaterial({ color: 0xff9f1c, transparent: true, opacity: 0.7 });
    const railL = new THREE.Mesh(railGeo, railMat);
    railL.position.set(-OBBY_HALF_W - 0.3, 1.1, -OBBY_LENGTH / 2);
    const railR = new THREE.Mesh(railGeo, railMat);
    railR.position.set(OBBY_HALF_W + 0.3, 1.1, -OBBY_LENGTH / 2);
    obbyGroup.add(railL, railR);

    // Finish Line Arch
    const archMat = new THREE.MeshBasicMaterial({ color: 0x00ffaa });
    const postGeo = new THREE.BoxGeometry(1.2, 10, 1.2);
    const postL = new THREE.Mesh(postGeo, archMat);
    postL.position.set(-OBBY_HALF_W, 5, -OBBY_LENGTH);
    const postR = new THREE.Mesh(postGeo, archMat);
    postR.position.set(OBBY_HALF_W, 5, -OBBY_LENGTH);
    const topBar = new THREE.Mesh(new THREE.BoxGeometry(OBBY_HALF_W * 2 + 2, 1.6, 1.4), archMat);
    topBar.position.set(0, 10, -OBBY_LENGTH);
    obbyGroup.add(postL, postR, topBar);

    const padGeo = new THREE.BoxGeometry(5.5, 0.22, 6.5);
    const obsMat = new THREE.MeshStandardMaterial({ color: 0xff2a55, emissive: 0xff1144, emissiveIntensity: 0.75 });
    const jumpMat = new THREE.MeshBasicMaterial({ color: 0xffe600 });
    const speedMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
    const slowMat = new THREE.MeshBasicMaterial({ color: 0x9d4edd, transparent: true, opacity: 0.8 });

    // Generate Obstacles, Jump Pads, Speed Pads, Slow Pads, and Coins
    for (let z = -35; z > -OBBY_LENGTH + 20; z -= 22) {
      const idx = Math.round(-z / 22);

      // Obstacles (some moving!)
      const moving = idx % 2 === 0;
      const w = moving ? 7.5 : (6 + (idx % 3) * 2.5);
      const h = 2.6;
      const x = moving ? 0 : ((idx % 3) - 1) * 9.5;
      const obsMesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, 2.4), obsMat);
      obsMesh.position.set(x, h / 2, z);
      obbyGroup.add(obsMesh);
      obbyObstacles.push({
        mesh: obsMesh,
        baseX: x,
        x,
        z,
        halfW: w / 2,
        halfD: 1.2,
        h,
        moveAmp: moving ? 9.5 : 0,
        moveSpeed: 1.8 + (idx % 3) * 0.45,
        phase: idx * 0.9
      });

      // Place Jump Pad right before some obstacles, or Speed / Slow pads!
      const padZ = z + 10.5;
      const padRoll = idx % 3;
      const padX = ((idx * 7) % 3 - 1) * 8.5;
      if (padRoll === 0) {
        const m = new THREE.Mesh(padGeo, jumpMat);
        m.position.set(0, 0.14, padZ);
        obbyGroup.add(m);
        obbyPads.push({ kind: 'jump', x: 0, z: padZ, halfW: 3.0, halfD: 3.5 });
      } else if (padRoll === 1) {
        const m = new THREE.Mesh(padGeo, speedMat);
        m.position.set(padX, 0.14, padZ);
        obbyGroup.add(m);
        obbyPads.push({ kind: 'speed', x: padX, z: padZ, halfW: 3.0, halfD: 3.5 });
      } else {
        const m = new THREE.Mesh(padGeo, slowMat);
        m.position.set(-padX, 0.14, padZ);
        obbyGroup.add(m);
        obbyPads.push({ kind: 'slow', x: -padX, z: padZ, halfW: 3.0, halfD: 3.5 });
      }

      // Coins along the track
      const coinMat = new THREE.MeshStandardMaterial({ color: 0xffd84d, emissive: 0xffd84d, emissiveIntensity: 0.9 });
      const coinMesh = new THREE.Mesh(coinGeo, coinMat);
      const coinX = ((idx % 5) - 2) * 5.2;
      coinMesh.position.set(coinX, 1.05, padZ - 4);
      scene.add(coinMesh);
      pickups.push({ kind: 'coin', colorHex: 0xffd84d, x: coinX, y: 0, z: padZ - 4, mesh: coinMesh, mat: coinMat });
    }
  }

  function spawnPickup(forcedKind = null) {
    let x = 0;
    let z = 0;
    for (let tries = 0; tries < 15; tries++) {
      const angle = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random()) * Math.max(12, currentRadius - 8);
      x = Math.cos(angle) * r;
      z = Math.sin(angle) * r;
      if (isInsideArena(x, z, currentRadius, selectedMapId, 4.0)) break;
    }
    const onSecondFloor = selectedMapId === 'two_tier' && Math.hypot(x, z) <= DECK_RADIUS - 3 && Math.random() < 0.55;
    const baseY = onSecondFloor ? DECK_Y : 0;

    let kind = forcedKind;
    if (!kind) {
      const roll = Math.random();
      if (roll < 0.65) kind = 'coin';
      else if (roll < 0.78) kind = 'boost';
      else if (roll < 0.90) kind = 'shield';
      else kind = 'overdrive';
    }

    let colorHex = 0xffd84d;
    if (kind === 'boost') colorHex = 0x00f0ff;
    else if (kind === 'shield') colorHex = 0x00ff99;
    else if (kind === 'overdrive') colorHex = 0xff2aff;

    const mat = new THREE.MeshStandardMaterial({
      color: colorHex,
      emissive: colorHex,
      emissiveIntensity: 0.9,
      roughness: 0.25,
      metalness: 0.5
    });
    const mesh = new THREE.Mesh(kind === 'coin' ? coinGeo : itemGeo, mat);
    mesh.position.set(x, baseY + 1.05, z);
    scene.add(mesh);

    pickups.push({ kind, colorHex, x, y: baseY, z, mesh, mat });
  }

  function startMatch(mode = 'survival') {
    sound.init();
    clearWorldEntities();

    lastPlayMode = mode;
    isPracticeMode = mode === 'practice';
    isObbyMode = mode === 'obby';
    timeLeft = MATCH_DURATION;
    elapsedMatch = 0;
    currentRadius = INITIAL_RADIUS;
    qPressedLast = false;
    ePressedLast = false;

    const playerTier = getEquippedTier();

    if (isObbyMode) {
      arenaGroup.visible = false;
      buildObbyCourse();

      // Spawn Player + 5 AI lined up at start (z = -4, facing -Z => heading = 0)
      const obbyCount = 6;
      for (let i = 0; i < obbyCount; i++) {
        const isP = i === 0;
        const laneX = (i - (obbyCount - 1) / 2) * 5.2;
        const preset = isP ? null : AI_PRESETS[i - 1];
        const racer = createRacer({
          id: isP ? 'player' : `ai_${i - 1}`,
          name: isP ? 'YOU' : preset.name,
          isPlayer: isP,
          colorHex: isP ? playerTier.colorHex : preset.color,
          isRainbow: isP ? playerTier.rainbow : false,
          trailStyle: isP ? getEquippedTrail().id : 'neon',
          stats: isP ? playerTier : { speedMult: 1.0, accelMult: 1.0, turnMult: 1.0, boostChargeMult: 1.0 },
          startAngle: 0,
          startRadius: 0
        });
        racer.x = laneX;
        racer.z = -4;
        racer.heading = 0;
        racer.lastWallX = laneX;
        racer.lastWallZ = -4;
        racer.meshObj.root.position.set(laneX, 0, -4);
        racer.meshObj.root.rotation.y = 0;
        racers.push(racer);
      }

      gameState = 'playing';
      showOnlyOverlay(null);
      document.getElementById('hud').classList.remove('hidden');
      document.getElementById('btn-exit-practice').classList.remove('hidden');
      hideBanner();
      beginCountdown(['OBBY RACE!', '점프대·가속 발판으로 장애물을 넘어 1등으로 골인하세요!']);
      return;
    }

    arenaGroup.visible = true;
    buildArenaGeometry(selectedMapId);
    updateBoundaryVisuals(currentRadius);

    const totalRacers = isPracticeMode ? 1 : (1 + AI_PRESETS.length);
    const spawnRadius = selectedMapId === 'cross' ? INITIAL_RADIUS * 0.34 : INITIAL_RADIUS * 0.74;

    // Spawn Player at index 0
    racers.push(createRacer({
      id: 'player',
      name: 'YOU',
      isPlayer: true,
      colorHex: playerTier.colorHex,
      isRainbow: playerTier.rainbow,
      trailStyle: getEquippedTrail().id,
      stats: playerTier,
      startAngle: Math.PI / 2,
      startRadius: spawnRadius
    }));

    // Spawn AI racers (skip in Practice Mode)
    if (!isPracticeMode) {
      for (let i = 0; i < AI_PRESETS.length; i++) {
        const preset = AI_PRESETS[i];
        const angle = Math.PI / 2 + ((i + 1) * (Math.PI * 2)) / totalRacers;
        racers.push(createRacer({
          id: `ai_${i}`,
          name: preset.name,
          isPlayer: false,
          colorHex: preset.color,
          isRainbow: false,
          stats: { speedMult: 1.0, accelMult: 1.0, turnMult: 1.0, boostChargeMult: 1.0 },
          startAngle: angle,
          startRadius: spawnRadius
        }));
      }
    }

    gameState = 'playing';
    pickupSpawnTimer = 0;
    for (let i = 0; i < 10; i++) spawnPickup('coin');
    for (let i = 0; i < 4; i++) spawnPickup();
    showOnlyOverlay(null);
    document.getElementById('hud').classList.remove('hidden');
    document.getElementById('btn-exit-practice').classList.toggle('hidden', !isPracticeMode);
    hideBanner();
    beginCountdown(isPracticeMode ? ['PRACTICE MODE', `자유 연습장 · 자폭 없음 · ${window.TEO_TOUCH ? '연습 종료로' : 'ESC로'} 나가기`] : null);
  }

  // =========================================================
  // 5b. START LIGHTS COUNTDOWN · CAMERA MODES · SPECTATE
  // =========================================================
  const startLightsEl = document.getElementById('start-lights');
  const startLightsTextEl = document.getElementById('start-lights-text');
  const lampEls = Array.from(document.querySelectorAll('#start-lights .lamp'));

  function beginCountdown(bannerAfterGo) {
    countdownTimer = COUNTDOWN_DURATION;
    countdownStep = -1;
    goFlashTimer = 0;
    pendingStartBanner = bannerAfterGo;
    spectateIdx = 0;
    const p = racers[0];
    camLook.set(p.x, p.y + 1, p.z);
    lampEls.forEach(l => l.classList.remove('on', 'go'));
    startLightsTextEl.textContent = 'READY';
    startLightsEl.classList.remove('hidden', 'fade');
    updateCameraModeLabel();
  }

  function updateCountdown(dt) {
    countdownTimer -= dt;
    // Step 0,1,2 = red lamps lighting one by one, step 3 = GO (all green)
    const step = countdownTimer > 0 ? Math.min(2, Math.floor(COUNTDOWN_DURATION - countdownTimer)) : 3;
    if (step !== countdownStep) {
      countdownStep = step;
      if (step < 3) {
        lampEls.forEach((l, i) => {
          l.classList.toggle('on', i <= step);
          l.classList.remove('go');
        });
        startLightsTextEl.textContent = String(3 - step);
        sound.playCountdownBeep(false);
      } else {
        lampEls.forEach(l => { l.classList.remove('on'); l.classList.add('go'); });
        startLightsTextEl.textContent = 'GO!';
        sound.playCountdownBeep(true);
        goFlashTimer = 1.0;
        // Starting burst of sparks behind every rider
        racers.forEach(r => {
          const bx = r.x + Math.sin(r.heading) * 1.2;
          const bz = r.z + Math.cos(r.heading) * 1.2;
          spawnSparks(bx, r.y + 0.3, bz, r.colorHex, 18, { speed: 9, up: 5 });
        });
        if (pendingStartBanner) showBanner(pendingStartBanner[0], pendingStartBanner[1]);
        pendingStartBanner = null;
      }
    }
  }

  function updateGoFlash(dt) {
    if (goFlashTimer <= 0) return;
    goFlashTimer -= dt;
    if (goFlashTimer < 0.5) startLightsEl.classList.add('fade');
    if (goFlashTimer <= 0) startLightsEl.classList.add('hidden');
  }

  function cycleCameraMode() {
    cameraModeIdx = (cameraModeIdx + 1) % CAMERA_MODES.length;
    try { localStorage.setItem('neon_cycle_camera_mode', CAMERA_MODES[cameraModeIdx].id); } catch (_) {}
    updateCameraModeLabel();
    showBanner('CAMERA', `${CAMERA_MODES[cameraModeIdx].label} 시점`);
  }

  function updateCameraModeLabel() {
    const el = document.getElementById('hud-camera');
    if (el) el.textContent = `📷 ${CAMERA_MODES[cameraModeIdx].label}${window.TEO_TOUCH ? '' : ' [C]'}`;
  }

  function cycleSpectate(dir) {
    const alive = racers.filter(r => r.alive);
    if (alive.length === 0) return;
    spectateIdx = (spectateIdx + dir + alive.length) % alive.length;
  }

  function getCameraTarget() {
    const player = racers[0];
    if (player.alive) return player;
    const alive = racers.filter(r => r.alive);
    if (alive.length === 0) return player;
    spectateIdx = Math.min(spectateIdx, alive.length - 1);
    return alive[spectateIdx];
  }

  function updateCamera(target, dt) {
    const mode = CAMERA_MODES[cameraModeIdx].id;
    const fx = -Math.sin(target.heading);
    const fz = -Math.cos(target.heading);
    let dX, dY, dZ, lX, lY, lZ;
    let targetFov = target.isBoosting ? 78 : 68;

    if (mode === 'wide') {
      // Higher and farther back: see the riders around and ahead of you
      const dist = target.isBoosting ? 24 : 21;
      dX = target.x - fx * dist;
      dZ = target.z - fz * dist;
      dY = target.y + 15;
      lX = target.x + fx * 12;
      lY = target.y;
      lZ = target.z + fz * 12;
      targetFov = target.isBoosting ? 80 : 72;
    } else if (mode === 'top') {
      // Overhead, north-up (matches the radar): watch the whole fight
      const h = isObbyMode ? 52 : 68;
      dX = target.x;
      dZ = target.z + h * 0.32;
      dY = target.y + h;
      lX = target.x;
      lY = target.y;
      lZ = target.z;
      targetFov = 64;
    } else {
      const dist = target.isBoosting ? 10.8 : 9.4;
      dX = target.x - fx * dist;
      dZ = target.z - fz * dist;
      dY = target.y + 4.6;
      lX = target.x + fx * 6;
      lY = target.y + 1.1;
      lZ = target.z + fz * 6;
    }

    if (camera.aspect < 1) targetFov += 14; // 세로 화면에서는 옆이 더 보이게
    const k = Math.min(1, 9 * dt);
    camera.position.x += (dX - camera.position.x) * k;
    camera.position.y += (dY - camera.position.y) * k;
    camera.position.z += (dZ - camera.position.z) * k;
    camLook.x += (lX - camLook.x) * Math.min(1, 12 * dt);
    camLook.y += (lY - camLook.y) * Math.min(1, 12 * dt);
    camLook.z += (lZ - camLook.z) * Math.min(1, 12 * dt);
    camera.lookAt(camLook);

    camera.fov += (targetFov - camera.fov) * Math.min(1, 8 * dt);
    camera.updateProjectionMatrix();

    const specEl = document.getElementById('hud-spectate');
    if (specEl) {
      const spectating = !racers[0].alive && target !== racers[0];
      specEl.classList.toggle('hidden', !spectating);
      if (spectating) specEl.innerHTML = `👁 관전 중: <b>${target.name}</b> · ←/→ 다른 라이더 보기`;
    }
  }

  function exitPracticeToLobby() {
    gameState = 'lobby';
    isPracticeMode = false;
    isObbyMode = false;
    arenaGroup.visible = true;
    sound.updateEngine(0, false, false, false);
    sound.updateSkid(0);
    countdownTimer = 0;
    startLightsEl.classList.add('hidden');
    clearWorldEntities();
    document.getElementById('hud').classList.add('hidden');
    document.getElementById('btn-exit-practice').classList.add('hidden');
    refreshLobbyUI();
    showOnlyOverlay('lobby-screen');
  }

  // =========================================================
  // 6. COLLISION & TRAIL HELPERS
  // =========================================================
  function distToSegmentSq(px, pz, x1, z1, x2, z2) {
    const dx = x2 - x1;
    const dz = z2 - z1;
    const lenSq = dx * dx + dz * dz;
    if (lenSq === 0) return (px - x1) * (px - x1) + (pz - z1) * (pz - z1);
    let t = ((px - x1) * dx + (pz - z1) * dz) / lenSq;
    t = Math.max(0, Math.min(1, t));
    const projX = x1 + t * dx;
    const projZ = z1 + t * dz;
    const ex = px - projX;
    const ez = pz - projZ;
    return ex * ex + ez * ez;
  }

  function spawnTrailParticle(trailStyle, x, y, z) {
    let pColor = 0xffffff;
    let vx = (Math.random() - 0.5) * 3.5;
    let vy = 2.0 + Math.random() * 3.5;
    let vz = (Math.random() - 0.5) * 3.5;
    let gravity = 0;
    let scale = 1.0;
    let life = 0.85;

    if (trailStyle === 'fire') {
      pColor = Math.random() < 0.5 ? 0xff4500 : 0xffcc00;
      vy = 3.5 + Math.random() * 4.5;
      scale = 1.25;
      life = 0.65;
    } else if (trailStyle === 'water') {
      pColor = Math.random() < 0.5 ? 0x00d8ff : 0x88f4ff;
      vy = 4.2 + Math.random() * 3.0;
      gravity = 14;
      scale = 0.95;
      life = 0.7;
    } else if (trailStyle === 'flower') {
      pColor = Math.random() < 0.5 ? 0xff77bb : 0xffc2e2;
      vx = (Math.random() - 0.5) * 5.0;
      vy = 1.8 + Math.random() * 2.5;
      vz = (Math.random() - 0.5) * 5.0;
      gravity = 2.2;
      scale = 1.15;
      life = 1.1;
    } else if (trailStyle === 'leaf') {
      pColor = Math.random() < 0.5 ? 0x33ff77 : 0xaaff44;
      vx = (Math.random() - 0.5) * 6.5;
      vy = 2.0 + Math.random() * 2.8;
      vz = (Math.random() - 0.5) * 6.5;
      gravity = 1.5;
      scale = 1.1;
      life = 1.15;
    } else if (trailStyle === 'dragon') {
      pColor = Math.random() < 0.5 ? 0xffd700 : 0xff2244;
      vy = 3.0 + Math.random() * 4.0;
      scale = 1.6;
      life = 0.95;
    } else {
      return;
    }

    const mat = new THREE.MeshBasicMaterial({ color: pColor, transparent: true, opacity: 0.95 });
    const mesh = new THREE.Mesh(particleGeo, mat);
    mesh.position.set(x, y + 0.7, z);
    mesh.scale.setScalar(scale);
    scene.add(mesh);
    particles.push({ mesh, mat, vx, vy, vz, gravity, spin: 5.5, life, age: 0 });
  }

  function spawnLightWallSegment(owner, x1, y1, z1, x2, y2, z2) {
    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    if (len < 0.2) return;

    const midY = (y1 + y2) / 2;
    let color;
    let heightScale = 1.0;

    if (owner.trailStyle === 'fire') {
      color = new THREE.Color().setHSL(0.03 + Math.sin(elapsedMatch * 16) * 0.04, 1.0, 0.52);
      heightScale = 0.95 + Math.random() * 0.38;
    } else if (owner.trailStyle === 'water') {
      color = new THREE.Color().setHSL(0.54 + Math.sin(elapsedMatch * 6) * 0.03, 0.95, 0.55);
      heightScale = 0.85 + Math.sin(elapsedMatch * 10) * 0.32;
    } else if (owner.trailStyle === 'flower') {
      color = new THREE.Color().setHSL(0.91 + Math.sin(elapsedMatch * 5) * 0.03, 0.95, 0.68);
    } else if (owner.trailStyle === 'leaf') {
      color = new THREE.Color().setHSL(0.36 + Math.sin(elapsedMatch * 7) * 0.04, 0.95, 0.52);
    } else if (owner.trailStyle === 'dragon') {
      color = Math.sin(elapsedMatch * 14) > 0 ? new THREE.Color(0xffd700) : new THREE.Color(0xff1e3c);
      heightScale = 1.25 + Math.sin(elapsedMatch * 12) * 0.25;
    } else if (owner.isRainbow) {
      color = new THREE.Color().setHSL((elapsedMatch * 0.45) % 1, 1.0, 0.55);
    } else {
      color = new THREE.Color(owner.colorHex);
    }

    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.85
    });
    const mesh = new THREE.Mesh(wallBoxGeo, mat);
    mesh.scale.set(1, heightScale, len + 0.15);
    mesh.position.set((x1 + x2) / 2, midY + 0.78 * heightScale, (z1 + z2) / 2);
    mesh.rotation.y = Math.atan2(dx, dz);
    scene.add(mesh);

    if (owner.trailStyle && owner.trailStyle !== 'neon' && Math.random() < 0.65) {
      spawnTrailParticle(owner.trailStyle, x2, y2, z2);
    }

    lightWalls.push({
      ownerId: owner.id,
      colorHex: color.getHex(),
      x1, z1, x2, z2,
      y: midY,
      age: 0,
      mesh,
      mat
    });
  }

  function spawnBlueZone(owner, x, y, z) {
    const mat = new THREE.MeshBasicMaterial({
      color: 0x1e90ff,
      transparent: true,
      opacity: 0.55
    });
    const mesh = new THREE.Mesh(blueZoneGeo, mat);
    mesh.position.set(x, y + 0.08, z);
    scene.add(mesh);

    blueZones.push({
      ownerId: owner.id,
      x, y, z,
      age: 0,
      mesh,
      mat
    });
  }

  function spawnExplosion(x, z, colorHex) {
    for (let i = 0; i < 22; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 1 });
      const mesh = new THREE.Mesh(particleGeo, mat);
      mesh.position.set(x, 0.7, z);
      scene.add(mesh);
      const angle = Math.random() * Math.PI * 2;
      const spd = 6 + Math.random() * 18;
      particles.push({
        mesh,
        mat,
        vx: Math.cos(angle) * spd,
        vy: 4 + Math.random() * 12,
        vz: Math.sin(angle) * spd,
        age: 0
      });
    }
  }

  // ---------- Sparks: bright additive streaks that fly, bounce & fade ----------
  const MAX_SPARKS = 700;
  const sparkGeo = new THREE.BoxGeometry(0.035, 0.035, 0.4);
  const sparkMatCache = new Map();
  let sparks = [];
  const _sparkTmp = new THREE.Vector3();

  function getSparkMat(colorHex) {
    let m = sparkMatCache.get(colorHex);
    if (!m) {
      m = new THREE.MeshBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: 1,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      sparkMatCache.set(colorHex, m);
    }
    return m;
  }

  // Hot spark palette: mixes the given color with white-hot and amber sparks
  function sparkColor(baseHex) {
    const r = Math.random();
    if (r < 0.35) return 0xffffff;
    if (r < 0.55) return 0xffd27a;
    return baseHex;
  }

  function spawnSparks(x, y, z, colorHex, count, opts = {}) {
    const speed = opts.speed !== undefined ? opts.speed : 10;
    const up = opts.up !== undefined ? opts.up : 6;
    const life = opts.life !== undefined ? opts.life : 0.55;
    const dirX = opts.dirX || 0;
    const dirZ = opts.dirZ || 0;
    const spread = opts.spread !== undefined ? opts.spread : 1;
    const gravity = opts.gravity !== undefined ? opts.gravity : 30;
    const size = opts.size || 1;
    for (let i = 0; i < count; i++) {
      if (sparks.length >= MAX_SPARKS) {
        const old = sparks.shift();
        scene.remove(old.mesh);
      }
      const mesh = new THREE.Mesh(sparkGeo, getSparkMat(opts.pure ? colorHex : sparkColor(colorHex)));
      mesh.position.set(x, y, z);
      const ang = Math.random() * Math.PI * 2;
      const spd = speed * (0.35 + Math.random() * 0.9);
      const vx = dirX * speed + Math.cos(ang) * spd * spread;
      const vz = dirZ * speed + Math.sin(ang) * spd * spread;
      const vy = up * (0.4 + Math.random());
      const s = size * (0.7 + Math.random() * 0.7);
      mesh.scale.set(s, s, s);
      scene.add(mesh);
      sparks.push({ mesh, vx, vy, vz, gravity, life: life * (0.6 + Math.random() * 0.8), age: 0, size: s });
    }
  }

  function updateSparks(dt) {
    for (let i = sparks.length - 1; i >= 0; i--) {
      const sp = sparks[i];
      sp.age += dt;
      if (sp.age >= sp.life) {
        scene.remove(sp.mesh);
        sparks.splice(i, 1);
        continue;
      }
      sp.vy -= sp.gravity * dt;
      const pos = sp.mesh.position;
      pos.x += sp.vx * dt;
      pos.y += sp.vy * dt;
      pos.z += sp.vz * dt;
      if (pos.y < 0.05 && sp.vy < 0) {
        // Bounce off the floor, losing energy -> "팍팍" skittering
        pos.y = 0.05;
        sp.vy *= -0.42;
        sp.vx *= 0.7;
        sp.vz *= 0.7;
      }
      // Stretch along velocity like a streak, shrink as it dies
      const v = Math.hypot(sp.vx, sp.vy, sp.vz);
      const fade = 1 - sp.age / sp.life;
      _sparkTmp.set(pos.x + sp.vx, pos.y + sp.vy, pos.z + sp.vz);
      sp.mesh.lookAt(_sparkTmp);
      const w = sp.size * (0.4 + fade * 0.8);
      sp.mesh.scale.set(w, w, sp.size * Math.min(1.8, 0.25 + v * 0.05) * fade);
    }
  }

  function clearSparks() {
    for (const sp of sparks) scene.remove(sp.mesh);
    sparks = [];
  }

  // Firework shell bursting in the sky (victory celebration)
  function spawnFirework(x, y, z) {
    const palette = [0xff2a55, 0x00f0ff, 0xffd700, 0x39ff14, 0xff2ae6, 0xff9f1c, 0xb84dff];
    const c = palette[Math.floor(Math.random() * palette.length)];
    const n = 70;
    for (let i = 0; i < n; i++) {
      if (sparks.length >= MAX_SPARKS) {
        const old = sparks.shift();
        scene.remove(old.mesh);
      }
      // Uniform sphere burst
      const u = Math.random() * 2 - 1;
      const th = Math.random() * Math.PI * 2;
      const rr = Math.sqrt(1 - u * u);
      const spd = 16 + Math.random() * 6;
      const mesh = new THREE.Mesh(sparkGeo, getSparkMat(Math.random() < 0.2 ? 0xffffff : c));
      mesh.position.set(x, y, z);
      const s = 1.5 + Math.random() * 0.8;
      mesh.scale.set(s, s, s);
      scene.add(mesh);
      sparks.push({
        mesh,
        vx: rr * Math.cos(th) * spd,
        vy: u * spd,
        vz: rr * Math.sin(th) * spd,
        gravity: 9,
        life: 1.1 + Math.random() * 0.6,
        age: 0,
        size: s
      });
    }
    sound.playFirework();
  }

  let bannerTimeout = null;
  function showBanner(text, subText = '') {
    const b = document.getElementById('banner');
    const sb = document.getElementById('sub-banner');
    b.textContent = text;
    b.classList.remove('hidden');
    if (subText) {
      sb.textContent = subText;
      sb.classList.remove('hidden');
    } else {
      sb.classList.add('hidden');
    }
    clearTimeout(bannerTimeout);
    bannerTimeout = setTimeout(hideBanner, 1700);
  }

  function hideBanner() {
    document.getElementById('banner').classList.add('hidden');
    document.getElementById('sub-banner').classList.add('hidden');
  }

  function eliminateRacer(victim, killer, reasonText) {
    if (!victim.alive) return;
    victim.alive = false;
    victim.survivalTime = elapsedMatch;
    victim.meshObj.root.visible = false;
    spawnExplosion(victim.x, victim.z, victim.colorHex);
    spawnSparks(victim.x, victim.y + 0.8, victim.z, victim.colorHex, 70, { speed: 20, up: 14, life: 0.9, size: 1.4 });

    if (killer && killer.id !== victim.id) {
      killer.kills += 1;
    }

    if (victim.isPlayer) {
      sound.playCrash();
      showBanner('ELIMINATED', reasonText || '탈락했습니다!');
    } else if (killer && killer.isPlayer) {
      sound.playCrash();
      showBanner('ELIMINATED!', `${victim.name} 처치 (+1 KILL)`);
    }
  }

  // =========================================================
  // 7. AI CONTROLLER
  // =========================================================
  function isPointDangerousForAI(ai, px, pz) {
    // Check all light walls on same floor (skip own freshly spawned segments < 0.45s)
    for (let i = 0; i < lightWalls.length; i++) {
      const w = lightWalls[i];
      if (Math.abs(ai.y - w.y) > 2.2) continue;
      if (w.ownerId === ai.id && w.age < 0.45) continue;
      if (distToSegmentSq(px, pz, w.x1, w.z1, w.x2, w.z2) < 5.5) {
        return true;
      }
    }
    // Slight preference away from arena boundary
    if (!isInsideArena(px, pz, currentRadius, selectedMapId, 6.0)) {
      return true;
    }
    return false;
  }

  function updateAIControl(ai, dt) {
    if (isObbyMode) {
      // Steer toward -Z (heading = 0) and dodge obstacles directly ahead
      let targetSteer = -ai.heading * 1.4;
      for (let i = 0; i < obbyObstacles.length; i++) {
        const obs = obbyObstacles[i];
        const dz = ai.z - obs.z;
        if (dz > 0 && dz < 18 && Math.abs(ai.x - obs.x) < obs.halfW + 1.8) {
          targetSteer = ai.x < obs.x ? 1.0 : -1.0;
          break;
        }
      }
      return {
        throttle: 1,
        brake: 0,
        steer: Math.max(-1, Math.min(1, targetSteer)),
        drift: false,
        boost: ai.boostGauge > 60 && ai.boostCooldown <= 0,
        wheelie: false
      };
    }

    ai.aiDecisionTimer -= dt;
    const lookDist = 14 + ai.speed * 0.25;
    const fx = -Math.sin(ai.heading);
    const fz = -Math.cos(ai.heading);
    const aheadX = ai.x + fx * lookDist;
    const aheadZ = ai.z + fz * lookDist;

    const dangerAhead = isPointDangerousForAI(ai, aheadX, aheadZ);
    const nearDanger = isPointDangerousForAI(ai, ai.x + fx * 6, ai.z + fz * 6);

    if (nearDanger && ai.turn90Cooldown <= 0) {
      // Emergency 90-degree turn toward safer side
      const leftH = ai.heading + Math.PI / 2;
      const rightH = ai.heading - Math.PI / 2;
      const lx = ai.x - Math.sin(leftH) * 10;
      const lz = ai.z - Math.cos(leftH) * 10;
      const rx = ai.x - Math.sin(rightH) * 10;
      const rz = ai.z - Math.cos(rightH) * 10;
      const leftBad = isPointDangerousForAI(ai, lx, lz);
      const rightBad = isPointDangerousForAI(ai, rx, rz);
      if (!leftBad || rightBad) {
        ai.heading = leftH;
      } else {
        ai.heading = rightH;
      }
      ai.turn90Cooldown = 0.55;
      return { throttle: 1, brake: 0, steer: 0, drift: false, boost: false, wheelie: false };
    }

    if (dangerAhead || ai.aiDecisionTimer <= 0) {
      const leftH = ai.heading + 0.55;
      const rightH = ai.heading - 0.55;
      const leftBad = isPointDangerousForAI(ai, ai.x - Math.sin(leftH) * lookDist, ai.z - Math.cos(leftH) * lookDist);
      const rightBad = isPointDangerousForAI(ai, ai.x - Math.sin(rightH) * lookDist, ai.z - Math.cos(rightH) * lookDist);

      if (dangerAhead) {
        if (!leftBad && rightBad) ai.aiSteer = 1;
        else if (!rightBad && leftBad) ai.aiSteer = -1;
        else ai.aiSteer = Math.random() < 0.5 ? 1 : -1;
        ai.aiDecisionTimer = 0.25;
      } else {
        // Seek center or nearest rival slightly
        const toCenterAngle = Math.atan2(-ai.x, -ai.z);
        let diff = toCenterAngle - ai.heading;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        ai.aiSteer = Math.abs(diff) > 0.2 ? Math.sign(diff) * 0.65 : (Math.random() - 0.5) * 0.6;
        ai.aiDecisionTimer = 0.45 + Math.random() * 0.5;
      }
    }

    const useBoost = !dangerAhead && ai.boostGauge > 70 && ai.boostCooldown <= 0 && Math.random() < 0.04;
    const useDrift = Math.abs(ai.aiSteer) > 0.8 && ai.speed > 26;
    return {
      throttle: 1,
      brake: 0,
      steer: ai.aiSteer,
      drift: useDrift,
      boost: useBoost,
      wheelie: false
    };
  }

  // =========================================================
  // 8. MAIN UPDATE LOOP
  // =========================================================
  let lastTime = performance.now();

  function updateEffects(dt) {
    // Age & remove Light Walls (4.0s lifetime)
    for (let i = lightWalls.length - 1; i >= 0; i--) {
      const w = lightWalls[i];
      w.age += dt;
      if (w.age >= WALL_LIFETIME) {
        scene.remove(w.mesh);
        w.mat.dispose();
        lightWalls.splice(i, 1);
      } else if (w.age > WALL_LIFETIME - 1.0) {
        // Fade out in final 1s so players can predict disappearance
        w.mat.opacity = 0.85 * (WALL_LIFETIME - w.age);
      }
    }

    // Age & remove Blue Zones
    for (let i = blueZones.length - 1; i >= 0; i--) {
      const b = blueZones[i];
      b.age += dt;
      if (b.age >= BLUE_ZONE_LIFETIME) {
        scene.remove(b.mesh);
        b.mat.dispose();
        blueZones.splice(i, 1);
      } else {
        b.mat.opacity = 0.55 * (1 - b.age / BLUE_ZONE_LIFETIME);
      }
    }

    // Update explosion & trail particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      const life = p.life || 0.9;
      const grav = p.gravity !== undefined ? p.gravity : 26;
      p.age += dt;
      p.vy -= grav * dt;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y = Math.max(0.1, p.mesh.position.y + p.vy * dt);
      p.mesh.position.z += p.vz * dt;
      if (p.spin) {
        p.mesh.rotation.x += p.spin * dt;
        p.mesh.rotation.y += p.spin * dt;
      }
      p.mat.opacity = Math.max(0, 1 - p.age / life);
      if (p.age >= life) {
        scene.remove(p.mesh);
        p.mat.dispose();
        particles.splice(i, 1);
      }
    }

    updateSparks(dt);
  }


  function update(dt) {
    if (gameState !== 'playing') return;

    if (countdownTimer > 0) {
      // Frozen on the grid: lights count down, player can rev the engine to get ready
      updateCountdown(dt);
      const p = racers[0];
      const revving = !!(window.TEO_TOUCH || keys['KeyW'] || keys['ArrowUp']);
      sound.updateEngine(revving ? 0.55 + Math.random() * 0.12 : 0.08, false, false, true);
      sound.updateSkid(0);
      updateEffects(dt);
      for (const r of racers) {
        r.meshObj.root.position.set(r.x, r.y, r.z);
        // Little rev wobble so the bikes look alive on the grid
        r.meshObj.tiltGroup.rotation.z = Math.sin(performance.now() * 0.03 + r.x) * (r.isPlayer && revving ? 0.025 : 0.008);
      }
      updateCamera(p, dt);
      updateHUD(p);
      drawMinimap(p);
      return;
    }
    updateGoFlash(dt);

    elapsedMatch += dt;
    if (isObbyMode) {
      // Animate moving obstacles
      for (let i = 0; i < obbyObstacles.length; i++) {
        const obs = obbyObstacles[i];
        if (obs.moveAmp > 0) {
          obs.x = obs.baseX + Math.sin(elapsedMatch * obs.moveSpeed + obs.phase) * obs.moveAmp;
          obs.mesh.position.x = obs.x;
        }
      }
    } else if (!isPracticeMode) {
      timeLeft = Math.max(0, MATCH_DURATION - elapsedMatch);
      // Shrink arena smoothly
      const progress = elapsedMatch / MATCH_DURATION;
      currentRadius = INITIAL_RADIUS - (INITIAL_RADIUS - MIN_RADIUS) * progress;
      updateBoundaryVisuals(currentRadius);
    } else {
      timeLeft = MATCH_DURATION;
      currentRadius = INITIAL_RADIUS;
    }

    // Update each racer
    for (let i = 0; i < racers.length; i++) {
      const r = racers[i];
      if (!r.alive) continue;

      if (r.turn90Cooldown > 0) r.turn90Cooldown -= dt;
      if (r.boostCooldown > 0) r.boostCooldown -= dt;
      if (r.wheelieCooldown > 0) r.wheelieCooldown -= dt;
      if (r.slowedTimer > 0) r.slowedTimer -= dt;
      if (r.shieldTimer > 0) r.shieldTimer -= dt;
      if (r.overdriveTimer > 0) r.overdriveTimer -= dt;
      if (r.obbySpeedTimer > 0) r.obbySpeedTimer -= dt;
      if (r.obbyPadCooldown > 0) r.obbyPadCooldown -= dt;
      r.meshObj.shieldMesh.visible = r.shieldTimer > 0;
      if (r.shieldTimer > 0) r.meshObj.shieldMesh.rotation.y += 2.5 * dt;

      // Determine controls
      let ctrl;
      if (r.isPlayer) {
        const qDown = !!keys['KeyQ'];
        const eDown = !!keys['KeyE'];
        if (qDown && !qPressedLast && r.turn90Cooldown <= 0) {
          r.heading += Math.PI / 2;
          r.turn90Cooldown = 0.18;
          sound.playTurn90();
        }
        if (eDown && !ePressedLast && r.turn90Cooldown <= 0) {
          r.heading -= Math.PI / 2;
          r.turn90Cooldown = 0.18;
          sound.playTurn90();
        }
        qPressedLast = qDown;
        ePressedLast = eDown;

        ctrl = {
          // 터치에서는 브레이크를 밟지 않는 동안 자동으로 가속한다
          throttle: (keys['KeyW'] || keys['ArrowUp'] || (window.TEO_TOUCH && !keys['ArrowDown'])) ? 1 : 0,
          brake: (keys['KeyF'] || keys['ArrowDown']) ? 1 : 0,
          steer: ((keys['KeyA'] || keys['ArrowLeft']) ? 1 : 0) - ((keys['KeyD'] || keys['ArrowRight']) ? 1 : 0),
          drift: shiftHeld,
          boost: !!keys['KeyR'],
          wheelie: ctrlHeld
        };
      } else {
        ctrl = updateAIControl(r, dt);
      }

      // Wheelie logic (Ctrl): slows bike, protects from bike-vs-bike crash, 1.0s cooldown
      if (ctrl.wheelie && r.wheelieCooldown <= 0 && r.wheelieActiveTime < 1.8) {
        r.isWheelie = true;
        r.wheelieActiveTime += dt;
      } else {
        if (r.isWheelie) {
          r.isWheelie = false;
          r.wheelieCooldown = 1.0;
          r.wheelieActiveTime = 0;
        }
      }

      // Booster logic (R): 1.5s cooldown after use
      if (ctrl.boost && r.boostCooldown <= 0 && r.boostGauge > 4) {
        if (!r.isBoosting && r.isPlayer) sound.playBoost();
        r.isBoosting = true;
        r.boostGauge = Math.max(0, r.boostGauge - 42 * dt);
        if (r.boostGauge <= 0.5) {
          r.isBoosting = false;
          r.boostCooldown = 1.5;
        }
      } else {
        if (r.isBoosting) {
          r.isBoosting = false;
          r.boostCooldown = 1.5;
        }
      }

      // Drift & boost charging
      r.isDrifting = ctrl.drift && Math.abs(ctrl.steer) > 0.05 && r.speed > 8;
      const chargeRate = (r.isDrifting ? 34 : 8) * r.stats.boostChargeMult;
      if (!r.isBoosting) {
        r.boostGauge = Math.min(100, r.boostGauge + chargeRate * dt);
      }

      // Speed calculation
      let maxSpeed = 38 * r.stats.speedMult;
      if (r.isBoosting) maxSpeed *= 1.52;
      if (r.overdriveTimer > 0) maxSpeed *= 1.28;
      if (r.obbySpeedTimer > 0) maxSpeed *= 1.45;
      if (r.isWheelie) maxSpeed *= 0.72;
      if (r.slowedTimer > 0) maxSpeed *= 0.52;

      const accel = 34 * r.stats.accelMult;
      if (ctrl.throttle) {
        r.speed += accel * dt;
      } else if (ctrl.brake) {
        r.speed -= 48 * dt;
      } else {
        // Gentle coasting
        r.speed += (20 - r.speed) * 1.4 * dt;
      }
      r.speed = Math.max(8, Math.min(maxSpeed, r.speed));

      // Smooth steering (A/D) + sharper Drift turning
      const turnRate = (r.isDrifting ? 3.65 : 2.15) * r.stats.turnMult * (r.overdriveTimer > 0 ? 1.18 : 1.0);
      r.heading += ctrl.steer * turnRate * dt;

      // Move forward (with slight lateral drift slide)
      const fx = -Math.sin(r.heading);
      const fz = -Math.cos(r.heading);
      const rxSide = Math.cos(r.heading);
      const rzSide = -Math.sin(r.heading);
      const slideFactor = r.isDrifting ? (-ctrl.steer * 0.22 * r.speed) : 0;
      r.x += (fx * r.speed + rxSide * slideFactor) * dt;
      r.z += (fz * r.speed + rzSide * slideFactor) * dt;

      // Arena Boundary or Obby Track Boundary
      if (isObbyMode) {
        r.x = Math.max(-OBBY_HALF_W + 1.2, Math.min(OBBY_HALF_W - 1.2, r.x));
        r.z = Math.min(6, r.z);

        // Obby Pads (Jump / Speed / Slow)
        if (r.obbyPadCooldown <= 0 && r.y <= 1.2) {
          for (let pIdx = 0; pIdx < obbyPads.length; pIdx++) {
            const pad = obbyPads[pIdx];
            if (Math.abs(r.x - pad.x) <= pad.halfW && Math.abs(r.z - pad.z) <= pad.halfD) {
              if (pad.kind === 'jump') {
                r.vy = 19.0;
                r.y = Math.max(r.y, 0.4);
                r.obbyPadCooldown = 0.45;
                if (r.isPlayer) sound.playBoost();
              } else if (pad.kind === 'speed') {
                r.obbySpeedTimer = 1.6;
                r.obbyPadCooldown = 0.45;
                if (r.isPlayer) sound.playBoost();
              } else if (pad.kind === 'slow') {
                r.slowedTimer = 1.1;
                r.obbyPadCooldown = 0.45;
              }
              break;
            }
          }
        }

        // Obby Obstacles
        for (let oIdx = 0; oIdx < obbyObstacles.length; oIdx++) {
          const obs = obbyObstacles[oIdx];
          if (r.y < obs.h && Math.abs(r.x - obs.x) < obs.halfW + 0.9 && Math.abs(r.z - obs.z) < obs.halfD + 1.1) {
            r.z = obs.z + obs.halfD + 1.6;
            r.speed = 9;
            if (r.isPlayer) {
              sound.playCrash();
              showBanner('HIT!', '장애물 충돌! 속도가 감소했습니다');
            }
            break;
          }
        }

        // Finish line check
        if (!r.obbyFinished && r.z <= -OBBY_LENGTH) {
          r.obbyFinished = true;
          r.obbyFinishTime = elapsedMatch;
          // Teo Games 홈페이지 랭킹용: 오비 레이스 완주 시간(ms)
          if (r.isPlayer) dispatchEvent(new CustomEvent('teogames:score', { detail: { board: 'obby', value: Math.round(elapsedMatch * 1000) } }));
        }
      } else {
        const clampedPos = clampToArena(r.x, r.z, currentRadius, selectedMapId, 1.2);
        if (Math.abs(clampedPos.x - r.x) + Math.abs(clampedPos.z - r.z) > 0.01 && Math.random() < 0.7) {
          // Scraping the energy fence throws sparks
          spawnSparks(r.x, r.y + 0.5, r.z, 0x9fe8ff, 3, { speed: 8, up: 6, life: 0.4 });
        }
        r.x = clampedPos.x;
        r.z = clampedPos.z;
      }

      // 3D Height & Gravity (for 2-story ramps & deck)
      const targetY = getSurfaceHeight(r.x, r.z, r.y, selectedMapId);
      if (r.y <= targetY + 0.35 && r.vy <= 0) {
        r.y = targetY;
        r.vy = 0;
      } else {
        r.vy -= 38 * dt;
        r.y += r.vy * dt;
        if (r.y <= targetY) {
          r.y = targetY;
          r.vy = 0;
        }
      }

      // Spawn 4-second Light Wall segment
      const wallStep = Math.hypot(r.x - r.lastWallX, r.z - r.lastWallZ);
      if (wallStep >= 1.15) {
        spawnLightWallSegment(r, r.lastWallX, r.lastWallY, r.lastWallZ, r.x, r.y, r.z);
        r.lastWallX = r.x;
        r.lastWallY = r.y;
        r.lastWallZ = r.z;
      }

      // Spawn Blue Slow-Zone effect on Drift or Boost
      if (r.isDrifting || r.isBoosting) {
        const blueStep = Math.hypot(r.x - r.lastBlueX, r.z - r.lastBlueZ);
        if (blueStep >= 1.8) {
          spawnBlueZone(r, r.x, r.y, r.z);
          r.lastBlueX = r.x;
          r.lastBlueZ = r.z;
        }
      }

      // Update 3D bike transform, tail-out drift slip & rainbow color
      r.meshObj.root.position.set(r.x, r.y, r.z);
      const targetSlip = r.isDrifting ? (ctrl.steer * 0.42) : 0;
      r.driftSlipAngle += (targetSlip - r.driftSlipAngle) * Math.min(1, 12 * dt);
      r.meshObj.root.rotation.y = r.heading + r.driftSlipAngle;

      const targetLean = ctrl.steer * (r.isDrifting ? 0.62 : 0.34);
      r.leanAngle += (targetLean - r.leanAngle) * Math.min(1, 10 * dt);
      r.meshObj.tiltGroup.rotation.z = r.leanAngle;

      const targetPitch = r.isWheelie ? 0.48 : 0;
      r.meshObj.pitchGroup.rotation.x += (targetPitch - r.meshObj.pitchGroup.rotation.x) * Math.min(1, 12 * dt);

      if (r.isRainbow) {
        const hue = (elapsedMatch * 0.45) % 1;
        r.meshObj.neonMat.color.setHSL(hue, 1.0, 0.55);
        r.meshObj.neonMat.emissive.setHSL(hue, 1.0, 0.5);
      }

      // Sparks: rear tyre position (behind the bike, slid out by the drift)
      const sparkHex = r.isRainbow ? r.meshObj.neonMat.color.getHex() : r.colorHex;
      const rearX = r.x - fx * 1.0;
      const rearZ = r.z - fz * 1.0;
      if (r.isDrifting && r.y <= targetY + 0.05) {
        // Shower thrown outward from the slide
        const outX = -fx * 0.5 + rxSide * ctrl.steer * 0.7;
        const outZ = -fz * 0.5 + rzSide * ctrl.steer * 0.7;
        const n = r.isPlayer ? 4 : 2;
        spawnSparks(rearX, r.y + 0.15, rearZ, sparkHex, n, { speed: 9, up: 5, dirX: outX, dirZ: outZ, spread: 0.6, life: 0.45, size: 0.75 });
      }
      if (r.isBoosting) {
        spawnSparks(rearX, r.y + 0.6, rearZ, sparkHex, r.isPlayer ? 3 : 1, { speed: 7, up: 2.5, dirX: -fx * 1.1, dirZ: -fz * 1.1, spread: 0.5, life: 0.35 });
      }
      if (Math.random() < (r.isPlayer ? 0.35 : 0.15)) {
        // Light-wall crackle while riding
        spawnSparks(rearX, r.y + 0.9 + Math.random() * 0.6, rearZ, sparkHex, 1, { speed: 4, up: 4, life: 0.45, size: 0.8 });
      }
    }

    updateEffects(dt);

    // Spawn & animate Coins & Power-up Items (skip auto-spawn in Obby)
    if (!isObbyMode) {
      pickupSpawnTimer += dt;
      if (pickupSpawnTimer >= 1.6 && pickups.length < 16) {
        pickupSpawnTimer = 0;
        spawnPickup();
      }
    }

    for (let i = pickups.length - 1; i >= 0; i--) {
      const pk = pickups[i];
      pk.mesh.rotation.y += 2.6 * dt;
      pk.mesh.position.y = pk.y + 1.05 + Math.sin(elapsedMatch * 3.5 + i) * 0.22;

      // Remove if outside shrinking arena (arena mode only)
      if (!isObbyMode && !isInsideArena(pk.x, pk.z, currentRadius, selectedMapId, 2.0)) {
        scene.remove(pk.mesh);
        pk.mat.dispose();
        pickups.splice(i, 1);
        continue;
      }

      // Check pickup by any alive racer on same layer
      for (let j = 0; j < racers.length; j++) {
        const r = racers[j];
        if (!r.alive || Math.abs(r.y - pk.y) > 2.6) continue;
        const dx = r.x - pk.x;
        const dz = r.z - pk.z;
        if (dx * dx + dz * dz < 4.5) {
          if (pk.kind === 'coin') {
            r.collectedCoins += 10;
            if (r.isPlayer) sound.playCoin();
          } else if (pk.kind === 'boost') {
            r.boostGauge = 100;
            r.boostCooldown = 0;
            if (r.isPlayer) {
              sound.playPowerup();
              showBanner('FULL BOOST!', '부스터 게이지 100% 충전!');
            }
          } else if (pk.kind === 'shield') {
            r.shieldTimer = 3.5;
            if (r.isPlayer) {
              sound.playPowerup();
              showBanner('SHIELD ACTIVE!', '3.5초간 빛 벽 & 충돌 방어!');
            }
          } else if (pk.kind === 'overdrive') {
            r.overdriveTimer = 3.5;
            if (r.isPlayer) {
              sound.playPowerup();
              showBanner('OVERDRIVE!', '3.5초간 최고 속도 +28%!');
            }
          }
          scene.remove(pk.mesh);
          pk.mat.dispose();
          pickups.splice(i, 1);
          break;
        }
      }
    }

    // Check Collisions: Light Walls + Blue Zones + Bike-vs-Bike
    for (let i = 0; i < racers.length; i++) {
      const r = racers[i];
      if (!r.alive) continue;

      // 1) Light Walls (skipped in Practice & Obby Mode; self-crash enabled after 0.45s grace period; same floor only; shield protects!)
      if (!isPracticeMode && !isObbyMode && r.shieldTimer <= 0) {
        for (let j = 0; j < lightWalls.length; j++) {
          const w = lightWalls[j];
          if (Math.abs(r.y - w.y) > 2.2) continue;
          if (w.ownerId === r.id && w.age < 0.45) continue;
          if (distToSegmentSq(r.x, r.z, w.x1, w.z1, w.x2, w.z2) < 1.15) {
            const killer = racers.find(k => k.id === w.ownerId);
            const isSelf = killer && killer.id === r.id;
            const msg = isSelf
              ? '자신의 빛 벽에 충돌! (자폭)'
              : `${killer ? killer.name : '상대'}의 빛 벽에 충돌!`;
            eliminateRacer(r, isSelf ? null : killer, msg);
            break;
          }
        }
      }
      if (!r.alive) continue;

      // 2) Blue Drift/Boost Zones (safe to touch, slows opponents on same floor!)
      for (let j = 0; j < blueZones.length; j++) {
        const b = blueZones[j];
        if (b.ownerId === r.id || Math.abs(r.y - b.y) > 2.2) continue;
        const dx = r.x - b.x;
        const dz = r.z - b.z;
        if (dx * dx + dz * dz < 2.4) {
          r.slowedTimer = 0.6;
          break;
        }
      }
    }

    // 3) Bike-vs-Bike Collision (arena/practice only; same floor only; both die unless one is doing a Wheelie or Shield!)
    if (!isObbyMode) {
      for (let i = 0; i < racers.length; i++) {
        const a = racers[i];
        if (!a.alive) continue;
        for (let j = i + 1; j < racers.length; j++) {
          const b = racers[j];
          if (!b.alive || Math.abs(a.y - b.y) > 2.2) continue;
          const dx = a.x - b.x;
          const dz = a.z - b.z;
          if (dx * dx + dz * dz < 3.2) {
            const aSafe = a.isWheelie || a.shieldTimer > 0;
            const bSafe = b.isWheelie || b.shieldTimer > 0;
            if (aSafe && !bSafe) {
              eliminateRacer(b, a, `${a.name}의 돌파에 격파!`);
            } else if (bSafe && !aSafe) {
              eliminateRacer(a, b, `${b.name}의 돌파에 격파!`);
            } else if (!aSafe && !bSafe) {
              eliminateRacer(a, b, `${b.name}와 정면 충돌!`);
              eliminateRacer(b, a, `${a.name}와 정면 충돌!`);
            } else {
              // Both protected: gentle push apart
              const d = Math.max(0.1, Math.hypot(dx, dz));
              a.x += (dx / d) * 1.2;
              a.z += (dz / d) * 1.2;
              b.x -= (dx / d) * 1.2;
              b.z -= (dz / d) * 1.2;
            }
          }
        }
      }
    }

    // Update Camera (chase / wide / top; spectate another rider after elimination)
    const player = racers[0];
    updateCamera(getCameraTarget(), dt);

    // Update Engine Sound
    sound.updateEngine(
      Math.min(1, player.speed / 50),
      player.isBoosting,
      player.isWheelie,
      player.alive
    );
    sound.updateSkid(player.alive && player.isDrifting ? Math.min(1, 0.55 + player.speed / 90) : 0);

    // Update HUD & Minimap
    updateHUD(player);
    drawMinimap(player);

    // Check Match End Conditions (never auto-end in Practice Mode)
    if (isObbyMode) {
      if (player.obbyFinished || elapsedMatch >= 120) {
        const firstHome = racers.filter(r => r.obbyFinished).sort((a, b) => a.obbyFinishTime - b.obbyFinishTime)[0];
        if (firstHome && firstHome.isPlayer) {
          startCelebration('1ST PLACE!', '오비 레이스 1등 골인! 축하합니다 🎉', endObbyRace);
        } else {
          endObbyRace();
        }
      }
    } else if (!isPracticeMode) {
      const aliveRacers = racers.filter(r => r.alive);
      if (aliveRacers.length <= 1 || timeLeft <= 0) {
        const winner = rankSurvivalRacers()[0];
        if (winner && winner.isPlayer) {
          const sub = aliveRacers.length === 1
            ? '모든 라이더를 물리치고 최후의 생존자가 되었습니다! 🎉'
            : `시간 종료 · 최다 처치(${player.kills}킬)로 우승! 🎉`;
          startCelebration('VICTORY!', sub, () => endMatch(aliveRacers));
        } else {
          endMatch(aliveRacers);
        }
      }
    }
  }

  // =========================================================
  // 9. HUD & MINIMAP
  // =========================================================
  const minimapCanvas = document.getElementById('minimap');
  const mctx = minimapCanvas.getContext('2d');

  function updateHUD(player) {
    const timeEl = document.getElementById('hud-time');
    if (isPracticeMode) {
      timeEl.textContent = '∞';
      timeEl.classList.remove('urgent');
    } else if (isObbyMode) {
      timeEl.textContent = `${elapsedMatch.toFixed(1)}s`;
      timeEl.classList.remove('urgent');
    } else {
      timeEl.textContent = timeLeft.toFixed(1);
      timeEl.classList.toggle('urgent', timeLeft <= 10);
    }

    if (isObbyMode) {
      const rank = [...racers].sort((a, b) => a.z - b.z).findIndex(r => r.isPlayer) + 1;
      document.getElementById('hud-alive').textContent = `${rank} / ${racers.length}`;
      document.getElementById('hud-kills').textContent = 'RACE';
      document.getElementById('hud-radius').textContent = `${Math.min(100, Math.max(0, Math.round((-player.z / OBBY_LENGTH) * 100)))}%`;
    } else {
      const aliveCount = racers.filter(r => r.alive).length;
      document.getElementById('hud-alive').textContent = `${aliveCount} / ${racers.length}`;
      document.getElementById('hud-kills').textContent = String(player.kills);
      document.getElementById('hud-radius').textContent = `${Math.round((currentRadius / INITIAL_RADIUS) * 100)}%`;
    }
    document.getElementById('hud-coins').textContent = String(player.collectedCoins);

    const speedText = `${Math.round(player.speed * 4.2)} KM/H${player.isDrifting ? ' · DRIFT!' : ''}`;
    document.getElementById('hud-speed').textContent = speedText;
    document.getElementById('speed-bar').style.width = `${Math.min(100, (player.speed / 65) * 100)}%`;

    const boostStatus = document.getElementById('hud-boost-status');
    if (player.isBoosting) boostStatus.textContent = 'BOOST!';
    else if (player.boostCooldown > 0) boostStatus.textContent = `CD ${player.boostCooldown.toFixed(1)}s`;
    else boostStatus.textContent = `${Math.round(player.boostGauge)}%`;
    document.getElementById('boost-bar').style.width = `${player.boostGauge}%`;

    const wheelieStatus = document.getElementById('hud-wheelie-status');
    const wheelieBar = document.getElementById('wheelie-bar');
    if (player.isWheelie) {
      wheelieStatus.textContent = 'ACTIVE!';
      wheelieBar.style.width = '100%';
    } else if (player.wheelieCooldown > 0) {
      wheelieStatus.textContent = `CD ${player.wheelieCooldown.toFixed(1)}s`;
      wheelieBar.style.width = `${(1 - player.wheelieCooldown) * 100}%`;
    } else {
      wheelieStatus.textContent = 'READY';
      wheelieBar.style.width = '100%';
    }
  }

  function drawMinimap(player) {
    const w = minimapCanvas.width;
    const h = minimapCanvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const scale = (w * 0.44) / INITIAL_RADIUS;

    mctx.clearRect(0, 0, w, h);

    function drawMapOutline(rad, color, lw) {
      mctx.strokeStyle = color;
      mctx.lineWidth = lw;
      mctx.beginPath();
      if (selectedMapId === 'square') {
        const s = rad * 0.88 * scale;
        mctx.rect(cx - s, cy - s, s * 2, s * 2);
      } else if (selectedMapId === 'hexagon') {
        const hR = (rad * 0.9 / Math.cos(Math.PI / 6)) * scale;
        for (let k = 0; k < 6; k++) {
          const ang = (k * Math.PI) / 3 + Math.PI / 6;
          const px = cx + Math.cos(ang) * hR;
          const py = cy + Math.sin(ang) * hR;
          if (k === 0) mctx.moveTo(px, py);
          else mctx.lineTo(px, py);
        }
        mctx.closePath();
      } else if (selectedMapId === 'cross') {
        const L = rad * 0.96 * scale;
        const W = rad * 0.44 * scale;
        const pts = [
          [-W, -L], [W, -L], [W, -W], [L, -W], [L, W], [W, W],
          [W, L], [-W, L], [-W, W], [-L, W], [-L, -W], [-W, -W]
        ];
        pts.forEach(([px, py], idx) => {
          if (idx === 0) mctx.moveTo(cx + px, cy + py);
          else mctx.lineTo(cx + px, cy + py);
        });
        mctx.closePath();
      } else {
        mctx.arc(cx, cy, rad * scale, 0, Math.PI * 2);
      }
      mctx.stroke();
    }

    drawMapOutline(INITIAL_RADIUS, 'rgba(255,255,255,0.12)', 1);
    const mapMeta = MAPS.find(m => m.id === selectedMapId) || MAPS[0];
    drawMapOutline(currentRadius, `#${mapMeta.color.toString(16).padStart(6, '0')}`, 2);

    if (selectedMapId === 'two_tier') {
      mctx.strokeStyle = 'rgba(255, 159, 28, 0.75)';
      mctx.lineWidth = 1.4;
      mctx.beginPath();
      mctx.arc(cx, cy, DECK_RADIUS * scale, 0, Math.PI * 2);
      mctx.stroke();
    }

    // Active light walls
    mctx.lineWidth = 1.6;
    for (let i = 0; i < lightWalls.length; i++) {
      const lw = lightWalls[i];
      mctx.strokeStyle = `#${lw.colorHex.toString(16).padStart(6, '0')}`;
      mctx.beginPath();
      mctx.moveTo(cx + lw.x1 * scale, cy + lw.z1 * scale);
      mctx.lineTo(cx + lw.x2 * scale, cy + lw.z2 * scale);
      mctx.stroke();
    }

    // Pickups (coins & items)
    for (let i = 0; i < pickups.length; i++) {
      const pk = pickups[i];
      mctx.fillStyle = `#${pk.colorHex.toString(16).padStart(6, '0')}`;
      mctx.beginPath();
      mctx.arc(cx + pk.x * scale, cy + pk.z * scale, pk.kind === 'coin' ? 1.8 : 2.6, 0, Math.PI * 2);
      mctx.fill();
    }

    // Racers
    for (let i = 0; i < racers.length; i++) {
      const r = racers[i];
      if (!r.alive) continue;
      mctx.fillStyle = r.isPlayer ? '#ffffff' : `#${r.colorHex.toString(16).padStart(6, '0')}`;
      mctx.beginPath();
      mctx.arc(cx + r.x * scale, cy + r.z * scale, r.isPlayer ? 4.2 : 3.0, 0, Math.PI * 2);
      mctx.fill();
    }
  }

  // =========================================================
  // 10. MATCH END & REWARDS
  // =========================================================
  // Rank racers: alive first, then highest kills, then longest survivalTime
  function rankSurvivalRacers() {
    return [...racers].sort((a, b) => {
      if (a.alive !== b.alive) return a.alive ? -1 : 1;
      if (a.kills !== b.kills) return b.kills - a.kills;
      return b.survivalTime - a.survivalTime;
    });
  }

  // =========================================================
  // VICTORY CELEBRATION (fireworks + orbit camera, then results)
  // =========================================================
  const CELEBRATE_DURATION = 5.0;
  function startCelebration(title, subText, onDone) {
    gameState = 'celebrating';
    celebrateTimer = CELEBRATE_DURATION;
    celebrateDone = onDone;
    celebrateTarget = racers[0];
    const p = celebrateTarget;
    celebrateAngle = Math.atan2(camera.position.x - p.x, camera.position.z - p.z);
    fireworkTimer = 0;
    sound.updateEngine(0, false, false, false);
    sound.updateSkid(0);
    sound.playVictory();
    hideBanner();
    clearTimeout(bannerTimeout);
    document.getElementById('hud').classList.add('hidden');
    document.getElementById('victory-title').textContent = title;
    document.getElementById('victory-sub').textContent = subText;
    document.getElementById('victory-overlay').classList.remove('hidden');
    spawnConfetti();
    // Immediate big burst around the champion
    spawnSparks(p.x, p.y + 1, p.z, p.colorHex, 90, { speed: 18, up: 16, life: 1.1, size: 1.5 });
  }

  function updateCelebration(dt) {
    const p = celebrateTarget;
    celebrateTimer -= dt;
    updateEffects(dt);

    // Victory lap pose: bike does a slow wheelie in place
    p.meshObj.pitchGroup.rotation.x += (0.42 - p.meshObj.pitchGroup.rotation.x) * Math.min(1, 4 * dt);
    p.meshObj.tiltGroup.rotation.z *= 0.9;

    fireworkTimer -= dt;
    if (fireworkTimer <= 0) {
      fireworkTimer = 0.28 + Math.random() * 0.3;
      const a = Math.random() * Math.PI * 2;
      // Burst behind the champion as seen from the orbiting camera, so they stay in frame
      const away = celebrateAngle + Math.PI + (Math.random() - 0.5) * 1.6;
      const d = 16 + Math.random() * 16;
      spawnFirework(p.x + Math.sin(away) * d, p.y + 9 + Math.random() * 8, p.z + Math.cos(away) * d);
    }
    if (Math.random() < 0.5) {
      spawnSparks(p.x, p.y + 0.3, p.z, p.colorHex, 2, { speed: 6, up: 9, life: 0.7 });
    }

    // Orbit the champion
    celebrateAngle += dt * 0.7;
    const r = 13;
    const tx = p.x + Math.sin(celebrateAngle) * r;
    const tz = p.z + Math.cos(celebrateAngle) * r;
    const k = Math.min(1, 3 * dt);
    camera.position.x += (tx - camera.position.x) * k;
    camera.position.y += (p.y + 6 - camera.position.y) * k;
    camera.position.z += (tz - camera.position.z) * k;
    camLook.x += (p.x - camLook.x) * k;
    camLook.y += (p.y + 4.5 - camLook.y) * k;
    camLook.z += (p.z - camLook.z) * k;
    camera.lookAt(camLook);
    camera.fov += (60 - camera.fov) * Math.min(1, 3 * dt);
    camera.updateProjectionMatrix();

    if (celebrateTimer <= 0) finishCelebration();
  }

  function finishCelebration() {
    if (gameState !== 'celebrating') return;
    document.getElementById('victory-overlay').classList.add('hidden');
    document.getElementById('confetti').innerHTML = '';
    const done = celebrateDone;
    celebrateDone = null;
    if (done) done();
  }

  function spawnConfetti() {
    const box = document.getElementById('confetti');
    box.innerHTML = '';
    const colors = ['#ff2a55', '#00f0ff', '#ffd700', '#39ff14', '#ff2ae6', '#ff9f1c', '#ffffff'];
    for (let i = 0; i < 90; i++) {
      const c = document.createElement('i');
      c.style.left = `${Math.random() * 100}%`;
      c.style.background = colors[i % colors.length];
      c.style.animationDelay = `${Math.random() * 1.8}s`;
      c.style.animationDuration = `${2.4 + Math.random() * 2}s`;
      c.style.setProperty('--drift', `${(Math.random() - 0.5) * 220}px`);
      c.style.setProperty('--spin', `${(Math.random() < 0.5 ? -1 : 1) * (360 + Math.random() * 720)}deg`);
      box.appendChild(c);
    }
  }

  function endMatch(aliveRacers) {
    gameState = 'ended';
    sound.updateEngine(0, false, false, false);
    sound.updateSkid(0);
    startLightsEl.classList.add('hidden');
    document.getElementById('hud').classList.add('hidden');

    const sorted = rankSurvivalRacers();

    const winner = sorted[0];
    const player = racers[0];
    const playerRank = sorted.findIndex(r => r.isPlayer) + 1;
    const playerWon = winner.isPlayer;

    // Coin reward formula
    const rankBonus = Math.max(10, (racers.length + 1 - playerRank) * 12);
    const killBonus = player.kills * 25;
    const winBonus = playerWon ? 40 : 0;
    const totalCoins = rankBonus + killBonus + winBonus + player.collectedCoins;

    saveData.coins += totalCoins;
    persistSave();

    const titleEl = document.getElementById('result-title');
    const reasonEl = document.getElementById('result-reason');
    if (playerWon) {
      titleEl.textContent = 'VICTORY!';
      titleEl.style.color = '#00ffaa';
      reasonEl.textContent = aliveRacers.length === 1
        ? '최후의 생존자가 되어 승리했습니다!'
        : `1분 종료 · 최다 처치(${player.kills}킬)로 우승했습니다!`;
    } else {
      titleEl.textContent = 'GAME OVER';
      titleEl.style.color = '#ff3b6b';
      reasonEl.textContent = `우승자: ${winner.name} (${winner.kills}킬)`;
    }

    document.getElementById('res-rank').textContent = `#${playerRank}`;
    document.getElementById('res-kills').textContent = `${player.kills}`;
    document.getElementById('res-time').textContent = `${(player.alive ? elapsedMatch : player.survivalTime).toFixed(1)}s`;
    document.getElementById('res-coins').textContent = `+${totalCoins} 💰`;

    const board = document.getElementById('scoreboard');
    board.innerHTML = '';
    sorted.forEach((r, idx) => {
      const row = document.createElement('div');
      row.className = `score-row${r.isPlayer ? ' player' : ''}`;
      row.innerHTML = `
        <span>#${idx + 1} ${r.name} ${r.alive ? '🟢 생존' : '💥 탈락'}</span>
        <span>${r.kills} KILLS</span>
      `;
      board.appendChild(row);
    });

    showOnlyOverlay('result-screen');
  }

  // =========================================================
  // 11. LOBBY & SHOP UI
  // =========================================================
  function showOnlyOverlay(id) {
    ['lobby-screen', 'shop-screen', 'result-screen'].forEach(elId => {
      document.getElementById(elId).classList.toggle('hidden', elId !== id);
    });
  }

  function renderMapSelector() {
    const containerEl = document.getElementById('map-selector');
    if (!containerEl) return;
    containerEl.innerHTML = '';
    MAPS.forEach(m => {
      const chip = document.createElement('div');
      chip.className = `map-chip${m.id === selectedMapId ? ' active' : ''}`;
      chip.innerHTML = `
        <span class="map-chip-icon">${m.icon}</span>
        <span class="map-chip-name">${m.name}</span>
        <span class="map-chip-sub">${m.sub}</span>
      `;
      chip.addEventListener('click', () => {
        selectedMapId = m.id;
        buildArenaGeometry(selectedMapId);
        updateBoundaryVisuals(INITIAL_RADIUS);
        renderMapSelector();
      });
      containerEl.appendChild(chip);
    });
  }

  let currentShopTab = 'bikes'; // 'bikes' | 'trails'

  function refreshLobbyUI() {
    const tier = getEquippedTier();
    const trail = getEquippedTrail();
    document.getElementById('lobby-coins').textContent = String(saveData.coins);
    document.getElementById('lobby-bike-name').textContent = tier.name;
    document.getElementById('lobby-trail-name').textContent = `${trail.icon} ${trail.name}`;
    document.getElementById('lobby-bike-stats').textContent = tier.perkText;
    const dot = document.getElementById('lobby-bike-dot');
    dot.classList.toggle('rainbow-bg', tier.rainbow);
    dot.style.background = tier.rainbow ? '' : tier.cssColor;
    dot.style.color = tier.cssColor;
    renderMapSelector();
  }

  function renderShop(tab = currentShopTab) {
    currentShopTab = tab;
    document.getElementById('shop-coins').textContent = String(saveData.coins);
    document.getElementById('tab-bikes').classList.toggle('active', tab === 'bikes');
    document.getElementById('tab-trails').classList.toggle('active', tab === 'trails');
    document.getElementById('shop-desc').textContent = tab === 'bikes'
      ? '단계별로 오토바이를 해금하면 네온 색상과 성능(속도·컨트롤·부스터)이 함께 진화합니다!'
      : '주행 시 뒤에 남는 4초 빛 벽과 파티클 이펙트(불꽃·물·꽃잎·나뭇잎·용)를 꾸며보세요!';

    const list = document.getElementById('shop-list');
    list.innerHTML = '';

    if (tab === 'bikes') {
      BIKE_TIERS.forEach(tier => {
        const unlocked = saveData.unlocked.includes(tier.id);
        const equipped = saveData.equipped === tier.id;

        const card = document.createElement('div');
        card.className = `shop-card${equipped ? ' equipped' : ''}`;

        const btnClass = equipped ? 'active' : (unlocked ? 'equip' : 'buy');
        const btnText = equipped ? '장착 중 ✓' : (unlocked ? '장착하기' : `해금 (${tier.price} 💰)`);

        card.innerHTML = `
          <div class="shop-card-top">
            <div class="swatch${tier.rainbow ? ' rainbow-bg' : ''}" style="background:${tier.cssColor}; box-shadow:0 0 12px ${tier.cssColor}"></div>
            <div>
              <div class="shop-tier">${tier.tierLabel}</div>
              <div class="shop-name">${tier.name}</div>
            </div>
          </div>
          <div class="shop-perks">${tier.perkText}</div>
          <button class="shop-btn ${btnClass}" ${(!unlocked && saveData.coins < tier.price) ? 'disabled' : ''}>${btnText}</button>
        `;

        const btn = card.querySelector('button');
        btn.addEventListener('click', () => {
          if (equipped) return;
          if (unlocked) {
            saveData.equipped = tier.id;
          } else if (saveData.coins >= tier.price) {
            saveData.coins -= tier.price;
            saveData.unlocked.push(tier.id);
            saveData.equipped = tier.id;
          }
          persistSave();
          renderShop('bikes');
          refreshLobbyUI();
        });

        list.appendChild(card);
      });
    } else {
      TRAIL_STYLES.forEach(tr => {
        const unlocked = saveData.unlockedTrails.includes(tr.id);
        const equipped = saveData.equippedTrail === tr.id;

        const card = document.createElement('div');
        card.className = `shop-card${equipped ? ' equipped' : ''}`;

        const btnClass = equipped ? 'active' : (unlocked ? 'equip' : 'buy');
        const btnText = equipped ? '장착 중 ✓' : (unlocked ? '장착하기' : `해금 (${tr.price} 💰)`);

        card.innerHTML = `
          <div class="shop-card-top">
            <div class="swatch" style="background:${tr.cssColor}; box-shadow:0 0 12px ${tr.cssColor}; display:flex; align-items:center; justify-content:center; font-size:13px">${tr.icon}</div>
            <div>
              <div class="shop-tier">TRAIL EFFECT</div>
              <div class="shop-name">${tr.name}</div>
            </div>
          </div>
          <div class="shop-perks">${tr.desc}</div>
          <button class="shop-btn ${btnClass}" ${(!unlocked && saveData.coins < tr.price) ? 'disabled' : ''}>${btnText}</button>
        `;

        const btn = card.querySelector('button');
        btn.addEventListener('click', () => {
          if (equipped) return;
          if (unlocked) {
            saveData.equippedTrail = tr.id;
          } else if (saveData.coins >= tr.price) {
            saveData.coins -= tr.price;
            saveData.unlockedTrails.push(tr.id);
            saveData.equippedTrail = tr.id;
          }
          persistSave();
          renderShop('trails');
          refreshLobbyUI();
        });

        list.appendChild(card);
      });
    }
  }

  function endObbyRace() {
    gameState = 'ended';
    sound.updateEngine(0, false, false, false);
    sound.updateSkid(0);
    startLightsEl.classList.add('hidden');
    document.getElementById('hud').classList.add('hidden');
    document.getElementById('btn-exit-practice').classList.add('hidden');

    const sorted = [...racers].sort((a, b) => {
      if (a.obbyFinished !== b.obbyFinished) return a.obbyFinished ? -1 : 1;
      if (a.obbyFinished && b.obbyFinished) return a.obbyFinishTime - b.obbyFinishTime;
      return a.z - b.z;
    });
    const player = racers[0];
    const playerRank = sorted.findIndex(r => r.isPlayer) + 1;
    const playerWon = playerRank === 1;

    const rankBonus = Math.max(20, (racers.length + 1 - playerRank) * 28);
    const totalCoins = rankBonus + player.collectedCoins;
    saveData.coins += totalCoins;
    persistSave();

    const titleEl = document.getElementById('result-title');
    const reasonEl = document.getElementById('result-reason');
    titleEl.textContent = playerWon ? '1ST PLACE!' : `FINISH #${playerRank}`;
    titleEl.style.color = playerWon ? '#00ffaa' : '#ff9f1c';
    reasonEl.textContent = playerWon
      ? '오비 장애물 레이스에서 1등으로 골인했습니다!'
      : `우승자: ${sorted[0].name} · 완주 순위 #${playerRank}`;

    document.getElementById('res-rank').textContent = `#${playerRank}`;
    document.getElementById('res-kills').textContent = 'OBBY';
    document.getElementById('res-time').textContent = `${elapsedMatch.toFixed(1)}s`;
    document.getElementById('res-coins').textContent = `+${totalCoins} 💰`;

    const board = document.getElementById('scoreboard');
    board.innerHTML = '';
    sorted.forEach((r, idx) => {
      const pct = Math.min(100, Math.max(0, Math.round((-r.z / OBBY_LENGTH) * 100)));
      const row = document.createElement('div');
      row.className = `score-row${r.isPlayer ? ' player' : ''}`;
      row.innerHTML = `
        <span>#${idx + 1} ${r.name}</span>
        <span>${r.obbyFinished ? `${r.obbyFinishTime.toFixed(1)}s 완주` : `${pct}%`}</span>
      `;
      board.appendChild(row);
    });

    showOnlyOverlay('result-screen');
  }

  document.getElementById('victory-overlay').addEventListener('click', finishCelebration);
  document.getElementById('btn-play').addEventListener('click', () => startMatch('survival'));
  document.getElementById('btn-obby').addEventListener('click', () => startMatch('obby'));
  document.getElementById('btn-practice').addEventListener('click', () => startMatch('practice'));
  document.getElementById('btn-exit-practice').addEventListener('click', exitPracticeToLobby);
  document.getElementById('btn-retry').addEventListener('click', () => startMatch(lastPlayMode));

  document.getElementById('btn-shop').addEventListener('click', () => {
    renderShop('bikes');
    showOnlyOverlay('shop-screen');
  });
  document.getElementById('btn-trail-shop').addEventListener('click', () => {
    renderShop('trails');
    showOnlyOverlay('shop-screen');
  });
  document.getElementById('tab-bikes').addEventListener('click', () => renderShop('bikes'));
  document.getElementById('tab-trails').addEventListener('click', () => renderShop('trails'));
  document.getElementById('btn-result-shop').addEventListener('click', () => {
    renderShop('bikes');
    showOnlyOverlay('shop-screen');
  });
  document.getElementById('btn-shop-back').addEventListener('click', () => {
    refreshLobbyUI();
    showOnlyOverlay('lobby-screen');
  });
  document.getElementById('btn-result-lobby').addEventListener('click', () => {
    refreshLobbyUI();
    showOnlyOverlay('lobby-screen');
  });

  // =========================================================
  // 12. RENDER & ANIMATION LOOP (WITH LOBBY IDLE CAMERA)
  // =========================================================
  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (gameState === 'playing') {
      update(dt);
    } else if (gameState === 'celebrating') {
      updateCelebration(dt);
    } else {
      // Orbit camera gently in lobby/result
      const t = now * 0.00025;
      camera.position.set(Math.cos(t) * 95, 42, Math.sin(t) * 95);
      camera.lookAt(0, 0, 0);
    }

    renderer.render(scene, camera);
  }

  refreshLobbyUI();
  requestAnimationFrame(animate);
})();
