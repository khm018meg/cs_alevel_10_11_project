export const INITIAL_LESSONS = [
  {
    id: "lesson-1",
    title: "Deep Learning: Backpropagation & Optimization Algorithms",
    subject: "Computer Science",
    subjectColor: "indigo",
    professor: "Prof. Andrew Ng",
    date: "2026-11-18",
    duration: "46:12",
    durationMinutes: 46,
    audioUrl: null,
    summary: {
      headline: "Core intuition and mathematical formulation behind backpropagation and adaptive learning rate optimizers.",
      keyPoints: [
        "Backpropagation is essentially recursive application of the multivariate chain rule across computational graphs.",
        "Vanishing and exploding gradients stem from deep layer matrix products; addressed via He/Xavier initialization, LayerNorm, and residual connections.",
        "Adaptive moment estimation (Adam) combines momentum (first moment / moving average of gradients) and RMSprop (second moment / uncentered variance of gradients).",
        "Weight decay (L2 regularization) modifies the loss landscape to penalize large weights, preventing overfitting in overparameterized networks."
      ],
      coreTerms: [
        { term: "Computational Graph", definition: "A directed acyclic graph representing mathematical operations, where nodes are operations and edges are tensors." },
        { term: "Jacobian Matrix", definition: "Matrix of all first-order partial derivatives of a vector-valued function." },
        { term: "Adam Optimizer", definition: "Adaptive Moment Estimation combining exponentially decaying average of past gradients and squared gradients." }
      ]
    },
    cornellNotes: {
      cues: [
        { cue: "What is the core idea of Backprop?", note: "Calculates the gradient of the loss function with respect to each weight via chain rule, flowing backwards from output to input." },
        { cue: "Why do vanishing gradients occur?", note: "Repeated multiplication of small derivatives (e.g. sigmoid derivative max 0.25) through many layers causes gradients in early layers to approach 0." },
        { cue: "How does Adam compare to standard SGD?", note: "SGD uses a fixed global learning rate; Adam maintains individual adaptive learning rates for each parameter scaled by gradient variance." },
        { cue: "Residual skip connections", note: "Allows gradients to flow directly backwards without attenuation (f(x) + x), enabling training of 100+ layer architectures." }
      ],
      summary: "Backpropagation enables efficient gradient calculation in O(N) operations relative to network size. Modern training relies on adaptive optimizers like AdamW alongside residual connections to maintain stable gradient dynamics across deep computational graphs."
    },
    flashcards: [
      {
        question: "What mathematical rule underpins the backpropagation algorithm?",
        answer: "The multivariate Chain Rule of calculus, applied systematically from output layer backward through the computational graph."
      },
      {
        question: "What are the two components combined in the Adam optimizer?",
        answer: "Momentum (first raw moment: exponentially decaying moving average of gradients) and RMSprop (second uncentered moment: moving average of squared gradients)."
      },
      {
        question: "Why do ReLU activation functions help mitigate the vanishing gradient problem?",
        answer: "For positive inputs (x > 0), the derivative of ReLU is exactly 1, preventing the continuous multiplication of fractional values that shrinks gradients in sigmoid/tanh."
      },
      {
        question: "What is the difference between L2 Regularization and Weight Decay in Adam?",
        answer: "In Adam, standard L2 regularization mixes with the adaptive second moment; AdamW fixes this by decoupling weight decay directly from gradient updates."
      }
    ],
    quiz: [
      {
        question: "In computational graphs, reverse-mode automatic differentiation is computationally preferred when:",
        options: [
          "The number of outputs is much greater than the number of inputs",
          "The function has a scalar output (loss) and many input parameters (weights)",
          "The network has fewer than 3 layers",
          "There are no non-linear activation functions"
        ],
        correctIndex: 1,
        explanation: "Neural network training involves a single scalar loss computed against millions of weight parameters. Reverse-mode automatic differentiation (backprop) evaluates all parameter gradients in one backward pass."
      },
      {
        question: "Which optimizer maintains both a first-moment vector (momentum) and a second-moment vector (velocity/variance)?",
        options: ["Vanilla SGD", "Adagrad", "Adam", "Momentum-only SGD"],
        correctIndex: 2,
        explanation: "Adam computes exponential moving averages of both the gradient (m_t) and squared gradient (v_t) to adjust step size per parameter."
      },
      {
        question: "What is the maximum derivative value of the standard Logistic Sigmoid function?",
        options: ["1.0", "0.5", "0.25", "0.1"],
        correctIndex: 2,
        explanation: "At z = 0, sigmoid(0) = 0.5, and its derivative is 0.5 * (1 - 0.5) = 0.25. When chained across 10 layers, 0.25^10 is under 10^-6, illustrating vanishing gradients."
      }
    ],
    transcript: [
      { time: "00:00", speaker: "Prof. Ng", text: "Welcome everyone. Today we're diving deep into the engine that powers modern deep learning: backpropagation." },
      { time: "05:14", speaker: "Prof. Ng", text: "Think of the computational graph not as an abstract diagram, but as an assembly line where each node computes its local Jacobian." },
      { time: "18:30", speaker: "Prof. Ng", text: "Notice what happens when you backpropagate through 50 layers of sigmoid functions. That 0.25 multiplier compounds and the gradient vanishes entirely." },
      { time: "32:10", speaker: "Prof. Ng", text: "This brings us to Adam optimizer. By keeping track of both the directional inertia (first moment) and scaling by gradient volatility (second moment), we get stable trajectories." }
    ]
  },
  {
    id: "lesson-2",
    title: "Macroeconomics: Monetary Policy, Central Banks & Inflation Dynamics",
    subject: "Economics",
    subjectColor: "amber",
    professor: "Dr. Elena Rostova",
    date: "2026-11-16",
    duration: "38:45",
    durationMinutes: 38,
    audioUrl: null,
    summary: {
      headline: "Comprehensive analysis of interest rate transmission channels, open market operations, and modern quantitative easing.",
      keyPoints: [
        "The Federal Reserve's primary policy tool is the Federal Funds Rate, influenced via interest on reserve balances (IORB) and overnight reverse repo rates (ON RRP).",
        "The transmission mechanism flows through credit markets, asset valuations, exchange rates, and aggregate demand before affecting the real economy with a 12-18 month lag.",
        "Supply-side vs Demand-pull inflation requires differentiated responses; raising rates compresses demand but cannot clear supply bottlenecks.",
        "Quantitative Easing (QE) expands central bank balance sheets to lower long-term yields when short-term nominal rates hit the Zero Lower Bound (ZLB)."
      ],
      coreTerms: [
        { term: "Taylor Rule", definition: "A monetary policy guideline linking policy rate adjustments to deviations in inflation from target and output from potential." },
        { term: "Zero Lower Bound (ZLB)", definition: "The nominal floor where standard short-term policy interest rates cannot easily be reduced below zero." },
        { term: "Transmission Mechanism", definition: "The chain of economic events through which monetary policy actions affect aggregate demand and inflation." }
      ]
    },
    cornellNotes: {
      cues: [
        { cue: "How do central banks target inflation?", note: "Central banks adjust overnight policy rates to influence borrowing costs throughout the commercial banking system." },
        { cue: "What causes monetary policy lags?", note: "Businesses and consumers take 12 to 18 months to renegotiate contracts, alter capital investment budgets, and adjust employment." },
        { cue: "Demand-pull vs Cost-push inflation", note: "Demand-pull occurs when spending outpaces productive capacity; cost-push occurs when input costs (energy, wages) spike independently." },
        { cue: "Unconventional tools post-2008", note: "Forward guidance (shaping rate expectations) and Quantitative Easing (purchasing sovereign bonds and mortgage-backed securities)." }
      ],
      summary: "Modern central banking orchestrates interest rates and liquidity to balance price stability (2% target) and maximum employment. Recognizing the distinction between demand and supply inflation is critical for avoiding policy-induced recessions."
    },
    flashcards: [
      {
        question: "What is the typical time lag for monetary policy rate hikes to fully impact the real economy?",
        answer: "Approximately 12 to 18 months (often described as 'long and variable lags')."
      },
      {
        question: "What is the primary objective of Quantitative Easing (QE)?",
        answer: "To reduce long-term interest rates and stimulate lending when short-term interest rates have reached the Zero Lower Bound (ZLB)."
      },
      {
        question: "How does an unexpected policy rate hike affect domestic currency value?",
        answer: "It generally causes the domestic currency to appreciate by attracting foreign yield-seeking capital, which reduces import inflation but dampens exports."
      }
    ],
    quiz: [
      {
        question: "When a central bank raises the reserve requirement or IORB rate, what is the expected immediate effect on commercial lending?",
        options: [
          "Commercial banks expand unsecured credit loans",
          "Interbank borrowing rates rise and credit availability tightens",
          "Bond yields immediately decrease across all maturities",
          "Foreign exchange reserves fall to zero"
        ],
        correctIndex: 1,
        explanation: "Higher IORB (Interest on Reserve Balances) incentivizes banks to hold risk-free funds at the central bank rather than lending, pushing interbank rates higher and tightening credit."
      },
      {
        question: "Which equation represents the standard Fisher Effect regarding interest rates?",
        options: [
          "Nominal Rate = Real Rate + Expected Inflation",
          "Nominal Rate = GDP Growth * Unemployment Rate",
          "Real Rate = Nominal Rate * Money Supply",
          "Real Rate = Current Inflation - Target Inflation"
        ],
        correctIndex: 0,
        explanation: "The Fisher equation states that the nominal interest rate equals the real interest rate plus the expected inflation rate: i = r + pi^e."
      }
    ],
    transcript: [
      { time: "00:00", speaker: "Dr. Rostova", text: "Today we explore the transmission mechanisms of monetary policy and how decisions made in boardroom meetings ripple through the global economy." },
      { time: "11:20", speaker: "Dr. Rostova", text: "Remember, the Federal Reserve does not directly set mortgage rates; it sets the price of overnight reserve balances, which banks pass along." },
      { time: "25:40", speaker: "Dr. Rostova", text: "When you hit the Zero Lower Bound, traditional tools fail. That is where balance sheet expansion and asset purchase programs step in." }
    ]
  },
  {
    id: "lesson-3",
    title: "Cellular Biology: Mitochondrial Chemiosmosis & ATP Synthesis",
    subject: "Biology",
    subjectColor: "emerald",
    professor: "Prof. Marcus Vance",
    date: "2026-11-12",
    duration: "52:08",
    durationMinutes: 52,
    audioUrl: null,
    summary: {
      headline: "Molecular mechanisms of the electron transport chain complexes (I-IV) and rotary catalysis in ATP Synthase.",
      keyPoints: [
        "NADH and FADH2 donate high-energy electrons to Complexes I and II, driving proton translocation into the mitochondrial intermembrane space.",
        "The generated proton electrochemical gradient (proton-motive force) consists of both an electrical membrane potential (Delta Psi) and a chemical pH gradient.",
        "Complex IV reduces molecular oxygen (O2) into water, serving as the terminal electron acceptor of aerobic cellular respiration.",
        "ATP Synthase functions as a molecular rotary motor: proton influx through the F0 rotor subunit drives conformational shifts in the F1 catalytic head (binding change mechanism)."
      ],
      coreTerms: [
        { term: "Chemiosmosis", definition: "The movement of ions across a semipermeable membrane down their electrochemical gradient to drive biological work, notably ATP synthesis." },
        { term: "Proton-Motive Force (PMF)", definition: "The combined electrochemical potential energy stored in the transmembrane proton gradient across the inner mitochondrial membrane." },
        { term: "Peter Mitchell Hypothesis", definition: "The 1961 Nobel-winning discovery that an electrochemical proton gradient couples electron transport to ATP phosphorylation." }
      ]
    },
    cornellNotes: {
      cues: [
        { cue: "What is the primary role of Oxygen?", note: "Acts as the final electron acceptor at Complex IV (cytochrome c oxidase), without which the entire transport chain backs up." },
        { cue: "Components of PMF", note: "Electrical potential across inner membrane (~160-180 mV) + chemical concentration difference (pH gradient ~0.8-1.0 units)." },
        { cue: "F0 vs F1 subunits", note: "F0 is the hydrophobic transmembrane proton channel/rotor; F1 is the peripheral catalytic hexamer (alpha3-beta3) that synthesizes ATP." },
        { cue: "Boyer's Binding Change Model", note: "Three catalytic states: Open (ATP releases), Loose (ADP+Pi bind), Tight (catalytic condensation to ATP)." }
      ],
      summary: "Chemiosmosis unifies bioenergetics: chemical oxidation of nutrients creates an electrochemical proton gradient across the inner mitochondrial membrane, which mechanical rotary motor ATP Synthase converts into cellular energy currency (ATP)."
    },
    flashcards: [
      {
        question: "What is the terminal electron acceptor in aerobic cellular respiration?",
        answer: "Molecular oxygen (O2), which accepts electrons and protons at Complex IV to form H2O."
      },
      {
        question: "How does the ATP Synthase F0 subunit physically move?",
        answer: "Protons enter a half-channel, protonate an aspartate/glutamate residue on the c-ring, causing rotation through the membrane, and exit into the mitochondrial matrix."
      },
      {
        question: "How many ATP molecules are approximately yielded per molecule of NADH oxidized?",
        answer: "Approximately 2.5 ATP (compared to ~1.5 ATP per FADH2 because FADH2 feeds into Complex II, bypassing the proton pumping of Complex I)."
      }
    ],
    quiz: [
      {
        question: "Which complex of the inner mitochondrial electron transport chain does NOT pump protons into the intermembrane space?",
        options: [
          "Complex I (NADH dehydrogenase)",
          "Complex II (Succinate dehydrogenase)",
          "Complex III (Cytochrome bc1)",
          "Complex IV (Cytochrome c oxidase)"
        ],
        correctIndex: 1,
        explanation: "Complex II (Succinate dehydrogenase) transfers electrons from FADH2 to ubiquinone without directly pumping any protons across the inner membrane."
      },
      {
        question: "What happens to mitochondrial respiration in the presence of an uncoupling agent like DNP (2,4-dinitrophenol)?",
        options: [
          "Electron transport halts immediately and oxygen consumption drops to zero",
          "Protons leak across the membrane without turning ATP synthase, releasing energy purely as heat",
          "ATP production spikes by 400%",
          "Complex IV begins pumping protons backward"
        ],
        correctIndex: 1,
        explanation: "Uncouplers dissipate the proton electrochemical gradient by ferrying protons across the lipid bilayer. Oxygen consumption continues or increases, but no ATP is made and energy is lost as heat."
      }
    ],
    transcript: [
      { time: "00:00", speaker: "Prof. Vance", text: "Today we examine nature's finest nanomachinery: the inner mitochondrial membrane and ATP synthase." },
      { time: "14:15", speaker: "Prof. Vance", text: "Notice how Mitchell's chemiosmotic hypothesis was ridiculed when first proposed. Today it forms the cornerstone of cellular bioenergetics." },
      { time: "38:50", speaker: "Prof. Vance", text: "Watch this molecular dynamic simulation: the c-ring rotor spinning at over 6,000 RPM as protons cascade through." }
    ]
  },
  {
    id: "lesson-4",
    title: "Modern European History: Post-War Reconstruction & The Marshall Plan",
    subject: "History",
    subjectColor: "rose",
    professor: "Prof. Claire Beaumont",
    date: "2026-11-08",
    duration: "41:30",
    durationMinutes: 41,
    audioUrl: null,
    summary: {
      headline: "Geopolitical and economic drivers behind European economic integration, OEEC, and the ideological divide of the early Cold War.",
      keyPoints: [
        "The European Recovery Program (Marshall Plan) authorized $13.3 billion between 1948 and 1951 to rebuild infrastructure and stabilize democratic governments.",
        "Aid required European nations to coordinate their economic plans collectively, laying foundational roots for the European Coal and Steel Community (ECSC) and later the EU.",
        "Soviet rejection of the plan (and enforcement of the Molotov Plan in Eastern Europe) solidified the bipolar partition and the Iron Curtain.",
        "Crucial shift from punitive reparations (which crippled the Weimar Republic in 1919) to collaborative industrial revitalization."
      ],
      coreTerms: [
        { term: "European Recovery Program", definition: "Official name for the US initiative to aid Western Europe following World War II." },
        { term: "ECSC (1951)", definition: "European Coal and Steel Community; integrated Franco-German heavy industry to prevent future militarization." },
        { term: "Containment Doctrine", definition: "US foreign policy framework articulated by George Kennan to prevent the expansion of Soviet geopolitical influence." }
      ]
    },
    cornellNotes: {
      cues: [
        { cue: "What was the economic state of Europe in 1947?", note: "Severe currency instability, devastated agricultural and coal output, and looming risk of political extremism." },
        { cue: "Why did Marshall insist on European co-planning?", note: "To prevent bilateral trade friction, encourage regional trade integration, and ensure long-term self-sufficiency." },
        { cue: "How did the USSR react?", note: "Viewed the plan as US capitalist imperialism and prohibited satellite states (Poland, Czechoslovakia) from participating." },
        { cue: "Long term institutional legacy", note: "Direct ancestor of the OECD and sparked the integration process culminating in the European Common Market." }
      ],
      summary: "The Marshall Plan demonstrated how strategic economic investment can forge permanent geopolitical partnerships. It averted Western European economic collapse while institutionalizing the transatlantic alliance and laying the foundations for the modern European Union."
    },
    flashcards: [
      {
        question: "What was the total financial aid provided under the Marshall Plan between 1948 and 1951?",
        answer: "Approximately $13.3 billion (equivalent to over $150 billion in contemporary value)."
      },
      {
        question: "What was the primary geopolitical motivation behind the Marshall Plan?",
        answer: "The Containment of Soviet communism by stabilizing devastated Western European economies to prevent political radicalization."
      },
      {
        question: "Which treaty established the European Coal and Steel Community (ECSC) in 1951?",
        answer: "The Treaty of Paris, integrating French and West German coal and steel production under a supranational authority."
      }
    ],
    quiz: [
      {
        question: "Which US Secretary of State announced the European Recovery Program in a 1947 Harvard commencement address?",
        options: ["George C. Marshall", "Dean Acheson", "John Foster Dulles", "George F. Kennan"],
        correctIndex: 0,
        explanation: "General George C. Marshall outlined the plan on June 5, 1947 at Harvard University, arguing against hunger, poverty, desperation and chaos."
      }
    ],
    transcript: [
      { time: "00:00", speaker: "Prof. Beaumont", text: "In the brutal winter of 1946-47, Europe stood on the precipice of total economic collapse." },
      { time: "18:20", speaker: "Prof. Beaumont", text: "Notice the diplomatic breakthrough: unlike 1919 at Versailles, the goal was not to crush Germany, but to reintegrate it into an interdependent European economy." }
    ]
  }
]
