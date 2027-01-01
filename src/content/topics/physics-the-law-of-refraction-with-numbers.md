---
title: "The Law of Refraction with Numbers"
level: 3
subject: physics
unit: "G"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Light bends when it enters water or glass, and always by the same rule. Learn Snell's law, find out why pools look shallow, and trap light inside a thread of glass."
---
A heron stands motionless in the shallows. It sees a fish and strikes, and it doesn't aim at the spot where it sees the fish. If it did, it would starve. The fish isn't where it seems to be. Young herons miss a lot until they've learned it. They've never heard of Snell's law, but they use it every day before breakfast.

## Why does light bend?

Light travels at 300,000 km/s in empty space. In a transparent material it's **slower**. We describe each material by its **index of refraction**, which tells you how many times slower:

$$
n = \frac{c}{v}
$$

| Material | $n$ |
| --- | --- |
| vacuum, air | 1.00 |
| ice | 1.31 |
| water | 1.33 |
| ordinary glass | 1.50 |
| diamond | 2.42 |

In water, light goes at $\frac{3.00 \times 10^8}{1.33} = 2.26 \times 10^8$ m/s.

Now imagine a marching band that walks from the street onto sand, at a slant. The ones who reach the sand first slow down first, while the others are still marching fast. So the whole row **turns**. Light does the same. If it comes in straight, all of it slows down together, and it doesn't turn at all.

## What is the law?

All angles are measured from the **normal**, the line at right angles to the surface. Never measure from the surface itself.

$$
n_1\,\sin\theta_1 = n_2\,\sin\theta_2
$$

Two things are worth remembering:

- Into a material with **greater** $n$ (slower), it bends **toward** the normal.
- Into one with **smaller** $n$ (faster), it bends **away** from it.

![A ray of light comes from the air and enters water. The dashed normal stands on the surface. The angle in the air is 50 degrees and the angle in the water is 35 degrees.](/figures/snell.svg)

**Example 1.** A ray in air hits the water at 50° from the normal. What angle does it have in the water?

1. $1.00 \times \sin 50° = 1.33 \times \sin\theta_2$.
2. $\sin\theta_2 = \frac{0.766}{1.33} = 0.576$.
3. $\theta_2 = 35°$.

On your calculator the last step is the key $\sin^{-1}$. Check that it's in degrees.

**Example 2.** A ray goes from air into an unknown glass. It comes in at 40° and continues at 24°. What is the index of the glass, and how fast is light in it?

$n = \frac{\sin 40°}{\sin 24°} = 1.58$, and $v = \frac{3.00 \times 10^8}{1.58} = 1.9 \times 10^8$ m/s. A jeweler does this to tell a diamond from a piece of glass.

## Why does a pool look shallow?

Light from the bottom bends away from the normal when it comes out. Your eye doesn't know that. It follows the ray back in a straight line, and so it sees the bottom higher up than it is. Looking straight down, the pool seems to have only $\frac{1}{1.33} = \frac{3}{4}$ of its depth. Two meters look like one and a half. More than one person has jumped in and been surprised.

That's the heron's problem as well. The fish is deeper than it looks, so it has to strike below it.

## Can light be trapped?

When light goes from water to air, it bends **away** from the normal. Make the angle larger and larger. At some point the ray that comes out runs along the surface, at 90°. That's the **critical angle**:

$$
\sin\theta_c = \frac{n_2}{n_1}
$$

Beyond that angle, no light gets out at all. The surface becomes a perfect mirror. This is **total internal reflection**.

**Example 3.** For water and air: $\sin\theta_c = \frac{1}{1.33} = 0.752$, so $\theta_c = 49°$. For glass it's 42°, and for diamond only 24°.

So in a diamond, light bounces around many times before it finds a way out, and then it leaves in a flash. That's where the sparkle comes from, together with the cut.

And it's how the internet works. An **optical fiber** is a thread of glass as thin as a hair. Light goes in at one end and hits the wall at such a flat angle that it can't get out. It bounces along, around bends and under oceans, and arrives almost undiminished. What you're reading right now very likely traveled that way.

## Why does a prism make colors?

The index is slightly different for each color. In glass, violet has about 1.53 and red 1.51. So violet bends a bit more, and the colors fan out. Raindrops do the same, and there's your rainbow.

## Your turn

**What does an index of 1.5 mean?** That light is 1.5 times slower in that material than in a vacuum.

**From which line do you measure the angles?** From the normal, at right angles to the surface.

**Light goes from glass into air. Which way does it bend?** Away from the normal, because it gets faster.

**When does total internal reflection happen?** When light comes from the slower material and hits the surface at more than the critical angle.

**Does a ray that enters straight along the normal bend?** No. It only slows down.

## What to take away

Light slows down in a material: $n = c/v$. At the border it bends by Snell's law, $n_1\sin\theta_1 = n_2\sin\theta_2$, with the angles from the normal: toward it when it slows down, and away from it when it speeds up. Beyond the critical angle, $\sin\theta_c = n_2/n_1$, it can't get out.
