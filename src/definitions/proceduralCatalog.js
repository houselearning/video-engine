const slugTitle = slug => slug
  .split('-')
  .map(word => word.length ? word[0].toUpperCase() + word.slice(1) : '')
  .join(' ');

const subjects = {
  math: [/fraction|decimal|algebra|equation|geometry|triangle|ratio|number|percent|statistic|probability|calculus|vector|coordinate|graph|rate|division|multiplication|integer|measurement|area|volume|surface|circle|polygon|radical|exponent|quadratic|function|sequence|series/i,
    'Mathematics'],
  science: [/cell|atom|molecule|genetic|dna|rna|biology|body|plant|animal|ecosystem|energy|force|motion|newton|physics|chemistry|acid|base|matter|gas|law|wave|sound|light|earth|plate|climate|weather|space|astronom|cellular|photosynthesis|evolution|taxonomy|thermodynamic|stoichiometr|periodic/i,
    'Science'],
};

function subjectFor(slug) {
  if (/code|computer|html|css|javascript|python|java|sql|kotlin|swift|ruby|php|programming|algorithm/i.test(slug)) return 'Computer Science';
  if (subjects.science[0].test(slug)) return subjects.science[1];
  if (subjects.math[0].test(slug)) return subjects.math[1];
  return 'Learning';
}

