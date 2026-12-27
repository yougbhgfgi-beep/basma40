"""Generate an original gentle music-box Christmas love melody (WAV).
Run: python scripts/generate-melody.py
Output: public/media/song.wav
"""
import math
import os
import struct
import wave

SR = 22050
DURATION = 32.0
OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'media', 'song.wav')

def freq(note):
    names = {'C': 0, 'C#': 1, 'D': 2, 'D#': 3, 'E': 4, 'F': 5,
             'F#': 6, 'G': 7, 'G#': 8, 'A': 9, 'A#': 10, 'B': 11}
    name = note[:-1]
    octave = int(note[-1])
    midi = (octave + 1) * 12 + names[name]
    return 440.0 * (2 ** ((midi - 69) / 12))

# Original music-box melody (note, start_sec, duration_sec, gain)
melody = [
    ('E5', 0.0, 1.2, 0.55), ('G5', 1.0, 1.2, 0.5), ('C6', 2.0, 1.6, 0.6),
    ('B5', 3.4, 1.0, 0.45), ('A5', 4.2, 1.2, 0.5), ('G5', 5.2, 1.4, 0.5),
    ('E5', 6.4, 1.0, 0.45), ('D5', 7.2, 1.6, 0.5),
    ('F5', 8.8, 1.2, 0.55), ('A5', 9.8, 1.2, 0.5), ('C6', 10.8, 1.6, 0.6),
    ('B5', 12.2, 1.0, 0.45), ('G5', 13.0, 1.2, 0.5), ('E5', 14.0, 1.4, 0.5),
    ('D5', 15.2, 1.0, 0.45), ('E5', 16.0, 2.0, 0.55),
    ('G5', 18.0, 1.2, 0.5), ('C6', 19.0, 1.2, 0.6), ('D6', 20.0, 1.6, 0.55),
    ('C6', 21.4, 1.0, 0.5), ('A5', 22.2, 1.2, 0.5), ('G5', 23.2, 1.4, 0.5),
    ('E5', 24.4, 1.2, 0.5), ('G5', 25.4, 1.2, 0.5), ('A5', 26.4, 1.6, 0.55),
    ('G5', 28.0, 1.0, 0.45), ('E5', 28.8, 1.2, 0.45), ('C5', 29.8, 2.2, 0.55),
]

# Soft pad chords (list of notes, start, duration)
chords = [
    (['C4', 'E4', 'G4'], 0.0, 8.0),
    (['F4', 'A4', 'C5'], 8.0, 8.0),
    (['C4', 'E4', 'G4'], 16.0, 8.0),
    (['G3', 'B3', 'D4'], 24.0, 8.0),
]

n = int(SR * DURATION)
buf = [0.0] * n

def bell(f, t, amp):
    # music-box bell: fundamental + soft harmonics, quick attack, long exponential decay
    env = (1 - math.exp(-t * 90)) * math.exp(-t * 2.1)
    return amp * env * (
        0.72 * math.sin(2 * math.pi * f * t) +
        0.20 * math.sin(2 * math.pi * f * 2 * t) * math.exp(-t * 1.2) +
        0.08 * math.sin(2 * math.pi * f * 3 * t) * math.exp(-t * 2.0)
    )

for note, start, dur, gain in melody:
    f = freq(note)
    s = int(start * SR)
    for i in range(int(min(dur + 1.5, DURATION - start) * SR)):
        if s + i < n:
            buf[s + i] += bell(f, i / SR, gain * 0.34)

for notes, start, dur in chords:
    s = int(start * SR)
    length = min(int(dur * SR), n - s)
    for k, note in enumerate(notes):
        f = freq(note)
        for i in range(length):
            t = i / SR
            env = min(1, t / 0.8) * min(1, (dur - t) / 0.8)
            buf[s + i] += 0.045 * env * math.sin(2 * math.pi * f * t)

# gentle fade in/out + soft limiting
fade = int(0.8 * SR)
for i in range(n):
    if i < fade:
        buf[i] *= i / fade
    if i > n - fade:
        buf[i] *= (n - i) / fade
    buf[i] = math.tanh(buf[i] * 1.15)

os.makedirs(os.path.dirname(OUT), exist_ok=True)
with wave.open(OUT, 'wb') as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    frames = b''.join(struct.pack('<h', int(max(-1, min(1, v)) * 32767)) for v in buf)
    w.writeframes(frames)
print('Wrote', OUT, os.path.getsize(OUT), 'bytes')
