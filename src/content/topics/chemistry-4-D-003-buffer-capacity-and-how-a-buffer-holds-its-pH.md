---
title: "Buffer Capacity: How a Buffer Holds Its pH"
level: 4
subject: chemistry
unit: "D"
order: 3
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "A buffer resists a change of pH by spending itself, and it can run out."
---
How does a buffer hold its pH? A buffer is often described as something that "maintains a constant pH", but that is not quite right, and the difference matters.

A buffer does change pH when you add acid or base to it. What it does is
resist the change, and the way it does that is by spending itself.

## How does a buffer resist pH change?

**The mechanism is Le Chatelier's principle, applied to the acid
equilibrium.** The equilibrium in a buffer is:

$$
\mathrm{HA} + \mathrm{H_2O} \rightleftharpoons \mathrm{A^-} + \mathrm{H_3O^+}
$$

**When some strong acid is added to an equilibrium mixture of the weak
acid and its conjugate base, hydrogen ions are added, and the equilibrium
is shifted to the left, in accordance with Le Chatelier's principle.**
Because of this, the hydrogen ion concentration increases by less than the
amount expected for the quantity of strong acid added.

**Similarly, if strong alkali is added to the mixture, the hydrogen
ion concentration decreases by less than the amount expected for the
quantity of alkali added.** The reason is that most of the added
hydroxide ion is consumed in the reaction that shifts the buffer
equilibrium, and only a little is left over to raise the pH directly.

**The base and the acid are both doing a job at the same time.** The
conjugate base neutralizes added acid, and the weak acid neutralizes
added base. **The buffer stops working when one of them runs out**, and
that moment arrives sooner for whichever one is scarcer.

## What is buffer capacity?

**Buffer capacity is used to measure the resistance to pH change of a
buffer solution.** The formal definition is the amount, in moles, of a
strong acid or base added to a given volume of solution required to change
its pH by a given amount:

$$
\beta = \frac{\Delta n}{V\,\Delta\text{pH}}
$$

**The buffer capacity is highest when the addition of a large amount of
acid or base to the solution volume produces only a small pH change.**

**The concept of buffer capacity, how to determine it from acid-base
titration measurements, and its mathematical significance in relation to
the dissociation constant of the buffer solution were introduced by the
Dutch-American biochemist Donald Dexter Van Slyke in 1922.**

**The Henderson-Hasselbalch equation puts numbers on this.** For a
buffer made from $n_A$ moles of acid and $n_B$ moles of base:

$$
\text{pH} = \text{p}K_a + \log\left(\frac{n_B}{n_A}\right)
$$

**The pH changes by one unit when the ratio of base to acid changes by
a factor of ten.** That is the number behind the whole thing.

## How do you calculate acid addition to a buffer?

Take a buffer of 100 cm³ containing 0.0200 mol of acetic acid and 0.0200 mol of sodium acetate, with $\text{p}K_a = 4.76$.

**Step one, the starting pH.** The two are in equal amounts, so:

$$
\text{pH} = 4.76 + \log\left(\frac{0.0200}{0.0200}\right) = 4.76
$$

**Step two, add 0.00200 mol of strong acid.** The hydronium ions react with
the acetate:

$$
\mathrm{CH_3COO^-} + \mathrm{H_3O^+} \rightarrow \mathrm{CH_3COOH} + \mathrm{H_2O}
$$

**The acetate is consumed and the acetic acid grows:**

$$
n(\mathrm{CH_3COO^-}) = 0.0200 - 0.00200 = 0.01800\ \text{mol}
$$

$$
n(\mathrm{CH_3COOH}) = 0.0200 + 0.00200 = 0.02200\ \text{mol}
$$

**Step three, the new pH.**

$$
\text{pH} = 4.76 + \log\left(\frac{0.01800}{0.02200}\right) = 4.76 + \log(0.8182) = 4.76 - 0.087 = 4.67
$$

**Step four, and now the other direction.** Go back to the original
buffer and add 0.0100 mol of strong base, which converts the acid to
acetate:

$$
n(\mathrm{CH_3COOH}) = 0.0200 - 0.0100 = 0.0100\ \text{mol}
$$

$$
n(\mathrm{CH_3COO^-}) = 0.0200 + 0.0100 = 0.0300\ \text{mol}
$$

$$
\text{pH} = 4.76 + \log\left(\frac{0.0300}{0.0100}\right) = 4.76 + 0.48 = 5.24
$$