const topicProfiles = [
  {pattern:/rounding|estimate|estimation|nearest/i, hook:'Which place value should guide the estimate, and when do the values change?', concept:'Mark the target place, inspect the deciding digit, and show the midpoint on a number line.', perspective:'Compare the original quantity with the lower and upper rounding values before choosing.', misconception:'Rounding is not the same as truncating, and the digit being rounded depends on the stated place value.', application:'Estimate a real quantity, round to the requested place, and explain why the estimate is useful.', accent:'#61dafb'},
  {pattern:/counting|count|number|place-value|skip/i, hook:'What does each counted group represent, and how do the values grow?', concept:'Build the sequence with objects, number lines, and place-value notation.', perspective:'Move between one object, a group, and a written quantity while preserving the count.', misconception:'A digit is not always worth its face value; place determines its value.', application:'Count or extend the pattern, then verify it in a second representation.', accent:'#61dafb'},
  {pattern:/addition|add|subtraction|subtract|multiply|multiplication|divide|division|operation/i, hook:'What change, combination, comparison, or grouping does the operation describe?', concept:'Represent the operation with objects or a number line, then connect it to efficient notation.', perspective:'Translate among words, a model, an equation, and a real situation.', misconception:'The words and order of a problem determine the operation; do not rely on a keyword alone.', application:'Choose and use an operation, estimate a reasonable result, and verify with an inverse or model.', accent:'#61dafb'},
  {pattern:/fraction|decimal|percent|ratio|proportion|percentage/i, hook:'What does the whole, part, or comparison look like?', concept:'Represent the quantities visually; then keep the denominator, place value, or scale consistent.', perspective:'Move from a concrete model to a numerical representation and then to a real quantity.', misconception:'Do not compare values by their appearance alone. Check units, scale, and equivalent representations.', application:'Solve the problem with one representation, verify it with another, and explain what stayed the same.', accent:'#61dafb'},
  {pattern:/equation|algebra|variable|linear|quadratic|function|sequence|series/i, hook:'Which value is changing, and which relationship remains fixed?', concept:'Define the variable, preserve the equation balance, and track each transformation as a rule.', perspective:'Move between a table, graph, symbol, and verbal description of the same relationship.', misconception:'An operation must preserve equivalence, and substituting a value does not remove original constraints.', application:'Model a realistic situation, solve for the unknown, and verify the result in the original relationship.', accent:'#78aef6'},
  {pattern:/triangle|angle|polygon|circle|area|perimeter|volume|surface|geometry|coordinate/i, hook:'Which measurements describe this shape, and which relationship connects them?', concept:'Separate side lengths, angles, area, and location, then apply the matching geometric rule.', perspective:'Rotate, enlarge, or reduce the model while checking which properties remain invariant.', misconception:'Visual resemblance is not proof. Distinguish exact definitions, formulas, and approximations.', application:'Choose dimensions from a realistic object, calculate precisely, and estimate whether the answer is reasonable.', accent:'#b8e986'},
  {pattern:/cell|cellular|biology|genetic|dna|rna|photosynthesis|evolution|ecosystem|animal|plant/i, hook:'What structure, process, or evidence drives this living system?', concept:'Trace structures to functions and follow matter or information through a biological mechanism.', perspective:'Move between the molecule, organelle or organism, and ecosystem scales.', misconception:'A labeled diagram is not evidence of mechanism. Separate structure, process, and cause.', application:'Make a testable prediction and identify the observation or measurement that would support or revise the model.', accent:'#8ff3c7'},
  {pattern:/plant|photosynthesis|ecosystem|biome|food-chain|habitat/i, hook:'How does matter or energy move through this living system?', concept:'Trace inputs, products, populations, and transfers without losing conservation or dependency.', perspective:'Move from organism, to population or habitat, to the full ecosystem.', misconception:'A producer, consumer, or decomposer has a role in a system; appearance alone does not establish that role.', application:'Predict a change and identify evidence that would support or revise the system model.', accent:'#8ff3c7'},
  {pattern:/body|anatomy|heart|lung|digest|skeleton|muscle|nervous|immune/i, hook:'How does this body structure or organ system support a living function?', concept:'Link structure to function and trace interactions among cells, organs, and systems.', perspective:'Move from tissue, to organ, to whole-body function.', misconception:'An organ is not independent; health and action emerge from connected systems.', application:'Explain a body process, identify evidence, and separate normal variation from disruption.', accent:'#8ff3c7'},
  {pattern:/atom|molecule|chemical|bond|reaction|acid|base|matter|gas|stoichiometry|periodic/i, hook:'What particles are rearranging, reacting, or attracting?', concept:'Track particles, bonds, conservation, and energy across the chemical representation.', perspective:'Move among macroscopic observations, particle models, symbols, and quantitative equations.', misconception:'A balanced equation shows conservation, not the same arrangement or speed of every particle.', application:'Predict products or quantities, explain the evidence, and verify conservation constraints.', accent:'#ffad66'},
  {pattern:/force|motion|newton|energy|wave|sound|light|physics|astronomy|earth|weather|climate/i, hook:'What is changing, and what interaction or constraint causes that change?', concept:'Build a model of energy, forces, motion, or waves and identify the measurable variables.', perspective:'Switch among data, diagrams, graphs, and a real-world observation.', misconception:'A quantity moving is not proof of a force, and correlation is not automatically causation.', application:'Predict a change, state the assumptions, and compare the prediction with evidence.', accent:'#ffd166'},
  {pattern:/earth|rock|plate|volcano|water|weather|climate|astronomy|space|planet/i, hook:'What observation suggests a large-scale Earth or space process?', concept:'Connect time, scale, motion, and evidence to the event or cycle being explained.', perspective:'Move between a local observation, a model, and a planetary or deep-time scale.', misconception:'A single event is not enough to prove a long-term cause; check evidence across time and location.', application:'Use the model to predict a pattern and identify observations that would revise it.', accent:'#ffd166'},
  {pattern:/measure|time|money|length|weight|mass|temperature|capacity|unit/i, hook:'What quantity is being measured, and which unit matches the scale?', concept:'Choose a tool or unit, measure consistently, and represent the result clearly.', perspective:'Convert or compare representations while preserving the actual quantity.', misconception:'Using a number without its unit does not describe a measurement completely.', application:'Measure or convert in context, estimate first, and verify the result with a second method.', accent:'#61dafb'},
  {pattern:/computer|code|html|css|javascript|python|java|sql|algorithm|data|programming/i, hook:'What input enters, what process acts on it, and what output should appear?', concept:'Represent the problem as data, sequence, control flow, and a testable expected result.', perspective:'Trace the process at human, code, and machine levels without losing the abstraction boundaries.', misconception:'Working for one example does not prove correctness; test boundaries and invalid or unusual inputs.', application:'Describe the algorithm, implement or trace it, and verify output across representative cases.', accent:'#a78bfa'},
];

