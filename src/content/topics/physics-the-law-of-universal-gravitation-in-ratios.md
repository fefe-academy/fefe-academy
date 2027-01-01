---
title: "The Law of Universal Gravitation in Ratios"
level: 2
subject: physics
unit: "D"
order: 1
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "The same force holds the Moon up there and your shoes down here. Learn what happens to it when masses double or distances triple, without touching a calculator."
---
Newton had a strange thought. An apple falls from a low branch. It also falls from a high one, and from the top of a mountain. How high do you have to go before things stop falling? What if the answer is "never"? Then the Moon, up there, must be falling too.

## What does the law say?

Every body in the universe attracts every other one. The force is larger when the masses are larger, and it becomes weaker with distance:

$$
F = G\,\frac{m_1\,m_2}{r^2}
$$

- $m_1$ and $m_2$ are the masses.
- $r$ is the distance between their **centers**.
- $G = 6.67 \times 10^{-11}$ N·m²/kg² is a constant, the same everywhere.

The two forces are equal and opposite. The Earth pulls you down with some 600 N, and you pull the Earth up with the same 600 N. It doesn't notice, because its mass is enormous.

## How can you use it without big numbers?

Most questions only ask you to **compare**. Look at where each quantity sits in the formula.

| Change | What happens to the force |
| --- | --- |
| one mass doubles | it doubles |
| both masses double | it becomes four times as large |
| the distance doubles | it becomes $\frac{1}{4}$ |
| the distance triples | it becomes $\frac{1}{9}$ |
| the distance is halved | it becomes four times as large |

This is the **inverse-square law**. The square comes from geometry. Imagine paint from a spray can. At double the distance, the same paint covers a patch twice as wide **and** twice as high, which is four times the area. So each bit of wall gets a quarter.

![Light or paint leaves a point and spreads out. At distance one it covers one square, at distance two it covers four and at distance three it covers nine.](/figures/inversesquare.svg)

**Example.** Two asteroids attract each other with 900 N. What is the force if the distance becomes three times as large? And if, in addition, one of them loses half of its mass?

1. Three times the distance: $\frac{900}{3^2} = 100$ N.
2. Half of one mass: $\frac{100}{2} = 50$ N.

## Why doesn't your friend attract you?

They do. But $G$ is so small that you never notice. Two people of 60 kg, one meter apart:

$$
F = 6.67 \times 10^{-11} \times \frac{60 \times 60}{1^2} = 2.4 \times 10^{-7} \text{ N}
$$

That's less than the weight of an eyelash. For gravity to be felt, at least one of the bodies has to be as large as a planet or a moon.

## Where does g come from?

Your weight **is** this force, with the Earth as one of the bodies and $r$ as the distance from its center to your feet. Write it in both ways:

$$
m\,g = G\,\frac{M\,m}{R^2} \quad \Rightarrow \quad g = G\,\frac{M}{R^2}
$$

Your mass has canceled out. So $g$ belongs to the planet and is the same for everything on it. With $M = 5.97 \times 10^{24}$ kg and $R = 6.37 \times 10^6$ m, it gives 9.8 m/s², the number you've been using all along.

On other worlds both $M$ and $R$ change. The Moon has 81 times less mass than the Earth, which would make $g$ much weaker. But its radius is also 3.7 times smaller, which brings you closer to its center. Together: $\frac{9.8}{81} \times 3.7^2 = 1.7$ m/s², about one sixth.

## Why doesn't the Moon fall?

It does fall, all the time, but it also moves sideways at about 1 km/s. While it falls a little toward us, it moves along just enough to keep the same distance. Newton imagined a cannon on a high mountain. Fire gently, and the ball lands nearby. Fire harder, and it lands farther away. Fire hard enough, and the ground curves away as fast as the ball falls. It never lands. It has become a moon.

That is an **orbit**. The astronauts in a space station float for the same reason. Gravity up there is still about 90% as strong as down here. They float because they and their ship are falling together.

Newton put it all in one law: apples, moons and planets.

## Your turn

**What happens to the attraction if the distance becomes four times as large?** It becomes sixteen times weaker.

**From where to where do you measure $r$?** From the center of one body to the center of the other.

**Who pulls harder, the Earth on the Moon or the Moon on the Earth?** Neither. The two forces are equal and opposite.

**Why doesn't $g$ depend on your mass?** Your mass is in the force and also in the resistance to being accelerated, so it cancels out.

**Is there gravity in a space station?** Yes, almost as much as on the ground. Everything floats because it's falling together.

## What to take away

Any two masses attract each other with a force that is proportional to both and that weakens with the square of the distance between their centers. Double the distance and the force drops to a quarter. On a planet, $g = \frac{G\,M}{R^2}$ and it doesn't depend on your mass. To be in orbit is to fall without ever reaching the ground.
