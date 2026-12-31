---
topic: "geology-satellites-aerial-photographs-and-digital-maps"
---

### 1. Which would you use?

(a) Following a hurricane every 10 minutes. (b) A volcano that swells under clouds. (c) Ruins under a forest. (d) Whether a crop is thirsty. (e) A hidden fire at night. (f) Measuring how fast a plate moves.

<details>
<summary>Solution</summary>

(a) Geostationary. (b) Radar, InSAR. (c) LiDAR. (d) NDVI. (e) Thermal. (f) GPS stations.

</details>

### 2. Aerial photo

A photo of 23 × 23 cm at 1 : 15,000 with $f = 152$ mm. (a) How high was the plane above the ground? (b) How much land is there in it? (c) A pool measures 1.7 mm. And in reality? (d) If each photo overlaps 60% with the next, how far does the plane go between photos? (e) At 70 m/s, how often does it shoot?

<details>
<summary>Solution</summary>

(a) 2,280 m. (b) 11.9 km². (c) 25 m. (d) 1,380 m. (e) 20 s.

</details>

### 3. The health of the field

Four plots (R, NIR): A 0.04, 0.48; B 0.10, 0.35; C 0.22, 0.28; D 0.06, 0.02. (a) Find the NDVI. (b) What's in each? (c) A month later, A gives 0.09 and 0.33. What do you tell the owner? (d) Why is a ratio used and not a simple difference?

<details>
<summary>Solution</summary>

(a) 0.85, 0.56, 0.12, −0.50. (b) Healthy crop, thin or ill, bare soil, water. (c) It's fallen to 0.57: check water, pests, or whether it's ripening. (d) So that shade or the time of day, which change both, cancel out.

</details>

### 4. A volcano from space

In an interferogram with $\lambda = 5.6$ cm, taken on dates 12 days apart, there are 9 rings in an area of 8 km in radius. The satellite looks at 35° from the vertical. (a) How much has it come closer to the satellite at the center? (b) If the ground has only gone up, how much is that? (c) If it's like a cone 8 km in radius and with that height, how much magma has come in? (d) Find the flow in m³/s. (e) In the eruption of La Palma some 27 m³/s came out. What do you deduce? (f) What other two signs would you watch?

<details>
<summary>Solution</summary>

(a) 25 cm. (b) $\frac{25.2}{\cos 35°} = 31$ cm. (c) $\frac{1}{3}\pi r^2h = 2.1 \times 10^7$ m³. (d) 20 m³/s. (e) The filling is as fast as an eruption: it can't go on like this for long. (f) Tremors, their depth, and gases.

</details>

### 5. Risk with layers

In a GIS each cell of 100 m gets: slope (0 < 10°, 1 to 25°, 3 above), rock (granite 0, sandstone 1, clay 3), forest (yes 0, no 2). Danger = the sum; if there are houses, × number of houses. Cells: A 30°, clay, no forest, 0 houses; B 20°, clay, forest, 12; C 5°, clay, no, 40; D 28°, sandstone, no, 6; E 30°, clay, no, 3. (a) Find danger and risk. (b) Where would you act first? (c) Would you trust that C has the greatest risk? (d) How would you improve the model? (e) How would you check it?

<details>
<summary>Solution</summary>

(a) Danger 8, 4, 5, 6, 8. Risk: 0, 48, 200, 36, 24. (b) By the sum, C. (c) No: on 5° nothing slides. The factors should multiply, or slope be a condition. Without C: B, D, E. (d) Work out a safety factor from physics, and add rain, distance to roads, weights fitted to old landslides. (e) With a map of real landslides that weren't used to build it: how many fall in the cells marked as dangerous?

</details>
