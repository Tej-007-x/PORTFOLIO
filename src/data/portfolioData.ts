export type ProjectCategory =
  | "AI & Deep Learning"
  | "Data Engineering"
  | "Systems & First-Principles"
  | "Automation & AI";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  subtitle: string;
  description: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  tags: string[];
  codeSnippet?: {
    filename: string;
    language: string;
    code: string;
  };
  architecture?: string[];
  githubUrl?: string;
  demoUrl?: string;
  featured: boolean;
  isAdditional?: boolean;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  type: "Work" | "Education" | "Research";
  description: string;
  achievements: string[];
  technologies: string[];
}

export interface SkillCategory {
  category: string;
  iconName: string;
  skills: { name: string; level: number; note?: string }[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export interface SpokenLanguageItem {
  language: string;
  level: string;
}

export const PERSONAL_INFO = {
  name: "Teja Karuku",
  title: "AI / Machine Learning",
  subtitles: [
    "MSc Computer Science (AI) Student",
    "LLM Fine-Tuning & Continual Learning",
    "Data Engineering & HPC Systems",
  ],
  location: "Pisa, Italy",
  email: "tejakaruku952@gmail.com",
  phone: "+39 352 042 1754",
  linkedin: "https://linkedin.com/in/teja-karuku-526678241",
  github: "https://github.com/Tej-007-x",
  bio: "MSc Computer Science student (Artificial Intelligence) at the University of Pisa with professional experience in data analytics and Python full-stack development. Hands-on project experience in parameter-efficient LLM fine-tuning, abstractive review summarization, continual learning, data engineering, and high-performance computing. Interested in building and evaluating reliable, resource-efficient machine-learning systems.",
  researchFocus: [
    "Large language models and parameter-efficient adaptation",
    "Summarization and faithfulness evaluation",
    "Continual learning",
    "Efficient ML systems",
    "Data engineering",
  ],
  stats: [
    { label: "LLM Adaptation", value: "Qwen2.5 + LoRA" },
    { label: "Continual Learning", value: "EWC & O-LoRA" },
    { label: "Social Media ETL", value: "~8.7M Records" },
    { label: "Sales Growth Impact", value: "+20% Reported" },
  ],
};

export const PROJECTS: Project[] = [
  {
    id: "lora-abstractive-summarization",
    title: "Abstractive Summarization with LoRA Fine-Tuned LLMs",
    category: "AI & Deep Learning",
    year: "2026",
    subtitle: "Parameter-Efficient Fine-Tuning of Qwen2.5-1.5B-Instruct on AmaSum",
    description:
      "Fine-tuned Qwen2.5-1.5B-Instruct with Low-Rank Adaptation (LoRA) on the multi-domain AmaSum product-review dataset to generate fluent, factually aligned abstractive summaries inside a memory-conscious training and evaluation pipeline.",
    highlights: [
      "Fine-tuned Qwen2.5-1.5B-Instruct using PEFT/LoRA on the multi-domain AmaSum product-review dataset.",
      "Built a memory-conscious training and evaluation pipeline using structured train, validation, and test splits.",
      "Focused evaluation and decoding setup on summary fluency and factual alignment across domains.",
    ],
    metrics: [
      { label: "Base Model", value: "Qwen2.5-1.5B-Instruct" },
      { label: "Adaptation", value: "PEFT / LoRA" },
      { label: "Dataset", value: "AmaSum Reviews" },
      { label: "Evaluation", value: "Fluency & Faithfulness" },
    ],
    tags: ["PyTorch", "Hugging Face Transformers", "PEFT/LoRA", "Qwen2.5", "AmaSum", "NLP"],
    codeSnippet: {
      filename: "train_lora_qwen.py",
      language: "python",
      code: `from transformers import AutoModelForCausalLM, AutoTokenizer
from peft import LoraConfig, get_peft_model

model = AutoModelForCausalLM.from_pretrained("Qwen/Qwen2.5-1.5B-Instruct")
lora_config = LoraConfig(
    r=16,
    lora_alpha=32,
    target_modules=["q_proj", "k_proj", "v_proj", "o_proj"],
    lora_dropout=0.05,
    task_type="CAUSAL_LM",
)
peft_model = get_peft_model(model, lora_config)
# Structured train / validation / test pipeline on AmaSum`,
    },
    architecture: [
      "Multi-Domain AmaSum Product Reviews -> Structured Train / Val / Test Splits",
      "Qwen2.5-1.5B-Instruct Backbone -> Inject PEFT/LoRA Low-Rank Adapters",
      "Memory-Conscious PyTorch + Hugging Face Training Loop",
      "Abstractive Summary Generation -> Fluency & Factual Alignment Evaluation",
    ],
    featured: true,
  },
  {
    id: "continual-learning-split-cifar100",
    title: "Continual Learning on Split-CIFAR100",
    category: "AI & Deep Learning",
    year: "2026",
    subtitle: "Catastrophic Forgetting Study with EWC & Orthogonal LoRA (O-LoRA)",
    description:
      "Studied catastrophic forgetting in a 10-task Split-CIFAR100 continual learning setting on ResNet-18, comparing sequential fine-tuning against Elastic Weight Consolidation (EWC) across regularization strengths and implementing Orthogonal Low-Rank Adaptation (O-LoRA).",
    highlights: [
      "Studied catastrophic forgetting in a 10-task Split-CIFAR100 benchmark on ResNet-18.",
      "Compared sequential fine-tuning with Elastic Weight Consolidation (EWC) across regularization strengths (λ = 100–3000).",
      "Implemented Orthogonal Low-Rank Adaptation (O-LoRA), freezing base-network weights and applying orthogonality constraints across task-specific adapters.",
    ],
    metrics: [
      { label: "Benchmark", value: "10-Task Split-CIFAR100" },
      { label: "Base Architecture", value: "ResNet-18" },
      { label: "EWC Regularization", value: "λ = 100–3000" },
      { label: "Adapter Strategy", value: "O-LoRA Orthogonality" },
    ],
    tags: ["PyTorch", "ResNet-18", "Python", "EWC", "O-LoRA", "Continual Learning"],
    codeSnippet: {
      filename: "o_lora_orthogonality.py",
      language: "python",
      code: `def o_lora_orthogonality_loss(past_A_list, current_A):
    """Enforce orthogonal adapter subspaces across sequential tasks."""
    loss = current_A.new_zeros(())
    for prev_A in past_A_list:
        # Base ResNet-18 weights remain frozen; isolate task adapter updates
        overlap = prev_A @ current_A.T
        loss = loss + torch.norm(overlap, p="fro") ** 2
    return loss`,
    },
    architecture: [
      "10-Task Split-CIFAR100 Sequential Classification Stream",
      "Frozen ResNet-18 Base Weights -> Task-Specific LoRA Subspaces",
      "Baseline Benchmark: Sequential FT vs EWC (λ = 100–3000)",
      "O-LoRA Orthogonality Constraints -> Mitigate Cross-Task Interference",
    ],
    featured: true,
  },
  {
    id: "social-media-etl-pipeline",
    title: "Multi-Stage Social Media Data Engineering Pipeline",
    category: "Data Engineering",
    year: "2026",
    subtitle: "Chunked & Column-Selective ETL for ~8.7M Records into Zstandard Parquet",
    description:
      "Built a multi-stage ETL workflow to transform a large raw social-media CSV dataset (~8.7 million records) into Zstandard-compressed Apache Parquet for efficient downstream analytics and ML preprocessing.",
    highlights: [
      "Built a multi-stage ETL workflow converting raw social-media CSV datasets into compressed Apache Parquet.",
      "Processed a dataset containing approximately 8.7 million records for efficient downstream processing.",
      "Benchmarked column-selective and chunked loading strategies using Pandas and PyArrow to reduce memory overhead.",
    ],
    metrics: [
      { label: "Dataset Scale", value: "~8.7M Records" },
      { label: "Target Format", value: "Apache Parquet" },
      { label: "Compression", value: "Zstandard (zstd)" },
      { label: "Loading Strategy", value: "Chunked & Columnar" },
    ],
    tags: ["Python", "Pandas", "PyArrow", "Apache Parquet", "Zstandard", "ETL"],
    codeSnippet: {
      filename: "parquet_etl_pipeline.py",
      language: "python",
      code: `import pandas as pd
import pyarrow as pa
import pyarrow.parquet as pq

writer = None
for chunk in pd.read_csv(input_csv, usecols=SELECTED_COLS, chunksize=250_000):
    table = pa.Table.from_pandas(clean_chunk(chunk), preserve_index=False)
    if writer is None:
        writer = pq.ParquetWriter(output_parquet, table.schema, compression="zstd")
    writer.write_table(table)
if writer:
    writer.close()`,
    },
    architecture: [
      "Raw Social-Media CSV (~8.7M Records) -> Streaming Chunk Reader",
      "Column-Selective Projection & Type Normalization (Pandas / PyArrow)",
      "Zstandard-Compressed Apache Parquet Storage Layer",
      "Memory Overhead & Downstream Read Benchmarking",
    ],
    featured: true,
  },
  {
    id: "simd-hash-join-and-numpy-nn",
    title: "Parallel SIMD Hash Join & Neural Architectures from Scratch",
    category: "Systems & First-Principles",
    year: "2026",
    subtitle: "AVX2-Vectorized C++ Parallelism on UniPi SPM Cluster & Pure NumPy CNN/MLP",
    description:
      "Implemented multithreaded, AVX2-vectorized hash-join algorithms benchmarked on the University of Pisa SPM cluster alongside Convolutional Neural Network (CNN) and Multilayer Perceptron (MLP) architectures built from scratch in pure NumPy.",
    highlights: [
      "Implemented multithreaded, AVX2-vectorized hash-join algorithms in C++ using POSIX threads (pthreads) and g++ -O3.",
      "Ran scaling and performance experiments on the University of Pisa SPM Linux cluster.",
      "Implemented both a Convolutional Neural Network (CNN) and a Multilayer Perceptron (MLP) from scratch using NumPy.",
    ],
    metrics: [
      { label: "Vectorization", value: "AVX2 SIMD Intrinsics" },
      { label: "Parallelism", value: "POSIX Threads" },
      { label: "Cluster", value: "UniPi SPM Cluster" },
      { label: "From Scratch", value: "NumPy CNN & MLP" },
    ],
    tags: ["C++", "AVX2", "POSIX Threads", "Python", "NumPy", "University of Pisa SPM cluster"],
    codeSnippet: {
      filename: "avx2_probe.cpp",
      language: "cpp",
      code: `#include <immintrin.h>
#include <pthread.h>

// Vectorized 8-way 32-bit key comparison using AVX2 SIMD intrinsics
inline int avx2_match_mask(const int32_t* bucket_keys, int32_t probe_key) {
    __m256i target = _mm256_set1_epi32(probe_key);
    __m256i keys   = _mm256_loadu_si256(reinterpret_cast<const __m256i*>(bucket_keys));
    __m256i cmp    = _mm256_cmpeq_epi32(keys, target);
    return _mm256_movemask_ps(_mm256_castsi256_ps(cmp));
}`,
    },
    architecture: [
      "C++ / g++ -O3 Partitioned Hash Table -> POSIX Thread Pool",
      "AVX2 SIMD Vectorized Probe & Key Matching Loop",
      "Linux Cluster Benchmarking on University of Pisa SPM",
      "Pure NumPy CNN & MLP Forward/Backpropagation Implementations",
    ],
    featured: true,
  },
  {
    id: "zenlauncher",
    title: "ZenLauncher — Intelligent Productivity & Workflow Launcher",
    category: "Automation & AI",
    year: "2026",
    subtitle: "Keyboard-Driven Desktop Automation with Modular Routing & AI Integration",
    description:
      "Developed a lightweight, keyboard-driven desktop launcher in Python for rapid application and file access, low-latency indexing, modular command routing, and streamlined AI-assisted workflow automation.",
    highlights: [
      "Developed a lightweight, keyboard-driven desktop launcher for rapid application and file access and streamlined task execution.",
      "Designed modular command routing and low-latency indexing to support responsive workflow automation.",
      "Integrated AI-assisted command execution within a fast local desktop workflow.",
    ],
    metrics: [
      { label: "Interaction", value: "Keyboard-Driven" },
      { label: "Search", value: "Low-Latency Indexing" },
      { label: "Dispatch", value: "Modular Routing" },
      { label: "Stack", value: "Python + AI" },
    ],
    tags: ["Python", "Desktop Automation", "AI Integration", "Low-Latency Indexing"],
    architecture: [
      "Global Keyboard Trigger -> Instant Command Bar",
      "Low-Latency Local File & Application Indexer",
      "Modular Command Router (File/App Launch vs AI Task Dispatch)",
      "Responsive Automated Workflow Execution",
    ],
    featured: false,
    isAdditional: true,
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "MSc / Laurea Magistrale in Computer Science — Artificial Intelligence",
    company: "University of Pisa (Università di Pisa)",
    location: "Pisa, Italy",
    period: "Dec 2025 – Present",
    type: "Education",
    description:
      "Pursuing Master's studies in Computer Science (Artificial Intelligence) with focus on large language models, parameter-efficient adaptation, summarization faithfulness, continual learning, efficient ML systems, and data engineering.",
    achievements: [
      "Core AI coursework: Continual Learning, Deep Learning, Neural Networks, Machine Learning, Human Language Technologies, and Computer Vision.",
      "Systems coursework: Data Mining, Distributed Systems, Parallel Computing, and Algorithm Engineering.",
      "Hands-on research & engineering across LoRA LLM summarization (Qwen2.5), Split-CIFAR100 (EWC & O-LoRA), 8.7M-record Parquet ETL, and UniPi SPM cluster SIMD algorithms.",
    ],
    technologies: [
      "Continual Learning",
      "Deep Learning",
      "Human Language Technologies",
      "Computer Vision",
      "Distributed Systems",
      "Parallel Computing",
      "Algorithm Engineering",
    ],
  },
  {
    role: "Data Analyst",
    company: "Cognizant Technologies",
    location: "Hyderabad, India",
    period: "Dec 2024 – Nov 2025",
    type: "Work",
    description:
      "Transformed raw enterprise datasets into actionable business intelligence, built interactive analytical dashboards, and mentored team members on data-analytics workflows.",
    achievements: [
      "Transformed raw enterprise datasets into actionable business intelligence, contributing to a reported 20% increase in sales growth.",
      "Designed interactive dashboards and presented analytical findings to stakeholders to support strategic business decisions.",
      "Trained and mentored team members on data-analytics workflows and visualization tools.",
    ],
    technologies: ["Python", "SQL", "Power BI", "Tableau", "Excel", "Data Analytics", "Visualization"],
  },
  {
    role: "BSc / Laurea Triennale in Mathematics, Physics, and Computer Science",
    company: "Adikavi Nannaya University",
    location: "India",
    period: "Aug 2021 – Sep 2023",
    type: "Education",
    description:
      "Undergraduate degree integrating Mathematics, Physics, and Computer Science, building rigorous foundations in quantitative modeling, algorithms, and software systems.",
    achievements: [
      "Established core foundations in linear algebra, calculus, probability & statistics, data structures, and systems programming.",
      "Awarded 1st Place in the Intra-College Technical Quiz and earned problem-solving badges across competitive coding platforms.",
    ],
    technologies: ["Mathematics", "Physics", "Computer Science", "C / C++", "Python", "Java", "SQL"],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Machine Learning & LLMs",
    iconName: "BrainCircuit",
    skills: [
      { name: "PyTorch, TensorFlow & scikit-learn", level: 94, note: "Training & evaluation pipelines" },
      { name: "Hugging Face & PEFT / LoRA", level: 92, note: "Qwen2.5-1.5B, AmaSum summarization" },
      { name: "Continual Learning (EWC, O-LoRA)", level: 90, note: "10-task Split-CIFAR100" },
      { name: "RAG, LangChain & LlamaIndex", level: 86, note: "Prompt engineering & multi-agent systems" },
      { name: "LLM Provider APIs", level: 88, note: "OpenAI / Anthropic / Gemini / Grok" },
    ],
  },
  {
    category: "Data Engineering & Analytics",
    iconName: "Layers",
    skills: [
      { name: "Pandas, NumPy & PyArrow", level: 95, note: "Chunked & column-selective processing" },
      { name: "Apache Parquet (Zstandard)", level: 90, note: "Multi-stage ETL (~8.7M records)" },
      { name: "Feature Engineering & K-Means", level: 88, note: "Clustering & exploratory mining" },
      { name: "Power BI, Tableau & Excel", level: 92, note: "Stakeholder BI dashboards" },
      { name: "R, Matplotlib & Seaborn", level: 85, note: "Statistical analysis & visualization" },
    ],
  },
  {
    category: "Systems & High-Performance Computing",
    iconName: "Server",
    skills: [
      { name: "C++ & g++ -O3 Optimization", level: 90, note: "Low-level performance engineering" },
      { name: "AVX2 SIMD Intrinsics", level: 88, note: "Vectorized hash-join algorithms" },
      { name: "POSIX Threads (pthreads)", level: 88, note: "Multithreaded parallel execution" },
      { name: "Distributed Systems & Linux HPC", level: 86, note: "UniPi SPM cluster benchmarking" },
      { name: "Git & SSH Workflows", level: 92, note: "Remote cluster & version control" },
    ],
  },
  {
    category: "Programming & Databases",
    iconName: "Code2",
    skills: [
      { name: "Python & C / C++", level: 95, note: "ML systems, full-stack & HPC" },
      { name: "Java & JavaScript", level: 84, note: "Application & web engineering" },
      { name: "SQL (PostgreSQL & MySQL)", level: 90, note: "Relational modeling & querying" },
      { name: "Qdrant Vector Database", level: 82, note: "Vector retrieval & RAG storage" },
      { name: "MATLAB (R2025b)", level: 80, note: "Numerical & scientific computing" },
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { title: "Intermediate Python & C++", issuer: "HackerRank" },
  { title: "MySQL, Excel & Power BI", issuer: "Be10x" },
  { title: "Tableau, Statistics, R, and Data Analyst Essentials", issuer: "LinkedIn Learning" },
];

export const ACHIEVEMENTS: string[] = [
  "1st Place, Intra-College Technical Quiz",
  "Problem-solving badges on LeetCode, GeeksforGeeks, Coding Ninjas, and HackerRank",
];

export const SPOKEN_LANGUAGES: SpokenLanguageItem[] = [
  { language: "English", level: "Proficient" },
  { language: "Telugu", level: "Proficient" },
  { language: "Hindi", level: "Fluent" },
  { language: "Italian", level: "Elementary / A1" },
];
