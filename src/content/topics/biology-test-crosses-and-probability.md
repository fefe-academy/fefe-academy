---
title: "Test Crosses and Probability"
level: 3
subject: biology
unit: "C"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A black dog, and nobody knows what it's hiding. One litter of puppies gives it away. Learn to work with odds like a breeder, and how sure you can ever be."
---
A breeder is offered a champion: a black Labrador with a shiny coat, \$3,000. Black is dominant over brown. So the dog may be BB, or it may be Bb and quietly carry brown. You can't see it, and the seller says with a big smile that he has no idea. What can you do? You could pay for a DNA test. Or you could do it as Mendel did, and ask the dog's children.

## The test cross

You cross the individual in question with one that's **recessive** and so has nothing to hide: bb.

| If the dog's BB | If the dog's Bb |
| --- | --- |
| BB × bb | Bb × bb |
| all the puppies are Bb: **black** | half Bb, half bb: **black and brown, 1 : 1** |

So: **a single brown puppy** proves that the dog is Bb. It must have gotten one b from each parent.

![Two Punnett squares side by side. On the left, BB times bb gives only black puppies. On the right, Bb times bb gives half black and half brown puppies.](/figures/test-cross.svg)

But what if all the puppies are black? Then it gets interesting.

## How sure can you be?

If the dog's Bb, each puppy is black with a probability of $\frac12$. All n puppies being black **by chance** has the probability:

**Example 1.** 1 black puppy: 50%. That tells you nothing. 5 black ones: $\left(\frac12\right)^5 = 3.1\%$. 8: $0.4\%$.

**Example 2. How many puppies do you need to be 99% sure?** The chance of being fooled should be less than 1%:

$$
\left(\frac12\right)^n < 0.01 \quad\Rightarrow\quad 2^n > 100 \quad\Rightarrow\quad n = 7
$$

since $2^6 = 64$ and $2^7 = 128$.

You can **prove** that a dog is a carrier, with one puppy. You can never prove completely that it isn't. You just get more and more certain.

## The two rules of chance

**The AND rule: multiply.** If two things are independent, the probability that **both** happen is the product.

**The OR rule: add.** If two things exclude each other, the probability that **one or the other** happens is the sum.

**Example 3. Aa × Aa.** What's the probability that (a) a child is aa? (b) a child is Aa?

(a) a from the mother **and** a from the father: $\frac12\cdot\frac12 = \frac14$.
(b) A from the mother and a from the father, **or** the other way around: $\frac14 + \frac14 = \frac12$.

It's a Punnett square without the square.

**Example 4. Three children.** Both parents are Aa. How likely is it that (a) all three are healthy (not aa)? (b) at least one is ill?

(a) $\left(\frac34\right)^3 = 42.2\%$. (b) The opposite: $1 - 0.422 = 57.8\%$.

**"At least one" always works with the opposite.** Remember that, and you'll save yourself a lot of work.

**Example 5. Exactly one of three.** The sick one can be the first, the second or the third: 3 ways.

$$
3\cdot\frac14\cdot\left(\frac34\right)^2 = 42.2\%
$$

## Chance has no memory

"We've got three boys, so now it has to be a girl!" No. It's $\frac12$ every time. If both parents are carriers and have a sick child, the risk for the next one is $\frac14$ again and not zero.

## When you already know something

**Example 6. The healthy brother.** Two carriers (Aa × Aa) have a son, and he's **healthy**. How likely is it that he's a carrier?

Not $\frac12$! You already know that he isn't aa. So of the four boxes AA, Aa, aA, aa, only three are left, and two of them are carriers: $\frac23$.

This is called a **conditional probability**. It's the most common trap in genetics problems, so always ask yourself: what do I already know?

**Example 7.** He marries a woman who's a carrier with a probability of $\frac{1}{25}$. What's the risk that their child is ill?

$$
\frac23\cdot\frac{1}{25}\cdot\frac14 = \frac{1}{150} = 0.67\%
$$

## Do the numbers fit?

With real offspring, the ratio is never exactly right. 1 : 1 with 40 puppies might be 23 and 17. How far off may it be? A rule of thumb: about $\sqrt{n}$ around the expected value. With n = 40, that's ±6, so anything from 14 to 26 is nothing to worry about. The bigger the sample, the closer the ratio gets. Mendel counted more than 7,000 seeds, and he knew why.

## Your turn

**What's a test cross?** Crossing an individual with the dominant trait with a recessive one to find out its genotype.

**A test cross gives one offspring with the recessive trait. What follows?** The tested individual is heterozygous.

**When do you multiply probabilities?** When two independent things both have to happen.

**How do you find the probability of "at least one"?** One minus the probability of none.

**Two carriers have a healthy child. What's the probability that it's a carrier?** Two thirds.

## What to take away

In a test cross with a recessive partner, one recessive offspring proves that the individual is heterozygous, and only dominant ones make it more and more likely that it's homozygous. Multiply for "and", add for "or", and use the opposite for "at least one". Each birth is independent. If you already know something, leave out the cases that no longer fit.
