---
title: "Cleaning Wastewater"
level: 5
subject: geology
unit: "H"
order: 9
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Since 1926, Milwaukee has sold what its sewers produce as lawn fertilizer. Follow a bucket of dirty water through a plant where billions of bacteria do the work."
---
In the early 1900s, Milwaukee pumped its sewage into Lake Michigan and its drinking water out of it. That's as bad an idea as it sounds. When the city finally built a treatment plant, it was one of the first in the world to use the new trick with the "activated sludge," in which bacteria eat the dirt. That left a mountain of brown sludge, and nobody knew what to do with it. So they dried it and bagged it, and in 1926 they put it on the market as lawn fertilizer, under the name Milorganite. Golf courses love it to this day. What goes down the drain isn't gone. It's food that's ended up in the wrong place.

## What's in it?

Sewage is over 99.9% water. The remainder matters:

| | In sewage | After treatment (limit) |
| --- | --- | --- |
| Suspended solids | 300 mg/L | 35 |
| BOD₅ | 250 mg/L | 25 |
| Nitrogen | 50 mg/L | 10–15 |
| Phosphorus | 8 mg/L | 1–2 |
| Germs | 10⁷ per 100 mL | 10³ |

**BOD₅** is the oxygen that bacteria need to eat up the dirt in 5 days, in the dark at 20 °C. If you let sewage into a river, they do that there, and take the oxygen away from the fish.

**Example 1.** BOD₅ = 250 mg/L. $L_0 = \frac{250}{1-e^{-1.15}} = 366$ mg/L. A river contains only about 9 mg/L of oxygen. So one liter of sewage uses up all the oxygen of 40 liters of river.

![Oxygen in a river downstream of a sewer: it sags to a low point after two days of flow and then recovers. Below, which animals live in each section.](/figures/river-oxygen.svg)

## Four steps

![A treatment plant from left to right: screen, grit chamber, settling tank, aeration tank with bubbles, second settling tank, disinfection, and below it the digester for the sludge.](/figures/plant-steps.svg)

**0. Screen and grit chamber.** Wet wipes, sticks and sand are held back. Wipes don't fall apart. They form fatbergs.

**1. First settling tank.** The water stands nearly still for 2 hours. What's heavy sinks, and grease floats. That removes 60% of the solids and a third of the BOD.

**2. Aeration tank: the bacteria.** You blow in air and bring in hungry sludge. They eat, grow and breathe:

$$
\text{C}_6\text{H}_{12}\text{O}_6 + 6\,\text{O}_2 \rightarrow 6\,\text{CO}_2 + 6\,\text{H}_2\text{O}
$$

Afterward, they sink in the second settling tank. Part of them goes back to the front, still hungry. That's the trick: you keep the workers, and the water moves on. 90 to 95% of the BOD is gone.

**3. Nitrogen and phosphorus.** They'd fertilize algae in the lake. Bacteria do it in two steps, with air and then without:

$$
\text{NH}_4^+ + 2\,\text{O}_2 \rightarrow \text{NO}_3^- + 2\,\text{H}^+ + \text{H}_2\text{O}
$$

$$
2\,\text{NO}_3^- + 10\,\text{H}^+ + 10\,e^- \rightarrow \text{N}_2 + 4\,\text{OH}^- + 4\,\text{H}_2\text{O}
$$

The nitrogen ends up in the air, where it came from. Iron salts make phosphate settle out.

**4. Disinfection** with UV light, ozone or chlorine, if people swim there or the water's going to be used again.

## How large does it have to be?

**Example 2.** 50,000 people with 200 L a day: 10,000 m³, or 417 m³/h. With $v_0 = 1.5$ m/h: $A = 278$ m², and with 3 m of depth 834 m³, so 2 hours. A particle that sinks at 1 m/h is caught with a chance of $\frac{1.0}{1.5} = 67\%$. **The depth doesn't matter**, only the area.

**Example 3. Air.** In the aeration tank, 165 mg/L of BOD are removed: 1,650 kg a day. Together with ammonia, you need about 2 kg of O₂ per kg: 3,300 kg. At 1.8 kg per kWh, that's 1,830 kWh a day. So blowing in air makes up half of the electricity bill, and wastewater treatment uses about 1% of all the electricity in the world.

## The sludge pays for the electricity

The sludge goes into an oval tower, without air, at 37 °C for three weeks. Other microbes turn it into biogas, with about 65% methane.

**Example 4.** 50,000 people, 20 L of biogas each per day: 1,000 m³. With 6.4 kWh per m³ and a generator with 38% efficiency: 2,430 kWh of electricity a day. That's more than the blowers need. Good plants sell electricity.

What's left gets dried: fertilizer for fields, if it doesn't contain too much heavy metal. If it does, it's burned.

## What slips through

Medicines, hormones, PFAS and microplastics get past the bacteria, because they don't recognize them as food. Activated carbon or ozone can do it, as a fifth step. In Switzerland, large plants already have one. It's even easier not to pour them down the drain: **medicines, paint, oil and wipes don't belong in the toilet.**

And where there are no sewers? For 1.5 billion people, there's still no proper toilet. Reed beds, ponds and simple septic tanks don't need electricity and do nearly as well, as long as there's enough land: about 3 to 5 m² per person.

**Example 5.** In Windhoek in Namibia, treated sewage has been turned into drinking water since 1968. Together with river water, it makes up about a quarter of what comes out of the tap. Astronauts do it with 98% of theirs. Every drop you drink has been through somebody already. It's just a question of how long ago.

## Your turn

**What does BOD measure?** How much oxygen bacteria use to eat up the dirt in the water.

**Who does the main work in a treatment plant?** Bacteria in the aeration tank.

**Why does part of the sludge go back to the beginning?** To keep plenty of hungry bacteria in the tank.

**Why do nitrogen and phosphorus have to be removed?** They'd make algae grow in lakes and rivers.

**What can the sludge still be used for?** For biogas (electricity and heat) and as fertilizer.

## What to take away

Sewage contains little dirt, but it would use up a river's oxygen. A plant screens it, lets it settle, then feeds the rest to bacteria with plenty of air, and removes nitrogen and phosphorus. The size of a settling tank depends on its surface: v₀ = Q/A. Sludge makes biogas that can cover the electricity. Medicines and wipes don't belong in the toilet.
