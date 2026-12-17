import { lesson as claudeIntro } from './claude/claude-intro';
import { lesson as claudePrompting } from './claude/claude-prompting';
import { lesson as claudePromptingDevelopers } from './claude/claude-prompting-developers';
import { lesson as claudeCodeStart } from './claude/claude-code-start';
import { lesson as claudeCodeMemory } from './claude/claude-code-memory';
import { lesson as claudeCodeWorkflow } from './claude/claude-code-workflow';
import { lesson as claudeCodeSkills } from './claude/claude-code-skills';
import { lesson as claudeCodeMcp } from './claude/claude-code-mcp';
import { lesson as claudeCodeHooksAgents } from './claude/claude-code-hooks-agents';
import { lesson as claudeCodeSettings } from './claude/claude-code-settings';
import { lesson as claudeApiStart } from './claude/claude-api-start';
import { lesson as claudeApiMessages } from './claude/claude-api-messages';
import { lesson as claudeApiStreaming } from './claude/claude-api-streaming';
import { lesson as claudeApiStructuredOutput } from './claude/claude-api-structured-output';
import { lesson as claudeApiToolUse } from './claude/claude-api-tool-use';
import { lesson as claudeApiFiles } from './claude/claude-api-files';
import { lesson as claudeApiCostErrors } from './claude/claude-api-cost-errors';
import { lesson as claudeMcpAgents } from './claude/claude-mcp-agents';
import { lesson as claudeSafety } from './claude/claude-safety';
import { lesson as claudeSkillsIntro } from './claude/claude-skills-intro';
import { lesson as claudeSkillsFirst } from './claude/claude-skills-first';
import { lesson as claudeSkillsWriting } from './claude/claude-skills-writing';
import { lesson as claudeSkillsFilesScripts } from './claude/claude-skills-files-scripts';
import { lesson as claudeSkillsSharing } from './claude/claude-skills-sharing';
import { buildTrack } from './catalog';

export const track = buildTrack({
  id: 'claude',
  path: '/claude',
  codeLanguage: 'claude',
  heading: { en: 'Claude for Developers', gu: 'Developers માટે Claude' },
  intro: { en: 'Prompts, Claude Code and the Claude API in **simple language**, with real examples.', gu: 'Prompt, Claude Code અને Claude API **સરળ ભાષામાં**, સાચા ઉદાહરણ સાથે.' },
  levels: [
    {
      id: 'claude-basics',
      title: { en: 'Claude Basics', gu: 'Claude ની શરૂઆત' },
      lessons: [
        claudeIntro,
        claudePrompting,
        claudePromptingDevelopers,
      ],
    },
    {
      id: 'claude-code',
      title: { en: 'Claude Code', gu: 'Claude Code' },
      lessons: [
        claudeCodeStart,
        claudeCodeMemory,
        claudeCodeWorkflow,
        claudeCodeSkills,
        claudeCodeMcp,
        claudeCodeHooksAgents,
        claudeCodeSettings,
      ],
    },
    {
      id: 'claude-skills',
      title: { en: 'Claude Skills', gu: 'Claude Skills' },
      lessons: [
        claudeSkillsIntro,
        claudeSkillsFirst,
        claudeSkillsWriting,
        claudeSkillsFilesScripts,
        claudeSkillsSharing,
      ],
    },
    {
      id: 'claude-api',
      title: { en: 'Claude API with C#', gu: 'C# સાથે Claude API' },
      lessons: [
        claudeApiStart,
        claudeApiMessages,
        claudeApiStreaming,
        claudeApiStructuredOutput,
        claudeApiToolUse,
        claudeApiFiles,
        claudeApiCostErrors,
      ],
    },
    {
      id: 'claude-production',
      title: { en: 'Agents and Safety', gu: 'Agents અને Safety' },
      lessons: [
        claudeMcpAgents,
        claudeSafety,
      ],
    },
  ],
});
