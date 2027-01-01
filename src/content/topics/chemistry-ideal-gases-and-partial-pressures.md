---
title: "Ideal Gases and Partial Pressures"
level: 4
subject: chemistry
unit: "B"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "In a mixture, each gas acts as if it were alone in the room. That idea lets you dive deeper, breathe on Everest and measure a gas collected over water."
---
At the top of Everest the air has 21% of oxygen, the same as on the beach. So why do climbers carry bottles? And why does a diver who breathes ordinary air at 60 meters risk a fit, if it is the air that they breathe every day? The percentage doesn't change. What your body notices is another number, and it is easy to calculate.

## What do you need from the gas law?

$$
PV = nRT \qquad d = \frac{PM}{RT}
$$

with $R = 0.082$ atm·L/(mol·K) and $T$ in kelvins. In the law nothing says **which** gas it is. So in a mixture, every gas fills the whole container and makes its own pressure, as if the others weren't there.

## What is a partial pressure?

The one that a gas would make **if it were alone** in the same volume:

$$
P_i = \frac{n_iRT}{V}
$$

**Dalton's law:** the total pressure is the sum of the partial ones.

$$
P = P_1 + P_2 + P_3 + \ldots
$$

Divide one by the total, and $RT$ and $V$ disappear. The **mole fraction** is left:

$$
x_i = \frac{n_i}{n} \qquad P_i = x_iP
$$

![Three equal containers. The first has only blue molecules and a gauge at 0.8, the second only red ones and a gauge at 0.2, and the third both and a gauge at 1.0.](/figures/partial.svg)

**Example 1. Everest.** The total pressure at the top is about 0.33 atm. $P_{\text{O}_2} = 0.21 \times 0.33 = 0.069$ atm. At sea level it is 0.21. Your blood is loaded by the partial pressure, and there it is a third.

**Example 2. The diver.** At 60 m, the total pressure is 7 atm. $P_{\text{O}_2} = 0.21 \times 7 = 1.47$ atm. Above about 1.4 it becomes toxic for the nerves. For deep dives, a mixture with less oxygen is used, and helium instead of part of the nitrogen, since nitrogen under pressure makes you drunk.

## Worked problems

**Problem 1.** A tank of 10 L at 27 °C holds 8.0 g of $\mathrm{O_2}$, 14 g of $\mathrm{N_2}$ and 4.0 g of He. Find the partial pressures and the total.

Moles: 0.25, 0.50 and 1.0. $\frac{RT}{V} = \frac{0.082 \times 300}{10} = 2.46$ atm/mol. $\mathrm{O_2}$ 0.615, $\mathrm{N_2}$ 1.23, He 2.46. Total: **4.31 atm**. Check: $1.75 \times 2.46 = 4.31$.

The lightest gas makes the greatest pressure, because it has the most molecules. Mass isn't what counts.

**Problem 2. Joining tanks.** 2.0 L of $\mathrm{N_2}$ at 3.0 atm and 3.0 L of $\mathrm{O_2}$ at 1.0 atm are connected at the same temperature. Each gas spreads over the 5.0 L. $P_{\text{N}_2} = \frac{3.0 \times 2.0}{5.0} = 1.2$, $P_{\text{O}_2} = \frac{1.0 \times 3.0}{5.0} = 0.6$. Total: 1.8 atm. Mole fraction of $\mathrm{N_2}$: $\frac{1.2}{1.8} = 0.67$.

**Problem 3. Over water.** You collect hydrogen by bubbling it into a bottle full of water. At the end there is hydrogen **and water vapor**. At 22 °C the vapor pressure of water is 20 mmHg. You collect 250 mL at a total of 750 mmHg. How many moles of hydrogen are there?

$P_{\text{H}_2} = 750 - 20 = 730$ mmHg $= 0.961$ atm. $n = \frac{0.961 \times 0.250}{0.082 \times 295} = 9.93 \times 10^{-3}$ mol. If you forget the vapor, you are off by almost 3%.

**Problem 4. An average molar mass.** Dry air has 78% $\mathrm{N_2}$, 21% $\mathrm{O_2}$ and 1% Ar in moles. $\bar{M} = 0.78 \times 28 + 0.21 \times 32 + 0.01 \times 40 = 29.0$ g/mol. **Humid** air has some molecules of 18 g/mol in place of others of 28 and 32, so it is **lighter**. It rises, and clouds form.

**Problem 5. From mass percentages.** A mixture has 40% of $\mathrm{CH_4}$ and 60% of $\mathrm{CO_2}$ **by mass**, at 2.0 atm. Take 100 g: $\frac{40}{16} = 2.50$ mol and $\frac{60}{44} = 1.36$ mol. $x_{\text{CH}_4} = \frac{2.50}{3.86} = 0.647$. $P = 1.29$ atm. Never use a percentage by mass as if it were a mole fraction.

**Problem 6. With a reaction.** 0.10 mol of $\mathrm{CH_4}$ and 0.30 mol of $\mathrm{O_2}$ are in 5.0 L. A spark sets them off, and it ends at 127 °C. Find the final pressure. $\mathrm{CH_4 + 2\,O_2 \rightarrow CO_2 + 2\,H_2O}$. Left: 0.10 of $\mathrm{O_2}$, 0.10 of $\mathrm{CO_2}$, 0.20 of $\mathrm{H_2O}$ (vapor, above 100 °C). $P = \frac{0.40 \times 0.082 \times 400}{5.0} = 2.6$ atm.

## Your turn

**What is the partial pressure of a gas in a mixture?** The pressure that it would make if it were alone in the same container at the same temperature.

**What is the partial pressure of oxygen in air at 1 atm?** It is 0.21 atm, because 21% of the molecules of air are oxygen.

**Why is it hard to breathe at a great height if the air has the same percentage of oxygen?** The total pressure is lower, and so is the partial pressure of oxygen, which is what pushes it into the blood.

**Why do you subtract the vapor pressure of water when you collect a gas over water?** The bottle also contains water vapor, which contributes to the total pressure.

**Can you use a percentage by mass as a mole fraction?** You can't. First turn the masses into moles, because the pressure depends on the number of molecules.

## What to take away

In a mixture of gases, each makes its own partial pressure, $P_i = \frac{n_iRT}{V} = x_iP$, and the total is their sum. The mole fraction equals the fraction by volume, not that by mass. When you join containers, each gas spreads over the whole volume. When you collect a gas over water, take away the vapor pressure. A mixture can also be treated as one gas with an average molar mass.
