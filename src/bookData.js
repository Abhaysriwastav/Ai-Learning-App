export const bookContent = {
  cover: {
    title: "THE AI ENGINEER",
    subtitle: "MASTERCLASS",
    tagline: "A Complete Guide from Fundamentals to Production",
    edition: "2025 Edition"
  },
  intro: {
    title: "Introduction",
    text: [
      "This book is your complete roadmap to becoming a proficient AI Engineer. Whether you are starting from scratch or looking to systematize your knowledge, every chapter builds upon the last to give you a deep, practical understanding of how modern Large Language Models (LLMs) work — and how to deploy them at production scale.",
      "The AI engineering discipline sits at the intersection of machine learning research, software engineering, and systems design. Unlike traditional ML engineering, which often focuses on training models from scratch, AI engineering is primarily concerned with leveraging, composing, and operating pre-trained foundation models to build real products.",
      "Throughout this guide, we will move from the mathematical foundations of the Transformer architecture to the practical complexities of RAG pipelines, multi-agent orchestration, and the operational rigor required to run these systems in high-traffic production environments."
    ],
    learnings: [
      "How transformers work under the hood — attention, embeddings, and the training pipeline",
      "How to fine-tune models efficiently using LoRA and QLoRA",
      "How to build robust Retrieval-Augmented Generation (RAG) systems",
      "How to design, deploy, and monitor LLM applications in production",
      "How to build autonomous AI agents using the ReAct pattern",
      "How to optimise for cost, latency, and reliability"
    ]
  },
  modules: [
    {
      id: 1,
      title: "Module 01 — How LLMs Actually Work",
      image: "/images/transformer_architecture_illustration_1777914485970.png",
      caption: "Figure 1.1: High-fidelity visualization of the Transformer Architecture, showing the encoder-decoder interaction and attention pathways.",
      sections: [
        {
          title: "1.1 The Essence of Large Language Models",
          content: "A Large Language Model (LLM) is a neural network trained on massive corpora of text with a single, deceptively simple objective: predict the next token in a sequence. This objective, when applied at the scale of trillions of tokens and billions of parameters, results in an emergent ability to reason, code, translate, and synthesize information. The 'intelligence' we perceive is the model's high-dimensional statistical representation of human knowledge and linguistic structure."
        },
        {
          title: "1.2 The Transformer Architecture",
          content: "Introduced in the 2017 paper 'Attention Is All You Need', the Transformer replaced previous architectures (like RNNs and LSTMs) by introducing parallel processing via self-attention. This allowed for much more efficient training and the ability to capture long-range dependencies in text without the vanishing gradient problem inherent in sequential models.",
          diagram: `graph TD
    Input[Input Tokens] --> Emb[Embedding + Positional Encoding]
    Emb --> Att[Multi-Head Self-Attention]
    Att --> Add1[Add & Norm]
    Add1 --> FFN[Feed Forward Network]
    FFN --> Add2[Add & Norm]
    Add2 --> Output[Next Layer / Output Logits]`,
          subsections: [
            {
              title: "Self-Attention Mechanism",
              content: "For each token, the model computes three vectors: Query (Q), Key (K), and Value (V). The attention score is calculated by the dot product of Q and K, scaled by the dimension size, and passed through a softmax function to determine the weights applied to the Value vectors. This allows each token to 'attend' to every other token, understanding context regardless of distance.",
              formula: "Attention(Q, K, V) = softmax( Q·Kᵀ / √d_k ) · V"
            },
            {
              title: "Multi-Head Attention",
              content: "Instead of a single attention operation, the model runs multiple 'heads' in parallel. Each head can learn to focus on different types of relationships—one might focus on grammar, another on logic, and another on entities. These are then concatenated and projected back to the original dimension.",
              formula: "MultiHead(Q, K, V) = Concat(head₁, head₂, ..., headₕ) · Wᴼ"
            }
          ]
        },
        {
          title: "1.3 The Training Pipeline",
          content: "The transformation from a raw neural network to a helpful AI assistant occurs in three major phases. Each phase significantly alters the model's behavior and utility.",
          table: {
            headers: ["Training Stage", "Process", "Outcome"],
            rows: [
              ["Pre-Training", "Unsupervised learning on massive datasets (Web, Books, Code).", "Base Model: High intelligence but no instruction-following."],
              ["SFT (Supervised Fine-Tuning)", "Training on high-quality (Prompt, Response) pairs.", "Instruct Model: Follows commands and maintains a persona."],
              ["RLHF (Reinforcement Learning)", "Alignment via human rankings and reward models.", "Chat Model: Safe, helpful, and conversational."]
            ]
          }
        },
        {
          title: "1.4 Inference Flow Step-by-Step",
          content: "When a user sends a prompt, the system executes a precise sequence of operations to generate a response. This process is autoregressive, meaning it generates one token at a time, appending it to the input for the next step.",
          examples: [
            "1. Tokenization: Text is split into sub-word units (tokens).",
            "2. Embedding: Tokens are converted into dense numerical vectors.",
            "3. Transformer Layers: Vectors pass through multiple layers of attention and feed-forward networks.",
            "4. Logits Generation: The final layer outputs a probability distribution over the entire vocabulary.",
            "5. Sampling: A token is selected (via Greedy, Top-P, or Top-K sampling) and output."
          ]
        }
      ]
    },
    {
      id: 2,
      title: "Module 02 — LLM Fundamentals",
      sections: [
        {
          title: "2.1 Tokenization Dynamics",
          content: "Tokens are the fundamental currency of LLMs. Because models process tokens rather than words, understanding tokenization is critical for cost estimation and quality debugging. Most models use Byte-Pair Encoding (BPE), which merges frequent character sequences into single tokens. This means common words are one token, while rare or complex words are split into multiple pieces.",
          diagram: `graph LR
    Raw[Raw Text] --> BPE[BPE Tokenizer]
    BPE --> Tokens[Tokens: 'un', 'believ', 'able']
    Tokens --> IDs[IDs: 231, 4567, 12]`,
          subsections: [
            {
              title: "The 0.75 Rule",
              content: "As a general rule of thumb for English text, 1,000 tokens is approximately equal to 750 words. This conversion factor is essential for calculating API costs and staying within context window limits."
            }
          ]
        },
        {
          title: "2.2 Embeddings and Vector Space",
          content: "Embeddings project human language into a high-dimensional mathematical space. In this space, the 'distance' between vectors represents semantic similarity. This is what allows models to understand that 'puppy' is related to 'dog' even if the words don't share any characters.",
          formula: "Cosine_Similarity(A, B) = (A · B) / (||A|| ||B||)",
          subsections: [
            {
              title: "Model Isolation",
              content: "Crucially, embeddings from different models (e.g., OpenAI's text-embedding-3 vs. Cohere) are not compatible. They live in different vector spaces. If you change your embedding model, you must re-index your entire document corpus."
            }
          ]
        },
        {
          title: "2.3 Fine-Tuning and LoRA",
          content: "Fine-tuning is the process of further training a pre-trained model on a smaller, specific dataset. While full fine-tuning updates all billions of parameters, Low-Rank Adaptation (LoRA) allows us to achieve similar results by updating only a tiny fraction of the weights.",
          diagram: `graph LR
    Base[Base Model Weights] --> Freeze[Freeze Weights]
    Freeze --> Adapters[Add A & B Matrices]
    Adapters --> Train[Train Only Adapters]
    Train --> Merge[W_new = W + A·B]`,
          subsections: [
            {
              title: "When to Fine-Tune",
              content: "Fine-tuning is best for changing the *style*, *format*, or *tone* of a model. It is notoriously bad for injecting new facts (that's what RAG is for). If you want a model to sound like your brand, fine-tune. If you want it to know your company's latest news, use RAG."
            },
            {
              title: "QLoRA",
              content: "Quantized LoRA takes this a step further by using 4-bit quantization on the base model, allowing engineers to fine-tune massive 70B models on a single consumer-grade GPU (like an RTX 3090/4090)."
            }
          ]
        }
      ]
    },
    {
      id: 3,
      title: "Module 03 — Prompting & Context",
      sections: [
        {
          title: "3.1 Modern Prompting Techniques",
          content: "Prompt engineering has evolved from 'magic spells' to a systematic engineering discipline. The three primary levels of prompting are Zero-Shot, Few-Shot, and Chain-of-Thought (CoT).",
          table: {
            headers: ["Technique", "How it Works", "Best For"],
            rows: [
              ["Zero-Shot", "Ask the model to perform a task with no examples.", "Simple tasks, classification."],
              ["Few-Shot", "Provide 2-5 (Input, Output) pairs before the task.", "Structured data, specific formatting."],
              ["Chain-of-Thought", "Include reasoning steps in the examples.", "Math, logic, complex planning."]
            ]
          }
        },
        {
          title: "3.2 Temperature and Stochasticity",
          content: "Temperature controls the 'randomness' of the model. It's a scaling factor applied to the output logits before the final softmax layer. A temperature of 0 makes the model greedy (always picks the highest probability), while higher temperatures allow for more diverse and creative outputs.",
          formula: "P_i = exp(L_i / T) / Σ exp(L_j / T)",
          subsections: [
            {
              title: "The Determinism Myth",
              content: "Even at temperature 0, LLMs are not 100% deterministic on most hardware due to floating-point non-determinism in GPU kernels and batching effects. For high-reliability systems, always build in verification layers."
            }
          ]
        },
        {
          title: "3.3 System Prompt Security",
          content: "The system prompt is the most critical part of an LLM application. It defines the persona, boundaries, and safety constraints. However, it is vulnerable to 'Prompt Injection' attacks where users try to override these instructions.",
          diagram: `graph TD
    User[User Input] --> SP[System Prompt Constraints]
    SP --> Jailbreak{Jailbreak Detect?}
    Jailbreak -- Yes --> Block[Block Request]
    Jailbreak -- No --> LLM[Process Request]
    LLM --> Verify[Verify Output Constraints]
    Verify --> Response[Final Response]`
        }
      ]
    },
    {
      id: 4,
      title: "Module 04 — RAG Systems",
      image: "/images/rag_system_workflow_illustration_1777914500065.png",
      caption: "Figure 4.1: The RAG Workflow from document ingestion to generation.",
      sections: [
        {
          title: "4.1 The RAG Architectural Pattern",
          content: "Retrieval-Augmented Generation (RAG) is the gold standard for connecting LLMs to private or frequently changing data. It solves the 'knowledge cutoff' problem by acting as a search engine that feeds relevant text into the LLM's prompt in real-time.",
          diagram: `graph LR
    Query[Query] --> Embed[Embedding]
    Embed --> VectorDB[Vector Database]
    VectorDB -->|Similar Chunks| Ranker[Re-Ranker]
    Ranker -->|Top-K| Prompt[Augmented Prompt]
    Prompt --> Gen[LLM Answer]`
        },
        {
          title: "4.2 Chunking Strategies",
          content: "Before documents are stored, they must be split into 'chunks'. The strategy you choose is the single biggest factor in retrieval quality. Fixed-size chunking is easy but can cut sentences in half. Semantic chunking uses headers and paragraph breaks to preserve context. AST-aware chunking is specialized for codebases.",
          table: {
            headers: ["Strategy", "Pros", "Cons"],
            rows: [
              ["Fixed-Size", "Simple, fast, consistent.", "May lose context at boundaries."],
              ["Semantic", "High coherence, preserves ideas.", "Complex parsing required."],
              ["AST-Aware", "Perfect for code understanding.", "Language-specific only."]
            ]
          }
        },
        {
          title: "4.3 Evaluation with RAGAS",
          content: "Evaluating RAG is hard because 'traditional' NLP metrics (like BLEU or ROUGE) don't capture accuracy. The RAGAS framework uses 'LLM-as-a-judge' to measure four key pillars.",
          subsections: [
            {
              title: "Faithfulness",
              content: "Is the answer derived *only* from the retrieved documents? (Detects hallucinations)."
            },
            {
              title: "Answer Relevance",
              content: "Does the answer actually address the user's question?"
            },
            {
              title: "Context Recall",
              content: "Were all the facts needed to answer the question actually retrieved?"
            }
          ]
        }
      ]
    },
    {
      id: 5,
      title: "Module 05 — MLOps & LLMOps",
      sections: [
        {
          title: "5.1 The Four Monitoring Pillars",
          content: "Running LLMs in production requires tracking four distinct categories of metrics to ensure reliability and cost-efficiency.",
          table: {
            headers: ["Pillar", "Metrics", "Why it Matters"],
            rows: [
              ["Latency", "TTFT, TPS", "User experience and responsiveness."],
              ["Cost", "Tokens/Request, Monthly spend", "Unit economics and profitability."],
              ["Quality", "Hallucination rate, Feedback", "Trust and correctness."],
              ["Drift", "Input distribution changes", "Detecting silent quality degradation."]
            ]
          }
        },
        {
          title: "5.2 CI/CD for LLM Apps",
          content: "Traditional unit tests don't work for non-deterministic LLMs. Instead, we use 'Golden Datasets'—a curated set of input/output pairs where a 'Judge' model determines if the application's response meets the quality bar.",
          diagram: `graph TD
    Commit[Code Change] --> Eval[Run Golden Dataset]
    Eval --> Judge[LLM Evaluator]
    Judge --> Pass{Pass Rate > 95%?}
    Pass -- Yes --> Deploy[Deploy to Prod]
    Pass -- No --> Block[Block and Alert]`
        },
        {
          title: "5.3 Guardrails and Safety",
          content: "Guardrails are secondary models or logic that 'sandwich' your main LLM call. Input guardrails check for toxicity and injection. Output guardrails check for PII leakage, formatting errors, or policy violations."
        }
      ]
    },
    {
      id: 6,
      title: "Module 06 — Cost & Latency",
      sections: [
        {
          title: "6.1 Hidden Token Costs",
          content: "API costs aren't just your user's message. They include: the System Prompt (billed on every turn), Conversation History (grows linearly), RAG context (can be thousands of tokens), and tool/function definitions. Prompt compression and history trimming are the best ways to optimize cost."
        },
        {
          title: "6.2 Quantization: FP16 to INT4",
          content: "Quantization reduces the precision of model weights (e.g., from 16-bit to 4-bit). This drastically reduces the VRAM needed to run a model with surprisingly minimal quality loss. This is what allows us to run 'Large' models on consumer hardware.",
          diagram: `graph LR
    FP16[FP16: 140GB VRAM] --> Quant[Quantization INT4]
    Quant --> INT4[INT4: 35GB VRAM]
    INT4 --> Speed[2-3x Speedup]`
        },
        {
          title: "6.3 Semantic Caching",
          content: "Traditional caches only work for exact string matches. Semantic caching uses vector similarity to return cached answers for 'similar' questions, reducing LLM calls by 20-60% in production."
        }
      ]
    },
    {
      id: 7,
      title: "Module 07 — System Design",
      sections: [
        {
          title: "7.1 Resilience Architecture",
          content: "Production systems must handle model outages and rate limits. A robust design uses LiteLLM or similar proxies to automatically fallback from a primary provider (e.g., OpenAI) to a secondary one (e.g., Anthropic or a local Llama model).",
          diagram: `graph TD
    Request --> Gateway[LiteLLM Proxy]
    Gateway -->|Primary| OpenAI[GPT-4o]
    OpenAI -- Timeout/Fail --> Anthropic[Claude 3.5]
    Anthropic -- Fail --> Local[Llama 3]
    Local --> Response`
        },
        {
          title: "7.2 Structured Output Enforcement",
          content: "To build apps, we need JSON, not prose. We enforce this through: 1. Native JSON modes. 2. Function/Tool calling schemas. 3. Output parsers with retry loops. 4. Constrained decoding (like the Outlines library)."
        }
      ]
    },
    {
      id: 8,
      title: "Module 08 — Agentic AI",
      image: "/images/ai_agent_reasoning_loop_illustration_1777914515014.png",
      caption: "Figure 8.1: The Autonomous AI Agent Loop.",
      sections: [
        {
          title: "8.1 Defining Agency",
          content: "An AI Agent is an LLM with 'agency'—the ability to plan and take actions iteratively until a goal is met. While a normal RAG system is a single call, an agent might make 10 calls, using different tools at each step."
        },
        {
          title: "8.2 The ReAct Pattern",
          content: "Reason + Act (ReAct) is the foundational loop for agents. The model writes out a 'Thought', then selects an 'Action' (tool), observes the 'Observation' (result), and repeats. This makes the agent's reasoning transparent and debuggable.",
          diagram: `flowchart TD
    Task[Task: Book a flight] --> Thought1[Thought: I need to search for flights]
    Thought1 --> Action1[Action: search_flights]
    Action1 --> Obs1[Observation: Found 3 flights]
    Obs1 --> Thought2[Thought: I should pick the cheapest one]
    Thought2 --> Action2[Action: book_flight]
    Action2 --> Final[Goal Achieved]`
        },
        {
          title: "8.3 Multi-Agent Systems",
          content: "For complex tasks, one agent isn't enough. We use a 'Supervisor' or 'Manager' agent that delegates sub-tasks to specialist agents (e.g., a Research Agent, a Coding Agent, and a QA Agent). This modularity improves reliability and allows for parallel processing."
        }
      ]
    }
  ],
  glossary: [
    { term: "Token", def: "Sub-word unit processed by LLMs. Approx. 0.75 English words or 4 characters." },
    { term: "Embedding", def: "Dense numerical vector representing semantic meaning in high-dimensional space." },
    { term: "LoRA", def: "Low-Rank Adaptation. A technique for parameter-efficient fine-tuning using small adapter matrices." },
    { term: "RAG", def: "Retrieval-Augmented Generation. Connecting LLMs to external data for grounding." },
    { term: "ReAct", def: "Reasoning + Acting. A pattern that enables LLMs to take iterative actions via a thought-action loop." },
    { term: "Quantization", def: "Reducing numerical precision of weights to save memory and increase inference speed." },
    { term: "TTFT", def: "Time to First Token. The most critical latency metric for perceived AI responsiveness." },
    { term: "RLHF", def: "Reinforcement Learning from Human Feedback. The alignment stage of LLM training." }
  ]
};
