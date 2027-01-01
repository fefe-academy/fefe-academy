---
title: "Laplace's Rule with Combinations"
level: 3
subject: maths
unit: "L"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Favorable over possible, but now both numbers are gigantic. With combinations, you can work out the lottery, poker and a bag of marbles in two lines."
---
In a lottery, you choose 6 numbers out of 49. There are 13,983,816 possible tickets, and one of them wins. To get a feeling for that: lay one-cent coins in a line, 19 mm each, one for every ticket. The line would be 266 km long, almost three hours by car. One of these coins is marked. You walk along, bend down once, and pick one up. Would you bet a dollar on it? Millions of people do it every week.

## The rule

If all the results are **equally likely**:

$$
P(A) = \frac{\text{favorable}}{\text{possible}}
$$

When you take several things at once, all the **groups** are equally likely, and you count them with combinations. Top and bottom have to be counted in the same way! Either the order matters in both, or in neither.

![A bag with 5 red, 4 blue and 3 green marbles, and a hand with three marbles taken out of it. Below it is the fraction with the three combinations.](/figures/marblebag.svg)

**Example 1.** A bag has 5 red, 4 blue and 3 green marbles. You take 3 at once. Possible: $\binom{12}{3} = 220$.
- All red: $\frac{\binom 53}{220} = \frac{10}{220} = 4.5\%$.
- One of each color: $\frac{5 \cdot 4 \cdot 3}{220} = 27.3\%$.
- Exactly 2 red: $\frac{\binom 52 \cdot 7}{220} = \frac{70}{220} = 31.8\%$.
- At least one red: $1 - \frac{\binom 73}{220} = 1 - \frac{35}{220} = 84.1\%$.

**Check** it with a tree: all red, $\frac{5}{12} \cdot \frac{4}{11} \cdot \frac{3}{10} = \frac{60}{1320} = \frac{1}{22}$. The same. Taking three at once is the same as taking one after another without putting it back.

**Example 2.** One of each color with the tree: red, blue, green: $\frac{5 \cdot 4 \cdot 3}{1320}$. But there are 6 orders, so times 6. With combinations, you don't have to think about that. That's their big advantage.

## The lottery

**Example 3.** 6 out of 49: $\binom{49}{6} = 13983816$. Exactly 3 right: choose 3 of the 6 winning numbers and 3 of the 43 others:

$$
\frac{\binom 63 \cdot \binom{43}{3}}{\binom{49}{6}} = \frac{20 \cdot 12341}{13983816} = 1.77\%
$$

So about once in 57 weeks. And zero right: $\frac{\binom{43}{6}}{\binom{49}{6}} = 43.6\%$.

Is 1-2-3-4-5-6 a bad ticket? No. It's as likely as any other one. But thousands of people play it, so you'd have to share the money.

## Cards

**Example 4.** Poker: 5 cards out of 52, $\binom{52}{5} = 2598960$.
- **Flush**, all five of one suit: 4 suits, $\binom{13}{5} = 1287$: $\frac{5148}{2598960} = 0.198\%$.
- **Four of a kind**: 13 ranks, and the fifth card's any of 48: $\frac{624}{2598960} = 0.024\%$.
- **Full house**, three and two: $13 \cdot 4 \cdot 12 \cdot 6 = 3744$: $0.144\%$.

So that's why a full house beats a flush: it's rarer. The people who invented these rules had counted well.

**Example 5.** Exactly one pair: choose the rank (13), two of its four cards (6), then three **different** other ranks ($\binom{12}{3} = 220$), and a suit for each ($4^3 = 64$): $\frac{1098240}{2598960} = 42.3\%$. In almost every second hand!

## Real life

**Example 6.** A box has 20 light bulbs, and 3 of them are broken. An inspector tests 4. What's the chance that she finds none of the broken ones? $\frac{\binom{17}{4}}{\binom{20}{4}} = \frac{2380}{4845} = 49.1\%$. So half the time, a bad box passes! If she tests 8: $\frac{\binom{17}{8}}{\binom{20}{8}} = 19.3\%$. That's how you find out how many you have to test.

**Example 7.** In a class of 25, two people are chosen by lot for cleaning up. What's the chance that it's you and your best friend? $\frac{1}{\binom{25}{2}} = \frac{1}{300}$. And that it's you, with anybody? $\frac{24}{300} = 8\%$, which is just $\frac{2}{25}$.

**Example 8.** Three friends and five strangers sit down by chance in a row. Do the friends sit together? Here, the order matters on both sides: $\frac{6! \cdot 3!}{8!} = \frac{4320}{40320} = 10.7\%$. Or faster: only the seats of the friends matter. $\binom 83 = 56$ sets of seats, and 6 of them are neighbors. $\frac{6}{56}$. The same.

Where do people go wrong? They count the top with order and the bottom without. Or they take results that aren't equally likely. With two dice, the sums go from 2 to 12, but that doesn't make a 7 as rare as a 2. So first ask: what are the results that are all equally likely? Count those.

## Your turn

**What must be true before you may use favorable over possible?** All the results have to be equally likely.

**From 4 red and 6 white balls, you take 2. What's the chance of two reds?** $\frac{6}{45} = \frac{2}{15}$.

**How do you find "at least one"?** 1 minus the probability of none.

**Is 1-2-3-4-5-6 less likely in the lottery than other tickets?** No. Every ticket has the same chance.

**Taking three at once or one after another: what's the difference?** None, as long as you don't put anything back.

## What to take away

Favorable over possible, both counted with combinations. Several colors: multiply the groups. At least one: one minus none. And count the top and the bottom in the same way.
