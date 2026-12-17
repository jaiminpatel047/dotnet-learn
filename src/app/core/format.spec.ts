import { escapeHtml, highlight, richText } from './format';

describe('escapeHtml', () => {
  it('escapes angle brackets and ampersands', () => {
    expect(escapeHtml('<b>a & b</b>')).toBe('&lt;b&gt;a &amp; b&lt;/b&gt;');
  });
});

describe('richText', () => {
  it('turns backticks into code and double stars into strong', () => {
    expect(richText('Use `var` and **bold**')).toBe('Use <code>var</code> and <strong>bold</strong>');
  });

  it('makes text bold around code, and leaves stars inside code alone', () => {
    expect(richText('**No `.env` files**')).toBe('<strong>No <code>.env</code> files</strong>');
    expect(richText('Ignore `**/bin`')).toBe('Ignore <code>**/bin</code>');
  });

  it('never lets raw html through', () => {
    const html = richText('<script>alert(1)</script> `<img onerror=x>`');

    expect(html).not.toContain('<script>');
    expect(html).not.toContain('<img');
    expect(html).toContain('&lt;script&gt;');
  });
});

describe('highlight', () => {
  it('escapes code and marks a C# keyword', () => {
    const html = highlight('var x = "<a>";', 'csharp');

    expect(html).toContain('var');
    expect(html).toContain('&lt;a&gt;');
    expect(html).not.toContain('<a>');
  });

  it('returns text for every supported language without throwing', () => {
    for (const language of ['csharp', 'sql', 'typescript', 'docker', 'redis', 'shell', 'claude'] as const) {
      expect(() => highlight('SELECT 1; // note', language)).not.toThrow();
    }
  });
});
