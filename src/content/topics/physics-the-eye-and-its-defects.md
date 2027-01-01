---
title: "The Eye and Its Defects"
level: 5
subject: physics
unit: "G"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Your eye is a camera that focuses by changing the shape of its lens. Find out what goes wrong in each defect and calculate the glasses that fix it."
---
Look at your finger near your face and then at the horizon. You did nothing, and yet both were sharp. In a fraction of a second, a muscle that you have never noticed changed the shape of a lens inside your eye. When that system falls a millimeter short, the world is blurred, and two thin pieces of plastic in a frame put it right.

## How does the eye work?

Light enters through the **cornea**, the clear front, which does about two thirds of the bending. The **iris** controls how much passes through the **pupil**, from 2 to 8 mm wide. The **lens** of the eye finishes the focusing, and a real, **inverted**, small image forms on the **retina**. The brain turns it the right way up.

![A section of the eye with the cornea, iris, pupil, lens, retina and optic nerve labeled, and rays that meet on the retina.](/figures/eye.svg)

The distance from the lens to the retina is fixed, about 2.2 cm in a real eye with its internal liquids. In our simple model with a single thin lens in air, we take $s' = 1.7$ cm. Since $s'$ can't change, $f'$ has to. That is **accommodation**: the ciliary muscle makes the lens rounder to see near things.

**Problem 1.** What is the power of the model eye when it looks (a) at the horizon, (b) at 25 cm?

(a) $P = \frac{1}{0.017} = 58.8$ D. (b) $P = \frac{1}{0.017} + \frac{1}{0.25} = 62.8$ D. The accommodation is 4 D.

Two points limit your sight:

- **Far point:** the farthest that you see sharply without effort. In a normal eye, infinity.
- **Near point:** the closest. By convention, 25 cm. At 10 years of age it is about 7 cm, and at 60, about 1 m.

$$
A = \frac{1}{d_{\text{near}}} - \frac{1}{d_{\text{far}}}
$$

## What is myopia?

The eye bends too much, or it is too long. The light from far away meets **in front of** the retina. You see well up close, but your far point is at a finite distance.

**Correction:** a **diverging** lens. It must take an object at infinity and put its virtual image at the far point, where the eye can see it. $s = -\infty$ and $s' = -d_{\text{far}}$:

$$
P = -\frac{1}{d_{\text{far}}}
$$

**Problem 2.** Someone doesn't see clearly beyond 40 cm. $P = -\frac{1}{0.4} = -2.5$ D. If their near point is 12 cm, where is it with the glasses? $s' = -12$ cm: $\frac{1}{s} = \frac{1}{s'} - P = -8.33 + 2.5 = -5.83$: 17 cm.

## What is hyperopia?

The opposite: the eye bends too little, or it is too short. The light from near objects would meet **behind** the retina. Far away they see by accommodating, but up close it isn't enough.

**Correction:** a **converging** lens. An object at 25 cm must have its virtual image at the person's near point. $s = -0.25$, $s' = -d_{\text{near}}$:

$$
P = \frac{1}{0.25} - \frac{1}{d_{\text{near}}}
$$

**Problem 3.** A near point of 80 cm: $P = 4 - 1.25 = +2.75$ D.

**Presbyopia** isn't a defect of shape. With the years the lens of the eye gets stiffer and stops accommodating. It reaches everyone, from about 45. The arms get too short to read. It is corrected like hyperopia, but only for reading.

**Astigmatism:** the cornea is curved more in one direction than in the other, like the side of a football. Some lines are sharp and others blurred. It is corrected with **cylindrical** lenses, which bend the light only in one direction.

| Defect | Image | Lens | Sign |
| --- | --- | --- | --- |
| myopia | in front of the retina | diverging | − |
| hyperopia | behind | converging | + |
| presbyopia | behind, only for near objects | converging | + |
| astigmatism | different in each direction | cylindrical | + or − |

A **cataract** is something else. The lens becomes cloudy. No glasses help, but surgery that takes about twenty minutes replaces it with an artificial one.

**Problem 4. Which glasses are they?** You find some glasses. You hold them away from a page and the letters look **smaller**: diverging, so the owner is nearsighted. If they look **larger**, converging. With a converging one you could light a fire in the sun, and with the other you couldn't.

**Problem 5. Both.** A 55-year-old nearsighted person has a far point at 2 m and a near point at 50 cm. Far: $P = -0.5$ D. Reading at 25 cm without other glasses: $P = 4 - 2 = +2$ D. So they need two pairs, or lenses whose power changes from top to bottom. Range of accommodation: $2 - 0.5 = 1.5$ D.

## Your turn

**How does the eye focus on objects at different distances?** It changes the shape of its lens. The ciliary muscle makes it rounder, and more powerful, for near objects.

**Where does a nearsighted eye form the image of a distant object?** In front of the retina, because it bends the light too much or the eye is too long.

**What do the glasses for myopia do with distant objects?** They form a virtual image of them at the far point of the eye, where it can see clearly.

**Why do people need reading glasses from middle age?** The lens of the eye becomes stiffer and can't get round enough to focus on near objects.

**What kind of lens corrects astigmatism?** A cylindrical one, which bends the light in a single direction to balance the uneven curve of the cornea.

## What to take away

In the eye, the cornea and the lens form a real inverted image on the retina, and the lens changes its power to focus. A nearsighted eye has a far point that is too close, and needs a diverging lens with $P = -1/d_{\text{far}}$. A farsighted or aging eye has a near point that is too far, and needs a converging lens with $P = 4 - 1/d_{\text{near}}$. In both cases, the lens puts a virtual image where that eye can see.
