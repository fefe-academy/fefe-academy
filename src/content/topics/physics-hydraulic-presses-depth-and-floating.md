---
title: "Hydraulic Presses, Depth and Floating"
level: 3
subject: physics
unit: "E"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Three groups of problems about liquids: lift a car with one hand, find the force on a dam and predict how much of an iceberg is hidden."
---
How does a mechanic raise a car of a ton and a half with a small pump? Why is a dam thicker at the bottom? Why does a ship made of steel float, when a steel nail sinks? The three questions have the same foundation: the pressure in a liquid at rest. With three formulas you can solve them all. The skill is to recognize which one is needed.

## Which formulas do you need?

$$
P = \frac{F}{A} \qquad P = P_0 + \rho g h \qquad F_b = \rho_{\text{liq}}\, g\, V_{\text{sub}}
$$

The first is the definition of pressure. The second says how it grows with depth. The third is the principle of Archimedes.

## How does a hydraulic press work?

Pascal's principle: a change of pressure at one point of a closed liquid reaches **all** the others. If two pistons of different size share the liquid, the pressure is the same under both:

$$
\frac{F_1}{A_1} = \frac{F_2}{A_2}
$$

**Problem 1.** The small piston of a car lift has a diameter of 3 cm and the large one 30 cm. A car of 1,500 kg stands on it. What force is needed? How far must the small piston move to raise the car 1.8 m?

The diameters are in a ratio of 10, so the **areas** are in a ratio of $10^2 = 100$.

$$
F_1 = \frac{F_2}{100} = \frac{1{,}500 \times 9.8}{100} = 147 \text{ N}
$$

The liquid that leaves one cylinder enters the other: $A_1 d_1 = A_2 d_2$, so $d_1 = 100 \times 1.8 = 180$ m. Nobody does that in one stroke. The pump goes up and down many times, or a motor does it. What you save in force you pay in distance.

## How does pressure act at a depth?

**Problem 2.** A diver goes down to 25 m in the sea ($\rho = 1{,}030$ kg/m³). What is the total pressure? What force acts on a mask of 150 cm² if the air inside stayed at 1 atm?

$P = 101{,}325 + 1{,}030 \times 9.8 \times 25 = 353{,}700$ Pa, or 3.5 atm. Approximately, each 10 m adds one atmosphere.

The force depends on the **difference** between the two sides: $252{,}350 \times 0.015 = 3{,}785$ N. A mask couldn't stand it, nor could a face. For that reason divers let air into the mask through the nose as they go down.

**Problem 3. The dam.** A gate 4 m wide and 3 m high has its upper edge at the surface of the water. What force does the water make on it?

The pressure grows from 0 at the top to $\rho g \times 3 = 29{,}400$ Pa at the bottom. Since it grows steadily, use the **average**, 14,700 Pa: $F = 14{,}700 \times 12 = 176{,}400$ N. The deepest part bears the most, and so dams are thicker at the bottom. The size of the lake behind doesn't matter. Only the depth counts.

![A dam seen from the side, thicker at the bottom, with arrows that show the pressure of the water growing with depth.](/figures/dam.svg)

## When does something float?

Compare the weight with the buoyant force when the body is completely under water:

- $\rho_{\text{body}} > \rho_{\text{liq}}$: it sinks.
- $\rho_{\text{body}} = \rho_{\text{liq}}$: it stays where you leave it.
- $\rho_{\text{body}} < \rho_{\text{liq}}$: it rises until it floats with a part outside.

When it **floats at rest**, the weight equals the buoyant force: $\rho_{\text{body}} V = \rho_{\text{liq}} V_{\text{sub}}$. So

$$
\frac{V_{\text{sub}}}{V} = \frac{\rho_{\text{body}}}{\rho_{\text{liq}}}
$$

**Problem 4. The iceberg.** The density of ice is 917 kg/m³ and that of sea water 1,030 kg/m³. $\frac{917}{1{,}030} = 0.89$. 89% is hidden, and you see only 11%.

**Problem 5. The false crown.** A crown weighs 14.7 N in air and 13.4 N when it hangs in water. Is it gold ($\rho = 19{,}300$ kg/m³)?

The difference is the buoyant force: $1.3 = 1{,}000 \times 9.8 \times V$, so $V = 1.33 \times 10^{-4}$ m³. The mass is $\frac{14.7}{9.8} = 1.5$ kg. $\rho = \frac{1.5}{1.33 \times 10^{-4}} = 11{,}300$ kg/m³. It isn't gold. That is the density of lead.

### Why does a steel ship float?

Because it isn't solid steel. It is a hollow shape full of air, and its **average** density is lower than that of water. It sinks into the water until it displaces its own weight. If the hull fills with water, the average density rises and the ship goes down.

**Problem 6. A raft.** How many people of 75 kg can a raft of wood carry, if it measures 3 m × 2 m × 0.25 m and its density is 600 kg/m³? At the limit it is completely submerged: buoyancy 1,500 kg, its own mass 900 kg. The remaining 600 kg are 8 people, with their feet wet.

## Your turn

**The pistons of a press have radii of 2 cm and 10 cm. By how much is the force multiplied?** By 25. The radii are in a ratio of 5, and the areas depend on the square of the radius.

**Why don't you need to know how large the lake is to calculate the force on a dam?** The pressure depends only on the depth. A narrow canal of the same depth pushes just as hard.

**Which density goes in the formula of the buoyant force?** That of the liquid, because the force equals the weight of the liquid that has been pushed aside.

**How do you find the volume of a strange-shaped object with a scale?** Weigh it in air and under water. The difference divided by $\rho_{\text{liq}}\,g$ is its volume.

**A piece of wood floats with 70% under water. What is its density?** 700 kg/m³, because the submerged fraction equals the density of the body divided by that of the water.

## What to take away

In a closed liquid a change of pressure reaches everywhere, so a press multiplies the force by the ratio of the areas. Pressure grows by $\rho g h$ with depth, and on a vertical wall you use its average value. The buoyant force is the weight of the liquid displaced. If the body floats, that force equals its weight, and the submerged fraction is the ratio of the densities.
