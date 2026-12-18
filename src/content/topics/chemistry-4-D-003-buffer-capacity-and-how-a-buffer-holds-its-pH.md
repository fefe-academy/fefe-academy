---
title: "Buffer Capacity: How a Buffer Holds Its pH"
level: 4
subject: chemistry
unit: "D"
order: 3
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "A buffer does not refuse to change pH. It resists, and it runs out."
---
A buffer is often described as something that "maintains a constant pH".
That is not quite right, and the difference matters.

A buffer does change pH when you add acid or base to it. What it does is
resist the change, and the way it does that is by spending itself.

## How the resistance works

**And the mechanism is Le Chatelier's principle, applied to the acid
equilibrium.** The equilibrium in a buffer is:


$$
HA + H_2O \rightleftharpoons A^- + H_3O^+
$$


**And when some strong acid is added to an equilibrium mixture of the weak
acid and its conjugate base, hydrogen ions are added, and the equilibrium
is shifted to the left, in accordance with Le Chatelier's principle.**
Because of this, the hydrogen ion concentration increases by less than the
amount expected for the quantity of strong acid added.

**And similarly, if strong alkali is added to the mixture, the hydrogen
ion concentration decreases by less than the amount expected for the
quantity of alkali added.** And the reason is that most of the added
hydroxide ion is consumed in the reaction that shifts the buffer
equilibrium, and only a little is left over to raise the pH directly.

**And the base and the acid are both doing a job at the same time.** The
conjugate base neutralizes added acid, and the weak acid neutralizes added
base. **And the buffer stops working when one of them runs out**, and
because the two are in a fixed ratio, that moment arrives sooner for
whichever one is scarcer.

## Buffer capacity

**And buffer capacity is used to measure the resistance to pH change of a
buffer solution.** And the formal definition is the amount, in moles, of a
strong acid or base added to a given volume of solution required to change
its pH by a given amount:


$$
\beta = \frac{\Delta n}{V\,\Delta\text{pH}}
$$


**And the buffer capacity is highest when the addition of a large amount of
acid or base to the solution volume produces only a small pH change.**

**And the concept of buffer capacity, how to determine it from acid-base
titration measurements, and its mathematical significance in relation to
the dissociation constant of the buffer solution were introduced by the
Dutch-American biochemist Donald Dexter Van Slyke in 1922.**

**And the mathematical statement of the second point comes straight from
the Henderson-Hasselbalch equation.** For a buffer made from $n_A$ moles of
acid and $n_B$ moles of base:


$$
\text{pH} = \text{p}K_a + \log\left(\frac{n_B}{n_A}\right)
$$


**And the pH changes by one unit when the ratio of base to acid changes by
a factor of ten.** And that is the number behind the whole thing.

## Worked calculation: adding acid to a buffer

**And here is the calculation that shows the resistance and the limit at
the same time.** Take a buffer of 100 cm³ containing 0.0200 mol of acetic
acid and 0.0200 mol of sodium acetate, with $pK_a = 4.76$.

**Step one, the starting pH.** The two are in equal amounts, so:


$$
\text{pH} = 4.76 + \log\left(\frac{0.0200}{0.0200}\right) = 4.76
$$


**Step two, add 0.00200 mol of strong acid.** The hydronium ions react with
the acetate:


$$
CH_3COO^- + H_3O^+ \rightarrow CH_3COOH + H_2O
$$


**And so the acetate is consumed and the acetic acid grows:**


$$
n(CH_3COO^-) = 0.0200 - 0.00200 = 0.01800\ \text{mol}
$$


$$
n(CH_3COOH) = 0.0200 + 0.00200 = 0.02200\ \text{mol}
$$


**Step three, the new pH.**


$$
\text{pH} = 4.76 + \log\left(\frac{0.01800}{0.02200}\right) = 4.76 + \log(0.8182) = 4.76 - 0.087 = 4.67
$$


**Step four, and now the other direction.** Add 0.0100 mol of strong base,
which converts the acid to acetate:


$$
n(CH_3COOH) = 0.0200 - 0.0100 = 0.0100\ \text{mol}
$$


