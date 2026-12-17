import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'dsa-strings',
  title: { en: 'Strings', gu: 'Strings' },
  summary: {
    en: 'Work with text as a list of characters and avoid the hidden cost of joining strings.',
    gu: 'Text ને characters ની યાદી તરીકે વાપરો અને strings જોડવાનો છૂપો ખર્ચ ટાળો.',
  },
  difficulty: 'Easy',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **string** is a series of characters. You can read them by index like an array. In C# a string is **immutable**: once made, it cannot be changed. Every "change" creates a new string.',
        gu: '**String** એટલે characters ની હાર. Array ની જેમ index થી તેમને વાંચી શકાય છે. C# માં string **immutable** છે: એક વાર બની પછી બદલાતી નથી. દરેક "ફેરફાર" નવી string બનાવે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Names, emails, messages, file paths and JSON are all text. Many interview problems are about strings because they test loops, indexes and counting together.',
        gu: 'નામ, email, message, file path અને JSON બધું text છે. ઘણા interview ના પ્રશ્નો strings પર હોય છે, કારણ કે તે loops, index અને ગણતરી ત્રણેય ચકાસે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A string is like a printed page. You can read any letter, but you cannot change one. To correct it you print a new page. A `StringBuilder` is like a slate: write, erase, and print only at the end.',
        gu: 'String છાપેલા કાગળ જેવી છે. કોઈ પણ અક્ષર વાંચી શકાય, પણ બદલી ન શકાય. સુધારવા માટે નવો કાગળ છાપવો પડે. `StringBuilder` સ્લેટ જેવું છે: લખો, ભૂંસો, અને છેલ્લે એક જ વાર છાપો.',
      },
    },
    { type: 'h', text: { en: 'How it works and what it costs', gu: 'કેવી રીતે કામ કરે છે અને ખર્ચ કેટલો' } },
    {
      type: 'table',
      head: [
        { en: 'Operation', gu: 'Operation' },
        { en: 'Time', gu: 'Time' },
      ],
      rows: [
        [{ en: '`s[i]` and `s.Length`', gu: '`s[i]` અને `s.Length`' }, { en: 'O(1)', gu: 'O(1)' }],
        [{ en: 'Compare two strings', gu: 'બે strings સરખાવવી' }, { en: 'O(n)', gu: 'O(n)' }],
        [{ en: '`Substring`, `+`, `Replace`', gu: '`Substring`, `+`, `Replace`' }, { en: 'O(n), makes a new string', gu: 'O(n), નવી string બને' }],
        [{ en: '`+=` inside a loop of n rounds', gu: 'n ચક્કરની loop માં `+=`' }, { en: 'O(n²)', gu: 'O(n²)' }],
        [{ en: '`StringBuilder.Append` n times', gu: 'n વાર `StringBuilder.Append`' }, { en: 'O(n) in total', gu: 'કુલ O(n)' }],
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Use `StringBuilder` when you build text in a loop. For two or three parts, `$"..."` is fine.', gu: 'Loop માં text બનાવતા હો ત્યારે `StringBuilder` વાપરો. બે-ત્રણ ભાગ માટે `$"..."` બરાબર છે.' },
        { en: 'Forgetting that `s.ToUpper()` returns a new string. The original `s` stays the same.', gu: 'ભૂલી જવું કે `s.ToUpper()` નવી string પાછી આપે છે. મૂળ `s` એવી જ રહે છે.' },
        { en: 'Ignoring letter case. Use `StringComparison.OrdinalIgnoreCase` when case should not matter.', gu: 'Capital-small અક્ષરનો ફરક ભૂલી જવો. ફરક ન ગણવો હોય તો `StringComparison.OrdinalIgnoreCase` વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Read characters', gu: 'ઉદાહરણ 1: Characters વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'Counting vowels looks at each character once: **O(n)** time, **O(1)** space.',
        gu: 'Vowels ગણવા દરેક character એક વાર જોવાય છે: **O(n)** time, **O(1)** space.',
      },
    },
    {
      type: 'code',
      code: `string word = "Ahmedabad";

Console.WriteLine($"Length: {word.Length}");
Console.WriteLine($"First: {word[0]}, Last: {word[word.Length - 1]}");

int vowels = 0;
foreach (char c in word.ToLower())
{
    if ("aeiou".Contains(c))
    {
        vowels++;
    }
}

Console.WriteLine($"Vowels: {vowels}");`,
      output: `Length: 9
First: A, Last: d
Vowels: 4`,
    },
    { type: 'h', text: { en: 'Example 2: Strings never change', gu: 'ઉદાહરણ 2: String કદી બદલાતી નથી' } },
    {
      type: 'p',
      text: {
        en: 'Methods hand back a new string. To edit letters, copy them into a `char[]`, which costs **O(n)** time and space.',
        gu: 'Methods નવી string પાછી આપે છે. અક્ષરો બદલવા હોય તો `char[]` માં copy કરો, જેમાં **O(n)** time અને space લાગે છે.',
      },
    },
    {
      type: 'code',
      code: `string city = "surat";

city.ToUpper();
Console.WriteLine(city);

string upper = city.ToUpper();
Console.WriteLine(upper);

char[] letters = city.ToCharArray();
letters[0] = 'S';
Console.WriteLine(new string(letters));
Console.WriteLine(city);`,
      output: `surat
SURAT
Surat
surat`,
    },
    { type: 'h', text: { en: 'Example 3: Build text with StringBuilder', gu: 'ઉદાહરણ 3: StringBuilder થી text બનાવો' } },
    {
      type: 'p',
      text: {
        en: '`StringBuilder` adds into one growing buffer, so the whole loop is **O(n)** instead of O(n²).',
        gu: '`StringBuilder` એક જ વધતા buffer માં ઉમેરે છે, એટલે આખી loop O(n²) ને બદલે **O(n)** થાય છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Text;

var builder = new StringBuilder();

for (int i = 1; i <= 5; i++)
{
    if (builder.Length > 0)
    {
        builder.Append('-');
    }

    builder.Append(i);
}

Console.WriteLine(builder.ToString());`,
      output: `1-2-3-4-5`,
    },
    { type: 'h', text: { en: 'Example 4: Reverse the word order', gu: 'ઉદાહરણ 4: શબ્દોનો ક્રમ ઊલટો કરો' } },
    {
      type: 'p',
      text: {
        en: 'Split the sentence, reverse the array and join it again. Extra spaces are removed. Time and space are both **O(n)**.',
        gu: 'વાક્યના ટુકડા કરો, array ઊલટું કરો અને ફરી જોડો. વધારાની spaces નીકળી જાય છે. Time અને space બંને **O(n)**.',
      },
    },
    {
      type: 'code',
      code: `string sentence = "  learning   C# is fun  ";

string[] words = sentence.Split(' ', StringSplitOptions.RemoveEmptyEntries);
Array.Reverse(words);

Console.WriteLine(words.Length);
Console.WriteLine(string.Join(" ", words));`,
      output: `4
fun is C# learning`,
    },
    { type: 'h', text: { en: 'Example 5: Are two words anagrams?', gu: 'ઉદાહરણ 5: બે શબ્દો anagram છે?' } },
    {
      type: 'p',
      text: {
        en: 'Anagrams use the same letters the same number of times. We add counts for the first word and subtract for the second. Time is **O(n)**, and space is **O(1)** because there are always 26 counters. This version expects only the letters a to z.',
        gu: 'Anagram માં એ જ અક્ષરો એટલી જ વાર હોય છે. પહેલા શબ્દ માટે ગણતરી વધારીએ અને બીજા માટે ઘટાડીએ. Time **O(n)** છે, અને હંમેશા 26 counters જ હોવાથી space **O(1)** છે. આ version માં ફક્ત a થી z અક્ષરો ચાલે છે.',
      },
    },
    {
      type: 'code',
      code: `Console.WriteLine(IsAnagram("listen", "silent"));
Console.WriteLine(IsAnagram("Triangle", "Integral"));
Console.WriteLine(IsAnagram("apple", "paper"));

bool IsAnagram(string first, string second)
{
    if (first.Length != second.Length)
    {
        return false;
    }

    int[] counts = new int[26];

    for (int i = 0; i < first.Length; i++)
    {
        counts[char.ToLower(first[i]) - 'a']++;
        counts[char.ToLower(second[i]) - 'a']--;
    }

    return counts.All(c => c == 0);
}`,
      output: `True
True
False`,
    },
    {
      type: 'tip',
      text: {
        en: 'A `char` is really a number, so `c - \'a\'` turns `a` to `z` into 0 to 25.',
        gu: '`char` ખરેખર એક નંબર છે, એટલે `c - \'a\'` થી `a` થી `z` ના 0 થી 25 બને છે.',
      },
    },
  ],
  questions: [],
};
