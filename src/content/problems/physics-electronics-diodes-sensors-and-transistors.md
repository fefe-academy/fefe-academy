---
topic: "physics-electronics-diodes-sensors-and-transistors"
---

### 1. Which one would you use?

Choose a component for each job: a) to switch on a fan when it gets hot; b) to change the volume of a radio; c) to make a signal 50 times as strong; d) to keep a toy from being damaged if the battery goes in backward.

<details>
<summary>Solution</summary>

a) A thermistor, with a transistor to drive the fan. b) A variable resistor. c) A transistor. d) A diode in series with the battery.

</details>

### 2. A thermometer circuit

A thermistor is in series with a 2 kΩ resistor on 6 V. At 20 °C it has 4 kΩ and at 60 °C, 1 kΩ. Find the voltage across the thermistor at both temperatures.

<details>
<summary>Solution</summary>

At 20 °C: $6 \times \frac{4}{4 + 2} = 4$ V. At 60 °C: $6 \times \frac{1}{1 + 2} = 2$ V.

In a divider, each part takes the same share of the voltage as it has of the resistance.

</details>

### 3. The gain

A transistor has a gain of 120. A lamp in its collector needs 60 mA. What current must go into the base?

<details>
<summary>Solution</summary>

$\frac{60}{120} = 0.5$ mA.

</details>

### 4. Design a night light

In the divider of the lesson, 9 V with an LDR, the transistor opens when the voltage across the LDR reaches 0.7 V or more. In daylight the LDR has 1 kΩ. Would the 10 kΩ resistor work? If not, what would be better?

<details>
<summary>Solution</summary>

With 10 kΩ the LDR has 0.82 V in daylight. That's already above 0.7 V, so the lamp would stay on all day. It doesn't work.

With a larger resistor the LDR gets a smaller share. With 47 kΩ: $9 \times \frac{1}{48} = 0.19$ V in daylight, off. In the dark: $9 \times \frac{80}{127} = 5.7$ V, on. That works.

To choose the exact moment, use a variable resistor and adjust it at dusk.

</details>
