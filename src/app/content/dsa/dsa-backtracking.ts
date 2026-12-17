import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'dsa-backtracking',
  title: { en: 'Backtracking', gu: 'Backtracking' },
  summary: {
    en: 'Try a choice, go deeper, and undo it to try the next one.',
    gu: 'એક પસંદગી અજમાવો, આગળ વધો, અને બીજી અજમાવવા તેને પાછી ખેંચો.',
  },
  difficulty: 'Hard',
  minutes: 25,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Backtracking** is recursion that explores all choices. At each step it **chooses**, **explores** and then **un-chooses**. If a path cannot lead to an answer, it stops early.',
        gu: '**Backtracking** એવું recursion છે જે બધી પસંદગીઓ તપાસે છે. દરેક step પર તે **પસંદ કરે**, **આગળ શોધે** અને પછી **પસંદગી પાછી ખેંચે**. જે રસ્તે જવાબ મળી શકે તેમ ન હોય, ત્યાં વહેલું અટકે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Some problems ask for every combination, every order, or one arrangement that follows rules, such as Sudoku. No direct formula exists, so we search in an organised way.',
        gu: 'કેટલાક પ્રશ્નો બધાં combinations, બધા ક્રમ, કે નિયમ પાળતી કોઈ ગોઠવણ માગે છે, જેમ કે Sudoku. તેનું સીધું સૂત્ર નથી, એટલે આપણે વ્યવસ્થિત રીતે શોધીએ છીએ.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'In a maze you walk down one path. At a dead end you walk back to the last turning and take another path. You never start again from the gate.',
        gu: 'ભુલભુલામણીમાં તમે એક રસ્તે ચાલો છો. રસ્તો બંધ આવે તો છેલ્લા વળાંક પર પાછા આવીને બીજો રસ્તો લો છો. દરવાજેથી ફરી શરૂ કરતા નથી.',
      },
    },
    { type: 'h', text: { en: 'The pattern', gu: 'મૂળ ઢાંચો' } },
    {
      type: 'list',
      items: [
        { en: 'If the answer is complete, save or print it and return.', gu: 'જવાબ પૂરો થયો હોય તો સાચવો કે print કરો અને પાછા ફરો.' },
        { en: 'For every allowed choice: add it, call the method again, then remove it.', gu: 'દરેક માન્ય પસંદગી માટે: તેને ઉમેરો, method ફરી બોલાવો, પછી કાઢી નાખો.' },
        { en: 'Skip bad choices as early as possible. This is called **pruning**.', gu: 'ખરાબ પસંદગી બને તેટલી વહેલી છોડો. તેને **pruning** કહે છે.' },
      ],
    },
    {
      type: 'table',
      head: [
        { en: 'Problem', gu: 'પ્રશ્ન' },
        { en: 'Number of answers to explore', gu: 'તપાસવાના જવાબોની સંખ્યા' },
      ],
      rows: [
        [{ en: 'All subsets of n items', gu: 'n items ના બધા subsets' }, { en: '2ⁿ', gu: '2ⁿ' }],
        [{ en: 'All orders of n items', gu: 'n items ના બધા ક્રમ' }, { en: 'n!', gu: 'n!' }],
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Use it for small inputs. The time grows very fast, so 20 items is already heavy for many problems.', gu: 'નાના input માટે વાપરો. Time ખૂબ ઝડપથી વધે છે, ઘણા પ્રશ્નોમાં 20 items પણ ભારે પડે.' },
        { en: 'Forgetting to undo the choice mixes one path into the next.', gu: 'પસંદગી પાછી ખેંચવાનું ભૂલશો તો એક રસ્તો બીજામાં ભળી જશે.' },
        { en: 'Saving the working list itself instead of a copy. It changes later.', gu: 'કામની list ની copy ને બદલે list પોતે સાચવવી. તે પછી બદલાઈ જાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: All subsets', gu: 'ઉદાહરણ 1: બધા subsets' } },
    {
      type: 'p',
      text: {
        en: 'For every item there are two choices: take it or leave it. Time **O(n × 2ⁿ)** including printing, extra space **O(n)**.',
        gu: 'દરેક item માટે બે પસંદગી છે: લેવી કે છોડવી. Print સાથે time **O(n × 2ⁿ)**, વધારાની space **O(n)**.',
      },
    },
    {
      type: 'code',
      code: `string[] toppings = { "cheese", "corn", "olive" };
var chosen = new List<string>();

Explore(0);

void Explore(int index)
{
    if (index == toppings.Length)
    {
        Console.WriteLine($"[{string.Join(", ", chosen)}]");
        return;
    }

    chosen.Add(toppings[index]);
    Explore(index + 1);
    chosen.RemoveAt(chosen.Count - 1);

    Explore(index + 1);
}`,
      output: `[cheese, corn, olive]
[cheese, corn]
[cheese, olive]
[cheese]
[corn, olive]
[corn]
[olive]
[]`,
    },
    { type: 'h', text: { en: 'Example 2: All orders of letters', gu: 'ઉદાહરણ 2: અક્ષરોના બધા ક્રમ' } },
    {
      type: 'p',
      text: {
        en: 'A `used` array stops us from picking the same letter twice. There are n! orders, so time is **O(n × n!)** and extra space is **O(n)**.',
        gu: '`used` array એક જ અક્ષર બે વાર લેતાં રોકે છે. n! ક્રમ છે, એટલે time **O(n × n!)** અને વધારાની space **O(n)**.',
      },
    },
    {
      type: 'code',
      code: `string letters = "ABC";
var used = new bool[letters.Length];
var current = "";

Permute();

void Permute()
{
    if (current.Length == letters.Length)
    {
        Console.WriteLine(current);
        return;
    }

    for (int i = 0; i < letters.Length; i++)
    {
        if (used[i])
        {
            continue;
        }

        used[i] = true;
        current += letters[i];

        Permute();

        current = current[..^1];
        used[i] = false;
    }
}`,
      output: `ABC
ACB
BAC
BCA
CAB
CBA`,
    },
    { type: 'h', text: { en: 'Example 3: Make an exact amount', gu: 'ઉદાહરણ 3: ચોક્કસ રકમ બનાવો' } },
    {
      type: 'p',
      text: {
        en: 'Find all coin groups that make 10. Coins are sorted, so once a coin is too big we `break`. That is pruning. The time is exponential in the worst case.',
        gu: '10 બને તેવા બધા coins ના સમૂહ શોધો. Coins sorted છે, એટલે coin મોટો પડે ત્યાં જ `break` કરીએ. આ pruning છે. Worst case માં time exponential છે.',
      },
    },
    {
      type: 'code',
      code: `int[] coins = { 2, 3, 5 };
var picked = new List<int>();

Find(0, 10);

void Find(int start, int remaining)
{
    if (remaining == 0)
    {
        Console.WriteLine(string.Join(" + ", picked));
        return;
    }

    for (int i = start; i < coins.Length; i++)
    {
        if (coins[i] > remaining)
        {
            break;
        }

        picked.Add(coins[i]);
        Find(i, remaining - coins[i]);
        picked.RemoveAt(picked.Count - 1);
    }
}`,
      output: `2 + 2 + 2 + 2 + 2
2 + 2 + 3 + 3
2 + 3 + 5
5 + 5`,
    },
    { type: 'h', text: { en: 'Example 4: Four queens', gu: 'ઉદાહરણ 4: ચાર રાણી' } },
    {
      type: 'p',
      text: {
        en: 'Place 4 queens on a 4 × 4 board, one per row, so that no two share a column or a diagonal. Time is at most about **O(n!)** tries, and space is **O(n)**.',
        gu: '4 × 4 board પર 4 રાણી મૂકો, દરેક row માં એક, એવી રીતે કે બે રાણી એક column કે diagonal માં ન આવે. Time વધુમાં વધુ લગભગ **O(n!)** પ્રયત્ન, અને space **O(n)**.',
      },
    },
    {
      type: 'code',
      code: `int size = 4;
var columns = new int[size];
int solutions = 0;

Place(0);

void Place(int row)
{
    if (row == size)
    {
        solutions++;
        Console.WriteLine($"Solution {solutions}");

        foreach (int column in columns)
        {
            Console.WriteLine(new string('.', column) + "Q" + new string('.', size - column - 1));
        }

        return;
    }

    for (int column = 0; column < size; column++)
    {
        if (IsSafe(row, column))
        {
            columns[row] = column;
            Place(row + 1);
        }
    }
}

bool IsSafe(int row, int column)
{
    for (int r = 0; r < row; r++)
    {
        if (columns[r] == column || Math.Abs(columns[r] - column) == row - r)
        {
            return false;
        }
    }

    return true;
}`,
      output: `Solution 1
.Q..
...Q
Q...
..Q.
Solution 2
..Q.
Q...
...Q
.Q..`,
    },
    { type: 'h', text: { en: 'Example 5: A delivery robot in a maze', gu: 'ઉદાહરણ 5: ભુલભુલામણીમાં delivery robot' } },
    {
      type: 'p',
      text: {
        en: 'The robot goes from `S` to `E`, and `#` is a wall. It marks a cell, tries four directions, and removes the mark if all of them fail. Each cell that failed stays marked in `visited`, so finding one path is **O(rows × columns)** time and space.',
        gu: 'Robot `S` થી `E` સુધી જાય છે, અને `#` દીવાલ છે. તે ખાનું mark કરે, ચાર દિશા અજમાવે, અને બધી નિષ્ફળ જાય તો mark કાઢે. તપાસાયેલું ખાનું `visited` માં યાદ રહે છે, એટલે એક રસ્તો શોધવામાં time અને space **O(rows × columns)** લાગે છે.',
      },
    },
    {
      type: 'code',
      code: `char[][] maze =
{
    "S..#".ToCharArray(),
    ".#..".ToCharArray(),
    ".##.".ToCharArray(),
    "...E".ToCharArray()
};

var visited = new bool[4, 4];

Console.WriteLine(Walk(0, 0) ? "Path found" : "No path");

foreach (var line in maze)
{
    Console.WriteLine(new string(line));
}

bool Walk(int row, int col)
{
    if (row < 0 || row >= 4 || col < 0 || col >= 4 || maze[row][col] == '#' || visited[row, col])
    {
        return false;
    }

    if (maze[row][col] == 'E')
    {
        return true;
    }

    visited[row, col] = true;
    char before = maze[row][col];
    maze[row][col] = before == 'S' ? 'S' : '*';

    if (Walk(row, col + 1) || Walk(row + 1, col) || Walk(row, col - 1) || Walk(row - 1, col))
    {
        return true;
    }

    maze[row][col] = before;
    return false;
}`,
      output: `Path found
S**#
.#**
.##*
...E`,
    },
    {
      type: 'tip',
      text: {
        en: 'Draw the choices as a tree on paper for a tiny input. Each branch is one recursive call.',
        gu: 'નાના input માટે કાગળ પર પસંદગીઓનું tree દોરો. દરેક ડાળી એક recursive call છે.',
      },
    },
  ],
  questions: [],
};
