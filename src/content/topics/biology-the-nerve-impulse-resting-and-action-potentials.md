---
title: "The Nerve Impulse: Resting and Action Potentials"
level: 4
subject: biology
unit: "F"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Each of your thoughts is a small electrical shock that travels along a membrane. Learn to calculate the voltage of a living cell and to read its signal."
---
In the summer of 1939, Alan Hodgkin and Andrew Huxley, 25 and 21 years old, were sitting in a lab in Plymouth with a squid. A squid has a nerve fiber as thick as a pencil lead, half a millimeter. With a lot of patience, they pushed a fine wire inside it lengthwise and measured the voltage across the membrane: inside, −45 mV. Everybody had expected that it would drop to zero during a signal. It shot past zero, up to +40. They had no idea why. Three weeks later, war broke out, and the boats stayed in the harbor. They had to wait eight years to find out. Then they wrote down equations that described it all and solved them by hand, on a mechanical calculator: three weeks of cranking for a signal that lasts for thousandths of a second.

## At rest: a charged battery

![A piece of membrane. Outside, lots of sodium and chloride, inside, lots of potassium and negative proteins. A pump moves 3 sodium out and 2 potassium in; open potassium channels let some potassium leak out. Inside -70 mV.](/figures/resting-membrane.svg)

| Ion | Inside (mmol/L) | Outside (mmol/L) |
| --- | --- | --- |
| K⁺ | 140 | 5 |
| Na⁺ | 15 | 145 |
| Cl⁻ | 10 | 110 |
| large proteins⁻ | many | hardly any |

The **sodium-potassium pump** makes this difference: 3 Na⁺ out, 2 K⁺ in, for one ATP. At rest, the membrane's open almost only to K⁺. It wants to get out because there's less of it there. Each ion takes a positive charge with it and leaves a negative one behind, until the voltage pulls it back just as strongly. This is the equilibrium:

**Example 1. Potassium:** $E_K = 61.5\cdot\log\frac{5}{140} = -89$ mV. **Sodium:** $E_{Na} = 61.5\cdot\log\frac{145}{15} = +61$ mV.

The **resting potential** is at −70 mV: close to potassium's value, because a little sodium leaks in. Across 7 nm of membrane, that's a field of $0.070/7\cdot 10^{-9} = 10^7$ V/m. In air, there'd have been lightning long before that.

## The action potential

![Membrane voltage against time in milliseconds: at rest -70 mV, a small rise to the threshold at -55, a steep climb to +35, a fall to -80 and a return to -70. Colored bands show when sodium and potassium channels are open.](/figures/action-potential.svg)

1. **Trigger.** The voltage rises to about −55 mV: the **threshold**.
2. **Depolarization.** Na⁺ channels snap open. Na⁺ rushes in, the voltage rises, and even more of them open. Up to +35 mV.
3. **Repolarization.** After 1 ms, the Na⁺ channels lock. K⁺ channels open, and K⁺ flows out.
4. **Undershoot.** They close slowly, so it goes down to −80.
5. **Refractory period.** As long as the Na⁺ channels are locked, no second signal is possible, for about 2 ms.

**All or nothing.** Like a match, it either catches fire or it doesn't. A strong pain doesn't make larger signals. It makes **more** of them per second.

**Example 2. The top speed.** With a refractory period of 2 ms: at most $1/0.002 = 500$ signals a second.

**Example 3. How many ions move?** A cell with a diameter of 20 µm has an area of $1.26\cdot 10^{-9}$ m². Its membrane works as a capacitor with 0.01 F/m². For a jump of 0.1 V:

$$
Q = C\,U = 0.01\cdot 1.26\cdot 10^{-9}\cdot 0.1 = 1.3\cdot 10^{-12} \text{ C}
$$

That's $7.9\cdot 10^6$ sodium ions. In the cell, there are about $3.8\cdot 10^{10}$: 0.02%. So the pump doesn't need to work at all for a single signal. The supply's enough for thousands.

## Traveling

The ions that have come in push the neighboring spot over the threshold, which pushes the next one. Why doesn't it run backward? Because behind it, everything's still locked.

How fast? It can be made faster in two ways: **thicker** (the squid) or **wrapped** (you). With **myelin**, channels are only needed at the gaps (**nodes of Ranvier**), and the signal jumps.

| Fiber | Diameter | Myelin | Speed |
| --- | --- | --- | --- |
| squid giant axon | 500 µm | no | 25 m/s |
| your muscles | 15 µm | yes | 90 m/s |
| sharp pain | 3 µm | yes | 15 m/s |
| dull pain, itching | 1 µm | no | 1 m/s |

**Example 4. What would it cost without myelin?** Without it, speed goes with the square root of the diameter: $v = 25\cdot\sqrt{d/500}$. For 90 m/s, you'd need $d = 500\cdot(90/25)^2 = 6{,}480$ µm: 6.5 mm for a single fiber. Your optic nerve has a million of them. Your head would have to be as large as a house.

## Poisons

- **Tetrodotoxin** (puffer fish) plugs the Na⁺ channels. No signals, no breathing. One milligram is enough.
- **Lidocaine** at the dentist's does the same thing, only in one spot, and it wears off.

## Your turn

**Why is the inside of a resting cell negative?** K⁺ flows out through open channels and leaves negative charges behind, until the voltage holds it back.

**What happens when the threshold is reached?** Na⁺ channels open, Na⁺ rushes in, and the voltage rises to about +35 mV.

**How does a nerve say that something hurts a lot?** With more signals per second. Each one is always the same size.

**Why does the signal only travel in one direction?** The Na⁺ channels behind it are locked for about 2 ms.

**What does myelin do for the signal?** It insulates the fiber so that the signal jumps from gap to gap, which makes it much faster.

## What to take away

Potassium sets the resting voltage, sodium makes the spike, and since all spikes are alike, it's how many per second that tells the story.
