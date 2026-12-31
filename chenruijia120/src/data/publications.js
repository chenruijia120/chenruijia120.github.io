export default [
  {
    title: 'ARGaze: Autoregressive Transformers for Online Egocentric Gaze Estimation',
    venue: 'Transactions on Machine Learning Research (TMLR)',
    authors:
      'Jia Li, Wenjie Zhao, Yuheng Wu, Ruijia Chen, Bolin Lai, Shijian Deng, Jon E. Froehlich, Yuhang Zhao, Yapeng Tian',
    summary:
      'A bounded-memory causal transformer for online egocentric gaze estimation that uses recent gaze predictions to retrieve cached visual evidence while grounding each prediction in the current frame.',
    tags: ['full', 'gaze'],
    links: {
      Paper: 'https://openreview.net/pdf?id=IEoQd2RT1m',
    },
    image: require('@/assets/publications/TMLR2026.png'),
    width: 4587,
    height: 2924,
    alt: 'The figure shows six consecutive frames from a coffee-making experiment, comparing exocentric and egocentric views, ground-truth gaze points, and gaze prediction heatmaps from GLC* and ARGaze. As the participant stirs coffee and withdraws the stirring tool, GLC* predictions drift toward the moving hands, highlighted by orange ellipses, while ARGaze maintains more stable predictions on the coffee cup, demonstrating greater robustness to hand and tool distractors.',
  },
  {
    title:
      'Demonstration of VisiAgent: A Mixed Reality Agent with Visual Reference and Guidance for People with Low Vision',
    venue:
      "Adjunct Proceedings of the 39th Annual ACM Symposium on User Interface Software and Technology (UIST '26 Adjunct)",
    authors: 'Ruijia Chen, Yuhang Zhao',
    summary:
      'A mixed-initiative agent in augmented reality that provides visual-reference grounding and multimodal feedback coordination for people with low vision.',
    tags: ['posters', 'a11y', 'mr'],
    links: {
      Demo: 'https://drive.google.com/file/d/1wVtr4yZG3930O6t8sxCDQFzvqm5fyZyC/view?usp=sharing',
      Paper: 'https://dl.acm.org/doi/full/10.1145/3830397.3842446',
    },
    image: require('@/assets/publications/VisiAgentDemo.png'),
    width: 3200,
    height: 1300,
    alt: "Demonstration of VisiAgent. VisiAgent supports people with low vision (PLV) in grounding visual references and receiving synchronized multimodal feedback during daily tasks. We illustrate VisiRef across several challenging daily tasks for PLV. (A) VisiAgent shows a cursor that indicates the user's attention and applies semi-transparent color overlays to objects swept by the user's pointing as candidate visual references. (B) When the user asks to compare similar objects, VisiAgent provides distinguishing information (i.e., different flavors) and highlights relevant parts of each object in sync with the audio narration. (C) When the user is completing an aiming task, VisiAgent outlines the source target (i.e., bottle opening) and destination target (i.e., mug rim), and renders a trajectory to guide alignment. (D) If the user is searching for a target, VisiAgent outlines the target and provides an arrow cue to guide the user's attention. When VisiAgent describes the target, it outlines relevant details according to the audio narration. (E) VisiAgent provides timely intervention when needed. For example, when the user's hand approaches a nearby hazard (e.g., scissors), VisiAgent highlights the danger with a flashing outline and provides a spatial audio warning.",
  },
  {
    title:
      'Demonstration of ScoreSight: Real-time Piano Music Reading Support for People with Decreased Central Vision',
    venue:
      "Adjunct Proceedings of the 39th Annual ACM Symposium on User Interface Software and Technology (UIST '26 Adjunct)",
    authors: 'Tianyi Zhang, Yihan Wu, Varun Ganesh, Ruijia Chen†, Yuhang Zhao',
    summary:
      'A music reading system that combines real-time score following with adaptive visual guidance to support score reading during live piano performance for musicians with decreased central vision.',
    tags: ['posters', 'a11y', 'mr'],
    links: {
      Paper: 'https://dl.acm.org/doi/full/10.1145/3830397.3842491',
    },
    image: require('@/assets/publications/ScoreSightDemo.png'),
    width: 1449,
    height: 638,
    alt: 'Interface and key features of ScoreSight, shown in three parts. A dash-dotted line indicates the natural preview behavior across the line transition. (a) Real-Time Following continuously tracks the musician’s live performance with a dynamic magnifier lens centered on the current playing position. As the magnifier approaches the end of a staff line, a preview magnifier appears at the beginning of the next line. (b) Visual Guidance shows a simplified guidance score that preserves staff lines, clefs, and barlines while removing detailed musical notation. A guidance line connects consecutive note positions, with breaks at rests and staff boundaries, and event markers highlight large leaps and chords. (c) Customization shows interface controls that allow low-vision musicians to adjust magnification, interface colors, and the guidance line color based on their visual needs and reading preferences.',
  },
  {
    title:
      'NaviNote: Enabling In-situ Spatial Annotation Authoring to Support Exploration and Navigation for Blind and Low Vision People',
    venue: "Proceedings of the 2026 CHI Conference on Human Factors in Computing Systems (CHI '26)",
    authors:
      'Ruijia Chen*, Yuheng Wu*, Charlie Houseago, Filipe Gaspar, Filippo Aleotti, Dorian Gálvez-López, Oliver Johnston, Diego Mazala, Guillermo Garcia-Hernando, Maryam Bandukda, Gabriel Brostow, Jessica Van Brummelen',
    summary:
      'A voice-based mobile AR application that combines LLMs and visual positioning systems (VPS) to help blind and low-vision users place in-situ annotations and navigate to precise locations.',
    tags: ['full', 'a11y', 'mr'],
    links: {
      Presentation: 'https://www.youtube.com/watch?v=M0kIoho02hM',
      Paper: 'https://dl.acm.org/doi/10.1145/3772318.3790589',
    },
    image: require('@/assets/publications/NaviNote.jpg'),
    width: 3910,
    height: 2200,
    alt: 'NaviNote teaser figure: A five-stage pipeline is shown with five panels. Each panel shows a user wearing a vest and speech bubbles representing communication between NaviNote and the user. In (1), the user asks, "Where am I?" The system responds, "You\'re at the park entrance. There\'s a statue nearby..." The user follows up, "Please guide me to the statue!" In (2), NaviNote provides navigation instructions: "Walk straight for 15 meters..." and "...podium ahead at 10 o\'clock." In (3), the user listens to a nearby spatial annotation: "Be careful, there are 16 steps ahead." In (4), the user asks, "What did others say about the statue?" The system responds, "One annotation notes that the statue is of Cicero, a famed orator, lawyer, and politician." In (5), the user creates a spatial annotation: "There\'s a nice café with accessible restrooms here." During the interaction, the user wears a vest that holds a smartphone with its camera facing forward. The smartphone uses a Visual Positioning System (VPS) to determine the user\'s precise position within a pre-scanned area.',
    award: 'Honourable Mention Award',
  },
  {
    title:
      'What to Distinguish and How? Opportunities and Challenges of Augmenting Multiple, Cluttered Objects in Complex Scenes for People with Low Vision',
    venue:
      "Proceedings of the 28th International ACM SIGACCESS Conference on Computers and Accessibility (ASSETS '26)",
    authors:
      'Yuheng Wu, Ruijia Chen, Jaewook Lee, Jia Li, Kexin Zhang, Meng Fong Lio, and Weibing Wang, Sanbrita Mondal, Jon E. Froehlich, Yapeng Tian, Yuhang Zhao',
    summary:
      'Investigated how highlighting objects by importance in AR affects attention and scene recall for people with low vision in cluttered environments.',
    tags: ['full', 'a11y', 'mr'],
    links: {
      Paper: 'https://dl.acm.org/doi/10.1145/3797867.3828974',
    },
    image: require('@/assets/publications/ASSETS26.png'),
    width: 2867,
    height: 1613,
    alt: 'SceneGlance augmenting two cluttered scenes for low-vision users, shown side by side. Left, labeled OUTDOOR: a busy street where cyclists, bicycles, cars, pedestrians, and traffic and pedestrian signals are outlined in green to mark higher importance, while the sidewalk and other objects are outlined in blue. Right, labeled INDOOR: a kitchen counter where knives, cups, and a bottle carry yellow solid overlays for higher importance, while utensils, bowls, and other items are outlined in blue.',
  },
  {
    title:
      'Toward Inclusive Programming Support for Novice Programmers with Dyslexia: Insights from a Comparative Study',
    venue:
      "Proceedings of the 41st IEEE/ACM International Conference on Automated Software Engineering (ASE '26)",
    authors: 'Zihan Fang, Janice Chung, Ruijia Chen, Marcia Barnes, Yuhang Zhao, Yu Huang',
    summary:
      'Conducted an eye-tracking study with 24 novice programmers to examine how dyslexia affects comprehension of code and English prose.',
    tags: ['full', 'a11y', 'gaze'],
    links: {
      Paper: 'https://dl.acm.org/doi/abs/10.1145/3832783.3834414',
    },
    image: require('@/assets/publications/ASE26.png'),
    width: 1111,
    height: 631,
    alt: 'An example of how code may appear to programmers with and without dyslexia.',
  },
  {
    title: 'Characterizing Visual Intents for People with Low Vision through Eye Tracking',
    venue:
      "Proceedings of the 27th International ACM SIGACCESS Conference on Computers and Accessibility (ASSETS '25)",
    authors: 'Ru Wang, Ruijia Chen, Anqiao Erica Cai, Zhiyuan Li, Sanbrita Mondal, Yuhang Zhao',
    summary:
      'Combined eye tracking with retrospective interviews to characterize five visual intents and their associated gaze patterns in people with low vision.',
    tags: ['full', 'a11y', 'gaze'],
    links: {
      Paper: 'https://dl.acm.org/doi/full/10.1145/3663547.3746391',
    },
    image: require('@/assets/publications/ASSETS25Ru.png'),
    width: 996,
    height: 214,
    alt: "This figure shows a five-panel visual illustration showcasing five types of visual intent during image-viewing: Searching, Observing, Traversing, Comparing, and Exploring. Each panel contains an an illustration of the same example image (four people having a picnic on the foreground of the image) with mock gaze trajectories overlaid as colored lines and dots representing saccades and fixations. The 'Searching' panel shows sparse gaze scanpaths moving towards the person on the left. 'Observing' shows fixations clustered on the person on the left. 'Traversing' displays scanpaths across multiple people one by one from left to right. 'Comparing' includes back-and-forth gaze movements between the two people on the right. 'Exploring' shows broader, scattered gaze paths covering the entire image. The gaze paths are illustrative and not drawn from real data.",
  },
  {
    title:
      'FocusView: Understanding and Customizing Informational Video Watching Experiences for Viewers with ADHD',
    venue:
      "Proceedings of the 27th International ACM SIGACCESS Conference on Computers and Accessibility (ASSETS '25)",
    authors: "Hanxiu 'Hazel' Zhu, Ruijia Chen, Yuhang Zhao",
    summary:
      'A video interface that helps viewers with ADHD reduce distractions by customizing audio, layout, and captions.',
    tags: ['full', 'a11y'],
    links: {
      Paper: 'https://dl.acm.org/doi/full/10.1145/3663547.3746386',
    },
    image: require('@/assets/publications/ASSETS26Hazel.jpg'),
    width: 2392,
    height: 814,
    alt: 'FocusView teaser figure: Illustration of a distracted learner watching an educational video with visual and audio distractions like music and pop-ups in thought bubbles. The center shows a customizable video interface with controls for audio (denoise & enhance), background (blur/remove), layout options (original, auxiliary removal, speaker focus, content focus), and captions (color, font, size, position, highlight). A processed video on the right displays improved clarity with speaker focus and enhanced captions. Icons below indicate clear speech is kept while music is removed.',
  },
  {
    title:
      'VisiMark: Characterizing and Augmenting Landmarks for People with Low Vision in Augmented Reality to Support Indoor Navigation',
    venue: "Proceedings of the 2025 CHI Conference on Human Factors in Computing Systems (CHI '25)",
    authors: 'Ruijia Chen, Junru Jiang, Pragati Maheshwary, Brianna R Cochran, Yuhang Zhao',
    summary:
      'An AR interface that combines hallway overviews with in-situ landmark labels to support indoor navigation and mental map construction for people with low vision.',
    tags: ['full', 'a11y', 'mr'],
    links: {
      Presentation: 'https://www.youtube.com/watch?v=LqkjHBSFaM0',
      Demo: 'https://drive.google.com/file/d/1Nyx-t0yRIImjBIoKNLLwttbZ5fFA2Myd/view?usp=sharing',
      Paper: 'https://dl.acm.org/doi/full/10.1145/3706598.3713847',
    },
    image: require('@/assets/publications/VisiMark.jpg'),
    width: 1860,
    height: 1046,
    alt: 'This image shows VisiMark system. VisiMark provides landmark augmentations on head-mounted AR to support wayfinding and mental map construction. VisiMark includes two features: (A) Signboard, an overview of hallway structures and upcoming landmarks at intersections, and (B) In-situ Labels, world-anchored icons and texts to highlight the types and positions of landmarks in the physical environment.',
  },
  {
    title:
      'Modeling the Impact of Visual Stimuli on Redirection Noticeability with Gaze Behavior in Virtual Reality',
    venue: "Proceedings of the 2025 CHI Conference on Human Factors in Computing Systems (CHI '25)",
    authors: 'Zhipeng Li, Yishu Ji, Ruijia Chen, Tianqi Liu, Yuntao Wang, Yuanchun Shi, Yukang Yan',
    summary:
      "Developed a model that uses gaze responses to visual stimuli to predict whether users notice changes to their avatars' movements in VR.",
    tags: ['full', 'perception', 'mr', 'gaze'],
    links: {
      Video: 'https://www.youtube.com/watch?v=ZfLArnKg7gE',
      Paper: 'https://dl.acm.org/doi/full/10.1145/3706598.3713392',
    },
    image: require('@/assets/publications/srcCHI25THU.jpg'),
    width: 500,
    height: 364,
    alt: "The image shows the apparatus of the paper's formative study. Wearing a headset, the participant wears three motion trackers to tracktheir arm pose and sit on a comfortable chair. While the virtual avatar mirrors the arm movement of the participant, the participant observes the virtual avatar's movement froma first-person point of view and follows the semi-transparent checkpoint pose to reach the semi-transparent target pose. As the secondary task, a virtual animation will start with diferent durations and locations. The right fgure illustrates the possible locations of the red ball, named Sparse, Median, and Dense, accordingly.",
  },
  {
    title: 'Understanding Mixed Reality Drift Tolerance',
    venue:
      "Proceedings of the Extended Abstracts of the CHI Conference on Human Factors in Computing Systems (CHI EA '25)",
    authors: 'Daniel Killough*, Ruijia Chen*, Yuhang Zhao, Bilge Mutlu',
    summary:
      'Examined how people adjust their handwriting when virtual guides drift out of alignment with physical paper in mixed reality.',
    tags: ['posters', 'perception', 'mr'],
    links: {
      Video: 'https://www.youtube.com/watch?v=Mn6fU_YFgyE',
      Paper: 'https://dl.acm.org/doi/10.1145/3706599.3720161',
    },
    image: require('@/assets/publications/MRDrift.jpg'),
    width: 1947,
    height: 861,
    alt: "This image shows an overview of task interpretations, illustrating: (A) Two primary writing behaviors when responding to drift: following drifted location absolutely versus estimating the un-drifted position; (B) Path deviations from center while following virtual drifted line (red) versus actual invisible line (white); (C) Participant's writing paper with original paper overlaid, showing appropriate blanks (blue boxes) and corresponding written words.",
  },
  {
    title:
      'Exploring the Design Space of Optical See-through AR Head-Mounted Displays to Support First Responders in the Field',
    venue: "Proceedings of the 2024 CHI Conference on Human Factors in Computing Systems (CHI '24)",
    authors:
      'Kexin Zhang, Brianna R Cochran, Ruijia Chen, Lance Hartung, Bryce Sprecher, Ross Tredinnick, Kevin Ponto, Suman Banerjee, Yuhang Zhao',
    summary:
      'Interviewed 26 first responders to identify role-specific needs and inform the design of AR headsets for emergency response.',
    tags: ['full', 'mr'],
    links: {
      Video: 'https://www.youtube.com/watch?v=ousbRtyklQI',
      Paper: 'https://dl.acm.org/doi/10.1145/3613904.3642195',
    },
    image: require('@/assets/publications/CHI2024.jpg'),
    width: 500,
    height: 159,
    alt: 'The image presents different AR cues, such as overview cues, including (1) head-attached map, and (2) 3D Floor plan. Highlighting cues includes (1) door with shade and door with Contour. Directional cues include (1) single arrow pointing a POI, and (2) an array of arrows indicating a path. Labeling cues include (1) icon and text labeling an object, and (2) icons labeling a victim.',
  },
  {
    title:
      'Modeling the Noticeability of User-Avatar Movement Inconsistency for Sense of Body Ownership Intervention',
    venue: "Proceedings of the ACM on Interactive, Mobile, Wearable and Ubiquitous Technologies (IMWUT '22)",
    authors:
      'Zhipeng Li, Yu Jiang, Yihao Zhu, Ruijia Chen, Ruolin Wang, Yuntao Wang, Yukang Yan, Yuanchun Shi',
    summary:
      "Modeled how far an avatar's arm can rotate at the shoulder and elbow before users notice a mismatch with their own movements in VR.",
    tags: ['full', 'perception', 'mr'],
    links: {
      Video: 'https://drive.google.com/file/d/15q4QfytW2d1L4mXLL7pibFZL5xWQFNT-/view?usp=sharing',
      Paper: 'https://dl.acm.org/doi/10.1145/3534590',
    },
    image: require('@/assets/publications/IMWUT2022.png'),
    width: 421,
    height: 350,
    alt: "We investigate the effect of user-avatar movement inconsistency on body ownership. The image shows a person wearing a head-mounted VR headset, where the user's actual arm position is different from the virtual avatar.",
  },
]
