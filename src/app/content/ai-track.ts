import { lesson as aiMachineLearning } from './ai/ai-machine-learning';
import { lesson as aiNeuralNetworks } from './ai/ai-neural-networks';
import { lesson as aiTransformers } from './ai/ai-transformers';
import { lesson as aiTokensEmbeddings } from './ai/ai-tokens-embeddings';
import { lesson as aiHowLlmsWork } from './ai/ai-how-llms-work';
import { lesson as aiPromptEngineering } from './ai/ai-prompt-engineering';
import { lesson as aiContextWindow } from './ai/ai-context-window';
import { lesson as aiRag } from './ai/ai-rag';
import { lesson as aiVectorDatabases } from './ai/ai-vector-databases';
import { lesson as aiFineTuning } from './ai/ai-fine-tuning';
import { lesson as aiAgents } from './ai/ai-agents';
import { lesson as aiToolCalling } from './ai/ai-tool-calling';
import { lesson as aiMcp } from './ai/ai-mcp';
import { lesson as aiAgenticWorkflows } from './ai/ai-agentic-workflows';
import { lesson as aiEvals } from './ai/ai-evals';
import { lesson as aiHallucinations } from './ai/ai-hallucinations';
import { lesson as aiGuardrails } from './ai/ai-guardrails';
import { lesson as aiMultimodal } from './ai/ai-multimodal';
import { lesson as aiSecurity } from './ai/ai-security';
import { lesson as aiResponsible } from './ai/ai-responsible';
import { buildTrack } from './catalog';

export const track = buildTrack({
  id: 'ai',
  path: '/ai',
  codeLanguage: 'shell',
  heading: { en: 'AI for Developers', gu: 'Developers માટે AI' },
  intro: { en: 'AI concepts in **simple language**.', gu: 'AI concept **સરળ ભાષામાં**.' },
  levels: [
    {
      id: 'ai-foundations',
      title: { en: 'Foundations', gu: 'પાયો' },
      lessons: [
        aiMachineLearning,
        aiNeuralNetworks,
        aiTransformers,
        aiTokensEmbeddings,
        aiHowLlmsWork,
      ],
    },
    {
      id: 'ai-using',
      title: { en: 'Working with LLMs', gu: 'LLM સાથે કામ' },
      lessons: [
        aiPromptEngineering,
        aiContextWindow,
        aiRag,
        aiVectorDatabases,
        aiFineTuning,
      ],
    },
    {
      id: 'ai-agents-level',
      title: { en: 'Agents', gu: 'Agents' },
      lessons: [
        aiAgents,
        aiToolCalling,
        aiMcp,
        aiAgenticWorkflows,
      ],
    },
    {
      id: 'ai-quality',
      title: { en: 'Quality and Safety', gu: 'Quality અને Safety' },
      lessons: [
        aiEvals,
        aiHallucinations,
        aiGuardrails,
        aiMultimodal,
        aiSecurity,
        aiResponsible,
      ],
    },
  ],
});
