interface ResearchTopic {
  slug: string;
  title: string;
  summary: string;
  description: string;
  publicationId: string;
  legacySlug?: string;
}

export const researchTopics: ResearchTopic[] = [
  {
    slug: "explainable-ai-for-healthcare",
    publicationId: "openalex-W7128805449",
    title: "AI & Explainable AI for Healthcare",
    summary: "How clinical data and biosignals shape AI predictions.",
    description:
      "We build machine learning models for clinical data and physiological signals. We study which features and time intervals drive each prediction so clinicians can examine the evidence behind it.",
  },
  {
    slug: "signal-and-image-analysis",
    publicationId: "openalex-W7203502925",
    title: "Biomedical Signal Processing",
    summary: "Finding patterns in heart, pulse and breathing signals.",
    description:
      "We develop methods to reduce noise and extract features from ECG, PPG and respiratory signals. We study how waveform shape, beat timing and heart rate variability change with health and activity.",
  },
  {
    slug: "medical-image-processing-in-ai",
    publicationId: "openalex-W7214734366",
    title: "Medical Imaging & Computer Vision",
    summary: "Detecting and measuring changes in medical images.",
    description:
      "We use computer vision to identify anatomical structures and detect abnormalities in clinical and thermal images. Our work includes image segmentation and early detection of keratoconus from corneal images.",
  },
  {
    slug: "multimodal-sensor-fusion",
    publicationId: "openalex-W7225125323",
    title: "Multimodal Sensor Fusion",
    summary: "Combining wearable, camera and ambient sensor data.",
    description:
      "We combine signals from wearables, cameras and ambient sensors to assess stress, attention and cognitive workload. We study how models can use complementary signals when a sensor is noisy or unavailable.",
    legacySlug: "ai-driven-physiological-stress-assessment",
  },
  {
    slug: "affective-computing",
    publicationId: "openalex-W4382632347",
    title: "Affective Computing & Mental Health",
    summary: "Tracking stress and emotion through physiological changes.",
    description:
      "We study how heart activity, skin conductance, respiration and facial expressions reflect stress and emotion. Our work includes continuous assessment of emotional wellbeing and mental workload in everyday settings.",
  },
  {
    slug: "behaviour-analytics",
    publicationId: "openalex-W7150999826",
    title: "Human Behaviour & Activity Recognition",
    summary: "Recognising daily activities, posture and attention.",
    description:
      "We use cameras, wearables and ambient sensors to study movement, posture and gaze. Applications include fall detection, sleep posture estimation, driver inattention and monitoring pilot workload.",
  },
  {
    slug: "neurotechnology",
    publicationId: "openalex-W7215095311",
    title: "Neurotechnology",
    summary: "Studying brain activity during emotion and cognitive tasks.",
    description:
      "We analyse EEG and functional near-infrared spectroscopy signals to study emotion and cognitive load. We also investigate how neural signals can be used to control devices.",
  },
  {
    slug: "wearables-and-sensors",
    publicationId: "openalex-W4294975496",
    title: "Wearable Sensors & Biomedical Devices",
    summary: "Smart garments and devices for everyday monitoring.",
    description:
      "We design wearable instruments and textile electrodes to record heart activity, respiration and movement outside the clinic. We study how motion affects signal quality and how sensors can transmit measurements wirelessly.",
  },
  {
    slug: "contactless-physiological-assessment",
    publicationId: "openalex-W4416149766",
    title: "Contactless Physiological Monitoring",
    summary: "Measuring pulse and breathing from video and thermal images.",
    description:
      "We estimate vital signs from subtle changes in skin colour, temperature and movement. Our work includes camera-based pulse and respiration monitoring in vehicles and other everyday environments.",
  },
  {
    slug: "iomt-and-smart-spaces",
    publicationId: "openalex-W4409244618",
    title: "IoMT & Smart Environments",
    summary: "Connected medical devices for care and independent living.",
    description:
      "We study how the Internet of Medical Things connects wearable and ambient sensors in homes and clinical settings. Our work on assisted living considers data privacy, ethics, regulation and medical standards.",
  },
];
