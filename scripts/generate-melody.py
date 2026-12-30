"""Generate a warm stereo music-box Christmas love medley (WAV).
Arrangement: 'We Wish You a Merry Christmas' + 'Silent Night'
Run: python scripts/generate-melody.py
Output: public/media/song.wav
"""
import math
import os
import struct
import wave

SR = 44100
OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'media', 'song.wav')


def freq(note: str) -> float:
    names = {'C': 0, 'C#': 1, 'D': 2, 'D#': 3, 'E': 4, 'F': 5,
             'F#': 6, 'G': 7, 'G#': 8, 'A': 9, 'A#': 10, 'B': 11}
    name = note[:-1]
    octave = int(note[-1])
    midi = (octave + 1) * 12 + names[name]
    return 440.0 * (2 ** ((midi - 69) / 12))


def seq_to_events(items, start_time=0.0):
    t = start_time
    events = []
    for note, dur, gain in items:
        if note is not None:
            events.append((note, t, dur, gain))
        t += dur
    return events, t


b = 0.50  # We Wish You a Merry Christmas beat
wish_notes = [
    ('G4', b, 0.52),
    ('C5', b, 0.62), ('C5', b * 0.5, 0.52), ('D5', b * 0.5, 0.54), ('C5', b * 0.5, 0.52), ('B4', b * 0.5, 0.48),
    ('A4', b, 0.52), ('A4', b, 0.50), ('A4', b, 0.50),
    ('D5', b, 0.60), ('D5', b * 0.5, 0.52), ('E5', b * 0.5, 0.56), ('D5', b * 0.5, 0.52), ('C5', b * 0.5, 0.50),
    ('B4', b, 0.52), ('G4', b, 0.48), ('G4', b, 0.48),
    ('E5', b, 0.64), ('E5', b * 0.5, 0.54), ('F5', b * 0.5, 0.58), ('E5', b * 0.5, 0.54), ('D5', b * 0.5, 0.52),
    ('C5', b, 0.58), ('A4', b, 0.52), ('G4', b * 0.5, 0.46), ('G4', b * 0.5, 0.46),
    ('A4', b, 0.54), ('D5', b, 0.58), ('B4', b, 0.54),
    ('C5', b * 2.4, 0.66), (None, b * 0.8, 0.0),
]

s = 0.46  # Silent Night beat
silent_notes = [
    ('G5', s * 1.5, 0.58), ('A5', s * 0.5, 0.52), ('G5', s, 0.54), ('E5', s * 3.0, 0.58),
    ('G5', s * 1.5, 0.58), ('A5', s * 0.5, 0.52), ('G5', s, 0.54), ('E5', s * 3.0, 0.58),
    ('D6', s * 2.0, 0.64), ('D6', s, 0.58), ('B5', s * 3.0, 0.60),
    ('C6', s * 2.0, 0.64), ('C6', s, 0.58), ('G5', s * 3.0, 0.58),
    ('A5', s * 2.0, 0.60), ('A5', s, 0.56), ('C6', s * 1.5, 0.62), ('B5', s * 0.5, 0.54), ('A5', s, 0.56),
    ('G5', s * 1.5, 0.58), ('A5', s * 0.5, 0.52), ('G5', s, 0.54), ('E5', s * 3.0, 0.58),
    ('D6', s * 2.0, 0.64), ('D6', s, 0.58), ('F6', s * 1.5, 0.65), ('D6', s * 0.5, 0.56), ('B5', s, 0.56),
    ('C6', s * 3.0, 0.66), ('E6', s * 3.0, 0.64),
    ('C6', s * 1.5, 0.60), ('G5', s * 0.5, 0.52), ('E5', s, 0.54),
    ('G5', s * 1.5, 0.56), ('F5', s * 0.5, 0.50), ('D5', s, 0.50), ('C5', s * 4.5, 0.66),
]

