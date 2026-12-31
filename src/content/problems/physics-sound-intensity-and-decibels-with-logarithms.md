---
topic: "physics-sound-intensity-and-decibels-with-logarithms"
---

### 1. Conversions

Find (a) the level of $5 \times 10^{-5}$ W/m², (b) the intensity of 47 dB.

<details>
<summary>Solution</summary>

(a) $10\log(5 \times 10^7) = 77$ dB. (b) $10^{-7.3} = 5.0 \times 10^{-8}$ W/m².

</details>

### 2. The loudspeaker

A loudspeaker emits 20 W of sound in all directions. Find the level at 5 m. At what distance is it 90 dB?

<details>
<summary>Solution</summary>

$I = \frac{20}{100\pi} = 0.0637$ W/m²: 108 dB. For 90 dB: $10^{-3} = \frac{20}{4\pi r^2}$, $r = 39.9$ m.

</details>

### 3. How many must be quiet?

40 people talk at a party and the level is 78 dB. How many must be quiet for it to fall to 72 dB? How loud is one alone?

<details>
<summary>Solution</summary>

6 dB less means a quarter: 10 people talking, so 30 must be quiet. One: $78 - 10\log 40 = 62$ dB.

</details>

### 4. Two sources

Speakers $A$, of 1 W, and $B$, of 4 W, are 12 m apart and play different sounds. (a) Where on the line between them do both give the same intensity? (b) What is the total level there?

<details>
<summary>Solution</summary>

(a) $\frac{1}{x^2} = \frac{4}{(12 - x)^2}$: $x = 4$ m from $A$. (b) Each gives $\frac{1}{4\pi \times 16} = 4.97 \times 10^{-3}$ W/m². Together $9.95 \times 10^{-3}$ W/m²: 100 dB.

</details>

### 5. Distance and absorption

A source of 50 W is in air that absorbs 5 dB for each kilometer. At 1 km, what is the level? Write the equation for the distance at which it falls to 40 dB and solve it by trying.

<details>
<summary>Solution</summary>

At 1 km: $I = \frac{50}{4\pi \times 10^6} = 3.98 \times 10^{-6}$ W/m²: 66 dB, minus 5: 61 dB.

$66 - 20\log r - 5r = 40$, with $r$ in km: $20\log r + 5r = 26$. For $r = 3.5$ the left side is 28.4. For 3.1 it is 25.3. For 3.2, 26.1. About 3.2 km. Without absorption it would be 20 km.

</details>
