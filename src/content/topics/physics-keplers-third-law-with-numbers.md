---
title: "Kepler's Third Law with Numbers"
level: 3
subject: physics
unit: "C"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "If you know how long a planet takes to go around, you know how far away it is. One short formula measures the solar system, weighs planets and finds worlds around other stars."
---
In 1781 William Herschel, a musician with a homemade telescope, saw a small green disk that moved slowly among the stars. It was a new planet, Uranus. Within a few months people knew how long its year was, 84 of ours, and from that alone they worked out how far away it was, without going there or stretching a tape measure. How do you turn years into kilometers?

## What does the law say?

For all the bodies that go around the **same** center, the square of the period divided by the cube of the average distance gives the same number:

$$
\frac{T_1^2}{a_1^3} = \frac{T_2^2}{a_2^3}
$$

$T$ is the **period**, the time for one turn. $a$ is the average distance to the center, half the long axis of the ellipse. For orbits that are nearly circles, it's simply the radius.

## Which units make it easy?

If you measure the periods in **years** and the distances in **astronomical units**, AU, the Earth has $T = 1$ and $a = 1$. Then the constant for the Sun is 1, and the law becomes

$$
T^2 = a^3
$$

One AU is the average distance from the Earth to the Sun, 150 million km.

Look how well it works with real planets:

| Planet | $a$ (AU) | $T$ (years) | $T^2$ | $a^3$ |
| --- | --- | --- | --- | --- |
| Mercury | 0.387 | 0.241 | 0.058 | 0.058 |
| Venus | 0.723 | 0.615 | 0.378 | 0.378 |
| Earth | 1 | 1 | 1 | 1 |
| Mars | 1.524 | 1.881 | 3.54 | 3.54 |
| Jupiter | 5.20 | 11.86 | 141 | 141 |

Kepler found this after trying for seventeen years. He wrote that he felt as if he were dreaming.

![A graph of the period in years against the distance in astronomical units, with Mercury, Venus, Earth, Mars and the asteroid Ceres on a curve that bends upward.](/figures/keplergraph.svg)

## How do you find a distance?

**Example 1.** Uranus takes 84.0 years. How far is it from the Sun?

1. $a^3 = T^2 = 84.0^2 = 7{,}056$.
2. $a = \sqrt[3]{7{,}056} = 19.2$ AU.
3. In kilometers: $19.2 \times 150 = 2{,}880$ million km.

On your calculator use the cube root key, or raise to the power $\frac{1}{3}$ with parentheses: `7056^(1/3)`.

## And a period?

**Example 2.** An asteroid is at an average of 4.00 AU from the Sun. How long is its year?

$T^2 = 4.00^3 = 64$, so $T = \sqrt{64} = 8.00$ years.

It's four times as far away as we are, and it needs eight times as long. Its path is only four times as long, so it must also move at **half** our speed. Far planets are slow.

## Does it work for moons?

Yes, but with a different constant, because the center is another body. Compare moons of the **same** planet.

**Example 3.** Io is 422,000 km from Jupiter and takes 1.77 days. Europa is 671,000 km away. What is its period?

Use the ratio. That way you need no constant at all.

1. $\frac{T_E^2}{T_I^2} = \left(\frac{a_E}{a_I}\right)^3 = \left(\frac{671}{422}\right)^3 = 1.59^3 = 4.02$.
2. $\frac{T_E}{T_I} = \sqrt{4.02} = 2.005$.
3. $T_E = 1.77 \times 2.005 = 3.55$ days.

Exactly right. Notice that Europa takes twice as long as Io. That isn't by chance. The two moons have been pulling at each other for so long that they've fallen into step.

## Where does it come from?

For a circle, you can see it with what you already know. Gravity supplies the centripetal force:

$$
G\,\frac{M\,m}{r^2} = m\,\frac{v^2}{r} \qquad \text{with} \qquad v = \frac{2\pi r}{T}
$$

Put the second into the first, cancel $m$ and tidy up:

$$
\frac{T^2}{r^3} = \frac{4\pi^2}{G\,M}
$$

There's the constant. It contains only the mass $M$ of the **center**. The mass of the planet has gone. A stone at the distance of Jupiter would take the same 11.86 years.

And this turns the law into a **balance**. If you know $T$ and $r$ for any moon, you can weigh what it goes around. With Io, $T = 1.53 \times 10^5$ s and $r = 4.22 \times 10^8$ m:

$$
M = \frac{4\pi^2 r^3}{G\,T^2} = \frac{39.5 \times 7.52 \times 10^{25}}{6.67 \times 10^{-11} \times 2.34 \times 10^{10}} = 1.9 \times 10^{27} \text{ kg}
$$

Jupiter has the mass of more than 300 Earths. Nobody has ever put it on a scale.

## What do people use it for today?

To find planets around other stars. Every time such a planet passes in front of its star, the light dims a little. The time between two dips is its period, and from that comes its distance to the star. So we know whether it's too hot, too cold or just right for liquid water, on a world that nobody has ever seen.

## Your turn

**What does Kepler's third law compare?** The square of the period with the cube of the average distance, for bodies that go around the same center.

**In which units is $T^2 = a^3$ for the planets?** With $T$ in years and $a$ in astronomical units.

**A planet is at 9 AU. What is its period?** $T = \sqrt{9^3} = 27$ years.

**May you use the constant of the Sun for the moons of Jupiter?** No. The constant depends on the mass of the body at the center.

**Does a heavier planet at the same distance take longer?** No. The mass of the planet doesn't appear in the law.

## What to take away

For bodies around the same center, $T^2/a^3$ is always the same. With years and AU, around the Sun, $T^2 = a^3$. To compare two bodies, use the ratio. The constant is $4\pi^2/(G M)$, so one moon is enough to weigh its planet.
