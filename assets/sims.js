// THE ONLY FILE YOU EDIT WHEN ADDING A SIMULATION.
// 1. Put the .html file in the right course/unit folder.
// 2. Add one line to that unit's "sims" list below: { title, file, blurb }.
// Bump this number whenever a simulation file changes, so browsers load the new copy.
window.SIMS_VERSION = "202612031800";

window.COURSES = {
  sph4u1: {
    name: "SPH4U1", full: "Grade 12 Physics, University Preparation",
    units: [
      { id: "dynamics", name: "Dynamics", sims: [
        { title: "Ramp, Pulley & Static Friction", file: "static-friction-ramp.html", blurb: "Change the masses and see how static friction changes size and direction, with the FBD, graph, and math." }
      ]},
      { id: "energy-momentum", name: "Energy and Momentum", sims: [
        { title: "Spring Simple Harmonic Motion", file: "spring-shm.html", blurb: "Horizontal and vertical springs plus the circular-motion link, with vectors, energy bars, and graphs." },
        { title: "Impulse", file: "impulse.html", blurb: "Push an ocean liner sideways to steer it past an iceberg, and drop eggs on different surfaces to see how stopping time changes the force." },
        { title: "Cart Collision Lab", file: "cart-collision-lab.html", blurb: "Set the masses, velocities, and collision type (magnets, bumper, or velcro) for two dynamics carts and work through six guided trials on momentum and kinetic energy. An Explosions tab shows spring-loaded carts pushing apart." },
        { title: "Spring Energy Challenge", file: "spring-energy-challenge.html", blurb: "Random spring, friction and hill problems at four levels. Solve for the unknown with correct sig digs and units, with hints and worked solutions." },
        { title: "Conservation of Energy in Elastic Collisions", file: "elastic-collision-energy.html", blurb: "A cart hits a cart carrying a spring. Watch kinetic energy turn into elastic potential energy and back, with energy and velocity graphs, max compression, optional track friction, and random practice problems." }
      ]},
      { id: "fields", name: "Gravitational, Electric, and Magnetic Fields", sims: [
        { title: "Weighing the Earth: Cavendish and Eratosthenes", file: "weighing-the-earth.html", blurb: "Watch Cavendish's torsion balance from outside his garden shed (walk in and see why he didn't), read the period and shift off the graph to find G, then follow Eratosthenes' shadows to Earth's radius and calculate Earth's mass." },
        { title: "Satellite Orbits: Geostationary vs Geosynchronous", file: "satellite-orbits.html", blurb: "Launch a satellite too slow, too fast or just right and see why r must include the planet's radius. Compare geostationary and geosynchronous ground tracks, solve three orbit problems (Cassini, the ISS, Jupiter's mass from Io), and watch drag end low orbits and debris run away in a Kessler syndrome model." }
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
        { title: "Enthalpy of Solution Lab", file: "enthalpy-of-solution-lab.html", blurb: "Virtual coffee-cup calorimetry: measure mass and volume, dissolve the solid, and collect temperature data to find ΔH." },
        { title: "Enthalpy of Reaction Lab", file: "enthalpy-of-reaction-lab.html", blurb: "Coffee-cup calorimetry for six aqueous reactions: neutralization, precipitation, single displacement and an endothermic fizz. Find ΔH per mole of the limiting reactant." },
        { title: "Collision Theory", file: "collision-theory-lab.html", blurb: "Rotate the molecules and set the temperature to see how orientation and energy decide whether a collision reacts, with a live potential energy diagram." },
        { title: "Factors Affecting Reaction Rates", file: "factors-affecting-rates.html", blurb: "After the rate factors lab: identify the factor tested in each experiment, choose the explanation, then watch the particle collisions you couldn't see." },
        { title: "Method of Initial Rates", file: "rate-law-initial-rates.html", blurb: "Pick concentrations, mix the beakers, and run trials changing one concentration at a time, measure initial rates from tangents, then find the orders, k and the rate law. Includes a spectrophotometer pop-up." },
        { title: "Reaction Mechanisms", file: "reaction-mechanisms.html", blurb: "Watch elementary steps happen one at a time beside a linked potential energy diagram. Track intermediates and catalysts, find the rate-determining step, and judge whether a mechanism is plausible." }
      ]},
      { id: "equilibrium", name: "Chemical Systems and Equilibrium", sims: [
        { title: "Introduction to Equilibrium Systems", file: "intro-to-equilibrium-systems.html", blurb: "Five real systems at dynamic equilibrium (club soda, CaCO₃, sea ice, iodine, N₂O₄/NO₂) at macro and molecular scale. Molecules trade places across each boundary so students see both processes happening at the same rate. Classifications stay hidden until revealed." },
        { title: "Quantitative Changes in Equilibrium Systems", file: "quantitative-changes-in-equilibrium-systems.html", blurb: "Two activities on gas equilibria. Determining Equilibrium Constants: run the reaction and calculate K from equilibrium concentrations. Determining Equilibrium Concentrations: K is given, students solve an ICE table, type their answers and press Check to watch the graph settle on them. Includes heterogeneous equilibria (solids and liquids left out of K) and the 1000 × K approximation rule." },
        { title: "Le Châtelier's Principle", file: "le-chateliers-principle.html", blurb: "Disturb a gas equilibrium in a sealed piston vessel: add or remove gases, push the piston in, pump in argon, heat or cool. A concentration vs time graph draws each shift as it happens. Four reactions: Haber process, NO₂/N₂O₄ (colour change), H₂/I₂/HI and CO₂/H₂/CO/H₂O (no pressure effect). Pause to predict, with the explanation hidden until revealed." },
        { title: "Equilibrium Problem Practice", file: "equilibrium-problem-practice.html", blurb: "An endless worksheet of random equilibrium problems at four chili levels: K from equilibrium concentrations, ICE tables (square roots, approximations and the quadratic formula), Ksp, molar solubility with a common ion, choosing a salt to precipitate an ion, and the pH of strong, weak and conjugate acids and bases. Type the answer, pick the unit, and open a full worked solution with ICE tables." },
        { title: "Ksp and the Common Ion Effect", file: "ksp-common-ion-effect.html", blurb: "Start with distilled water and a conductivity probe, then add a slightly soluble salt from the reference table or a very soluble one like Na₂CO₃ to compare, at macro and (optional) molecular scale. Find Ksp from molar solubility, or find molar solubility from Ksp, then add a common ion and watch the precipitate form. Optional ion concentration graph; worked ICE-table solutions stay hidden until revealed." },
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
