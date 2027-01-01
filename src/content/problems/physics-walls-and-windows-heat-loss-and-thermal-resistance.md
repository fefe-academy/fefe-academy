---
topic: "physics-walls-and-windows-heat-loss-and-thermal-resistance"
---

### 1. The cooler

A cooler made of foam ($\lambda = 0.035$) has walls 3.0 cm thick and a surface of 0.80 m². Outside it's 30 °C, and inside there's ice at 0 °C. a) How much heat comes in per second? b) How much ice melts in a day? ($L_f = 334$ kJ/kg)

<details>
<summary>Solution</summary>

a) $P = \frac{0.035 \times 0.80 \times 30}{0.030} = 28$ W. b) $\frac{28 \times 86{,}400}{334{,}000} = 7.2$ kg.

</details>

### 2. A pan with two layers

The bottom of a pan has 4.0 mm of copper and 1.0 mm of steel over an area of 300 cm². 1,500 W flow through it. How large is the temperature drop in each layer?

<details>
<summary>Solution</summary>

Copper: $\Delta T = \frac{PL}{\lambda A} = \frac{1{,}500 \times 0.0040}{400 \times 0.030} = 0.50$ K. Steel: $\frac{1{,}500 \times 0.0010}{50 \times 0.030} = 1.0$ K. The thin steel resists twice as much as the thick copper.

</details>

### 3. How much foam?

A roof of 100 m² loses 3,000 W at a difference of 20 K. How thick a layer of foam ($\lambda = 0.035$) do you need to bring it down to 500 W?

<details>
<summary>Solution</summary>

Before: $R = \frac{20}{3{,}000} = 0.00667$ K/W. After: $\frac{20}{500} = 0.0400$. The foam has to bring 0.0333 K/W: $L = 0.0333 \times 0.035 \times 100 = 0.117$ m, so about 12 cm.

</details>

### 4. A wall with a window

A wall of 15 m² has $U = 0.30$ W/(m²·K), and in it there's a window of 3.0 m² more with $U = 1.3$. Inside it's 21 °C, and outside −5 °C. a) How much heat gets out? b) What share goes through the window?

<details>
<summary>Solution</summary>

a) $P = (0.30 \times 15 + 1.3 \times 3.0) \times 26 = (4.5 + 3.9) \times 26 = 218$ W. b) $\frac{3.9}{8.4} = 46\%$, through a sixth of the area.

</details>

### 5. Ice on the lake

A lake is covered with ice 10 cm thick ($\lambda = 2.2$ W/(m·K)). The air above is at −15 °C and the water below at 0 °C. a) How much heat flows up through each square meter? b) How fast does the ice grow, in cm per day? (density 917 kg/m³, $L_f = 334$ kJ/kg) c) How long does it take from 10 cm to 20 cm?

<details>
<summary>Solution</summary>

a) $\frac{2.2 \times 15}{0.10} = 330$ W. b) The water that freezes has to supply that heat: $\frac{330}{917 \times 334{,}000} = 1.08 \times 10^{-6}$ m/s, or 9.3 cm per day. c) The rate falls as $\frac{1}{L}$: $L\,dL = \frac{\lambda\Delta T}{\rho L_f}dt$, so $\frac{0.20^2 - 0.10^2}{2} = 1.08 \times 10^{-7}\,t$, and $t = 1.39 \times 10^5$ s, or 39 hours.

</details>

### 6. Insulating a thin pipe

A hot steam pipe of radius $a$ is wrapped with insulation up to the radius $b$. For a cylinder of length $\ell$, $R = \frac{\ln(b/a)}{2\pi\lambda\ell}$, and for the still air around it, $R_{\text{air}} = \frac{1}{2\pi b\ell\,h}$ with $h = 10$ W/(m²·K). Here $\lambda = 0.10$ W/(m·K). a) Show that the total resistance is smallest at $b = \frac{\lambda}{h}$. b) What does that mean for a wire with a radius of 2 mm and for a pipe with a radius of 20 mm?

<details>
<summary>Solution</summary>

a) $\frac{dR}{db} = \frac{1}{2\pi\ell}\left(\frac{1}{\lambda b} - \frac{1}{hb^2}\right) = 0$ gives $b = \frac{\lambda}{h}$, and below it the slope is negative, so it's a minimum. b) $b = 10$ mm. With a wire of 2 mm, the first 8 mm of plastic make it lose **more** heat, because the surface grows faster than the insulation helps. That's good for electric cables. The pipe is already past that point, so every millimeter helps.

</details>
