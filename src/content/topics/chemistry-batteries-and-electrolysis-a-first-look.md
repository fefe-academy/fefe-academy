---
title: "Batteries and Electrolysis: A First Look"
level: 3
subject: chemistry
unit: "E"
order: 12
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Make electrons take the long way around and you have a battery. Push them backward and you can take water apart or coat a spoon with silver. With voltages, a table and first calculations."
---
In 1800 Alessandro Volta piled up disks of silver and zinc with salty wet cardboard in between, touched both ends and felt a shock. It was the first thing in the world that gave a *steady* current. Within weeks, two Englishmen put the wires of such a pile into water, and bubbles came up: hydrogen at one and oxygen at the other. So chemistry makes electricity, and electricity makes chemistry. It's the same street, and you can drive along it both ways.

## How do you turn a reaction into a battery?

When you drop zinc into copper sulfate, the zinc gives its electrons straight to the copper ions. All you get is a bit of heat.

The trick is to **keep them apart**. Zinc sits in one beaker and copper in the other, and the only way for the electrons to get across is through a **wire**. Now they have to run past your light bulb, and there they do some work on their way.

![Two beakers. On the left a zinc bar in zinc sulfate, labeled anode, on the right a copper bar in copper sulfate, labeled cathode. Electrons move through a wire with a light bulb from left to right. A salt bridge joins the two beakers.](/figures/daniellcell.svg)

- At the **zinc** bar, atoms lose electrons and go into the water: $\text{Zn} \to \text{Zn}^{2+} + 2e^-$. That's oxidation, and the electrode where it happens is the **anode**. It's the negative pole.
- At the **copper** bar, ions catch electrons and settle: $\text{Cu}^{2+} + 2e^- \to \text{Cu}$. That's reduction, and it happens at the **cathode**, the positive pole.
- The **salt bridge** lets ions move over, so that neither beaker builds up a charge. Without it the current stops at once.

To remember: **an**ode and **ox**idation both start with a vowel, **c**athode and **r**eduction with a consonant.

## How many volts?

Each metal has its own hunger for electrons. It's measured in volts against hydrogen, which is given 0:

| Half-reaction | $E^\circ$ (V) |
| --- | --- |
| $\text{Ag}^+ + e^- \to \text{Ag}$ | $+0.80$ |
| $\text{Cu}^{2+} + 2e^- \to \text{Cu}$ | $+0.34$ |
| $2\,\text{H}^+ + 2e^- \to \text{H}_2$ | $0$ |
| $\text{Fe}^{2+} + 2e^- \to \text{Fe}$ | $-0.44$ |
| $\text{Zn}^{2+} + 2e^- \to \text{Zn}$ | $-0.76$ |
| $\text{Mg}^{2+} + 2e^- \to \text{Mg}$ | $-2.37$ |

The higher one gets the electrons. The voltage is the difference:

$$
E_{cell} = E_{cathode} - E_{anode}
$$

**Example 1.** Zinc and copper: $0.34 - (-0.76) = 1.10$ V.

**Example 2.** What could you get from magnesium and silver? $0.80 - (-2.37) = 3.17$ V. The farther apart they are in the table, the higher the voltage.

The size of the bars doesn't change the voltage. A big battery gives the same volts as a small one of the same kind. It only lasts longer.

A flat battery is one in which the zinc, or whatever gives the electrons, is used up. In a **rechargeable** one you can push the electrons back with a charger, and everything returns to where it was.

## What is electrolysis?

It's the road in the other direction. Some reactions don't want to happen. With a power supply you can **force** them, if you push with enough volts.

**Example 3.** Electrolysis of water: $2\,\text{H}_2\text{O} \to 2\,\text{H}_2 + \text{O}_2$. It needs at least 1.23 V. (Pure water hardly conducts, so you add a little sulfuric acid or sodium hydroxide.) At the negative pole you collect twice as much gas as at the positive one. There's the formula of water, standing in two tubes in front of you.

What can you do with it?

- **Get metals** that no carbon can reduce. All the aluminum in the world is made by electrolysis of its melted oxide. That takes about 14 kWh for each kilogram, and it's why recycling a can saves 95% of the energy.
- **Coat** things with silver, chrome or gold. The spoon is the negative pole, and the metal ions settle on it.
- **Purify** copper to 99.99% for wires.
- Make **chlorine** and **sodium hydroxide** from salt water.

## How much do you get?

It depends on how many electrons you send. A mole of electrons carries 96,500 coulombs, and charge is current times time: $q = I\,t$.

$$
n(e^-) = \frac{I\,t}{96{,}500}
$$

**Example 4.** How much silver settles on a spoon with a current of 0.50 A in 20 minutes? ($\text{Ag}^+ + e^- \to \text{Ag}$, $M = 108$)

1. $q = 0.50 \times 1{,}200 = 600$ C.
2. $\frac{600}{96{,}500} = 0.0062$ mol of electrons.
3. One electron for each silver: $0.0062 \times 108 = 0.67$ g.

For copper you'd have to divide by 2, because each ion needs two electrons.

## Your turn

**Why must the two metals of a battery be in separate places?** So that the electrons have to go through the wire instead of jumping over directly.

**What happens at the anode?** Oxidation: atoms lose electrons.

**What is the salt bridge for?** Ions move through it, so neither side builds up a charge.

**Why does a bigger battery of the same kind not give more volts?** The voltage depends on the substances. More of them only make it last longer.

**How does electrolysis differ from a battery?** In a battery a reaction pushes the electrons. In electrolysis, a power supply forces a reaction that wouldn't happen by itself.

## What to take away

In a battery, oxidation (anode) and reduction (cathode) happen in two places, and the electrons travel through the wire between them. The voltage is the difference of the two values in the table. Electrolysis runs it backward with a power supply, and the amount depends on $I\,t$.
