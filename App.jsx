import { useState, useEffect, useRef } from "react";

// ─────────────────────────────────────────────────────────────────
// DATA — ALL topics including General Anatomy, Histology, Embryology
// ─────────────────────────────────────────────────────────────────

const ALL_TOPICS = [

  // ══════════════════════════════════════════════
  //  GENERAL ANATOMY
  // ══════════════════════════════════════════════

  {
    id: "joints_synovial",
    name: "Joints — Classification & Synovial Joints",
    chapter: "General Anatomy",
    priority: "B",
    freq: 4,
    years: ["2021 Main (indirect)","2022 Main","2022 Supp","2025 Sep"],
    types: { long: 0, short: 2, note: 2, diagram: 0 },
    highestMarks: 6,
    questions: [
      "Primary cartilaginous joint vs secondary cartilaginous joint. (2021 Supp – Short Answer)",
      "Describe end arteries with examples and clinical importance. (2022 Main – Short Answer)",
      "Classification of synovial joint according to shape with examples. (2025 Sep – Short Answer 4 marks)",
      "Hip joint: type, subtype, ligaments, movements, applied anatomy. (2025 Sep – Short Note)",
    ],
    trend: "Classification of joints is a standard short answer. Synovial joint subtypes (plane, hinge, pivot, condyloid, saddle, ball-and-socket) with examples are routinely asked.",
    highYield: [
      "Fibrous joints: suture, gomphosis, syndesmosis",
      "Cartilaginous: primary (synchondrosis — epiphyseal plate) vs secondary (symphysis — intervertebral disc)",
      "Synovial: 6 subtypes — plane (acromioclavicular), hinge (elbow), pivot (proximal radioulnar), condyloid (wrist), saddle (1st CMC), ball-and-socket (hip, shoulder)",
      "End arteries: no anastomosis → infarction if blocked; e.g. central artery of retina, coronary, renal segmental, splenic, cerebral",
      "Bursae: synovial-lined sacs; prepatellar, olecranon, subdeltoid — clinical: bursitis",
    ],
    predicted: [
      "Classify joints with examples. Describe features of synovial joint.",
      "Short note: End arteries — definition, examples, clinical importance.",
      "Define bursa — types, examples, clinical aspects.",
    ],
  },

  {
    id: "fascia_deep",
    name: "Deep Fascia & Fascial Compartments",
    chapter: "General Anatomy",
    priority: "C",
    freq: 2,
    years: ["2022 Main","2022 Supp"],
    types: { long: 0, short: 1, note: 1, diagram: 0 },
    highestMarks: 4,
    questions: [
      "Write a brief note on the modification of deep fascia with examples. (2022 Main – Short Answer)",
      "Enumerate palmer spaces of Hand and describe midpalmar space in details. (2022 Supp – Short Note)",
    ],
    trend: "Deep fascia modifications (retinacula, intermuscular septa, investing layer) are asked as short answers. Palmar spaces are a focused topic.",
    highYield: [
      "Deep fascia modifications: retinacula (extensor/flexor at wrist & ankle), intermuscular septa, investing layer (forms sheaths, pulleys)",
      "Palmar spaces: thenar space (lateral to midpalmar septum), midpalmar space (medial)",
      "Midpalmar space: boundaries — flexor tendons anteriorly, metacarpals posteriorly; infection here causes dorsal oedema",
      "Fascial compartments → compartment syndrome (increased pressure → ischaemia)",
    ],
    predicted: [
      "Short note: Modifications of deep fascia with examples.",
      "Describe midpalmar space — boundaries, contents, clinical significance.",
    ],
  },

  {
    id: "cartilage",
    name: "Cartilage — Types & Histology",
    chapter: "General Anatomy",
    priority: "B",
    freq: 3,
    years: ["2021 Main","2022 Main","2023 Supp"],
    types: { long: 0, short: 1, note: 2, diagram: 1 },
    highestMarks: 4,
    questions: [
      "Enumerate four examples of hyaline cartilage. (2021 Main – Short Answer)",
      "Histological differences between hyaline, elastic, and fibrocartilages. (2022 Main – Short Answer)",
      "Classification of glands. (2023 Supp – Short Answer)",
    ],
    trend: "Cartilage histology differences are a favourite short answer. Hyaline examples appear as 1-mark list questions.",
    highYield: [
      "Hyaline cartilage: most common; articular, costal, tracheal rings, nasal, fetal skeleton — no perichondrium over articular surfaces",
      "Elastic cartilage: elastic fibres; auricle, epiglottis, Eustachian tube — flexible",
      "Fibrocartilage: no perichondrium; intervertebral disc (annulus fibrosus), pubic symphysis, menisci, glenoid labrum",
      "Histological difference: ground substance (hyaline = basophilic homogenous), elastic fibres visible (elastic), collagen bundles (fibrocartilage)",
    ],
    predicted: [
      "Histological differences between the three types of cartilage.",
      "Enumerate examples of hyaline cartilage and their clinical relevance.",
    ],
  },

  {
    id: "epiphysis",
    name: "Epiphysis, Bone Growth & Metaphysis",
    chapter: "General Anatomy",
    priority: "C",
    freq: 3,
    years: ["2021 Main","2023 Main","2023 Supp"],
    types: { long: 0, short: 2, note: 1, diagram: 1 },
    highestMarks: 4,
    questions: [
      "Explain why infection is more common in the metaphyseal region of a growing long bone? (2021 Main – Short Answer)",
      "Epiphysis: definition, types and examples. (2023 Main – Short Answer)",
      "Blood supply of long bones. (2023 Supp – Short Answer)",
    ],
    trend: "Metaphysis infection (osteomyelitis) is a classic short answer. Blood supply of long bone diagram is asked separately.",
    highYield: [
      "Metaphysis: slow blood flow in sinusoidal capillaries → bacteria lodge → osteomyelitis; growth plate nearby → risk of growth arrest",
      "Epiphysis types: pressure (weight-bearing — head of femur), traction (at muscle attachment — greater trochanter), atavistic (pisiform), aberrant (medial epicondyle of humerus)",
      "Blood supply of long bone: nutrient artery (main), metaphyseal + epiphyseal arteries, periosteal vessels",
      "Nutrient artery enters via nutrient foramen, divides ascending + descending",
    ],
    predicted: [
      "Short note: Why is osteomyelitis common in metaphysis?",
      "Draw labelled diagram of blood supply of long bone.",
    ],
  },

  {
    id: "anastomosis",
    name: "Anastomosis — Types & Examples",
    chapter: "General Anatomy",
    priority: "C",
    freq: 2,
    years: ["2023 Supp","2022 Supp"],
    types: { long: 0, short: 1, note: 1, diagram: 0 },
    highestMarks: 4,
    questions: [
      "Anastomosis definition, types with examples and importance. (2023 Supp – Short Answer)",
      "Anastomosis around scapula and elbow joint. (2022 Supp – Short Note)",
    ],
    trend: "Anastomosis is asked as a definition + examples question. Specific anastomoses (scapular, elbow, knee) appear as short notes.",
    highYield: [
      "Definition: communication between two vessels of same or different types",
      "Types: arterial (portal-caval, scapular), arteriovenous, venous (portocaval), capillary",
      "Scapular anastomosis: suprascapular ↔ circumflex scapular (from subscapular) — collateral if subclavian blocked",
      "Elbow anastomosis: profunda brachii → radial collateral ↔ radial recurrent; superior ulnar collateral ↔ anterior ulnar recurrent",
      "Clinical: portocaval anastomosis → varices in portal hypertension",
    ],
    predicted: ["Short note: Anastomosis — types, examples, clinical importance."],
  },

  // ══════════════════════════════════════════════
  //  HISTOLOGY
  // ══════════════════════════════════════════════

  {
    id: "epithelium",
    name: "Epithelium — Types & Histology",
    chapter: "Histology",
    priority: "B",
    freq: 5,
    years: ["2021 Main","2022 Main","2022 Main","2023 Main","2023 Main"],
    types: { long: 0, short: 2, note: 2, diagram: 2 },
    highestMarks: 4,
    questions: [
      "Types of epithelium. (2021 Main – Short Answer)",
      "Labelled diagram of transitional epithelium, location, and its function. (2022 Main – Short Answer)",
      "Histology of transitional epithelium with labelled diagram. (2023 Main – Short Answer)",
      "Name the two organs where transitional epithelium is present. (2021 Supp – Short Answer)",
      "Classification of glands. (2023 Supp – Short Answer)",
    ],
    trend: "Epithelium classification is asked almost every year. Transitional epithelium (urothelium) is the most repeated subtype — diagram + location + function are always expected.",
    highYield: [
      "Simple: squamous (alveoli, mesothelium), cuboidal (kidney tubules, ovary), columnar (GIT), pseudostratified (trachea — ciliated)",
      "Stratified: squamous (keratinised — skin; non-keratinised — oral mucosa, oesophagus), cuboidal (sweat gland ducts), columnar (conjunctiva)",
      "Transitional (urothelium): urinary bladder, ureter, renal pelvis — dome-shaped cells when relaxed, flattened when distended",
      "Transitional epithelium diagram: 4–5 layers; umbrella cells at surface; tight junctions prevent urine permeation",
      "Gland classification: exocrine (tubular/alveolar/tubuloalveolar; unicellular/multicellular; simple/compound) vs endocrine",
    ],
    predicted: [
      "Draw labelled diagram of transitional epithelium. Write location and function.",
      "Classify epithelium with examples.",
      "Short note: Pseudostratified ciliated columnar epithelium — location and function.",
    ],
  },

  {
    id: "muscle_histology",
    name: "Muscle Histology — Comparisons",
    chapter: "Histology",
    priority: "A",
    freq: 6,
    years: ["2021 Supp","2021 Supp","2022 Main (indirect)","2022 Supp","2022 Supp","2023 Supp"],
    types: { long: 0, short: 3, note: 2, diagram: 2 },
    highestMarks: 6,
    questions: [
      "Histological differences between smooth muscle, skeletal muscle, and cardiac muscle. (2021 Supp – Short Note)",
      "Histological differences between cardiac, smooth and skeletal muscles. (2022 Supp – Short Answer)",
      "Microscopic anatomy of cardiac muscle. (2023 Supp – Short Answer)",
      "Describe histology of body of stomach (smooth muscle). (2021 Supp – Short Note within LAQ)",
    ],
    trend: "Muscle histology comparison is one of the MOST repeated histology topics. The 3-way comparison table (skeletal vs cardiac vs smooth) appears almost every supplementary exam.",
    highYield: [
      "Skeletal: long cylindrical fibres, multiple peripheral nuclei, cross-striations (A & I bands), no intercalated discs, voluntary",
      "Cardiac: short branched fibres, single central nucleus, cross-striations + intercalated discs (gap junctions + desmosomes), involuntary",
      "Smooth: spindle-shaped, single central nucleus, no striations, dense bodies instead of Z-lines, involuntary",
      "Intercalated discs: functional syncytium of cardiac muscle; contains fascia adherens, macula adherens, nexus (gap junction)",
      "T-tubules: present in skeletal (at A-I junction) and cardiac (at Z-line); absent in smooth",
    ],
    predicted: [
      "Compare histological features of skeletal, cardiac and smooth muscle with labelled diagrams.",
      "Short note: Intercalated discs — structure and significance.",
    ],
  },

  {
    id: "bone_compact",
    name: "Compact Bone — Microscopic Anatomy",
    chapter: "Histology",
    priority: "B",
    freq: 4,
    years: ["2022 Supp","2023 Main","2023 Supp (indirect)","2025 Sep (indirect)"],
    types: { long: 0, short: 2, note: 2, diagram: 1 },
    highestMarks: 6,
    questions: [
      "Microscopic structure of Compact bone. (2022 Supp – Short Note)",
      "Microscopic anatomy of compact bone. (2023 Main – Short Answer)",
      "Blood supply of long bones. (2023 Supp – Short Answer)",
    ],
    trend: "Compact bone histology is asked every 2 years. Haversian system is the core. Often paired with blood supply of long bone.",
    highYield: [
      "Haversian system (osteon): central Haversian canal + concentric lamellae + lacunae (osteocytes) + canaliculi",
      "Haversian canals: longitudinal; Volkmann's canals: transverse/oblique — connect Haversian canals to periosteum",
      "Interstitial lamellae: remnants of old osteons between Haversian systems",
      "Circumferential lamellae: outer (beneath periosteum) and inner (around medullary cavity)",
      "Osteocytes in lacunae communicate via canaliculi — bone fluid transport",
    ],
    predicted: [
      "Draw labelled diagram of Haversian system. Describe compact bone histology.",
    ],
  },

  {
    id: "thymus_histology",
    name: "Thymus — Microscopic Structure",
    chapter: "Histology",
    priority: "B",
    freq: 3,
    years: ["2020 Main","2025 Sep","2021 Main (indirect)"],
    types: { long: 0, short: 1, note: 2, diagram: 0 },
    highestMarks: 4,
    questions: [
      "Microscopic structure of thymus. (2020 Main – Short Note)",
      "Microscopic anatomy of thymus. (2025 Sep – Short Answer 4 marks)",
    ],
    trend: "Thymus histology is a reliable short note. Hassall's corpuscles are the signature feature examiners always ask about.",
    highYield: [
      "Lobules: each has outer cortex (densely packed T-lymphocytes/thymocytes) and pale medulla",
      "Hassall's corpuscles (thymic corpuscles): concentric whorls of epithelial cells in medulla — hallmark of thymus",
      "Blood-thymus barrier: tight junctions of capillary endothelium + basement membrane + perivascular space + epithelioreticular cells",
      "Involution: begins at puberty; replaced by adipose tissue",
      "Epithelioreticular cells: secrete thymosin, thymopoietin (T-cell maturation)",
    ],
    predicted: [
      "Short note: Microscopic structure of thymus — cortex, medulla, Hassall's corpuscles.",
    ],
  },

  {
    id: "lung_histology",
    name: "Lung — Microscopic Structure",
    chapter: "Histology",
    priority: "B",
    freq: 3,
    years: ["2020 Supp","2022 Supp (indirect)","2023 Supp (indirect)"],
    types: { long: 0, short: 1, note: 2, diagram: 1 },
    highestMarks: 6,
    questions: [
      "Microscopic structure of Lung. (2020 Supp – Short Note)",
      "Describe bronchopulmonary segment and applied anatomy of lung. (2022 Supp – within LAQ)",
    ],
    trend: "Lung histology is asked as a short note in Supplementary exams. Respiratory epithelium changes from bronchus to alveolus is the core.",
    highYield: [
      "Trachea & bronchi: pseudostratified ciliated columnar epithelium + goblet cells + cartilage rings",
      "Bronchioles: simple columnar → cuboidal; no cartilage; Clara (club) cells replace goblet cells",
      "Alveoli: Type I pneumocytes (flat, gas exchange 95% surface), Type II pneumocytes (cuboidal, surfactant secretion)",
      "Surfactant: reduces surface tension, prevents alveolar collapse; deficient in IRDS (premature babies)",
      "Blood-air barrier: Type I pneumocyte → basement membrane → capillary endothelium",
    ],
    predicted: [
      "Short note: Microscopic structure of lung — from bronchus to alveolus.",
      "Describe Type I and Type II pneumocytes — structure and function.",
    ],
  },

  {
    id: "testis_histology",
    name: "Testis — Histology",
    chapter: "Histology",
    priority: "B",
    freq: 3,
    years: ["2020 Main","2023 Supp (indirect)","2023 Supp"],
    types: { long: 0, short: 2, note: 1, diagram: 1 },
    highestMarks: 6,
    questions: [
      "Histology of testis. (2020 Main – Short Note)",
      "Spermatogenesis and structure of mature sperm. (2023 Supp – Short Note)",
    ],
    trend: "Testis histology with spermatogenesis is asked together. Sertoli cells and Leydig cells are the key cell types.",
    highYield: [
      "Seminiferous tubules: lined by Sertoli cells (sustentacular) + spermatogenic cells at various stages",
      "Sertoli cells: blood-testis barrier, nourish spermatids, secrete inhibin, androgen-binding protein",
      "Leydig (interstitial) cells: in connective tissue between tubules; secrete testosterone (LH-stimulated)",
      "Spermatogenesis: spermatogonia → primary spermatocyte (meiosis I) → secondary spermatocyte (meiosis II) → spermatid → spermatozoon (spermiogenesis)",
      "Mature sperm: head (nucleus + acrosome), neck, middle piece (mitochondria — energy), principal piece, end piece",
    ],
    predicted: [
      "Short note: Histology of testis — seminiferous tubule, Sertoli cell, Leydig cell.",
      "Describe spermatogenesis with labelled diagram of mature spermatozoon.",
    ],
  },

  {
    id: "kidney_histology",
    name: "Kidney — Microscopic Anatomy",
    chapter: "Histology",
    priority: "B",
    freq: 4,
    years: ["2020 Supp","2022 Main (indirect)","2023 Main","2025 Sep (indirect)"],
    types: { long: 0, short: 2, note: 2, diagram: 2 },
    highestMarks: 6,
    questions: [
      "Microscopic structure of the kidney. (2020 Supp – within LAQ)",
      "Microscopic anatomy of kidney with labelled diagram. (2023 Main – Short Answer)",
      "Draw labelled diagram showing anterior relations of both kidneys. Write arterial supply and applied anatomy of kidney. (2025 Sep – Short Note)",
    ],
    trend: "Kidney histology (nephron diagram) is asked alongside gross anatomy. Renal corpuscle and juxtaglomerular apparatus are high yield.",
    highYield: [
      "Nephron: renal corpuscle (Bowman's capsule + glomerulus) + PCT + loop of Henle + DCT + collecting duct",
      "PCT: tall columnar cells with brush border (microvilli); most reabsorption",
      "DCT: shorter cells, no brush border; connects to collecting duct",
      "Juxtaglomerular apparatus: JG cells (modified smooth muscle; renin), macula densa (DCT cells; sense [Na+]), lacis cells",
      "Podocytes: visceral layer of Bowman's capsule; foot processes + filtration slits",
    ],
    predicted: [
      "Draw labelled diagram of nephron. Describe histology of kidney.",
      "Short note: Juxtaglomerular apparatus — structure and function.",
    ],
  },

  {
    id: "cerebellum_histology",
    name: "Cerebellum — Histology",
    chapter: "Histology",
    priority: "C",
    freq: 2,
    years: ["2025 Sep","2021 Supp (indirect — cerebellar nuclei)"],
    types: { long: 0, short: 1, note: 1, diagram: 0 },
    highestMarks: 4,
    questions: [
      "Histology of cerebellum. (2025 Sep – Short Answer 4 marks)",
      "Name nuclei of the cerebellum. (2021 Supp – Short Answer)",
    ],
    trend: "First time as a dedicated 4-mark question in 2025. Expected to repeat. Purkinje cells are the signature feature.",
    highYield: [
      "Three layers of cerebellar cortex: molecular (outer — basket & stellate cells), Purkinje cell layer (single row of large cells), granular (inner — granule + Golgi cells)",
      "Purkinje cells: largest neurons; only output of cerebellar cortex; GABAergic (inhibitory) → deep cerebellar nuclei",
      "Deep cerebellar nuclei (medial to lateral): Dentate, Emboliform, Globose, Fastigial (mnemonic: Don't Eat Greasy Food)",
      "Mossy fibres (from spinal cord, pons) and climbing fibres (from inferior olive) are inputs",
    ],
    predicted: [
      "Short note: Histology of cerebellar cortex — layers and cell types.",
    ],
  },

  {
    id: "tongue_histology",
    name: "Tongue — Histology",
    chapter: "Histology",
    priority: "C",
    freq: 2,
    years: ["2023 Supp","2025 Sep (indirect)"],
    types: { long: 0, short: 2, note: 0, diagram: 0 },
    highestMarks: 4,
    questions: [
      "Histology of tongue. (2023 Supp – Short Answer)",
      "Enumerate intrinsic & extrinsic muscles of the tongue. (2025 Sep – within LAQ)",
    ],
    trend: "Tongue histology (papillae types) is now expected after appearing in 2023 Supp. Taste buds location is critical.",
    highYield: [
      "Papillae: filiform (no taste buds; most numerous; mechanical), fungiform (taste buds on dorsal surface; scattered), circumvallate/vallate (largest; 8–12 in V-shaped row; taste buds in walls of trench), foliate (rudimentary in humans)",
      "Taste buds: neuroepithelial cells + supporting cells + basal cells; microvilli project through taste pore",
      "Taste buds innervation: anterior 2/3 — chorda tympani (VII); posterior 1/3 — glossopharyngeal (IX)",
    ],
    predicted: [
      "Short note: Types of lingual papillae and location of taste buds.",
    ],
  },

  {
    id: "stomach_histology",
    name: "Stomach — Histology",
    chapter: "Histology",
    priority: "C",
    freq: 2,
    years: ["2021 Supp","2022 Main (indirect)"],
    types: { long: 0, short: 1, note: 1, diagram: 0 },
    highestMarks: 6,
    questions: [
      "Histology of body and blood supply of stomach. (2021 Supp – Short Note)",
      "Blood supply & lymphatic drainage of stomach. (2022 Supp – Short Answer)",
    ],
    trend: "Stomach histology with cell types (parietal, chief) is a moderately asked short note.",
    highYield: [
      "Layers: mucosa (simple columnar + gastric pits + gastric glands), submucosa, muscularis externa (3 layers: inner oblique, middle circular, outer longitudinal), serosa",
      "Gastric glands of body/fundus: parietal (oxyntic) cells — HCl + intrinsic factor; chief (zymogenic) cells — pepsinogen; mucous neck cells; G cells (antrum) — gastrin",
      "Rugae: longitudinal folds of mucosa + submucosa; flatten on distension",
    ],
    predicted: ["Short note: Histology of stomach body — layers and cell types."],
  },

  {
    id: "appendix_histology",
    name: "Appendix — Microscopic Anatomy",
    chapter: "Histology",
    priority: "C",
    freq: 3,
    years: ["2021 Supp","2022 Main","2025 Sep"],
    types: { long: 0, short: 1, note: 1, diagram: 1 },
    highestMarks: 4,
    questions: [
      "Write the blood supply and histology of appendix. (2021 Supp – within LAQ)",
      "Different positions and histology of vermiform appendix. (2022 Main – Short Note)",
      "Microscopic anatomy of appendix. (2025 Sep – Short Answer 4 marks)",
    ],
    trend: "Appendix histology is now a standalone 4-mark question. Lymphoid tissue abundance is the key distinguishing feature.",
    highYield: [
      "Same 4 layers as large intestine but with massive lymphoid aggregates in submucosa",
      "Mucosa: simple columnar with goblet cells; crypts of Lieberkühn present",
      "Submucosa: abundant lymphoid nodules (B-cell areas); peyer's patch-like — 'tonsil of abdomen'",
      "Muscularis mucosae often interrupted by lymphoid tissue",
      "No taeniae coli (unlike large intestine) — complete outer longitudinal muscle layer",
    ],
    predicted: [
      "Short note: Microscopic anatomy of appendix — distinguishing features from large intestine.",
    ],
  },

  // ══════════════════════════════════════════════
  //  EMBRYOLOGY
  // ══════════════════════════════════════════════

  {
    id: "fertilisation",
    name: "Fertilisation & Implantation",
    chapter: "Embryology",
    priority: "B",
    freq: 4,
    years: ["2021 Supp","2022 Main","2023 Main","2023 Main"],
    types: { long: 0, short: 2, note: 2, diagram: 0 },
    highestMarks: 6,
    questions: [
      "Fertilization. (2021 Supp – Short Note)",
      "Results of fertilization. Add a note on normal and abnormal implantation. (2022 Main – Short Note)",
      "Results of fertilization and implantation. (2023 Main – Short Note)",
    ],
    trend: "Fertilisation + implantation are asked as a combined short note. Results of fertilisation (species specificity, restoration of diploid number, sex determination, start of cleavage) must be memorised as bullet points.",
    highYield: [
      "Site: ampulla of uterine tube",
      "Acrosome reaction: release of acrosin + hyaluronidase to penetrate zona pellucida",
      "Cortical reaction: prevents polyspermy",
      "Results of fertilisation: (1) species specificity, (2) restoration of 2n number, (3) sex determination (X or Y sperm), (4) start of cleavage, (5) variation through meiosis",
      "Normal implantation: posterior wall of upper uterine body (Day 6–7 post-fertilisation)",
      "Abnormal implantation: placenta praevia (lower uterine segment), ectopic (tubal — commonest in ampulla)",
    ],
    predicted: [
      "Short note: Results of fertilisation.",
      "Describe normal and abnormal implantation with clinical significance.",
    ],
  },

  {
    id: "gastrulation",
    name: "Gastrulation & Primitive Streak",
    chapter: "Embryology",
    priority: "C",
    freq: 3,
    years: ["2021 Supp","2022 Supp","2023 Main (indirect)"],
    types: { long: 0, short: 2, note: 1, diagram: 0 },
    highestMarks: 4,
    questions: [
      "Define gastrulation. (2021 Supp – Short Answer)",
      "Primitive streak and congenital anomalies related to it. (2022 Supp – Short Note)",
    ],
    trend: "Gastrulation is asked as a short answer definition. Primitive streak anomalies (sacrococcygeal teratoma) are the clinical angle.",
    highYield: [
      "Gastrulation (3rd week): bilaminar disc → trilaminar disc; formation of 3 germ layers (ectoderm, mesoderm, endoderm)",
      "Primitive streak: forms in caudal epiblast; cells invaginate → lateral plate & paraxial mesoderm + endoderm",
      "Notochord: formed from primitive node; induces neural plate formation",
      "Sacrococcygeal teratoma: remnant of primitive streak persists → teratoma (all 3 germ layer elements); most common solid tumour in neonates",
      "Conjoined twins (thoracopagus): incomplete division of embryonic disc",
    ],
    predicted: [
      "Short note: Primitive streak — formation, fate, and clinical anomalies.",
      "Define gastrulation and enumerate germ layer derivatives.",
    ],
  },

  {
    id: "mesoderm",
    name: "Intra-embryonic Mesoderm & Somites",
    chapter: "Embryology",
    priority: "C",
    freq: 2,
    years: ["2025 Sep","2021 Main (indirect)"],
    types: { long: 0, short: 1, note: 1, diagram: 0 },
    highestMarks: 6,
    questions: [
      "Enumerate division of intra-embryonic mesoderm. Describe somites in detail. (2025 Sep – Short Note)",
    ],
    trend: "First appeared as a 6-mark short note in 2025. Expected to repeat given its importance.",
    highYield: [
      "Intra-embryonic mesoderm: paraxial (somites), intermediate (urogenital system), lateral plate (somatic + splanchnic)",
      "Somites: 44 pairs by 5th week; form in craniocaudal sequence",
      "Somite subdivisions: sclerotome (vertebrae + ribs), myotome (skeletal muscles), dermatome (dermis of skin)",
      "Clinical: somite count used for estimating embryonic age on ultrasound",
      "Lateral plate: somatic → body wall; splanchnic → gut wall, heart",
    ],
    predicted: [
      "Short note: Divisions of intra-embryonic mesoderm. Describe somites.",
    ],
  },

  {
    id: "neural_tube",
    name: "Neural Tube Development & Defects",
    chapter: "Embryology",
    priority: "B",
    freq: 3,
    years: ["2021 Main","2025 Sep (indirect)","2022 Supp (indirect)"],
    types: { long: 0, short: 1, note: 2, diagram: 0 },
    highestMarks: 6,
    questions: [
      "Development of the neural tube & neural tube defects. (2021 Main – Short Note)",
      "Enumerate division of intra-embryonic mesoderm. Describe somites in detail. (2025 Sep – related)",
    ],
    trend: "NTDs are a classic embryology short note. Spina bifida types + folic acid prevention always appear.",
    highYield: [
      "Neurulation 3rd–4th week: neural plate → neural folds → neural tube (closes craniocaudally)",
      "Anterior neuropore closes Day 25; posterior neuropore Day 27",
      "Failure of anterior closure → anencephaly (incompatible with life)",
      "Failure of posterior closure → spina bifida: occulta (most common, asymptomatic), meningocele, meningomyelocele (most severe)",
      "Neural crest: migrates → PNS ganglia, Schwann cells, adrenal medulla, melanocytes, craniofacial skeleton",
      "Prevention: folic acid 400 μg/day preconception",
    ],
    predicted: [
      "Short note: Neural tube defects — types, clinical features, prevention.",
    ],
  },

  {
    id: "placenta",
    name: "Placenta & Placental Barrier",
    chapter: "Embryology",
    priority: "B",
    freq: 3,
    years: ["2021 Main","2021 Supp","2021 Supp"],
    types: { long: 0, short: 2, note: 1, diagram: 0 },
    highestMarks: 4,
    questions: [
      "Explain placental barrier. (2021 Main – Short Answer)",
      "Write the functions of the placenta. (2021 Supp – Short Answer)",
    ],
    trend: "Placenta appeared as two separate short answers in 2021. Functions and placental barrier are the two axes.",
    highYield: [
      "Placental barrier (haemochorial in humans): syncytiotrophoblast → cytotrophoblast → fetal CT → fetal capillary endothelium",
      "Barrier thins with gestation: 4 layers → 2 layers (syncytiotrophoblast + endothelium)",
      "Functions: nutrition, respiration, excretion, hormone production (hCG, progesterone, oestrogen, HPL), immune (IgG transfer), barrier",
      "hCG: maintains corpus luteum; basis of pregnancy test",
      "Drugs crossing barrier: anaesthetics, alcohol, thalidomide, rubella virus",
    ],
    predicted: [
      "Short note: Placental barrier — layers and substances crossing it.",
      "Enumerate functions of placenta.",
    ],
  },

  {
    id: "dev_kidney",
    name: "Development of Kidney",
    chapter: "Embryology",
    priority: "B",
    freq: 3,
    years: ["2021 Main","2023 Main (indirect)","2023 Supp (indirect)"],
    types: { long: 0, short: 1, note: 2, diagram: 0 },
    highestMarks: 6,
    questions: [
      "Development of kidney. (2021 Main – Short Note)",
      "Mesonephric duct. (2025 Sep – Short Answer)",
    ],
    trend: "Kidney development (three successive kidneys) is a favourite embryology short note. Mesonephric duct derivatives became a standalone question in 2025.",
    highYield: [
      "Three kidneys: pronephros (vestigial, 4th week), mesonephros (functional in embryo, regresses), metanephros (permanent kidney, 5th week onwards)",
      "Metanephros: ureteric bud (from mesonephric duct) + metanephric mesoderm (blastema)",
      "Ureteric bud → ureter, renal pelvis, calyces, collecting tubules",
      "Metanephric mesoderm → nephrons (glomerulus to DCT)",
      "Mesonephric (Wolffian) duct in males: epididymis, vas deferens, seminal vesicle, ejaculatory duct",
      "Anomalies: horseshoe kidney (inferior poles fuse; ascent blocked by IMA), polycystic kidney, duplex ureter",
    ],
    predicted: [
      "Short note: Development of kidney — three stages, ureteric bud, anomalies.",
      "Short note: Mesonephric duct — derivatives in male and female.",
    ],
  },

  {
    id: "dev_palate",
    name: "Development of Palate",
    chapter: "Embryology",
    priority: "C",
    freq: 2,
    years: ["2023 Supp","2021 Supp (indirect)"],
    types: { long: 0, short: 1, note: 1, diagram: 0 },
    highestMarks: 6,
    questions: [
      "Development of palate with developmental anomalies. (2023 Supp – Short Note)",
    ],
    trend: "Palate development appeared in 2023 Supp. Cleft palate and cleft lip are the key anomalies.",
    highYield: [
      "Primary palate: from frontonasal process (premaxilla); forms anterior 1/3 of hard palate",
      "Secondary palate: from palatine processes of maxillary prominences; horizontal shelves fuse in midline (8th–9th week)",
      "Fusion: anterior → posterior; uvula last to fuse",
      "Cleft lip: failure of maxillary prominence to fuse with medial nasal process (unilateral or bilateral)",
      "Cleft palate: failure of palatine processes to fuse; can be isolated or with cleft lip",
    ],
    predicted: [
      "Short note: Development of palate with anomalies — cleft lip and palate.",
    ],
  },

  {
    id: "pharyngeal_arches",
    name: "Pharyngeal Arches & Derivatives",
    chapter: "Embryology",
    priority: "B",
    freq: 4,
    years: ["2021 Main","2023 Main","2021 Supp (indirect)","2022 Supp (indirect)"],
    types: { long: 0, short: 2, note: 2, diagram: 0 },
    highestMarks: 4,
    questions: [
      "Derivatives of second pharyngeal arch. (2021 Main – Short Answer)",
      "Derivatives of 2nd BRANCHIAL ARCH. (2023 Main – Short Answer)",
    ],
    trend: "2nd arch (Reichert's cartilage) derivatives are asked repeatedly. A table of all 6 arches is the best preparation.",
    highYield: [
      "1st arch (Meckel's): mandible, malleus, incus, spine of sphenoid; nerve = V3; artery = maxillary",
      "2nd arch (Reichert's): stapes, styloid process, stylohyoid ligament, lesser cornu + upper body of hyoid; nerve = VII; artery = stapedial",
      "3rd arch: greater cornu + lower body of hyoid; nerve = IX; artery = common & internal carotid",
      "4th arch: thyroid & cuneiform cartilages; nerve = superior laryngeal (X); artery = aortic arch (L), subclavian (R)",
      "6th arch: arytenoid, corniculate cartilages; nerve = recurrent laryngeal (X)",
    ],
    predicted: [
      "Enumerate derivatives of 2nd pharyngeal arch (cartilage, muscle, nerve, artery).",
      "Short note: Pharyngeal arch derivatives — table of all arches.",
    ],
  },

  {
    id: "chromosomes",
    name: "Chromosomes, Karyotyping & Syndromes",
    chapter: "Embryology",
    priority: "B",
    freq: 4,
    years: ["2021 Main","2022 Main","2022 Supp","2023 Main"],
    types: { long: 0, short: 3, note: 1, diagram: 0 },
    highestMarks: 4,
    questions: [
      "Explain the basis of structural abnormalities of chromosomes. (2021 Main – Short Note)",
      "Klippel-Feil syndrome: genotype and phenotype. (2022 Main – Short Answer)",
      "Barr body. (2021 Supp – Short Answer)",
      "Down's syndrome: genotype & phenotype. (2021 Supp – Short Answer)",
      "Turner's syndrome. (2023 Main – Short Answer)",
      "Karyotyping. (2023 Supp – Short Answer)",
    ],
    trend: "Chromosomal syndromes are routinely tested as short answers. Down's, Turner's, Barr body and Karyotyping are the top 4.",
    highYield: [
      "Down's syndrome: Trisomy 21 (47, XX/XY +21); features: flat facies, epicanthic folds, single palmar crease, ASD/VSD, intellectual disability",
      "Turner's syndrome: 45, XO; short stature, webbed neck, primary amenorrhoea, widely-spaced nipples, coarctation of aorta",
      "Klinefelter's: 47, XXY; tall, gynaecomastia, infertility, Barr body positive",
      "Barr body: condensed inactive X chromosome (Lyon's hypothesis); number = X chromosomes − 1",
      "Klippel-Feil: fusion of cervical vertebrae; short neck, low hairline, limited neck movement",
      "Structural abnormalities: deletion, inversion, translocation, ring chromosome, isochromosome",
    ],
    predicted: [
      "Short note: Down's syndrome — genotype, phenotype, and mechanism.",
      "Barr body — Lyon's hypothesis and significance.",
      "Turner's syndrome — features and clinical management.",
    ],
  },

  {
    id: "spermatogenesis",
    name: "Spermatogenesis",
    chapter: "Embryology",
    priority: "C",
    freq: 2,
    years: ["2023 Supp","2020 Supp (indirect)"],
    types: { long: 0, short: 1, note: 1, diagram: 1 },
    highestMarks: 6,
    questions: [
      "Spermatogenesis and structure of mature sperm. (2023 Supp – Short Note)",
    ],
    trend: "Spermatogenesis appeared as a 6-mark short note in 2023 Supp. Combined with testis histology for longer answers.",
    highYield: [
      "Stages: spermatogonia (Type A — stem; Type B — committed) → primary spermatocyte (46 chromosomes, DNA 4n) → secondary spermatocyte (23 chromosomes, 2n) → spermatid (23 chromosomes, n) → spermatozoon",
      "Duration: 64 days in humans",
      "Spermiogenesis: spermatid → spermatozoon (no division); Golgi → acrosome; centriole → flagellum; mitochondria → middle piece",
      "Acrosome: contains acrosin (hyaluronidase, protease) → penetrates zona pellucida",
    ],
    predicted: ["Short note: Spermatogenesis — stages with diagram of mature sperm."],
  },

  {
    id: "dev_tongue",
    name: "Development of Tongue",
    chapter: "Embryology",
    priority: "B",
    freq: 3,
    years: ["2020 Main","2023 Supp (indirect)","2025 Sep"],
    types: { long: 0, short: 1, note: 2, diagram: 0 },
    highestMarks: 4,
    questions: [
      "Development of tongue and its anomalies. (2020 Main – Short Note)",
      "Write in brief about development of the tongue. (2025 Sep – within LAQ)",
    ],
    trend: "Tongue development is now part of the full tongue LAQ (2025). Arch contributions and nerve supply correlation are key.",
    highYield: [
      "Anterior 2/3: 1st arch — two lateral lingual swellings + tuberculum impar (median tongue bud)",
      "Posterior 1/3: 3rd arch — hypobranchial eminence (copula of His); 3rd arch overgrows 2nd",
      "Epiglottis: 4th arch (hypobranchial eminence)",
      "Nerve supply correlation: anterior 2/3 = V3 + VII (chorda tympani); posterior 1/3 = IX — reflects arch origin",
      "Anomalies: ankyloglossia (tongue tie — short frenulum), macroglossia (cretinism, Down's), bifid tongue (rare)",
    ],
    predicted: ["Short note: Development of tongue with arch contributions and anomalies."],
  },

  {
    id: "dev_ias",
    name: "Development of Interatrial Septum",
    chapter: "Embryology",
    priority: "A",
    freq: 5,
    years: ["2020 Main","2021 Supp","2021 Supp","2023 Main","2023 Supp"],
    types: { long: 0, short: 2, note: 3, diagram: 1 },
    highestMarks: 6,
    questions: [
      "Development of interatrial septum. (2020 Main – Short Note)",
      "Development of Interatrial septum. (2021 Supp – Short Note)",
      "Development of inter-atrial septum with developmental anomalies. (2023 Main – Short Note)",
      "Development of inter-atrial septum. (2023 Supp – Short Answer)",
    ],
    trend: "Most repeated embryology topic across all years. The two-septum mechanism and foramen ovale are always tested. ASD types are always expected.",
    highYield: [
      "Septum primum: sickle-shaped downgrowth from roof; foramen primum closes when it reaches AV cushions",
      "Foramen secundum: perforations in upper septum primum before foramen primum closes — ensures continued R→L flow",
      "Septum secundum: grows to the right of septum primum; leaves a gap = foramen ovale (crescent-shaped)",
      "Foramen ovale: flap-valve; closes at birth when left atrial pressure exceeds right",
      "ASD types: ostium secundum (most common — large foramen secundum or small septum secundum), ostium primum (incomplete AV cushion fusion), sinus venosus type",
      "Patent foramen ovale: probe patency in 25%; paradoxical embolism",
    ],
    predicted: [
      "Short note: Development of interatrial septum with developmental anomalies.",
      "Differences between ostium primum and ostium secundum ASD.",
    ],
  },

  {
    id: "dev_pancreas",
    name: "Development of Pancreas",
    chapter: "Embryology",
    priority: "B",
    freq: 4,
    years: ["2021 Main","2022 Main","2023 Main","2023 Supp (indirect)"],
    types: { long: 0, short: 2, note: 2, diagram: 0 },
    highestMarks: 4,
    questions: [
      "Explain the development of the pancreas and its anomaly. (2021 Main – within LAQ)",
      "Development of pancreas. (2022 Main – Short Answer)",
      "Development of pancreas. (2023 Main – Short Answer)",
    ],
    trend: "Pancreas development (ventral + dorsal buds) is asked 3 years running. Annular pancreas is the high-yield anomaly.",
    highYield: [
      "Two buds from foregut endoderm: dorsal bud (appears first, larger → body, tail, superior part of head, accessory duct) + ventral bud (with bile duct → head, uncinate process, main duct)",
      "Ventral bud rotates clockwise (7th week) to fuse with dorsal → main duct (Wirsung) = ventral duct + caudal dorsal; accessory duct (Santorini) = cranial part of dorsal duct",
      "Annular pancreas: failure of ventral bud rotation → ring of pancreatic tissue around 2nd part of duodenum → duodenal obstruction",
      "Pancreas divisum: dorsal and ventral ducts fail to fuse → most common pancreatic anomaly; risk of pancreatitis",
    ],
    predicted: [
      "Short note: Development of pancreas — buds, fusion, and annular pancreas.",
    ],
  },

  {
    id: "midgut_rotation",
    name: "Midgut Rotation & Anomalies",
    chapter: "Embryology",
    priority: "C",
    freq: 3,
    years: ["2022 Main","2022 Supp","2025 Sep"],
    types: { long: 0, short: 2, note: 1, diagram: 0 },
    highestMarks: 4,
    questions: [
      "What is mesentery? Enumerate the structures crossing the root of mesentery. (2022 Main – Short Answer)",
      "Midgut rotation with related anomalies. (2022 Supp – Short Answer)",
      "Describe the rotation of midgut. Name any two anomalies in rotation of midgut. (2025 Sep – Short Answer)",
    ],
    trend: "Midgut rotation became a recurring short answer. Malrotation and volvulus are the clinical correlates.",
    highYield: [
      "Physiological herniation: midgut herniates into umbilical cord at 6th week; returns at 10th week",
      "Rotation: 270° counterclockwise around superior mesenteric artery",
      "Normal result: duodenum retroperitoneal; transverse colon crosses in front of superior mesenteric vessels",
      "Non-rotation: small bowel on right, large bowel on left; no twisting risk but volvulus possible",
      "Malrotation: abnormal fixation → volvulus of midgut (most dangerous); Ladd's bands may compress duodenum",
      "Reversed rotation: transverse colon posterior to superior mesenteric vessels",
    ],
    predicted: [
      "Short note: Midgut rotation — mechanism and anomalies (non-rotation, malrotation, volvulus).",
    ],
  },

  {
    id: "dev_testis",
    name: "Descent of Testis & Coverings",
    chapter: "Embryology",
    priority: "B",
    freq: 4,
    years: ["2020 Supp","2021 Main","2023 Main","2023 Supp"],
    types: { long: 1, short: 1, note: 1, diagram: 0 },
    highestMarks: 10,
    questions: [
      "Descent of testis. (2020 Supp – Short Note)",
      "Coverings, descent, factors, undescended testis. (2023 Supp – Long Essay)",
      "Undescended testis clinical case: schedule, factors, two anomalies, coverings, inguinal canal boundaries. (2023 Main – Clinical Case)",
    ],
    trend: "Testis descent is now asked as a full LAQ. Coverings as layers of anterior abdominal wall is the most important correlate.",
    highYield: [
      "Coverings (layers of AAW equivalents): skin, dartos muscle, external spermatic fascia (EO), cremasteric fascia + muscle (IO), internal spermatic fascia (transversalis fascia), tunica vaginalis (peritoneum)",
      "Gubernaculum: guides descent; homologue = round ligament of uterus",
      "Factors: gubernaculum contraction, intra-abdominal pressure, androgens (testosterone), genitofemoral nerve, MIF (Müllerian inhibitory factor)",
      "Timeline: enters inguinal canal 7th month, scrotum by 9th month (32–36 weeks gestation)",
      "Cryptorchidism: risk → infertility (heat) + malignancy (seminoma — 40× increased risk)",
    ],
    predicted: [
      "Describe descent of testis with factors and coverings.",
    ],
  },

  // ══════════════════════════════════════════════
  //  EXISTING TOPICS (RETAINED FROM v1)
  // ══════════════════════════════════════════════

  { id: "breast", name: "Breast", chapter: "Thorax", priority: "A", freq: 9,
    years: ["2020 Main","2020 Main","2021 Main","2021 Main","2022 Main","2022 Main","2023 Main","2023 Main","2025 Sep"],
    types: { long: 3, short: 3, note: 3, diagram: 1 }, highestMarks: 15,
    questions: [
      "Describe the lymphatic drainage of the breast. (2020 Main – Short Note)",
      "What are the structures lying deep to the breast? (2020 Main – LAQ)",
      "What causes the retraction of nipple? What is the anatomical basis of peau d'orange? (2020 Main – LAQ)",
      "Explain the anatomical basis of spread of cancer to vertebrae. (2020 Main – LAQ)",
      "Describe the morphology of the breast. Blood supply of breast. (2021 Main – LAQ)",
      "Give a detailed account of the lymphatic drainage of breast & its applied aspect. (2021 Main – LAQ)",
      "What is the reason for retraction of nipple and fixity of swelling to breast tissue? (2022 Main – Clinical Case)",
      "Explain anatomical basis for spread of breast carcinoma to the brain. (2022 Main – Clinical Case)",
      "Write a note on lymphatic drainage of breast. Draw labelled diagram of arterial supply & venous drainage. (2022 Main)",
      "Blood supply and lymphatic drainage of the breast. (2023 Main – Short Note)",
    ],
    trend: "Most repeated topic. Lymphatics, Cooper's ligaments, peau d'orange, Batson's plexus. Always in exam.",
    highYield: ["Lymphatic drainage — axillary groups, internal mammary nodes","Cooper's ligaments → nipple retraction & peau d'orange","Batson's venous plexus → vertebral spread","Arterial supply: internal thoracic, lateral thoracic, intercostal perforators"],
    predicted: ["Describe blood supply and lymphatic drainage of breast.","Short note: Peau d'orange — anatomical basis."],
  },

  { id: "thyroid", name: "Thyroid Gland", chapter: "Head & Neck", priority: "A", freq: 7,
    years: ["2020 Main","2021 Main","2021 Supp","2022 Main","2023 Supp","2025 Sep (indirect)"],
    types: { long: 3, short: 2, note: 2, diagram: 0 }, highestMarks: 15,
    questions: [
      "Anatomical basis of thyroid swelling moving with deglutition. Arterial supply. Hoarseness after surgery. Which other gland removed? Capsules. (2020 Main – LAQ)",
      "Write in brief about arterial supply of thyroid gland. (2021 Main – Short Answer)",
      "Blood supply, nerve supply and applied anatomy of thyroid gland. (2023 Supp – Short Note)",
      "Describe thyroid gland: features, blood supply, nerve supply, clinical anatomy. (2022 Main – Long Essay 15 marks)",
    ],
    trend: "Classic 15-mark LAQ. Arterial supply + RLN injury are the two axes tested every time.",
    highYield: ["Superior thyroid (ECA) + inferior thyroid (thyrocervical trunk)","RLN in tracheoesophageal groove → hoarseness if injured","Capsules: true + false (pretracheal fascia) → moves with swallowing","Parathyroids accidentally removed → tetany"],
    predicted: ["Arterial supply and venous drainage of thyroid.","RLN — surgical importance."],
  },

  { id: "brachial", name: "Brachial Plexus & Nerve Injuries", chapter: "Upper Limb", priority: "A", freq: 6,
    years: ["2021 Supp","2021 Supp","2022 Supp","2023 Supp","2023 Supp","2025 Sep"],
    types: { long: 3, short: 1, note: 1, diagram: 3 }, highestMarks: 15,
    questions: [
      "Erb's palsy — deformity, affected muscles, sensory loss, labelled diagram. (2021 Supp – LAQ)",
      "Erb's paralysis. (2020 Main – Short Note)",
      "Axillary nerve: root value, course, branches. Brachial plexus diagram. (2023 Supp – Clinical Case)",
      "Radial nerve injury/wrist drop. Brachial plexus diagram. (2022 Supp – Clinical Case)",
      "Enumerate branches of axillary artery. (2021 Main – Short Answer)",
    ],
    trend: "Brachial plexus diagram asked almost every year. Erb's palsy + wrist drop + axillary nerve are the top clinical scenarios.",
    highYield: ["Brachial plexus: C5–T1, roots → trunks → divisions → cords → branches","Erb's palsy: C5–C6; waiter's tip position","Wrist drop: radial nerve in spiral groove; extensors paralysed","Axillary nerve: quadrangular space; deltoid + teres minor; badge area"],
    predicted: ["Draw labelled brachial plexus. Write Erb's palsy.","Wrist drop — nerve injured, muscles affected."],
  },

  { id: "facial", name: "Facial Nerve & Bell's Palsy", chapter: "Head & Neck", priority: "A", freq: 5,
    years: ["2021 Main","2021 Supp","2021 Supp","2023 Main"],
    types: { long: 2, short: 2, note: 1, diagram: 0 }, highestMarks: 15,
    questions: [
      "Course & branches of facial nerve within parotid gland. (2021 Main – LAQ)",
      "Bell's palsy — causes, eye, dribbling, testing muscles. (2021 Supp – LAQ)",
      "Bell's palsy. (2023 Main – Short Answer)",
    ],
    trend: "Bell's palsy clinical case in 2021 Supp. Parotid anatomy and facial nerve branches tested together.",
    highYield: ["5 terminal branches: Two Zombies Bit My Cat (Temporal, Zygomatic, Buccal, Marginal mandibular, Cervical)","Bell's palsy: LMN lesion — all ipsilateral facial muscles","Cannot close eye → lagophthalmos, corneal ulcer risk","Buccinator paralysis → food in vestibule"],
    predicted: ["Clinical case: Bell's palsy — anatomy and presentation.","Differences between UMN and LMN facial palsy."],
  },

  { id: "kidney", name: "Kidney", chapter: "Abdomen", priority: "A", freq: 6,
    years: ["2020 Supp","2021 Main (indirect)","2022 Main","2023 Main","2023 Supp","2025 Sep"],
    types: { long: 3, short: 2, note: 1, diagram: 2 }, highestMarks: 15,
    questions: [
      "Describe kidney: External features, Relations, Coverings, Blood supply, Microscopic structure. (2020 Supp – LAQ)",
      "Development of kidney. (2021 Main – Short Note)",
      "Describe gross anatomy of kidney: features & coverings, arterial & venous drainage, relations. (2022 Main – Long Essay 15 marks)",
      "Draw labelled diagram of anterior relations of both kidneys. (2025 Sep – Short Note)",
      "Microscopic anatomy of kidney with labelled diagram. (2023 Main – Short Answer)",
      "Label the diagram and mention relations of both kidneys. (2021 Supp – Short Answer)",
    ],
    trend: "Perennial LAQ. Anterior & posterior relations, Gerota's fascia, segmental blood supply (end arteries).",
    highYield: ["Anterior relations: right (liver, hepatic flexure, 2nd part duodenum) vs left (stomach, spleen, tail of pancreas)","Posterior: diaphragm, psoas, quadratus lumborum, 12th rib","Coverings: renal fascia (Gerota's), perinephric fat, renal capsule","Segmental arteries = end arteries → no collaterals → infarction"],
    predicted: ["Describe kidney under: relations, coverings, blood supply.","Microscopic structure of kidney with labelled diagram."],
  },

  { id: "heart", name: "Heart — Blood Supply & Chambers", chapter: "Thorax", priority: "A", freq: 6,
    years: ["2020 Supp","2021 Supp","2021 Supp","2023 Supp","2025 Sep"],
    types: { long: 3, short: 2, note: 1, diagram: 1 }, highestMarks: 15,
    questions: [
      "Describe heart: External features, Internal features of right atrium, Arterial supply, Fallot's tetralogy. (2020 Supp – LAQ)",
      "Left coronary artery: origin, course, branches, area of distribution. Changes in foetal circulation after birth. (2021 Supp – LAQ)",
      "Left coronary artery: origin, course, branches and applied anatomy. (2023 Supp – Short Note)",
      "Enumerate branches of right and left coronary arteries. (2022 Supp – Short Answer)",
      "Coronary sinus & its applied anatomy. (2021 Main – Short Note)",
      "Describe arterial supply and venous drainage of heart. Note on cardiac dominance. Flowchart of conducting system. (2025 Sep – Long Essay 15 marks)",
    ],
    trend: "LCA is single most asked coronary topic. Cardiac dominance and conducting system added in 2025.",
    highYield: ["LCA: LMCA → LAD (anterior IV) + LCx (AV groove)","Cardiac dominance: posterior IV artery from RCA = right dominant (70%)","Conducting system: SA node → AV node → Bundle of His → Purkinje fibres","Fallot's tetralogy: VSD, overriding aorta, PS, RVH"],
    predicted: ["Describe coronary arteries with cardiac dominance.","Short note: Tetralogy of Fallot."],
  },

  { id: "carpal", name: "Carpal Tunnel & Median Nerve", chapter: "Upper Limb", priority: "A", freq: 5,
    years: ["2021 Main","2021 Supp","2025 Sep"],
    types: { long: 1, short: 2, note: 1, diagram: 1 }, highestMarks: 15,
    questions: [
      "Carpal tunnel syndrome. (2021 Main – Short Answer)",
      "Enumerate structures passing above and below flexor retinaculum of hand. (2021 Supp – Short Answer)",
      "Clinical case CTS: affected nerve, carpal tunnel, muscles supplied, Phalen's test, ape thumb. (2025 Sep – Clinical Case 15 marks)",
      "Intrinsic muscles of hand. (2022 Supp – Short Answer)",
    ],
    trend: "Full 15-mark clinical case in 2025. CTS is the prototype median nerve compression.",
    highYield: ["Carpal tunnel: 9 flexor tendons + median nerve; roof = flexor retinaculum","Median nerve: LOAF muscles (Lumbricals 1&2, Opponens pollicis, Abductor pollicis brevis, Flexor pollicis brevis)","Ape thumb: thenar wasting → opposition lost","Phalen's test (wrist flexion) + Tinel's sign (percussion)"],
    predicted: ["Clinical case: Carpal tunnel syndrome.","Ape thumb deformity — anatomical basis."],
  },

  { id: "parotid", name: "Parotid Gland", chapter: "Head & Neck", priority: "B", freq: 4,
    years: ["2021 Main","2021 Main","2021 Supp"],
    types: { long: 2, short: 1, note: 1, diagram: 0 }, highestMarks: 15,
    questions: [
      "Anatomical reason for extreme pain in parotid inflammation. Surfaces & relations. Secretomotor pathway via otic ganglion. Course & branches of facial nerve within parotid. (2021 Main – LAQ)",
      "Parotid anastomosis. (2021 Supp – Short Note)",
    ],
    trend: "Single major LAQ for Paper I. Pain, otic ganglion pathway, and facial nerve branches are the three axes.",
    highYield: ["Capsule from investing DCF — unyielding → severe pain","Contents: facial nerve (most superficial), retromandibular vein, ECA","Secretomotor: CN IX → tympanic plexus → lesser petrosal → otic ganglion → auriculotemporal → parotid","Stensen's duct: pierces buccinator, opens opposite upper 2nd molar"],
    predicted: ["Short note: Secretomotor pathway to parotid.","Clinical case: Parotitis — why so painful?"],
  },

  { id: "femoral", name: "Femoral Hernia & Femoral Triangle", chapter: "Lower Limb", priority: "B", freq: 4,
    years: ["2021 Main","2022 Main","2022 Main","2023 Supp (indirect)"],
    types: { long: 1, short: 1, note: 1, diagram: 0 }, highestMarks: 15,
    questions: [
      "Femoral triangle. (2021 Supp – Short Note)",
      "Clinical case femoral hernia: why common in females, femoral sheath compartments, coverings, care during ring widening. (2022 Main – Clinical Case)",
    ],
    trend: "Femoral hernia as a clinical case. Femoral sheath, canal, and ring are core.",
    highYield: ["Femoral sheath: lateral — artery, middle — vein, medial — canal (Cloquet's node)","Why females: wider pelvis → wider femoral ring","During ring widening: lacunar ligament (medial) at risk; femoral vein (lateral) at risk"],
    predicted: ["Describe femoral hernia — coverings and strangulation risk.","Short note: Femoral triangle."],
  },

  { id: "tongue_gross", name: "Tongue — Gross & Nerve Supply", chapter: "Head & Neck", priority: "B", freq: 4,
    years: ["2020 Main","2023 Supp","2025 Sep","2025 Sep"],
    types: { long: 2, short: 1, note: 1, diagram: 0 }, highestMarks: 15,
    questions: [
      "Development of tongue and its anomalies. (2020 Main – Short Note)",
      "Histology of tongue. (2023 Supp – Short Answer)",
      "Enumerate intrinsic & extrinsic muscles. Nerve supply in detail. Development. Applied anatomy. (2025 Sep – Long Essay 15 marks)",
    ],
    trend: "Tongue is now a full 15-mark LAQ. Nerve supply complexity (motor/sensory/taste) is the crux.",
    highYield: ["Motor: hypoglossal (all) except palatoglossus (vagus)","General sensory: anterior 2/3 = lingual nerve (V3); posterior 1/3 = IX","Taste: anterior 2/3 = chorda tympani (VII); posterior 1/3 = IX"],
    predicted: ["Describe nerve supply of tongue in detail.","Short note: Development of tongue and anomalies."],
  },

  { id: "appendix", name: "Vermiform Appendix", chapter: "Abdomen", priority: "B", freq: 4,
    years: ["2021 Supp","2022 Main","2023 Supp","2025 Sep"],
    types: { long: 1, short: 1, note: 2, diagram: 0 }, highestMarks: 10,
    questions: [
      "Acute appendicitis clinical case: McBurney's point, referred pain, positions, blood supply, histology. (2021 Supp – LAQ)",
      "Different positions and histology of vermiform appendix. (2022 Main – Short Note)",
      "Vermiform appendix: structure, position, blood supply, applied anatomy. (2023 Supp – Short Answer)",
      "Microscopic anatomy of appendix. (2025 Sep – Short Answer 4 marks)",
    ],
    trend: "Positions and McBurney's point always asked. Histology now standalone 4 marks.",
    highYield: ["McBurney's point: lateral 1/3 of ASIS–umbilicus line","Positions: retrocaecal (65%), pelvic, paracolic","Blood supply: appendicular artery (end artery from ileocolic)","Referred pain to umbilicus: T10 dermatome"],
    predicted: ["Short note: Appendix positions, blood supply, applied anatomy.","Why periumbilical pain initially in appendicitis?"],
  },

  { id: "hip", name: "Hip Joint", chapter: "Lower Limb", priority: "B", freq: 4,
    years: ["2020 Main","2023 Main","2023 Supp","2025 Sep"],
    types: { long: 2, short: 1, note: 1, diagram: 0 }, highestMarks: 10,
    questions: [
      "Describe hip joint: Structure & ligaments, Movements, Clinical anatomy. (2020 Main – Long Essay)",
      "Hip joint: anatomical surfaces, ligaments, movements, applied aspect. (2023 Main – Short Note)",
      "Hip joint: type, subtype, ligaments, movements, applied anatomy. (2025 Sep – Short Note)",
    ],
    trend: "Hip joint is a reliable short essay. Ligaments + movements + blood supply to femoral head are core.",
    highYield: ["Type: synovial ball-and-socket","Iliofemoral (Y-ligament) — strongest ligament in body","Ligamentum teres: artery to head of femur (obturator)","Trendelenburg sign: gluteus medius weakness"],
    predicted: ["Describe hip joint under: type, ligaments, movements, clinical anatomy."],
  },

  { id: "knee", name: "Knee Joint", chapter: "Lower Limb", priority: "B", freq: 4,
    years: ["2021 Main","2022 Supp","2023 Supp"],
    types: { long: 1, short: 2, note: 1, diagram: 1 }, highestMarks: 10,
    questions: [
      "Ligaments of knee joint. (2021 Main – Short Answer)",
      "Football player knee injury: torn structures, meniscus, stability, muscle inside capsule. (2022 Supp – Clinical Case)",
      "Knee joint: type, subtype, ligaments, movements, applied anatomy. (2023 Supp – Short Note)",
    ],
    trend: "Clinical case of lateral knee blow in 2022. ACL, PCL, menisci, drawer test are must-know.",
    highYield: ["ACL: prevents anterior tibial displacement","Unhappy triad: MCL + ACL + medial meniscus","Popliteus: only muscle with origin inside joint capsule","Drawer test: anterior = ACL; posterior = PCL"],
    predicted: ["Short note: Cruciate ligaments and their clinical importance."],
  },

  { id: "uterus", name: "Uterus — Supports & Prolapse", chapter: "Pelvis", priority: "B", freq: 4,
    years: ["2020 Main","2023 Supp","2025 Sep"],
    types: { long: 1, short: 2, note: 1, diagram: 0 }, highestMarks: 15,
    questions: [
      "Supports of uterus. (2020 Main – Short Note)",
      "Supports of the uterus. (2023 Supp – Short Note)",
      "Clinical case uterine prolapse: normal position, anatomical basis, enumerate supports, cardinal ligament, broad ligament contents. (2025 Sep – Clinical Case 15 marks)",
    ],
    trend: "Full clinical case in 2025. Levator ani + cardinal ligament are the most important.",
    highYield: ["Most important muscular support: levator ani (pelvic diaphragm)","Most important ligamentous: transverse cervical (cardinal/Mackenrodt's)","Normal position: anteverted (90°) + anteflexed (170°)","Broad ligament contents: fallopian tube, round ligament, ovarian ligament, ovarian vessels, uterine vessels"],
    predicted: ["Enumerate and describe supports of uterus.","Short note: Cardinal ligament."],
  },

  { id: "popliteal", name: "Popliteal Fossa", chapter: "Lower Limb", priority: "B", freq: 4,
    years: ["2020 Main","2020 Supp","2021 Supp","2022 Supp"],
    types: { long: 0, short: 1, note: 3, diagram: 0 }, highestMarks: 6,
    questions: [
      "Popliteal fossa. (2020 Main – Short Note)","Popliteal fossa. (2020 Supp – Short Note)",
      "Enumerate contents of the popliteal fossa. (2021 Supp – Short Answer)",
      "Popliteal fossa: boundaries, contents in detail and applied aspect. (2022 Supp – Short Note)",
    ],
    trend: "Most repeated lower limb short note — appears every single year.",
    highYield: ["Boundaries: biceps femoris (superolateral), semimembranosus + semitendinosus (superomedial), gastrocnemius heads (inferior)","Contents (deep to superficial): popliteal artery, vein, tibial nerve, common peroneal nerve, small saphenous vein","Popliteal aneurysm: most common peripheral aneurysm","Baker's cyst: semimembranosus bursa"],
    predicted: ["Short note: Popliteal fossa — boundaries, contents, applied anatomy."],
  },

  { id: "cavernous", name: "Cavernous Sinus", chapter: "Neuroanatomy", priority: "B", freq: 3,
    years: ["2021 Main","2021 Supp","2022 Main"],
    types: { long: 0, short: 1, note: 2, diagram: 0 }, highestMarks: 6,
    questions: [
      "Cavernous sinus with applied anatomy. (2021 Main – Short Note)",
      "Cavernous sinus with applied anatomy. (2021 Supp – Short Note)",
      "Cavernous sinus in detail. (2022 Main – Short Note)",
    ],
    trend: "Three consecutive years as short note. Contents + CST are always tested.",
    highYield: ["Contents: ICA + sympathetics, CN III, IV, V1, V2 (lateral wall), CN VI (free — most vulnerable in CST)","Tributaries: superior ophthalmic vein, sphenoparietal sinus","CST: from face via angular vein → ophthalmic vein → cavernous sinus","Dangerous area of face: above line from angle of mouth to medial canthus"],
    predicted: ["Short note: Cavernous sinus — contents and clinical anatomy."],
  },

  { id: "willis", name: "Circle of Willis", chapter: "Neuroanatomy", priority: "B", freq: 4,
    years: ["2021 Main","2021 Supp","2023 Supp","2023 Supp"],
    types: { long: 0, short: 2, note: 2, diagram: 1 }, highestMarks: 6,
    questions: [
      "Enumerate arteries taking part in formation of circle of Willis. (2021 Main – Short Answer)",
      "Circle of Willis. (2021 Supp – Short Note)","Circle of Willis. (2023 Supp – Short Note)",
    ],
    trend: "Recurring short note every 2 years. Berry aneurysm and AComA are always expected.",
    highYield: ["Components: 2 ICA, 2 ACA, AComA (connects ACAs), 2 PComA, 2 PCA","Berry aneurysm: commonest at AComA → subarachnoid haemorrhage","Anterior circulation (ICA): frontal and parietal cortex","Posterior circulation (vertebrobasilar): brainstem, cerebellum, occipital cortex"],
    predicted: ["Short note: Circle of Willis with diagram and clinical importance."],
  },

  { id: "bps", name: "Bronchopulmonary Segments", chapter: "Thorax", priority: "B", freq: 4,
    years: ["2020 Main","2022 Supp","2023 Supp","2025 Sep"],
    types: { long: 0, short: 2, note: 1, diagram: 1 }, highestMarks: 6,
    questions: [
      "Bronchopulmonary segments. (2020 Main – Short Note)",
      "Bronchopulmonary segment with applied aspect. (2022 Supp – Short Note)",
      "Define bronchopulmonary segment. Why right side foreign body? (2023 Supp – Clinical Case)",
      "Bronchopulmonary segment with applied aspect. (2025 Sep – Short Note)",
    ],
    trend: "Consistent short note. Right main bronchus + foreign body is a recurring clinical scenario.",
    highYield: ["Smallest surgical unit — own bronchus, artery, vein","Right lung: 10 segments; left lung: 8–10 segments","Right main bronchus: shorter, wider, more vertical → foreign bodies go right","Segmentectomy: remove segment without lobectomy"],
    predicted: ["Short note: Bronchopulmonary segment — definition and surgical significance."],
  },

  { id: "scapula", name: "Winging of Scapula & Long Thoracic Nerve", chapter: "Upper Limb", priority: "B", freq: 3,
    years: ["2023 Main","2023 Main"],
    types: { long: 1, short: 0, note: 1, diagram: 1 }, highestMarks: 15,
    questions: [
      "Winging of scapula clinical case: muscle, movements, affected nerve, course, triangle of auscultation, anastomosis around scapula. (2023 Main – Clinical Case)",
      "Anastomosis around scapula and elbow joint. (2022 Supp – Short Note)",
    ],
    trend: "Full clinical case in 2023 after breast cancer surgery. Long thoracic nerve anatomy is the core.",
    highYield: ["Serratus anterior: lateral ribs 1–8 → medial border + inferior angle scapula","Long thoracic nerve: C5,C6,C7 — only nerve with no cord origin","Winging test: push against wall","Triangle of auscultation: trapezius + latissimus dorsi + scapular border"],
    predicted: ["Clinical case: Winging of scapula — nerve damaged and anatomical basis."],
  },

  { id: "rectus", name: "Rectus Sheath", chapter: "Abdomen", priority: "B", freq: 3,
    years: ["2021 Supp","2023 Supp"],
    types: { long: 0, short: 1, note: 2, diagram: 0 }, highestMarks: 6,
    questions: [
      "Rectus sheath with applied anatomy. (2021 Supp – Short Note)",
      "Rectus sheath with relevant applied aspect. (2023 Supp – Short Note)",
    ],
    trend: "Consistent short note. Arcuate line and clinical significance are always tested.",
    highYield: ["Above arcuate line: anterior = EO aponeurosis + anterior IO; posterior = posterior IO + TA","Below arcuate line: all 3 aponeuroses pass anteriorly; no posterior wall → deficient","Arcuate line at level midway between umbilicus and pubic symphysis","Contents: rectus abdominis, pyramidalis, superior & inferior epigastric vessels, lower 5 intercostal nerves"],
    predicted: ["Short note: Rectus sheath — formation at and below arcuate line."],
  },

  { id: "ias", name: "Development of Interatrial Septum", chapter: "Embryology", priority: "A", freq: 5,
    years: ["2020 Main","2021 Supp","2021 Supp","2023 Main","2023 Supp"],
    types: { long: 0, short: 2, note: 3, diagram: 1 }, highestMarks: 6,
    questions: [
      "Development of interatrial septum. (2020 Main – Short Note)",
      "Development of Interatrial septum. (2021 Supp – Short Note)",
      "Development of inter-atrial septum with developmental anomalies. (2023 Main – Short Note)",
      "Development of inter-atrial septum. (2023 Supp – Short Answer)",
    ],
    trend: "Most repeated embryology topic. Two-septum mechanism, foramen ovale, ASD types always tested.",
    highYield: ["Septum primum → foramen primum closes → foramen secundum forms","Septum secundum: leaves foramen ovale (gap)","Foramen ovale: closes at birth (pressure reversal L>R)","ASD: ostium secundum type most common","Patent foramen ovale: 25% adults"],
    predicted: ["Short note: Development of interatrial septum with anomalies."],
  },

  { id: "sciatic", name: "Sciatic Nerve", chapter: "Lower Limb", priority: "B", freq: 3,
    years: ["2021 Main","2023 Main"],
    types: { long: 0, short: 1, note: 2, diagram: 0 }, highestMarks: 6,
    questions: [
      "Enumerate muscles supplied by Common Peroneal nerve. (2021 Main – Short Answer)",
      "Sciatic nerve: course, relations, branches and applied anatomy. (2023 Main – Short Note)",
      "Name muscles supplied by deep peroneal nerve. (2021 Supp – Short Answer)",
    ],
    trend: "Sciatic nerve short note in 2023. Common and deep peroneal nerve branches are asked separately.",
    highYield: ["L4, L5, S1–S3; exits via greater sciatic foramen below piriformis","Divides at popliteal fossa apex → tibial + common peroneal","IM injection: upper outer quadrant buttock","Footdrop: common peroneal nerve at fibular neck"],
    predicted: ["Short note: Sciatic nerve — course and footdrop."],
  },
];

