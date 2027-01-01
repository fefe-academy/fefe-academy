---
title: "Water Pollution and How It Is Measured"
level: 5
subject: geology
unit: "D"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A river can be clear and poisonous, or brown and healthy. BOD, coliforms, insects that act as detectives: how you find out what's going on in the water, and how a treatment plant works."
---
In 1858 the Thames smelled so bad that Parliament hung curtains soaked in chlorine and thought about moving out. It was called the Great Stink. In eighteen days they voted for what they'd been refusing for years: sewers. The engineer, Joseph Bazalgette, worked out the width of the pipes for the most crowded neighborhood, and then said: "We're only going to do this once", and doubled it. They're still in use. Cholera never came back.

## What pollutes?

| Kind | Examples | Effect |
| --- | --- | --- |
| **organic matter** | sewage, slurry | it rots and uses up the **oxygen** |
| **nutrients** | nitrate, phosphate | **eutrophication** |
| **microbes** | *E. coli*, *Vibrio*, viruses | illnesses |
| **toxic** | mercury, lead, pesticides | build up in the food chain |
| **solids** | mud, plastic | cover it, light doesn't get in |
| **heat** | power plants | less oxygen |
| **oil** | ships, engine oil | a film on top |
| medicines | hormones, antibiotics | under study |

**Point** source: a pipe. **Diffuse**: a field. The second is much harder to control.

## How is it measured?

**Physical**: temperature, turbidity, conductivity (salts), color.

**Chemical:**

- **Dissolved oxygen** (DO). Clean, 8–12 mg/L. Below 4 fish suffocate.
- **BOD₅** (biochemical oxygen demand): the oxygen that bacteria use up in 5 days at 20 °C. It measures the organic matter that rots. Clean river < 3, dirty > 10, sewage 300.
- **COD** (chemical): with a strong oxidizer, all of it. BOD/COD > 0.4: living things can deal with it.
- pH, nitrate, phosphate, metals.

$$
\text{BOD}_5 = (DO_0 - DO_5)\times f
$$

**Problem 1.** You dilute 10 mL to 300 ($f = 30$). From 8.8 to 3.4 mg/L: $5.4 \times 30 = 162$ mg/L. Badly treated sewage.

The total grows like this: $\text{BOD}_t = L_0(1 - e^{-kt})$.

**Biological.** **Fecal coliforms**: they do little harm themselves, but they give away sewage. And **insects**. A chemical sample is a photo, and the animals living there are a movie: they've been there for months.

| Insect or worm | Water |
| --- | --- |
| stonefly, mayfly | very clean |
| caddisfly | clean |
| dragonfly, shrimp | so-so |
| leech, snail | dirty |
| red midge larva, *Tubifex* | very dirty |

Each family has a score, and they're added up.

![A river after a spill: oxygen falls and then recovers, BOD goes down, and the animals change from mayflies to worms and back to mayflies.](/figures/self-purification.svg)

## A river cleans itself

After a spill, bacteria multiply and the oxygen falls: the **sag curve**. Farther on it recovers with the air and algae. It takes kilometers. If you pour in too much, it reaches zero, and then it stinks: $\mathrm{H_2S}$ and methane.

**Mixing:**

$$
C = \frac{Q_1C_1 + Q_2C_2}{Q_1 + Q_2}
$$

**Problem 2.** A river of 8.0 m³/s with BOD 2 gets 0.5 at 200: $\frac{16 + 100}{8.5} = 13.6$ mg/L. In summer, with 1.0 m³/s: 68.

**Eutrophication.** Nutrients → algae → no light below → they die → bacteria → no oxygen → fish die. Phosphorus is usually what sets it off.

## The wastewater treatment plant

![Water line: screens, grit removal, primary settling, biological tank with air, secondary settling and tertiary; sludge line with a digester that gives biogas.](/figures/treatment-plant.svg)

1. **Pretreatment**: screens, grit, grease.
2. **Primary**: settling. −60% of solids, −30% BOD.
3. **Secondary**: **biological**. Air and bacteria (**activated sludge**), and they settle. −90% BOD. It's what a river does, in hours and in a tank.
4. **Tertiary**: nitrogen, phosphorus, filters, UV. For reusing.

**Sludge** goes to a digester without oxygen: **biogas** (up to half the plant's electricity) and fertilizer.

**Drinking water plant**, the other way around: sieve, clumping with aluminum salts, settling, sand and carbon filter, **chlorine**.

**Problem 3. Equivalent inhabitant:** 60 g of BOD a day. A dairy with 300 m³ a day at 2,000 mg/L: 600 kg: like 10,000 people.

**Down your sink**: no oil (one liter spoils a thousand of water), wipes or medicines.

Rivers come back. In the Thames, declared dead in 1957, there are seals.

## Your turn

**What does BOD measure?** The oxygen that bacteria use to break down the organic matter in a liter of water in five days.

**Why does organic matter kill fish if it isn't poisonous?** Bacteria that feed on it use up the dissolved oxygen, and the fish suffocate.

**Why are insects a good way of judging a river?** They live in it for months, so they show what has happened over time, and each kind bears a different degree of pollution.

**What happens in the secondary treatment?** Bacteria supplied with air eat the organic matter that's dissolved, and are then separated by settling.

**What is eutrophication?** Too many nutrients make algae grow without control, and when they rot the oxygen in the water runs out.

## What to take away

Water is polluted by organic matter, nutrients, microbes, poisons, solids or heat. Quality is measured by dissolved oxygen, BOD, COD, coliforms and the animals that live in it. A little organic matter is cleaned up by the river itself with its bacteria, and too much leaves it without oxygen. A treatment plant copies this in tanks: screens, settling, bacteria with air, and a final polish. It's always easier not to pollute than to clean up, above all under the ground.
