---
title: "Trigonometric Identities: Sum, Double and Half Angle"
level: 4
subject: maths
unit: "A"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "The sine of a sum isn't the sum of the sines. Learn the formulas that are true, where they come from, and how to use them to prove identities."
---
Is $\sin(30° + 60°)$ equal to $\sin 30° + \sin 60°$? The first is $\sin 90° = 1$. The second is $0.5 + 0.866 = 1.366$, and no sine can be larger than 1. So the sine doesn't share itself out over a sum. There is a true formula, and from it you can get a dozen more without memorizing them.

## What are the formulas for a sum?

$$
\sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta
$$

$$
\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta
$$

Check with 30° and 60°: $\frac{1}{2} \times \frac{1}{2} + \frac{\sqrt{3}}{2} \times \frac{\sqrt{3}}{2} = 1$. It works.

For a difference, replace $\beta$ with $-\beta$. The cosine doesn't notice and the sine changes its sign, so the middle sign of each formula flips.

### Where do they come from?

Put two unit vectors at the angles $\alpha$ and $\beta$. Their components are $(\cos\alpha, \sin\alpha)$ and $(\cos\beta, \sin\beta)$. The dot product can be found in two ways. By components it is $\cos\alpha\cos\beta + \sin\alpha\sin\beta$. By lengths and angle it is $1 \times 1 \times \cos(\alpha - \beta)$. Both must be equal, and that is the formula for the difference. The others follow from it.

### What about the tangent?

Divide the sine by the cosine, and then divide top and bottom by $\cos\alpha\cos\beta$:

$$
\tan(\alpha + \beta) = \frac{\tan\alpha + \tan\beta}{1 - \tan\alpha\tan\beta}
$$

## How do you find exact values with them?

$75° = 45° + 30°$, so

$$
\sin 75° = \frac{\sqrt{2}}{2} \times \frac{\sqrt{3}}{2} + \frac{\sqrt{2}}{2} \times \frac{1}{2} = \frac{\sqrt{6} + \sqrt{2}}{4} = 0.966
$$

In the same way, $\cos 105° = \cos(60° + 45°) = \frac{\sqrt{2} - \sqrt{6}}{4}$, a negative number, as it should be in the second quadrant.

## What are the double-angle formulas?

Put $\beta = \alpha$ in the formulas for the sum:

$$
\sin 2\alpha = 2\sin\alpha\cos\alpha \qquad\qquad \cos 2\alpha = \cos^2\alpha - \sin^2\alpha
$$

With $\sin^2\alpha + \cos^2\alpha = 1$ the second has two more versions, $2\cos^2\alpha - 1$ and $1 - 2\sin^2\alpha$. Choose the one that contains the function you want to keep.

Here is a use for the first. A ball thrown at an angle $\theta$ lands at a distance proportional to $\sin\theta\cos\theta$, which is $\frac{1}{2}\sin 2\theta$. A sine is largest at 90°, so the best angle is 45°.

## What are the half-angle formulas?

Solve the last two versions for the square, and write $\alpha$ in the place of $2\alpha$:

$$
\sin^2\frac{\alpha}{2} = \frac{1 - \cos\alpha}{2} \qquad\qquad \cos^2\frac{\alpha}{2} = \frac{1 + \cos\alpha}{2}
$$

For example, $\cos 15° = \sqrt{\frac{1 + \cos 30°}{2}} = \sqrt{\frac{2 + \sqrt{3}}{4}} = 0.966$. When you take the root, the quadrant of $\frac{\alpha}{2}$ decides the sign.

## How do you prove an identity?

An identity is true for every angle. Start from the more complicated side and transform it until it becomes the other. Don't move things across the equal sign, because that assumes what you want to prove.

Prove that $\dfrac{\sin 2\alpha}{1 + \cos 2\alpha} = \tan\alpha$.

$$
\frac{\sin 2\alpha}{1 + \cos 2\alpha} = \frac{2\sin\alpha\cos\alpha}{1 + 2\cos^2\alpha - 1} = \frac{2\sin\alpha\cos\alpha}{2\cos^2\alpha} = \frac{\sin\alpha}{\cos\alpha} = \tan\alpha
$$

The clue was the 1 in the denominator. The version $2\cos^2\alpha - 1$ makes it disappear. When you don't see the way, write everything with sines and cosines of the same angle.

## Your turn

**Why is $\cos(\alpha + \beta) = \cos\alpha + \cos\beta$ false?** Try $\alpha = \beta = 0$. The left side is $\cos 0 = 1$ and the right side is 2. One example that fails is enough to reject a rule.

**How would you find the exact value of $\sin 15°$?** Use $15° = 45° - 30°$ in the formula for a difference. The result is $\frac{\sqrt{6} - \sqrt{2}}{4}$, about 0.259.

**What is $2\sin 40°\cos 40°$ as a single sine?** It is the formula of the double angle read backward: $\sin 80°$.

**Which version of $\cos 2\alpha$ would you use to write it only with sines?** The one that has replaced the cosine: $\cos 2\alpha = 1 - 2\sin^2\alpha$.

**If $\cos\alpha = \frac{1}{8}$ with $\alpha$ acute, what is $\cos\frac{\alpha}{2}$?** $\cos^2\frac{\alpha}{2} = \frac{1 + 1/8}{2} = \frac{9}{16}$. The half angle is acute too, so its cosine is positive: $\frac{3}{4}$.

## What to take away

The formulas for the sine and cosine of a sum are the source of all the others. With equal angles they give the double angle, and solving for the squares gives the half angle. The sign flips in the cosine and not in the sine. To prove an identity, transform one side until it becomes the other, and choose the version of $\cos 2\alpha$ that cancels something.