ev1, t1 = seq_to_events(wish_notes, 0.4)
ev2, t2 = seq_to_events(silent_notes, t1 + 0.4)
melody = ev1 + ev2
DURATION = t2 + 1.8

# Warm pad chords aligned to the two sections
chords = [
    (['C4', 'E4', 'G4'], 0.4, 3.0),
    (['F3', 'A3', 'C4'], 3.4, 3.0),
    (['D4', 'F4', 'A4'], 6.4, 1.5),
    (['G3', 'B3', 'D4'], 7.9, 1.5),
    (['C4', 'E4', 'G4'], 9.4, 3.2),
    (['C4', 'E4', 'G4'], t1 + 0.4, 5.5),
    (['G3', 'B3', 'D4'], t1 + 5.9, 2.8),
    (['C4', 'E4', 'G4'], t1 + 8.7, 2.8),
    (['F3', 'A3', 'C4'], t1 + 11.5, 2.8),
    (['C4', 'E4', 'G4'], t1 + 14.3, 2.8),
    (['G3', 'B3', 'D4'], t1 + 17.1, 2.8),
    (['C4', 'E4', 'G4'], t1 + 19.9, DURATION - (t1 + 19.9) - 0.5),
]

n = int(SR * DURATION)
left = [0.0] * n
right = [0.0] * n


def celesta(f: float, t: float, amp: float) -> float:
    env = (1.0 - math.exp(-t * 110.0)) * math.exp(-t * 1.95)
    return amp * env * (
        0.74 * math.sin(2.0 * math.pi * f * t) +
        0.18 * math.sin(2.0 * math.pi * f * 2.0 * t) * math.exp(-t * 1.4) +
        0.08 * math.sin(2.0 * math.pi * f * 3.0 * t) * math.exp(-t * 2.4)
    )


for idx, (note, start, dur, gain) in enumerate(melody):
    f = freq(note)
    s_idx = int(start * SR)
    tail = int(min(dur + 2.0, DURATION - start) * SR)
    pan = 0.45 + 0.1 * math.sin(idx * 0.7)  # subtle stereo movement
    for i in range(tail):
        if s_idx + i < n:
            val = celesta(f, i / SR, gain * 0.36)
            left[s_idx + i] += val * (1.0 - pan * 0.3)
            right[s_idx + i] += val * (0.7 + pan * 0.3)

for notes, start, dur in chords:
    s_idx = int(start * SR)
    length = min(int(dur * SR), n - s_idx)
    for k, note in enumerate(notes):
        f = freq(note)
        detune = 1.0015 if k % 2 == 0 else 0.9985
        for i in range(length):
            t = i / SR
            env = min(1.0, t / 0.9) * min(1.0, (dur - t) / 0.9)
            w = 0.042 * env * math.sin(2.0 * math.pi * f * t)
            w2 = 0.036 * env * math.sin(2.0 * math.pi * f * detune * t)
            left[s_idx + i] += w
            right[s_idx + i] += w2

# Gentle stereo delay/reverb shimmer
delay = int(0.14 * SR)
for i in range(delay, n):
    left[i] += 0.18 * right[i - delay]
    right[i] += 0.18 * left[i - delay]

fade = int(0.9 * SR)
for i in range(n):
    g = 1.0
    if i < fade:
        g *= i / fade
    if i > n - fade:
        g *= (n - i) / fade
    left[i] = math.tanh(left[i] * g * 1.1)
    right[i] = math.tanh(right[i] * g * 1.1)

os.makedirs(os.path.dirname(OUT), exist_ok=True)
with wave.open(OUT, 'wb') as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    frames = bytearray()
    for l_val, r_val in zip(left, right):
        frames += struct.pack('<hh', int(max(-1, min(1, l_val)) * 32767), int(max(-1, min(1, r_val)) * 32767))
    w.writeframes(frames)

print('Wrote', OUT, os.path.getsize(OUT), 'bytes,', round(DURATION, 1), 'sec')
