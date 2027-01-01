---
title: "The Equation of a Line Through Two Points"
level: 2
subject: maths
unit: "H"
order: 7
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Two points fix a line. Find its equation from two points, or from one point and the slope, and check it in one step."
---
A detective finds two footprints of a car on a camera: at 3 km from the city at 10:02, and at 11 km at 10:08. If it drove steadily, she knows everything now: where it was at 10:00, when it'll be at the lake, and when it left. Two points are enough to know a whole line, forward and backward.

## First the slope, then b

**Example 1.** The line through $(2, 3)$ and $(6, 11)$.

1. **Slope:** $m = \frac{11 - 3}{6 - 2} = 2$. So $y = 2x + b$.
2. **Put in one point** to find $b$: $3 = 2 \cdot 2 + b$, so $b = -1$.
3. **Check with the other one:** $2 \cdot 6 - 1 = 11$. Right.

$$
y = 2x - 1
$$

Which point you put in doesn't matter, so take the one with the friendlier numbers. And use the **other** one for the check. If you check with the same one, you won't find a wrong slope.

![Two points, (2, 3) and (6, 11), on a grid with a slope triangle of 4 across and 8 up between them. The line continues down to minus 1 on the y axis.](/figures/twopointline.svg)

## Point and slope

If you know one point $(x_0, y_0)$ and the slope, there's an even shorter way. Starting from the point, you go $x - x_0$ across, and so you climb $m$ times that:

$$
y - y_0 = m(x - x_0)
$$

This is the **point-slope form**. You can write it down without calculating anything.

**Example 2.** Slope $-\frac{3}{4}$ through $(8, 1)$: $y - 1 = -\frac{3}{4}(x - 8)$. Multiply it out if you like: $y = -\frac{3}{4}x + 7$.

**Example 3.** Through $(-2, 5)$ and $(4, 2)$: $m = \frac{2 - 5}{4 - (-2)} = -\frac{1}{2}$. So $y - 5 = -\frac{1}{2}(x + 2)$, and $y = -\frac{1}{2}x + 4$. Be careful with the negative: $x - (-2) = x + 2$.

## Special lines

**Example 4.** Through $(1, 4)$ and $(7, 4)$: $m = \frac{0}{6} = 0$. It's $y = 4$, a flat line.

**Example 5.** Through $(3, 1)$ and $(3, 9)$: $m = \frac{8}{0}$. You can't divide by zero. The line's vertical: $x = 3$. It isn't the graph of a function, so there's no $y = mx + b$ for it.

## Are three points on one line?

**Example 6.** $A(1, 2)$, $B(4, 8)$, $C(10, 21)$. From A to B: $\frac{6}{3} = 2$. From B to C: $\frac{13}{6} \approx 2.17$. Different slopes, so they **aren't** on one line, even if it looks like that in your drawing. Compare the slopes, and don't trust your eyes.

## Estimating: between and beyond

If you know two values and nothing in between, a straight line's the simplest guess.

**Example 7.** At 8:00 it was 9 °C, and at 12:00 it was 17 °C. What was it at 9:30? $m = \frac{8}{4} = 2$ degrees per hour. So $9 + 2 \cdot 1.5 = 12$ °C. That's called **interpolation**: you stay between what you know.

And at midnight? $17 + 2 \cdot 12 = 41$ °C. Obviously not. That's **extrapolation**: you leave the area that you know. It's fine for a short step, and it gets sillier with each step further on. If a baby doubles its weight in five months, that doesn't mean that it'll weigh as much as a ship when it starts school.

## The detective's car

**Example 8.** Let $t$ be the minutes after 10:00 and $d$ the kilometers from the city. $(2, 3)$ and $(8, 11)$: $m = \frac{8}{6} = \frac{4}{3}$ km per minute, which makes 80 km/h. $3 = \frac{4}{3} \cdot 2 + b$ gives $b = \frac{1}{3}$. So at 10:00 it was already 333 meters outside. When did it leave the city? $0 = \frac{4}{3}t + \frac{1}{3}$, $t = -\frac{1}{4}$. Fifteen seconds before ten. And the lake at kilometer 25? $\frac{4}{3}t = \frac{74}{3}$, $t = 18.5$: half past the 18th minute.

## Why does it work?

On a straight line, the slope's the same between **any** two of its points. That's what straight means. So if $(x, y)$ is any other point on the line through $(2, 3)$ with slope 2, then

$$
\frac{y - 3}{x - 2} = 2
$$

Multiply by $x - 2$, and there's the point-slope form again: $y - 3 = 2(x - 2)$. So you don't have to learn it by heart. It only says that the slope from the point that you know to every other point is always the same number.

**Example 9.** You can use that to find a missing coordinate. The point $(a, 9)$ should lie on the line through $(1, -3)$ and $(3, 1)$. Slope: $\frac{4}{2} = 2$. So $\frac{9 - (-3)}{a - 1} = 2$, which gives $a - 1 = 6$ and $a = 7$. You didn't even need the equation of the line.

## Your turn

**What do you work out first for a line through two points?** The slope: the change in y divided by the change in x.

**How do you find b?** Put one of the points into y = mx + b and solve for b.

**Which line goes through (0, 5) with the slope 3?** y = 3x + 5. The point's already the y-intercept.

**What's the line through (2, 7) and (2, −1)?** x = 2, a vertical line. The slope doesn't exist.

**How do you check whether three points are on a line?** Compare the slopes between them. They have to be the same.

## What to take away

Slope first, then put in one point to find b, then check with the other. Or write y − y₀ = m(x − x₀) straight away. Two points fix a line, but trust it only near the points that you know.