// ─────────────────────────────────────────────
// UTILITY
// ─────────────────────────────────────────────

const chapters = [...new Set(ALL_TOPICS.map(t => t.chapter))].sort((a,b)=>{
  const order = ["General Anatomy","Histology","Embryology","Head & Neck","Upper Limb","Thorax","Abdomen","Pelvis","Lower Limb","Neuroanatomy"];
  return (order.indexOf(a)+1||99) - (order.indexOf(b)+1||99);
});

const sortedTopics = [...ALL_TOPICS].sort((a,b) => b.freq - a.freq);

function getPriorityColor(p){return p==="A"?"#dc2626":p==="B"?"#ea580c":p==="C"?"#ca8a04":"#6b7280";}
function getPriorityBg(p){return p==="A"?"#fef2f2":p==="B"?"#fff7ed":p==="C"?"#fefce8":"#f9fafb";}
function getPriorityLabel(p){return p==="A"?"Ultra High Yield":p==="B"?"High Yield":p==="C"?"Moderate":"Low Yield";}
function getChapterColor(ch){
  const map={"General Anatomy":"#7c3aed","Histology":"#0891b2","Embryology":"#059669","Head & Neck":"#b45309","Upper Limb":"#1d4ed8","Thorax":"#dc2626","Abdomen":"#065f46","Pelvis":"#9d174d","Lower Limb":"#1e3a5f","Neuroanatomy":"#4c1d95"};
  return map[ch]||"#374151";
}

