export type Product = {
  id: string;
  name: string;
  tagline: string;
  price: number; // USD
  description: string;
  benefits: { title: string; body: string }[];
  image: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "ergospine-cervical-pillow",
    name: "ErgoSpine Cervical Pillow",
    tagline: "Orthopedic memory-foam support",
    price: 129,
    description:
      "Contoured memory foam that cradles the cervical curve, decompressing the neck through the night. Developed with our clinicians for side and back sleepers.",
    benefits: [
      {
        title: "Clinician-shaped contour",
        body: "The dual-height profile keeps the cervical spine neutral whether you sleep on your back or side, reducing morning stiffness.",
      },
      {
        title: "Pressure-diffusing foam",
        body: "Medical-grade memory foam distributes load across the neck and shoulders instead of concentrating it at the occiput.",
      },
      {
        title: "Breathable, washable cover",
        body: "Thermo-regulating knit keeps the surface cool; the cover unzips for machine washing.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?q=80&w=1800",
  },
  {
    id: "pure-magnesium-oil",
    name: "Pure Magnesium Oil",
    tagline: "Transdermal muscle recovery spray",
    price: 34,
    description:
      "Zechstein-sourced magnesium chloride in a fast-absorbing spray. Applied directly to fatigued muscle groups to support relaxation and recovery.",
    benefits: [
      {
        title: "Direct to the tissue",
        body: "Transdermal delivery reaches the muscle without the digestive discomfort oral magnesium can cause.",
      },
      {
        title: "Ancient seabed purity",
        body: "Sourced from the Zechstein seabed — among the purest natural magnesium deposits on earth.",
      },
      {
        title: "Clinic protocol approved",
        body: "The same formulation our therapists use after deep-tissue and post-op sessions.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=1800",
  },
  {
    id: "percussive-therapy-gun",
    name: "Percussive Therapy Gun",
    tagline: "Deep-tissue recovery, engineered",
    price: 249,
    description:
      "A near-silent brushless motor drives 16mm-amplitude percussion through five clinician-designed heads. Pre-programmed recovery routines match our in-clinic protocols.",
    benefits: [
      {
        title: "16mm clinical amplitude",
        body: "Reaches deep muscle layers that consumer-grade massagers skim over, flushing tissue and easing trigger points.",
      },
      {
        title: "QuietGlide™ motor",
        body: "Under 45dB at full power — use it at your desk, or courtside, without turning heads.",
      },
      {
        title: "Guided recovery programs",
        body: "Five routines developed by our physiotherapists, from morning activation to post-training flush.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1600334129128-685c5582fd35?q=80&w=1800",
  },
  {
    id: "density-foam-roller",
    name: "Density Pro Foam Roller",
    tagline: "Graduated-firmness myofascial release",
    price: 59,
    description:
      "A triple-zone EVA roller with graduated firmness — soft for warm-up, firm ridges for targeted myofascial release along the thoracic spine and IT band.",
    benefits: [
      {
        title: "Three release zones",
        body: "Smooth, wave and ridge zones let you progress from gentle warm-up to deep, targeted release in one tool.",
      },
      {
        title: "Spine-safe channel",
        body: "A central relief channel keeps pressure off the vertebrae while you work the paraspinal muscles.",
      },
      {
        title: "Won't lose its shape",
        body: "High-density EVA core rated for daily clinical use — no soft spots after months of rolling.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1800",
  },
  {
    id: "marine-collagen-peptides",
    name: "Marine Collagen Peptides",
    tagline: "Joint & connective tissue support",
    price: 48,
    description:
      "Hydrolyzed type-I collagen peptides from wild-caught sources, paired with vitamin C for synthesis support. Unflavored, dissolves clear in anything.",
    benefits: [
      {
        title: "Clinically dosed",
        body: "10g of hydrolyzed peptides per serving — the dose used in connective-tissue research, not a sprinkle.",
      },
      {
        title: "Paired with vitamin C",
        body: "Collagen synthesis is vitamin-C dependent; every serving includes the cofactor your tissue actually needs.",
      },
      {
        title: "Dissolves clear",
        body: "Unflavored and fully soluble — coffee, smoothies or plain water, no grit and no taste.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=1800",
  },
  {
    id: "align-posture-trainer",
    name: "ALIGN Posture Trainer",
    tagline: "Wearable postural biofeedback",
    price: 89,
    description:
      "A discreet wearable that vibrates gently when you slouch, retraining postural endurance between clinic visits. Pairs with the ALIGN app for daily scores.",
    benefits: [
      {
        title: "Gentle biofeedback",
        body: "A soft vibration cue — not a shock, not an ache — reminds you to lengthen the moment you drift forward.",
      },
      {
        title: "Builds endurance, not dependence",
        body: "Adaptive sensitivity backs off as your postural stamina improves, graduating you out of the device.",
      },
      {
        title: "Tracks what your clinician sees",
        body: "Daily posture scores sync to the ALIGN app so your therapist can adjust your program with real data.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1800",
  },
];

export function getProduct(id: string) {
  return PRODUCTS.find((p) => p.id === id);
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(value);
}
