# AlgaVita website

A static, English-language project website designed for GitHub Pages.

## Pages

- `index.html` — full-screen, one-time animated story. It ends on the AlgaVita product scene and does not continue into a scrolling homepage.
- `description.html` — follows the original Program Description sequence: Inspiration, Why Brown Algae, AOS, AlgaVita, Limitations, Our Solution, Chassis Microorganism, Systems 1–3, Implementation, Advantages, Closing the Loop, and References.
- `hardware.html` — follows the original Hardware sequence: Overview, First-Generation Prototype, Feedback, Second-Generation Design and its components, Operating Workflow, Materials and Costs.
- `results.html` — follows the original Results sequence: Abstract, System 1, System 2, Synergistic Degradation, System 3, and the integrated 20-L fermentation experiment at the end.

## Publish with GitHub Pages

1. Create a GitHub repository.
2. Extract this ZIP.
3. Upload the contents inside `AlgaVita_GitHub_Website` to the repository root. Make sure `index.html` is at the root.
4. Open **Settings → Pages**.
5. Choose **Deploy from a branch**, select `main` and `/(root)`, then save.
6. Wait for GitHub Pages to publish the site.

## Local preview

Run `python -m http.server 8000` from this folder and open `http://localhost:8000`.

## Research status notes

- Current experiments use brown seaweed as a model feedstock.
- AOS yield, final AlgaVita formulation, crop efficacy, and complete biosafety validation remain future work.
- The second-generation hardware is a 3D design, not a completed physical prototype.
- The 48-hour hardware workflow is a proposed design workflow. The integrated biomass-reduction experiment was conducted over 14 days in a 20-L vessel.
- The original hardware workflow lists 37°C in Step 3 and 35°C in Steps 4–5. Confirm the intended setpoint before final publication.
