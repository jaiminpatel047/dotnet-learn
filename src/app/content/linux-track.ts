import { lesson as linuxFilesystem } from './linux/linux-filesystem';
import { lesson as linuxNavigation } from './linux/linux-navigation';
import { lesson as linuxCopyMoveRemove } from './linux/linux-copy-move-remove';
import { lesson as linuxCreate } from './linux/linux-create';
import { lesson as linuxViewFiles } from './linux/linux-view-files';
import { lesson as linuxGrep } from './linux/linux-grep';
import { lesson as linuxFind } from './linux/linux-find';
import { lesson as linuxPermissions } from './linux/linux-permissions';
import { lesson as linuxOwnership } from './linux/linux-ownership';
import { lesson as linuxUsersGroups } from './linux/linux-users-groups';
import { lesson as linuxPipesRedirection } from './linux/linux-pipes-redirection';
import { lesson as linuxEnvironment } from './linux/linux-environment';
import { lesson as linuxBashScripting } from './linux/linux-bash-scripting';
import { lesson as linuxCron } from './linux/linux-cron';
import { lesson as linuxProcesses } from './linux/linux-processes';
import { lesson as linuxSignals } from './linux/linux-signals';
import { lesson as linuxPackages } from './linux/linux-packages';
import { lesson as linuxSsh } from './linux/linux-ssh';
import { lesson as linuxNetworkCommands } from './linux/linux-network-commands';
import { lesson as linuxSystemd } from './linux/linux-systemd';
import { lesson as linuxDiskUsage } from './linux/linux-disk-usage';
import { buildTrack } from './catalog';

export const track = buildTrack({
  id: 'linux',
  path: '/linux',
  codeLanguage: 'shell',
  heading: { en: 'Linux for Developers', gu: 'Developers માટે Linux' },
  intro: { en: 'Linux commands in **simple language**, with real examples.', gu: 'Linux command **સરળ ભાષામાં**, સાચા ઉદાહરણ સાથે.' },
  levels: [
    {
      id: 'linux-files',
      title: { en: 'Files and Folders', gu: 'Files અને Folders' },
      lessons: [
        linuxFilesystem,
        linuxNavigation,
        linuxCopyMoveRemove,
        linuxCreate,
        linuxViewFiles,
        linuxGrep,
        linuxFind,
      ],
    },
    {
      id: 'linux-access',
      title: { en: 'Users and Permissions', gu: 'Users અને Permissions' },
      lessons: [
        linuxPermissions,
        linuxOwnership,
        linuxUsersGroups,
      ],
    },
    {
      id: 'linux-shell',
      title: { en: 'Shell', gu: 'Shell' },
      lessons: [
        linuxPipesRedirection,
        linuxEnvironment,
        linuxBashScripting,
        linuxCron,
      ],
    },
    {
      id: 'linux-system',
      title: { en: 'System and Network', gu: 'System અને Network' },
      lessons: [
        linuxProcesses,
        linuxSignals,
        linuxPackages,
        linuxSsh,
        linuxNetworkCommands,
        linuxSystemd,
      ],
    },
    {
      id: 'linux-disk',
      title: { en: 'Disk', gu: 'Disk' },
      lessons: [
        linuxDiskUsage,
      ],
    },
  ],
});