$$
n(CH_3COO^-) = 0.0200 + 0.0100 = 0.0300\ \text{mol}
$$


**Step five, and now the limit.** Add 0.0200 mol more of strong base, and
all the remaining acetic acid is converted. The ratio is now infinite, and
the Henderson-Hasselbalch equation no longer applies. **And the buffer is
exhausted.** From here on, the pH rises as fast as the base is added.

**And the source of that behavior is worth stating.** Once the acid is
more than 95% deprotonated, the pH rises rapidly because most of the added
alkali is consumed in the neutralization reaction.

**And so the same buffer moves down 0.09 units for a small acid addition
and up 0.48 units for a larger base addition.** And the reason is visible
in the numbers: the acid addition used up a tenth of the acetate, while
the base addition used up half of the acetic acid.

**And this leads to a practical rule.** Choose a weak acid whose $pK_a$ is as
close as possible to the pH you want to maintain. **And the reason is in
the equation:** at the target pH the ratio of base to acid is
$10^{\text{pH} - pK_a}$, and the closer that exponent is to zero, the
closer the ratio is to one, and the more of both components you have
available to absorb an addition.

**And the useful working range is $pK_a \pm 1$.** Buffer capacity falls to
33% of its maximum value at pH = $pK_a \pm 1$, to 10% at $pK_a \pm 1.5$
and to 1% at $pK_a \pm 2$, and the pH changes relatively slowly only
within about one unit of the pKa, centered on pH = pKa, where
$[HA] = [A^-]$.

## Choosing the right buffer

**And the numbers for common weak acids are worth having.**

| acid | $pK_a$ |
|---|---|
| acetic acid | 4.76 |
| carbonic acid, first dissociation | 6.35 |

**And the bicarbonate system is the one that keeps you alive.** The
bicarbonate buffering system serves to regulate the pH of blood, and
bicarbonate also acts as a buffer in the ocean. **And blood has to stay
between a pH of 7.35 and 7.45**, and the carbonic acid equilibrium sits
right there.

**And in living organisms, acid–base homeostasis and enzyme kinetics are
dependent on the pKa values of the many acids and bases present in the
cell and in the body.**

## A buffer that is not a buffer

**And one last case is worth knowing.** The Henderson-Hasselbalch equation
assumes the acid is weak. **And a solution of a strong acid alone is not a
buffer**, no matter how carefully you calculate. There is no conjugate base
present to absorb the added hydrogen ions, so the pH moves exactly as it
would in pure water.

**And the practical rule follows.** A buffer needs both members of the
pair, in appreciable amounts. Dilute a buffer far enough and you have less
than the small amount of dissociation that would normally provide the
conjugate base, and the buffer property fades away.

## Your turn

**A buffer has 0.050 mol of acid and 0.020 mol of base, with a pKa of
4.76. What is its pH?** $4.76 + \log(0.020/0.050) = 4.76 - 0.40 = 4.36$.

**You add 0.0050 mol of strong acid to a buffer of 0.030 mol of acid
and 0.030 mol of base, pKa 4.76. What is the new pH?** The base drops to
0.025 mol and the acid rises to 0.035 mol, so pH = $4.76 + \log(0.025/0.035)
= 4.63$.

**Why is a buffer most effective at a pH equal to its pKa?** Because
that is where the acid and its conjugate base are equal, so there is the
most of both available to absorb an addition of acid or of base.

**What pH change results from adding strong acid to a buffer in which
the base is ten times the acid?** A change of one unit, because the
base-to-acid ratio has to change by a factor of ten to move the pH by one.

**Is a solution of dilute hydrochloric acid a buffer?** No. There is no
conjugate base present, so the pH moves with the addition as it would in
pure water.

## What to take away

A buffer resists a change of pH by spending its own components: the
conjugate base absorbs added acid and the weak acid absorbs added base.
The Henderson-Hasselbalch equation measures the resistance exactly,
because the pH depends only on the ratio, and the buffer is strongest
when the acid and the base are equal and at the pH equal to the pKa of the
acid. The capacity runs out when the scarcer component is exhausted.
