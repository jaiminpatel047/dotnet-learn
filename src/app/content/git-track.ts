import { lesson as gitInit } from './git/git-init';
import { lesson as gitClone } from './git/git-clone';
import { lesson as gitStatus } from './git/git-status';
import { lesson as gitAdd } from './git/git-add';
import { lesson as gitCommit } from './git/git-commit';
import { lesson as gitPush } from './git/git-push';
import { lesson as gitPull } from './git/git-pull';
import { lesson as gitFetch } from './git/git-fetch';
import { lesson as gitBranch } from './git/git-branch';
import { lesson as gitSwitch } from './git/git-switch';
import { lesson as gitCheckout } from './git/git-checkout';
import { lesson as gitMerge } from './git/git-merge';
import { lesson as gitRebase } from './git/git-rebase';
import { lesson as gitLog } from './git/git-log';
import { lesson as gitDiff } from './git/git-diff';
import { lesson as gitStash } from './git/git-stash';
import { lesson as gitReset } from './git/git-reset';
import { lesson as gitRevert } from './git/git-revert';
import { lesson as gitCherryPick } from './git/git-cherry-pick';
import { lesson as gitTag } from './git/git-tag';
import { buildTrack } from './catalog';

export const track = buildTrack({
  id: 'git',
  path: '/git',
  codeLanguage: 'shell',
  heading: { en: 'Git from Basic to Advanced', gu: 'Git: શરૂઆતથી Advanced સુધી' },
  intro: { en: '20 Git commands in **simple language**.', gu: '20 Git command **સરળ ભાષામાં**.' },
  levels: [
    {
      id: 'git-daily',
      title: { en: 'Daily Commands', gu: 'રોજના Commands' },
      lessons: [
        gitInit,
        gitClone,
        gitStatus,
        gitAdd,
        gitCommit,
        gitPush,
        gitPull,
        gitFetch,
      ],
    },
    {
      id: 'git-branches',
      title: { en: 'Branches', gu: 'Branches' },
      lessons: [
        gitBranch,
        gitSwitch,
        gitCheckout,
        gitMerge,
        gitRebase,
      ],
    },
    {
      id: 'git-history',
      title: { en: 'History and Fixes', gu: 'History અને સુધારા' },
      lessons: [
        gitLog,
        gitDiff,
        gitStash,
        gitReset,
        gitRevert,
        gitCherryPick,
        gitTag,
      ],
    },
  ],
});
