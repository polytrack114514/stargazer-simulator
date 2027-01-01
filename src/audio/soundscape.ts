/**
 * 观测点的环境音。全部用 WebAudio 现场合成，不依赖音频文件：
 * 虫鸣是一串高频短脉冲，风是低通噪声加缓慢起伏，快门是一声干脆的"咔"。
 */

export class Soundscape {
  private context: AudioContext | null = null;
  private master: GainNode | null = null;
  private windGain: GainNode | null = null;
  private cricketGain: GainNode | null = null;
  private cricketTimer = 0;
  private enabled = true;
  private started = false;
  private tapeNodes: { source: AudioBufferSourceNode; hum: OscillatorNode; gain: GainNode } | null = null;

  /** 必须在用户手势里调用一次（浏览器自动播放策略）。 */
  start(): void {
    if (this.started) {
      void this.context?.resume();
      return;
    }
    if (typeof window.AudioContext !== 'function') return;

    const context = new window.AudioContext();
    const master = context.createGain();
    master.gain.value = this.enabled ? 0.55 : 0;
    master.connect(context.destination);

    const noise = this.makeNoise(context, 3);

    // 风：低通噪声，滤波频率与音量都缓慢起伏
    const windSource = context.createBufferSource();
    windSource.buffer = noise;
    windSource.loop = true;
    const windFilter = context.createBiquadFilter();
    windFilter.type = 'lowpass';
    windFilter.frequency.value = 420;
    windFilter.Q.value = 0.6;
    const windGain = context.createGain();
    windGain.gain.value = 0.055;
    windSource.connect(windFilter).connect(windGain).connect(master);
    windSource.start();

    const windLfo = context.createOscillator();
    windLfo.frequency.value = 0.07;
    const windLfoGain = context.createGain();
    windLfoGain.gain.value = 180;
    windLfo.connect(windLfoGain).connect(windFilter.frequency);
    windLfo.start();

    const gustLfo = context.createOscillator();
    gustLfo.frequency.value = 0.13;
    const gustGain = context.createGain();
    gustGain.gain.value = 0.022;
    gustLfo.connect(gustGain).connect(windGain.gain);
    gustLfo.start();

    // 虫鸣单独一根总线，进屋时压低
    const cricketGain = context.createGain();
    cricketGain.gain.value = 0.02;
    cricketGain.connect(master);

    this.context = context;
    this.master = master;
    this.windGain = windGain;
    this.cricketGain = cricketGain;
    this.started = true;

    this.scheduleCricket();
  }

  /** 室内外切换：屋里几乎听不到虫鸣，风声也更闷。 */
  setIndoor(indoor: boolean): void {
    if (!this.context || !this.windGain || !this.cricketGain) return;
    const now = this.context.currentTime;
    this.windGain.gain.setTargetAtTime(indoor ? 0.018 : 0.055, now, 0.4);
    this.cricketGain.gain.setTargetAtTime(indoor ? 0.002 : 0.02, now, 0.4);
  }

  /** 快门：一声短促的叶片开合。 */
  shutter(): void {
    const context = this.context;
    const master = this.master;
    if (!context || !master || !this.enabled) return;

    const now = context.currentTime;
    const click = context.createOscillator();
    click.type = 'square';
    click.frequency.setValueAtTime(2400, now);
    click.frequency.exponentialRampToValueAtTime(760, now + 0.045);
    const clickGain = context.createGain();
    clickGain.gain.setValueAtTime(0.0001, now);
    clickGain.gain.exponentialRampToValueAtTime(0.16, now + 0.004);
    clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);
    click.connect(clickGain).connect(master);
    click.start(now);
    click.stop(now + 0.09);

    const noise = context.createBufferSource();
    noise.buffer = this.makeNoise(context, 0.09);
    const filter = context.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 1600;
    const noiseGain = context.createGain();
    noiseGain.gain.setValueAtTime(0.12, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
    noise.connect(filter).connect(noiseGain).connect(master);
    noise.start(now);
  }

  /** 远处猫头鹰：两声低沉的“咕—咕” */
  owl(): void {
    const context = this.context;
    const master = this.master;
    if (!context || !master || !this.enabled) return;
    const now = context.currentTime;
    for (const delay of [0, 0.42]) {
      const osc = context.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(360, now + delay);
      osc.frequency.exponentialRampToValueAtTime(315, now + delay + 0.22);
      const gain = context.createGain();
      gain.gain.setValueAtTime(0.0001, now + delay);
      gain.gain.exponentialRampToValueAtTime(0.045, now + delay + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + 0.28);
      osc.connect(gain).connect(master);
      osc.start(now + delay);
      osc.stop(now + delay + 0.3);
    }
  }

