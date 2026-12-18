---
title: "Geological Cross-Sections and How to Read Them"
level: 3
subject: geology
unit: "D"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "A map shows what is under your feet as seen from above. A cross-section cuts the ground open and shows what is under your feet as seen from the side."
---
A geological map is a view from above, and a **cross-section** is the same thing cut open and seen from the side.

And the cross-section is the single most useful picture in geology, because it shows what a map cannot: the shape of the rock bodies underneath, their order, their thickness and their relationships to each other.

## What a cross-section is made of

And a geological cross-section has four components.

And the **horizontal axis** is distance, and it is usually in the same units as the map, so a 10-kilometer-wide section is 10 kilometers wide.

And the **vertical axis** is elevation or depth, and it is almost always **vertically exaggerated**, and this is the single most important thing to check before reading anything into a section.

And the **horizontal line** is the ground surface, and it comes from the topographic profile, and it is usually the flattest-looking thing on the diagram, which is itself a warning.

And the **rock bodies** are shown as patterns and colors, and the patterns are chosen so that the same unit looks the same in every diagram in the report.

And the whole point of the convention is that the reader can see the geometry at a glance.

## The three shapes a rock body can have

And once you can read the symbols, the shapes carry the meaning.

And a **horizontal layer** means the rock was deposited flat and has not been disturbed since, and it is the shape that gives you the relative age rule directly.

And a **tilted layer** means the rock was deposited flat and then tilted, and the direction of tilt and the amount of tilt tell you about the deformation.

And a **folded layer** means the rock was folded, and there are two kinds: synclines fold down, and anticlines fold up, and a competent layer between two shales will often fold into a beautiful repeated arch-and-trough pattern, and that pattern is the single most reliable indicator of a fold in the whole of geology.

And a **fault** appears as a line that cuts and displaces other units, and the key question about any fault is whether it cuts the older or the younger units, because that tells you which came first.

## How the section is built

And the method is worth knowing, because it is where errors creep in.

And you start with the map, and you draw a straight line on it, and you project every geological contact that crosses that line onto the section.

And then you convert the map distances into true distances, and you add the topographic profile, and then you draw the units, and then you project the structures into the section using the dip angles you measured in the field.

And the crucial rule is that the section must be consistent with the map. And if the section shows a unit that is not on the map at that position, then one of the two is wrong.

And the alternative to a straight line is a **geological long section**, which follows a single traverse, and it is useful for showing a vertical sequence, and it is not the same thing at all, and the confusion between them is common.

## Worked calculation: true depth from a true thickness

And here is the calculation that comes up in every cross-section, and it is the correction for vertical exaggeration.

And a bed is 500 meters thick measured perpendicular to the bedding, and the beds dip at 30 degrees from horizontal. And the section is drawn with a vertical exaggeration of 2, meaning that one meter on the page is 2 meters of real height.

### Worked calculation: correcting a dip

And the apparent dip of a bed is not the true dip unless the section happens to run perpendicular to the strike.

And the relationship is

$$
\tan(\delta_{\text{app}}) = \tan(\delta_{\text{true}}) \times \sin(\beta)
$$

And where $\beta$ is the angle between the direction of the section and the direction of the true dip.

And suppose the true dip is 30 degrees and the section runs at 45 degrees to the true dip direction. And $\sin 45 = 0.707$, and $\tan 30 = 0.577$.

And so $\tan(\delta_{\text{app}}) = 0.577 \times 0.707 = 0.408$, and the apparent dip is the arctangent of 0.408, which is about 22 degrees.

And the lesson is that a bed always looks flatter on the section than it really is, unless the section runs directly down the dip.

And the vertical exaggeration then matters for the thickness. And a bed whose true thickness is 500 meters and which dips at 30 degrees has a vertical extent of $500 \times \cos 30 = 433$ meters, and at an exaggeration of 2 it will be drawn as 866 meters on the page, while the horizontal width of the outcrop band will be $500 / \sin 30 = 1000$ meters, which is not exaggerated at all.

### Worked calculation: the scale of a section

And now the check that catches almost every error. And a section drawn at 1:10,000 with a vertical exaggeration of 2 means that one centimeter on the page is 100 meters horizontally and 200 meters vertically.

And so a bed drawn 3 centimeters thick on the page is 600 meters of real vertical thickness, and if the dip is 30 degrees then the true thickness is $600 / \cos 30 = 693$ meters.

And that number is the one to put on the section, and everything else follows from it.

## The four relationships

And when you read any section, you are really looking for four kinds of relationship, and they are the whole vocabulary of stratigraphy.

And a layer is **younger** than the one beneath it, unless it has been overturned.

And a layer that **cuts** another is younger than the one it cuts.

And an **unconformity** is a surface where time is missing.

And a body of rock that is **enclosed** by another is older than its host.

## Your turn

**Why is a bed always drawn flatter on a section than it really is?** Because the section rarely runs perpendicular to the strike, and the apparent dip is always less than or equal to the true dip.

**A bed has a true dip of 45 degrees and the section runs at 30 degrees to the true dip direction. What is the apparent dip?** $\tan(\delta) = \tan 45 \times \sin 30 = 1 \times 0.5 = 0.5$, so the apparent dip is about 26.6 degrees.

**A section is at 1:25,000 with a vertical exaggeration of 3. What does one centimeter on the page represent?** 250 meters horizontally and 750 meters vertically.

**What is the rule for a fault that offsets a series of layers?** The fault is younger than the layers it cuts and older than any layers that are not cut by it.

**Why does a fold in a competent bed between two shales produce a repeated arch and trough?** Because the strong bed buckles into anticlines and synclines while the weak shales flow around them, and the repeated pattern is the signature of that buckling.

## What to take away

A cross-section shows the ground cut open, and it has four components: a horizontal distance axis, a vertical axis that is almost always exaggerated, the topographic surface, and the rock bodies themselves. Horizontal, tilted and folded bodies each carry a specific meaning, and a repeated arch-and-trough pattern is the most reliable sign of a fold. The section is built by projecting the map contacts onto the line, and it must be consistent with the map or one of the two is wrong. Apparent dip differs from true dip by $\tan\delta_{\text{app}} = \tan\delta_{\text{true}} \sin\beta$, so a bed always looks flatter than it is, and the vertical exaggeration has to be corrected for before any thickness is read off the page.
