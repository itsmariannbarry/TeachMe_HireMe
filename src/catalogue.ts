export type Lesson = {
  id: string;
  title: string;
  minutes: number;
  steps: readonly string[];
};

export type Course = {
  id: string;
  title: string;
  category: string;
  summary: string;
  lessons: readonly Lesson[];
};

export const courses: readonly Course[] = [
  {
    id: 'window-cleaning',
    title: 'Wash ground-floor windows',
    category: 'Home services',
    summary: 'Prepare the area, clean the glass, and check for streaks.',
    lessons: [
      {
        id: 'prepare',
        title: 'Prepare your tools and work area',
        minutes: 3,
        steps: [
          'Gather a clean bucket, a window-cleaning product, a squeegee, and clean microfibre cloths. Follow the product label for dilution.',
          'Check the glass for cracks, clear the area, and set a towel or mat down to catch drips. Keep walkways clear and dry.',
          'Work from ground level. Tell the customer which windows you can safely reach and flag any existing damage before starting.',
        ],
      },
      {
        id: 'clean',
        title: 'Clean, dry, and inspect the glass',
        minutes: 4,
        steps: [
          'Wipe dust from the frame first. Wet the glass with your cleaning solution and loosen dirt with a soft cloth.',
          'Pull the squeegee from the top down in overlapping strokes. Wipe its blade between passes and dry the edges with a fresh cloth.',
          'Check the glass from another angle, clean up drips, and ask the customer to inspect the finished windows.',
        ],
      },
    ],
  },
  {
    id: 'car-washing',
    title: 'Wash a car exterior',
    category: 'Vehicle care',
    summary: 'Work panel by panel and leave the car ready for inspection.',
    lessons: [
      {
        id: 'prepare',
        title: 'Set up the wash',
        minutes: 3,
        steps: [
          'Agree on what the wash covers and point out visible scratches before starting. Park in a safe, shaded spot if available.',
          'Prepare car shampoo, a clean wash mitt, rinse water, separate tools for the wheels, and a drying towel.',
          'Follow local water limits and check where dirty water can drain before starting.',
        ],
      },
      {
        id: 'clean',
        title: 'Wash and dry the exterior',
        minutes: 4,
        steps: [
          'Rinse loose grit from the car first. Wash from the roof down, using a clean mitt and rinsing grit out of it between panels.',
          'Wash the wheels with their own tools. Rinse the car before the shampoo dries.',
          'Dry the car with a clean towel and check glass, mirrors, and door edges before the customer inspects the work.',
        ],
      },
    ],
  },
  {
    id: 'computer-basics',
    title: 'Use a computer',
    category: 'Digital skills',
    summary: 'Practise opening a program and saving and finding a file.',
    lessons: [
      {
        id: 'start',
        title: 'Open and switch between programs',
        minutes: 3,
        steps: [
          'Sign in to a practice account. Move the pointer, select an icon, and open a text editor.',
          'Type a short practice note. Open a second program and use the taskbar or dock to switch back to the text editor.',
        ],
      },
      {
        id: 'save',
        title: 'Save and find a document',
        minutes: 4,
        steps: [
          'Choose Save As. Name the file Practice note and save it in your Documents folder.',
          'Close the note, open your file manager, and navigate to Documents. Open the note and check that your text is there.',
          'Sign out when you finish on a shared computer.',
        ],
      },
    ],
  },
];

export const sampleJobs = [
  { courseId: 'window-cleaning', title: 'Clean windows at a small home', area: 'Johannesburg' },
  { courseId: 'car-washing', title: 'Wash a parked car', area: 'Soweto' },
  { courseId: 'computer-basics', title: 'Help organise documents on a computer', area: 'Randburg' },
] as const;
