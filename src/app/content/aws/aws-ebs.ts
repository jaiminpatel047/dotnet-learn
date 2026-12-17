import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'aws-ebs',
  title: { en: 'Amazon EBS', gu: 'Amazon EBS' },
  summary: { en: 'Give an EC2 server a disk that keeps its data and can be backed up.', gu: 'EC2 server ને એવી disk આપો જે data સાચવે અને જેનો backup લઈ શકાય.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Amazon EBS** (Elastic Block Store) provides **volumes**: virtual disks that you attach to EC2 instances over the network. The operating system sees a normal disk that you can format and use.',
        gu: '**Amazon EBS** (Elastic Block Store) **volume** આપે છે: virtual disk જેને તમે network પર EC2 instance સાથે જોડો છો. Operating system ને તે સામાન્ય disk દેખાય છે, જેને format કરીને વાપરી શકાય.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'It is like an external hard drive. You can unplug it from one computer and plug it into another, and your files stay on it.',
        gu: 'તે external hard drive જેવું છે. એક computer માંથી કાઢીને બીજામાં લગાવી શકો, અને files તેમાં જ રહે છે.',
      },
    },
    { type: 'h', text: { en: 'How it behaves', gu: 'તે કેવી રીતે વર્તે છે' } },
    {
      type: 'list',
      items: [
        { en: 'A normal volume lives in **one Availability Zone** and attaches to instances in that zone. (A Multi-AZ option exists for some types.)', gu: 'સામાન્ય volume **એક Availability Zone** માં રહે છે અને એ જ zone ના instance સાથે જોડાય છે. (કેટલાક type માટે Multi-AZ option છે.)' },
        { en: 'The data stays when the instance is stopped. On terminate, the root volume is deleted by default and other volumes are kept.', gu: 'Instance stop થાય તો data રહે છે. Terminate પર default રીતે root volume delete થાય છે અને બીજા volume રહે છે.' },
        { en: 'You pay for the volume while it exists, even if it is not attached.', gu: 'Volume હોય ત્યાં સુધી તેનો ખર્ચ થાય છે, ભલે કોઈ સાથે જોડાયેલું ન હોય.' },
        { en: 'A **snapshot** is a backup stored in the Region. The first copies the used blocks; later ones save only the changed blocks.', gu: '**Snapshot** એ Region માં સચવાતો backup છે. પહેલો વપરાયેલા block copy કરે છે; પછીના ફક્ત બદલાયેલા block સાચવે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Volume types', gu: 'Volume ના type' } },
    {
      type: 'table',
      head: [
        { en: 'Type', gu: 'Type' },
        { en: 'Use it for', gu: 'ક્યારે વાપરવું' },
      ],
      rows: [
        [{ en: 'gp3 (General Purpose SSD)', gu: 'gp3 (General Purpose SSD)' }, { en: 'The normal choice: boot disks, apps, medium databases.', gu: 'સામાન્ય પસંદગી: boot disk, app, મધ્યમ database.' }],
        [{ en: 'io2 (Provisioned IOPS SSD)', gu: 'io2 (Provisioned IOPS SSD)' }, { en: 'Demanding databases that need many steady operations per second.', gu: 'ભારે database જેને દર second ઘણા અને સતત operations જોઈએ.' }],
        [{ en: 'st1 (Throughput HDD)', gu: 'st1 (Throughput HDD)' }, { en: 'Large files read in order, such as logs. Not a boot disk.', gu: 'ક્રમમાં વંચાતી મોટી files, જેમ કે logs. Boot disk તરીકે નહીં.' }],
        [{ en: 'sc1 (Cold HDD)', gu: 'sc1 (Cold HDD)' }, { en: 'Rarely read data at low cost. Not a boot disk.', gu: 'ભાગ્યે વંચાતો data, ઓછા ખર્ચે. Boot disk તરીકે નહીં.' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Never taking snapshots. AWS does not back up your volume data for you automatically.', gu: 'Snapshot ક્યારેય ન લેવા. AWS તમારા volume નો backup આપમેળે લેતું નથી.' },
        { en: 'Keeping old, detached volumes and snapshots that keep costing money.', gu: 'જૂના, છૂટા volume અને snapshot રાખી મૂકવા, જેનો ખર્ચ ચાલુ રહે.' },
        { en: 'Storing important data on the **instance store**, a temporary disk that is wiped on stop or terminate.', gu: 'મહત્વનો data **instance store** પર રાખવો, જે temporary disk છે અને stop કે terminate પર સાફ થઈ જાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Three kinds of storage', gu: 'ઉદાહરણ 1: ત્રણ પ્રકારનું storage' } },
    {
      type: 'p',
      text: {
        en: 'Choose by how the data is used.',
        gu: 'Data કેવી રીતે વપરાય છે તે પ્રમાણે પસંદ કરો.',
      },
    },
    {
      type: 'code',
      code: `EBS volume      [EC2] ---network--- [disk]      keeps data, one AZ
Instance store  [EC2 + local disk]              very fast, temporary
S3              [any app] ---HTTPS--- [bucket]  files as objects`,
    },
    { type: 'h', text: { en: 'Example 2: Create and attach a volume', gu: 'ઉદાહરણ 2: Volume બનાવો અને જોડો' } },
    {
      type: 'p',
      text: {
        en: 'The volume must be in the same zone as the instance. It is encrypted and costs money as soon as it is created.',
        gu: 'Volume instance ના જ zone માં હોવું જોઈએ. તે encrypted છે અને બનતાં જ ખર્ચ શરૂ થાય છે.',
      },
    },
    {
      type: 'code',
      code: `VOLUME_ID=$(aws ec2 create-volume \\
  --availability-zone ap-south-1a \\
  --volume-type gp3 \\
  --size 20 \\
  --encrypted \\
  --query VolumeId --output text)

aws ec2 wait volume-available --volume-ids "$VOLUME_ID"

aws ec2 attach-volume \\
  --volume-id "$VOLUME_ID" \\
  --instance-id i-0123456789abcdef0 \\
  --device /dev/sdf`,
    },
    { type: 'h', text: { en: 'Example 3: Format and mount it in Linux', gu: 'ઉદાહરણ 3: Linux માં format અને mount કરો' } },
    {
      type: 'p',
      text: {
        en: 'On many instance types the disk shows up as `/dev/nvme1n1`, not `/dev/sdf`, so check with `lsblk` first. `mkfs` erases data: run it only on a new, empty volume.',
        gu: 'ઘણા instance type પર disk `/dev/sdf` ને બદલે `/dev/nvme1n1` તરીકે દેખાય છે, એટલે પહેલાં `lsblk` થી તપાસો. `mkfs` data ભૂંસી નાખે છે: ફક્ત નવા, ખાલી volume પર જ ચલાવો.',
      },
    },
    {
      type: 'code',
      code: `lsblk
sudo file -s /dev/nvme1n1        # "data" means there is no file system yet

sudo mkfs -t xfs /dev/nvme1n1    # only for a new empty volume
sudo mkdir -p /data
sudo mount /dev/nvme1n1 /data

sudo blkid /dev/nvme1n1          # copy the UUID
# add to /etc/fstab so it mounts after a reboot:
# UUID=<your-uuid>  /data  xfs  defaults,nofail  0  2`,
    },
    { type: 'h', text: { en: 'Example 4: Back up and move to another zone', gu: 'ઉદાહરણ 4: Backup લો અને બીજા zone માં લઈ જાઓ' } },
    {
      type: 'p',
      text: {
        en: 'A volume cannot simply move between zones. Take a snapshot and create a new volume from it. For a database, stop writes or use its own backup tool, so that the copy is consistent.',
        gu: 'Volume સીધું એક zone થી બીજામાં ખસતું નથી. Snapshot લો અને તેમાંથી નવું volume બનાવો. Database માટે writes રોકો કે તેનું backup tool વાપરો, જેથી copy સુસંગત રહે.',
      },
    },
    {
      type: 'code',
      code: `SNAPSHOT_ID=$(aws ec2 create-snapshot \\
  --volume-id vol-0123456789abcdef0 \\
  --description "data disk before upgrade" \\
  --query SnapshotId --output text)

aws ec2 wait snapshot-completed --snapshot-ids "$SNAPSHOT_ID"

aws ec2 create-volume \\
  --snapshot-id "$SNAPSHOT_ID" \\
  --availability-zone ap-south-1b \\
  --volume-type gp3`,
    },
    { type: 'h', text: { en: 'Example 5: Grow a disk that is full', gu: 'ઉદાહરણ 5: ભરાઈ ગયેલી disk મોટી કરો' } },
    {
      type: 'p',
      text: {
        en: 'You can increase the size while the server runs, but you **cannot shrink** a volume. After AWS enlarges the disk, the file system must be extended too.',
        gu: 'Server ચાલુ હોય ત્યારે size વધારી શકાય, પણ volume **નાનું કરી શકાતું નથી**. AWS disk મોટી કરે પછી file system પણ વધારવી પડે.',
      },
    },
    {
      type: 'code',
      code: `df -h /data

aws ec2 modify-volume --volume-id vol-0123456789abcdef0 --size 40

aws ec2 describe-volumes-modifications --volume-ids vol-0123456789abcdef0

# inside the server (data disk without partitions, XFS)
sudo xfs_growfs -d /data
# for ext4 use: sudo resize2fs /dev/nvme1n1
# if the disk has partitions, first run: sudo growpart /dev/nvme0n1 1

df -h /data`,
    },
  ],
  questions: [],
};
