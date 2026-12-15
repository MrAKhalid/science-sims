// THE ONLY FILE YOU EDIT WHEN ADDING A SIMULATION.
// 1. Put the .html file in the right course/unit folder.
// 2. Add one line to that unit's "sims" list below: { title, file, blurb }.
// Bump this number whenever a simulation file changes, so browsers load the new copy.
window.SIMS_VERSION = "202612150500";

window.COURSES = {
  sph4u1: {
    name: "SPH4U1", full: "Grade 12 Physics, University Preparation",
    units: [
      { id: "dynamics", name: "Dynamics", sims: [
        { title: "Ramp, Pulley & Static Friction", file: "static-friction-ramp.html", blurb: "Change the masses and see how static friction changes size and direction, with the FBD, graph, and math." }
      ]},
      { id: "energy-momentum", name: "Energy and Momentum", sims: [
        { title: "Spring Simple Harmonic Motion", file: "spring-shm.html", blurb: "Horizontal and vertical springs plus the circular-motion link, with vectors, energy bars, and graphs." },
        { title: "Impulse", file: "impulse.html", blurb: "Steer an ocean liner past an iceberg and drop eggs on different surfaces to see how impulse and stopping time affect force." },
        { title: "Cart Collision Lab", file: "cart-collision-lab.html", blurb: "Set masses, velocities, and collision type for two carts, then work through guided trials on momentum and kinetic energy, plus explosions." },
        { title: "Spring Energy Challenge", file: "spring-energy-challenge.html", blurb: "Random spring, friction and hill problems at four levels, with hints and worked solutions." },
        { title: "Conservation of Energy in Elastic Collisions", file: "elastic-collision-energy.html", blurb: "A cart hits a spring-loaded cart so you can watch kinetic energy turn into elastic potential energy and back, with graphs and practice problems." }
      ]},
      { id: "fields", name: "Gravitational, Electric, and Magnetic Fields", sims: [
        { title: "Weighing the Earth: Cavendish and Eratosthenes", file: "weighing-the-earth.html", blurb: "Use Cavendish's torsion balance to find G, then Eratosthenes' shadows to find Earth's radius and calculate Earth's mass." },
        { title: "Satellite Orbits: Geostationary vs Geosynchronous", file: "satellite-orbits.html", blurb: "Launch satellites at different speeds, compare geostationary and geosynchronous orbits, and solve orbit problems. Ends with drag and Kessler syndrome." },
        { title: "Coulomb's Law: The Torsion Balance", file: "coulombs-law.html", blurb: "Charge the spheres in Coulomb's torsion balance and twist the wire to measure the electric force, then find where a charge sits in equilibrium add Coulomb forces in two dimensions, and count the electrons on two charged balloons." },
        { title: "Electric Fields: ε Fields vs g Fields", file: "electric-fields.html", blurb: "Compare the field around a charge with Earth's g field using a test charge and test mass." },
        { title: "Uniform vs. Non-uniform E Fields", file: "uniform-vs-nonuniform-e-fields.html", blurb: "Probe the uniform ε field between charged parallel plates, then drag two point charges around and record sensor readings to see that their field is never uniform." },
        { title: "Electric Potential", file: "electric-potential.html", blurb: "Use a detector to read the electric potential V around a charge Q, add a positive or negative test charge to see force and potential energy appear, and find the potential difference (voltage) between two points." },
        { title: "Practice Problems: Universal Gravitation & Orbits", file: "gravitation-practice-problems.html", blurb: "Endless practice questions on the force of gravity, field strength, orbital speed and period, and geosynchronous orbits at three spice levels. Look up data on the formula sheet, then check your answer or see a worked solution." },
        { title: "Practice Problems: Electric Fields", file: "electric-fields-practice-problems.html", blurb: "Randomized practice on Coulomb's law, electric fields, potential, potential energy, parallel plates and moving charges at four spice levels. Look up constants on the formula sheet, then check your answer or see a worked solution." }
      ]},
      { id: "light", name: "The Wave Nature of Light", sims: [] },
      { id: "modern-physics", name: "Revolutions in Modern Physics", sims: [] }
    ]
  },
  sch4u1: {
    name: "SCH4U1", full: "Grade 12 Chemistry, University Preparation",
    units: [
      { id: "organic", name: "Organic Chemistry", sims: [] },
      { id: "structure-properties", name: "Structure and Properties of Matter", sims: [] },
      { id: "energy-rates", name: "Energy Changes and Rates of Reaction", sims: [
        { title: "Pull the Ions Apart", file: "pull-the-ions-apart.html", blurb: "Drag ions out of an NH₄NO₃ or CaCl₂ crystal and watch the water cool or warm as the potential energy changes." },
        { title: "Enthalpy of Solution Lab", file: "enthalpy-of-solution-lab.html", blurb: "Virtual coffee-cup calorimetry: dissolve a solid, collect temperature data, and find ΔH." },
        { title: "Enthalpy of Reaction Lab", file: "enthalpy-of-reaction-lab.html", blurb: "Coffee-cup calorimetry for six aqueous reactions to find ΔH per mole of the limiting reactant." },
        { title: "Collision Theory", file: "collision-theory-lab.html", blurb: "Rotate molecules and set the temperature to see how orientation and energy decide whether a collision reacts." },
        { title: "Factors Affecting Reaction Rates", file: "factors-affecting-rates.html", blurb: "After the rate factors lab, identify the factor in each experiment and watch the particle collisions behind it." },
        { title: "Method of Initial Rates", file: "rate-law-initial-rates.html", blurb: "Run trials changing one concentration at a time and measure initial rates to find the orders, k and the rate law." },
        { title: "Reaction Mechanisms", file: "reaction-mechanisms.html", blurb: "Step through elementary steps beside a potential energy diagram to find intermediates, catalysts and the rate-determining step." }
      ]},
      { id: "equilibrium", name: "Chemical Systems and Equilibrium", sims: [
        { title: "Introduction to Equilibrium Systems", file: "intro-to-equilibrium-systems.html", blurb: "Five real systems at dynamic equilibrium, shown at the macro and molecular scale. Students see both processes happening at the same rate." },
        { title: "Quantitative Changes in Equilibrium Systems", file: "quantitative-changes-in-equilibrium-systems.html", blurb: "Calculate K from equilibrium concentrations, then use K and an ICE table to find equilibrium concentrations and check them on the graph." },
        { title: "Le Châtelier's Principle", file: "le-chateliers-principle.html", blurb: "Disturb a gas equilibrium by changing concentration, pressure or temperature and watch the shift on a concentration vs time graph. Pause to predict before revealing the explanation." },
        { title: "Equilibrium Problem Practice", file: "equilibrium-problem-practice.html", blurb: "Endless random equilibrium problems at four difficulty levels covering K, ICE tables, Ksp and pH, with full worked solutions." },
        { title: "Introduction to Acids and Bases", file: "intro-to-acids-and-bases.html", blurb: "Compare Arrhenius and Brønsted–Lowry with moving ball-and-stick molecules, then see the difference between dissolving and ionizing." },
        { title: "Water as an Acid and Base", file: "water-as-an-acid-and-base.html", blurb: "Watch water molecules trade protons, then add acid or base and change the temperature to see [H₃O⁺] and [OH⁻] move like a seesaw while their product stays at Kw." },
        { title: "Ksp of Ca(OH)₂ Pre-Lab", file: "ksp-of-calcium-hydroxide-pre-lab.html", blurb: "For the Ksp of calcium hydroxide lab: add Ca(OH)₂ to water and zoom in to see the saturated solution at dynamic equilibrium, then see how CO₂ from the air affects the stock beaker and a pipetted sample." },
      ]},
      { id: "electrochemistry", name: "Electrochemistry", sims: [] }
    ]
  },
  "green-industries": {
    name: "THJ2O1", full: "Green Industries",
    units: [
      { id: "general", name: "Simulations", sims: [
        { title: "Reservoir Top-Up Calculator", file: "reservoir-top-up.html", blurb: "Measure the reservoir level and calculate how much water and Part A and Part B nutrient to add." }
      ]}
    ]
  }
};
