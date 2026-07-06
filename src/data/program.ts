export type ProgramBlock = {
  title: string;
  ects: number;
  items: string[];
};

export type ProgramSemester = {
  label: string;
  blocks: ProgramBlock[];
};

export const programSemesters: ProgramSemester[] = [
  {
    label: 'Semester 1',
    blocks: [
      {
        title: 'Media & Interaction practice and techniques I',
        ects: 8,
        items: [
          'Creative Coding I · Generative Graphics',
          '3D Graphics I · Sequence',
          'Dynamic Display I · Visual Systems'
        ]
      },
      {
        title: 'Theory I',
        ects: 6,
        items: [
          'History of Art (opt.)',
          'History of Photography (opt.)',
          'History of Cinema (opt.)',
          'History of Video Games',
          'Digital Humanities'
        ]
      },
      {
        title: 'Transversal Skills I',
        ects: 6,
        items: ['Graphic Design', 'Photography', 'Interaction Design', '2D / 3D Sequence']
      },
      {
        title: 'Project Week I',
        ects: 6,
        items: ['Creative Coding', 'Beyond the Screen', 'Interaction Design', 'Workshop']
      }
    ]
  },
  {
    label: 'Semester 2',
    blocks: [
      {
        title: 'Media & Interaction practice and techniques II',
        ects: 10,
        items: [
          'Creative Coding II · Interactive Graphics',
          '3D Graphics II · Interaction',
          'Dynamic Display II · Dynamic Identities'
        ]
      },
      {
        title: 'Theory II',
        ects: 6,
        items: [
          'History of Art (opt.)',
          'History of Graphic Design',
          'History of Industrial Design',
          'History of Ideas',
          'Digital Humanities'
        ]
      },
      {
        title: 'Transversal Skills II',
        ects: 10,
        items: ['Graphic Design', 'Photography', 'Interaction Design', '2D / 3D Sequence']
      },
      {
        title: 'Project Week II',
        ects: 4,
        items: ['Beyond the Screen', 'Interaction Design', 'Creative Coding', 'Workshop']
      }
    ]
  },
  {
    label: 'Semester 3',
    blocks: [
      {
        title: 'Media & Interaction practice and techniques III',
        ects: 12,
        items: [
          'Creative Coding III · Screen Design',
          '3D Graphics III · Realtime Narratives',
          'Interface Design I · Usability',
          'Prototyping I · Electronics'
        ]
      },
      {
        title: 'Theory III',
        ects: 6,
        items: ['Information & Communication', 'Global Visions', 'History of Graphic Design seminars']
      },
      {
        title: 'Transversal Skills III',
        ects: 6,
        items: ['VR Sequence', 'Book Design']
      },
      {
        title: 'Project Week III',
        ects: 6,
        items: ['Interaction Design', 'Creative Coding', 'Workshop']
      }
    ]
  },
  {
    label: 'Semester 4',
    blocks: [
      {
        title: 'Media & Interaction practice and techniques IV',
        ects: 12,
        items: [
          'Creative Coding IV · Network Related Design',
          'Interface Design II · Tangible',
          'Prototyping II · Digital Fabrication'
        ]
      },
      {
        title: 'Theory IV',
        ects: 6,
        items: ['Information & Communication', 'Global Visions', 'Digital Humanities', 'Thesis intro']
      },
      {
        title: 'Transversal Skills IV',
        ects: 6,
        items: ['Clip Sequence', 'Magazine Design']
      },
      {
        title: 'Project Week IV',
        ects: 6,
        items: ['Creative Coding', 'Interaction Design', 'Workshop']
      }
    ]
  },
  {
    label: 'Semester 5',
    blocks: [
      {
        title: 'Media & Interaction practice and techniques V',
        ects: 12,
        items: ['Creative Coding V · Advanced Interaction', 'Free project', 'Workshop']
      },
      {
        title: 'Theory V',
        ects: 6,
        items: ['Thesis development', 'Research seminars']
      },
      {
        title: 'Transversal Skills V',
        ects: 6,
        items: ['Service Design', 'Editorial prototyping']
      }
    ]
  },
  {
    label: 'Semester 6',
    blocks: [
      {
        title: 'Diploma Studio',
        ects: 6,
        items: ['Mentored studio practice', 'Cross-disciplinary critiques']
      },
      {
        title: 'Theory VI',
        ects: 6,
        items: ['Advanced research writing', 'Publication strategy']
      },
      {
        title: 'Diploma Jury & Thesis',
        ects: 18,
        items: ['Graduation project', 'Public presentation', 'Portfolio review']
      }
    ]
  }
];

