---
topic: "physics-4-f-001-the-wave-equation-and-the-superposition-principle"
---

### 1. Read the wave

$y = 0.030\sin(4\pi x - 20\pi t)$ in SI units. Find the amplitude, wavelength, frequency, speed and direction.

<details>
<summary>Solution</summary>

$A = 3.0$ cm. $k = 4\pi$, so $\lambda = 0.50$ m. $\omega = 20\pi$, $f = 10$ Hz. $v = \frac{\omega}{k} = 5.0$ m/s, toward $+x$, because of the minus sign.

</details>

### 2. The point that moves

In that wave, find the greatest speed of a point of the string, and the difference in phase between two points 12.5 cm apart.

<details>
<summary>Solution</summary>

$v_y = -0.030 \times 20\pi\cos(\dots)$: greatest, 1.88 m/s. $\Delta\varphi = k\,\Delta x = 4\pi \times 0.125 = \frac{\pi}{2}$. When one is at a crest, the other passes through zero.

</details>

### 3. Does it obey?

Check that $y = f(x - vt)$ satisfies $\frac{\partial^2 y}{\partial t^2} = v^2\frac{\partial^2 y}{\partial x^2}$ for any function $f$.

<details>
<summary>Solution</summary>

Call $u = x - vt$. $\frac{\partial y}{\partial x} = f'(u)$ and $\frac{\partial^2 y}{\partial x^2} = f''(u)$. $\frac{\partial y}{\partial t} = -vf'(u)$ and $\frac{\partial^2 y}{\partial t^2} = v^2f''(u)$. They fit, whatever the shape of the wave.

</details>
