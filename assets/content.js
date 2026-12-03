export const subjects = [
  { id: 'mathematics', name: 'Mathematics', icon: '÷', color: 'lilac', description: 'Work with numbers, patterns, and shapes.',
    activity: { title: 'Equivalent fractions', text: 'Multiply the top and bottom of a fraction by the same number to keep its value. For example, one half becomes two fourths when you multiply both numbers by two.', question: 'Which fraction equals one third?', options: ['Two sixths', 'Two thirds', 'One sixth'], answer: 0, hint: 'Multiply both 1 and 3 by 2.', explanation: 'One times two is two, and three times two is six.' } },
  { id: 'science', name: 'Science', icon: '◎', color: 'mint', description: 'Explore how the world around you works.' },
  { id: 'social-studies', name: 'Social Studies', icon: '✺', color: 'peach', description: 'Discover people, places, and the past.',
    activity: { title: 'Reading a map', text: 'A map key explains what symbols mean. A compass rose shows directions like north, east, south, and west.', question: 'Where would you look to find out what a star on a map means?', options: ['The compass rose', 'The map key', 'The map scale'], answer: 1, hint: 'Look for the part that explains symbols.', explanation: 'The map key explains the symbols. A star might mark a capital city.' } },
  { id: 'spanish', name: 'Spanish', icon: '¡!', color: 'yellow', description: 'Practice everyday words and phrases.',
    activity: { title: 'Say hello in Spanish', text: 'Hola means hello. Gracias means thank you. Adiós means goodbye.', question: 'Which word would you use to thank a friend?', options: ['Hola', 'Adiós', 'Gracias'], answer: 2, hint: 'The word starts with G.', explanation: 'Gracias means thank you.' } },
  { id: 'language-arts', name: 'Language Arts', icon: 'Aa', color: 'blue', description: 'Build reading and writing skills.',
    activity: { title: 'Find the main idea', text: 'The main idea is what a paragraph is mostly about. Details add information about that idea.', question: 'Bees carry pollen between flowers. This helps plants make seeds. What is the main idea?', options: ['Bees help plants make seeds.', 'All bees live in trees.', 'Seeds carry pollen to bees.'], answer: 0, hint: 'Look for the idea that connects both sentences.', explanation: 'Both sentences explain how bees help plants make seeds.' } },
  { id: 'review', name: 'Study and Review', icon: '✓', color: 'rose', description: 'Revisit your practice and see your progress.' }
];

export const newton = {
  id: 'newton',
  cartLab: true,
  title: 'Newton’s Laws of Motion',
  summary: 'Discover why things start, stop, and change speed. Then use a formula triangle to solve motion problems.',
  laws: [
    { title: 'Inertia', definition: 'An object stays still or keeps moving at the same speed in a straight line unless a net force acts on it.', example: 'When a bus stops suddenly, your body keeps moving forward. A seat belt applies a force to slow you down.' },
    { title: 'Force and acceleration', definition: 'Net force equals mass times acceleration. For the same mass, a stronger net force causes more acceleration. For the same force, a heavier object accelerates less.', example: 'Push an empty shopping cart and a full cart equally hard. The empty cart speeds up more quickly.' },
    { title: 'Action and reaction', definition: 'When one object pushes on another, the second pushes back with an equal force in the opposite direction. The two forces act on different objects.', example: 'A swimmer pushes water backward. The water pushes the swimmer forward.' }
  ],
  formulas: {
    F: { name: 'Force', formula: 'F = M × A', rule: 'Force is above both letters. Multiply mass by acceleration.', unit: 'newtons (N)' },
    M: { name: 'Mass', formula: 'M = F ÷ A', rule: 'Force is above acceleration. Divide force by acceleration.', unit: 'kilograms (kg)' },
    A: { name: 'Acceleration', formula: 'A = F ÷ M', rule: 'Force is above mass. Divide force by mass.', unit: 'meters per second squared (m/s²)' }
  },
  examples: [
    { name: 'Find force', formula: 'F = 10 × 5 = 50 N', steps: ['Identify the mass (10 kg) and acceleration (5 m/s²).', 'Cover F. Mass and acceleration are side by side, so multiply.', 'Multiply 10 by 5. The force is 50 newtons.'] },
    { name: 'Find acceleration', formula: 'A = 30 ÷ 2 = 15 m/s²', steps: ['Identify the force (30 N) and mass (2 kg).', 'Cover A. Force is above mass, so divide force by mass.', 'Divide 30 by 2. The acceleration is 15 meters per second squared.'] },
    { name: 'Find mass', formula: 'M = 24 ÷ 8 = 3 kg', steps: ['Identify the force (24 N) and acceleration (8 m/s²).', 'Cover M. Force is above acceleration, so divide force by acceleration.', 'Divide 24 by 8. The mass is 3 kilograms.'] }
  ],
  questions: [
    { id: 'inertia', question: 'A soccer ball sits still on the field. What could make it start moving?', options: ['A kick', 'Waiting longer', 'Making the ball heavier'], answer: 0, hint: 'Think of something that applies a force to the ball.', explanation: 'A kick applies a force and changes the ball’s motion.' },
    { id: 'force', question: 'A 4 kg cart accelerates at 3 m/s². What net force acts on it?', options: ['7 N', '12 N', '1 N'], answer: 1, hint: 'Cover F in the triangle. Multiply the two letters left at the bottom.', explanation: 'Four times three equals 12 newtons.' },
    { id: 'acceleration', question: 'A net force of 20 N acts on a 5 kg object. What is its acceleration?', options: ['4 m/s²', '100 m/s²', '15 m/s²'], answer: 0, hint: 'Cover A in the triangle. Divide force by mass.', explanation: 'Twenty divided by five equals 4 meters per second squared.' },
    { id: 'mass', question: 'A net force of 18 N produces an acceleration of 6 m/s². What is the mass?', options: ['12 kg', '108 kg', '3 kg'], answer: 2, hint: 'Cover M in the triangle. Divide force by acceleration.', explanation: 'Eighteen divided by six equals 3 kilograms.' },
    { id: 'reaction', question: 'A bird pushes air down with its wings. Which force is the reaction?', options: ['Gravity pulls the bird down.', 'The air pushes the bird up.', 'The wings push more air down.'], answer: 1, hint: 'Look for the force in the opposite direction, acting on the bird.', explanation: 'The wings push air down, and the air pushes the wings up.' }
  ]
};

export const lessons = [newton];
