---
title: "Logarithmic Functions and Scales"
level: 3
subject: maths
unit: "H"
order: 10
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "A logarithm grows, but so slowly that you can hardly see it. That makes it the perfect ruler for sounds, earthquakes and acids."
---
Write the height of a flea, of a house and of Mount Everest on one sheet of paper: 1 mm, 10 m, 8,849 m. If the Everest's 20 cm tall on your sheet, the house is a fifth of a millimeter, and the flea's smaller than most viruses. So how do you draw something that goes from the tiny to the gigantic? You need a ruler with a different idea: one step doesn't mean **plus** the same, but **times** the same.

## The function

$y = \log_a x$ is the inverse of $y = a^x$. So its graph is the mirror image in the line $y = x$. For $a > 1$:

- It exists only for $x > 0$.
- It goes through $(1, 0)$ and $(a, 1)$.
- It always increases, but ever more slowly.
- Close to zero, it dives down to $-\infty$. The y-axis is a **vertical asymptote**.
- It has no upper limit, although it looks like it.

**Example 1.** How far to the right do you have to go until $\log_{10} x$ is at 6? To a million. On graph paper with 1 cm for each step, you'd have to walk 10 km to the right to climb 6 cm.

**Example 2.** The domain of $y = \log_2(3x - 12)$: $3x - 12 > 0$, $x > 4$. The asymptote's at $x = 4$. And where's its root? The inside has to be 1: $x = \frac{13}{3}$.

**Example 3.** $y = \log_2(x + 3) - 1$ is moved 3 to the left and 1 down. Its root: $\log_2(x + 3) = 1$, $x = -1$.

**Example 4.** With a base between 0 and 1, the curve falls: $\log_{1/2} x = -\log_2 x$. It's the mirror image at the x-axis.

## The logarithmic scale

On this ruler, you don't mark $x$, but $\log x$. So the distance from 1 to 10 is the same as from 10 to 100.

![Two rulers one above the other. On the upper one, 0 to 1,000 is divided evenly. On the lower one, each step multiplies by ten, from 1 millimeter to 10 kilometers, and it has a flea, a cat, a house and a mountain on it.](/figures/logruler.svg)

**Example 5.** From the flea ($10^{-3}$ m) to the Everest ($10^{3.95}$ m) it's 7 steps. The house, at $10^1$, is 4 steps from the flea and 3 from the mountain. Now you can see all three of them. The price is that distances lie to you a bit. Something that's only one centimeter further on can be ten times as large.

## Loudness

Your ear works like a logarithm. Ten times the sound power doesn't seem ten times as loud to you, only "one step louder". The **decibel** scale does the same:

$$
L = 10 \cdot \log\frac{I}{I_0} \qquad I_0 = 10^{-12} \text{ W/m}^2
$$

**Example 6.** A vacuum cleaner with $I = 10^{-5}$ W/m²: $L = 10 \cdot \log 10^7 = 70$ dB.

**Example 7.** Two vacuum cleaners? The power's doubled: $10 \cdot \log(2 \cdot 10^7) = 73$ dB. Not 140! Twice the power's always 3 dB more, and ten times as much is 10 dB more. For 80 dB, you'd need ten vacuum cleaners in one room.

## Earthquakes and acids

**Example 8.** Each step of the **magnitude** of an earthquake means that the ground moves 10 times as far and about 32 times as much energy is set free. An earthquake with 7 has $32^2 = 1000$ times the energy of one with 5. That's why "only two more" is such a terrible sentence.

**Example 9.** The **pH** is $-\log c$, where $c$ is the concentration of the hydrogen ions in mol/L. Lemon juice has pH 2, so $c = 10^{-2}$. Pure water has pH 7, so $10^{-7}$. The lemon has 100,000 times as many. The minus is there so that you get positive numbers. So a **lower** pH means more acid.

| Scale | One step more means |
| --- | --- |
| decibel, +10 | 10 times the power |
| magnitude, +1 | 10 times the movement, 32 times the energy |
| pH, −1 | 10 times as acidic |
| octave, +1 | 2 times the frequency |

## Straight lines from curves

**Example 10.** If you draw exponential growth on a scale like that, it becomes a **straight line**. $N = 5 \cdot 2^t$: $\log N = \log 5 + t \cdot \log 2$. The slope's $\log 2$, and the intercept's $\log 5$. Scientists love that. Your eye can't tell if a curve's really exponential, but it sees at once if a line's straight. During an epidemic, the curves in the news are often drawn like that. So always look at the axis. If it says 10, 100, 1,000, then a straight line doesn't mean "harmless". It means "exponential".

Why are there so many scales like this? Because nature multiplies. Bacteria double, a sound gets weaker by half behind each wall, and money grows by a percentage. Wherever something's multiplied again and again, a logarithm turns it into simple counting.

## Your turn

**Where does every graph $y = \log_a x$ cross the x-axis?** At $x = 1$, because $a^0 = 1$.

**What's the domain of $\log(x - 5)$?** $x > 5$.

**One machine makes 60 dB. How much do two of them make?** About 63 dB.

**How many times as acidic is pH 4 than pH 6?** 100 times.

**What does exponential growth look like on a logarithmic scale?** Like a straight line.

## What to take away

A logarithm turns "times" into "plus". So it grows slowly, and it makes a ruler on which the tiny and the gigantic fit side by side: decibels, magnitudes, pH.
