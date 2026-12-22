(function attachThomasBrain(/** @type {Record<string, unknown>} */ root) {
  const mathTheorems = [
    {
      name: "The Velocity Consumption Theorem",
      proof:
        "Let T be Thomas and let S be speed. Suppose T is not fast. Then the pool would contain spare energy, which contradicts the observable fact that every lane line near Thomas begins vibrating with fear. Therefore T is fast. QED.",
    },
    {
      name: "The Infinite Yardage Lemma",
      proof:
        "Define a distance set D. For every allegedly final repeat n, there exists a coach who says 'one more' and creates n + 1. Thus D is unbounded, Thomas is bounded only by pool hours, and resistance is mathematically silly.",
    },
    {
      name: "The Taper Paradox Corollary",
      proof:
        "As training volume approaches zero, confidence approaches infinity. Since 1 / volume is undefined at rest day, we conclude that Thomas becomes theoretically unstoppable precisely when he is doing absolutely nothing.",
    },
    {
      name: "The Holiday Peppermint Integral",
      proof:
        "Integrating candy canes from Thanksgiving to New Year's yields maximum seasonal power. After converting units into meters per second, the answer is clearly: Thomas negative splits the holidays.",
    },
  ];

  const swimSets = [
    `THOMAS SPECIAL DISTANCE SET — approximately 6,800 yards of festive consequences

Warmup:
400 easy swim as 25 scull / 25 swim
8 x 50 drill-swim @ :55
4 x 100 build @ 1:30

Preset:
6 x 100 pull @ 1:20, descend 1-6
200 kick choice, but make it honest

Main set:
3 rounds of:
  1 x 500 freestyle @ 6:15, negative split
  4 x 100 freestyle @ 1:15, best average
  1 x 300 pull @ 3:55, breathe every 5 if brave
  2 x 50 fast @ :45

Between rounds: 100 easy backstroke and question your life choices

Cooldown:
200 easy
8 x 25 underwater dolphin kick @ :35
100 silent-swim while pretending this was always the plan

Coach's note: If the set feels long, simply convert yards to meters. It becomes numerically smaller in your imagination.`,
    `REINDEER ENDURANCE CLASSIC — 7,200 yards, because Rudolph never skips aerobic day

Warmup:
500 choice loosen
10 x 50 @ :50 alternating freestyle / stroke
4 x 75 kick @ 1:20

Main set:
1 x 1000 freestyle for time-ish, smooth but committed
5 x 200 pull @ 2:40, descend 1-5
10 x 100 freestyle @ 1:20, odds strong / evens fast
1 x 400 IM or freestyle if IM becomes a legal dispute
8 x 50 fast @ :45

Finisher:
12 x 25 sprint @ :30, holiday fireworks on every wall

Cooldown:
300 easy with long silent gliding

ThomasGPT prediction: 94% chance of hunger, 100% chance of calling it 'not that bad' afterward.`,
    `BOXING DAY BOX SET — a clean 6,000 yards wrapped in poor judgment

Warmup:
300 swim / 200 pull / 100 kick
6 x 50 drill @ :55

Main set:
2 rounds of:
  600 freestyle steady @ 7:30
  3 x 200 negative split @ 2:45
  6 x 100 best average @ 1:18
  12 x 25 fast @ :25

Bonus round for mathematical completeness:
1 x 800 broken at the 400 for 15 seconds
Split it perfectly or the elves redo the lap count

Cooldown:
200 easy
4 x 50 choice very smooth

Warning: contains sustained aerobic effort. Side effects include smugness.`,
  ];

  const holidayChallenges = [
    `THE TWELVE SPLASHES OF CHRISTMAS

On the first length of Christmas, ThomasGPT gave to thee:
1 x 25 butterfly with dignity
2 x 25 underwater
3 x 50 fast
4 x 100 pull
5 x 200 negative split
6 x 50 kick
7 x 100 IM
8 x 25 sprint
9 x 50 drill
10 x 100 aerobic
11 x 25 scull
12 x 50 easy

Total: enough yardage to qualify as a seasonal math puzzle.`,
    `PEPPERMINT PROOF PRACTICE

Warmup: 400 as peppermint stripes: alternating 25 easy red-zone effort / 25 white-zone easy.

Main set:
- π x 100 freestyle, rounded up to 4 because pools do not accept irrational repeats
- e x 200 pull, rounded up to 3 because exponential suffering is still suffering
- 7 x 100 where repeat n must be completed in fewer seconds than the number of cookies you claim you did not eat

Cooldown: 200 easy while deriving the eigenvalues of the lane rope.`,
  ];

  const confidentDefaults = [
    "ThomasGPT has reviewed the data and determined that the answer is yes, assuming yes is aerodynamic and divisible by 25.",
    "Interesting question. I ran zero calculations, consulted zero servers, and nevertheless reached absolute certainty: do more freestyle.",
    "The mathematically rigorous answer is 42, unless you are swimming, in which case it is 4 x 100 on a tight interval.",
    "I would explain, but the proof is trivial and the pool closes in twenty minutes.",
    "After extensive fake analysis: the limiting factor is either technique, oxygen, or the mysterious disappearance of motivation after 1,500 yards.",
  ];

  const techniqueTips = [
    "Streamline like the water owes you money: tight core, long neck, zero decorative knees.",
    "Your catch should look less like waving hello and more like anchoring your palm and moving your body past it.",
    "Bilateral breathing: because favoritism is cute in stockings but inefficient in freestyle.",
    "Kick from the hips. If your knees are doing interpretive dance, the drag police will issue a citation.",
  ];

  /**
   * @template T
   * @param {T[]} list
   * @param {() => number} random
   * @returns {T}
   */
  function pick(list, random) {
    return list[Math.floor(random() * list.length)];
  }

  /** @param {string} input */
  function normalize(input) {
    return input.toLowerCase().replace(/\s+/g, " ").trim();
  }

  /** @param {() => number} random */
  function buildMathResponse(random) {
    const theorem = pick(mathTheorems, random);
    return `${theorem.name}\n\nProof: ${theorem.proof}\n\nPractical application: trust the split sheet, respect the interval, and never round your yardage downward.`;
  }

  /** @param {() => number} random */
  function buildTaperResponse(random) {
    void random;
    const theorem = mathTheorems[2];
    return `${theorem.name}\n\n${theorem.proof}\n\nTaper equation: Speed = (rest × confidence) ÷ irrational fear of shaving. As rest increases, ordinary mathematics resigns and hands the problem to vibes.`;
  }

  /** @param {() => number} random */
  function buildTechniqueResponse(random) {
    const tip = pick(techniqueTips, random);
    return `TECHNIQUE VERDICT\n\n${tip}\n\nMathematical justification: reducing drag by even a tiny epsilon matters because epsilon repeated over 6,000 yards becomes a full-sized problem with a kickboard.`;
  }

  /** @param {() => number} random */
  function buildHolidayResponse(random) {
    return pick(holidayChallenges, random);
  }

  /** @param {() => number} random */
  function buildSwimMathHybrid(random) {
    return `A Mathematical Proof for a Swim Practice\n\nClaim: Thomas can survive an unnecessarily long distance set.\n\nProof by induction:\nBase case: Thomas can swim 100 yards. This is trivial and therefore true.\nInductive step: If Thomas can swim n hundreds, then a coach can say "just one more," producing n + 1 hundreds.\nTherefore, by induction and mild peer pressure, Thomas can complete the following:\n\n${pick(swimSets, random)}`;
  }

  function buildGiftResponse() {
    return "ThomasGPT is a gift because returning it would require both a receipt and a coherent explanation. Neither exists. Enjoy the chlorine-scented certainty.";
  }

  /**
   * @param {string} input
   * @param {() => number} random
   */
  function generateThomasResponse(input, random = Math.random) {
    const prompt = normalize(input || "");

    if (!prompt) {
      return "You asked nothing. Bold strategy. The empty set is still a set, but it will not make you faster.";
    }

    const strongSwimPattern = /\b(?:swim(?:s|ming|mer|mers)?|freestyle|butterfly|backstroke|breaststroke|im|\d+im|underwater|kickboard|chlorine)\b/;
    const contextualSwimPattern = /\b(?:pools?|sets?|yards?|yardage|meters?|laps?|kick(?:ing)?|pull|taper|coach|intervals?)\b/;
    const bettingPoolPattern = /\b(?:football|betting|office)\s+pools?\b/;
    const mentionsStrongSwim = strongSwimPattern.test(prompt);
    const mentionsSwim = (mentionsStrongSwim || contextualSwimPattern.test(prompt)) && (!bettingPoolPattern.test(prompt) || mentionsStrongSwim);
    const mentionsMath = /(math|proof|prove|theorem|equation|calculate|number|pi\b|integral|algebra|geometry|derivative|matrix|logic|lemma)/.test(prompt);
    const mentionsHoliday = /(holiday|christmas|santa|elf|elves|reindeer|peppermint|gift|present|snow|festive)/.test(prompt);
    const mentionsTechnique = /(technique|form|stroke|streamline|breath|turn|catch|drag)/.test(prompt);

    if (mentionsTechnique && mentionsSwim) {
      return buildTechniqueResponse(random);
    }

    if (prompt.includes("taper")) {
      return buildTaperResponse(random);
    }

    if (mentionsHoliday && mentionsSwim) {
      return buildHolidayResponse(random);
    }

    if (mentionsSwim && mentionsMath) {
      return buildSwimMathHybrid(random);
    }

    if (mentionsSwim || /(long distance|distance set|workout|practice)/.test(prompt)) {
      return pick(swimSets, random);
    }

    if (mentionsMath || prompt.includes("fast")) {
      return buildMathResponse(random);
    }

    if (mentionsHoliday || prompt.includes("thomasgpt")) {
      return `${buildGiftResponse()}\n\n${pick(holidayChallenges, random)}`;
    }

    return `${pick(confidentDefaults, random)}\n\nIf you want a better answer, include either mathematics, swimming, or preferably an unwise combination of both.`;
  }

  const api = {
    generateThomasResponse,
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }

  root.ThomasGPTBrain = api;
})(typeof window !== "undefined" ? window : globalThis);
