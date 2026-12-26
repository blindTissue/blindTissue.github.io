// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-blog",
          title: "blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "post-running-an-automated-research-loop-on-korean-public-data",
        
          title: "Running an Automated Research Loop on Korean Public Data",
        
        description: "Letting Claude agents propose, review and publish findings from Korean administrative datasets.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/automated-korean-insights/";
          
        },
      },{id: "post-automating-kv-cache-eviction-research-with-agents-part-1",
        
          title: "Automating KV Cache Eviction Research with Agents (Part 1)",
        
        description: "Setting up an arena where Claude Code and Codex agents compete to invent KV cache eviction methods.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/automating-eviction-research-with-agents-part-1/";
          
        },
      },{id: "post-old-nlp-paper-reviews",
        
          title: "Old NLP Paper Reviews",
        
        description: "A review of influential old papers in natural language processing.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/old-paper-reviews/";
          
        },
      },{id: "post-showcase-of-emnlp-sycophancy-papers",
        
          title: "Showcase of EMNLP Sycophancy Papers",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/EMNLP-sycophancy-papers/";
          
        },
      },{id: "post-torch-mps-basic-speedup-test",
        
          title: "Torch MPS Basic Speedup Test",
        
        description: "A basic speedup test of PyTorch on MPS (Apple Silicon) vs CPU.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/torch-mps-speedup-test/";
          
        },
      },{id: "post-random-cosine-similarity-distribution",
        
          title: "Random Cosine Similarity Distribution",
        
        description: "What is the distribution of cosine similarities between random vectors in a unit hypersphere?",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/random-cosine-similarity/";
          
        },
      },{id: "post-further-look-into-cancer-myth-does-the-llm-ignore-false-presupposition-due-to-lack-of-knowledge-or-is-it-sycophantic",
        
          title: "Further Look into Cancer-Myth. Does the LLM Ignore False Presupposition Due to Lack...",
        
        description: "Does the AI model know the incorrect answer or is it ignoring to answer the question?",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/knowledge-or-sycophancy/";
          
        },
      },{id: "post-simple-attention-visualizer",
        
          title: "Simple Attention Visualizer",
        
        description: "Simple Attention Visualizer",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/attention-visualizer/";
          
        },
      },{id: "post-random-idea-exploration-01",
        
          title: "Random Idea Exploration 01",
        
        description: "How many phones can Pyramid of Giza charge? How much plot of land is required to feed?",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/random-exploration-01/";
          
        },
      },{id: "post-llama-token-embedding-to-model-head-experiment",
        
          title: "Llama Token Embedding to Model Head Experiment",
        
        description: "Does Same Token Encoded by embeder and then decoded by LM Head Yield Same Result?",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/token-encoding-decoding/";
          
        },
      },{id: "post-louvain-clustering",
        
          title: "Louvain Clustering",
        
        description: "Maximize Modularity!",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/lovain-clustering/";
          
        },
      },{id: "post-induction-as-a-reduction",
        
          title: "Induction as a Reduction",
        
        description: "Generate or Reduce?",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/induction-as-reduction-problem/";
          
        },
      },{id: "post-two-envelope-problem",
        
          title: "Two Envelope Problem",
        
        description: "Switch or not to switch, that is the question.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/envelope-problem/";
          
        },
      },{id: "post-translation-of-iu-39-s-dear-name",
        
          title: "Translation of IU&#39;s Dear Name",
        
        description: "Translation of IU&#39;s Dear Name",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/dear-name-translation/";
          
        },
      },{id: "post-gender-at-birth-ratio",
        
          title: "Gender at Birth Ratio",
        
        description: "Can people&#39;s preference affect gender at birth",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/gender-at-birth-ratio/";
          
        },
      },{id: "post-multinomial-pascal-39-s-triangle",
        
          title: "Multinomial Pascal&#39;s Triangle",
        
        description: "Pascal&#39;s triangle for multinomial coefficients",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/mutinomial-pascal's-triangle/";
          
        },
      },{id: "post-convergence-of-minimax-complete-binary-tree",
        
          title: "Convergence of Minimax complete Binary Tree",
        
        description: "Part 1, Zero-sum game on a complete binary tree",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/properties-of-some-randomized-minimax-game-trees/";
          
        },
      },{id: "post-ranking-pokemon-types",
        
          title: "Ranking Pokemon Types",
        
        description: "Pokemon type ranking based on type effectiveness alone.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/ranking-pokemon-types/";
          
        },
      },{id: "post-bounds-for-language-model-perplexity",
        
          title: "Bounds for Language Model Perplexity",
        
        description: "What is perplexity in language modelling and the sensible bounds for it?",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/perplexity-and-bounds/";
          
        },
      },{id: "news-graduated-with-bs-in-computer-science-and-applied-mathematics-and-statistics-from-jhu",
          title: 'Graduated with BS in Computer Science and Applied Mathematics and Statistics from JHU....',
          description: "",
          section: "News",},{id: "news-graduated-with-masters-in-computer-science-from-johns-hopkins-university",
          title: 'Graduated with Masters in Computer Science from Johns Hopkins University.',
          description: "",
          section: "News",},{id: "news-challenging-the-evaluator-llm-sycophancy-under-user-rebuttal-was-accepted-to-emnlp-findings",
          title: 'Challenging the Evaluator: LLM Sycophancy Under User Rebuttal was accepted to EMNLP Findings....',
          description: "",
          section: "News",},{id: "news-cardbiomedbench-a-benchmark-for-evaluating-large-language-model-performance-in-biomedical-research-has-been-accepted-to-the-lancet-digital-health",
          title: 'CARDBiomedBench: A Benchmark for Evaluating Large Language Model Performance in Biomedical Research​ has...',
          description: "",
          section: "News",},{id: "news-biomedsql-text-to-sql-for-scientific-reasoning-on-biomedical-knowledge-bases-has-been-accepted-to-colm-2026",
          title: 'BiomedSQL: Text-to-SQL for Scientific Reasoning on Biomedical Knowledge Bases has been accepted to...',
          description: "",
          section: "News",},{id: "news-what-survives-eviction-information-recall-locality-in-transformer-kv-caches-has-been-accepted-to-tmlr",
          title: 'What Survives Eviction? Information Recall Locality in Transformer KV Caches has been accepted...',
          description: "",
          section: "News",},{id: "news-recovering-collapsed-language-models-in-weight-space-without-external-data-has-been-accepted-to-eacl-2027-main",
          title: 'Recovering Collapsed Language Models in Weight Space Without External Data has been accepted...',
          description: "",
          section: "News",},{id: "papers-afterglow-propagating-importance-forward-to-retain-answer-spans-in-query-aware-kv-cache-eviction",
          title: 'Afterglow: Propagating Importance Forward to Retain Answer Spans in Query-Aware KV Cache Eviction...',
          description: "Afterglow carries query attention scores forward with decay so that KV cache eviction keeps more of the answer span.",
          section: "Papers",handler: () => {
              window.location.href = "/papers/afterglow/";
            },},{id: "papers-biomedbench-suite-benchmarks-for-evaluating-llm-performance-on-biomedical-reasoning-tasks",
          title: 'BiomedBench Suite: Benchmarks for Evaluating LLM Performance on Biomedical Reasoning Tasks',
          description: "Evaluates LLMs on the same biomedical tasks as free-text QA and as text-to-SQL. ICML 2026 AI for Science Workshop.",
          section: "Papers",handler: () => {
              window.location.href = "/papers/biomedbench-suite/";
            },},{id: "papers-biomedsql-text-to-sql-for-scientific-reasoning-on-biomedical-knowledge-bases",
          title: 'BiomedSQL: Text-to-SQL for Scientific Reasoning on Biomedical Knowledge Bases',
          description: "A text-to-SQL benchmark of 68,000 questions that require biomedical domain knowledge. COLM 2026.",
          section: "Papers",handler: () => {
              window.location.href = "/papers/biomedsql/";
            },},{id: "papers-cardbiomedbench-a-benchmark-for-evaluating-large-language-model-performance-in-biomedical-research",
          title: 'CARDBiomedBench: A Benchmark for Evaluating Large Language Model Performance in Biomedical Research',
          description: "A biomedical QA benchmark on neurodegenerative diseases that scores both correctness and abstention. The Lancet Digital Health, 2026.",
          section: "Papers",handler: () => {
              window.location.href = "/papers/cardbiomedbench/";
            },},{id: "papers-challenging-the-evaluator-llm-sycophancy-under-user-rebuttal",
          title: 'Challenging the Evaluator: LLM Sycophancy Under User Rebuttal',
          description: "LLMs accept a counterargument more often as a user rebuttal with full reasoning than when they judge both answers side by side. Findings of EMNLP 2025.",
          section: "Papers",handler: () => {
              window.location.href = "/papers/llm-sycophancy/";
            },},{id: "papers-recovering-collapsed-language-models-in-weight-space-without-external-data",
          title: 'Recovering Collapsed Language Models in Weight Space Without External Data',
          description: "Negating one more collapse update as a task vector partly recovers a collapsed language model without external data. EACL 2027.",
          section: "Papers",handler: () => {
              window.location.href = "/recovering-collapsed-lms/";
            },},{id: "papers-sparse-attention-with-entropy-triggered-kv-refresh",
          title: 'Sparse Attention with Entropy-Triggered KV Refresh',
          description: "SparseRepairer recomputes the KV cache with full attention when next-token entropy is high during sparse decoding.",
          section: "Papers",handler: () => {
              window.location.href = "/papers/sparse-repairer/";
            },},{id: "papers-vfold-symmetry-aware-cross-layer-value-cache-compression",
          title: 'VFold: Symmetry-Aware Cross-Layer Value Cache Compression',
          description: "VFold aligns the value caches of adjacent layers and merges them, removing 25% of the KV cache without training.",
          section: "Papers",handler: () => {
              window.location.href = "/papers/vfold/";
            },},{id: "papers-what-survives-eviction-information-recall-locality-in-transformer-kv-caches",
          title: 'What Survives Eviction? Information Recall Locality in Transformer KV Caches',
          description: "We evict chosen tokens from the KV cache and measure how much of their information the model can still recall. TMLR 2026.",
          section: "Papers",handler: () => {
              window.location.href = "/papers/what-survives-eviction/";
            },},{id: "projects-is-procrustes-alignment-optimal",
          title: 'Is Procrustes Alignment Optimal?',
          description: "Is Procrustes Alignment Optimal?",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%71%77%65%34%30%33%32@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/blindTissue", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=H2ResUgAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
