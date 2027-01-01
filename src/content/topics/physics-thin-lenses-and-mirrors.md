---
title: "Thin Lenses and Mirrors"
level: 5
subject: physics
unit: "G"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Where is the image, how large is it, and is it upside down? Two formulas and three rays answer for any lens and any curved mirror."
---
Hold a spoon in front of your face. In its hollow side you are upside down. Turn it over and you are upright, small, with a huge nose. Move a magnifying glass away from a page and the letters grow, blur and suddenly appear inverted. It all looks capricious. And yet a single equation, the same for lenses and mirrors, predicts every case.

## Which signs do we use?

Light travels from left to right. Put the origin at the lens or the mirror. Distances to the **right** and heights **upward** are positive, as on ordinary axes. $s$ is the position of the object and $s'$ that of the image. An object on the left has a **negative** $s$.

Some books use other signs. The formulas change their looks, but not their results. Choose one system and stay with it.

## How does a lens work?

$$
\frac{1}{s'} - \frac{1}{s} = \frac{1}{f'} \qquad m = \frac{y'}{y} = \frac{s'}{s}
$$

$f'$ is the **focal length**: positive for a **converging** lens, thicker in the middle, and negative for a **diverging** one. The **power** is $P = \frac{1}{f'}$, in **diopters** (1 D = 1 m⁻¹).

How do you read the answer?

- $s' > 0$: the light really arrives there. A **real** image, which you can catch on a screen.
- $s' < 0$: **virtual**. The rays only seem to come from there.
- $m > 0$ upright, $m < 0$ inverted. $\lvert m\rvert > 1$ larger.

**Three rays** to draw it: the one parallel to the axis leaves through the focus $F'$, the one through the center goes straight on, and the one that passes through $F$ leaves parallel.

![A converging lens with an object beyond twice the focal length. Three rays leave the top of the object, cross the lens and meet at a smaller inverted image on the other side.](/figures/lens-rays.svg)

**Problem 1.** A converging lens has $f' = 20$ cm. Find the image of an object 4 cm tall placed at (a) 60 cm, (b) 30 cm, (c) 10 cm.

(a) $\frac{1}{s'} = \frac{1}{20} - \frac{1}{60} = \frac{1}{30}$: $s' = 30$ cm, $m = \frac{30}{-60} = -0.5$. Real, inverted, 2 cm. A camera.

(b) $\frac{1}{s'} = \frac{1}{20} - \frac{1}{30}$: $s' = 60$ cm, $m = -2$. Real, inverted, 8 cm. A projector.

(c) $\frac{1}{s'} = \frac{1}{20} - \frac{1}{10} = -\frac{1}{20}$: $s' = -20$ cm, $m = 2$. Virtual, upright, 8 cm. A magnifying glass.

The border is the focus. An object at $F$ sends its image to infinity.

**Problem 2.** A diverging lens with $f' = -30$ cm, and an object at 60 cm: $\frac{1}{s'} = -\frac{1}{30} - \frac{1}{60} = -\frac{1}{20}$. $s' = -20$ cm, $m = \frac{1}{3}$. With a real object, a diverging lens **always** gives a virtual, upright, smaller image.

### What decides the focal length?

The index and the two curved faces. **The lensmaker's equation:**

$$
\frac{1}{f'} = (n - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)
$$

$R$ is positive if the center of the face is on the right. For a lens curved outward on both sides with 25 cm each and $n = 1.5$: $\frac{1}{f'} = 0.5\left(\frac{1}{25} + \frac{1}{25}\right)$, $f' = 25$ cm.

## And a curved mirror?

$$
\frac{1}{s'} + \frac{1}{s} = \frac{1}{f} = \frac{2}{R} \qquad m = -\frac{s'}{s}
$$

The focus is halfway to the center: $f = \frac{R}{2}$. A **concave** mirror, hollow like the inside of a spoon, has its center on the left, so $f < 0$. A **convex** one has $f > 0$. The light goes back, so real images are now on the **left**, with $s' < 0$.

**Problem 3.** A concave mirror has a radius of 40 cm. Find the image of an object at (a) 60 cm, (b) 10 cm.

$f = -20$ cm. (a) $\frac{1}{s'} = -\frac{1}{20} + \frac{1}{60} = -\frac{1}{30}$: $s' = -30$ cm, real, $m = -\frac{-30}{-60} = -0.5$, inverted.

(b) $\frac{1}{s'} = -\frac{1}{20} + \frac{1}{10} = \frac{1}{20}$: $s' = +20$ cm, virtual, behind the mirror, $m = 2$. A makeup mirror.

**Problem 4.** The outer mirror of a car is convex with $R = 1.2$ m. A truck is 12 m behind. $\frac{1}{s'} = \frac{1}{0.6} + \frac{1}{12} = 1.75$: $s' = 0.571$ m, $m = 0.048$. The image is small, and so the truck looks farther than it is. In return you see a wider road.

**Problem 5. Work backward.** You want to project a slide 30 times larger on a screen 6.2 m from it. What lens do you need? The image is real, so $m = -30$ and $s' = -30s$. Also $s' - s = 6.2$: $-31s = 6.2$, $s = -0.2$ m, $s' = 6$ m. $\frac{1}{f'} = \frac{1}{6} + 5$: $f' = 19.4$ cm.

## Your turn

**How do you know from the equation of a lens whether the image is real?** If $s'$ is positive, it lies on the right, where the light goes, and it can be caught on a screen.

**What does a negative magnification tell you?** That the image is upside down compared with the object.

**Where must you put an object for a converging lens to act as a magnifying glass?** Between the lens and its focus. Then the image is virtual, upright and larger.

**What image does a convex mirror give of a real object?** Always virtual, upright and smaller, behind the mirror.

**Where is the focus of a spherical mirror?** Halfway between the mirror and its center: $f = \frac{R}{2}$.

## What to take away

With the origin at the lens and distances to the right positive, $\frac{1}{s'} - \frac{1}{s} = \frac{1}{f'}$ and $m = \frac{s'}{s}$. For a mirror, $\frac{1}{s'} + \frac{1}{s} = \frac{2}{R}$ and $m = -\frac{s'}{s}$. Converging lenses have $f' > 0$ and concave mirrors $f < 0$. The sign of $s'$ says whether the image is real, and that of $m$ whether it is upright. Always draw at least two rays to check the result.
