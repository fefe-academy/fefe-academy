---
title: "Angled Throws"
level: 4
subject: physics
unit: "A"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Basketball, long jump, fountains and penalty kicks. Split the initial velocity, find height and range, and discover why 45° isn't always the best angle."
---
A basketball player lets go of the ball 6 meters from the basket. In that instant everything has been decided. No muscle can correct it anymore. Only two numbers count, the speed and the angle, and there are endless pairs of them that score. How does the brain choose one? We can't follow the brain, but we can do the calculation.

## How do you prepare the problem?

Split the initial velocity:

$$
v_{0x} = v_0\cos\theta \qquad v_{0y} = v_0\sin\theta
$$

Then the horizontal motion is uniform, and the vertical one is a vertical throw:

$$
x = v_0\cos\theta \cdot t \qquad y = y_0 + v_0\sin\theta \cdot t - \frac{1}{2}gt^2
$$

At the highest point $v_y = 0$, but the object isn't at rest. It is still moving horizontally.

## What are the usual results?

If it starts and ends at the **same height**:

$$
t_{\text{flight}} = \frac{2v_0\sin\theta}{g} \qquad h_{\max} = \frac{v_0^2\sin^2\theta}{2g} \qquad R = \frac{v_0^2\sin 2\theta}{g}
$$

The last one uses $2\sin\theta\cos\theta = \sin 2\theta$. Don't memorize them without knowing where they come from. In most problems the heights are different, and these formulas are useless.

**Problem 1.** A ball is kicked at 20 m/s and 35°. $v_{0x} = 16.4$ m/s, $v_{0y} = 11.5$ m/s. Time to the top: $\frac{11.5}{9.8} = 1.17$ s. Height: $\frac{11.5^2}{19.6} = 6.7$ m. Range: $16.4 \times 2.34 = 38.4$ m.

### Why is 45° the best angle?

$\sin 2\theta$ can't exceed 1, and it reaches 1 when $2\theta = 90°$. With less angle the ball lands too soon. With more, it stays in the air a long time but hardly advances. Angles that add up to 90°, such as 30° and 60°, give the same range by two different paths, a low one and a high one.

![Five parabolas thrown with the same speed at 15, 30, 45, 60 and 75 degrees. The one at 45 goes farthest, and the pairs 30 and 60, and 15 and 75, land at the same place.](/figures/projectile.svg)

## What if the heights are different?

**Problem 2. From a cliff.** A stone is thrown at 15 m/s and 40° upward from a cliff 25 m high. Where does it land?

$v_{0x} = 11.5$ and $v_{0y} = 9.64$ m/s. The ground is $y = 0$:

$$
25 + 9.64t - 4.9t^2 = 0 \quad \Rightarrow \quad t = \frac{9.64 + \sqrt{92.9 + 490}}{9.8} = 3.45 \text{ s}
$$

$x = 11.5 \times 3.45 = 39.6$ m. Discard the negative time.

From a height, the best angle is **less** than 45°. A shot-putter lets go at about 2.1 m, and the best angle would be near 42°. In fact, athletes use less than 40°, because the arm gives more speed at lower angles.

**Problem 3. Thrown downward.** If it is thrown at an angle **below** the horizontal, $v_{0y}$ is negative. Nothing else changes.

## How do you find the speed or the angle?

When the time doesn't matter, eliminate it:

$$
y = y_0 + x\tan\theta - \frac{g\,x^2}{2v_0^2\cos^2\theta}
$$

**Problem 4. The basket.** The ball leaves the hands at 2.10 m with an angle of 52°. The basket is 3.05 m high and 6.0 m away. What speed is needed?

$$
3.05 = 2.10 + 6\tan 52° - \frac{9.8 \times 36}{2v_0^2\cos^2 52°}
$$

$6\tan 52° = 7.68$. So $\frac{176.4}{0.379v_0^2} = 6.73$, $v_0^2 = 69.2$ and $v_0 = 8.32$ m/s.

Check that it enters from above. $t = \frac{6}{8.32\cos 52°} = 1.17$ s, and $v_y = 6.56 - 11.5 = -4.9$ m/s. It comes down. Good.

**Problem 5. Two angles.** With what angle must you throw at 25 m/s to hit a target at the same height, 50 m away? $\sin 2\theta = \frac{9.8 \times 50}{625} = 0.784$. $2\theta = 51.6°$ or $2\theta = 128.4°$. So $\theta = 25.8°$ or $64.2°$. The calculator only gives the first. The second reaches the same place later.

If the target is at a different height, use $\frac{1}{\cos^2\theta} = 1 + \tan^2\theta$ and you will have a quadratic equation in $\tan\theta$.

## Your turn

**What is the velocity of a projectile at its highest point?** It is horizontal and equal to $v_0\cos\theta$. Only the vertical component is zero there.

**Which other angle gives the same range as 20° with the same speed, if it lands at the same height?** 70°. Their doubles, 40° and 140°, have the same sine, so the range is equal.

**When can't you use the formula $R = \frac{v_0^2\sin 2\theta}{g}$?** When the object lands at a height different from that of the start. Then you have to solve the equation of $y$.

**What sign does $v_{0y}$ have if you throw an object below the horizontal?** Negative, with the vertical axis pointing up. The rest of the equations stay the same.

**How do you check that a ball enters the basket from above?** Calculate the vertical velocity at the time when it gets there. It has to be negative.

## What to take away

Split the initial velocity into a horizontal part that never changes and a vertical part that gravity reduces. The vertical equation gives the times, and the horizontal one gives the distances. At equal heights the range is $v_0^2\sin 2\theta/g$, largest at 45°, and complementary angles share the same range. If the heights differ, solve the quadratic equation. If the time doesn't matter, use the equation of the parabola.
