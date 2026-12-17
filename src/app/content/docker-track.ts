import { lesson as dockerIntro } from './docker/docker-intro';
import { lesson as dockerInstallFirstContainer } from './docker/docker-install-first-container';
import { lesson as dockerImagesContainers } from './docker/docker-images-containers';
import { lesson as dockerDockerfile } from './docker/docker-dockerfile';
import { lesson as dockerLayersCache } from './docker/docker-layers-cache';
import { lesson as dockerMultiStage } from './docker/docker-multi-stage';
import { lesson as dockerRegistry } from './docker/docker-registry';
import { lesson as dockerVolumes } from './docker/docker-volumes';
import { lesson as dockerNetworking } from './docker/docker-networking';
import { lesson as dockerEnvironmentConfig } from './docker/docker-environment-config';
import { lesson as dockerComposeBasics } from './docker/docker-compose-basics';
import { lesson as dockerComposeAdvanced } from './docker/docker-compose-advanced';
import { lesson as dockerDotnetAngular } from './docker/docker-dotnet-angular';
import { lesson as dockerSecurity } from './docker/docker-security';
import { lesson as dockerTroubleshooting } from './docker/docker-troubleshooting';
import { lesson as dockerOrchestration } from './docker/docker-orchestration';
import { buildTrack } from './catalog';

export const track = buildTrack({
  id: 'docker',
  path: '/docker',
  codeLanguage: 'docker',
  heading: { en: 'Learn Docker from Basic to Advanced', gu: 'Docker શીખો: શરૂઆતથી Advanced સુધી' },
  intro: { en: 'Containers in **simple language**, with real examples.', gu: 'Containers **સરળ ભાષામાં**, સાચા ઉદાહરણ સાથે.' },
  levels: [
    {
      id: 'docker-basics',
      title: { en: 'Docker Basics', gu: 'Docker ની શરૂઆત' },
      lessons: [
        dockerIntro,
        dockerInstallFirstContainer,
        dockerImagesContainers,
      ],
    },
    {
      id: 'docker-images',
      title: { en: 'Building Images', gu: 'Images બનાવવી' },
      lessons: [
        dockerDockerfile,
        dockerLayersCache,
        dockerMultiStage,
        dockerRegistry,
      ],
    },
    {
      id: 'docker-data',
      title: { en: 'Data, Network and Config', gu: 'Data, Network અને Config' },
      lessons: [
        dockerVolumes,
        dockerNetworking,
        dockerEnvironmentConfig,
      ],
    },
    {
      id: 'docker-compose',
      title: { en: 'Docker Compose', gu: 'Docker Compose' },
      lessons: [
        dockerComposeBasics,
        dockerComposeAdvanced,
        dockerDotnetAngular,
      ],
    },
    {
      id: 'docker-production',
      title: { en: 'Production', gu: 'Production' },
      lessons: [
        dockerSecurity,
        dockerTroubleshooting,
        dockerOrchestration,
      ],
    },
  ],
});
