---
title: "Center of Gravity and Stability"
level: 4
subject: physics
unit: "D"
order: 3
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Find the point where the whole weight seems to act, and predict whether an object will stand, lean or fall."
---
Stand with your back and heels against a wall and try to touch your toes. You will fall forward every time. Away from the wall you do it without thinking, because your hips move back. You weren't clumsy. You had broken a rule that every standing object must obey, from a chair to a skyscraper, and that your body follows automatically since you learned to walk.

## What is the center of gravity?

It is the point at which you can suppose that the **whole weight** of an object acts. If you hold the object at that point, it stays balanced in any position. When gravity is the same throughout the object, it coincides with the **center of mass**, the average position of the mass:

$$
x_{CM} = \frac{m_1x_1 + m_2x_2 + \dots}{m_1 + m_2 + \dots} \qquad y_{CM} = \frac{m_1y_1 + m_2y_2 + \dots}{m_1 + m_2 + \dots}
$$

It is an average in which the heavy parts count more.

**Problem 1.** Masses of 2, 3 and 5 kg are at (0, 0), (4, 0) and (4, 6), in meters. $x = \frac{0 + 12 + 20}{10} = 3.2$ m, $y = \frac{0 + 0 + 30}{10} = 3$ m.

### Where is it in common shapes?

- In a uniform object with symmetry, at its **center**: sphere, box, ring, disc.
- In a triangle, where its medians meet, at a third of the height from the base.
- In a cone, at a quarter of the height from the base.

It can lie **outside** the material. The center of a ring is in the hole.

## How do you find it in a complex shape?

Divide it into simple parts, and treat each as a point at its own center.

**Problem 2. An L.** A flat piece is made of a rectangle of 2 × 8 cm standing up, and one of 6 × 2 cm at its foot, on the right. If the material is uniform, use areas instead of masses.

| Part | Area (cm²) | $x$ (cm) | $y$ (cm) |
| --- | --- | --- | --- |
| vertical | 16 | 1 | 4 |
| horizontal | 12 | 5 | 1 |

$x = \frac{16 + 60}{28} = 2.71$ cm, $y = \frac{64 + 12}{28} = 2.71$ cm. That point isn't on the material.

**Problem 3. A hole.** From a disc with a radius of 12 cm, a circle of 6 cm is cut out, whose center is 6 cm to the right of the center. Where is the center of gravity? A hole counts as a **negative** area. The areas are in a ratio of 4 to 1:

$$
x = \frac{4 \times 0 - 1 \times 6}{4 - 1} = -2 \text{ cm}
$$

Two centimeters to the left.

**By experiment.** Hang the object from a point and draw the vertical line that passes through it. The center of gravity must lie on it, because otherwise the weight would make it turn. Hang it from another point and draw again. The two lines cross at the center of gravity.

## When does an object stay standing?

When the vertical line through its center of gravity falls **inside the base**, the area enclosed by its points of support. If it falls outside, the weight has a torque that tips it.

![A box on a slope at three angles. In the first the vertical line from the center of gravity falls inside the base. In the second it passes just through the corner. In the third it falls outside, and the box tips over.](/figures/stability.svg)

For an object with a base of width $b$ and its center at a height $h$, the greatest inclination is

$$
\tan\theta_{\max} = \frac{b/2}{h}
$$

A **wide base** and a **low center** make an object stable. That is why racing cars are flat, why a boxer spreads their feet and bends their knees, and why a ship carries its load at the bottom.

**Problem 4. The bus.** A bus is 2.5 m wide, with its center of gravity at 1.2 m when it is empty. With the upper deck full, it rises to 1.7 m. $\theta_1 = \tan^{-1}\frac{1.25}{1.2} = 46.2°$. $\theta_2 = \tan^{-1}\frac{1.25}{1.7} = 36.3°$.

**Problem 5. Slide or tip?** A box with a square base of 40 cm and a height of 1 m is on a slope whose angle grows slowly. $\mu_s = 0.5$. It slides at $\tan\theta = 0.5$ and tips at $\tan\theta = \frac{20}{50} = 0.4$. It tips first, at 21.8°.

## What kinds of equilibrium are there?

Move the object a little and look at its center of gravity.

| Equilibrium | The center of gravity… | Afterward | Example |
| --- | --- | --- | --- |
| stable | rises | it returns | a ball in a bowl, a hanging lamp |
| unstable | goes down | it moves away | a pencil on its tip |
| neutral | stays at the same height | it stays where you leave it | a ball on a table |

An object tends to put its center of gravity as low as it can. A toy that always stands up again has a weight at the bottom. When you tilt it, its center rises, and the weight brings it back.

A tightrope walker with a pole that bends downward lowers the common center of gravity. If it could be placed **below** the rope, the walker would hang like a lamp, in stable equilibrium.

## Your turn

**What is the center of gravity of an object?** The point where its whole weight can be supposed to act. If you support the object there, it stays balanced.

**How do you find the center of gravity of a flat shape with a string and a nail?** Hang it from two different points and draw the vertical line each time. The center is where the lines cross.

**When does a leaning object fall?** When the vertical line through its center of gravity falls outside its base of support.

**How do you treat a hole when you calculate a center of mass?** As a part with negative mass or negative area, placed at the center of the hole.

**Why does carrying the cargo at the bottom make a ship safer?** It lowers the center of gravity, so the ship can lean farther before it capsizes.

## What to take away

The center of gravity is the average position of the mass. Find it by symmetry, by dividing the object into simple parts, or by hanging it from two points, and count the holes as negative. An object stands as long as the vertical line through that point falls inside its base, so a wide base and a low center are safer. If its center rises when you tilt the object, the equilibrium is stable.
