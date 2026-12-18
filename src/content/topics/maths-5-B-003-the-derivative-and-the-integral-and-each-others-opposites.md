---
title: "The Derivative and the Integral, and Each Other's Opposites"
level: 5
subject: maths
unit: "B"
order: 3
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "The two halves of calculus turn out to be two halves of one idea. And the sentence that joins them is the most important theorem in the subject."
---
And for most of the history of mathematics these were two separate subjects. And Isaac Newton and Gottfried Leibniz developed them in the 1680s for different purposes, and it was not until the nineteenth century that the connection was made rigorous and it became clear that they are inverse operations.

And that connection is the **fundamental theorem of calculus**, and it has two halves that are worth stating separately.

And the **first fundamental theorem** says that if $f$ is continuous then the function $F(x) = \int_a^x f(t)\, dt$, the accumulated area up to $x$, is differentiable, and its derivative is $f(x)$. And the **second fundamental theorem** says that if $F$ is an antiderivative of $f$ then:

$$
\int_a^b f(x)\, dx = F(b) - F(a)
$$

And the first theorem says that the derivative of an area is the height, and the second says that an area is the difference of two antiderivatives. And together they mean that differentiation and integration undo each other.

## The function of the upper limit

And the first theorem is easier to feel than to state, and the best way to feel it is to watch a moving boundary.

### Worked calculation: the area function

And $F(x) = \int_0^x t^2\, dt$, so $F(x) = \frac{x^3}{3}$, and $F'(x) = x^2$. And the general statement is that if you add a thin strip of width $dx$ at the top of the accumulated area, the extra area is $f(x)\, dx$, and so the rate of growth of the area is $f(x)$.

And that is the whole idea. And the area grows faster exactly when the curve is taller.

## Evaluating a definite integral

And the second theorem is the one you use constantly, and it turns an area into arithmetic.

### Worked calculation: evaluating an integral

And $\int_1^3 (2x + 1)\, dx$. And the antiderivative is $F(x) = x^2 + x$, and then:

$$
\int_1^3 (2x + 1)\, dx = F(3) - F(1) = (9 + 3) - (1 + 1) = 12 - 2 = 10
$$

And the check is by a rectangle approximation. And the function rises from 3 to 7 over a width of 2, and the area is about 10, which is right.

## The net change theorem

And there is a third form of the connection, and it is the one that matters most in physics. And if $s(t)$ is the position of an object and $v(t)$ its velocity, then $s'(t) = v(t)$, and so:

$$
\int_{t_1}^{t_2} v(t)\, dt = s(t_2) - s(t_1)
$$

And this is the **net change theorem**, and it says that the integral of a velocity over a time interval is the net displacement. And the same holds for every rate and its total: the integral of acceleration is the change in velocity, and the integral of a rate of chemical consumption is the amount consumed.

### Worked calculation: displacement from velocity

And a car has velocity $v(t) = 20 - 2t$ m/s for 10 seconds. And the displacement is:

$$
\int_0^{10} (20 - 2t)\, dt = \left[20t - t^2\right]_0^{10} = 200 - 100 = 100 \text{ m}
$$

And the check is the graph. And the velocity starts at 20 and ends at 0, and it is a straight line, so the area is a triangle of base 10 and height 20, which is $\frac{1}{2} \times 10 \times 20 = 100$ m. And the two methods agree.

## The acceleration of the machinery

And the theorem is also what makes the derivative rules work. And the chain rule and the product rule look arbitrary until you see that they come from differentiating an integral.

And $\int_a^b f(g(x))g'(x)\, dx = F(g(b)) - F(g(a))$ is exactly the chain rule in disguise, and the integration by parts formula comes from differentiating $uv$ under the integral sign.

## Why it took so long

And there is a reason the connection was not obvious. And until the nineteenth century the calculus was built on the idea of infinitesimals, which are quantities smaller than any positive number, and which turn out to be logically awkward.

And the modern treatment replaces them with limits, and the fundamental theorem is what makes the two halves of the subject rigorous, because it defines the integral as a limit of sums and the derivative as a limit of difference quotients, and then shows that these two limits are inverses of each other.

And the history is a reminder that the mathematics was right long before the reasoning was, and that the argument for the rigor came from Cauchy and Weierstrass in the nineteenth century.

## The two theorems in one line

And it is worth putting the two halves side by side, because the symmetry is the point.

And the first theorem says that differentiating an accumulated area gives back the original function, and the second says that integrating a function gives back the difference of its antiderivatives. And so the two operations cancel:

$$
\frac{d}{dx}\left(\int_a^x f(t)\,dt\right) = f(x), \qquad \int_a^b f'(x)\,dx = f(b) - f(a)
$$

And the second of those is the same as the net change theorem with $f$ replaced by a velocity, and that is not a coincidence, it is the same statement.

And there is a third form worth knowing, the **accumulation function** $F(x) = \int_a^x f(t)\,dt$, which turns any continuous function into a differentiable one with a prescribed derivative. And that is how you solve a differential equation when you have been given the initial value.

## Where the sciences live

And in physics the net change theorem is used constantly, and so is the first theorem, because the whole of mechanics is a statement about rates and their integrals.

And in engineering the integral of a flow rate gives the total volume delivered, and the integral of a heat loss rate gives the energy lost.

And in statistics the **area under a density curve** is a probability, and the **area under a curve of a probability density** is the fundamental thing that the whole of continuous probability is built on.

## Your turn

**State the second fundamental theorem of calculus.** If $F$ is an antiderivative of the continuous function $f$ then $\int_a^b f(x)\, dx = F(b) - F(a)$.

**A ball is thrown upward with velocity $v(t) = 20 - 10t$ m/s. How high does it rise?** The velocity is zero at $t = 2$ s, and the height gained is $\int_0^2 (20 - 10t)\, dt = [20t - 5t^2]_0^2 = 40 - 20 = 20$ m.

**What does the first fundamental theorem say in words?** That the rate at which an accumulated area grows is the height of the curve at the boundary, so the derivative of the area function is the original function.

**Evaluate $\int_0^4 e^x\, dx$.** The antiderivative is $e^x$, so the answer is $e^4 - 1 = 53.6$.

**Why is the net change theorem important in mechanics?** Because it says that integrating a velocity gives the displacement and integrating an acceleration gives the change in velocity, which is how every motion problem is set up.

## What to take away

The fundamental theorem of calculus has two halves: the derivative of an accumulated area is the original function, and a definite integral is the difference of two antiderivatives. And the net change theorem, that the integral of a rate is the change in the total, is the form the sciences use every day. And the theorem is what makes differentiation and integration inverse operations, and it took two centuries for the rigor to catch up with the discovery.
