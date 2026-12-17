import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'git-push',
  title: { en: 'git push', gu: 'git push' },
  summary: { en: 'Send your commits to a remote repository so others can get them.', gu: 'તમારા commits remote repository પર મોકલો જેથી બીજા તે મેળવી શકે.' },
  difficulty: 'Medium',
  minutes: 14,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: { en: '`git push` uploads commits from your branch to a **remote**, which is another copy of the repository, usually on a server.', gu: '`git push` તમારી branch ના commits ને **remote** પર upload કરે છે. Remote એટલે repository ની બીજી copy, જે સામાન્ય રીતે server પર હોય છે.' },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: { en: 'Commits stay only on your computer until you push. Pushing shares your work with the team and also gives you a second copy.', gu: 'Push ન કરો ત્યાં સુધી commits ફક્ત તમારા computer પર રહે છે. Push કરવાથી કામ team સાથે વહેંચાય છે અને બીજી copy પણ બને છે.' },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: { en: 'Committing is writing a letter and keeping it in your drawer. Pushing is putting it in the post box.', gu: 'Commit એટલે પત્ર લખીને ખાનામાં રાખવો. Push એટલે તેને ટપાલપેટીમાં નાખવો.' },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'p',
      text: { en: 'The full form is `git push <remote> <branch>`. With `-u` (upstream) Git remembers the pair, and later a plain `git push` is enough.', gu: 'પૂરું રૂપ `git push <remote> <branch>` છે. `-u` (upstream) આપો તો Git આ જોડી યાદ રાખે છે, અને પછી ફક્ત `git push` પૂરતું છે.' },
    },
    {
      type: 'p',
      text: { en: 'Git accepts a push only if the remote branch can simply move forward. If someone else pushed first, your push is **rejected** and you must get their commits first.', gu: 'Remote branch સીધી આગળ વધી શકે તો જ Git push સ્વીકારે છે. બીજા કોઈએ પહેલાં push કર્યું હોય તો તમારો push **rejected** થાય છે અને પહેલાં તેમના commits લાવવા પડે છે.' },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Forgetting to commit and wondering why nothing was pushed.', gu: 'Commit કરવાનું ભૂલીને વિચારવું કે કંઈ push કેમ ન થયું.' },
        { en: 'Using `git push --force` to get past a rejection. It can delete your teammate\'s commits.', gu: 'Rejection ટાળવા `git push --force` વાપરવું. તેનાથી સાથીના commits ભૂંસાઈ શકે છે.' },
        { en: 'If you truly must rewrite your own branch, use `--force-with-lease`, which stops if the remote changed since you last fetched.', gu: 'પોતાની branch ફરી લખવી જ પડે તો `--force-with-lease` વાપરો, જે તમારા છેલ્લા fetch પછી remote બદલાયું હોય તો અટકી જાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: First push to a new remote', gu: 'ઉદાહરણ 1: નવા remote પર પહેલો push' } },
    {
      type: 'p',
      text: { en: 'Asha has a repository with one commit and no remote yet. We make a bare repository as our practice server, register it as `origin` and push. With GitHub you would use the repository URL instead.', gu: 'Asha પાસે એક commit વાળી repository છે અને હજી કોઈ remote નથી. Practice server તરીકે bare repository બનાવીએ, તેને `origin` નામથી ઉમેરીએ અને push કરીએ. GitHub માટે તમે તેની જગ્યાએ repository નું URL વાપરશો.' },
    },
    {
      type: 'code',
      code: `git init --bare ../server.git
git remote add origin ../server.git
git push -u origin main`,
      output: `Initialized empty Git repository in C:/work/server.git/
To ../server.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.`,
    },
    { type: 'h', text: { en: 'Example 2: Push new commits', gu: 'ઉદાહરણ 2: નવા commits push કરો' } },
    {
      type: 'p',
      text: { en: 'The status says we are 1 commit ahead. A plain `git push` sends it.', gu: 'Status કહે છે કે આપણે 1 commit આગળ છીએ. ફક્ત `git push` તે મોકલી દે છે.' },
    },
    {
      type: 'code',
      code: `echo "Password reset" >> login.txt
git commit -am "Add password reset"
git status -sb
git push
git status -sb`,
      output: `[main 64f9266] Add password reset
 1 file changed, 1 insertion(+)
## main...origin/main [ahead 1]
To ../server.git
   0019dc4..64f9266  main -> main
## main...origin/main`,
    },
    { type: 'h', text: { en: 'Example 3: Push a new branch', gu: 'ઉદાહરણ 3: નવી branch push કરો' } },
    {
      type: 'p',
      text: { en: 'A new branch does not exist on the server yet, so name it once with `-u`.', gu: 'નવી branch હજી server પર નથી, એટલે એક વાર `-u` સાથે તેનું નામ આપો.' },
    },
    {
      type: 'code',
      code: `git switch -c feature/profile
echo "Profile page" > profile.txt
git add profile.txt
git commit -qm "Add profile page"
git push -u origin feature/profile`,
      output: `Switched to a new branch 'feature/profile'
To ../server.git
 * [new branch]      feature/profile -> feature/profile
branch 'feature/profile' set up to track 'origin/feature/profile'.`,
    },
    { type: 'h', text: { en: 'Example 4: A rejected push', gu: 'ઉદાહરણ 4: Rejected થયેલો push' } },
    {
      type: 'p',
      text: { en: 'Ravi clones the project and pushes first. Then Asha tries to push her own commit. `git -C folder` runs a command in another folder.', gu: 'Ravi project clone કરીને પહેલાં push કરે છે. પછી Asha પોતાનું commit push કરવા પ્રયત્ન કરે છે. `git -C folder` બીજા folder માં command ચલાવે છે.' },
    },
    {
      type: 'code',
      code: `git switch -q main
git clone -q ../server.git ../ravi
git -C ../ravi config user.name "Ravi Shah"
git -C ../ravi config user.email "ravi@example.com"
echo "Footer" > ../ravi/footer.txt
git -C ../ravi add footer.txt
git -C ../ravi commit -qm "Add footer"
git -C ../ravi push -q

echo "Header" > header.txt
git add header.txt
git commit -qm "Add header"
git push`,
      output: `To ../server.git
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs to '../server.git'
hint: Updates were rejected because the remote contains work that you do not
hint: have locally. This is usually caused by another repository pushing to
hint: the same ref. If you want to integrate the remote changes, use
hint: 'git pull' before pushing again.
hint: See the 'Note about fast-forwards' in 'git push --help' for details.`,
    },
    {
      type: 'p',
      text: { en: 'Nothing was lost. The server simply refused, and your commit is still on your computer.', gu: 'કંઈ ગુમાયું નથી. Server એ ફક્ત ના પાડી છે, અને તમારું commit તમારા computer પર જ છે.' },
    },
    { type: 'h', text: { en: 'Example 5: Get their work, then push', gu: 'ઉદાહરણ 5: તેમનું કામ લાવો, પછી push કરો' } },
    {
      type: 'p',
      text: { en: '`pull --rebase` downloads Ravi\'s commit and places yours on top of it. Now the push is a simple step forward.', gu: '`pull --rebase` Ravi નું commit લાવે છે અને તમારું commit તેની ઉપર મૂકે છે. હવે push સીધું આગળનું પગલું છે.' },
    },
    {
      type: 'code',
      code: `git pull --rebase
git push
git log --oneline -3`,
      output: `From ../server
   64f9266..ac4adf1  main       -> origin/main
Successfully rebased and updated refs/heads/main.
To ../server.git
   ac4adf1..fac5e17  main -> main
fac5e17 Add header
ac4adf1 Add footer
64f9266 Add password reset`,
    },
    {
      type: 'tip',
      text: { en: 'Pull before you start work each day. You will meet far fewer rejected pushes.', gu: 'રોજ કામ શરૂ કરતાં પહેલાં pull કરો. Push rejected થવાનું ઘણું ઓછું થઈ જશે.' },
    },
  ],
  questions: [],
};