// ─────────────────────────────────────────────
// COMPONENTS
// ─────────────────────────────────────────────

function Badge({label,color,bg,small}){
  return <span style={{display:"inline-block",padding:small?"2px 8px":"3px 10px",borderRadius:99,background:bg||"#f0f0f0",color:color||"#333",fontWeight:700,fontSize:small?11:12,letterSpacing:0.3}}>{label}</span>;
}

function FreqBar({freq,max=10}){
  const pct=Math.min(100,(freq/max)*100);
  const color=freq>=7?"#dc2626":freq>=5?"#ea580c":freq>=3?"#ca8a04":"#6b7280";
  return <div style={{display:"flex",alignItems:"center",gap:6}}>
    <div style={{flex:1,background:"#e5e7eb",borderRadius:99,height:8,minWidth:60}}>
      <div style={{width:`${pct}%`,background:color,borderRadius:99,height:8,transition:"width 0.4s"}}/>
    </div>
    <span style={{fontWeight:700,fontSize:12,color,minWidth:18}}>{freq}</span>
  </div>;
}

function TopicCard({topic,expanded,onToggle}){
  return <div style={{border:`1.5px solid ${expanded?getPriorityColor(topic.priority):"#e5e7eb"}`,borderRadius:12,marginBottom:10,background:expanded?getPriorityBg(topic.priority):"#fff",transition:"all 0.2s",overflow:"hidden"}}>
    <button onClick={onToggle} style={{width:"100%",textAlign:"left",padding:"12px 16px",background:"transparent",border:"none",cursor:"pointer",display:"flex",alignItems:"center",gap:10}}>
      <div style={{width:32,height:32,borderRadius:7,background:getPriorityColor(topic.priority),color:"#fff",fontWeight:900,fontSize:14,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{topic.priority}</div>
      <div style={{flex:1}}>
        <div style={{fontWeight:700,fontSize:14,color:"#111"}}>{topic.name}</div>
        <div style={{fontSize:11,color:"#6b7280",marginTop:1}}>
          <span style={{color:getChapterColor(topic.chapter),fontWeight:600}}>{topic.chapter}</span> • {topic.freq} appearances
        </div>
      </div>
      <div style={{minWidth:100}}><FreqBar freq={topic.freq}/></div>
      <span style={{fontSize:16,color:"#9ca3af",marginLeft:6}}>{expanded?"▲":"▼"}</span>
    </button>
    {expanded&&<div style={{padding:"0 16px 16px",borderTop:`1px solid ${getPriorityColor(topic.priority)}30`}}>
      <div style={{display:"flex",gap:6,flexWrap:"wrap",margin:"10px 0"}}>
        <Badge label={`${topic.priority} — ${getPriorityLabel(topic.priority)}`} color={getPriorityColor(topic.priority)} bg={getPriorityBg(topic.priority)}/>
        <Badge label={`Max ${topic.highestMarks} marks`} bg="#dbeafe" color="#1d4ed8"/>
        <Badge label={`${topic.types.long}×Long ${topic.types.note}×Short Note`} bg="#d1fae5" color="#065f46"/>
        <Badge label={topic.chapter} bg={getChapterColor(topic.chapter)+"20"} color={getChapterColor(topic.chapter)}/>
      </div>
      <div style={{marginBottom:10}}>
        <div style={{fontWeight:700,fontSize:12,color:"#374151",marginBottom:5}}>📅 Years Asked</div>
        <div style={{display:"flex",flexWrap:"wrap",gap:5}}>{topic.years.map((y,i)=><Badge key={i} label={y} bg="#f3f4f6" color="#374151" small/>)}</div>
      </div>
      <div style={{marginBottom:10}}>
        <div style={{fontWeight:700,fontSize:12,color:"#374151",marginBottom:5}}>📝 PYQ Questions</div>
        <div style={{background:"#f9fafb",borderRadius:8,padding:10}}>
          {topic.questions.map((q,i)=><div key={i} style={{fontSize:12,color:"#374151",padding:"3px 0",borderBottom:i<topic.questions.length-1?"1px dashed #e5e7eb":"none"}}>
            <span style={{color:"#6b7280",marginRight:5}}>{i+1}.</span>{q}
          </div>)}
        </div>
      </div>
      <div style={{marginBottom:10}}>
        <div style={{fontWeight:700,fontSize:12,color:"#374151",marginBottom:5}}>📊 Exam Trend</div>
        <div style={{fontSize:12,color:"#4b5563",lineHeight:1.6}}>{topic.trend}</div>
      </div>
      <div style={{marginBottom:10}}>
        <div style={{fontWeight:700,fontSize:12,color:"#374151",marginBottom:5}}>🎯 High-Yield Points</div>
        <ul style={{margin:0,paddingLeft:16}}>{topic.highYield.map((pt,i)=><li key={i} style={{fontSize:12,color:"#374151",marginBottom:3}}>{pt}</li>)}</ul>
      </div>
      <div>
        <div style={{fontWeight:700,fontSize:12,color:"#374151",marginBottom:5}}>🔮 Expected Future Questions</div>
        <div style={{background:"#eff6ff",borderRadius:8,padding:10}}>{topic.predicted.map((q,i)=><div key={i} style={{fontSize:12,color:"#1d4ed8",padding:"2px 0"}}>→ {q}</div>)}</div>
      </div>
    </div>}
  </div>;
}

const thS={padding:"7px 10px",textAlign:"left",fontWeight:700,fontSize:11,color:"#374151"};
const tdS={padding:"6px 10px",fontSize:12,color:"#374151",borderTop:"1px solid #f3f4f6"};

function RankingTable({topics}){
  const groups={A:[],B:[],C:[]};
  topics.forEach(t=>{if(groups[t.priority])groups[t.priority].push(t);});
  return <div>{["A","B","C"].map(p=>groups[p].length>0&&<div key={p} style={{marginBottom:20}}>
    <div style={{background:getPriorityColor(p),color:"#fff",padding:"7px 12px",borderRadius:"8px 8px 0 0",fontWeight:800,fontSize:13}}>
      Priority {p} — {getPriorityLabel(p)} ({p==="A"?"5+ times":p==="B"?"3–4 times":"2 times"})
    </div>
    <div style={{border:`2px solid ${getPriorityColor(p)}`,borderTop:"none",borderRadius:"0 0 8px 8px",overflow:"hidden"}}>
      <table style={{width:"100%",borderCollapse:"collapse"}}>
        <thead><tr style={{background:getPriorityBg(p)}}>
          <th style={thS}>#</th><th style={thS}>Topic</th><th style={thS}>Chapter</th><th style={thS}>Freq</th><th style={thS}>Max Marks</th>
        </tr></thead>
        <tbody>{groups[p].map((t,i)=><tr key={t.id} style={{background:i%2===0?"#fff":getPriorityBg(p)+"60"}}>
          <td style={tdS}>{i+1}</td>
          <td style={{...tdS,fontWeight:600}}>{t.name}</td>
          <td style={{...tdS}}><span style={{color:getChapterColor(t.chapter),fontWeight:600,fontSize:11}}>{t.chapter}</span></td>
          <td style={tdS}><FreqBar freq={t.freq}/></td>
          <td style={tdS}>{t.highestMarks}</td>
        </tr>)}</tbody>
      </table>
    </div>
  </div>)}</div>;
}

function Stats(){
  const totalQs=ALL_TOPICS.reduce((s,t)=>s+t.questions.length,0);
  const byChapter={};chapters.forEach(c=>{byChapter[c]=ALL_TOPICS.filter(t=>t.chapter===c).length;});
  const cards=[
    {label:"Total Topics",value:ALL_TOPICS.length,color:"#3b82f6",bg:"#eff6ff"},
    {label:"PYQs Extracted",value:totalQs,color:"#10b981",bg:"#ecfdf5"},
    {label:"Priority A",value:ALL_TOPICS.filter(t=>t.priority==="A").length,color:"#dc2626",bg:"#fef2f2"},
    {label:"Priority B",value:ALL_TOPICS.filter(t=>t.priority==="B").length,color:"#ea580c",bg:"#fff7ed"},
    {label:"Chapters",value:chapters.length,color:"#8b5cf6",bg:"#f5f3ff"},
    {label:"Years Covered",value:"2020–2025",color:"#0891b2",bg:"#ecfeff"},
  ];
  return <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(100px,1fr))",gap:8,marginBottom:20}}>
    {cards.map((c,i)=><div key={i} style={{background:c.bg,border:`1.5px solid ${c.color}30`,borderRadius:10,padding:"10px 12px",textAlign:"center"}}>
      <div style={{fontWeight:900,fontSize:20,color:c.color}}>{c.value}</div>
      <div style={{fontSize:10,color:"#6b7280",marginTop:2}}>{c.label}</div>
    </div>)}
  </div>;
}

function ChapterSummary(){
  return <div style={{background:"#fff",borderRadius:12,padding:16,border:"1.5px solid #e5e7eb",marginBottom:16}}>
    <div style={{fontWeight:800,fontSize:14,marginBottom:12}}>📚 Chapter-wise Breakdown</div>
    {chapters.map(ch=>{
      const topics=ALL_TOPICS.filter(t=>t.chapter===ch);
      const totalFreq=topics.reduce((s,t)=>s+t.freq,0);
      const aCount=topics.filter(t=>t.priority==="A").length;
      return <div key={ch} style={{display:"flex",alignItems:"center",gap:10,padding:"5px 0",borderBottom:"1px dashed #f3f4f6"}}>
        <div style={{width:100,fontSize:11,fontWeight:700,color:getChapterColor(ch),flexShrink:0}}>{ch}</div>
        <div style={{flex:1,background:"#f3f4f6",borderRadius:99,height:10,overflow:"hidden"}}>
          <div style={{width:`${Math.min(100,(totalFreq/40)*100)}%`,background:getChapterColor(ch),height:"100%",borderRadius:99}}/>
        </div>
        <div style={{fontSize:11,color:"#6b7280",minWidth:70,textAlign:"right"}}>{topics.length} topics · {totalFreq} hits</div>
        {aCount>0&&<Badge label={`${aCount}A`} color={getPriorityColor("A")} bg={getPriorityBg("A")} small/>}
      </div>;
    })}
  </div>;
}

function RevisionList(){
  const top24=sortedTopics.slice(0,24);
  return <div>
    <div style={{background:"#fef3c7",border:"2px solid #f59e0b",borderRadius:12,padding:14,marginBottom:16}}>
      <div style={{fontWeight:800,fontSize:14,color:"#92400e",marginBottom:6}}>⚡ Last-Minute Revision — Top 24 Topics</div>
      <div style={{fontSize:11,color:"#78350f"}}>These topics cover ~80% of all marks in past papers. Includes General Anatomy, Histology & Embryology.</div>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:8}}>
      {top24.map((t,i)=><div key={t.id} style={{display:"flex",alignItems:"center",gap:8,background:i<7?"#fef2f2":i<14?"#fff7ed":"#fefce8",border:`1px solid ${getPriorityColor(t.priority)}40`,borderRadius:8,padding:"7px 10px"}}>
        <div style={{width:22,height:22,borderRadius:5,background:getPriorityColor(t.priority),color:"#fff",fontSize:10,fontWeight:900,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{i+1}</div>
        <div>
          <div style={{fontWeight:600,fontSize:12}}>{t.name}</div>
          <div style={{fontSize:10,color:getChapterColor(t.chapter),fontWeight:600}}>{t.chapter} · {t.freq}×</div>
        </div>
      </div>)}
    </div>
  </div>;
}

// ─────────────────────────────────────────────────────────────────
// MCQ PRACTICE — 120 Questions (5-Year PYQ)
// ─────────────────────────────────────────────────────────────────

const MCQ_QUESTIONS = [
  { id:1, question:"A patient was diagnosed with tumour in pituitary gland. If the tumour expands laterally, which of the following nerve is most likely to be affected first?", options:["Abducent","Trochlear","Oculomotor","Optic"], answer:2 },
  { id:2, question:"The joint between epiphysis and diaphysis of a growing bone is:", options:["Symphysis","Synchondrosis","Syndesmosis","Sutural"], answer:1 },
  { id:3, question:"Which one of the following epithelium offers best protection against mechanical injuries?", options:["Stratified cuboidal","Stratified columnar","Keratinized stratified squamous","Non keratinized stratified squamous"], answer:2 },
  { id:4, question:"Which of the following cranial nerve is stimulated during syringing of ear?", options:["VIII","IX","X","XI"], answer:2 },
  { id:5, question:"Which of the following air sinuses does not drain in the middle meatus of nose?", options:["Anterior ethmoidal","Middle ethmoidal","Posterior ethmoidal","Maxillary"], answer:2 },
  { id:6, question:"Which of the following nerve supplies the muscles of face?", options:["Trochlear","Trigeminal","Facial","Glossopharyngeal"], answer:2 },
  { id:7, question:"Cartilage of second pharyngeal arch forms:", options:["Incus","Malleus","Small cornua and upper part of the body of the hyoid","Greater cornua and lower part of the body of the hyoid"], answer:2 },
  { id:8, question:"Suspensory ligament of Berry is formed by:", options:["Pretracheal fascia","Prevertebral fascia","Investing layer of deep cervical fascia","Buccopharyngeal fascia"], answer:0 },
  { id:9, question:"Which of the following is NOT a component of carotid sheath?", options:["Vagus nerve","Internal carotid artery","Internal jugular vein","Sympathetic trunk"], answer:3 },
  { id:10, question:"Which of the following muscle divides the submandibular gland into superficial and deep parts?", options:["Hyoglossus","Geniohyoid","Mylohyoid","Anterior belly of digastric"], answer:2 },
  { id:11, question:"Which of the following is the most vascular area of the long bone?", options:["Metaphysis","Epiphysis","Diaphysis","Epiphyseal line"], answer:0 },
  { id:12, question:"Lateral spinothalamic tract carries:", options:["Pain and temperature from the opposite half of the body","Pain and temperature from the same side of the body","Crude touch and pressure from opposite side of the body","Crude touch and pressure from the same side of the body"], answer:0 },
  { id:13, question:"Lesions of basal ganglia cause:", options:["Weber's syndrome","Parkinsonism","Syringomyelia","Brown Sequard syndrome"], answer:1 },
  { id:14, question:"Purkinje cells are present in:", options:["Spinal cord","Cerebrum","Cerebellum","Brain stem"], answer:2 },
  { id:15, question:"Avascular necrosis of which of the following carpal bones is more common?", options:["Scaphoid","Lunate","Capitate","Hamate"], answer:0 },
  { id:16, question:"Which of the following nerves supply the deltoid muscle?", options:["Axillary","Suprascapular","Radial","Musculocutaneous"], answer:0 },
  { id:17, question:"Which of the following nerve is injured if the patient complains of loss of sensation at the tip of index finger?", options:["Median","Radial","Ulnar","Posterior interosseous"], answer:0 },
  { id:18, question:"First carpometacarpal joint is an example of which of the following joints?", options:["Saddle","Pivot","Hinge","Ellipsoid"], answer:0 },
  { id:19, question:"Which of the following layer is NOT present in thin skin?", options:["Stratum basale","Stratum granulosum","Stratum spinosum","Stratum lucidum"], answer:3 },
  { id:20, question:"Intervillous space of placenta contains:", options:["Foetal blood","Maternal blood","Both foetal and maternal","Amniotic fluid"], answer:1 },
  { id:21, question:"Which of the following muscle is a depressor of mandible?", options:["Lateral pterygoid","Medial pterygoid","Masseter","Temporalis"], answer:0 },
  { id:22, question:"Which of the following nerve innervates the muscles of face?", options:["Trigeminal","Facial","Glossopharyngeal","Vagus"], answer:1 },
  { id:23, question:"All of the following are pneumatic bones EXCEPT?", options:["Sphenoid","Maxilla","Ethmoid","Mandible"], answer:3 },
  { id:24, question:"Which of the following is the most vascular area of the long bone?", options:["Epiphysis","Metaphysis","Diaphysis","Epiphyseal line"], answer:1 },
  { id:25, question:"Which of the following is an example of elastic cartilage?", options:["Epiglottis","Cricoid","Thyroid","Costal cartilages"], answer:0 },
  { id:26, question:"Which of the following cranial nerve passes through Jugular foramen?", options:["VI","VII","VIII","IX"], answer:3 },
  { id:27, question:"Which of the following nerve enters the mandibular canal of the mandible?", options:["Inferior alveolar","Buccal","Mental","Lingual"], answer:0 },
  { id:28, question:"Infection in the dangerous area of face can lead to:", options:["Superior sagittal sinus thrombosis","Cavernous sinus thrombosis","Brain abscess","Torticollis"], answer:1 },
  { id:29, question:"All of the following are peripheral parasympathetic ganglia EXCEPT?", options:["Otic","Geniculate","Ciliary","Pterygopalatine"], answer:1 },
  { id:30, question:"Which of the following muscle divides the submandibular gland into superficial and deep parts?", options:["Mylohyoid","Geniohyoid","Hyoglossus","Anterior belly of digastric"], answer:0 },
  { id:31, question:"Medial border of cubital fossa is formed by:", options:["Pronator teres","Brachialis","Brachioradialis","Biceps"], answer:0 },
  { id:32, question:"Which of the following nerve supplies the deltoid muscle?", options:["Axillary","Radial","Median","Musculocutaneous"], answer:0 },
  { id:33, question:"To which of the following variety of synovial joint does elbow joint belong?", options:["Pivot","Saddle","Hinge","Ellipsoidal"], answer:2 },
  { id:34, question:"Porter's tip deformity occurs due to:", options:["Erb's paralysis","Klumpke's paralysis","Paralysis of median nerve","Paralysis of lateral nerve"], answer:0 },
  { id:35, question:"All of the following muscles take part in the formation of the musculotendinous cuff of the shoulder EXCEPT?", options:["Supraspinatus","Infraspinatus","Teres major","Subscapularis"], answer:2 },
  { id:36, question:"Action of Palmar Interossei is:", options:["Adduction of fingers","Abduction of fingers","Flexion of thumb","Extension at metacarpophalangeal joint"], answer:0 },
  { id:37, question:"Pyramidal fibres arise from which of the following Brodmann's area?", options:["3,1,2","4","21,22","34"], answer:1 },
  { id:38, question:"In CNS the myelin sheath is formed by:", options:["Schwann cells","Oligodendrocytes","Astrocytes","Microglia"], answer:1 },
  { id:39, question:"Lateral spinothalamic tract carries:", options:["Pain and temperature from same side of the body","Pain and temperature from opposite side of the body","Crude touch and pressure from same side of the body","Crude touch and pressure from opposite side of the body"], answer:1 },
  { id:40, question:"Substantia nigra is seen in:", options:["Midbrain","Pons","Medulla oblongata","Spinal cord"], answer:0 },
  { id:41, question:"Safety muscle of larynx is:", options:["Lateral cricoarytenoid","Posterior cricoarytenoid","Transverse arytenoid","Thyroarytenoid"], answer:1 },
  { id:42, question:"Coracoid process of scapula is an example of:", options:["Pressure epiphysis","Traction epiphysis","Atavistic epiphysis","Aberrant epiphysis"], answer:2 },
  { id:43, question:"Taste from anterior 2/3rd of tongue is taken by:", options:["Facial nerve","Glossopharyngeal nerve","Hypoglossal nerve","Vagus nerve"], answer:0 },
  { id:44, question:"Symphysis pubis is a variety of:", options:["Primary cartilaginous joint","Secondary cartilaginous joint","Synovial joint","Both a & c"], answer:1 },
  { id:45, question:"In 32 days menstrual cycle ovulation occurs at:", options:["14th day","18th day","22nd day","24th day"], answer:1 },
  { id:46, question:"Surgical layers of scalp include all except:", options:["Skin","Connective tissue layer","Aponeurotic layer","Loose areolar tissue"], answer:3 },
  { id:47, question:"All supplied by mandibular nerve except:", options:["Medial Pterygoid","Lateral pterygoid","Posterior belly of digastric","Anterior belly of digastric"], answer:2 },
  { id:48, question:"Little's area is anastomosis of all arteries except:", options:["Lesser palatine artery","Greater palatine artery","Anterior ethmoidal artery","Posterior ethmoidal artery"], answer:0 },
  { id:49, question:"Oculomotor nerve supplies all except:", options:["Inferior rectus","Superior rectus","Medial rectus","Lateral rectus"], answer:3 },
  { id:50, question:"Most common cause of bleeding after tonsillectomy:", options:["Tonsillar branch of facial artery","Branch from lingual artery","Branch from descending palatine artery","Paratonsillar vein"], answer:3 },
  { id:51, question:"Muscles attached to the medial border of scapula are all except:", options:["Serratus anterior","Rhomboideus major","Rhomboideus minor","Teres major"], answer:3 },
  { id:52, question:"Erb's palsy is due to injury of:", options:["Upper trunk of brachial plexus","Lower trunk of brachial plexus","C8 root of brachial plexus","Dislocation of shoulder joint"], answer:0 },
  { id:53, question:"The brainstem consists of all of the following components except:", options:["Midbrain","Pons","Cerebellum","Medulla oblongata"], answer:2 },
  { id:54, question:"All of the following are subdivisions of diencephalon except:", options:["Thalamus","Mamillary bodies","Metathalamus","Subthalamus"], answer:1 },
  { id:55, question:"Clavipectoral fascia is pierced by all of the following structures except:", options:["Cephalic vein","Thoraco-acromial artery","Medial pectoral nerve","Lymph vessels from breast"], answer:2 },
  { id:56, question:"Which of the following two muscles contract together while climbing a tree?", options:["Latissimus dorsi & Trapezius","Teres major & Teres minor","Teres major & Pectoralis major","Latissimus dorsi & Pectoralis major"], answer:3 },
  { id:57, question:"Fracture of which carpal bone is prone to avascular necrosis?", options:["Lunate","Scaphoid","Pisiform","Hamate"], answer:1 },
  { id:58, question:"Which of the following structures consists of both projection and commissural fibres?", options:["Internal capsule","Pyramid","Cerebral fornix","Crus cerebri"], answer:2 },
  { id:59, question:"Term urothelium is used for:", options:["Transitional epithelium","Pseudostratified epithelium","Simple columnar epithelium","Simple cuboidal epithelium"], answer:0 },
  { id:60, question:"Infection of index finger spreads to:", options:["Midpalmar space","Thenar space","Radial bursae","Dorsum of hand"], answer:1 },
  { id:61, question:"Myelin sheath in CNS is formed by:", options:["Microglia","Schwann cells","Oligodendrocytes","Astrocytes"], answer:2 },
  { id:62, question:"Primitive streak appears on which day of development?", options:["10th","12th","15th","18th"], answer:2 },
  { id:63, question:"Lymph vessels are present in all except:", options:["Brain","Liver","Lungs","Vagina"], answer:0 },
  { id:64, question:"Clavipectoral fascia is pierced by all except:", options:["Medial pectoral nerve","Lateral pectoral nerve","Cephalic vein","Thoracoacromial artery"], answer:0 },
  { id:65, question:"Which type of collagen fibers are seen in microscopic anatomy of hyaline cartilage?", options:["Type I","Type II","Type III","Type IV"], answer:1 },
  { id:66, question:"All of the following arteries form anastomosis except:", options:["Coronary artery","Axillary artery","Popliteal artery","Central artery of retina"], answer:3 },
  { id:67, question:"Root value of long thoracic nerve is:", options:["C5, C6","C5, C6, C7","C5, C6, C7, C8","C5, C6, C7, C8, T1"], answer:1 },
  { id:68, question:"Action of dorsal interossei is:", options:["Flexion of interphalangeal joints","Adduction of fingers","Abduction of fingers","Extension of metacarpophalangeal joints"], answer:2 },
  { id:69, question:"The mammary bed is formed by all of the following except:", options:["Pectoralis major","Pectoralis minor","Serratus anterior","Aponeurosis of external oblique muscle of abdomen"], answer:3 },
  { id:70, question:"Usual period of viability of an ovum in female genital tract is:", options:["Less than 12 hours","About 24 hours","48-72 hours","More than 72 hours"], answer:1 },
  { id:71, question:"Which layer of scalp is known as 'dangerous layer'?", options:["Subcutaneous layer","Aponeurotic layer","Layer of loose areolar tissue","Pericranium"], answer:2 },
  { id:72, question:"Deep cervical fascia has all the following derivatives except:", options:["Pretracheal fascia","Prevertebral fascia","Stylomandibular ligament","Sphenomandibular ligament"], answer:3 },
  { id:73, question:"All of the following structures lie within the parotid gland except:", options:["Facial nerve","Retromandibular vein","External carotid artery","Internal carotid artery"], answer:3 },
  { id:74, question:"Which is the safety muscle of tongue?", options:["Hyoglossus","Genioglossus","Palatoglossus","Styloglossus"], answer:1 },
  { id:75, question:"The nasolacrimal duct opens into:", options:["Superior meatus of nose","Middle meatus of nose","Inferior meatus of nose","Vestibule of nose"], answer:2 },
  { id:76, question:"The main contribution in formation of cerebrospinal fluid is by:", options:["Choroid plexus within the lateral ventricles","Choroid plexus within the 3rd ventricle","Choroid plexus within the 4th ventricle","Ependyma of the ventricles"], answer:0 },
  { id:77, question:"Not a part of basal nuclei:", options:["Corpus striatum","Claustrum","Amygdaloid body","Habenular nucleus"], answer:3 },
  { id:78, question:"Great cerebral vein of Galen is formed by union of:", options:["Internal cerebral vein","Anterior cerebral vein","Superficial middle cerebral veins","Middle cerebral veins"], answer:0 },
  { id:79, question:"Which of the following is not an example of saddle variety of synovial joint?", options:["Sterno-clavicular joint","Shoulder joint","Calcaneo-cuboid joint","Incudo-malleolar joint"], answer:1 },
  { id:80, question:"Somites develop from:", options:["Para-axial mesoderm","Intermediate mesoderm","Lateral plate mesoderm","Endoderm"], answer:0 },
  { id:81, question:"An example of an atavistic type of epiphysis is the:", options:["Lesser tubercle of humerus","Greater tubercle of humerus","Coracoid process of scapula","Lesser trochanter of femur"], answer:2 },
  { id:82, question:"On the lateral wall of the skull, the clinically important area which overlies the anterior division of the middle meningeal artery is:", options:["Bregma","Pterion","Inion","Nasion"], answer:1 },
  { id:83, question:"All of the following are the characteristics of epithelial tissues, EXCEPT:", options:["They are highly vascular","They rest on basement membrane","They have very little intercellular spaces","Cells have surface modifications"], answer:0 },
  { id:84, question:"The correct order of barriers through which the sperm has to pass through are:", options:["Corona radiata, Zona pellucida, Vitelline membrane","Corona radiata, Vitelline membrane, Zona pellucida","Zona pellucida, Corona radiata, Vitelline membrane","Zona pellucida, Vitelline membrane, Corona radiata"], answer:0 },
  { id:85, question:"Which ganglion is concerned with lacrimation?", options:["Trigeminal","Otic","Ciliary","Pterygopalatine"], answer:3 },
  { id:86, question:"Internal jugular vein is continuation of which sinus?", options:["Superior petrosal","Sigmoid","Cavernous","Transverse"], answer:1 },
  { id:87, question:"Acrosomal cap of sperm is formed by which organelle?", options:["Mitochondria","Nucleus","Endoplasmic reticulum","Golgi apparatus"], answer:3 },
  { id:88, question:"Superior thyroid artery is a branch of which artery?", options:["External carotid","Thyrocervical trunk","Brachiocephalic","Subclavian"], answer:0 },
  { id:89, question:"Which structure passes through carpal tunnel?", options:["Median nerve","Ulnar artery","Ulnar nerve","Radial artery"], answer:0 },
  { id:90, question:"Intervertebral disc is made up of which type of tissue?", options:["Hyaline cartilage","Elastic cartilage","White fibrocartilage","Elastic tissue"], answer:2 },
  { id:91, question:"Which of the following is NOT a branch from 3rd part of axillary artery?", options:["Anterior circumflex","Posterior circumflex","Lateral thoracic","Subscapular"], answer:2 },
  { id:92, question:"Which fasciculus connects the nuclei of 3rd, 4th, 6th and 11th cranial nerves?", options:["Cuneate","Median longitudinal","Uncinate","Lenticularis"], answer:1 },
  { id:93, question:"The part of the internal capsule that contains the auditory radiation is:", options:["Anterior limb","Genu","Sublentiform part","Retrolentiform part"], answer:2 },
  { id:94, question:"The most important factor that anchors the spinal cord in position in the vertebral canal is:", options:["Cerebrospinal fluid","Meninges","Spinal nerves","Ligamenta denticulata"], answer:3 },
  { id:95, question:"Charcot's artery of cerebral haemorrhage is a branch of:", options:["Posterior inferior cerebellar artery","Anterior cerebral artery","Middle cerebral artery","Posterior cerebral artery"], answer:2 },
  { id:96, question:"In the upper limb, the muscle that is functionally a flexor but developmentally an extensor is:", options:["Pectoralis major","Brachioradialis","Anconeus","Lumbrical"], answer:1 },
  { id:97, question:"The muscle supplied by trochlear nerve is:", options:["Medial rectus","Lateral rectus","Superior oblique","Inferior oblique"], answer:2 },
  { id:98, question:"Winging of scapula occurs due to paralysis of:", options:["Serratus anterior","Levator scapulae","Rhomboid major","Latissimus dorsi"], answer:0 },
  { id:99, question:"Non keratinized stratified squamous epithelium is present in:", options:["Gall bladder","Duodenum","Trachea","Oesophagus"], answer:3 },
  { id:100, question:"All of the following muscles are attached to greater tubercle of humerus, EXCEPT:", options:["Supraspinatus","Subscapularis","Teres minor","Infraspinatus"], answer:1 },
  { id:101, question:"Lobes of submandibular gland are divided by muscle:", options:["Mylohyoid","Genioglossus","Stylohyoid","Styloglossus"], answer:0 },
  { id:102, question:"Osteoclasts in bone are:", options:["Bone forming cells","Bone removing cells","Cells of mature bone","Forming epithelium like layer on bone"], answer:1 },
  { id:103, question:"The roof of the 4th ventricle is formed by all EXCEPT:", options:["Inferior medullary velum","Superior medullary velum","Superior cerebellar peduncle","Median eminence"], answer:3 },
  { id:104, question:"Naso-lacrimal duct opens into:", options:["Supreme meatus","Superior meatus","Middle meatus","Inferior meatus"], answer:3 },
  { id:105, question:"Non keratinized stratified squamous epithelium is present in:", options:["Gall bladder","Duodenum","Trachea","Oesophagus"], answer:3 },
  { id:106, question:"Afferent of lateral geniculate body is:", options:["Optic tract","Auditory radiation","Superior cerebellar peduncle","Corpus callosum"], answer:0 },
  { id:107, question:"Anencephaly occurs due to failure in closure of:", options:["Spinous process","Posterior neuropore","Anterior neuropore","Entire neural tube"], answer:2 },
  { id:108, question:"Porter's tip deformity is seen in:", options:["Radial nerve injury","Erb's paralysis","Klumpke's paralysis","Ulnar nerve injury"], answer:1 },
  { id:109, question:"Superior radio-ulnar joint is a type of joint:", options:["Hinge","Saddle","Plane","Pivot"], answer:3 },
  { id:110, question:"Upper border of thyroid cartilage is present at:", options:["C2","C4","C6","T1"], answer:1 },
  { id:111, question:"Waldeyer's ring consists of all of the following EXCEPT:", options:["Palatine tonsils","Pharyngeal tonsils","Tubal tonsils","Postauricular nodes"], answer:3 },
  { id:112, question:"Which structure is NOT enclosed by carotid sheath?", options:["Internal carotid artery","Vagus nerve","Cervical sympathetic chain","Internal jugular vein"], answer:2 },
  { id:113, question:"Rotator cuff is formed by all EXCEPT:", options:["Subscapularis","Teres major","Supraspinatus","Infraspinatus"], answer:1 },
  { id:114, question:"The anterior interosseous nerve is a branch of:", options:["Superficial branch of radial nerve","Median nerve","Ulnar nerve","Deep branch of radial nerve"], answer:1 },
  { id:115, question:"The neuroglia forming blood-brain barrier is:", options:["Astrocyte","Ependymal cells","Oligodendrocytes","Microglia"], answer:0 },
  { id:116, question:"Remnant of notochord is:", options:["Annulus fibrosus","Nucleus pulposus","Ligament flavum","Inter-transverse ligament"], answer:1 },
  { id:117, question:"Tendon is an example of:", options:["Dense regular connective tissue","Dense irregular connective tissue","Loose connective tissue","Specialised connective tissue"], answer:0 },
  { id:118, question:"Choose correct pair of muscle and its nerve supply:", options:["Deltoid - Radial nerve","Infraspinatus - Suprascapular nerve","Pronator teres - Ulnar nerve","Anconeus - Median nerve"], answer:1 },
  { id:119, question:"All of the following are examples of bipennate muscle EXCEPT:", options:["Extensor digitorum longus","Rectus femoris","Rectus abdominis","3rd dorsal interossei of hand"], answer:2 },
  { id:120, question:"The paracentral lobule is located on:", options:["Medial surface of the cerebral hemisphere","Tentorial surface of the cerebral hemisphere","Orbital surface of the cerebral hemisphere","Superolateral surface of the cerebral hemisphere"], answer:0 },
];

const MCQ_LABELS = ["A","B","C","D"];

function MCQPractice() {
  const [mcqScreen, setMcqScreen] = useState("landing"); // landing | practice | exam | result | review
  const [current, setCurrent] = useState(0);
  const [selections, setSelections] = useState(Array(MCQ_QUESTIONS.length).fill(null));
  const [revealed, setRevealed] = useState(Array(MCQ_QUESTIONS.length).fill(false));
  const [examTime, setExamTime] = useState(7200);
  const [timerActive, setTimerActive] = useState(false);
  const [filterMode, setFilterMode] = useState("all");

  const timerRef = useRef(null);
  useEffect(() => {
    if (!timerActive) { clearInterval(timerRef.current); return; }
    timerRef.current = setInterval(() => setExamTime(t => {
      if (t <= 1) { clearInterval(timerRef.current); setTimerActive(false); setMcqScreen("result"); return 0; }
      return t - 1;
    }), 1000);
    return () => clearInterval(timerRef.current);
  }, [timerActive]);

  const score = selections.filter((s,i) => s === MCQ_QUESTIONS[i].answer).length;
  const answered = selections.filter(s => s !== null).length;
  const incorrect = selections.filter((s,i) => s !== null && s !== MCQ_QUESTIONS[i].answer).length;

  const filteredQs = MCQ_QUESTIONS.filter((_,i) => {
    if (filterMode === "unanswered") return selections[i] === null;
    if (filterMode === "incorrect") return selections[i] !== null && selections[i] !== MCQ_QUESTIONS[i].answer;
    return true;
  });

  const q = filteredQs[current] || MCQ_QUESTIONS[0];
  const qi = MCQ_QUESTIONS.indexOf(q);
  const sel = selections[qi];
  const isRev = revealed[qi];

  const startMode = (mode) => {
    setSelections(Array(MCQ_QUESTIONS.length).fill(null));
    setRevealed(Array(MCQ_QUESTIONS.length).fill(false));
    setCurrent(0); setFilterMode("all");
    if (mode === "exam") { setExamTime(7200); setTimerActive(true); setMcqScreen("exam"); }
    else setMcqScreen("practice");
  };

  const handleSelect = (idx) => {
    if (mcqScreen === "practice") {
      if (isRev) return;
      const ns=[...selections]; ns[qi]=idx; setSelections(ns);
      const nr=[...revealed]; nr[qi]=true; setRevealed(nr);
    } else if (mcqScreen === "exam") {
      const ns=[...selections]; ns[qi]=idx; setSelections(ns);
    }
  };

  const getOptStyle = (idx) => {
    const correct = q.answer;
    let state = "idle";
    if (mcqScreen === "practice") {
      if (!isRev) state = sel===idx ? "sel" : "idle";
      else if (idx===correct) state = "correct";
      else if (sel===idx) state = "wrong";
      else state = "dim";
    } else if (mcqScreen === "exam") {
      state = sel===idx ? "sel" : "idle";
    } else if (mcqScreen === "review") {
      if (idx===correct) state = "correct";
      else if (sel===idx && idx!==correct) state = "wrong";
      else state = sel===null ? "idle" : "dim";
    }
    const base = { display:"flex",alignItems:"center",gap:10,padding:"11px 14px",borderRadius:10,border:"1.5px solid",cursor:"pointer",textAlign:"left",width:"100%",marginBottom:8,transition:"all 0.15s",background:"#fff" };
    if (state==="idle") return {...base, borderColor:"#e5e7eb", background:"#fff" };
    if (state==="sel") return {...base, borderColor:"#3b82f6", background:"#eff6ff" };
    if (state==="correct") return {...base, borderColor:"#16a34a", background:"#f0fdf4" };
    if (state==="wrong") return {...base, borderColor:"#dc2626", background:"#fef2f2" };
    if (state==="dim") return {...base, borderColor:"#e5e7eb", background:"#f9fafb", opacity:0.5 };
    return base;
  };

  const getLabelStyle = (idx) => {
    const correct = q.answer;
    let state = "idle";
    if (mcqScreen === "practice") {
      if (!isRev) state = sel===idx ? "sel" : "idle";
      else if (idx===correct) state = "correct";
      else if (sel===idx) state = "wrong";
    } else if (mcqScreen === "exam") {
      state = sel===idx ? "sel" : "idle";
    } else if (mcqScreen === "review") {
      if (idx===correct) state = "correct";
      else if (sel===idx && idx!==correct) state = "wrong";
    }
    const base = { minWidth:26,height:26,borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:12,flexShrink:0 };
    if (state==="idle") return {...base, background:"#f3f4f6", color:"#6b7280" };
    if (state==="sel") return {...base, background:"#3b82f6", color:"#fff" };
    if (state==="correct") return {...base, background:"#16a34a", color:"#fff" };
    if (state==="wrong") return {...base, background:"#dc2626", color:"#fff" };
    return {...base, background:"#f3f4f6", color:"#9ca3af" };
  };

  const fmt = (s) => `${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;
  const pct = (current+1)/filteredQs.length*100;

  // ── LANDING ──
  if (mcqScreen === "landing") return (
    <div>
      <div style={{background:"linear-gradient(135deg,#0f172a,#1e3a5f)",borderRadius:14,padding:"24px 20px",marginBottom:16,textAlign:"center"}}>
        <div style={{fontSize:36,marginBottom:8}}>🧠</div>
        <div style={{fontWeight:900,fontSize:20,color:"#fff",marginBottom:4}}>Anatomy MCQ Practice</div>
        <div style={{fontSize:12,color:"#94a3b8",marginBottom:16}}>120 Questions · 5 Years PYQ · ABVMU</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,maxWidth:380,margin:"0 auto"}}>
          <button onClick={()=>startMode("practice")} style={{background:"#3b82f6",border:"none",color:"#fff",borderRadius:10,padding:"14px 10px",cursor:"pointer",fontWeight:700,fontSize:13}}>
            🧪 Practice Mode<div style={{fontSize:10,fontWeight:400,marginTop:3,opacity:0.85}}>Instant feedback</div>
          </button>
          <button onClick={()=>startMode("exam")} style={{background:"#7c3aed",border:"none",color:"#fff",borderRadius:10,padding:"14px 10px",cursor:"pointer",fontWeight:700,fontSize:13}}>
            ⏱ Exam Mode<div style={{fontSize:10,fontWeight:400,marginTop:3,opacity:0.85}}>120 min · All 120 Qs</div>
          </button>
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8}}>
        {[{v:"120",l:"Questions"},{v:"5",l:"Years PYQ"},{v:"2hrs",l:"Exam Mode"}].map((s,i)=>(
          <div key={i} style={{background:"#fff",border:"1.5px solid #e5e7eb",borderRadius:10,padding:"10px",textAlign:"center"}}>
            <div style={{fontWeight:900,fontSize:20,color:"#1e293b"}}>{s.v}</div>
            <div style={{fontSize:10,color:"#6b7280"}}>{s.l}</div>
          </div>
        ))}
      </div>
    </div>
  );

  // ── RESULT ──
  if (mcqScreen === "result") return (
    <div style={{background:"#fff",borderRadius:14,padding:24,textAlign:"center",border:"1.5px solid #e5e7eb"}}>
      <div style={{fontSize:48,marginBottom:8}}>{score>=96?"🏆":score>=84?"✅":score>=60?"📖":"💪"}</div>
      <div style={{fontWeight:900,fontSize:22,marginBottom:4}}>{score}/{MCQ_QUESTIONS.length}</div>
      <div style={{fontSize:28,fontWeight:900,color:"#3b82f6",marginBottom:16}}>{Math.round(score/MCQ_QUESTIONS.length*100)}%</div>
      <div style={{display:"flex",justifyContent:"center",gap:20,marginBottom:20,fontSize:13}}>
        <span style={{color:"#16a34a",fontWeight:700}}>✓ {score} correct</span>
        <span style={{color:"#dc2626",fontWeight:700}}>✗ {incorrect} wrong</span>
        <span style={{color:"#6b7280",fontWeight:700}}>– {MCQ_QUESTIONS.length-answered} skipped</span>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:8,maxWidth:300,margin:"0 auto"}}>
        <button onClick={()=>{setMcqScreen("review");setCurrent(0);}} style={{background:"#1e293b",color:"#fff",border:"none",borderRadius:10,padding:"12px",fontWeight:700,cursor:"pointer"}}>Review All Answers</button>
        <button onClick={()=>setMcqScreen("landing")} style={{background:"#f1f5f9",color:"#374151",border:"1.5px solid #e5e7eb",borderRadius:10,padding:"10px",fontWeight:600,cursor:"pointer"}}>← Back to Menu</button>
      </div>
    </div>
  );

  // ── QUIZ / REVIEW ──
  return (
    <div>
      {/* Top bar */}
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10,gap:8}}>
        <button onClick={()=>{setTimerActive(false);setMcqScreen("landing");}} style={{background:"#f1f5f9",border:"1.5px solid #e5e7eb",borderRadius:8,padding:"6px 12px",fontSize:12,cursor:"pointer",fontWeight:600,color:"#374151"}}>← Menu</button>
        <div style={{flex:1,textAlign:"center"}}>
          {mcqScreen==="exam" && <span style={{fontFamily:"monospace",fontWeight:800,fontSize:15,color:examTime<300?"#dc2626":"#1e293b"}}>⏱ {fmt(examTime)}</span>}
          {mcqScreen==="practice" && <span style={{background:"#dbeafe",color:"#1d4ed8",fontSize:11,fontWeight:700,padding:"3px 10px",borderRadius:20}}>Practice Mode</span>}
          {mcqScreen==="review" && <span style={{background:"#f3e8ff",color:"#7c3aed",fontSize:11,fontWeight:700,padding:"3px 10px",borderRadius:20}}>Review Mode</span>}
        </div>
        <div style={{background:"#f0fdf4",border:"1.5px solid #bbf7d0",borderRadius:8,padding:"4px 10px",fontSize:12,fontWeight:700,color:"#15803d"}}>{mcqScreen==="practice"?`${score}/${answered}`:`${answered}/${MCQ_QUESTIONS.length}`}</div>
      </div>

      {/* Progress */}
      <div style={{background:"#e5e7eb",borderRadius:99,height:4,marginBottom:10}}>
        <div style={{width:`${pct}%`,background:"#3b82f6",height:"100%",borderRadius:99,transition:"width 0.3s"}}/>
      </div>

      {/* Filter (practice/review) */}
      {(mcqScreen==="practice"||mcqScreen==="review") && (
        <div style={{display:"flex",gap:6,marginBottom:12,flexWrap:"wrap"}}>
          {[["all",`All (${MCQ_QUESTIONS.length})`],["unanswered",`Unanswered (${MCQ_QUESTIONS.length-answered})`],["incorrect",`Wrong (${incorrect})`]].map(([k,l])=>(
            <button key={k} onClick={()=>{setFilterMode(k);setCurrent(0);}} style={{padding:"4px 12px",borderRadius:20,border:`1.5px solid ${filterMode===k?"#3b82f6":"#e5e7eb"}`,background:filterMode===k?"#eff6ff":"#fff",color:filterMode===k?"#1d4ed8":"#6b7280",fontSize:11,fontWeight:filterMode===k?700:500,cursor:"pointer"}}>{l}</button>
          ))}
        </div>
      )}

      {/* Question card */}
      <div style={{background:"#fff",borderRadius:12,padding:"18px 16px",marginBottom:12,border:"1.5px solid #e5e7eb"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
          <span style={{background:"#eff6ff",color:"#1d4ed8",fontWeight:800,fontSize:12,padding:"3px 10px",borderRadius:20}}>Q{qi+1}</span>
          <span style={{fontSize:11,color:"#9ca3af"}}>{current+1} of {filteredQs.length}</span>
        </div>
        <p style={{fontSize:14,lineHeight:1.65,color:"#1e293b",margin:"0 0 16px",fontWeight:500}}>{q.question}</p>
        <div>
          {q.options.map((opt,idx)=>(
            <button key={idx} style={getOptStyle(idx)} onClick={()=>handleSelect(idx)}>
              <span style={getLabelStyle(idx)}>{MCQ_LABELS[idx]}</span>
              <span style={{fontSize:13,color:"#1e293b",flex:1,lineHeight:1.4}}>{opt}</span>
              {(mcqScreen==="practice"&&isRev||mcqScreen==="review") && idx===q.answer && <span style={{color:"#16a34a",fontWeight:800,fontSize:14}}>✓</span>}
              {(mcqScreen==="practice"&&isRev||mcqScreen==="review") && sel===idx && idx!==q.answer && <span style={{color:"#dc2626",fontWeight:800,fontSize:14}}>✗</span>}
            </button>
          ))}
        </div>
        {/* Feedback */}
        {mcqScreen==="practice"&&isRev&&(
          <div style={{marginTop:10,padding:"10px 14px",borderRadius:8,background:sel===q.answer?"#f0fdf4":"#fef2f2",border:`1px solid ${sel===q.answer?"#bbf7d0":"#fecaca"}`,fontSize:12,color:sel===q.answer?"#166534":"#991b1b",fontWeight:600}}>
            {sel===q.answer?"✓ Correct!":` Correct answer: ${MCQ_LABELS[q.answer]}. ${q.options[q.answer]}`}
          </div>
        )}
        {mcqScreen==="review"&&(
          <div style={{marginTop:10,padding:"10px 14px",borderRadius:8,background:sel===q.answer?"#f0fdf4":sel===null?"#f8fafc":"#fef2f2",border:`1px solid ${sel===q.answer?"#bbf7d0":sel===null?"#e5e7eb":"#fecaca"}`,fontSize:12,color:sel===q.answer?"#166534":sel===null?"#6b7280":"#991b1b",fontWeight:600}}>
            {sel===null?`Skipped — Answer: ${MCQ_LABELS[q.answer]}. ${q.options[q.answer]}`:sel===q.answer?"✓ Correct!":`✗ Correct: ${MCQ_LABELS[q.answer]}. ${q.options[q.answer]}`}
          </div>
        )}
      </div>

      {/* Nav */}
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,marginBottom:14}}>
        <button onClick={()=>setCurrent(c=>Math.max(0,c-1))} disabled={current===0} style={{padding:"9px 18px",borderRadius:8,border:"1.5px solid #e5e7eb",background:"#fff",cursor:current===0?"not-allowed":"pointer",fontSize:13,fontWeight:600,color:"#374151",opacity:current===0?0.4:1}}>← Prev</button>
        {mcqScreen==="exam" && current===filteredQs.length-1 && (
          <button onClick={()=>{setTimerActive(false);setMcqScreen("result");}} style={{background:"#16a34a",color:"#fff",border:"none",borderRadius:8,padding:"9px 20px",fontWeight:800,cursor:"pointer",fontSize:13}}>Submit ✓</button>
        )}
        <button onClick={()=>setCurrent(c=>Math.min(filteredQs.length-1,c+1))} disabled={current===filteredQs.length-1} style={{padding:"9px 18px",borderRadius:8,border:"1.5px solid #e5e7eb",background:"#fff",cursor:current===filteredQs.length-1?"not-allowed":"pointer",fontSize:13,fontWeight:600,color:"#374151",opacity:current===filteredQs.length-1?0.4:1}}>Next →</button>
      </div>

      {/* Dot navigator */}
      <div style={{display:"flex",flexWrap:"wrap",gap:4,justifyContent:"center",padding:"0 4px"}}>
        {filteredQs.map((fq,i)=>{
          const fi=MCQ_QUESTIONS.indexOf(fq);
          const s=selections[fi];
          let bg="#e5e7eb";
          if (i===current) bg="#3b82f6";
          else if (s!==null) bg=s===fq.answer?"#16a34a":"#dc2626";
          return <div key={i} onClick={()=>setCurrent(i)} style={{width:10,height:10,borderRadius:"50%",background:bg,cursor:"pointer",transform:i===current?"scale(1.4)":"scale(1)",transition:"all 0.15s"}}/>;
        })}
      </div>
    </div>
  );
}

const TABS=["📊 Overview","🏆 Rankings","📚 Chapters","🔍 All Topics","⚡ Quick Revision","📋 Summary","🧠 MCQ Practice"];

export default function App(){
  const [tab,setTab]=useState(0);
  const [chapter,setChapter]=useState("General Anatomy");
  const [expanded,setExpanded]=useState(null);
  const [search,setSearch]=useState("");

  const filteredTopics=sortedTopics.filter(t=>
    t.name.toLowerCase().includes(search.toLowerCase())||
    t.chapter.toLowerCase().includes(search.toLowerCase())
  );

  const chapterTopics=sortedTopics.filter(t=>t.chapter===chapter);

  return <div style={{fontFamily:"'Inter',system-ui,sans-serif",maxWidth:900,margin:"0 auto",padding:"0 0 24px",background:"#f8fafc",minHeight:"100vh"}}>

    {/* HEADER */}
    <div style={{background:"linear-gradient(135deg,#0a0f1e 0%,#0f1f3d 40%,#0a0f1e 100%)",borderRadius:14,marginBottom:16,position:"relative",overflow:"hidden",minHeight:120}}>
      {/* Logo background — blended */}
      <img src="data:image/webp;base64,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" alt="" style={{position:"absolute",right:0,top:"50%",transform:"translateY(-50%)",height:"100%",width:"auto",maxWidth:"65%",objectFit:"contain",objectPosition:"right center",opacity:0.12,mixBlendMode:"screen",pointerEvents:"none",userSelect:"none"}}/>
      {/* Gradient fade over logo on left */}
      <div style={{position:"absolute",inset:0,background:"linear-gradient(90deg,#0a0f1e 35%,transparent 75%)",pointerEvents:"none"}}/>
      {/* Orange accent line top */}
      <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:"linear-gradient(90deg,#ea580c,#f97316,transparent)"}}/>
      <div style={{position:"relative",padding:"20px 20px 18px"}}>
        <div style={{fontSize:9,color:"#f97316",letterSpacing:2.5,textTransform:"uppercase",marginBottom:6,fontWeight:700}}>MBBS 1st Professional • ABVMU Lucknow • 2020–2025</div>
        <div style={{fontSize:"clamp(16px,4vw,22px)",fontWeight:900,color:"#fff",lineHeight:1.15}}>PYQ-Based High-Yield</div>
        <div style={{fontSize:"clamp(16px,4vw,22px)",fontWeight:900,color:"#f97316",lineHeight:1.15,marginBottom:10}}>Anatomy Analysis Book — Complete Edition</div>
        <div style={{display:"flex",flexWrap:"wrap",gap:5,marginTop:4}}>
          {["General Anatomy","Histology","Embryology","Head & Neck","Upper Limb","Thorax","Abdomen","Pelvis","Lower Limb","Neuroanatomy"].map(ch=><span key={ch} style={{fontSize:9,padding:"2px 7px",borderRadius:99,background:getChapterColor(ch)+"25",color:getChapterColor(ch),fontWeight:700,border:`1px solid ${getChapterColor(ch)}40`}}>{ch}</span>)}
        </div>
      </div>
    </div>

    {/* TABS */}
    <div style={{display:"flex",gap:6,marginBottom:16,overflowX:"auto",WebkitOverflowScrolling:"touch",paddingBottom:4,scrollbarWidth:"none",padding:"0 14px 4px"}}>
      {TABS.map((t,i)=><button key={i} onClick={()=>setTab(i)} style={{padding:"7px 12px",borderRadius:8,border:"none",cursor:"pointer",fontWeight:tab===i?700:500,fontSize:12,background:tab===i?"#1e293b":"#fff",color:tab===i?"#fff":"#374151",boxShadow:tab===i?"0 2px 8px #0002":"0 1px 3px #0001",transition:"all 0.15s",whiteSpace:"nowrap",flexShrink:0}}>{t}</button>)}
    </div>

    <div style={{padding:"0 14px"}}>
    {/* OVERVIEW */}
    {tab===0&&<div>
      <Stats/>
      <ChapterSummary/>
      <div style={{background:"#fff",borderRadius:12,padding:16,border:"1.5px solid #e5e7eb"}}>
        <div style={{fontWeight:800,fontSize:14,marginBottom:12}}>🎯 Top 12 Most Critical Topics</div>
        {sortedTopics.slice(0,12).map((t,i)=><div key={t.id} style={{display:"flex",alignItems:"center",gap:10,padding:"7px 0",borderBottom:i<11?"1px dashed #f3f4f6":"none"}}>
          <div style={{width:26,height:26,borderRadius:6,background:i<3?"#dc2626":i<6?"#ea580c":"#ca8a04",color:"#fff",fontWeight:900,fontSize:12,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{i+1}</div>
          <div style={{flex:1}}>
            <span style={{fontWeight:600,fontSize:13}}>{t.name}</span>
            <span style={{fontSize:11,color:getChapterColor(t.chapter),fontWeight:600,marginLeft:6}}>{t.chapter}</span>
          </div>
          <Badge label={`${t.priority} — ${getPriorityLabel(t.priority)}`} color={getPriorityColor(t.priority)} bg={getPriorityBg(t.priority)} small/>
          <div style={{minWidth:60,maxWidth:100}}><FreqBar freq={t.freq}/></div>
        </div>)}
      </div>
    </div>}

    {/* RANKINGS */}
    {tab===1&&<div style={{background:"#fff",borderRadius:12,padding:16,border:"1.5px solid #e5e7eb"}}>
      <div style={{fontWeight:800,fontSize:14,marginBottom:14}}>📊 Complete Frequency Rankings by Priority</div>
      <div style={{overflowX:"auto",WebkitOverflowScrolling:"touch"}}><RankingTable topics={sortedTopics}/></div>
    </div>}

    {/* CHAPTERS */}
    {tab===2&&<div>
      <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:14}}>
        {chapters.map(ch=><button key={ch} onClick={()=>setChapter(ch)} style={{padding:"6px 12px",borderRadius:8,border:`1.5px solid ${chapter===ch?getChapterColor(ch):"#e5e7eb"}`,background:chapter===ch?getChapterColor(ch):"#fff",color:chapter===ch?"#fff":getChapterColor(ch),fontWeight:700,fontSize:11,cursor:"pointer",transition:"all 0.15s"}}>{ch}</button>)}
      </div>
      <div style={{background:getChapterColor(chapter)+"15",border:`2px solid ${getChapterColor(chapter)}40`,borderRadius:12,padding:"12px 16px",marginBottom:12}}>
        <div style={{fontWeight:800,fontSize:15,color:getChapterColor(chapter)}}>{chapter}</div>
        <div style={{fontSize:12,color:"#6b7280",marginTop:2}}>{chapterTopics.length} topics · Priority A: {chapterTopics.filter(t=>t.priority==="A").length} · B: {chapterTopics.filter(t=>t.priority==="B").length}</div>
      </div>
      {chapterTopics.map(t=><TopicCard key={t.id} topic={t} expanded={expanded===t.id} onToggle={()=>setExpanded(expanded===t.id?null:t.id)}/>)}
    </div>}

    {/* ALL TOPICS */}
    {tab===3&&<div>
      <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="🔍  Search topics, chapters..." style={{width:"100%",padding:"11px 14px",borderRadius:10,border:"1.5px solid #e5e7eb",fontSize:13,marginBottom:12,boxSizing:"border-box",outline:"none",background:"#fff"}}/>
      <div style={{fontSize:11,color:"#6b7280",marginBottom:10}}>{filteredTopics.length} topics found</div>
      {filteredTopics.map(t=><TopicCard key={t.id} topic={t} expanded={expanded===t.id} onToggle={()=>setExpanded(expanded===t.id?null:t.id)}/>)}
    </div>}

    {/* QUICK REVISION */}
    {tab===4&&<RevisionList/>}

    {/* SUMMARY */}
    {tab===5&&<div style={{display:"flex",flexDirection:"column",gap:14}}>
      <div style={{background:"#fff",borderRadius:12,padding:16,border:"1.5px solid #e5e7eb"}}>
        <div style={{fontWeight:800,fontSize:14,color:"#1e293b",marginBottom:12}}>📖 Top 10 Long Essays to Master</div>
        {[
          {t:"Thyroid Gland",d:"Features, blood supply, RLN, capsules, parathyroid, clinical"},
          {t:"Breast",d:"Morphology, blood supply, lymphatics, Cooper's, peau d'orange, spread"},
          {t:"Kidney",d:"Relations (ant & post), coverings, blood supply, histology"},
          {t:"Heart — Coronary Arteries",d:"LCA, RCA, cardiac dominance, conducting system, Fallot's"},
          {t:"Tongue",d:"Muscles, nerve supply (motor/sensory/taste), development, applied"},
          {t:"Brachial Plexus & Nerve Injuries",d:"Diagram, Erb's palsy, wrist drop, axillary nerve"},
          {t:"Femoral Hernia",d:"Sheath, canal, ring, coverings, why females, strangulation"},
          {t:"Uterus Supports & Prolapse",d:"Levator ani, cardinal ligament, broad ligament contents"},
          {t:"Hip Joint",d:"Type, ligaments (Y-ligament), movements, blood to femoral head"},
          {t:"Parotid Gland",d:"Relations, secretomotor pathway, facial nerve branches"},
        ].map((item,i)=><div key={i} style={{display:"flex",gap:10,padding:"7px 0",borderBottom:i<9?"1px dashed #f3f4f6":"none",alignItems:"flex-start"}}>
          <div style={{width:26,height:26,borderRadius:6,background:i<3?"#dc2626":i<6?"#ea580c":"#ca8a04",color:"#fff",fontWeight:900,fontSize:12,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{i+1}</div>
          <div><div style={{fontWeight:700,fontSize:13}}>{item.t}</div><div style={{fontSize:11,color:"#6b7280",marginTop:1}}>{item.d}</div></div>
        </div>)}
      </div>

      <div style={{background:"#fff",borderRadius:12,padding:16,border:"1.5px solid #e5e7eb"}}>
        <div style={{fontWeight:800,fontSize:14,color:"#1e293b",marginBottom:12}}>📋 Top 30 Short Notes to Memorise</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(130px,1fr))",gap:4}}>
          {[
            "Development of Interatrial Septum","Muscle Histology (3-way comparison)",
            "Lymphatic drainage of breast","Epithelium — types + transitional",
            "Cavernous sinus","Circle of Willis",
            "Popliteal fossa","Compact bone — Haversian system",
            "Rectus sheath + arcuate line","Bronchopulmonary segments",
            "Carpal tunnel syndrome","Bell's palsy",
            "Thymus histology","Thoracic duct",
            "Winging of scapula","Supports of uterus",
            "Descent of testis + coverings","Appendix positions + histology",
            "Hip joint ligaments","Development of pancreas",
            "Pharyngeal arch derivatives","Down's + Turner's + Barr body",
            "Sciatic nerve","Cartilage types — histological differences",
            "Placenta functions + barrier","Fertilisation + implantation",
            "Neural tube defects","Midgut rotation + anomalies",
            "Development of tongue","Kidney — nephron histology",
          ].map((note,i)=><div key={i} style={{display:"flex",gap:7,padding:"4px 0",alignItems:"center"}}>
            <span style={{width:18,height:18,borderRadius:4,background:i<10?"#7c3aed":i<20?"#0891b2":"#059669",color:"#fff",fontSize:9,fontWeight:900,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{i+1}</span>
            <span style={{fontSize:11.5}}>{note}</span>
          </div>)}
        </div>
      </div>

      <div style={{background:"linear-gradient(135deg,#1e293b,#334155)",borderRadius:12,padding:18,color:"#fff"}}>
        <div style={{fontWeight:800,fontSize:14,marginBottom:10}}>📊 Estimated Paper Coverage</div>
        {[
          {label:"Priority A topics only",pct:"~45% of all past paper marks",bar:45,color:"#dc2626"},
          {label:"Priority A + B topics",pct:"~75% of all past paper marks",bar:75,color:"#ea580c"},
          {label:"All 40 analysed topics",pct:"~88% of all past paper marks",bar:88,color:"#22c55e"},
          {label:"With General Anatomy + Histology + Embryology added",pct:"~92% total coverage",bar:92,color:"#60a5fa"},
        ].map((row,i)=><div key={i} style={{marginBottom:10}}>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:11,marginBottom:3}}><span>{row.label}</span><span style={{fontWeight:700}}>{row.pct}</span></div>
          <div style={{background:"#ffffff20",borderRadius:99,height:7}}>
            <div style={{width:`${row.bar}%`,background:row.color,height:"100%",borderRadius:99}}/>
          </div>
        </div>)}
        <div style={{fontSize:10,color:"#94a3b8",marginTop:8}}>Remaining ~8% = one-off topics and experimental new questions not yet established in pattern.</div>
      </div>
    </div>}

    {/* MCQ PRACTICE */}
    {tab===6&&<MCQPractice/>}

    </div>
    <div style={{textAlign:"center",fontSize:10,color:"#9ca3af",marginTop:20,padding:"10px 14px",borderTop:"1px solid #e5e7eb"}}>
      PYQ Analysis • MBBS 1st Year Anatomy • Complete Edition • Batches 2020–2025 • ABVMU Lucknow
    </div>
  </div>;
}
