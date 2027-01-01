---
title: "The Microscope and the Telescope"
level: 5
subject: physics
unit: "G"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Two lenses in a tube opened up the very small and the very far. See how each forms its image and calculate how much it magnifies."
---
In 1609 a mathematician in Padua heard about a toy from the Netherlands that brought distant things closer. He built a better one and pointed it at Jupiter. There were small points of light beside it, and on the next night they had moved. They went around Jupiter, not around the Earth. Half a century later, another curious man put a drop of water under a tiny lens and saw it full of animals. Each found a world with some pieces of polished glass.

## What does it mean to magnify?

What matters to your eye isn't the size of a thing, but the **angle** it takes up. The Moon and a coin at arm's length look alike. So for an instrument we define the **angular magnification**

$$
M = \frac{\alpha'}{\alpha}
$$

$\alpha'$ is the angle with the instrument and $\alpha$ without it. For small objects, you compare with the best that the naked eye can do: holding it at 25 cm.

**A magnifying glass** lets you put the object at its focus, closer than 25 cm. $\alpha = \frac{y}{25}$ and $\alpha' = \frac{y}{f'}$:

$$
M = \frac{25 \text{ cm}}{f'}
$$

With $f' = 5$ cm, 5 times. To reach 100 you would need a lens of 2.5 mm, almost a drop. You need another idea: magnify twice.

## How does a microscope work?

![Two lenses in a tube. The object is just beyond the focus of the objective, which forms a large inverted real image at the focus of the eyepiece. Parallel rays leave the eyepiece.](/figures/microscope.svg)

1. The **objective**, with a very short focal length, has the object just beyond its focus. It forms a real, inverted, enlarged image inside the tube.
2. The **eyepiece** works as a magnifying glass on that image.

The magnifications are **multiplied**. The first is $m_1 = -\frac{L}{f'_1}$, where $L$ is the **tube length**, the distance between the inner foci, often 16 cm:

$$
M = -\frac{L}{f'_1} \cdot \frac{25 \text{ cm}}{f'_2}
$$

**Problem 1.** An objective has $f'_1 = 4$ mm, an eyepiece $f'_2 = 2.5$ cm, and $L = 16$ cm. $m_1 = -40$, $M_2 = 10$. $M = -400$. That is what "40×" and "10×" mean, engraved on the lenses. A cell of 20 μm looks as large as something of 8 mm at 25 cm.

**Problem 2.** Where is the object? The first image is at $s'_1 = f'_1 + L = 16.4$ cm. $\frac{1}{s} = \frac{1}{16.4} - \frac{1}{0.4} = -2.44$: 4.1 mm from the lens. Only 0.1 mm beyond the focus. Now you understand the fine focusing wheel.

## And a telescope?

The object is at infinity. The **objective**, with a **long** focal length, forms a small real image at its focus. The **eyepiece** looks at it as a magnifying glass. The two foci coincide, so the tube measures $f'_1 + f'_2$.

![Parallel rays enter a large objective with a long focal length, meet at the common focus and leave a small eyepiece parallel, at a larger angle.](/figures/telescope.svg)

If the image has a height $y$, $\alpha = \frac{y}{f'_1}$ and $\alpha' = \frac{y}{f'_2}$:

$$
M = -\frac{f'_1}{f'_2}
$$

**Problem 3.** An objective of 1,200 mm and an eyepiece of 10 mm: $M = -120$, with a tube of 121 cm. The Moon, 0.5° wide, would take up 60°. With an eyepiece of 25 mm, 48 times. You change the magnification by changing the eyepiece.

**Galileo's telescope** has a **diverging** eyepiece, placed before the focus. The image is upright and the tube shorter, $f'_1 - \lvert f'_2\rvert$. Opera glasses still use it. With $f'_1 = 98$ cm and $f'_2 = -5$ cm, $M = +20$, the best that Galileo had when he found the moons of Jupiter.

### Why are large telescopes made with mirrors?

- A mirror has no color errors, because reflection doesn't depend on the wavelength.
- It can be held from behind. A large lens is held only by its edge, and it sags.
- Only one surface has to be polished.

**The diameter matters more than the magnification.** It decides how much light enters, proportional to $D^2$, and also the smallest detail. Light spreads as it passes through an opening, by about

$$
\theta_{\min} = 1.22\frac{\lambda}{D}
$$

**Problem 4.** The mirror of the Gran Telescopio Canarias measures 10.4 m. Compared with a pupil of 7 mm it collects $\left(\frac{10.4}{0.007}\right)^2 = 2.2$ million times more light. With $\lambda = 550$ nm, $\theta_{\min} = 6.5 \times 10^{-8}$ rad, a coin 2.5 cm wide seen from almost 400 km. The air blurs the image before that. For this reason telescopes are put on mountains or in space.

**And the limit of the microscope?** It can't separate details smaller than about half a wavelength, 200 nm, however much it magnifies. That is enough for bacteria but not for most viruses. For those you need waves with a shorter $\lambda$: electrons.

## Your turn

**What does the angular magnification of an instrument compare?** The angle under which you see the object with the instrument and without it.

**How is the total magnification of a microscope found?** By multiplying that of the objective by that of the eyepiece.

**What are the focal lengths of the objective like in a microscope and in a telescope?** Very short in a microscope, and long in a telescope.

**How can you increase the magnification of a telescope without changing its objective?** With an eyepiece of a shorter focal length, since the magnification is $\frac{f'_1}{f'_2}$.

**Why is the diameter of a telescope more important than its magnification?** A wider opening collects more light and separates finer details. Without those, magnifying only enlarges a blur.

## What to take away

Both instruments have an objective that forms a real image and an eyepiece that looks at it as a magnifying glass. In a microscope the objective has a tiny focal length and $M = -\frac{L}{f'_1}\cdot\frac{25}{f'_2}$. In a telescope it has a long one and $M = -\frac{f'_1}{f'_2}$, with a tube of $f'_1 + f'_2$. The diameter decides the light and the detail, and the wavelength sets the final limit.
