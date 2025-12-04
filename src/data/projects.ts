export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  cover: string;
  excerpt: string;
  hero: string;
  gallery: Array<{ src: string; alt: string; caption: string }>;
  tools?: string[];
  pdf?: string;
  overview?: string;
  approach?: string;
  deliverables?: string;
  zh?: {
    title: string;
    category: string;
    excerpt: string;
    overview?: string;
    approach?: string;
    deliverables?: string;
  }
};

export const projects: Project[] = [
  {
    slug: 'teleoperation',
    title: 'Mixed-Reality Humanoid Robot Teleoperation',
    category: 'Robotics', 
    year: '2025',
    cover:
      '/images/Teleop/cover.png',
    hero:
      '/images/Teleop/cover.png',
    excerpt:
      'Apple Vision Pro-driven control system translating human gesture into humanoid behavior. Real-time inverse kinematics, depth-based collision avoidance, and haptic feedback loops for intuitive robot manipulation.',
    tools: [ 'Inverse Kinematics', 'Apple Vision Pro SDK', 'Real-time Collision Avoidance', 'Haptic Feedback'],
    overview: 'This project introduces a mixed-reality teleoperation system for humanoid robots using the Apple Vision Pro. The system translates natural human gestures into precise robotic movements in real-time, enabling intuitive control without the need for complex controllers or extensive training.',
    approach: 'We implemented a real-time inverse kinematics solver that maps human hand and arm movements to the robot\'s high-DOF kinematic chain. The system incorporates depth-based collision avoidance to prevent unintended contacts and provides haptic feedback to the user, creating a closed-loop control system.',
    deliverables: 'The final outcome is a fully functional teleoperation suite compatible with ROS2-based humanoid robots. It includes a Unity-based VR interface, a Python backend for kinematic solving, and a low-latency communication bridge.',
    zh: {
      title: '混合现实人形机器人遥操作',
      category: '机器人',
      excerpt: '基于 Apple Vision Pro 的控制系统，将人类手势转化为人形机器人的行为。实现了实时逆运动学、基于深度的避障以及力反馈循环，实现直观的机器人操控。',
      overview: '本项目介绍了一种利用 Apple Vision Pro 实现的人形机器人混合现实遥操作系统。该系统能够实时将自然的人类手势转化为精确的机器人动作，无需复杂的控制器或大量培训即可实现直观控制。',
      approach: '我们实现了一个实时逆运动学求解器，将人手和手臂的运动映射到机器人的高自由度运动链上。系统集成了基于深度的避障功能以防止意外接触，并向用户提供力反馈，从而创建一个闭环控制系统。',
      deliverables: '最终成果是一套完全兼容 ROS2 人形机器人的遥操作套件。它包括一个基于 Unity 的 VR 接口、用于运动学求解的 Python 后端以及低延迟通信桥接。'
    },
    gallery: [
      {
        src: '/images/Teleop/mewithteleop.jpg',
        alt: 'I am wearing the apple vision pro',
        caption: 'I am wearing the apple vision pro'
      },
      {
        src: '/images/Teleop/twoeyecamera.jpg',
        alt: 'Two eyes camera are used to ensure wide field of view of the teleoperated robot',
        caption: 'Two eyes camera are used to ensure wide field of view of the teleoperated robot'
      }
    ]
  },
  {
    slug: 'pose-estimation',
    title: 'One-Shot 6D Pose Estimation',
    category: 'Computer Vision',
    year: '2025',
    cover:
      '/images/6dpose/6Dposeestimate.png',
    hero:
      '/images/6dpose/6Dposeestimate.png',
    excerpt:
      'Open-vocabulary object understanding from a single demonstration. Synthetic dataset generation in Blender, real-time tracking refinement via Kalman filters, enabling robots to manipulate novel objects without retraining.',
    tools: ['PyTorch', 'Blender', 'Computer Vision', 'ROS', 'Deep Learning'],
    overview: 'This research addresses the challenge of enabling robots to manipulate novel objects without extensive retraining. We developed a one-shot 6D pose estimation pipeline that allows a robot to understand and track an object\'s position and orientation in 3D space given only a single reference image or demonstration.',
    approach: 'Our approach leverages synthetic data generation to bridge the gap between limited real-world samples and deep learning requirements. We built a procedural generation pipeline in Blender to create large-scale synthetic training datasets from single object scans. For real-time tracking, we integrated a Kalman filter-based refinement step to smooth out jitter and handle temporary occlusions.',
    deliverables: 'The project resulted in a robust 6D pose estimation pipeline, a synthetic data generation tool for Blender,and a 1300 object dataset for training and evaluation.',
    zh: {
      title: '单样本 6D 姿态估计',
      category: '计算机视觉',
      excerpt: '通过单次演示实现的开放词汇物体理解。在 Blender 中生成合成数据集，通过卡尔曼滤波进行实时跟踪优化，使机器人无需重新训练即可操作新物体。',
      overview: '本研究旨在解决机器人无需大量重新训练即可操作新物体的挑战。我们开发了一种单样本 6D 姿态估计流程，使机器人仅凭一张参考图像或一次演示，就能理解并跟踪物体在 3D 空间中的位置和方向。',
      approach: '我们的方法利用合成数据生成来弥补有限的真实样本与深度学习需求之间的差距。我们在 Blender 中构建了一个程序化生成流程，从单个物体扫描创建大规模合成训练数据集。对于实时跟踪，我们集成了基于卡尔曼滤波的优化步骤，以消除抖动并处理临时遮挡。',
      deliverables: '项目成果包括一个稳健的 6D 姿态估计流程、一个 Blender 合成数据生成工具，以及一个包含 1300 个物体的用于训练和评估的数据集。'
    },
    gallery: [
      {
        src: '/images/6dpose/6Dposeestimatelcompare.png',
        alt: 'Camprison with other methods',
        caption: 'Comparison with other methods'
      },
      {
        src: '/images/6dpose/overallflow.png',
        alt: 'Overall pipline of the framework',
        caption: 'Overall pipline of the framework'
      }
    ]
  },
  {
    slug: 'nature-kit',
    title: 'Nature Kit — Children\'s Devices',
    category: 'Industrial Design',
    year: '2025',
    cover:
      '/images/naturekit/cover.png',
    hero:
      '/images/naturekit/cover.png',
    excerpt:
      'Teachable behavior systems for children aged 0–6. Embedding sensor feedback, soft material interfaces, and habit formation through calm interaction patterns that grow with the child.',
    tools: ['JavaScript', 'Python', 'CAD', 'Flask', 'SSL', 'Web Development'],
    overview: 'Nature Kit is a series of interactive devices designed to foster curiosity and healthy habits in early childhood. Moving away from screen-based interactions, these devices use tactile feedback, soft materials, and gentle light to guide children through daily routines and learning activities.',
    approach: 'The design process involved extensive user research with parents and early childhood educators. We focused on "calm technology" principles—creating devices that inform without demanding attention. Technically, we embedded capacitive sensors and soft actuators into silicone and fabric enclosures, controlled by microcontrollers running custom behavior loops.',
    deliverables: 'We produced a family of three functional prototypes: a sleep companion, a hygiene habit builder, and an outdoor exploration tool. Each device features a custom-designed PCB and a soft-touch enclosure.',
    zh: {
      title: 'Nature Kit — 儿童交互设备',
      category: '工业设计',
      excerpt: '面向 0-6 岁儿童的可教学行为系统。嵌入传感器反馈、柔软材质界面，通过伴随儿童成长的温和交互模式养成习惯。',
      overview: 'Nature Kit 是一系列旨在培养幼儿好奇心和健康习惯的交互设备。这些设备摒弃了基于屏幕的交互，利用触觉反馈、柔软材料和柔和的灯光，引导儿童完成日常活动和学习活动。',
      approach: '设计过程包括与父母和幼儿教育工作者的广泛用户研究。我们专注于“平静技术”原则——创造能够传达信息而不强求关注的设备。在技术上，我们将电容传感器和软致动器嵌入硅胶和织物外壳中，由运行自定义行为循环的微控制器控制。',
      deliverables: '我们制作了三个功能原型系列：睡眠伴侣、卫生习惯养成器和户外探索工具。每个设备都具有定制设计的 PCB 和柔软触感的外壳。'
    },
    gallery: [
      {
        src: '/images/naturekit/ideation.png',
        alt: 'Ideation of the product',
        caption: 'Ideation of the product'
      },
      {
        src: '/images/naturekit/cad.png',
        alt: 'CAD model of the product',
        caption: 'CAD model of the product'
      }
    ],
    pdf: '/projects/naturekit.pdf',
  },
  {
    slug: 'Human Centered Design Engineering',
    title: 'Pourfect',
    category: 'Product Design',
    year: '2024',
    cover:
      '/images/hcde/cover.png',
    hero:
      '/images/hcde/cover.png',
    excerpt:
      'A human-centered design engineering project that explores the use of technology to support everyday elderly behaviour. The project is a collaboration with a group of elderly to design a product that helps them develop healthy cooking habits.',
    tools: ['Arduino', 'CAD', 'Python', 'SSL', 'Web Development'],
    overview: 'Pourfect is an assistive kitchen tool designed specifically for the elderly population. It addresses the challenge of precise liquid measurement and pouring, which can become difficult due to reduced dexterity or vision. The project emphasizes dignity and independence in the kitchen.',
    approach: 'Working closely with a group of elderly participants, we conducted co-design workshops to identify pain points in cooking routines. The solution combines an ergonomic handle design with a smart tilting mechanism that provides haptic and auditory feedback when the desired measurement is reached.',
    deliverables: 'The final deliverable is a high-fidelity prototype of the smart pouring device, accompanying user manual designed for accessibility, and a report detailing the co-design process and user testing results.',
    zh: {
      title: 'Pourfect',
      category: '产品设计',
      excerpt: '一个以人为本的设计工程项目，探索利用技术支持老年人的日常生活行为。该项目与一组老年人合作，设计了一款帮助他们养成健康烹饪习惯的产品。',
      overview: 'Pourfect 是一款专为老年人群设计的辅助厨房工具。它解决了精确液体测量和倾倒的挑战，这对于灵巧度或视力下降的老年人来说可能很困难。该项目强调厨房中的尊严和独立性。',
      approach: '通过与一组老年参与者密切合作，我们举办了共创工作坊，找出了烹饪过程中的痛点。解决方案结合了符合人体工程学的手柄设计和智能倾斜机制，当达到所需测量值时提供触觉和听觉反馈。',
      deliverables: '最终成果包括智能倾倒设备的高保真原型、为无障碍设计的配套用户手册，以及详细记录共创过程和用户测试结果的报告。'
    },
    gallery: [
      {
        src: '/images/hcde/mechanical.png',
        alt: 'Mechnical system design',
        caption: 'Mechnical system design'
      },
      {
        src: '/images/hcde/digital.png',
        alt: 'Digital application design',
        caption: 'Digital application design'
      }
    ],
    pdf: '/projects/hcde.pdf',  // 在这里添加 PDF 路径
  }
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
