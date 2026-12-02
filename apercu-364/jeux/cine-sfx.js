// Bruitages des cinématiques (Nicolas 30/11) : évolution et LR « Vortex ».
// Tout est synthétisé avec Web Audio (aucun fichier son). `getAC` renvoie un AudioContext déjà débloqué, ou null pour rester muet.

function kit(a) {
  // Bus principal + petite réverbération (réponse impulsionnelle générée) pour donner de l'ampleur.
  if (!a.__cineBus) {
    const out = a.createGain(); out.gain.value = .9;
    const comp = a.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4;
    const rev = a.createConvolver(), len = a.sampleRate * 2.4, ir = a.createBuffer(2, len, a.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); }
    rev.buffer = ir; const wet = a.createGain(); wet.gain.value = .28;
    out.connect(comp); out.connect(rev); rev.connect(wet); wet.connect(comp); comp.connect(a.destination);
    a.__cineBus = out;
  }
  const bus = a.__cineBus, now = a.currentTime + .02;
  const nb = d => { const b = a.createBuffer(1, Math.max(1, a.sampleRate * d), a.sampleRate), x = b.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; const s = a.createBufferSource(); s.buffer = b; return s; };
  const env = (g, t, v, att, d) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + att); g.gain.exponentialRampToValueAtTime(0.0001, t + d); };
  const pan = (node, p) => { if (!a.createStereoPanner || !p) return node; const s = a.createStereoPanner(); s.pan.value = p; node.connect(s); return s; };
  return {
    // note : fréquence f (ou glissando f → f1), à `at` secondes, durée d, volume v
    tone(f, at, d, v, type = 'sine', f1, att = .01, p = 0) {
      const t = now + at, o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.setValueAtTime(f, t);
      if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + d); env(g, t, v, att, d); o.connect(g); pan(g, p).connect(bus); o.start(t); o.stop(t + d + .05);
    },
    // souffle filtré (passe-bande f0 → f1)
    swish(at, d, f0, f1, v, q = 1, att = .02, type = 'bandpass', p = 0) {
      const t = now + at, s = nb(d), f = a.createBiquadFilter(), g = a.createGain(); f.type = type; f.Q.value = q;
      f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + d); env(g, t, v, att, d);
      s.connect(f); f.connect(g); pan(g, p).connect(bus); s.start(t); s.stop(t + d);
    },
    // grondement grave qui monte (montée en puissance)
    riser(at, d, f0, f1, v) {
      const t = now + at, g = a.createGain(), lp = a.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 6;
      lp.frequency.setValueAtTime(300, t); lp.frequency.exponentialRampToValueAtTime(4000, t + d);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + d * .95); g.gain.exponentialRampToValueAtTime(0.0001, t + d + .08);
      [-7, 0, 7].forEach(dt => { const o = a.createOscillator(); o.type = 'sawtooth'; o.detune.value = dt; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + d); o.connect(lp); o.start(t); o.stop(t + d + .1); });
      lp.connect(g); g.connect(bus);
    },
    // impact : grosse caisse grave + éclat de bruit
    boom(at, v = .5) {
      this.tone(110, at, 1.1, v, 'sine', 32, .005);
      this.tone(55, at, 1.6, v * .6, 'sine', 30, .01);
      this.swish(at, .7, 1800, 200, v * .5, .5, .003, 'lowpass');
      this.swish(at, .25, 6000, 9000, v * .25, .3, .002, 'highpass');
    },
    // scintillement aigu (reflet, étincelles)
    sparkle(at, n, v, base = 2000) { for (let i = 0; i < n; i++) this.tone(base * (1 + Math.random() * 1.5), at + i * .055 + Math.random() * .03, .25, v, 'sine', 0, .005, (Math.random() - .5) * 1.4); },
    // accord de victoire selon la rareté
    chord(at, notes, d, v) { notes.forEach((f, i) => { this.tone(f, at + i * .07, d, v, 'triangle', 0, .02, (i % 2 ? .3 : -.3)); this.tone(f * 2, at + i * .07, d * .6, v * .25, 'sine'); this.tone(f / 2, at, d * 1.2, v * .3, 'sine', 0, .05); }); }
  };
}

