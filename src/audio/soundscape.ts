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
