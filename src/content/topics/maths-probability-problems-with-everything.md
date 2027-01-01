---
title: "Probability Problems with Everything"
level: 3
subject: maths
unit: "L"
order: 7
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Venn diagrams, two-way tables, trees, combinations: a mixed bag. The hardest part is seeing which tool you need, and that is what we practice here."
---
"The chance of rain is 50% on Saturday and 50% on Sunday. So this weekend, it'll rain for sure: 50 and 50 is 100!" A weatherman's supposed to have said that on TV, and whether or not it's true, it's a lovely mistake. What's wrong with it? If you can explain that in one sentence, you're ready for this lesson. If not, you'll be able to at the end of it.

## Which tool?

| You see | Use |
| --- | --- |
| "both", "only", "neither" | a Venn diagram or a table |
| "first … then", "depends on" | a tree |
| several at once | combinations |
| "at least one" | 1 minus none |
| "given that", "of those who" | conditional probability |

And four rules:

$$
P(\bar A) = 1 - P(A) \qquad P(A \cup B) = P(A) + P(B) - P(A \cap B)
$$

$$
P(A|B) = \frac{P(A \cap B)}{P(B)} \qquad \text{independent: } P(A \cap B) = P(A) \cdot P(B)
$$

**Example 1.** The weekend. If the two days are independent: rain on at least one: $1 - 0.5 \cdot 0.5 = 75\%$. You can't just add, because you'd count the weekends with two rainy days twice.

## Venn and tables

**Example 2.** In a class, 60% like soccer, 45% like tennis, and 25% like both. 
- At least one: $0.6 + 0.45 - 0.25 = 80\%$. Neither: 20%.
- Only soccer: 35%.
- Among the soccer fans, tennis: $\frac{0.25}{0.6} = 41.7\%$.
- Independent? $0.6 \cdot 0.45 = 0.27$, not 0.25. So no, but only just.

![Two overlapping circles for soccer and tennis with 35 percent only soccer, 25 percent both, 20 percent only tennis and 20 percent outside.](/figures/vennclass.svg)

**Example 3.** A table with 200 people:

| | Glasses | No glasses | Total |
| --- | --- | --- | --- |
| Under 40 | 30 | 90 | 120 |
| Over 40 | 50 | 30 | 80 |
| Total | 80 | 120 | 200 |

$P(\text{glasses}) = 0.4$. $P(\text{glasses}|\text{over 40}) = \frac{50}{80} = 62.5\%$. $P(\text{over 40}|\text{glasses}) = \frac{50}{80}$. By pure chance, that's the same here. Glasses and age depend on each other, because $0.625 \ne 0.4$.

## At least one

**Example 4.** Somebody hits the target 30% of the time. How many shots does he need so that he hits at least once with a probability of over 95%? $1 - 0.7^n > 0.95$, $0.7^n < 0.05$, $n > \frac{\log 0.05}{\log 0.7} = 8.4$. So 9 shots. There's your logarithm again.

**Example 5.** The Chevalier de Méré, a gambler in the 17th century, wondered about this. At least one six in 4 throws: $1 - \left(\frac 56\right)^4 = 51.8\%$. So you win in the long run. At least one **double** six in 24 throws of two dice: $1 - \left(\frac{35}{36}\right)^{24} = 49.1\%$. So you lose! He thought that both were the same, $4 : 6 = 24 : 36$. He asked Pascal, and out of their letters came the whole theory of probability.

## One after the other

**Example 6.** A machine has 3 parts in a **row**. Each works with 90%. All three must work: $0.9^3 = 72.9\%$. If you put them **next to each other**, so that one's enough: $1 - 0.1^3 = 99.9\%$. That's why a plane has more than one of everything important.

![Two small machines. In the first, three parts stand in a row and all must work: 72.9 percent. In the second, they are side by side and one is enough: 99.9 percent.](/figures/rowbeside.svg)

**Example 7.** Ana and Ben take turns tossing a coin, and Ana begins. Whoever gets heads first, wins. How big is Ana's chance? She wins at once with $\frac 12$. Or both miss, $\frac 14$, and everything starts again. So $p = \frac 12 + \frac 14 p$, and $p = \frac 23$. The endless game has turned into a tiny equation.

## Is a game fair?

**Example 8.** You pay 2 for a game. You throw two dice. With a sum of 7, you get 6, and with a double six, 20. On average, you get $\frac 16 \cdot 6 + \frac{1}{36} \cdot 20 = 1.56$. So you lose 44 cents per game. The **expected value** is what you'd get per game, if you played for years. In every casino in the world, it's negative for you.

**Example 9.** You guess on a quiz with 5 questions and 4 answers each. At least 3 right? $\binom 53 \cdot 0.25^3 \cdot 0.75^2 + \binom 54 \cdot 0.25^4 \cdot 0.75 + 0.25^5 = 0.0879 + 0.0146 + 0.0010 = 10.4\%$. Which ones are right? That's the $\binom 53$: choose the places. Combinations and the multiplication rule, hand in hand.

And the last check's always the same: a probability lies between 0 and 1. If you get 1.3, you've added something twice.

## Your turn

**$P(A) = 0.5$, $P(B) = 0.4$, $P(A \cap B) = 0.2$. Are they independent?** Yes, because $0.5 \cdot 0.4 = 0.2$.

**How do you calculate $P(A \cup B)$?** Add both and subtract the intersection, which was counted twice.

**You throw a die three times. What's the chance of at least one 6?** $1 - \left(\frac 56\right)^3 = 42\%$.

**Which tool fits "first this, then that"?** A tree.

**What does a negative expected value mean?** In the long run, you lose money in every game.

## What to take away

Read the words and pick the tool: table, tree, combination, or one minus none. Ask "out of whom?" for every condition, and check in the end that the number is between 0 and 1.