const CH = {
  E: [523, 659, 784], L: [587, 740, 880, 1175], M: [659, 831, 988, 1319],
  S: [523, 784, 1047, 1319, 1568], T: [523, 659, 784, 1047, 1319, 1760]
};
const ok = getAC => { try { return getAC && getAC(); } catch (e) { return null; } };

// Une étape d'évolution (mêmes instants que evo-cine.js : jetons 380 ms, anneaux 700 ms, charge 1750, fêlures 1900,
// flash 2550, nouvelle carte 2700, reflet 3150, titre 3300). `r` = rareté de la forme obtenue.
export function evoStepSfx(getAC, r) {
  const a = ok(getAC); if (!a) return; const k = kit(a);
  k.tone(55, 0, 2.7, .08, 'sine', 70, .6);                                     // nappe grave
  for (let i = 0; i < 4; i++) k.swish(.38 + i * .12, .9, 500, 2600, .05, 2, .2, 'bandpass', [-.8, .8, -.4, .4][i]);   // jetons qui volent
  [0, 1, 2].forEach(i => k.tone(180 + i * 60, .7 + i * .38, .7, .12, 'sine', 90 + i * 30, .01));   // anneaux qui pulsent
  k.riser(1.6, .95, 90, 520, .07);                                              // la carte se charge
  k.swish(1.6, .95, 400, 7000, .06, .8, .5);
  for (let i = 0; i < 10; i++) k.tone(1800 + Math.random() * 2500, 1.9 + i * .05 + Math.random() * .03, .03, .04, 'square');   // fêlures
  k.swish(2.55, .3, 8000, 3000, .2, .4, .004, 'highpass');                       // flash
  k.boom(2.7, .45);                                                             // nouvelle forme
  k.chord(2.72, CH[r] || CH.M, 1.6, .07);
  k.sparkle(3.15, 7, .025);                                                     // reflet
  k.tone(1568, 3.3, 1.1, .05, 'sine', 0, .005); k.tone(2349, 3.34, .9, .03, 'sine', 0, .005);   // titre
}

// Cinématique LR « Vortex » (instants de cine.html : spirale 0,2 → 3,2 s, flash 3,3 s, la carte se tourne 3,5 → 4,6 s, reflet 4,4 s).
export function vortexSfx(getAC, r) {
  const a = ok(getAC); if (!a) return; const k = kit(a);
  k.swish(0, 3.3, 200, 2200, .12, 1.4, 1.2, 'bandpass', -.5);                    // tourbillon (gauche → droite)
  k.swish(.3, 3.0, 260, 2800, .1, 1.4, 1, 'bandpass', .5);
  k.riser(.2, 3.05, 55, 440, .09);                                               // montée
  k.tone(41, 0, 3.4, .12, 'sine', 62, 1);                                       // grondement
  for (let i = 0; i < 8; i++) k.swish(.4 + i * .33, .5, 700 + i * 250, 3500 + i * 300, .03, 3, .15, 'bandpass', i % 2 ? .7 : -.7);   // particules
  k.swish(2.95, .35, 300, 9000, .22, .6, .3, 'bandpass');                        // aspiration juste avant le flash
  k.boom(3.3, .6);                                                              // la carte se solidifie
  k.swish(3.3, 2.2, 9000, 2500, .07, .3, .01, 'highpass');                       // traîne de cymbale
  k.chord(3.32, CH[r] || CH.S, 2.6, .085);
  k.swish(3.5, 1.1, 300, 1600, .06, .9, .3, 'bandpass', .3);                     // la carte se retourne
  k.sparkle(4.4, 10, .022, 2400);                                               // reflet holographique
  k.tone(65, 4.6, 1.8, .05, 'sine', 0, .3);                                     // carte qui flotte
}
