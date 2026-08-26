// Synthesized paper-flip "swish" — a short filtered noise burst, generated
// on the fly via Web Audio rather than a shipped audio file. Lazily creates
// one shared AudioContext on first use (inside a user-gesture flip handler,
// so autoplay policies don't block it).
let audioContext = null

export function playPageFlipSound() {
  if (typeof window === 'undefined') return
  const AudioContextClass = window.AudioContext || window.webkitAudioContext
  if (!AudioContextClass) return

  if (!audioContext) audioContext = new AudioContextClass()
  if (audioContext.state === 'suspended') audioContext.resume()

  const now = audioContext.currentTime
  const duration = 0.22

  const buffer = audioContext.createBuffer(
    1,
    Math.floor(audioContext.sampleRate * duration),
    audioContext.sampleRate,
  )
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) {
    data[i] = Math.random() * 2 - 1
  }

  const noise = audioContext.createBufferSource()
  noise.buffer = buffer

  const filter = audioContext.createBiquadFilter()
  filter.type = 'bandpass'
  filter.Q.value = 0.9
  filter.frequency.setValueAtTime(1100, now)
  filter.frequency.exponentialRampToValueAtTime(3400, now + duration * 0.35)
  filter.frequency.exponentialRampToValueAtTime(650, now + duration)

  const gain = audioContext.createGain()
  gain.gain.setValueAtTime(0, now)
  gain.gain.linearRampToValueAtTime(0.3, now + 0.015)
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration)

  noise.connect(filter)
  filter.connect(gain)
  gain.connect(audioContext.destination)

  noise.start(now)
  noise.stop(now + duration)
}
