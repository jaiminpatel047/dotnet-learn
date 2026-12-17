import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'git-tag',
  title: { en: 'git tag', gu: 'git tag' },
  summary: {
    en: 'Give an important commit a fixed, readable name such as a version number.',
    gu: 'અગત્યના commit ને version number જેવું કાયમી અને વંચાય તેવું નામ આપો.',
  },
  difficulty: 'Easy',
  minutes: 12,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **tag** is a name stuck to one commit, usually a release like `v1.0.0`. A branch moves forward with every commit. A tag stays where you put it.',
        gu: '**Tag** એ એક commit પર ચોંટાડેલું નામ છે, સામાન્ય રીતે `v1.0.0` જેવી release. Branch દરેક commit સાથે આગળ વધે છે. Tag જ્યાં મૂકો ત્યાં જ રહે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A customer reports a bug in version 1.2.0. With a tag you can get exactly that code in seconds, without hunting for a hash. Many build pipelines also start a release when a tag is pushed.',
        gu: 'Customer કહે છે કે version 1.2.0 માં bug છે. Tag હોય તો hash શોધ્યા વગર સેકન્ડોમાં તે જ code મળે. ઘણી build pipelines tag push થાય ત્યારે release શરૂ કરે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A branch is a bookmark that you keep moving as you read. A tag is a sticky label saying "exam portion ends here", which stays on that page.',
        gu: 'Branch એ bookmark છે જે વાંચતાં વાંચતાં ખસે છે. Tag એ "પરીક્ષાનો ભાગ અહીં પૂરો" લખેલી ચિઠ્ઠી છે, જે તે પાના પર જ રહે છે.',
      },
    },
    { type: 'h', text: { en: 'Two kinds of tags', gu: 'Tag ના બે પ્રકાર' } },
    {
      type: 'table',
      head: [
        { en: 'Kind', gu: 'પ્રકાર' },
        { en: 'What it stores', gu: 'શું સંઘરે' },
        { en: 'Use for', gu: 'ક્યારે વાપરવું' },
      ],
      rows: [
        [{ en: 'Lightweight', gu: 'Lightweight' }, { en: 'Only the name.', gu: 'ફક્ત નામ.' }, { en: 'A private, temporary mark.', gu: 'ખાનગી, કામચલાઉ નિશાની.' }],
        [{ en: 'Annotated (`-a`)', gu: 'Annotated (`-a`)' }, { en: 'Name, person, date and message.', gu: 'નામ, વ્યક્તિ, તારીખ અને message.' }, { en: 'Real releases.', gu: 'સાચી releases.' }],
      ],
    },
    { type: 'h', text: { en: 'Version numbers', gu: 'Version numbers' } },
    {
      type: 'p',
      text: {
        en: 'Many teams use `MAJOR.MINOR.PATCH`: raise **major** for breaking changes, **minor** for new features, and **patch** for bug fixes. This is called semantic versioning.',
        gu: 'ઘણી ટીમ `MAJOR.MINOR.PATCH` વાપરે છે: જૂનું તૂટે તેવા ફેરફારે **major**, નવાં features માટે **minor**, અને bug fix માટે **patch** વધારો. તેને semantic versioning કહે છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Thinking `git push` sends tags. It does not by default. Push the tag by name, or use `--follow-tags` for annotated ones.', gu: '`git push` tags મોકલે છે તેમ માનવું. Default રીતે મોકલતું નથી. Tag નામથી push કરો, અથવા annotated માટે `--follow-tags` વાપરો.' },
        { en: 'Moving a tag that was already pushed. Others keep the old one. Make a new version instead.', gu: 'Push થયેલો tag ખસેડવો. બીજા પાસે જૂનો જ રહે છે. તેના બદલે નવી version બનાવો.' },
        { en: 'Deleting a tag locally and thinking it is also gone on the server.', gu: 'Local tag કાઢીને માનવું કે server પરથી પણ ગયો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A lightweight tag', gu: 'ઉદાહરણ 1: Lightweight tag' } },
    {
      type: 'p',
      text: {
        en: 'Mark the current commit, then list the tags.',
        gu: 'હાલના commit પર નિશાની કરો, પછી tags ની યાદી જુઓ.',
      },
    },
    {
      type: 'code',
      code: `git tag before-cleanup
git tag
git log --oneline --decorate`,
      output: `before-cleanup
8b44a24 (HEAD -> main, tag: before-cleanup) Add reports
0f0625b First working version`,
    },
    { type: 'h', text: { en: 'Example 2: An annotated tag', gu: 'ઉદાહરણ 2: Annotated tag' } },
    {
      type: 'p',
      text: {
        en: 'Use `-a` for a release and `-m` for its message. `git show` displays the details.',
        gu: 'Release માટે `-a` અને તેના message માટે `-m` વાપરો. `git show` વિગત બતાવે છે.',
      },
    },
    {
      type: 'code',
      code: `git tag -a v1.0.0 -m "First public release"
git show v1.0.0 --no-patch`,
      output: `tag v1.0.0
Tagger: Asha Patel <asha@example.com>
Date:   Mon Jan 5 10:03:00 2026 +0530

First public release

commit 8b44a24283fed62fcedb0826288ba87abe94dc91
Author: Asha Patel <asha@example.com>
Date:   Mon Jan 5 10:02:00 2026 +0530

    Add reports`,
    },
    { type: 'h', text: { en: 'Example 3: Find and sort tags', gu: 'ઉદાહરણ 3: Tags શોધો અને ગોઠવો' } },
    {
      type: 'p',
      text: {
        en: 'We have tags `v1.2.0`, `v1.9.0` and `v1.10.0`. Normal listing sorts them as text, so `1.10` comes before `1.2`. Version sorting fixes that. We also tag an old commit.',
        gu: 'આપણી પાસે `v1.2.0`, `v1.9.0` અને `v1.10.0` tags છે. સાદી યાદી તેમને લખાણ તરીકે ગોઠવે છે, એટલે `1.10` એ `1.2` પહેલાં આવે. Version sorting તે સુધારે છે. સાથે એક જૂના commit ને પણ tag કરીએ.',
      },
    },
    {
      type: 'code',
      code: `git tag -l "v1.*"
echo "--- by version ---"
git tag -l "v1.*" --sort=version:refname
git tag -a v1.1.0 HEAD~3 -m "Added later"
git log --oneline --decorate`,
      output: `v1.10.0
v1.2.0
v1.9.0
--- by version ---
v1.2.0
v1.9.0
v1.10.0
e38c8d6 (HEAD -> main, tag: v1.10.0) Work for 1.10
764e369 (tag: v1.9.0) Work for 1.9
15fa353 (tag: v1.2.0) Work for 1.2
a79cbc6 (tag: v1.1.0) Work for 1.1`,
    },
    { type: 'h', text: { en: 'Example 4: Push and delete remote tags', gu: 'ઉદાહરણ 4: Remote tags push અને delete કરો' } },
    {
      type: 'p',
      text: {
        en: 'The remote here is a practice folder. Push one tag, then all tags, and finally remove one from both places.',
        gu: 'અહીં remote એ અભ્યાસ માટેનું folder છે. એક tag push કરો, પછી બધા, અને છેલ્લે એકને બંને જગ્યાએથી કાઢો.',
      },
    },
    {
      type: 'code',
      code: `git push origin v1.0.0
git push origin --tags
git push origin --delete v1.1.0
git tag -d v1.1.0
git ls-remote --tags origin`,
      output: `To ../remote.git
 * [new tag]         v1.0.0 -> v1.0.0
To ../remote.git
 * [new tag]         v1.1.0 -> v1.1.0
To ../remote.git
 - [deleted]         v1.1.0
Deleted tag 'v1.1.0' (was c3fa176)
97c7405971d8dea4e08a0edfd37aa43ca188f494        refs/tags/v1.0.0
8b44a24283fed62fcedb0826288ba87abe94dc91        refs/tags/v1.0.0^{}`,
    },
    {
      type: 'p',
      text: {
        en: 'The extra line ending in `^{}` shows the commit behind an annotated tag.',
        gu: '`^{}` થી પૂરી થતી વધારાની line annotated tag પાછળનો commit બતાવે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Work with a release', gu: 'ઉદાહરણ 5: Release સાથે કામ' } },
    {
      type: 'p',
      text: {
        en: 'Two commits were made after `v1.0.0`. List them for release notes, name the current build, and look at the released code.',
        gu: '`v1.0.0` પછી બે commits થયા છે. Release notes માટે તેમની યાદી કાઢો, હાલના build નું નામ મેળવો, અને release થયેલો code જુઓ.',
      },
    },
    {
      type: 'code',
      code: `git log v1.0.0..HEAD --oneline
git describe
git switch --detach v1.0.0
cat app.txt
git switch -`,
      output: `9151654 Fix total on invoice
8046b01 Add reports
v1.0.0-2-g9151654
HEAD is now at 0f0625b First working version
v1
Previous HEAD position was 0f0625b First working version
Switched to branch 'main'`,
    },
    {
      type: 'p',
      text: {
        en: '`git describe` reads as: last tag `v1.0.0`, `2` commits after it, then `g` and the short hash of the current commit.',
        gu: '`git describe` આ રીતે વંચાય: છેલ્લો tag `v1.0.0`, તે પછી `2` commits, પછી `g` અને હાલના commit નો ટૂંકો hash.',
      },
    },
  ],
  questions: [],
};
