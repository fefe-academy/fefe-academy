---
title: "Transformers and Why the Grid Uses High Voltage"
level: 5
subject: physics
unit: "D"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Two coils and a piece of iron change voltages with almost no loss. Without them there would be no power lines, and the light would stop a few streets from the plant."
---
In the 1880s two companies fought to light the world. Edison defended direct current. His plants could serve only a kilometer or two around them, because farther away the wires ate up the energy. Westinghouse, with patents of Tesla, bet on alternating current. He won thanks to a device without moving parts that direct current can't use.

## How does a transformer work?

Two coils are wound around the same iron core. The first, or **primary**, with $N_1$ turns, receives an alternating voltage $V_1$. Its changing current makes a changing flux, and the iron carries that flux to the **secondary**, with $N_2$ turns. In each turn of both coils the flux changes at the same rate:

$$
V_1 = N_1\frac{d\Phi}{dt} \qquad V_2 = N_2\frac{d\Phi}{dt}
$$

Divide:

$$
\frac{V_2}{V_1} = \frac{N_2}{N_1}
$$

![An iron frame with a coil of few turns on the left and another of many turns on the right. Arrows show the flux circulating through the iron.](/figures/transformer.svg)

More turns in the secondary raise the voltage, and fewer lower it. With **direct** current it doesn't work: the flux would be constant, and the secondary would have nothing. Worse, the primary could burn out.

### What happens to the current?

An ideal transformer neither gives nor takes energy, so the power is the same on both sides:

$$
V_1I_1 = V_2I_2 \quad \Rightarrow \quad \frac{I_2}{I_1} = \frac{N_1}{N_2}
$$

If the voltage is multiplied by 10, the current is divided by 10. It isn't free energy. Large real transformers reach an efficiency of 99%.

**Problem 1. A charger.** A transformer lowers 230 V to 11.5 V and gives 2 A. The primary has 1,000 turns. $N_2 = 1{,}000 \times \frac{11.5}{230} = 50$ turns. $I_1 = \frac{11.5 \times 2}{230} = 0.1$ A. The secondary has few turns of thick wire, and the primary many of thin wire.

## Why does the grid use hundreds of thousands of volts?

The wires have resistance $R$ and lose power as heat: $P_{\text{lost}} = I^2R$. To deliver a power $P$ at a voltage $V$, you need $I = \frac{P}{V}$, so

$$
P_{\text{lost}} = \frac{P^2R}{V^2}
$$

The voltage is **squared** and below. With 10 times the voltage, the loss is **100** times smaller.

**Problem 2.** A plant sends 20 MW along a line with a resistance of 4 Ω. Find the loss at (a) 20 kV, (b) 400 kV.

(a) $I = 1{,}000$ A. $P_{\text{lost}} = 10^6 \times 4 = 4$ MW, a fifth of everything.

(b) $I = 50$ A. $P_{\text{lost}} = 2{,}500 \times 4 = 10$ kW, 0.05%.

At 230 V it would be simply impossible: the calculation gives a loss greater than the power sent.

A common mistake is to write $P_{\text{lost}} = \frac{V^2}{R}$ with $V = 400$ kV. That $V$ is the voltage between the two sides of the line, not the drop along the wire. From one end of the wire to the other there are only $IR = 200$ V.

### What does the trip look like?

| Stage | Typical voltage |
| --- | --- |
| generator | 10 to 25 kV |
| transmission lines | 110 to 765 kV |
| around cities | 10 to 35 kV |
| your street | 230/400 V, or 120/240 V in North America |

Each step is a transformer. The hum that you hear near them is the iron, which stretches and shrinks with the magnetic field twice per cycle.

## Worked problems

**Problem 3. The complete line.** A generator gives 500 kW at 2,000 V. A transformer raises it 1 to 20. The line has 8 Ω, and at the end another transformer lowers it 100 to 1. Both are ideal. Find the voltage that reaches the houses.

Line: 40,000 V, $I = \frac{500{,}000}{40{,}000} = 12.5$ A. Voltage drop: $12.5 \times 8 = 100$ V. 39,900 V arrive, and the houses get 399 V. Power lost: $12.5^2 \times 8 = 1{,}250$ W, 0.25%.

**Problem 4. A real one.** A transformer with an efficiency of 95% receives 230 V and 4 A, with 460 and 60 turns. $V_2 = 30$ V. $P_2 = 0.95 \times 920 = 874$ W, $I_2 = 29.1$ A. The other 46 W warm the iron and the copper. Large transformers are cooled with oil.

**Problem 5. Welding.** A transformer with a secondary of only 2 turns gives a very small voltage and a huge current. With 230 V, 230 turns and 10 A in the primary, the secondary gives 2 V and 1,150 A. It melts a nail that closes its circuit. An induction stove takes this idea to the limit: the pan is a secondary with a single turn.

Today, very long lines and submarine cables often use **direct** current at high voltage, because electronics can now change its voltage too. In a way, Edison has returned.

## Your turn

**Why doesn't a transformer work with direct current?** A constant current makes a constant flux, and without a change of flux nothing is induced in the secondary.

**A transformer has 200 turns in the primary and 1,000 in the secondary. What does it do?** It multiplies the voltage by 5 and divides the current by 5.

**Why is electricity sent at a very high voltage?** The same power needs less current, and the heat lost in the wires depends on the square of the current.

**By how much do the losses fall if the voltage of a line is tripled?** They become nine times smaller, because they depend on the inverse of the square of the voltage.

**Why is the core of a transformer made of thin insulated sheets?** To cut the path of the eddy currents, which would heat the iron and waste energy.

## What to take away

A transformer passes a changing flux from one coil to another. The voltages are in the ratio of the turns and the currents in the inverse ratio, since the power is kept. It only works with changing currents. The heat lost in a line is $I^2R$, so the same power is sent at high voltage and low current: ten times the voltage means a hundred times less loss. At the end, other transformers bring the voltage down to a safe value.
