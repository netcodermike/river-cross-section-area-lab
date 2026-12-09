# River Cross-Section Area Lab

Place depth samples and compare area estimates across a synthetic stream section.

[Open the browser app](https://surfingcoder.com/apps/river-cross-section-area-lab/)

![Browser capture of the working app](docs/demo.webp)

Choose a synthetic transect. To change an existing sample, select it, edit the offset or depth, and save. To add a point, choose New sample and supply an unused offset before saving. The left and right rectangle estimates bookend each local trapezoid, though their totals need not bound the true area of an unknown streambed. Switch the shading method to compare the shapes behind each estimate.

The wet geometry readout shows surface width and the length of the submerged bed. Hydraulic radius uses trapezoidal area divided by the wetted perimeter. Fully dry intervals contribute to neither length.

## Run locally

From the repository root, run `python -m http.server 8000` and open [localhost:8000](http://localhost:8000/). All inputs are processed in the browser.

## Verify

Run `node --test` with Node.js 22 or newer.