**Step five, and now the limit.** Add another 0.0100 mol of strong base,
and all the remaining acetic acid is converted. The ratio is now
infinite, and the Henderson-Hasselbalch equation no longer applies.
**The buffer is exhausted.** From here on, the pH rises as fast as the
base is added.

**The source of that behavior is worth stating.** While plenty of weak
acid is left, it takes up almost all the added alkali. Once more than
about 95% of the acid has been turned into its conjugate base, hardly
any is left to do that job, so the added hydroxide ions stay in the
solution and the pH rises rapidly.

**The same buffer moves down 0.09 units for a small acid addition
and up 0.48 units for a larger base addition.** The reason is visible
in the numbers: the acid addition used up a tenth of the acetate, while
the base addition used up half of the acetic acid.

**This leads to a practical rule.** Choose a weak acid whose $\text{p}K_a$ is as
close as possible to the pH you want to maintain. **The reason is in
the equation:** at the target pH the ratio of base to acid is
$10^{\text{pH} - \text{p}K_a}$. The closer that exponent is to zero, the
closer the ratio is to one, and the more of both components you have
available to absorb an addition.

**The useful working range is $\text{p}K_a \pm 1$.** Buffer capacity falls to
33% of its maximum value at pH = $\text{p}K_a \pm 1$, to about 12% at
$\text{p}K_a \pm 1.5$ and to about 4% at $\text{p}K_a \pm 2$, and the pH changes
relatively slowly only within about one unit of the pKa, centered on pH =
pKa, where $[\mathrm{HA}] = [\mathrm{A^-}]$.

## How do you choose the right buffer?

**The numbers for common weak acids are worth having.**

| Acid | $\text{p}K_a$ |
|---|---|
| formic acid | 3.75 |
| acetic acid | 4.76 |
| carbonic acid, first dissociation | 6.35 |
| dihydrogen phosphate ion | 7.20 |
| ammonium ion | 9.25 |

**The bicarbonate system is the one that keeps you alive.** The
bicarbonate buffering system serves to regulate the pH of blood, and
bicarbonate also acts as a buffer in the ocean. **Blood has to stay
between a pH of 7.35 and 7.45**, which is a full unit above the $\text{p}K_a$
of carbonic acid, so on paper the match is poor. It works because the
body keeps adjusting both partners: the lungs breathe out carbon dioxide
and the kidneys control the bicarbonate.

**In living organisms, acid–base homeostasis and enzyme kinetics are
dependent on the pKa values of the many acids and bases present in the
cell and in the body.**

## When is a buffer not a buffer?

**One last case is worth knowing.** The Henderson-Hasselbalch equation
assumes the acid is weak. **A solution of a strong acid alone is not a
buffer of this kind**, because it has no conjugate pair to keep the
ratio steady. If it is concentrated, its pH moves little when you add a
small amount of acid, simply because so many hydrogen ions are there
already. Dilute it tenfold, though, and its pH rises by a whole unit,
while the pH of a buffer would hardly change.

**The practical rule follows.** A buffer needs both members of the pair,
in appreciable amounts. Dilute a buffer far enough and both members
become so scarce that the water itself starts to decide the pH, and the
buffer property fades away.

## Your turn

**A buffer has 0.050 mol of acid and 0.020 mol of base, with a pKa of
4.76. What is its pH?** $4.76 + \log(0.020/0.050) = 4.76 - 0.40 = 4.36$.

**You add 0.0050 mol of strong acid to a buffer of 0.030 mol of acid and
0.030 mol of base, pKa 4.76. What is the new pH?** The base drops to
0.025 mol and the acid rises to 0.035 mol, so pH =
$4.76 + \log(0.025/0.035) = 4.61$.

**Why is a buffer most effective at a pH equal to its pKa?** Because
that is where the acid and its conjugate base are equal, so there is the
most of both available to absorb an addition of acid or of base.

**A buffer holds ten times as much conjugate base as acid. How far is
its pH from the pKa of the acid?** One unit above it, because the
logarithm of 10 is 1.

**Is a solution of dilute hydrochloric acid a buffer?** No. It has no
pair of weak acid and conjugate base in it, and diluting it tenfold
raises its pH by a whole unit, where the pH of a buffer would hardly
move.

## What to take away

A buffer resists a change of pH by spending its own components: the
conjugate base absorbs added acid and the weak acid absorbs added base.
The Henderson-Hasselbalch equation shows how far the pH moves, because
the pH depends only on the ratio, and the buffer is strongest when the
acid and the base are equal and at the pH equal to the pKa of the acid.
The capacity runs out when the scarcer component is exhausted.
