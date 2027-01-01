---
title: "Probability Problems"
level: 2
subject: maths
unit: "M"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Shared birthdays, unfair games, medical tests and lotteries: problems where your gut is usually wrong and a tree or a table puts it right."
---
In a class of 30, would you bet that two people have the same birthday? Most people say no. There are 365 days, after all, and only 30 people. Then somebody actually asks around, and it nearly always works. Our brains are good at throwing stones and recognizing faces. With chance, they're terrible. That isn't a reason to be ashamed. It's a reason to draw a tree.

## The shared birthday

**Example 1.** What's the chance that among $n$ people, at least two share a birthday? Take the opposite: all of them have different ones. The second person has 364 free days, the third 363, and so on.

$$
P(\text{all different}) = \frac{364}{365} \cdot \frac{363}{365} \cdot \frac{362}{365} \cdots
$$

With 23 people, that's 0.493. So with just **23**, it's already more likely than not that two share one. With 30, it's 71%, and with 50, it's 97%.

Why so few? Because it's about **pairs**, and not about people. With 23 people, there are $\frac{23 \cdot 22}{2} = 253$ pairs, and each of them has a chance. But that somebody has **your** birthday is something quite different: with 30 people, that's only 7.6%.

![A curve of the chance of a shared birthday against the number of people. It passes 50 percent at 23 people, 71 percent at 30 and 97 percent at 50.](/figures/birthdaycurve.svg)

## Is the game fair?

Multiply what you win by its probability, and add everything up. That's the **expected value**, what you get on average in the long run. A game's fair if that's as much as you pay.

**Example 2.** You pay \$1 and throw two dice. For a sum of 7 you get \$4, for a double six \$10, and otherwise nothing. $4 \cdot \frac{6}{36} + 10 \cdot \frac{1}{36} = \frac{34}{36} \approx \text{\textdollar}0.94$. On average, you lose 6 cents a game. In a single evening, anything can happen. In a thousand games, you'll have lost about \$56.

**Example 3.** Choosing 6 numbers out of 49: $\frac{6}{49} \cdot \frac{5}{48} \cdot \frac{4}{47} \cdot \frac{3}{46} \cdot \frac{2}{45} \cdot \frac{1}{44} = \frac{1}{13{,}983{,}816}$. If you played once a week, you'd have to wait 270,000 years on average. That's nearly as long as there have been people like us.

## The test that frightens people

**Example 4.** One person in 1,000 has a certain disease. A test finds 99% of the sick, and it's wrong for only 2% of the healthy. Your test's positive. How likely is it that you're sick? Most people, and even many doctors, say 99%. Draw a table for 100,000 people.

| | sick | healthy | |
| --- | --- | --- | --- |
| positive | 99 | 1,998 | 2,097 |
| negative | 1 | 97,902 | 97,903 |
| | 100 | 99,900 | 100,000 |

Of 2,097 people with a positive test, only 99 are really sick: **4.7%**. The healthy ones are so many that even 2% of them are far more than all the sick ones together. So you do a second test. That's why doctors do that, and why you shouldn't panic after the first.

## Who's first?

**Example 5.** Two people take turns throwing a coin. Whoever throws heads first wins. How big's the advantage of starting? The starter wins on throw 1, 3, 5, …: $\frac{1}{2} + \frac{1}{8} + \frac{1}{32} + \dots$ You could add up forever. Or think: let $p$ be the starter's chance. If the first throw's tails, the **other** one is in the starter's position. So $p = \frac{1}{2} + \frac{1}{2}(1 - p)$, which gives $p = \frac{2}{3}$.

## How do you tackle such a problem?

1. What's the experiment, and what are its **equally likely** outcomes?
2. Several steps? A tree. Two properties? A table with four fields.
3. "At least one"? Take the opposite.
4. With or without replacement?
5. Check: is the result between 0 and 1? Does it make sense in an extreme case?

**Example 6.** From a class with 12 girls and 8 boys, two are drawn for a job. $P(\text{one of each})$? Two paths: $\frac{12}{20} \cdot \frac{8}{19} + \frac{8}{20} \cdot \frac{12}{19} = \frac{192}{380} \approx 50.5\%$. If you forget the second path, you're at half of that. Extreme case: with 19 girls and 1 boy, it'd have to be $\frac{2}{20}$, since the boy has to be one of the two. Formula: $2 \cdot \frac{19}{20} \cdot \frac{1}{19} = \frac{1}{10}$. Right.

## Your turn

**How many people do you need for a better than even chance of a shared birthday?** 23.

**When is a game fair?** When the expected value of what you win is as much as what you pay.

**You win \$12 with a probability of 1/4. What's a fair price?** \$3.

**Why can a positive test for a rare disease still mean that you're probably healthy?** There are so many healthy people that their few false alarms are more than all the real cases.

**Two are drawn from 3 women and 3 men. What's P(one of each)?** 3/5: twice 3/6 times 3/5.

## What to take away

Trust the tree, and not your gut. Think in pairs for birthdays, in tables of 100,000 for medical tests, and in expected values for games. For at least one, take the opposite, and check your result with an extreme case.
