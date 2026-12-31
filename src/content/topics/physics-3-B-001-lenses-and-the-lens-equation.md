---
title: "Lenses and the Lens Equation"
level: 5
subject: physics
unit: "G"
order: 3
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "One equation, 1/f = 1/d_o + 1/d_i, decides where a lens puts the image and how big it is."
---
What do a magnifying glass, a camera and a pair of glasses have in
common? All three work with lenses, and one equation handles three very
different jobs.

That equation also tells you where the image is, whether it is real or
virtual, whether it is upright or inverted, and how much bigger than the
object it is.

This lesson is about that equation and what it means.

## What does a lens actually do?

**Before the equation, the mechanism. A lens works because it
changes the direction of light rays as they cross a curved boundary, and
it does it differently at the center than at the edge.**

**For a biconvex or plano-convex lens in a lower-index medium, a
collimated beam of light passing through the lens converges to a spot
(a focus) behind the lens. In this case, the lens is called a positive
or converging lens. For a thin lens in air, the distance from the lens
to the spot is the focal length of the lens.**

**For a biconcave or plano-concave lens the beam is diverged
(spread); the lens is thus called a negative or diverging lens.** The
beam, after passing through the lens, appears to emanate from a
particular point on the axis in front of the lens. **Its focal length
is negative with respect to the focal length of a converging lens.**

**That last point is the one that trips people up: the focal
length carries a sign.** A converging lens has $f > 0$; a diverging lens has
$f < 0$.

## What are the three rays?

**The equation comes from tracing three rays, and you only ever
need two of them plus the lens.**

**Any ray that enters parallel to the axis on one side of the lens
proceeds toward the focal point on the other side. Any ray that
arrives at the lens after passing through the focal point on the front
side comes out parallel to the axis on the other side. Any ray that
passes through the center of the lens will not change its direction.**

**The three of them meet at one place, and that place is the
image.** Draw them from the top of an object and you have the whole
construction.

## What is the lens equation?

By following the paths of these rays, the relationship between the
object distance $d_o$ and the image distance $d_i$ can be shown to be:

$$
\frac{1}{f} = \frac{1}{d_o} + \frac{1}{d_i}
$$

**The magnification is the ratio of image size to object size, and
it comes with a minus sign that encodes the inversion:**

$$
M = -\frac{d_i}{d_o}
$$

**Read the sign carefully.** If $d_i$ is positive the image is real,
formed on the far side of the lens, and the minus sign makes $M$
negative, so the image is inverted. If $d_i$ is negative the image is
virtual, on the same side as the object, $M$ is positive, and the image
is upright.

**That is the whole of the sign convention in one sentence.** Real
images are inverted, virtual images are upright, and the minus sign in
the magnification formula is the bookkeeping for it.

## Where does the focal length come from?

**The focal length is not a free choice. It is set by the shape of
the glass and the index of refraction of the glass.**

**The reciprocal of the focal length is the optical power of the lens.
If the focal length is in meters, this gives the optical power in
diopters (reciprocal meters).**

**The shape of the glass gives the focal length through the
lensmaker's equation. For a lens in air, $f$ is given by:**

$$
\frac{1}{f} = (n - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)
$$

**where $n$ is the refractive index of the lens material, $R_1$ is the
radius of curvature of the surface closer to the light source, and $R_2$
is the radius of curvature of the surface farther from the light
source.** **The sign convention is that $R_1$ is positive if the first
surface is convex and negative if it is concave, and the signs are
reversed for the back surface: $R_2$ is positive if the surface is
concave and negative if it is convex.**

**For a symmetric biconvex lens, the two radii have equal magnitude
and opposite signs, so the two terms add.**

## How do you work a lens equation example?

**A converging lens has a focal length of 0.200 m. An object is placed
0.300 m in front of it. Where is the image, and how big is it?**

**Step one, list what you know.** $f = +0.200$ m, $d_o = +0.300$ m.

**Step two, rearrange the lens equation for $d_i$:**

$$
\frac{1}{d_i} = \frac{1}{f} - \frac{1}{d_o}
$$

**Step three, substitute.**

$$
\frac{1}{d_i} = \frac{1}{0.200} - \frac{1}{0.300} = 5.00 - 3.33 = 1.67\ \text{m}^{-1}
$$

$$
d_i = 0.600\ \text{m}
$$

**Step four, the magnification.**

$$
M = -\frac{d_i}{d_o} = -\frac{0.600}{0.300} = -2.0
$$

**Read the answer.** The image is 0.600 m behind the lens, real, and
twice the size of the object, and the negative magnification means it is
inverted. **That is the arrangement in a projector, which holds a small
bright picture a little more than one focal length from the lens and
throws a large inverted image on the screen.** A camera works the other
way around: the object is far beyond $2f$, a small inverted image lands
on the sensor, and the camera turns it the right way up before you see
it.

**Note the special cases.** Put the object exactly at $f$ and the image
goes to infinity — that is the configuration of a searchlight. Put it at
$2f$ and the image comes back at $2f$, the same size and inverted — that
is how a photocopier makes a full-size copy.

**Cameras and telescopes rarely use one lens, and the same
arithmetic handles a stack of them.**

**The simplest case is where thin lenses are placed in contact. Then the
combined focal length $f$ of the lenses is given by
$\frac{1}{f} = \frac{1}{f_1} + \frac{1}{f_2}$. Since $\frac{1}{f}$ is
the power of a lens with focal length $f$, it can be seen that the
powers of thin lenses in contact are additive.**

**Two thin lenses separated in air by a distance $d$ give a
combined focal length of $\frac{1}{f} = \frac{1}{f_1} + \frac{1}{f_2} -
\frac{d}{f_1 f_2}$.**

**This is how a telephoto lens stays short.** A converging group at the
front is followed by a diverging group behind it, so $f_1$ is positive
and $f_2$ is negative. Together they have a focal length longer than the
lens itself, and a long focal length is what magnifies distant objects.

## Your turn

**A converging lens has $f = 0.50$ m and the object is at 1.5 m. Find
the image distance.** $1/d_i = 2.00 - 0.667 = 1.333$, so $d_i = 0.75$ m,
between $f$ and $2f$, and real and inverted.

**A diverging lens has $f = -0.40$ m and the object is at 0.80 m. Find
the image distance.** $1/d_i = -2.50 - 1.25 = -3.75$, so $d_i = -0.267$
m — negative, so virtual, on the same side as the object.

**Why is the image in a camera inverted?** Because the image is real,
and a real image formed by a single thin lens is inverted. The minus
sign in $M = -d_i/d_o$ records it.

**A diverging lens forms a virtual image at $-0.267$ m when the object
is at 0.80 m. What is the magnification?** $M = -(-0.267)/0.80 = +0.33$,
so the image is upright and one third the size of the object.

**A biconvex lens of index 1.50 has surfaces of radius 0.10 m each.
What is its focal length?** $1/f = 0.50 \times (10 + 10) = 10$, so
$f = 0.10$ m.

## What to take away

A lens changes the direction of light rays, and the amount it changes
them depends on the index of refraction of the glass and the curvature
of its surfaces, which is the lensmaker's equation. The Gaussian
thin-lens equation $\frac{1}{f} = \frac{1}{d_o} + \frac{1}{d_i}$ then
tells you where the image lands, and the magnification
$M = -d_i/d_o$ tells you how big and which way up it is. Positive focal
length means converging, negative means diverging, and the signs carry
the whole story.
