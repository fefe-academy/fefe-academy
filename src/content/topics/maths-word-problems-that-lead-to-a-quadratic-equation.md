---
title: "Word Problems That Lead to a Quadratic Equation"
level: 2
subject: maths
unit: "F"
order: 8
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Gardens, flying balls, right triangles and groups of friends. Set up the equation, solve it, and decide which of the two answers belongs to the story."
---
A farmer has a rectangular field of 300 m², and it's 5 m longer than it's wide. How wide is it? Try to do it in your head, and you'll notice how the numbers slip away from you. When two unknown things are **multiplied** and both of them depend on $x$, a square appears. So whenever there's an area, a product or a Pythagorean triangle in the story, expect a quadratic equation, and expect two answers.

## Two answers, one story

**Example 1.** The field. Let $x$ be the width in meters.

$$
x(x + 5) = 300 \quad\Rightarrow\quad x^2 + 5x - 300 = 0 \quad\Rightarrow\quad x = \frac{-5 \pm \sqrt{25 + 1200}}{2} = \frac{-5 \pm 35}{2}
$$

So $x = 15$ or $x = -20$. A field can't be $-20$ m wide. It's 15 m by 20 m.

But don't always throw the negative one away without thinking! It solves the equation, just not always the story.

**Example 2.** Two whole numbers differ by 5, and their product is 300. Here **both** work: 15 and 20, or $-20$ and $-15$. It's the same equation, but another question.

## Right triangles

**Example 3.** A ladder leans against a wall. Its foot is 7 m nearer to the wall than its top is high, and the ladder's 13 m long. How high does it reach? With $x$ for the height, the foot's at $x - 7$:

$$
x^2 + (x - 7)^2 = 169 \quad\Rightarrow\quad 2x^2 - 14x - 120 = 0 \quad\Rightarrow\quad x^2 - 7x - 60 = 0
$$

Product $-60$, sum 7: 12 and $-5$. So it reaches 12 m, and its foot is 5 m from the wall.

Did you see the numbers 12 and 5 in the solution, with a minus? That happens often. The thrown-out answer usually tells you something about the other side of the problem.

## A path around a garden

![A rectangular garden 12 meters by 8 meters with a path of width x all around it. The outer rectangle is labeled 12 plus 2x and 8 plus 2x. The path is shaded.](/figures/pathgarden.svg)

**Example 4.** A garden 12 m by 8 m gets a path of the same width all around it. There are enough stones for 69 m². How wide can the path be? The outer rectangle is $12 + 2x$ by $8 + 2x$. It grows on **both** sides, and that's the spot where most people write only $x$.

$$
(12 + 2x)(8 + 2x) - 96 = 69 \quad\Rightarrow\quad 4x^2 + 40x - 69 = 0
$$

$$
x = \frac{-40 \pm \sqrt{1600 + 1104}}{8} = \frac{-40 \pm 52}{8}
$$

So $x = 1.5$ m. (The other one's $-11.5$.)

## Flying things

**Example 5.** A ball is thrown upward from a balcony 10 m high at 15 m/s. Its height is $h = 10 + 15t - 5t^2$. When does it hit the ground? Set $h = 0$ and divide by $-5$:

$$
t^2 - 3t - 2 = 0 \quad\Rightarrow\quad t = \frac{3 \pm \sqrt{17}}{2} \approx 3.56 \text{ or } {-0.56}
$$

It lands after 3.56 s. The negative time says when somebody on the ground would have had to throw it, so that it flew past the balcony at just the right speed.

**When is it at 20 m?** $5t^2 - 15t + 10 = 0$, so $t^2 - 3t + 2 = 0$, and $t = 1$ or $t = 2$. Now both make sense! It passes that height once going up, and once coming down.

## Sharing with fewer people

**Example 6.** A group of friends rents a boat for \$240. At the last minute, 2 of them get sick, and everybody else has to pay \$6 more. How many wanted to go at first? If there are $x$ people, each pays $\frac{240}{x}$. So

$$
\frac{240}{x - 2} = \frac{240}{x} + 6
$$

Multiply by $x(x - 2)$:

$$
240x = 240(x - 2) + 6x(x - 2) \quad\Rightarrow\quad 0 = -480 + 6x^2 - 12x \quad\Rightarrow\quad x^2 - 2x - 80 = 0
$$

Product $-80$, sum 2: 10 and $-8$. There were 10. Check: \$24 each at first, and then \$30.

| Where the square comes from | Typical words |
| --- | --- |
| area | field, carpet, path, frame |
| product of two numbers | "multiplied", "consecutive numbers" |
| Pythagorean theorem | ladder, diagonal, shortest way |
| height of something thrown | "when does it land", "how high" |
| price per person, times | "each pays less if more come" |

**Example 7.** At a party, everybody clinks glasses once with everybody else, and there are 66 clinks. How many guests are there? Each of the $n$ people clinks with $n - 1$ others, and each clink has been counted twice: $\frac{n(n - 1)}{2} = 66$. So $n^2 - n - 132 = 0$, and $n = 12$.

## Your turn

**Which answer do you drop if x is a width and you get 8 and −3?** −3. A width can't be negative, so the answer is 8.

**Two consecutive whole numbers have the product 56. Which ones?** 7 and 8, or −8 and −7. Both pairs fit.

**A frame of width x goes all around a picture that's 30 cm wide. How wide is it with the frame?** 30 + 2x, since there's frame on the left and on the right.

**When do both solutions make sense for a ball in the air?** When it passes a certain height twice, once on the way up and once on the way down.

**Eight teams each play every other team once. How many games is that?** 28: 8 · 7 / 2.

## What to take away

Areas, products, right triangles and thrown balls lead to quadratics. Name x, set up the equation, bring everything to one side, and solve. Then ask for each of the two solutions whether it fits the story.
