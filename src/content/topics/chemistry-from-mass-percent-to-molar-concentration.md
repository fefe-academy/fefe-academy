---
title: "From Mass Percent to Molar Concentration"
level: 3
subject: chemistry
unit: "D"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Bottles say 37%, equations want moles per liter. Learn the bridge between them, which always goes over one liter of solution, and how to dilute a strong acid to the strength you need."
---
On a shelf in any laboratory there's a brown bottle that says: *hydrochloric acid, 37%, density 1.19 g/mL*. And the recipe in your hand says: *take 250 mL of a 0.50 M solution*. They're talking about the same thing in two languages. The label talks about grams, because the factory weighs. The recipe talks about moles, because reactions count. You're the interpreter.

## Which languages are there?

| Name | What it says | Formula |
| --- | --- | --- |
| mass percent | grams of solute in 100 g of **solution** | $\% = \frac{m_{solute}}{m_{solution}} \times 100$ |
| mass concentration | grams of solute in 1 L of solution | $c_m = \frac{m_{solute}}{V}$ |
| molar concentration (molarity) | moles of solute in 1 L of solution | $c = \frac{n}{V}$ |
| parts per million | milligrams in 1 kg, for traces | $\text{ppm} = \frac{\text{mg}}{\text{kg}}$ |

The first compares mass with mass. The third compares moles with volume. To get from one to the other, you need two bridges:

- **Density** turns the volume of the *solution* into its mass.
- **Molar mass** turns the mass of the *solute* into moles.

## The trick: take one liter

You can choose any amount you like, because concentration doesn't depend on it. So choose **one liter of solution**. Then the moles you find *are* the molar concentration.

![A chain of four boxes joined by arrows: 1 liter of solution, its mass in grams with the density, the mass of the solute with the percentage, and its moles with the molar mass.](/figures/percentbridge.svg)

**Example 1.** What's the molar concentration of hydrochloric acid of 37% and 1.19 g/mL? ($M = 36.5$)

1. One liter of solution: $1{,}000 \text{ mL} \times 1.19 = 1{,}190$ g.
2. Of these, 37% is HCl: $0.37 \times 1{,}190 = 440$ g.
3. In moles: $\frac{440}{36.5} = 12.1$ mol.
4. So $c = 12.1$ mol/L.

In one line:

$$
c = \frac{1{,}000\,\rho \times \frac{\%}{100}}{M} = \frac{10\,\rho\,\%}{M}
$$

Don't learn it by heart. If you remember the liter, you can build it in ten seconds.

Notice where the density goes: with the *solution*, never with the pure solute.

## And back again?

**Example 2.** Car batteries have sulfuric acid of 4.5 mol/L with a density of 1.27 g/mL. What's the percentage? ($M = 98$)

1. One liter weighs 1,270 g.
2. It contains $4.5 \times 98 = 441$ g of acid.
3. $\frac{441}{1{,}270} \times 100 = 35\%$.

## How do you dilute it?

When you add water, the moles of solute stay the same:

$$
c_1 V_1 = c_2 V_2
$$

**Example 3.** How do you prepare 250 mL of 0.50 M hydrochloric acid from the 12.1 M bottle?

1. $V_1 = \frac{0.50 \times 250}{12.1} = 10.3$ mL.
2. Put about 150 mL of water into a 250 mL volumetric flask, add 10.3 mL of the acid with a pipette, and fill up to the mark.

**Acid into water, never water into acid.** When they mix, a lot of heat is set free. If you pour water onto acid, the water stays on top, boils at once and spits acid in your face.

## What if you mix two solutions?

Add the moles and add the volumes.

**Example 4.** You mix 200 mL of 0.30 M sugar solution with 300 mL of 0.80 M. What's the new concentration?

- Moles: $0.200 \times 0.30 + 0.300 \times 0.80 = 0.060 + 0.240 = 0.300$ mol.
- Volume: $0.500$ L. So $c = 0.60$ M.

It must lie between 0.30 and 0.80, and closer to the one of which there was more. If it doesn't, look for the mistake. (For dilute solutions you can add the volumes. With alcohol and water the total comes out a little less.)

## And very small amounts?

For traces, such as minerals or poisons in drinking water, we use ppm. In water, 1 L weighs 1 kg, so **1 ppm is 1 mg per liter**. Toothpaste has around 1,450 ppm of fluoride, and that's only 0.145%. Swimming pools have 1 to 3 ppm of chlorine. To turn a percentage into ppm, multiply by 10,000.

**Example 5.** Tap water has 40 ppm of calcium ions ($M = 40$). What's that in mol/L? It's 40 mg, or 0.040 g, in each liter, so $\frac{0.040}{40} = 1.0 \times 10^{-3}$ mol/L.

## Your turn

**What does "37%" on a bottle of acid mean?** 37 g of acid in every 100 g of solution.

**Which two quantities do you need to go from percent to mol/L?** The density of the solution and the molar mass of the solute.

**Why is it handy to start with one liter of solution?** Then the number of moles you find is already the concentration.

**What stays the same when you dilute?** The amount of solute, in moles and in grams.

**Why do you pour acid into water and not the other way around?** Mixing gives off a lot of heat. With a little water on top of the acid, it boils and spatters.

## What to take away

Take one liter of solution. Density gives its mass, the percentage gives the grams of solute, and the molar mass gives the moles: $c = 10\,\rho\,\%/M$. For dilutions the moles stay the same, $c_1V_1 = c_2V_2$.
