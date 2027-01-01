---
title: "Infinite Sums That Don't Explode"
level: 2
subject: maths
unit: "D"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Add up infinitely many numbers and get exactly 2. How that can be, when it works, and how to do it in one line."
---
You're standing two meters from a wall. Walk half of the way. Then half of what's left. Then half of that. Will you ever touch the wall? About 2,500 years ago, the Greek philosopher Zeno asked questions like this one, and he concluded that really nobody can ever get anywhere. The people of Athens listened politely, and then they walked home.

## Add them all up

Write down what you've walked, in meters:

$$
1 + \frac{1}{2} + \frac{1}{4} + \frac{1}{8} + \frac{1}{16} + \dots
$$

There's no last number in there, so you can't finish adding. But look at the sums on the way:

| Steps | Sum so far | Still missing to 2 |
| --- | --- | --- |
| 1 | 1 | 1 |
| 2 | 1.5 | 0.5 |
| 3 | 1.75 | 0.25 |
| 4 | 1.875 | 0.125 |
| 10 | 1.998… | 0.00195… |

What's missing is always as big as the last step. It gets smaller than anything you can name. The sums never go over 2, and they come as close as you like. So mathematicians say that the whole infinite sum **is** 2.

![A rectangle with area 2. Half of it is colored and labeled 1, half of the rest is labeled one half, then one quarter, one eighth, one sixteenth, and so on, shrinking toward one corner. Together the pieces fill the whole rectangle.](/figures/halfsquare.svg)

In the picture, nothing's strange at all. All of those infinitely many pieces fit into a rectangle of area 2, with room for each, and none left over.

## When does it work?

These are **geometric** sequences: each term is the one before times a fixed ratio $r$. In our case, $r = \frac{1}{2}$. You already have a formula for the first $n$ terms:

$$
S_n = \frac{a_1(1 - r^n)}{1 - r}
$$

What happens to $r^n$ when $n$ gets huge? If $r$ is between $-1$ and 1, it dies away. $0.5^{10}$ is about a thousandth, and $0.5^{100}$ you can forget. So $r^n$ drops out, and what's left is

$$
S_\infty = \frac{a_1}{1 - r} \qquad \text{for } |r| < 1
$$

**Example 1.** Zeno's wall: $S_\infty = \dfrac{1}{1 - \frac{1}{2}} = 2$.

**Example 2.** $12 + 4 + \frac{4}{3} + \frac{4}{9} + \dots$ Here $r = \frac{1}{3}$, so $S_\infty = \dfrac{12}{\frac{2}{3}} = 18$.

**Example 3.** With changing signs: $8 - 4 + 2 - 1 + \dots$ The ratio is $-\frac{1}{2}$: $S_\infty = \dfrac{8}{1 + \frac{1}{2}} = \frac{16}{3} \approx 5.33$. The sums jump over and under it, closer each time.

If $|r| \ge 1$, it doesn't work. $1 + 2 + 4 + 8 + \dots$ grows without any limit, and so does $1 + 1 + 1 + \dots$. If you put $r = 2$ into the formula anyway, you'll get $-1$, which is a good reminder that a formula doesn't know when it's being misused.

## Repeating decimals were infinite sums all along

What is $0.333\dots$ really? It's

$$
\frac{3}{10} + \frac{3}{100} + \frac{3}{1000} + \dots \qquad a_1 = \frac{3}{10}, \quad r = \frac{1}{10}
$$

$$
S_\infty = \frac{\frac{3}{10}}{1 - \frac{1}{10}} = \frac{3}{9} = \frac{1}{3}
$$

**Example 4.** $0.\overline{27}$: $a_1 = \frac{27}{100}$ and $r = \frac{1}{100}$, so $\frac{27}{99} = \frac{3}{11}$.

And $0.999\dots$ comes out as $\frac{9}{9} = 1$. It isn't *nearly* 1. It's another way of writing 1.

## Out in the world

**Example 5.** A ball is dropped from 2 m and always bounces back to 60% of the height it came from. How far does it travel altogether? First it falls 2 m. Then it goes up 1.2 and down 1.2, up 0.72 and down 0.72, and so on. So

$$
2 + 2 \cdot (1.2 + 0.72 + \dots) = 2 + 2 \cdot \frac{1.2}{1 - 0.6} = 2 + 6 = 8 \text{ m}
$$

Infinitely many bounces, and only 8 meters. They don't take forever, either, because the times get shorter in the same way. That's what Zeno hadn't seen: infinitely many steps can fit into a finite time.

**Example 6.** You take a 200 mg tablet every day, and overnight your body gets rid of 75% of what's there. How much is in you right after a tablet, in the long run? 200 from today, 50 left from yesterday, 12.5 from the day before…: $\frac{200}{1 - 0.25} \approx 267$ mg. It doesn't grow forever. That's why it makes sense to take medicine regularly.

Be careful, though: terms that die away aren't always enough. In $1 + \frac{1}{2} + \frac{1}{3} + \frac{1}{4} + \frac{1}{5} + \dots$ they get smaller and smaller as well, and still the sum grows past every limit, only incredibly slowly. That one isn't geometric, so our formula has nothing to say about it.

## Your turn

**What's 1 + 1/3 + 1/9 + 1/27 + …?** 1.5. The ratio is 1/3, so 1 divided by 2/3.

**For which ratios does an infinite geometric sum have a value?** For those between −1 and 1, without the ends. Otherwise the terms don't die away.

**What's 5 + 10 + 20 + 40 + …?** It has no value. It grows beyond every limit, because the ratio is 2.

**Does 0.999… equal 1?** Yes. It's 9/10 + 9/100 + …, and that sum is exactly 1.

**What does r^n do for r = 0.9 when n gets very large?** It goes toward zero. It takes longer than with 0.5, but it gets there.

## What to take away

If each term is the one before times r, with r between −1 and 1, then the infinite sum is the first term divided by 1 − r. Repeating decimals are sums of this kind. If r isn't in that range, there's no sum.
