---
title: "Sound Intensity and Decibels with Logarithms"
level: 5
subject: physics
unit: "F"
order: 8
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "From a whisper to a rocket there is a factor of a trillion. Logarithms fit it into a scale from 0 to 120, and give you a surprise: two singers aren't twice as loud."
---
Your ears can hear a mosquito on the other side of the room and also a jet engine without breaking at once. Between them, the power that arrives is multiplied by a trillion. No scale in your kitchen can weigh both a grain of dust and an aircraft carrier. The ear can do something like that because it reacts to ratios more than to differences. To describe what it does, we need logarithms.

## What is intensity?

The energy that arrives per second on each square meter:

$$
I = \frac{P}{A}
$$

If the source sends sound equally in all directions, at a distance $r$ the power is spread over a sphere:

$$
I = \frac{P}{4\pi r^2}
$$

At twice the distance, a **quarter** of the intensity.

The ear hears from $I_0 = 10^{-12}$ W/m², the **threshold of hearing**, to about 1 W/m², where it begins to hurt.

## What is a decibel?

The **sound level** is

$$
\beta = 10\log\frac{I}{I_0}
$$

in decibels (dB). And back:

$$
I = I_0 \cdot 10^{\beta/10}
$$

| Sound | $I$ (W/m²) | $\beta$ (dB) |
| --- | --- | --- |
| threshold of hearing | $10^{-12}$ | 0 |
| leaves, a whisper | $10^{-10}$ | 20 |
| conversation | $10^{-6}$ | 60 |
| heavy traffic | $10^{-4}$ | 80 |
| concert | $10^{-1}$ | 110 |
| threshold of pain | 1 | 120 |

Two rules to calculate in your head:

- **Multiplying the intensity by 10 adds 10 dB.**
- **Multiplying it by 2 adds 3 dB**, since $10\log 2 = 3.01$.

So 0 dB isn't silence. It is the faintest sound that a typical young ear can hear. There can be negative levels.

## How do you add sounds?

**You never add decibels.** You add intensities, and then you calculate the level.

**Problem 1.** A singer gives 70 dB. How much do 2 give? And 10? And how many do you need for 90 dB?

2: $70 + 3 = 73$ dB. 10: 80 dB. For 90 dB, the intensity must be 100 times greater: **100** singers.

$$
\beta_n = \beta_1 + 10\log n
$$

**Problem 2. Different sounds.** A fan makes 60 dB and a television 65 dB. Together: $I = 10^{-12}(10^6 + 10^{6.5}) = 4.16 \times 10^{-6}$ W/m², $\beta = 66.2$ dB. The louder one almost covers the other. If you want less noise, begin with the loudest machine.

## How does it change with distance?

Subtract two levels and $I_0$ disappears:

$$
\beta_1 - \beta_2 = 10\log\frac{I_1}{I_2} = 20\log\frac{r_2}{r_1}
$$

Each time you double the distance, you lose 6 dB. Ten times as far, 20 dB.

![A speaker and listeners at 1, 2, 4 and 8 meters. The sound level drops by 6 decibels at each step, while the intensity is divided by four.](/figures/decibels.svg)

**Problem 3. The siren.** At 10 m a siren gives 100 dB. (a) What is its power? (b) How far away does it drop to 60 dB? (c) At what distance could you stop hearing it, in theory?

(a) $I = 10^{-2}$ W/m². $P = 10^{-2} \times 4\pi \times 100 = 12.6$ W.

(b) 40 dB less: $20\log\frac{r}{10} = 40$, $r = 1{,}000$ m.

(c) 100 dB less: $r = 10^5 \times 10$ m, or 1,000 km. That is absurd. The air absorbs sound, above all high notes, and other noises cover it. The model works for tens or hundreds of meters.

**Problem 4. Walls.** A wall reduces the sound by 35 dB. What fraction passes? $10^{-3.5} = 3.2 \times 10^{-4}$, 0.03%. If a party gives 95 dB on one side, there are 60 dB on the other.

**Problem 5. Absorption.** In some materials, the intensity falls as $I = I_0e^{-\alpha x}$, where $I_0$ is now the intensity that enters. If 2 cm reduce it to half, $\alpha = \frac{\ln 2}{2} = 0.347$ cm⁻¹. For a 99% reduction: $x = \frac{\ln 100}{0.347} = 13.3$ cm. In decibels, each 2 cm take away 3 dB, and 13.3 cm take away 20.

### When is a sound dangerous?

It depends on the level **and** the time. A common limit for work is 85 dB during 8 hours. Each 3 dB more, twice the energy, cuts the safe time in half: 88 dB for 4 hours, 100 dB for 15 minutes. At a concert of 106 dB, less than 4 minutes. The damage to the hair cells of the inner ear doesn't heal.

## Your turn

**Why do we use a logarithmic scale for sound?** The intensities that we hear cover a factor of a trillion, and the ear reacts to ratios more than to differences.

**Two equal machines make 80 dB each. How much do they make together?** They make 83 dB. The intensity doubles, and that adds 3 dB.

**What does a level of 0 dB mean?** An intensity equal to the reference of $10^{-12}$ W/m², about the faintest sound a person can hear. It isn't silence.

**How many decibels do you lose if you move from 5 m to 50 m from a source?** 20 dB, because the distance is ten times as great and the intensity a hundred times smaller.

**How do you calculate the total level of two different sounds?** Turn each level into an intensity, add the intensities, and calculate the level of the sum.

## What to take away

Intensity is power per square meter, and for a small source it falls with the square of the distance. The level in decibels is $10\log(I/I_0)$. Ten times the intensity adds 10 dB, twice adds 3 dB, and twice the distance takes away 6 dB. Never add decibels: go to the intensities, add and come back. The logarithm turns multiplications into sums, and that is close to what your ear does.
