---
title: "Braking and Catching Up: Accelerated Motion Problems"
level: 3
subject: physics
unit: "A"
order: 7
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Will the car stop before the dog? Will the police car catch the thief? Solve complete problems with reaction time, two bodies and several stages."
---
You are driving at 90 km/h and a deer steps onto the road 70 meters ahead. During the first second the car doesn't brake at all, because your brain hasn't given the order yet. In that second you travel 25 meters. Will the rest be enough? Problems like this have two or three stages, and each stage has its own equation. We will solve them one by one, on the board.

## How long does it take to stop a car?

The **stopping distance** has two parts.

- The **reaction distance**, at constant velocity: $d_r = v_0 \cdot t_r$.
- The **braking distance**, with constant deceleration until $v = 0$: $d_b = \dfrac{v_0^2}{2|a|}$.

$$
d = v_0 t_r + \frac{v_0^2}{2|a|}
$$

**Problem 1. The deer.** $v_0 = 25$ m/s, $t_r = 1$ s, and the car brakes at 7 m/s². Does it hit the deer?

$$
d = 25 \times 1 + \frac{25^2}{2 \times 7} = 25 + 44.6 = 69.6 \text{ m}
$$

It stops 40 cm away. At 100 km/h, with $v_0 = 27.8$ m/s, the distance would be $27.8 + 55.1 = 82.9$ m, and it would hit it.

At what speed? When the braking begins it is 42.2 m from the deer. $v^2 = 27.8^2 - 2 \times 7 \times 42.2 = 181$, so $v = 13.5$ m/s, almost 49 km/h. For only 10 km/h more at the start, the crash is at 49. That is the effect of the square.

### What happens if you double the speed?

The reaction distance doubles, and the braking distance becomes **four times** as long. On wet ground the deceleration drops to about half, and the braking distance doubles again.

## How do you solve a chase with acceleration?

Do it as with uniform motion. Write one position equation for each, with the same origin and the same clock, and set them equal. Now you get a quadratic equation.

**Problem 2. The light turns green.** A car starts from rest at 3 m/s² at the exact moment when a truck passes it at a constant 15 m/s. When and where does the car catch the truck? How fast is it going?

$$
x_{\text{car}} = \frac{1}{2} \times 3t^2 = 1.5t^2 \qquad x_{\text{truck}} = 15t
$$

$1.5t^2 = 15t$ gives $t = 0$, the first time that they are together, and $t = 10$ s. The place is 150 m from the light. The car's velocity is $v = 3 \times 10 = 30$ m/s, twice that of the truck.

It is always twice. The average velocity of the car must equal that of the truck, and starting from zero, the final velocity is double the average.

### When are they farthest apart?

While the truck goes faster than the car, the gap grows. When the car goes faster, it shrinks. The gap is largest when both have the **same velocity**: $3t = 15$, at $t = 5$ s. The gap is $15 \times 5 - 1.5 \times 25 = 37.5$ m.

![A position-time graph with a straight line for the truck and a parabola for the car. They touch at the origin, and cross again at 10 seconds and 150 meters. The widest gap, at 5 seconds, is marked.](/figures/catch-up.svg)

**Problem 3. The bus that leaves.** A passenger runs at 6 m/s to catch a bus. When they are 16 m from the door, the bus starts with an acceleration of 1 m/s². Do they catch it?

With the origin at the passenger: $x_p = 6t$ and $x_b = 16 + \frac{1}{2}t^2$. Set them equal:

$$
\frac{1}{2}t^2 - 6t + 16 = 0 \quad \Rightarrow \quad t^2 - 12t + 32 = 0 \quad \Rightarrow \quad t = 4 \text{ s or } t = 8 \text{ s}
$$

They reach the door at $t = 4$ s, after 24 m. The second solution is what would happen if they kept running without getting on. The bus would catch up with them again at 8 s.

If the distance were 20 m, the discriminant would be $144 - 160 < 0$. There would be no solution, and they would miss the bus. The largest distance that allows it is 18 m, which makes the discriminant zero.

A quadratic equation with **no** solution, **one** or **two** says something about the real world each time.

## How do you solve a motion with several stages?

Each stage has its own acceleration. The final velocity of one is the initial velocity of the next.

**Problem 4. The subway.** Two stations are 1,200 m apart. The train accelerates at 1 m/s² up to 20 m/s, continues at that speed and brakes at 1.25 m/s² until it stops. How long does the trip take?

| Stage | Time | Distance |
| --- | --- | --- |
| accelerates | $\frac{20}{1} = 20$ s | $\frac{20^2}{2} = 200$ m |
| constant | $\frac{840}{20} = 42$ s | $1{,}200 - 200 - 160 = 840$ m |
| brakes | $\frac{20}{1.25} = 16$ s | $\frac{20^2}{2.5} = 160$ m |

You need the third stage before the second. The total is 78 s. The $v$–$t$ graph is a trapezoid, and its area is $\frac{(78 + 42) \times 20}{2} = 1{,}200$ m. It is a good check.

## Your turn

**What are the two parts of the stopping distance?** The distance traveled during the reaction time, at constant velocity, and the distance traveled while the brakes act.

**Why is braking distance so sensitive to speed?** It depends on the square of the speed. With twice the speed, the car needs four times the distance.

**A body accelerates from rest and chases another at constant velocity. When is the gap between them largest?** At the instant when both have the same velocity. Before that the gap grows, and after that it shrinks.

**What does it mean if the quadratic equation of a chase has no real solutions?** The two bodies are never in the same place at the same time, so one never catches the other.

**In a motion with stages, what links one stage to the next?** The velocity and the position at the end of a stage are the initial ones of the next.

## What to take away

Divide each problem into stages with constant acceleration, and carry the velocity from one to the next. For a stop, add the reaction distance and the braking distance, which grows with the square of the speed. For a chase, set the positions equal and read what the solutions of the quadratic equation mean. The largest gap occurs when the velocities are equal.
