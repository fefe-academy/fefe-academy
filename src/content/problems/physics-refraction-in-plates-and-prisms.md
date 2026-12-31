---
topic: "physics-refraction-in-plates-and-prisms"
---

### 1. The aquarium

A ray goes from the water ($n = 1.33$) through the glass wall (1.52) of an aquarium into the air. It hits the glass at 35°. Find the angles in the glass and in the air. Beyond what angle in the water does nothing leave?

<details>
<summary>Solution</summary>

$\sin\theta_g = \frac{1.33 \times 0.574}{1.52}$: 30.1°. Air: $\sin\theta = 1.33 \times 0.574 = 0.763$: 49.7°. Limit: $\sin^{-1}\frac{1}{1.33} = 48.8°$. The glass doesn't change it.

</details>

### 2. Find the index

A ray hits a plate 4 cm thick at 50° and leaves shifted by 1.6 cm. Show that $\tan\theta_2 = \tan\theta_1 - \frac{d}{e\cos\theta_1}$, and find $n$.

<details>
<summary>Solution</summary>

$d = \frac{e\sin(\theta_1 - \theta_2)}{\cos\theta_2} = e(\sin\theta_1 - \cos\theta_1\tan\theta_2)$. Solve for $\tan\theta_2$.

$\tan\theta_2 = 1.192 - \frac{0.4}{0.643} = 0.570$: $\theta_2 = 29.7°$. $n = \frac{\sin 50°}{\sin 29.7°} = 1.55$.

</details>

### 3. The right-angled prism in water

The prism of problem 4 is put into water ($n = 1.33$). Does it still work as a mirror? What index would it need?

<details>
<summary>Solution</summary>

$\theta_c = \sin^{-1}\frac{1.33}{1.5} = 62.5° > 45°$: part of the light escapes. It would need $n > \frac{1.33}{\sin 45°} = 1.88$.

</details>

### 4. The fiber

An optical fiber has a core with $n_1 = 1.48$ and a cladding with $n_2 = 1.46$. With what largest angle to its axis can light enter from the air so that it doesn't escape? Show that the sine is $\sqrt{n_1^2 - n_2^2}$.

<details>
<summary>Solution</summary>

Inside, the angle with the wall is $90° - r$, and it must be at least $\theta_c$: $\cos r \geq \frac{n_2}{n_1}$. At the entrance, $\sin i = n_1\sin r = n_1\sqrt{1 - \frac{n_2^2}{n_1^2}} = \sqrt{n_1^2 - n_2^2} = 0.242$: 14°.

</details>

### 5. The prism that lets nothing through

Show that no ray can cross a prism from one face to the other if $A > 2\theta_c$. Find the largest angle for glass with $n = 1.5$ and for diamond with $n = 2.42$.

<details>
<summary>Solution</summary>

$r_1 \leq \theta_c$ always, since at most $i_1 = 90°$. To leave, $r_2 < \theta_c$. So $A = r_1 + r_2 < 2\theta_c$.

Glass: 83.6°. Diamond: $\theta_c = 24.4°$, 48.8°. That is why light bounces so many times inside a cut diamond.

</details>
