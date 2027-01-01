---
title: "Motion from Calculus: Derivatives and Integrals of Position"
level: 4
subject: physics
unit: "A"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Constant acceleration is a special case. With derivatives and integrals you can follow a sprinter, a braking ship or a rocket, whose acceleration changes at every instant."
---
In Berlin in 2009, a laser behind the starting blocks measured where Usain Bolt was during every moment of the fastest 100 meters ever run. He didn't run at constant speed, and he didn't run with constant acceleration either. At the start he gained speed wildly, then less and less, and in the last 20 meters he even lost a little. None of your equations of motion fits that race. And yet it can be described with one line of mathematics.

## From position to velocity to acceleration

The velocity at an instant is the slope of the position graph at that point, and the acceleration is the slope of the velocity graph. In the language of calculus, those slopes are **derivatives**:

$$
v = \frac{dx}{dt} \qquad\qquad a = \frac{dv}{dt} = \frac{d^2x}{dt^2}
$$

For most problems you need only one rule: the derivative of $t^n$ is $n\,t^{n-1}$.

**Example 1.** A drone's position is $x = 2t^3 - 9t^2 + 12t$, with $x$ in meters and $t$ in seconds. When is it at rest, and what's its acceleration then?

$$
v = 6t^2 - 18t + 12 \qquad a = 12t - 18
$$

At rest means $v = 0$: $t^2 - 3t + 2 = 0$, so $t = 1$ s and $t = 2$ s. At those instants $a = -6$ m/s² and $a = +6$ m/s². It stops twice, and both times it turns around. At rest doesn't mean that the acceleration is zero.

Between those two instants it flies backward. In the first two seconds it goes from 0 to $x(1) = 5$ m and back to $x(2) = 4$ m. So the displacement is 4 m, but the distance flown is $5 + 1 = 6$ m.

![Three graphs one below the other for the same drone. The position rises to five meters, dips to four and climbs again. The velocity is a parabola that crosses zero at one and two seconds. The acceleration is a straight line.](/figures/calculus-drone.svg)

## And the other way around?

If you know the acceleration, you get the velocity by **integrating**, and then the position by integrating once more:

$$
v = v_0 + \int_0^t a\,dt \qquad\qquad x = x_0 + \int_0^t v\,dt
$$

The integral is the area under the curve, which you've used before with triangles and rectangles. The rule is the reverse of the other one: the integral of $t^n$ is $\frac{t^{n+1}}{n+1}$.

Try it with a constant $a$. You get $v = v_0 + at$, and integrating again, $x = x_0 + v_0t + \frac{1}{2}at^2$. So the equations you learned by heart were one single case, and the mysterious $\frac{1}{2}$ comes from the integral of $t$.

**Example 2.** A rocket sled starts from rest, and as its fuel burns away, it accelerates more and more: $a = 4 + 3t$ in m/s². What are its speed and its position after 4 s?

$$
v = 4t + \tfrac{3}{2}t^2 = 16 + 24 = 40 \text{ m/s}
$$

$$
x = 2t^2 + \tfrac{1}{2}t^3 = 32 + 32 = 64 \text{ m}
$$

Somebody who takes the final acceleration, 16 m/s², and puts it in the old formula gets 128 m. That's twice too much.

## What about the sprinter?

Bolt's race fits well with

$$
v = v_m\left(1 - e^{-t/\tau}\right)
$$

where $v_m = 12.2$ m/s is the speed he would reach in the end and $\tau = 1.25$ s tells how quickly he got there. Derive it and you get $a = \frac{v_m}{\tau}\,e^{-t/\tau}$. At the start, that's $\frac{12.2}{1.25} = 9.8$ m/s², as much as a falling stone. After 3 s, it's only 0.9 m/s².

Integrate it, and the position is $x = v_m\left[t - \tau\left(1 - e^{-t/\tau}\right)\right]$. With $t = 9.43$ s, which is his time without the reaction to the gun, you get 99.8 m. One line, and it's off by the length of a hand.

![The speed of a sprinter against time. The curve rises steeply, bends and flattens out near twelve meters per second. The shaded area under it is one hundred meters.](/figures/bolt-speed.svg)

## What if the acceleration depends on the velocity?

A ship that stops its engines is slowed by the water, and the slower it gets, the less it's slowed: $a = -kv$. Then $\frac{dv}{dt} = -kv$. Put everything with $v$ on one side and everything with $t$ on the other:

$$
\int_{v_0}^{v}\frac{dv}{v} = -\int_0^t k\,dt \quad\Rightarrow\quad \ln\frac{v}{v_0} = -kt \quad\Rightarrow\quad v = v_0\,e^{-kt}
$$

**Example 3.** A tanker is doing 8.0 m/s, and $k = 0.0020$ s⁻¹. After 10 minutes it still moves at $8.0\,e^{-1.2} = 2.4$ m/s. And how far does it get in the end? The area under the whole curve is $\frac{v_0}{k} = 4{,}000$ m. So a captain has to think about stopping four kilometers ahead.

## Your turn

**What's the velocity in the language of calculus?** The derivative of the position with respect to time.

**A body has $v = 0$ at some instant. Must its acceleration be zero too?** No. A ball at the top of its flight is at rest for an instant, and its acceleration is still 9.8 m/s².

**You know the acceleration at every instant. What else do you need to find the position?** The starting velocity and the starting position.

**When may you use $x = x_0 + v_0t + \frac{1}{2}at^2$?** Only when the acceleration is constant.

**Why can the displacement be smaller than the distance traveled?** Because the velocity may change sign. Areas below the axis count as negative in the displacement and as positive in the distance.

## What to take away

Velocity is the derivative of position, and acceleration is the derivative of velocity. Going back, you integrate, and each integral needs a starting value. The familiar equations are the case of constant acceleration. For everything else, a sprinter, a rocket or a coasting ship, go back to the derivatives and integrals themselves.
