---
title: "Trigonometric Integrals"
level: 5
subject: maths
unit: "F"
order: 10
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Powers and products of sines and cosines, with three tricks that cover nearly everything. Learn to look at whether an exponent is odd or even."
---
The voltage in your wall socket swings back and forth like a sine, 50 or 60 times a second. On average, it's zero. And yet the kettle boils. That's because the heating depends on the **square** of the voltage, and a square's never negative. So if you want to know how long it takes to make tea, you need the integral of $\sin^2$. And this innocent little thing isn't in the table.

## Odd exponent: take one away

If there's a sine or a cosine with an odd exponent, take one factor away for the $du$ and turn the rest with $\sin^2x + \cos^2x = 1$.

**Example 1.** $\displaystyle\int\sin^3x\,dx = \int(1 - \cos^2x)\sin x\,dx$. With $u = \cos x$, $du = -\sin x\,dx$: $-\cos x + \frac{\cos^3x}3 + C$.

**Example 2.** $\displaystyle\int\sin^2x\cos^3x\,dx = \int\sin^2x(1 - \sin^2x)\cos x\,dx = \frac{\sin^3x}3 - \frac{\sin^5x}5 + C$.

It's enough if **one** of the two exponents is odd. If both are, take the smaller one.

## Both even: the half-angle trick

$$
\sin^2x = \frac{1 - \cos2x}2 \qquad \cos^2x = \frac{1 + \cos2x}2
$$

**Example 3.** $\displaystyle\int\sin^2x\,dx = \int\left(\frac12 - \frac12\cos2x\right)dx = \frac x2 - \frac{\sin2x}4 + C$. There's the kettle. Over a whole period, only the $\frac x2$ is left. So on average, $\sin^2$ is exactly one half, and the effective voltage is the peak divided by $\sqrt2$.

![A sine wave swinging around zero, and below it its square, which never goes below zero. A dashed line at one half shows the average.](/figures/kettlewave.svg)

**Example 4.** $\displaystyle\int\cos^4x\,dx$: square: $\frac14(1 + 2\cos2x + \cos^22x) = \frac14\left(\frac32 + 2\cos2x + \frac12\cos4x\right)$. So $\frac{3x}8 + \frac{\sin2x}4 + \frac{\sin4x}{32} + C$.

**Example 5.** $\displaystyle\int\sin^2x\cos^2x\,dx = \int\frac{\sin^22x}4\,dx = \frac x8 - \frac{\sin4x}{32} + C$. Here $\sin2x = 2\sin x\cos x$ has saved half of the work.

## Different angles

**Example 6.** $\displaystyle\int\sin3x\cos x\,dx$. Two different angles multiplied: turn them into a sum. $\sin3x\cos x = \frac12(\sin4x + \sin2x)$: $-\frac{\cos4x}8 - \frac{\cos2x}4 + C$.

$$
\sin A\cos B = \tfrac12\left[\sin(A + B) + \sin(A - B)\right]
$$

$$
\cos A\cos B = \tfrac12\left[\cos(A + B) + \cos(A - B)\right] \qquad \sin A\sin B = \tfrac12\left[\cos(A - B) - \cos(A + B)\right]
$$

You don't have to learn them. Write down the addition formulas for $A + B$ and $A - B$ below each other and add them.

**Example 7.** $\displaystyle\int_0^{2\pi}\cos2x\cos5x\,dx = 0$. And so it is for **all** different whole numbers. Radio receivers live on it: they multiply the mix of all stations by one frequency, average it, and everything else drops out. What's left is your station.

## With tangents

Remember: $(\tan x)' = 1 + \tan^2x = \frac1{\cos^2x}$.

**Example 8.** $\displaystyle\int\tan^3x\,dx = \int\tan x(1 + \tan^2x)\,dx - \int\tan x\,dx = \frac{\tan^2x}2 + \ln|\cos x| + C$.

**Example 9.** $\displaystyle\int\frac{dx}{\sin^2x\cos^2x}$: write the 1 as $\sin^2x + \cos^2x$: $\displaystyle\int\left(\frac1{\cos^2x} + \frac1{\sin^2x}\right)dx = \tan x - \frac1{\tan x} + C$.

**Example 10.** $\displaystyle\int\frac{dx}{\cos x} = \int\frac{\cos x}{1 - \sin^2x}\,dx$. With $u = \sin x$: $\displaystyle\int\frac{du}{1 - u^2} = \frac12\ln\left|\frac{1 + \sin x}{1 - \sin x}\right| + C$. In the 16th century, Mercator needed precisely this integral for his map of the world, and nobody could calculate it yet. He added up small pieces instead.

![A world map grid whose horizontal lines get farther apart toward the top and bottom edges.](/figures/mercgrid.svg)

| What you see | What you do |
| --- | --- |
| an odd exponent | take one factor away, turn the rest |
| only even exponents | half-angle formulas |
| two different angles | product into a sum |
| $\tan^nx$ | split off $\tan^2x = (1 + \tan^2x) - 1$ |
| a fraction with an odd sine or cosine | substitute the other one |

**Example 11.** $\displaystyle\int\frac{\sin x}{1 + \cos^2x}\,dx = -\arctan(\cos x) + C$, while $\displaystyle\int\frac{\sin x\cos x}{1 + \cos^2x}\,dx = -\frac12\ln(1 + \cos^2x) + C$. Before you reach for a formula, check if one part is the derivative of another. Then you don't need any trick.

**Example 12.** $\displaystyle\int_0^{\pi/2}\sin^5x\,dx$: $u = \cos x$ from 1 to 0: $\displaystyle\int_0^1(1 - u^2)^2\,du = 1 - \frac23 + \frac15 = \frac8{15}$.

Finally, a word about signs. In this lesson, more points are lost through minus signs than through anything else. The derivative of the cosine is **minus** the sine. So differentiate every result.

## Your turn

**What do you do with $\int \cos^5 x \, dx$?** Take one cosine away and write the other four as $(1 - \sin^2 x)^2$.

**How do you get rid of $\cos^2 x$?** $\cos^2 x = \frac{1 + \cos 2x}{2}$.

**What's the average of $\sin^2 x$ over a period?** $\frac{1}{2}$.

**How do you integrate $\sin 5x \cos 2x$?** Turn it into $\frac{1}{2} (\sin 7x + \sin 3x)$.

**What's $\int \tan^2 x \, dx$?** $\tan x - x + C$.

## What to take away

Odd exponent: take one factor away. Even exponents: half the angle formula. Different angles: turn the product into a sum. And watch the minus signs.
