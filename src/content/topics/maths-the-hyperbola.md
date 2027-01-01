---
title: "The Hyperbola"
level: 4
subject: maths
unit: "F"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Instead of the sum, the difference of two distances stays the same. Out comes a curve in two pieces that follows two straight lines to infinity."
---
A bang in the night. Two microphones, 3 km apart, have recorded it, and the second one heard it 4 seconds after the first. So where was it? You don't know when it happened, so you can't calculate a distance. But you know a **difference**: the second one's 1,372 m farther away. All the points with this difference lie on one curve. With a third microphone, there's a second curve, and where they cross, there's the answer. During the First World War, they found cannons like that, and later, ships found their way home.

## The definition

$$
\big||PF_1| - |PF_2|\big| = 2a
$$

![A hyperbola with its two branches, the foci at minus c and c, the vertices at minus a and a, and the two asymptotes crossing at the center.](/figures/hyperdef.svg)

- **Vertices** $(\pm a, 0)$, **foci** $(\pm c, 0)$, and now $c > a$.
- $b^2 = c^2 - a^2$, so $c^2 = a^2 + b^2$. In the ellipse, $a$ was the longest. Here, it's $c$.

$$
\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1
$$

**Example 1.** $\frac{x^2}{16} - \frac{y^2}{9} = 1$: $a = 4$, $b = 3$, $c = 5$. Foci $(\pm 5, 0)$. Check with $(5, 2.25)$: distances 2.25 and $\sqrt{100 + 5.0625} = 10.25$. Difference 8. Right.

**Example 2.** For $|x| < 4$, there's nothing: $\frac{y^2}{9} = \frac{x^2}{16} - 1 < 0$. That's why there are two separate pieces.

## The asymptotes

Solve for $y$: $y = \pm\frac ba\sqrt{x^2 - a^2}$. For a large $x$, the $a^2$ doesn't matter anymore, so

$$
y = \pm\frac bax
$$

**Example 3.** In Example 1, $y = \pm\frac 34x$. At $x = 40$: the curve has $\frac 34\sqrt{1584} = 29.85$, and the line 30. At $x = 400$: 299.985. The branches come closer and closer, and never touch them.

![The rectangle with the half sides a and b around the center. Its diagonals are the asymptotes, and the hyperbola touches the rectangle at the vertices.](/figures/hyperbox.svg)

To draw it: make a box from $-a$ to $a$ and from $-b$ to $b$. Its diagonals are the asymptotes. Then put in the vertices, and let the branches run along the lines. Also, half of the diagonal is $c$, so a circle around the center through the corners of the box gives you the foci.

**Example 4.** $\frac{y^2}{4} - \frac{x^2}{9} = 1$: here, $y^2$ is positive, so the branches open **upward and downward**. Vertices $(0, \pm 2)$, foci $(0, \pm\sqrt{13})$, asymptotes $y = \pm\frac 23x$. It's the sign that decides, not which number is bigger.

**Example 5.** $9x^2 - 4y^2 = 36$: $\frac{x^2}{4} - \frac{y^2}{9} = 1$: $a = 2$, $b = 3$, $c = \sqrt{13}$, asymptotes $y = \pm\frac 32x$.

## Eccentricity

$$
e = \frac ca > 1
$$

The larger it is, the more open the branches. Some comets come from outside and never return: their path's a hyperbola. 'Oumuamua, the first visitor from another star that anybody noticed, had $e = 1.20$ in 2017. 

**Example 6.** $a = 3$ and $e = \frac 53$: $c = 5$, $b = 4$: $\frac{x^2}{9} - \frac{y^2}{16} = 1$.

## Finding the equation

**Example 7.** Asymptotes $y = \pm 2x$, and it goes through $(3, 4)$. All hyperbolas with these asymptotes are $4x^2 - y^2 = k$. $36 - 16 = 20$: $\frac{x^2}{5} - \frac{y^2}{20} = 1$.

**Example 8.** The microphones: $2c = 3000$, $2a = 1372$: $a = 686$, $c = 1500$, $b = \sqrt{1500^2 - 686^2} = 1334$. $\frac{x^2}{686^2} - \frac{y^2}{1334^2} = 1$, and only the branch near the first microphone.

## The hyperbola you've known for years

**Example 9.** $y = \frac 1x$ is a hyperbola, too, only turned by 45°. Its asymptotes are the axes. With $u = \frac{x + y}{\sqrt 2}$ and $v = \frac{x - y}{\sqrt 2}$: $xy = \frac{u^2 - v^2}{2} = 1$, so $\frac{u^2}{2} - \frac{v^2}{2} = 1$. If $a = b$, the asymptotes are perpendicular, and it's called **equilateral**. Its eccentricity's always $\sqrt 2$.

**Example 10.** Foci of $y = \frac 1x$: $c = 2$ along the diagonal: $(\sqrt 2, \sqrt 2)$ and $(-\sqrt 2, -\sqrt 2)$. Check with $(1, 1)$: $|PF_1| = \sqrt 2(\sqrt 2 - 1) = 0.586$, $|PF_2| = 3.414$. Difference: $2.828 = 2\sqrt 2 = 2a$. 

**Example 11.** A line parallel to an asymptote meets the hyperbola only **once**, without being a tangent. $y = \frac 34x + 3$ and $\frac{x^2}{16} - \frac{y^2}{9} = 1$: $9x^2 - 16\left(\frac 34x + 3\right)^2 = 144$: $-72x - 144 = 144$: $x = -4$. The square's gone, so only one solution's left.

Compare the two sisters:

| | Ellipse | Hyperbola |
| --- | --- | --- |
| constant | sum | difference |
| sign in the equation | + | − |
| Pythagoras | $a^2 = b^2 + c^2$ | $c^2 = a^2 + b^2$ |
| eccentricity | less than 1 | more than 1 |
| asymptotes | none | $y = \pm\frac bax$ |

## Your turn

**What's constant for the points of a hyperbola?** The difference of the distances to the foci.

**How are $a$, $b$ and $c$ connected here?** $c^2 = a^2 + b^2$.

**What are the asymptotes of $\frac{x^2}{4} - \frac{y^2}{25} = 1$?** $y = \pm\frac 52x$.

**In which direction does $y^2 - x^2 = 1$ open?** Upward and downward.

**Can the eccentricity of a hyperbola be 0.9?** No. It's always more than 1.

## What to take away

For a hyperbola, the difference of the distances stays the same. Its equation has a minus, its asymptotes are y = ±(b/a)x, and c² = a² + b².
