export interface CoreResearchPillar {
  slug: string;
  title: string;
  summary: string;
  description: string;
  focusPoints: string[];
}

export const CORE_RESEARCH_PILLARS: CoreResearchPillar[] = [
  {
    slug: "explainable-ai-for-healthcare",
    title: "Explainable AI for healthcare",
    summary:
      "Machine learning and pattern recognition for digital health, designed so its decisions can be explained.",
    description:
      "We develop interpretable machine learning and deep learning architectures for physiological signals and clinical data. By pairing temporal attribution, feature-importance ranking, and clinically meaningful biomarkers, our models expose why a prediction is made so clinicians and researchers can audit, trust, and act on algorithmic outputs.",
    focusPoints: [
      "Temporal attribution and saliency mapping on ECG, PPG, and multimodal waveforms",
      "Clinically grounded feature importance and uncertainty estimation",
      "Transparent decision-support pipelines for diagnostic and monitoring workflows",
    ],
  },
  {
    slug: "affective-computing",
    title: "Affective computing",
    summary:
      "Stress, emotion, mental health and wellbeing estimated from physiological signals and behaviour.",
    description:
      "Our affective computing research fuses cardiac, electrodermal, respiratory, and behavioural cues to model stress, cognitive load, arousal, and valence in real time. We design robust representations that generalize across individuals and everyday environments for mental health and wellbeing assessment.",
    focusPoints: [
      "Multimodal fusion of ECG, EDA, respiration, and facial/vocal cues",
      "Continuous valence–arousal trajectory modeling and stress detection",
      "Subject-independent adaptation for real-world mental wellbeing monitoring",
    ],
  },
  {
    slug: "behaviour-analytics",
    title: "Behaviour analytics",
    summary:
      "Attention and daily behaviour understood from cameras and ambient sensors, including in vehicles.",
    description:
      "Using unobtrusive cameras and ambient room or cabin sensors, we analyze human movement, posture, gaze, and activity patterns over time. A major application area is driver-state and in-vehicle inattention monitoring, alongside continuous ambient activity assessment in clinical and home settings.",
    focusPoints: [
      "Driver attention, drowsiness, and cognitive distraction detection",
      "Spatiotemporal trajectory and activity raster analysis from ambient sensors",
      "Privacy-preserving visual and depth-based behaviour understanding",
    ],
  },
  {
    slug: "wearables-and-sensors",
    title: "Wearables and sensors",
    summary:
      "Biomedical devices, smart garments and sensors that capture signals in everyday settings.",
    description:
      "We design and validate body-worn sensing systems, smart textile electrodes, and multi-sensor acquisition hardware that capture high-fidelity cardiac, respiratory, and motion signals outside the clinic. Our work bridges hardware prototyping, motion-artifact suppression, and edge signal quality assessment.",
    focusPoints: [
      "Smart-shirt textile electrodes for unobtrusive ECG and respiration capture",
      "Multi-wearable synchronization and motion-artifact mitigation",
      "Low-power edge acquisition for continuous ambulatory monitoring",
    ],
  },
  {
    slug: "signal-and-image-analysis",
    title: "Signal and image analysis",
    summary:
      "Methods for biomedical signals such as ECG and PPG, and for medical and infrared images.",
    description:
      "We build mathematical and deep-learning methods for denoising, feature extraction, and structural segmentation across 1D physiological waveforms and 2D/3D medical and thermal-infrared images. Our pipelines support both morphological waveform analysis and quantitative clinical imaging.",
    focusPoints: [
      "R-peak, HRV, and morphological feature extraction from ECG and PPG",
      "Automated segmentation and quantitative analysis in MRI, CT, and thermal imaging",
      "Cross-modal representation learning combining waveforms and imaging",
    ],
  },
  {
    slug: "iomt-and-smart-spaces",
    title: "IoMT and smart spaces",
    summary:
      "Connected devices and smart environments, with privacy, ethics, regulation and medical standards in view.",
    description:
      "We architect Internet of Medical Things (IoMT) ecosystems that connect bedside monitors, ambient room sensors, and secure clinical gateways. Every system is engineered with interoperability, data security, regulatory compliance, and ethical deployment in healthcare environments.",
    focusPoints: [
      "Ambient patient monitoring with secure medical gateway architectures",
      "Interoperable health-data standards, privacy, and edge-to-cloud pipelines",
      "Responsible, regulation-aware deployment in clinical and assisted-living spaces",
    ],
  },
];

export const CORE_RESEARCH_TITLES = new Set(
  CORE_RESEARCH_PILLARS.map((p) => p.title.toLowerCase()),
);

export function slugifyResearchTitle(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
