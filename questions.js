/*
  Career Point Hyderabad · Class 10 question bank
  ----------------------------------------------------
  To add or replace questions, edit only this file.

  Each question looks like this:
    { q: "Question text", o: ["option A", "option B", "option C", "option D"], a: 0, e: "short reason (optional)" }

    q  = question
    o  = the 4 options
    a  = which option is correct, counted from 0 (0 = first, 1 = second, 2 = third, 3 = fourth)
    e  = one-line explanation shown after the test (optional)
    y  = year or source label, e.g. "Mar 2023" (optional)
    fixed: true  = keep options in this order (use for "Both A and B" type options)

  Options are shuffled for each student unless fixed: true is set.

  community = the WhatsApp community link used by the "Join" buttons.
*/
window.QUESTION_BANK = {
  community: "https://wa.me/918019968822?text=Hi%2C%20I%20want%20to%20join%20the%20Career%20Point%20Class%2010%20WhatsApp%20community",
  subjects: [
  {
    id: "maths", name: "Mathematics", short: "Maths",
    chapters: [
      { name: "Real Numbers", questions: [
        { q: "log₂ 32 =", o: ["5", "4", "16", "6"], a: 0, e: "2⁵ = 32" },
        { q: "log₁₀ 0.01 =", o: ["−2", "2", "1/2", "−1/2"], a: 0, e: "0.01 = 10⁻²" },
        { q: "log₁₀ 0.001 =", o: ["−3", "3", "−2", "1/3"], a: 0, e: "0.001 = 10⁻³" },
        { q: "The value of log 1 to any base is", o: ["0", "1", "−1", "Not defined"], a: 0, e: "a⁰ = 1" },
        { q: "logₐ a =", o: ["1", "0", "a", "−1"], a: 0, e: "a¹ = a" },
        { q: "log 15 =", o: ["log 3 + log 5", "log 3 × log 5", "log 10 + log 5", "log 3 − log 5"], a: 0, e: "log xy = log x + log y" },
        { q: "log (x/y) =", o: ["log x − log y", "log x / log y", "log x + log y", "log y − log x"], a: 0 },
        { q: "log xⁿ =", o: ["n log x", "(log x)ⁿ", "log n + log x", "x log n"], a: 0 },
        { q: "If log₂ x = 4, then x =", o: ["16", "8", "6", "2"], a: 0, e: "x = 2⁴" },
        { q: "log₃ 81 =", o: ["4", "3", "27", "9"], a: 0, e: "3⁴ = 81" },
        { q: "log₁₀ 1000 =", o: ["3", "2", "4", "100"], a: 0 },
        { q: "The exponential form of log₂ 8 = 3 is", o: ["2³ = 8", "3² = 8", "8³ = 2", "2⁸ = 3"], a: 0 },
        { q: "log₁₀ 2 + log₁₀ 5 =", o: ["1", "7", "log 7", "10"], a: 0, e: "log 2 + log 5 = log 10 = 1" },
        { q: "log₂ (1/8) =", o: ["−3", "3", "1/3", "−1/3"], a: 0, e: "1/8 = 2⁻³" },
        { q: "log 8 / log 2 =", o: ["3", "4", "log 4", "log 6"], a: 0, e: "log 8 = 3 log 2" },
        { q: "The decimal expansion of 7/16 is", o: ["Terminating", "Non-terminating repeating", "Non-terminating non-repeating", "Cannot say"], a: 0, e: "16 = 2⁴" },
        { q: "Which of these has a terminating decimal expansion?", o: ["13/125", "7/6", "2/15", "11/30"], a: 0, e: "125 = 5³" },
        { q: "After how many decimal places does 13/3125 terminate?", o: ["5", "4", "3", "6"], a: 0, e: "3125 = 5⁵" },
        { q: "The decimal expansion of 17/8 is", o: ["2.125", "2.0125", "2.215", "Non-terminating repeating"], a: 0 },
        { q: "0.375 in p/q form is", o: ["3/8", "3/5", "375/100", "5/8"], a: 0 },
        { q: "0.3333… (0.3 bar) in p/q form is", o: ["1/3", "3/10", "33/100", "1/30"], a: 0 },
        { q: "A rational number p/q has a terminating decimal expansion when q is of the form", o: ["2ⁿ 5ᵐ", "3ⁿ 5ᵐ", "2ⁿ 3ᵐ", "7ⁿ"], a: 0 },
        { q: "If HCF(a, b) = 12 and a × b = 1800, then LCM(a, b) =", o: ["150", "1788", "1812", "21600"], a: 0, e: "LCM = (a × b) / HCF" },
        { q: "HCF of 12 and 18 is", o: ["6", "3", "36", "2"], a: 0 },
        { q: "LCM of 12 and 18 is", o: ["36", "6", "216", "72"], a: 0 },
        { q: "HCF × LCM of 26 and 91 =", o: ["2366", "117", "182", "13"], a: 0, e: "HCF × LCM = product of the numbers" },
        { q: "The prime factorisation of 140 is", o: ["2² × 5 × 7", "2 × 5 × 7", "2³ × 5 × 7", "2² × 35"], a: 0 },
        { q: "The HCF of two consecutive integers is", o: ["1", "0", "2", "Their product"], a: 0 },
        { q: "In Euclid's division lemma a = bq + r, the remainder r satisfies", o: ["0 ≤ r < b", "0 < r ≤ b", "0 ≤ r ≤ b", "r > b"], a: 0, fixed: true },
        { q: "\"Every composite number can be written as a product of primes\" is the", o: ["Fundamental Theorem of Arithmetic", "Euclid's division lemma", "Pythagoras theorem", "Division algorithm for polynomials"], a: 0 },
        { q: "Which of these is irrational?", o: ["√5", "√9", "0.25", "22/7"], a: 0 },
        { q: "2 + √3 is", o: ["Irrational", "Rational", "An integer", "A natural number"], a: 0 },
        { q: "π is", o: ["Irrational", "Rational", "Equal to 22/7", "An integer"], a: 0, e: "22/7 is only an approximation of π" },
        { q: "The product of a non-zero rational number and an irrational number is", o: ["Irrational", "Rational", "Zero", "An integer"], a: 0 },
        { q: "If a prime p divides a², then p divides", o: ["a", "a³ only", "2a only", "None of these"], a: 0 },
        { q: "4ⁿ (n a natural number) can never end with the digit", o: ["0", "4", "6", "Any even digit"], a: 0, e: "4ⁿ has no factor 5" },
        { q: "LCM of 2³ × 3 and 2 × 3² is", o: ["2³ × 3²", "2 × 3", "2⁴ × 3³", "2² × 3²"], a: 0 },
        { q: "The smallest prime number is", o: ["2", "1", "3", "0"], a: 0 },
        { q: "0.1010010001… is", o: ["Irrational", "Rational", "Terminating", "Repeating"], a: 0 },
        { q: "HCF of 96 and 404 is", o: ["4", "8", "12", "2"], a: 0, e: "96 = 2⁵ × 3, 404 = 2² × 101" }
      ]},
      { name: "Sets", questions: [
        { q: "If A = {1, 2, 3} and B = {3, 4}, then A ∪ B =", o: ["{1, 2, 3, 4}", "{3}", "{1, 2}", "{1, 2, 3, 3, 4}"], a: 0 },
        { q: "The number of subsets of a set with 3 elements is", o: ["8", "6", "3", "9"], a: 0, e: "2³ = 8" },
        { q: "A ∩ φ =", o: ["φ", "A", "U", "{0}"], a: 0 },
        { q: "If A ⊂ B, then A ∪ B =", o: ["B", "A", "φ", "A ∩ B"], a: 0 }
      ]},
      { name: "Polynomials", questions: [
        { q: "The zeroes of x² − 5x + 6 are", o: ["2, 3", "−2, −3", "1, 6", "−1, 6"], a: 0, e: "x² − 5x + 6 = (x − 2)(x − 3)" },
        { q: "The sum of the zeroes of 2x² − 8x + 6 is", o: ["4", "3", "−4", "−3"], a: 0, e: "Sum = −b/a = 8/2" },
        { q: "The maximum number of zeroes a cubic polynomial can have is", o: ["3", "2", "1", "4"], a: 0 },
        { q: "If 2 is a zero of x² − kx + 6, then k =", o: ["5", "−5", "3", "6"], a: 0, e: "4 − 2k + 6 = 0, so k = 5" }
      ]},
      { name: "Pair of Linear Equations in Two Variables", questions: [
        { q: "The lines 2x + 3y = 5 and 4x + 6y = 10 are", o: ["Coincident", "Parallel", "Intersecting at one point", "Perpendicular"], a: 0, e: "a₁/a₂ = b₁/b₂ = c₁/c₂ = 1/2" },
        { q: "The solution of x + y = 5 and x − y = 1 is", o: ["(3, 2)", "(2, 3)", "(4, 1)", "(1, 4)"], a: 0 },
        { q: "A pair of linear equations has no solution when", o: ["a₁/a₂ = b₁/b₂ ≠ c₁/c₂", "a₁/a₂ ≠ b₁/b₂", "a₁/a₂ = b₁/b₂ = c₁/c₂", "a₁ = a₂"], a: 0, fixed: true },
        { q: "For what value of k do 3x + ky = 5 and 6x + 8y = 7 have no solution?", o: ["4", "8", "6", "2"], a: 0, e: "3/6 = k/8, so k = 4" }
      ]},
      { name: "Quadratic Equations", questions: [
        { q: "The discriminant of 2x² − 4x + 3 = 0 is", o: ["−8", "8", "40", "−40"], a: 0, e: "b² − 4ac = 16 − 24" },
        { q: "The roots of x² − 9 = 0 are", o: ["±3", "3 only", "±9", "±81"], a: 0 },
        { q: "If the discriminant of a quadratic equation is zero, its roots are", o: ["Real and equal", "Real and distinct", "Not real", "Zero"], a: 0 },
        { q: "If x² − 2x + k = 0 has equal roots, then k =", o: ["1", "2", "−1", "4"], a: 0, e: "4 − 4k = 0" }
      ]},
      { name: "Progressions", questions: [
        { q: "The 10th term of the AP 2, 7, 12, … is", o: ["47", "52", "45", "50"], a: 0, e: "a + 9d = 2 + 45" },
        { q: "The common ratio of the GP 3, 6, 12, … is", o: ["2", "3", "1/2", "6"], a: 0 },
        { q: "The sum of the first 10 terms of 1, 3, 5, 7, … is", o: ["100", "55", "110", "90"], a: 0, e: "Sum of first n odd numbers = n²" },
        { q: "The nth term of the AP 5, 3, 1, … is", o: ["7 − 2n", "5 − 2n", "2n + 3", "3 − 2n"], a: 0 }
      ]},
      { name: "Coordinate Geometry", questions: [
        { q: "The distance between (0, 0) and (3, 4) is", o: ["5", "7", "25", "1"], a: 0, e: "√(9 + 16)" },
        { q: "The midpoint of (2, 3) and (4, 7) is", o: ["(3, 5)", "(6, 10)", "(1, 2)", "(3, 4)"], a: 0 },
        { q: "The slope of the line joining (1, 2) and (3, 8) is", o: ["3", "1/3", "2", "6"], a: 0, e: "(8 − 2)/(3 − 1)" },
        { q: "The centroid of the triangle with vertices (1, 2), (3, 4), (5, 6) is", o: ["(3, 4)", "(9, 12)", "(4, 3)", "(2, 3)"], a: 0 }
      ]},
      { name: "Similar Triangles", questions: [
        { q: "Sides of two similar triangles are in the ratio 2 : 3. Their areas are in the ratio", o: ["4 : 9", "2 : 3", "8 : 27", "3 : 2"], a: 0 },
        { q: "Which set of sides forms a right-angled triangle?", o: ["6, 8, 10", "4, 5, 6", "2, 3, 4", "5, 6, 7"], a: 0, e: "6² + 8² = 10²" },
        { q: "In ΔABC, DE ∥ BC. If AD/DB = 2/3 and AE = 4 cm, then EC =", o: ["6 cm", "8 cm", "2.67 cm", "10 cm"], a: 0, e: "Basic proportionality theorem" },
        { q: "The Basic Proportionality Theorem is also called", o: ["Thales theorem", "Pythagoras theorem", "Euclid's lemma", "Fundamental theorem of arithmetic"], a: 0 }
      ]},
      { name: "Tangents and Secants to a Circle", questions: [
        { q: "How many tangents can be drawn to a circle from an external point?", o: ["2", "1", "0", "Infinitely many"], a: 0 },
        { q: "The angle between a tangent and the radius at the point of contact is", o: ["90°", "60°", "45°", "180°"], a: 0 },
        { q: "A point is 13 cm from the centre of a circle of radius 5 cm. The length of the tangent from it is", o: ["12 cm", "8 cm", "18 cm", "√194 cm"], a: 0, e: "√(13² − 5²)" },
        { q: "A line that meets a circle at two points is called a", o: ["Secant", "Tangent", "Chord", "Radius"], a: 0 }
      ]},
      { name: "Mensuration", questions: [
        { q: "The volume of a cylinder of radius 7 cm and height 10 cm is (π = 22/7)", o: ["1540 cm³", "440 cm³", "154 cm³", "3080 cm³"], a: 0 },
        { q: "The curved surface area of a cone is", o: ["πrl", "πr²h", "2πrh", "⅓πr²h"], a: 0 },
        { q: "The volume of a sphere of radius r is", o: ["⁴⁄₃ πr³", "4πr²", "⅔ πr³", "3πr²"], a: 0 },
        { q: "The volume of a hemisphere of radius 3 cm is", o: ["18π cm³", "36π cm³", "27π cm³", "9π cm³"], a: 0, e: "⅔ × π × 27" }
      ]},
      { name: "Trigonometry", questions: [
        { q: "sin²θ + cos²θ =", o: ["1", "0", "2", "tan²θ"], a: 0 },
        { q: "tan 45° =", o: ["1", "0", "√3", "1/√3"], a: 0 },
        { q: "If sin A = 3/5 (A acute), then cos A =", o: ["4/5", "3/4", "5/4", "5/3"], a: 0 },
        { q: "sin 30° × cos 60° =", o: ["1/4", "1/2", "3/4", "1"], a: 0, e: "½ × ½" }
      ]},
      { name: "Applications of Trigonometry", questions: [
        { q: "From a point 30 m from the foot of a tower, the angle of elevation of its top is 45°. The height of the tower is", o: ["30 m", "15 m", "30√3 m", "10√3 m"], a: 0, e: "tan 45° = h/30" },
        { q: "When we look up at an object, the angle between the line of sight and the horizontal is the", o: ["Angle of elevation", "Angle of depression", "Right angle", "Reflex angle"], a: 0 },
        { q: "A 10 m ladder makes 60° with the ground. The height it reaches on the wall is", o: ["5√3 m", "5 m", "10√3 m", "20 m"], a: 0, e: "10 × sin 60°" },
        { q: "The shadow of a pole is equal to its height. The sun's angle of elevation is", o: ["45°", "30°", "60°", "90°"], a: 0 }
      ]},
      { name: "Probability", questions: [
        { q: "The probability of a sure event is", o: ["1", "0", "½", "−1"], a: 0 },
        { q: "A die is thrown once. The probability of getting an even number is", o: ["1/2", "1/3", "1/6", "2/3"], a: 0 },
        { q: "If P(E) = 0.3, then P(not E) =", o: ["0.7", "0.3", "1.3", "0"], a: 0 },
        { q: "One card is drawn from a pack of 52. The probability that it is a king is", o: ["1/13", "1/52", "1/4", "4/13"], a: 0 }
      ]},
      { name: "Statistics", questions: [
        { q: "The mean of the first 5 natural numbers is", o: ["3", "2.5", "5", "15"], a: 0 },
        { q: "The median of 2, 5, 7, 9, 11 is", o: ["7", "5", "9", "6.8"], a: 0 },
        { q: "The empirical relation between mean, median and mode is", o: ["3 Median = Mode + 2 Mean", "3 Mean = Mode + 2 Median", "Mode = Mean + Median", "2 Median = Mode + Mean"], a: 0 },
        { q: "An ogive is used to find the", o: ["Median", "Mean", "Mode", "Range"], a: 0 }
      ]}
    ]
  },
  {
    id: "ps", name: "Physical Science", short: "Physics & Chemistry",
    chapters: [
      { name: "Reflection of Light at Curved Surfaces", questions: [
        { q: "A concave mirror has radius of curvature 20 cm. Its focal length is", o: ["10 cm", "20 cm", "40 cm", "5 cm"], a: 0, e: "f = R/2" },
        { q: "The mirror used as a rear-view mirror in vehicles is", o: ["Convex", "Concave", "Plane", "Cylindrical"], a: 0 },
        { q: "The image formed by a convex mirror is always", o: ["Virtual, erect and diminished", "Real and inverted", "Virtual and magnified", "Real and same size"], a: 0 },
        { q: "An object at the centre of curvature of a concave mirror forms an image that is", o: ["At C, real, inverted, same size", "At F, highly diminished", "Behind the mirror, virtual", "At infinity"], a: 0 }
      ]},
      { name: "Chemical Equations", questions: [
        { q: "Which equation is balanced?", o: ["2H₂ + O₂ → 2H₂O", "H₂ + O₂ → H₂O", "H₂ + O₂ → 2H₂O", "2H₂ + 2O₂ → H₂O"], a: 0 },
        { q: "We balance chemical equations to obey the law of", o: ["Conservation of mass", "Definite proportions", "Multiple proportions", "Gaseous volumes"], a: 0 },
        { q: "CaCO₃ → CaO + CO₂ is a", o: ["Decomposition reaction", "Combination reaction", "Displacement reaction", "Double displacement reaction"], a: 0 },
        { q: "CaO + H₂O → Ca(OH)₂ is a", o: ["Combination reaction", "Decomposition reaction", "Displacement reaction", "Double displacement reaction"], a: 0 },
        { q: "Adding water to quick lime is", o: ["Exothermic", "Endothermic", "A physical change", "A decomposition"], a: 0, e: "A lot of heat is released" },
        { q: "Zn + CuSO₄ → ZnSO₄ + Cu is a", o: ["Displacement reaction", "Combination reaction", "Decomposition reaction", "Double displacement reaction"], a: 0 },
        { q: "BaCl₂ + Na₂SO₄ → BaSO₄ + 2NaCl is a", o: ["Double displacement reaction", "Displacement reaction", "Combination reaction", "Decomposition reaction"], a: 0 },
        { q: "The white precipitate formed when BaCl₂ reacts with Na₂SO₄ is", o: ["BaSO₄", "NaCl", "BaCl₂", "Na₂SO₄"], a: 0 },
        { q: "The brown gas released on heating lead nitrate is", o: ["NO₂", "O₂", "N₂", "PbO"], a: 0, e: "2Pb(NO₃)₂ → 2PbO + 4NO₂ + O₂" },
        { q: "When an iron nail is kept in copper sulphate solution, the blue colour changes to", o: ["Light green", "Red", "Colourless", "Yellow"], a: 0, e: "FeSO₄ is formed" },
        { q: "Fe + CuSO₄ → FeSO₄ + Cu happens because iron is", o: ["More reactive than copper", "Less reactive than copper", "A non-metal", "Heavier than copper"], a: 0 },
        { q: "Silver chloride turns grey in sunlight. This is a", o: ["Photochemical decomposition", "Thermal decomposition", "Combination reaction", "Double displacement"], a: 0, e: "2AgCl → 2Ag + Cl₂" },
        { q: "In the electrolysis of water, the volume ratio of hydrogen to oxygen is", o: ["2 : 1", "1 : 2", "1 : 1", "8 : 1"], a: 0 },
        { q: "Decomposition reactions are generally", o: ["Endothermic", "Exothermic", "Neither", "Very fast"], a: 0, e: "They need heat, light or electricity" },
        { q: "Oxidation means", o: ["Gain of oxygen", "Loss of oxygen", "Gain of hydrogen", "Gain of electrons"], a: 0 },
        { q: "Reduction means", o: ["Loss of oxygen", "Gain of oxygen", "Loss of hydrogen", "Loss of electrons"], a: 0 },
        { q: "In CuO + H₂ → Cu + H₂O, the substance reduced is", o: ["CuO", "H₂", "Cu", "H₂O"], a: 0 },
        { q: "In CuO + H₂ → Cu + H₂O, the oxidising agent is", o: ["CuO", "H₂", "Cu", "H₂O"], a: 0, e: "CuO gives oxygen to H₂" },
        { q: "The chemical formula of rust is", o: ["Fe₂O₃·xH₂O", "Fe₃O₄", "FeO", "FeSO₄"], a: 0 },
        { q: "Rusting of iron needs", o: ["Air and moisture", "Only air", "Only water", "Only heat"], a: 0 },
        { q: "Coating iron with zinc to prevent rusting is called", o: ["Galvanisation", "Electroplating with tin", "Alloying", "Annealing"], a: 0 },
        { q: "Rancidity is the", o: ["Oxidation of fats and oils", "Reduction of fats", "Rusting of iron", "Burning of fuel"], a: 0 },
        { q: "Chips packets are flushed with", o: ["Nitrogen", "Oxygen", "Hydrogen", "Carbon dioxide"], a: 0, e: "To stop oxidation (rancidity)" },
        { q: "Rusting of iron is an example of", o: ["Corrosion", "Rancidity", "Neutralisation", "Sublimation"], a: 0 },
        { q: "The black coating on silver articles is", o: ["Silver sulphide", "Silver oxide", "Silver chloride", "Silver nitrate"], a: 0 },
        { q: "The green coating on copper vessels is", o: ["Basic copper carbonate", "Copper oxide", "Copper sulphate", "Copper chloride"], a: 0 },
        { q: "Respiration is an", o: ["Exothermic reaction", "Endothermic reaction", "Displacement reaction", "Decomposition only"], a: 0 },
        { q: "In a chemical equation, (aq) means", o: ["Aqueous solution", "Acid", "Air", "Liquid"], a: 0 },
        { q: "A downward arrow (↓) written after a product shows", o: ["Precipitate", "Gas", "Heat", "Liquid"], a: 0 },
        { q: "In 3Fe + 4H₂O → Fe₃O₄ + 4H₂, the coefficient of H₂O is", o: ["4", "3", "2", "1"], a: 0 },
        { q: "To balance x Al + y O₂ → 2Al₂O₃, the values of x and y are", o: ["4 and 3", "2 and 3", "4 and 2", "3 and 4"], a: 0 },
        { q: "Magnesium ribbon burns with a dazzling white flame and forms", o: ["Magnesium oxide", "Magnesium hydroxide", "Magnesium carbonate", "Magnesium nitrate"], a: 0 },
        { q: "NaOH + HCl → NaCl + H₂O is a", o: ["Neutralisation reaction", "Combination reaction", "Decomposition reaction", "Displacement reaction"], a: 0 },
        { q: "The gas released when zinc reacts with dilute sulphuric acid is", o: ["Hydrogen", "Oxygen", "Sulphur dioxide", "Carbon dioxide"], a: 0 },
        { q: "Heating potassium chlorate (2KClO₃ → 2KCl + 3O₂) gives", o: ["Oxygen", "Chlorine", "Hydrogen", "Potassium"], a: 0 },
        { q: "The molar mass of water (H₂O) is", o: ["18 g", "16 g", "10 g", "20 g"], a: 0 },
        { q: "One mole of any gas at STP occupies", o: ["22.4 L", "11.2 L", "1 L", "44.8 L"], a: 0 },
        { q: "The number of moles in 44 g of CO₂ is", o: ["1", "2", "0.5", "44"], a: 0, e: "Molar mass of CO₂ = 44 g" },
        { q: "The Avogadro number is", o: ["6.022 × 10²³", "6.022 × 10²²", "3.011 × 10²³", "22.4"], a: 0 },
        { q: "Which is a physical change?", o: ["Melting of ice", "Rusting of iron", "Burning of paper", "Souring of milk"], a: 0 }
      ]},
      { name: "Acids, Bases and Salts", questions: [
        { q: "The pH of pure water is", o: ["7", "0", "14", "1"], a: 0 },
        { q: "Turmeric indicator turns red in a", o: ["Base", "Acid", "Neutral solution", "Salt solution"], a: 0 },
        { q: "The chemical formula of baking soda is", o: ["NaHCO₃", "Na₂CO₃", "NaOH", "CaOCl₂"], a: 0 },
        { q: "When an acid reacts with a metal, the gas released is", o: ["Hydrogen", "Oxygen", "Carbon dioxide", "Nitrogen"], a: 0 }
      ]},
      { name: "Refraction of Light at Curved Surfaces", questions: [
        { q: "The focal length of a lens of power +2 D is", o: ["50 cm", "2 cm", "20 cm", "200 cm"], a: 0, e: "f = 1/P = 0.5 m" },
        { q: "A convex lens is also called a", o: ["Converging lens", "Diverging lens", "Plane lens", "Cylindrical lens"], a: 0 },
        { q: "The SI unit of power of a lens is", o: ["Dioptre", "Metre", "Watt", "Joule"], a: 0 },
        { q: "An object at 2F₁ of a convex lens forms an image at", o: ["2F₂, same size", "F₂, diminished", "Infinity", "Between F₂ and 2F₂"], a: 0 }
      ]},
      { name: "Human Eye and Colourful World", questions: [
        { q: "The least distance of distinct vision for a normal eye is", o: ["25 cm", "25 m", "2.5 cm", "250 cm"], a: 0 },
        { q: "Myopia is corrected using a", o: ["Concave lens", "Convex lens", "Bifocal lens", "Plane glass"], a: 0 },
        { q: "Splitting of white light into its colours is called", o: ["Dispersion", "Reflection", "Scattering", "Diffraction"], a: 0 },
        { q: "The sky appears blue due to", o: ["Scattering of light", "Reflection of light", "Dispersion of light", "Refraction of light"], a: 0 }
      ]},
      { name: "Structure of Atom", questions: [
        { q: "The maximum number of electrons in the M shell (n = 3) is", o: ["18", "8", "32", "9"], a: 0, e: "2n² = 18" },
        { q: "The electronic configuration of sodium (Z = 11) is", o: ["1s² 2s² 2p⁶ 3s¹", "1s² 2s² 2p⁷", "1s² 2s² 2p⁵ 3s²", "1s² 2s¹ 2p⁶ 3s²"], a: 0 },
        { q: "For a p-orbital, the orbital quantum number (l) is", o: ["1", "0", "2", "3"], a: 0 },
        { q: "\"An orbital can hold at most two electrons with opposite spins\" is", o: ["Pauli's exclusion principle", "Hund's rule", "Aufbau principle", "Heisenberg's principle"], a: 0 }
      ]},
      { name: "Classification of Elements – Periodic Table", questions: [
        { q: "The modern periodic law is based on", o: ["Atomic number", "Atomic mass", "Number of neutrons", "Density"], a: 0 },
        { q: "The number of groups in the modern periodic table is", o: ["18", "7", "8", "16"], a: 0 },
        { q: "The most electronegative element is", o: ["Fluorine", "Chlorine", "Oxygen", "Nitrogen"], a: 0 },
        { q: "Across a period from left to right, atomic radius", o: ["Decreases", "Increases", "Stays the same", "First increases then decreases"], a: 0 }
      ]},
      { name: "Chemical Bonding", questions: [
        { q: "The bond in NaCl is", o: ["Ionic", "Covalent", "Metallic", "Hydrogen"], a: 0 },
        { q: "The bond angle in a water molecule is about", o: ["104° 31′", "109° 28′", "120°", "180°"], a: 0 },
        { q: "The shape of a methane (CH₄) molecule is", o: ["Tetrahedral", "Linear", "Trigonal planar", "Bent"], a: 0 },
        { q: "The bond between the two atoms in N₂ is a", o: ["Triple bond", "Double bond", "Single bond", "Ionic bond"], a: 0 }
      ]},
      { name: "Electric Current", questions: [
        { q: "Ohm's law is", o: ["V = IR", "V = I/R", "P = VI", "R = VI"], a: 0 },
        { q: "Three 2 Ω resistors are connected in series. The total resistance is", o: ["6 Ω", "2/3 Ω", "2 Ω", "8 Ω"], a: 0 },
        { q: "Two 6 Ω resistors are connected in parallel. The total resistance is", o: ["3 Ω", "12 Ω", "6 Ω", "1/3 Ω"], a: 0 },
        { q: "The SI unit of resistivity is", o: ["Ohm-metre", "Ohm", "Ohm per metre", "Volt"], a: 0 }
      ]},
      { name: "Electromagnetism", questions: [
        { q: "An electric motor converts", o: ["Electrical energy into mechanical energy", "Mechanical energy into electrical energy", "Heat into electrical energy", "Light into electrical energy"], a: 0 },
        { q: "The SI unit of magnetic flux is", o: ["Weber", "Tesla", "Henry", "Gauss"], a: 0 },
        { q: "The direction of the magnetic field around a straight current-carrying wire is given by", o: ["Right-hand thumb rule", "Fleming's left-hand rule", "Lenz's law", "Ohm's law"], a: 0 },
        { q: "The force on a charge q moving with velocity v perpendicular to field B is", o: ["qvB", "qB/v", "qv/B", "vB/q"], a: 0 }
      ]},
      { name: "Principles of Metallurgy", questions: [
        { q: "The ore of aluminium is", o: ["Bauxite", "Haematite", "Galena", "Cinnabar"], a: 0 },
        { q: "Froth floatation is used to concentrate", o: ["Sulphide ores", "Oxide ores", "Carbonate ores", "Halide ores"], a: 0 },
        { q: "Heating an ore strongly in the absence of air is called", o: ["Calcination", "Roasting", "Smelting", "Refining"], a: 0 },
        { q: "In the thermite process, Fe₂O₃ is reduced by", o: ["Aluminium", "Carbon", "Hydrogen", "Sodium"], a: 0 }
      ]},
      { name: "Carbon and its Compounds", questions: [
        { q: "The general formula of alkanes is", o: ["CₙH₂ₙ₊₂", "CₙH₂ₙ", "CₙH₂ₙ₋₂", "CₙHₙ"], a: 0 },
        { q: "The formula of ethanoic acid is", o: ["CH₃COOH", "C₂H₅OH", "HCHO", "CH₄"], a: 0 },
        { q: "The functional group of alcohols is", o: ["–OH", "–CHO", "–COOH", "–CO–"], a: 0 },
        { q: "The process of making soap is called", o: ["Saponification", "Esterification", "Hydrogenation", "Fermentation"], a: 0 }
      ]}
    ]
  },
  {
    id: "bio", name: "Biological Science", short: "Biology",
    chapters: [
      { name: "Nutrition", questions: [
        { q: "The gas released during photosynthesis is", o: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"], a: 0 },
        { q: "Photosynthesis takes place in the", o: ["Chloroplast", "Mitochondria", "Nucleus", "Ribosome"], a: 0 },
        { q: "Scurvy is caused by the deficiency of", o: ["Vitamin C", "Vitamin A", "Vitamin D", "Vitamin K"], a: 0 },
        { q: "Bile juice is produced by the", o: ["Liver", "Pancreas", "Stomach", "Gall bladder"], a: 0, e: "Bile is made in the liver and stored in the gall bladder" }
      ]},
      { name: "Respiration", questions: [
        { q: "Anaerobic respiration in yeast produces", o: ["Ethanol and CO₂", "Lactic acid", "Water and CO₂", "Oxygen"], a: 0 },
        { q: "The energy currency of the cell is", o: ["ATP", "DNA", "Glucose", "NADH"], a: 0 },
        { q: "Glycolysis takes place in the", o: ["Cytoplasm", "Mitochondria", "Nucleus", "Chloroplast"], a: 0 },
        { q: "Gaseous exchange in woody stems takes place through", o: ["Lenticels", "Stomata", "Root hairs", "Xylem"], a: 0 }
      ]},
      { name: "Transportation", questions: [
        { q: "Water is transported in plants by", o: ["Xylem", "Phloem", "Cambium", "Cortex"], a: 0 },
        { q: "Normal blood pressure of a healthy adult is", o: ["120/80 mm Hg", "80/120 mm Hg", "140/100 mm Hg", "100/60 mm Hg"], a: 0 },
        { q: "Blood vessels that carry blood away from the heart are", o: ["Arteries", "Veins", "Capillaries", "Lymph vessels"], a: 0 },
        { q: "The number of chambers in the human heart is", o: ["4", "2", "3", "5"], a: 0 }
      ]},
      { name: "Excretion", questions: [
        { q: "The structural and functional unit of the kidney is the", o: ["Nephron", "Neuron", "Alveolus", "Villus"], a: 0 },
        { q: "Urea is formed in the", o: ["Liver", "Kidney", "Bladder", "Lungs"], a: 0 },
        { q: "The artificial kidney process is called", o: ["Dialysis", "Filtration", "Osmosis", "Transfusion"], a: 0 },
        { q: "Which is an excretory product of plants?", o: ["Latex", "Starch", "Glucose", "Chlorophyll"], a: 0 }
      ]},
      { name: "Coordination", questions: [
        { q: "The structural and functional unit of the nervous system is the", o: ["Neuron", "Nephron", "Axon", "Synapse"], a: 0 },
        { q: "The hormone that controls blood sugar level is", o: ["Insulin", "Thyroxine", "Adrenaline", "Testosterone"], a: 0 },
        { q: "Growth of a plant towards light is called", o: ["Phototropism", "Geotropism", "Hydrotropism", "Thigmotropism"], a: 0 },
        { q: "The gland called the master gland is", o: ["Pituitary", "Thyroid", "Adrenal", "Pancreas"], a: 0 }
      ]},
      { name: "Reproduction", questions: [
        { q: "Amoeba reproduces by", o: ["Binary fission", "Budding", "Spore formation", "Fragmentation"], a: 0 },
        { q: "Budding is seen in", o: ["Hydra", "Amoeba", "Spirogyra", "Plasmodium"], a: 0 },
        { q: "The male sex hormone is", o: ["Testosterone", "Oestrogen", "Progesterone", "Insulin"], a: 0 },
        { q: "A plant that propagates through its leaves is", o: ["Bryophyllum", "Rose", "Potato", "Mango"], a: 0 }
      ]},
      { name: "Coordination in Life Processes", questions: [
        { q: "The wave-like movement of the alimentary canal is called", o: ["Peristalsis", "Osmosis", "Diffusion", "Digestion"], a: 0 },
        { q: "The enzyme present in saliva is", o: ["Salivary amylase", "Pepsin", "Trypsin", "Lipase"], a: 0 },
        { q: "The hormone that causes hunger signals is", o: ["Ghrelin", "Leptin", "Insulin", "Thyroxine"], a: 0 },
        { q: "The acid present in the stomach is", o: ["Hydrochloric acid", "Sulphuric acid", "Nitric acid", "Acetic acid"], a: 0 }
      ]},
      { name: "Heredity", questions: [
        { q: "The father of genetics is", o: ["Gregor Mendel", "Charles Darwin", "Lamarck", "Robert Hooke"], a: 0 },
        { q: "The phenotypic ratio in the F₂ generation of a monohybrid cross is", o: ["3 : 1", "1 : 2 : 1", "9 : 3 : 3 : 1", "1 : 1"], a: 0 },
        { q: "The sex of a child is decided by the chromosome from the", o: ["Father", "Mother", "Both parents", "Neither"], a: 0, e: "The father gives X or Y" },
        { q: "Mendel did his experiments on", o: ["Garden pea", "Rose", "Fruit fly", "Wheat"], a: 0 }
      ]},
      { name: "Our Environment", questions: [
        { q: "In a food chain, green plants are", o: ["Producers", "Primary consumers", "Decomposers", "Secondary consumers"], a: 0 },
        { q: "Increase in the concentration of pesticides like DDT along a food chain is called", o: ["Biomagnification", "Eutrophication", "Pollution", "Decomposition"], a: 0 },
        { q: "The ozone layer is mainly depleted by", o: ["CFCs", "Oxygen", "Nitrogen", "Water vapour"], a: 0 },
        { q: "About what percentage of energy passes from one trophic level to the next?", o: ["10%", "1%", "50%", "90%"], a: 0 }
      ]},
      { name: "Natural Resources", questions: [
        { q: "Which is a renewable resource?", o: ["Solar energy", "Coal", "Petroleum", "Natural gas"], a: 0 },
        { q: "The 3 Rs for saving the environment are", o: ["Reduce, Reuse, Recycle", "Read, Write, Recite", "Reduce, Remove, Refill", "Reuse, Remove, Repair"], a: 0 },
        { q: "Rainwater harvesting helps to", o: ["Recharge groundwater", "Increase soil erosion", "Reduce rainfall", "Pollute rivers"], a: 0 },
        { q: "Which is a fossil fuel?", o: ["Coal", "Wood", "Biogas", "Solar energy"], a: 0 }
      ]}
    ]
  }
  ]
};
