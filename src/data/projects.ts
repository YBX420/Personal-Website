export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  cover: string;
  excerpt: string;
  hero: string;
  heroCaption?: string;
  status?: string;
  organization?: string;
  role?: string;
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
  "slug": "truce",
  "title": "TRUCE: Route-Guided Recovery with Predictive Continuation for Quadrotor Navigation",
  "category": "Robotics",
  "year": "2026",
  "status": "Submitted to ICRA 2027",
  "organization": "Imperial College London · Systems and Algorithms Laboratory",
  "role": "Individual research · Supervisor: Dr David Boyle",
  "cover": "/images/research/truce.svg",
  "hero": "/images/research/truce.svg",
  "heroCaption": "Concept diagram illustrating the project approach.",
  "excerpt": "Persistent route guidance, recovery from measured vehicle state, and predictive continuation checks for quadrotor navigation.",
  "overview": "TRUCE studies how a quadrotor can keep making progress when a local planner becomes stuck or its reference diverges from the vehicle state. The framework works around existing planners and separates checks on the planned reference from checks on predicted vehicle motion.",
  "approach": "The system combines persistent route guidance, recovery initialized from measured vehicle state, and predictive continuation checks. Polynomial references are checked using Bernstein bounds and subdivision. Integrations include EGO v1, EGO v2, MINCO and SANDO.",
  "deliverables": "On 100 shared MetaUrban tasks with simulated quadrotor dynamics, TRUCE reached the goal in 83% of tasks with no recorded contacts, compared with 22% for official ROS EGO v1 and 26% for EGO v1 with Gatekeeper. A separate 240-run study increased aggregate goal reaching from 104/120 to 118/120 and reduced recorded contacts from eight to zero, at increased computation and travel time. These are simulation results, not a real-world safety guarantee. First-author manuscript with David Boyle, submitted to ICRA 2027.",
  "tools": [
    "Quadrotor planning",
    "Bernstein bounds",
    "Predictive continuation",
    "MetaUrban",
    "EGO / MINCO / SANDO"
  ],
  "gallery": []
},
{
  "slug": "wildfire-prediction",
  "title": "Physics-Constrained Wildfire Spread and Fireline Prediction",
  "category": "Machine Learning",
  "year": "2026",
  "status": "Research in progress",
  "organization": "Texas A&M University",
  "role": "Research Assistant · Advisor: Yiwei Lyu · July 2026–present",
  "cover": "/images/research/wildfire-prediction.svg",
  "hero": "/images/research/wildfire-prediction.svg",
  "heroCaption": "Concept diagram illustrating the project approach.",
  "excerpt": "Learned spread-rate corrections and differentiable anisotropic Eikonal propagation for fireline and arrival-time forecasting.",
  "overview": "This research combines physical models of wildfire spread with learned corrections. The goal is to forecast fireline geometry and arrival time while examining how physical constraints can support useful predictions under changing conditions.",
  "approach": "I develop fireline forecasts using differentiable anisotropic Eikonal propagation, and build FireBench and WRF-SFIRE simulation and evaluation pipelines. Comparisons consider physical and neural baselines, with fireline geometry and arrival-time errors as evaluation targets.",
  "deliverables": "Current work covers simulation and evaluation pipelines, fireline forecasting, and investigation of fire-intensity prediction and uncertainty modelling using fuel-consumption and energy-budget constraints. Research is ongoing; no final performance claim is made here.",
  "tools": [
    "Physics-constrained learning",
    "Eikonal propagation",
    "FireBench",
    "WRF-SFIRE",
    "Uncertainty modelling"
  ],
  "gallery": []
},
{
  "slug": "uav-teleoperation",
  "title": "UAV Teleoperation and Robotic Manipulation",
  "category": "Robotics",
  "year": "2026",
  "status": "Research in progress",
  "organization": "Penn State University · Aerial Robots & Interaction (ARI) Lab",
  "role": "Research Assistant · Advisor: Junyi Geng · July 2026–present",
  "cover": "/images/research/uav-teleoperation.svg",
  "hero": "/images/research/uav-teleoperation.svg",
  "heroCaption": "Concept diagram illustrating the project approach.",
  "excerpt": "Operator viewpoints, camera configuration, robotic-arm control and simulation for teleoperation experiments.",
  "overview": "At the ARI Lab, I work on UAV teleoperation and robotic manipulation, focusing on the views and control functionality used by an operator during experiments.",
  "approach": "I configure operator viewpoints and camera views for UAV teleoperation, and develop robotic-arm control functionality and software simulations to support teleoperation experiments.",
  "deliverables": "Ongoing contributions include viewpoint and camera configuration, arm-control functionality, and experimental simulation tools. The project is in development; a completed user study or validated performance improvement is not claimed.",
  "tools": [
    "Teleoperation",
    "Operator viewpoints",
    "Camera configuration",
    "Robot control",
    "Simulation"
  ],
  "gallery": []
},
{
  "slug": "connectome-flight",
  "title": "Connectome-Inspired Flight Control Across Morphologies",
  "category": "Robotics",
  "year": "2026",
  "status": "Early exploration · training not started",
  "organization": "Independent research exploration",
  "role": "Research design and data preparation",
  "cover": "/images/research/connectome-flight.svg",
  "hero": "/images/research/connectome-flight.svg",
  "heroCaption": "Concept diagram illustrating the project approach.",
  "excerpt": "Exploring whether MaleCNS connectivity can provide useful structural priors for transferable flight controllers.",
  "overview": "This early-stage project asks whether connectivity, local feedback and descending/ascending organization extracted from the MaleCNS v1.0 connectome can improve disturbance recovery and transfer between multirotor configurations.",
  "approach": "The planned controller uses a shared recurrent core with perception and actuator adapters specific to each vehicle. The initial scope is multirotors with the same motor count and held-out mass, inertia and layouts. Planned comparisons use matched modular networks and rewired graphs under the same training budget.",
  "deliverables": "Official MaleCNS v1.0 data have been downloaded and verified. Circuit selection, controller design and simulator selection remain research tasks; training has not started. Transfer across vehicle morphologies is a research objective, not a demonstrated result.",
  "tools": [
    "MaleCNS v1.0",
    "Connectomics",
    "Recurrent control",
    "Morphology transfer",
    "Data verification"
  ],
  "gallery": []
},
{
  "slug": "synthetic-data",
  "title": "Multi-View Synthetic Data and Pose Annotation",
  "category": "Computer Vision",
  "year": "2025",
  "status": "Project completed",
  "organization": "Independent project",
  "role": "Blender synthetic-data toolchain · July–August 2025",
  "cover": "/images/research/synthetic-data.svg",
  "hero": "/images/research/synthetic-data.svg",
  "heroCaption": "Concept diagram illustrating the project approach.",
  "excerpt": "A Blender Python pipeline for RGB, depth, segmentation and pose annotations with randomized cameras and scenes.",
  "overview": "I built a synthetic-data toolchain to support object retrieval and pose estimation with aligned image, geometry and annotation outputs.",
  "approach": "The pipeline combines camera trajectories, domain randomization and viewpoint perturbations in Blender. Pyrender-based simulation, PLY reconstruction and automatic oriented bounding boxes support geometry processing and export.",
  "deliverables": "A multi-modal generation and annotation pipeline producing RGB, depth, segmentation and pose data, with reconstruction and bounding-box utilities for downstream perception experiments.",
  "tools": [
    "Blender Python",
    "Pyrender",
    "RGB-D",
    "Domain randomization",
    "Pose annotation"
  ],
  "gallery": []
},
{
  "slug": "robot-arm-grasping",
  "title": "Vision-Guided Six-DoF Robotic Grasping",
  "category": "Robotics",
  "year": "2024",
  "status": "Project completed",
  "organization": "Independent project",
  "role": "Robotic-arm perception and control · July–September 2024",
  "cover": "/images/research/robot-arm-grasping.svg",
  "hero": "/images/research/robot-arm-grasping.svg",
  "heroCaption": "Concept diagram illustrating the project approach.",
  "excerpt": "Object grasping with YOLOv8, Intel RealSense, hand–eye calibration and inverse kinematics.",
  "overview": "This independent project integrates RGB-D perception and a six-degree-of-freedom robotic arm into an object-grasping pipeline.",
  "approach": "YOLOv8 detections and Intel RealSense RGB-D measurements provide object observations. Hand–eye calibration maps these measurements into the robot frame, while IKPy provides inverse-kinematics solutions and Python/UART handles arm commands.",
  "deliverables": "An integrated perception-to-control grasping pipeline linking object detection, depth sensing, calibration, inverse kinematics and hardware communication.",
  "tools": [
    "YOLOv8",
    "Intel RealSense",
    "IKPy",
    "Python / UART",
    "Hand–eye calibration"
  ],
  "gallery": []
},
{
  "slug": "household-manipulation",
  "title": "Vision-Based Household Robot Manipulation",
  "category": "Robotics",
  "year": "2024",
  "status": "Research placement completed",
  "organization": "KUKA Robotics · Embodied Intelligence",
  "role": "Research Assistant · July–September 2024",
  "cover": "/images/research/household-manipulation.svg",
  "hero": "/images/research/household-manipulation.svg",
  "heroCaption": "Concept diagram illustrating the project approach.",
  "excerpt": "Stereo-vision manipulation, reinforcement-learning pipelines and robot-state monitoring for household tasks.",
  "overview": "At KUKA Robotics, I worked on vision-based perception and manipulation for household robots, including oven-door and screw-tightening tasks.",
  "approach": "I implemented stereo-vision task components and built reinforcement-learning pipelines in RoboCasa, Isaac Gym and MuJoCo, including custom rewards, domain randomization and sim-to-real transfer work.",
  "deliverables": "Contributions included task implementations, simulation pipelines, ROS monitoring and robot-state displays, as well as 6D pose-estimation algorithms, experiments and manuscript writing.",
  "tools": [
    "Stereo vision",
    "RoboCasa",
    "Isaac Gym",
    "MuJoCo",
    "ROS"
  ],
  "gallery": []
},
{
  "slug": "statistical-machine-learning",
  "title": "Statistical Machine Learning for GDP Classification",
  "category": "Machine Learning",
  "year": "2024",
  "status": "Academic project completed",
  "organization": "Imperial College London",
  "role": "Data Science project · April–June 2024",
  "cover": "/images/research/statistical-machine-learning.svg",
  "hero": "/images/research/statistical-machine-learning.svg",
  "heroCaption": "Concept diagram illustrating the project approach.",
  "excerpt": "Comparing Random Forest and XGBoost for GDP classification, with model selection and feature analysis.",
  "overview": "This academic project studies classification using statistical machine-learning methods and examines the contribution of feature selection and model tuning.",
  "approach": "I used Random Forest and XGBoost with GridSearchCV for tuning, recursive feature elimination for feature selection, and UMAP to inspect class separability.",
  "deliverables": "The project achieved 81.7% test accuracy for GDP classification on its evaluation split. This result is specific to the project dataset and split.",
  "tools": [
    "Random Forest",
    "XGBoost",
    "GridSearchCV",
    "RFE",
    "UMAP"
  ],
  "gallery": []
},
  {
    slug: 'teleoperation',
    status: 'Project completed',
    title: 'Mixed-Reality Humanoid Robot Teleoperation',
    category: 'Robotics', 
    year: '2025',
    cover:
      '/images/Teleop/cover.jpg',
    hero:
      '/images/Teleop/cover.jpg',
    excerpt: "Vision Pro humanoid teleoperation with spatial anchoring, hand/object tracking, streaming and demonstration recording.",
    tools: ["Apple Vision Pro", "Spatial anchoring", "Hand/object tracking", "Bidirectional streaming", "Data collection"],
    overview: "During my 2025 research placement at Midea Group, I developed mixed-reality teleoperation functionality for humanoid manipulation and demonstration collection.",
    approach: "The system combines spatial anchoring, hand/object tracking, bidirectional streaming and recording/playback, supporting manipulation experiments and reinforcement-learning data collection.",
    deliverables: "A teleoperation and demonstration-recording workflow developed alongside perception, control and visualization integration.",
    zh: {
    "title": "混合现实人形机器人遥操作",
    "category": "机器人",
    "excerpt": "基于 Vision Pro 的空间锚定、手部与物体跟踪、双向流传输及演示录制。",
    "overview": "在美的集团的研究实习中开发人形机器人遥操作与演示采集功能。",
    "approach": "集成空间锚定、跟踪、双向流传输与录制回放，支持操作实验及强化学习数据采集。",
    "deliverables": "遥操作和演示录制流程，以及感知、控制和可视化的系统集成。"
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
    status: 'Project completed',
    title: "Open-Vocabulary 6D Pose Estimation",
    category: 'Computer Vision',
    year: '2025',
    cover:
      '/images/6dpose/6Dposeestimate.jpg',
    hero:
      '/images/6dpose/6Dposeestimate.jpg',
    excerpt: "Integrating GroundingDINO, SAM-HQ, DINOv3 and FoundationPose for CAD-based and non-CAD object pose estimation.",
    tools: ['PyTorch', 'Blender', 'Computer Vision', 'ROS', 'Deep Learning'],
    overview: "This work connects open-vocabulary detection and segmentation with object pose estimation for robotic manipulation.",
    approach: "I integrated GroundingDINO, SAM-HQ, DINOv3 and FoundationPose to support CAD-based and non-CAD object workflows, with synthetic data and geometry-processing tools supporting experiments.",
    deliverables: "An integrated perception pipeline developed during my 2025 Midea Group research placement, supported by a separate Blender synthetic-data toolchain.",
    zh: {
    "title": "开放词汇 6D 位姿估计",
    "category": "计算机视觉",
    "excerpt": "集成 GroundingDINO、SAM-HQ、DINOv3 和 FoundationPose，支持有 CAD 与无 CAD 的物体位姿估计。",
    "overview": "将开放词汇检测与分割连接到机器人操作的物体位姿估计流程。",
    "approach": "集成检测、分割、特征与位姿估计模块，并用合成数据与几何处理工具支持实验。",
    "deliverables": "在美的研究实习期间开发的感知流程，以及独立的 Blender 合成数据工具链。"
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
    status: 'Project completed',
    title: 'Nature Kit — Children\'s Devices',
    category: 'Industrial Design',
    year: '2025',
    cover:
      '/images/naturekit/cover.png',
    hero:
      '/images/naturekit/cover.png',
    excerpt: "An interactive early-childhood product developed through museum and nursery research, CAD, interface design and generative storytelling.",
    tools: ['JavaScript', 'Python', 'CAD', 'Flask', 'SSL', 'Web Development'],
    overview: "Nature Kit is an industrial design engineering project exploring interactive products for early childhood.",
    approach: "Museum and nursery research informed the concept. I developed manufacturing-ready CAD, a front-end interface and generative storytelling, alongside business and cost analysis.",
    deliverables: "A product design, CAD models, interface and storytelling work, with manufacturing and business considerations documented in the project portfolio.",
    zh: {
    "title": "Nature Kit — 儿童交互产品",
    "category": "工业设计",
    "excerpt": "通过博物馆与幼儿园调研，结合 CAD、界面设计与生成式故事设计儿童交互产品。",
    "overview": "探索幼儿交互产品的工业设计工程项目。",
    "approach": "结合用户调研、面向制造的 CAD、前端界面、生成式故事及商业成本分析。",
    "deliverables": "产品设计、CAD 模型、界面和故事模块，以及制造和商业分析。"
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
    slug: 'pourfect',
    status: 'Project completed',
    title: 'Pourfect',
    category: 'Product Design',
    year: '2024',
    cover:
      '/images/hcde/cover.jpg',
    hero:
      '/images/hcde/cover.jpg',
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

projects.sort((a, b) => Number(b.year) - Number(a.year));

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
