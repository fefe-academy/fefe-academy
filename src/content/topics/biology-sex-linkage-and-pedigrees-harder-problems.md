---
title: "Sex Linkage and Pedigrees: Harder Problems"
level: 5
subject: biology
unit: "I"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "John Dalton wanted to know why he saw the world differently, so he left his eyes to science. Learn to read family trees like a detective and work out risks for children not born yet."
---
John Dalton, who gave us atoms, once bought stockings for his mother, a Quaker, for her to wear to church. He thought they were a decent blue-gray. They were bright red. He was 26 when he realized that he saw colors differently from other people, and that his brother did, too. He had a theory: the liquid in his eyes must be blue, like a filter. He ordered them to be examined after his death. In 1844, his doctor did so. He looked through Dalton's eye as through a window. It was perfectly clear. Theory wrong. But he kept the eyes, in a jar. In 1995, a little piece was taken from one of them, and its DNA was read. The gene for the green pigment was missing. It sits on the X chromosome. That's why his brother had it, too, and no sister.

## What's different about X?

Women have two X chromosomes, men have one X and one Y. On X, there are about 800 genes, on Y only around 70. So for most genes on X, a man has *one single* copy. Whatever's on it shows.

![Two crosses side by side: a carrier mother with a healthy father, and a healthy mother with a color-blind father. The children are shown as circles and squares with their X chromosomes.](/figures/x-cross.svg)

| Parents | Daughters | Sons |
| --- | --- | --- |
| $X^AX^a$ × $X^AY$ | ½ carriers | **½ affected** |
| $X^AX^A$ × $X^aY$ | all carriers | all healthy |
| $X^AX^a$ × $X^aY$ | ½ affected | ½ affected |

**Two rules:**
- A son gets his X from his *mother*. Father to son never happens.
- An affected daughter has an affected father (if it's recessive).

**Example 1. Red–green color blindness.** 8% of men: $q = 0.08$. Women: $0.08^2 = 0.64\%$. Carriers: $2\cdot0.08\cdot0.92 = 14.7\%$. One in seven women!

## The detective's questions

![Four small pedigrees with the same number of people, one each for autosomal dominant, autosomal recessive, X-linked recessive and mitochondrial inheritance.](/figures/pedigree-four.svg)

1. **Do two healthy people have a sick child?** → recessive.
2. **Do two sick people have a healthy child?** → dominant.
3. **A sick daughter of a healthy father?** → not X-linked recessive, so autosomal.
4. **Father passes it on to his son?** → not X-linked.
5. **Sick father, all daughters sick, no son?** → X-linked dominant.
6. **Only mothers pass it on, to all children?** → mitochondrial.
7. **Only from father to all sons?** → on Y.

One single case is enough to rule something out. Nothing can prove it: a small family can look like almost anything by chance.

## Working out risks

Always the same three steps: who *could* be a carrier, with what probability? Would they pass it on? Multiply.

**Example 2. Hemophilia.** Her brother has it. Her parents are healthy. So her mother's a carrier. She herself: 1/2. A son of hers: $\frac12\cdot\frac12 = \frac14$. Any child: 1/8.

**Now it gets interesting.** She already has two healthy sons. That's news! If she were a carrier, she'd have been lucky twice.

**Example 3.**

| | Carrier | Not |
| --- | --- | --- |
| before | ½ | ½ |
| two healthy sons | ¼ | 1 |
| product | ⅛ | ½ |
| **after** | $\frac{1/8}{5/8} = \frac15$ | $\frac45$ |

Her next son's risk: $\frac15\cdot\frac12 = 10\%$ instead of 25%.

## When it doesn't fit

- **Incomplete penetrance:** somebody has the gene but isn't sick. With BRCA1, it's about 30% of women who never get breast cancer.
- **New mutations:** a third of all boys with the worst muscle disease (Duchenne) have it from nobody.
- **Patchwork in women:** each of their cells has switched off one X at random. So a carrier of hemophilia may bleed a little more easily. And calico cats have their patches.
- **Sex-influenced:** baldness isn't on X, or not only. It depends on hormones.
- **Late:** Huntington's shows at about 40. Somebody of 25 who's healthy may still have it.

**Example 4. Late.** Father has Huntington's. At 45, 60% of those with the gene are already ill. A son of 45 is healthy: $\frac{0.5\cdot0.4}{0.5\cdot0.4 + 0.5} = 29\%$.

**Example 5. Cousins.** They share grandparents. The probability that their child gets both copies from the same ancestor is $F = 1/16$. For an illness with $q = 0.01$: normally $q^2 = 1/10{,}000$. With cousins: $q^2 + Fq(1-q) = 7.2\cdot10^{-4}$, seven times as much. For a *single* rare disease, it's still little.

## Your turn

**Why are men affected much more often by X-linked recessive traits?** They have only one X, so there's no second copy that could cover for it.

**Can a father pass on color blindness to his son?** No. The son gets his father's Y, and his X comes from his mother.

**How do you recognize a recessive trait in a pedigree?** Two unaffected parents have an affected child.

**How do you rule out X-linked recessive?** With an affected daughter whose father is unaffected, for example.

**Why do healthy sons lower a woman's probability of being a carrier?** If she were one, it'd be less likely that all of them were healthy (Bayes).

## What to take away

Ask who could be a carrier, cross out the impossible, and let every healthy child count as evidence.
