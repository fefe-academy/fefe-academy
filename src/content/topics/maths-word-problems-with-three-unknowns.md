---
title: "Word Problems with Three Unknowns"
level: 5
subject: maths
unit: "B"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Ages, prices, alloys, digits and trains with three things you don't know. Learn to choose the unknowns, translate each sentence and check the answer in the story."
---
At a school fair, they sold sandwiches, juices and cookies. At the end, there's a box with \$295, and somebody remembers that there were 130 items altogether and that twice as many juices as sandwiches were sold. Nobody has written down anything else. That's enough! Three pieces of information for three unknowns. But before you can calculate anything, you have to turn every sentence into an equation, and that's a translation, not mathematics.

## From sentences to equations

1. **Name the unknowns**, with units: $x$ = number of sandwiches, not just $x$ = sandwiches.
2. Take **one sentence at a time** and translate it.
3. Count: you need as many independent equations as unknowns.
4. Solve, and **check in the story**, not in your equations.

| The sentence | The equation |
| --- | --- |
| altogether 130 | $x + y + z = 130$ |
| twice as many juices as sandwiches | $y = 2x$, **not** $x = 2y$ |
| 5 more than | $x = y + 5$ |
| the average of the three is 20 | $x + y + z = 60$ |
| $x$ is 30% of the total | $x = 0.3(x + y + z)$ |
| five years ago | $x - 5$, $y - 5$, $z - 5$ |
| the digits turned around | $100c + 10b + a$ |

**Example 1.** The fair: sandwiches \$4, juices \$2, cookies \$1.50. $\begin{cases} x + y + z = 130 \\ 4x + 2y + 1.5z = 295 \\ y = 2x \end{cases}$. Put in $y = 2x$: $3x + z = 130$, $8x + 1.5z = 295$. Then $8x + 195 - 4.5x = 295$: $x = \frac{100}{3.5} = 28.57$. That isn't a whole number of sandwiches! So someone's memory is wrong, or the money is. With \$300 in the box, it's $x = 30$, $y = 60$, $z = 40$.

This check is worth more than all the others. The equations were solved correctly, and the answer is still impossible. Only the story can tell you that.

![A stall with sandwiches, juices and cookies and a cash box. Three speech bubbles with the three pieces of information.](/figures/fairstall.svg)

## The sentence that's always turned around

"There are six times as many students as teachers." Many people write $6S = T$, because that's the order of the words. Try it with numbers: with 10 teachers, there are 60 students. $6\cdot60 = 10$? No. It's $S = 6T$. Whenever you're not sure, put in easy numbers and see whether your equation is true.

## Mixtures

**Example 2.** Three kinds of coffee cost \$8, \$10 and \$15 per kilogram. You want 20 kg of a blend for \$10.50 per kilogram, with as much of the cheapest as of the other two together. $x + y + z = 20$, $x = y + z$: $x = 10$. $80 + 10y + 15z = 210$ and $y + z = 10$: $10y + 15(10 - y) = 130$: $y = 4$, $z = 6$.

In mixture problems, there's always one equation for the **amount** and one for the **value** (or the gold, the salt, the alcohol). Nothing disappears when you stir.

**Example 3.** Three alloys A, B and C contain 90%, 75% and 50% gold. Melting 2 kg of A, 1 kg of B and $z$ kg of C, you get 70%. $1.8 + 0.75 + 0.5z = 0.7(3 + z)$: $2.55 - 2.1 = 0.2z$: $z = 2.25$ kg.

## Digits

**Example 4.** A three-digit number: its digits add up to 15. Turned around, it's 396 smaller. The tens digit is the average of the other two. $a + b + c = 15$, $100a + 10b + c - (100c + 10b + a) = 396$, so $99(a - c) = 396$, $a - c = 4$; $2b = a + c$: $3b = 15$, $b = 5$; $a + c = 10$: $a = 7$, $c = 3$. The number is 753.

## Ages

**Example 5.** A mother is 3 times as old as her two children together. In 10 years, she'll be exactly 10 years older than both together. The older child is 2 years older than the younger one. $m = 3(a + b)$; $m + 10 = (a + 10) + (b + 10) + 10$; $a = b + 2$. Second: $m = a + b + 20$. So $3s = s + 20$ with $s = a + b = 10$: $m = 30$, $a = 6$, $b = 4$.

In the future, **everybody** gets older. That's the most common mistake with ages: adding 10 to the mother and forgetting the children.

## Work and money

**Example 6.** Three pipes. A and B together fill a pool in 6 hours, A and C in 4, B and C in 12. Use **rates**: $a + b = \frac16$, $a + c = \frac14$, $b + c = \frac1{12}$. Add all: $2(a + b + c) = \frac12$, so together $\frac14$ per hour. But then $b = \frac14 - \frac14 = 0$. Pipe B is clogged! $a = \frac16$, $c = \frac1{12}$.

**Example 7.** Someone invests \$10,000 in three funds at 2%, 4% and 5% and gets \$400 a year. The amount at 5% is \$1,000 more than the one at 4%. $x + y + z = 10{,}000$; $0.02x + 0.04y + 0.05z = 400$; $z = y + 1000$. $x = 9000 - 2y$; $180 - 0.04y + 0.04y + 0.05y + 50 = 400$: $y = 3400$, $z = 4400$, $x = 2200$.

## With too little information

**Example 8.** With only two equations, there are infinitely many solutions on paper. But in the story, there may be just a few. Farmer Chang has 100 coins for 100 birds. A rooster costs 5, a hen 3, and three chicks cost 1. $x + y + z = 100$, $5x + 3y + \frac z3 = 100$. Multiply by 3 and subtract: $14x + 8y = 200$, $7x + 4y = 100$. $x$ must be a multiple of 4: $(0, 25, 75)$, $(4, 18, 78)$, $(8, 11, 81)$, $(12, 4, 84)$. This problem was written down in China in the 5th century, and it had the right four answers, except for the one without roosters.

![Roosters, hens and chicks in front of a merchant with a pile of a hundred coins.](/figures/hundredbirds.svg)

**Example 9.** And with a parameter: a shop sells 12 shirts of three kinds for \$10, \$15 and \$20, twice as many of the first as of the second, for $T$ dollars altogether. $x = 2y$, $z = 12 - 3y$: $35y + 240 - 60y = T$, so $y = \frac{240 - T}{25}$. $y$ has to be a whole number from 0 to 4. So $T$ can only be 240, 215, 190, 165 or 140. If the cash box says \$200, somebody has miscounted.

## Your turn

**How do you translate "there are three times as many cars as bikes"?** Cars $= 3 \cdot$ bikes. Test it: with 10 bikes, there are 30 cars.

**Which two equations does a mixture problem always have?** One for the total amount and one for the value or the content.

**How do you write a number with the digits $a$, $b$, $c$?** $100a + 10b + c$.

**Three pumps work together. What do you add, times or rates?** Rates: what each one does in an hour.

**Your answer is 28.57 sandwiches. What now?** Check the setup. If it's right, then the story itself can't be true.

## What to take away

Name the unknowns with their units, translate one sentence at a time, test each equation with easy numbers, and check the result in the story.