  /** 守到日出：四声渐次升高的柔和钟音与一层暖噪声 */
  sunrise(): void {
    const context = this.context;
    const master = this.master;
    if (!context || !master || !this.enabled) return;
    const now = context.currentTime;
    const notes = [392, 523.25, 659.25, 783.99];
    notes.forEach((freq, index) => {
      const at = now + index * 0.3;
      const osc = context.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const gain = context.createGain();
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(0.05, at + 0.09);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 1.8);
      osc.connect(gain).connect(master);
      osc.start(at);
      osc.stop(at + 1.9);
    });
    const noise = context.createBufferSource();
    noise.buffer = this.makeNoise(context, 2.6);
    const filter = context.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 900;
    filter.Q.value = 0.5;
    const noiseGain = context.createGain();
    noiseGain.gain.setValueAtTime(0.0001, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.018, now + 0.9);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.5);
    noise.connect(filter).connect(noiseGain).connect(master);
    noise.start(now);
  }

  /** 流星许愿时的一声轻柔铃音 */
  wishChime(): void {
    const context = this.context;
    const master = this.master;
    if (!context || !master || !this.enabled) return;
    const now = context.currentTime;
    for (const [freq, delay] of [
      [880, 0],
      [1318.5, 0.16],
    ] as const) {
      const osc = context.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const gain = context.createGain();
      gain.gain.setValueAtTime(0.0001, now + delay);
      gain.gain.exponentialRampToValueAtTime(0.035, now + delay + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + 0.7);
      osc.connect(gain).connect(master);
      osc.start(now + delay);
      osc.stop(now + delay + 0.75);
    }
  }

  /** 旅行者号金唱片：一段缓慢滑音的电子合成声，像来自星际的问候 */
  goldenRecord(): void {
    const context = this.context;
    const master = this.master;
    if (!context || !master || !this.enabled) return;
    const now = context.currentTime;
    const glides = [
      [220, 330, 0, 1.1],
      [330, 196, 0.5, 1.2],
      [262, 392, 1.1, 1.0],
      [392, 294, 1.7, 1.4],
    ] as const;
    for (const [from, to, delay, length] of glides) {
      const osc = context.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(from, now + delay);
      osc.frequency.exponentialRampToValueAtTime(to, now + delay + length);
      const gain = context.createGain();
      gain.gain.setValueAtTime(0.0001, now + delay);
      gain.gain.exponentialRampToValueAtTime(0.035, now + delay + 0.18);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + length);
      osc.connect(gain).connect(master);
      osc.start(now + delay);
      osc.stop(now + delay + length + 0.05);
    }
    const noise = context.createBufferSource();
    noise.buffer = this.makeNoise(context, 3);
    const filter = context.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1400;
    filter.Q.value = 0.6;
    const noiseGain = context.createGain();
    noiseGain.gain.setValueAtTime(0.0001, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.012, now + 0.8);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);
    noise.connect(filter).connect(noiseGain).connect(master);
    noise.start(now);
  }

  /** 解锁彩蛋：三声清亮的上升铃音 */
  eggUnlock(): void {
    const context = this.context;
    const master = this.master;
    if (!context || !master || !this.enabled) return;
    const now = context.currentTime;
    [659.25, 987.77, 1318.51].forEach((freq, index) => {
      const at = now + index * 0.11;
      const osc = context.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const gain = context.createGain();
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(0.04, at + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.55);
      osc.connect(gain).connect(master);
      osc.start(at);
      osc.stop(at + 0.6);
    });
  }

  /** 脚架被碰到：一声很闷的金属轻响 */
  tripodTap(): void {
    const context = this.context;
    const master = this.master;
    if (!context || !master || !this.enabled) return;
    const now = context.currentTime;
    const osc = context.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(170, now);
    osc.frequency.exponentialRampToValueAtTime(90, now + 0.09);
    const gain = context.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.07, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
    osc.connect(gain).connect(master);
    osc.start(now);
    osc.stop(now + 0.12);
  }

  /** GoTo 电机：一段带轻微噪声的转动声，duration 秒后自动停 */
  gotoSlew(duration: number): void {
    const context = this.context;
    const master = this.master;
    if (!context || !master || !this.enabled) return;
    const now = context.currentTime;
    const osc = context.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(68, now);
    osc.frequency.linearRampToValueAtTime(112, now + duration * 0.45);
    osc.frequency.linearRampToValueAtTime(82, now + duration);
    const filter = context.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;
    filter.Q.value = 1.4;
    const gain = context.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.028, now + 0.18);
    gain.gain.setValueAtTime(0.028, now + Math.max(0.2, duration - 0.25));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(filter).connect(gain).connect(master);
    osc.start(now);
    osc.stop(now + duration + 0.05);

    const noise = context.createBufferSource();
    noise.buffer = this.makeNoise(context, Math.max(0.3, duration));
    const noiseFilter = context.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.value = 260;
    noiseFilter.Q.value = 0.8;
    const noiseGain = context.createGain();
    noiseGain.gain.setValueAtTime(0.0001, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.02, now + 0.15);
    noiseGain.gain.setValueAtTime(0.02, now + Math.max(0.2, duration - 0.2));
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    noise.connect(noiseFilter).connect(noiseGain).connect(master);
    noise.start(now);
  }

  /** GoTo 到位：电机停下的一声轻响与低沉的到位声 */
  gotoArrive(): void {
    const context = this.context;
    const master = this.master;
    if (!context || !master || !this.enabled) return;
    const now = context.currentTime;
    const osc = context.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(120, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.14);
    const gain = context.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.085, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.17);
    osc.connect(gain).connect(master);
    osc.start(now);
    osc.stop(now + 0.18);

    const noise = context.createBufferSource();
    noise.buffer = this.makeNoise(context, 0.08);
    const filter = context.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 900;
    const noiseGain = context.createGain();
    noiseGain.gain.setValueAtTime(0.04, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
    noise.connect(filter).connect(noiseGain).connect(master);
    noise.start(now);
  }

  /** 猫被惊动时的一声短叫 */
  catMeow(): void {
    const context = this.context;
    const master = this.master;
    if (!context || !master || !this.enabled) return;
    const now = context.currentTime;
    const osc = context.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(540, now);
    osc.frequency.exponentialRampToValueAtTime(760, now + 0.1);
    osc.frequency.exponentialRampToValueAtTime(430, now + 0.34);
    const vibrato = context.createOscillator();
    vibrato.frequency.value = 18;
    const vibratoGain = context.createGain();
    vibratoGain.gain.value = 22;
    vibrato.connect(vibratoGain).connect(osc.frequency);
    const gain = context.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.05, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);
    osc.connect(gain).connect(master);
    osc.start(now);
    vibrato.start(now);
    osc.stop(now + 0.38);
    vibrato.stop(now + 0.38);
  }

  /** 旧磁带的嘶嘶底噪与偶尔的爆音 */
  tapeStart(): void {
    const context = this.context;
    const master = this.master;
    if (!context || !master || !this.enabled || this.tapeNodes) return;
    const now = context.currentTime;
    const source = context.createBufferSource();
    source.buffer = this.makeNoise(context, 3);
    source.loop = true;
    const filter = context.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1700;
    filter.Q.value = 0.45;
    const gain = context.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.022, now + 0.4);
    source.connect(filter).connect(gain).connect(master);
    source.start(now);

    const hum = context.createOscillator();
    hum.type = 'sine';
    hum.frequency.value = 58;
    const humGain = context.createGain();
    humGain.gain.value = 0.008;
    hum.connect(humGain).connect(gain);
    hum.start(now);
    this.tapeNodes = { source, hum, gain };
  }

  tapeStop(): void {
    const context = this.context;
    const nodes = this.tapeNodes;
    if (!context || !nodes) return;
    this.tapeNodes = null;
    const now = context.currentTime;
    nodes.gain.gain.setTargetAtTime(0.0001, now, 0.08);
    try {
      nodes.source.stop(now + 0.4);
      nodes.hum.stop(now + 0.4);
    } catch {
      // 已经停止时忽略
    }
  }

  /** 静音开关，返回当前是否静音。 */
  toggleMute(): boolean {
    this.enabled = !this.enabled;
    if (this.master && this.context) {
      this.master.gain.setTargetAtTime(this.enabled ? 0.55 : 0, this.context.currentTime, 0.05);
    }
    return !this.enabled;
  }

  get muted(): boolean {
    return !this.enabled;
  }

  private makeNoise(context: AudioContext, seconds: number): AudioBuffer {
    const length = Math.max(1, Math.floor(context.sampleRate * seconds));
    const buffer = context.createBuffer(1, length, context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) data[i] = Math.random() * 2 - 1;
    return buffer;
  }

  /** 一次一声蟋蟀：几个 4 kHz 短脉冲，间隔随机。 */
  private scheduleCricket = (): void => {
    const context = this.context;
    const bus = this.cricketGain;
    if (!context || !bus) return;

    const now = context.currentTime;
    const pulses = 2 + Math.floor(Math.random() * 3);
    const base = 3800 + Math.random() * 900;
    for (let i = 0; i < pulses; i += 1) {
      const at = now + i * 0.055;
      const osc = context.createOscillator();
      osc.type = 'triangle';
      osc.frequency.value = base;
      const gain = context.createGain();
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(0.7, at + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.042);
      osc.connect(gain).connect(bus);
      osc.start(at);
      osc.stop(at + 0.05);
    }

    // 另一只虫在远处回应
    const delay = 420 + Math.random() * 900;
    this.cricketTimer = window.setTimeout(this.scheduleCricket, delay);
  };

  dispose(): void {
    window.clearTimeout(this.cricketTimer);
    void this.context?.close();
  }
}