function lessonProfile(slug, subject) {
  const topic = topicProfiles.find(profile => profile.pattern.test(slug));
  if (topic) {
    return {
      hook: topic.hook,
      concept: topic.concept,
      perspective: topic.perspective,
      misconception: topic.misconception,
      application: topic.application,
      narrator: subject === 'Mathematics' ? 'houselearning-math' : subject === 'Computer Science' ? 'houselearning-computer' : subject === 'Science' ? 'houselearning-science' : 'houselearning-kids',
      accent: topic.accent,
    };
  }
  if (subject === 'Mathematics') {
    return {
      hook: `Before we solve it, ask: what pattern can ${slugTitle(slug)} reveal?`,
      concept: `We will connect the definition, a visual model, and one real representation of ${slugTitle(slug)}.`,
      perspective: 'Zoom from the whole situation to the quantities, symbols, units, and constraints that control the result.',
      misconception: 'A correct-looking answer can still be wrong if units, signs, scale, or conditions were ignored.',
      application: 'Use the result to explain or predict a real quantity; then verify that the result is reasonable.',
      narrator: 'houselearning-math',
      accent: '#61dafb',
    };
  }
  if (subject === 'Science') {
    return {
      hook: `What hidden system makes ${slugTitle(slug)} behave the way it does?`,
      concept: `Scientists explain ${slugTitle(slug)} by linking observations, models, evidence, and mechanisms.`,
      perspective: 'Move between microscopic, system-level, and real-world views so the idea is not tied to one picture.',
      misconception: 'An observation is not automatically an explanation, and a model is useful only when its evidence and limits are clear.',
      application: 'Apply the model to a testable prediction and state what evidence would support or revise it.',
      narrator: 'houselearning-science',
      accent: '#8ff3c7',
    };
  }
  return {
    hook: `Why does ${slugTitle(slug)} matter beyond the example on the page?`,
    concept: `We will separate what to know, how to represent it, and how to apply ${slugTitle(slug)}.`,
    perspective: 'Switch between overview, close-up, and application so the concept remains understandable.',
    misconception: 'Memorizing a label is weaker than explaining the relationship and testing it in a new situation.',
    application: 'Use the idea in a realistic context, explain each step, and verify the result.',
    narrator: 'houselearning-kids',
    accent: '#ffd166',
  };
}

export function proceduralLesson(slug, grade) {
  const subject = subjectFor(slug);
  const title = slugTitle(slug);
  const profile = lessonProfile(slug, subject);
  const gradeLabel = grade === 'k' ? 'Kindergarten' : grade?.startsWith('grade') ? `Grade ${grade.replace('grade', '')}` : 'Learner level';
  const scenes = [
    {
      id: 'hook',
      duration: 10,
      narration: `${profile.hook} By the end of this lesson, you should be able to explain the idea, identify a representation, and check the result.`,
      speaker: 'host',
    },
    {
      id: 'concept',
      duration: 14,
      narration: `${profile.concept} Start with the question: what quantities or parts are involved, what relationship connects them, and what evidence or rules define the answer?`,
      speaker: 'expert',
    },
    {
      id: 'perspective',
      duration: 15,
      narration: `${profile.perspective} Looking across scales and representations helps catch a misleading shortcut before it becomes an error.`,
      speaker: 'host',
    },
    {
      id: 'misconception',
      duration: 12,
      narration: `${profile.misconception} Before moving forward, explain your reasoning and ask whether a different representation leads to the same conclusion.`,
      speaker: 'expert',
    },
    {
      id: 'application',
      duration: 14,
      narration: `${profile.application} Then summarize what changed, what stayed fixed, and why the final interpretation makes sense.`,
      speaker: 'host',
    },
  ];
  const subtitles = [];
  let cursor = 0;
  for (const scene of scenes) {
    subtitles.push({
      start: cursor,
      end: cursor + scene.duration,
      text: scene.narration,
      speaker: scene.speaker,
    });
    cursor += scene.duration;
  }
  return {
    slug,
    title,
    subject,
    gradeRange: gradeLabel,
    narrator: profile.narrator,
    accent: profile.accent,
    description: `${title} animated lesson for ${gradeLabel}: hook, concept model, perspective shift, misconception check, and application.`,
    scenes,
    subtitles,
  };
}
