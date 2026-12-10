/* Original contrast sets. q contains all assumptions needed to answer. */
window.BANK = [
  {
    id: "mean-value", subject: "Math", title: "A corner changes the guarantee",
    a: {
      q: "For f(x) = x² on [−1, 1], does the Mean Value Theorem guarantee an interior point where the tangent slope equals the secant slope?",
      options: ["Yes, the hypotheses hold.", "No, a hypothesis fails."], answer: 0,
      why: "A polynomial is continuous on the closed interval and differentiable on its interior. Here the secant slope is 0 and f′(0) = 0."
    },
    b: {
      q: "For f(x) = |x| on [−1, 1], does the Mean Value Theorem guarantee an interior point where the tangent slope equals the secant slope?",
      options: ["Yes, the hypotheses hold.", "No, a hypothesis fails."], answer: 1,
      why: "The corner at 0 lies inside the interval. The secant is horizontal, while the derivative is −1 to the left of 0 and 1 to the right."
    },
    transfer: {
      q: "For g(x) = |x − 2| on [2, 5], does the Mean Value Theorem apply even though the full graph has a corner at 2?",
      options: ["No, the corner disqualifies it.", "Yes, the corner is at an endpoint."], answer: 1,
      why: "The theorem requires continuity at both endpoints and differentiability only on (2, 5). On this interval the graph is a straight segment with slope 1."
    },
    clue: "Locate each corner relative to the open interval. Endpoint continuity and interior differentiability are separate checks."
  },
  {
    id: "modular-cancel", subject: "Math", title: "When a factor can disappear",
    a: {
      q: "For integers x and y, 3x ≡ 3y (mod 8). Can you conclude x ≡ y (mod 8)?",
      options: ["Cancellation can lose solutions.", "Yes, cancel 3 and keep modulus 8."], answer: 1,
      why: "The factor 3 has an inverse modulo 8. Multiplying both sides by 3 works because 3 × 3 ≡ 1 (mod 8)."
    },
    b: {
      q: "For integers x and y, 2x ≡ 2y (mod 8). Can you conclude x ≡ y (mod 8)?",
      options: ["No, the modulus reduces to 4.", "Yes, cancel 2 and keep modulus 8."], answer: 0,
      why: "Here 8 divides 2(x − y), which only forces 4 to divide x − y. Take x = 4 and y = 0 for a counterexample modulo 8."
    },
    transfer: {
      q: "If 6x ≡ 6y (mod 15), which conclusion must hold?",
      options: ["x ≡ y (mod 5)", "x ≡ y (mod 15)"], answer: 0,
      why: "Divide the modulus by gcd(6, 15) = 3. Equivalently, 15 divides 6(x − y), so 5 divides 2(x − y) and hence x − y."
    },
    clue: "Compute the greatest common divisor of the factor and the modulus before cancelling."
  },
  {
    id: "quantifier-order", subject: "Math", title: "Who gets to choose second?",
    a: {
      q: "For every integer x, there exists an integer y such that y > x. Is the statement true?",
      options: ["True", "False"], answer: 0,
      why: "After you see x, you can pick y = x + 1. The witness y is allowed to depend on x."
    },
    b: {
      q: "There exists an integer y such that for every integer x, y > x. Is the statement true?",
      options: ["True", "False"], answer: 1,
      why: "One fixed y would have to exceed every integer. Choosing x = y breaks the strict inequality."
    },
    transfer: {
      q: "For every real radius r > 0, there exists a positive integer n with 1/n < r. May your choice of n depend on r?",
      options: ["No, the same n must work for every r.", "Yes, r is given before n is chosen."], answer: 1,
      why: "The universal choice of r comes first. An integer n greater than 1/r works for that particular radius."
    },
    clue: "Read quantifiers from left to right. A later witness can depend on an earlier choice."
  },
  {
    id: "stationary-point", subject: "Math", title: "A flat tangent can keep climbing",
    a: {
      q: "For f(x) = x³, the derivative vanishes at 0. Is 0 a local extremum?",
      options: ["Yes, a local minimum.", "No, it is neither a maximum nor a minimum."], answer: 1,
      why: "The derivative 3x² is positive on both sides. Values just left of 0 are negative and values just right of 0 are positive."
    },
    b: {
      q: "For f(x) = x⁴, the derivative vanishes at 0. Is 0 a local extremum?",
      options: ["Yes, a local minimum.", "No, it is neither a maximum nor a minimum."], answer: 0,
      why: "The derivative 4x³ changes from negative to positive. Every nearby nonzero input also gives a positive function value."
    },
    transfer: {
      q: "Suppose g is differentiable near c with g′(c) = 0. Immediately to the left g′ is positive, and immediately to the right g′ is negative. What occurs at c?",
      options: ["A local maximum", "A local minimum"], answer: 0,
      why: "The function climbs into c and descends away from c. The direction of the sign change determines the kind of extremum."
    },
    clue: "Check the sign of the first derivative on both sides of the candidate."
  },
  {
    id: "inverse-domain", subject: "Math", title: "Same formula, different domain",
    a: {
      q: "The function f(x) = x² has domain all real numbers and codomain [0, ∞). Does it have an inverse function on that whole codomain?",
      options: ["Yes", "No"], answer: 1,
      why: "The output 4 comes from both −2 and 2. An inverse function cannot give two different answers at the same input."
    },
    b: {
      q: "The function f(x) = x² has domain [0, ∞) and codomain [0, ∞). Does it have an inverse function on that whole codomain?",
      options: ["Yes", "No"], answer: 0,
      why: "Each nonnegative output has exactly one nonnegative square root. The inverse sends y to √y."
    },
    transfer: {
      q: "Now restrict x² to the domain (−∞, 0] with codomain [0, ∞). Which formula recovers the original input?",
      options: ["x = √y", "x = −√y"], answer: 1,
      why: "The original x is always nonpositive. For example, y = 9 came from x = −3 in the restricted domain."
    },
    clue: "An inverse must return a value in the original domain. Check which inputs can produce the same output."
  },
  {
    id: "racket-cons", subject: "CS", title: "A list inside a list",
    a: {
      q: "In Racket, what is (length (cons (list 1 2) (list 3 4)))?",
      options: ["3", "4"], answer: 0,
      why: "cons puts its first argument in as one element. The three top-level elements are (list 1 2), 3, and 4."
    },
    b: {
      q: "In Racket, what is (length (append (list 1 2) (list 3 4)))?",
      options: ["3", "4"], answer: 1,
      why: "append joins the two outer lists. The resulting top-level elements are 1, 2, 3, and 4."
    },
    transfer: {
      q: "In Racket, what is (length (cons empty empty))?",
      options: ["0", "1"], answer: 1,
      why: "The first empty is an element. The second empty is the tail. The result is a one-element list containing the empty list."
    },
    clue: "Draw one box per top-level element. cons adds one box even when that box contains a list."
  },
  {
    id: "binary-search", subject: "CS", title: "When half the array can go",
    a: {
      q: "An ascending array has 12 at its middle index. Searching for 19, can you safely discard every entry at or left of the middle?",
      options: ["No, 19 might still be there.", "Yes, 19 must lie to the right if present."], answer: 1,
      why: "Ascending order puts values at or left of the middle at most 12. None of those entries can equal 19."
    },
    b: {
      q: "An array in unknown order has 12 at its middle index. Searching for 19, can you safely discard every entry at or left of the middle?",
      options: ["No, 19 might still be there.", "Yes, 19 must lie to the right if present."], answer: 0,
      why: "Only the middle entry has been ruled out. For example, [19, 12, 4] has 19 on the left."
    },
    transfer: {
      q: "A descending array has 12 at its middle index. Searching for 19, which side can you discard along with the middle?",
      options: ["The right side", "The left side"], answer: 0,
      why: "Entries to the right are at most 12 in descending order. Any 19 must be on the left."
    },
    clue: "State precisely what the ordering guarantees about every value on the side you plan to discard."
  },
  {
    id: "python-alias", subject: "CS", title: "Two names, how many lists?",
    a: {
      q: "In Python, run a = [1], then b = a, then b.append(2). What does a contain?",
      options: ["[1, 2]", "[1]"], answer: 0,
      why: "Both names refer to the same list. append mutates that list, so the change is visible through either name."
    },
    b: {
      q: "In Python, run a = [1], then b = a.copy(), then b.append(2). What does a contain?",
      options: ["[1, 2]", "[1]"], answer: 1,
      why: "copy creates a distinct outer list. Appending to b changes only that outer list."
    },
    transfer: {
      q: "In Python, run a = [[1]], then b = a.copy(), then b[0].append(2). What is a?",
      options: ["[[1]]", "[[1, 2]]"], answer: 1,
      why: "A shallow copy duplicates only the outer list. The inner list is shared, and that inner object is the one being changed."
    },
    clue: "Draw an arrow from each name to its object. Identify exactly which object the operation changes."
  },
  {
    id: "graph-cost", subject: "CS", title: "Fewest hops or lowest fare?",
    a: {
      q: "In a finite graph, every edge costs $1. A goal is reachable. Does ordinary breadth-first search from the start guarantee a cheapest route to it?",
      options: ["Yes", "No"], answer: 0,
      why: "Breadth-first search discovers vertices in layers of increasing edge count. With a constant positive cost per edge, fewer edges means a lower fare."
    },
    b: {
      q: "In a finite graph, each edge costs either $1 or $10. A goal is reachable. Does ordinary breadth-first search from the start guarantee a cheapest route to it?",
      options: ["Yes", "No"], answer: 1,
      why: "A single $10 edge can reach the goal in fewer hops than two $1 edges. Ordinary breadth-first search prioritizes the number of edges."
    },
    transfer: {
      q: "Every train segment takes exactly 7 minutes and transfers take zero time. From a fixed station, will a path with the fewest segments also have minimum travel time?",
      options: ["Yes", "No"], answer: 0,
      why: "Total travel time equals 7 times the segment count. Multiplication by a fixed positive constant preserves the ordering of routes."
    },
    clue: "Compare what the algorithm minimizes with what the problem calls cheapest."
  },
  {
    id: "loop-growth", subject: "CS", title: "One changed update",
    a: {
      q: "For positive integer n, start i at 1. While i < n, do one unit of work and set i = i + 1. How does the iteration count grow as n increases?",
      options: ["Θ(log n)", "Θ(n)"], answer: 1,
      why: "The visited values are 1, 2, 3, …, n − 1, so the loop runs n − 1 times."
    },
    b: {
      q: "For positive integer n, start i at 1. While i < n, do one unit of work and set i = i × 2. How does the iteration count grow as n increases?",
      options: ["Θ(log n)", "Θ(n)"], answer: 0,
      why: "After k updates, i = 2ᵏ. The loop exits once 2ᵏ reaches n, after ⌈log₂ n⌉ iterations."
    },
    transfer: {
      q: "Starting at i = n for a positive integer n, repeatedly set i = floor(i / 3) while i > 0. How many updates does this take asymptotically?",
      options: ["Θ(n)", "Θ(log n)"], answer: 1,
      why: "Each update removes a factor of roughly three. For n ≥ 1, the exact count is ⌊log₃ n⌋ + 1."
    },
    clue: "Track the value after k iterations. Adding a fixed amount and multiplying by a fixed factor produce different growth."
  }
];
