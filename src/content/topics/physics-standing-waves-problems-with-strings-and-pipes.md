---
title: "Standing Waves: Problems with Strings and Pipes"
level: 5
subject: physics
unit: "F"
order: 8
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A string between two nails can only vibrate in certain ways. Count the half waves that fit, and you can tune a guitar, build a flute or measure the speed of sound."
---
In 1809, Ernst Chladni stood before Napoleon with a violin bow, a metal plate and a handful of sand. He sprinkled the sand on the plate and drew the bow along its edge. The plate sang, the grains began to dance, and then they ran together into a star. He stroked another spot, the note was higher, and the star became a grid. Napoleon stayed for two hours. What the emperor saw was where the plate **wasn't** moving. Every sound has its own pattern of places that stand still, and if you can count them, you know the note.

## A wave that stays where it is

Send a wave along a string that's fixed at the end. It comes back upside down and meets the ones that follow. In most cases, that makes a mess. But at certain frequencies, the two fit each other so well that the string swings in beautiful, steady arches. Some points never move at all: the **nodes**. Halfway between them are the points that swing the most, the **antinodes**.

$$
y = 2A\sin(kx)\cos(\omega t)
$$

Look at how $x$ and $t$ are now in separate factors. Nothing travels anymore. Each point has its own amplitude, $2A\sin(kx)$, and they all go through zero at the same time.

One fact solves nearly all the problems: **from one node to the next, it's half a wavelength**, and from a node to the nearest antinode, a quarter.

## Three cases

What's at the two ends?

| Ends | Example | What fits | Frequencies |
|---|---|---|---|
| node – node | string | $L = n\frac{\lambda}{2}$ | $f_n = n\frac{v}{2L}$, $n = 1, 2, 3\ldots$ |
| antinode – antinode | flute, open pipe | $L = n\frac{\lambda}{2}$ | the same |
| node – antinode | clarinet, bottle | $L = n\frac{\lambda}{4}$, only odd $n$ | $f_n = n\frac{v}{4L}$, $n = 1, 3, 5\ldots$ |

![Three columns with the first three patterns for a string fixed at both ends, for a pipe open at both ends and for a pipe closed at one end, with nodes and antinodes marked.](/figures/standing-three.svg)

The air can't move at a closed end, so there's a node. At an open end it moves the most. The lowest frequency is the **fundamental**, and it gives the note its name. The others sound along with it, and they make the difference between a violin and a trumpet.

**Example 1.** A pipe of 50 cm, with sound at 340 m/s. Open at both ends: $f_1 = \frac{340}{1.0} = 340$ Hz, then 680, 1,020. Closed at one end: $f_1 = \frac{340}{2.0} = 170$ Hz, then 510, 850. Put your hand over the end of a paper tube and blow. It sounds an octave lower.

## Tuning a string

In a string, the speed depends on the tension $T$ and on the mass per meter $\mu$: $v = \sqrt{\frac{T}{\mu}}$. So

$$
f_1 = \frac{1}{2L}\sqrt{\frac{T}{\mu}}
$$

A guitar player uses all three. With the pegs they change $T$, with their finger $L$, and the six strings differ in $\mu$.

**Example 2.** The A string of a guitar is 65 cm long, with 110 Hz and $\mu = 3.5$ g/m.
- Speed: $v = 2Lf = 143$ m/s.
- Tension: $T = \mu v^2 = 0.0035 \times 143^2 = 72$ N.
- To play a C at 131 Hz, the finger has to shorten it to $L = 65 \times \frac{110}{131} = 54.6$ cm.
- If it's out of tune at 108 Hz, the tension is too small by the factor $\left(\frac{108}{110}\right)^2 = 0.964$. That's 3.6%, twice the error of the frequency.

The wavelength **on the string** is 1.30 m, and in the air it's $\frac{340}{110} = 3.1$ m. The frequency is what passes from one to the other, and never the wavelength. Many people lose points there.

## Finding $n$ when nobody tells you

**Example 3.** A string resonates at 420 Hz and then next at 490 Hz, and at nothing in between. What's its fundamental? Two neighboring harmonics of a string differ by $f_1$: 70 Hz. Check: $\frac{420}{70} = 6$ and $\frac{490}{70} = 7$. It fits.

And for a pipe with 425 Hz and then 595 Hz? The difference is 170 Hz, but $\frac{425}{170} = 2.5$. That isn't a whole number. So it's closed at one end, where the neighbors are two steps apart: $f_1 = 85$ Hz, and they're the 5th and the 7th.

**Example 4: measuring the speed of sound.** Hold a tuning fork of 512 Hz over a glass tube with water in it and let the water down slowly. It gets loud when the air is 16.1 cm long, and again at 49.5 cm. Between two such places it's half a wavelength: $\lambda = 2(49.5 - 16.1) = 66.8$ cm. $v = 0.668 \times 512 = 342$ m/s. Why not simply take four times 16.1 cm? It'd be 64.4, and that's too short. The antinode is a bit outside of the tube, and by taking the **difference** you get rid of that error.

![A tuning fork above a tube with water at two different levels. In the first the air holds a quarter of a wave, in the second three quarters, and the difference is marked as half a wavelength.](/figures/water-tube.svg)

## Your turn

**What's the distance between two neighboring nodes?** Half a wavelength.

**Why does a pipe closed at one end have only odd harmonics?** It has a node at one end and an antinode at the other, and only an odd number of quarter waves fits between them.

**The tension of a string is made four times as large. What happens to the note?** Its frequency doubles, so it's an octave higher.

**Is the wavelength of a note on the string the same as in the air?** No. The frequency is the same, but the speeds are different, and so are the wavelengths.

**In a standing wave, do all points swing with the same amplitude?** No. It goes from zero at the nodes to its largest value at the antinodes.

## What to take away

A standing wave has nodes half a wavelength apart. A string and an open pipe hold a whole number of half waves, $f_n = n\frac{v}{2L}$, and a pipe closed at one end an odd number of quarter waves, $f_n = n\frac{v}{4L}$. For strings $v = \sqrt{\frac{T}{\mu}}$. The difference between neighboring resonances tells you the fundamental and the kind of pipe. From the string to the air, the frequency stays and the wavelength changes.
