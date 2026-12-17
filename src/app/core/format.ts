import { CodeLanguage } from '../content/catalog';

const keywords = new Set(
  (
    'abstract add and as async await base bool break byte case catch char checked class const continue decimal default ' +
    'delegate do double else enum event explicit extern false finally fixed float for foreach from get global goto group ' +
    'if implicit in init int interface internal is join let lock long nameof namespace new not null object operator or ' +
    'orderby out override params partial private protected public readonly record ref remove required return sbyte sealed ' +
    'select set short sizeof stackalloc static string struct switch this throw true try typeof uint ulong unchecked ' +
    'unsafe ushort using value var virtual void volatile when where while with yield'
  ).split(' '),
);

const typescriptKeywords = new Set(
  (
    'abstract any as async await boolean break case catch class const constructor continue declare default do else enum export ' +
    'extends false finally for from function get if implements import in inject instanceof interface keyof let new null number ' +
    'of private protected public readonly return set static string super switch this throw true try type typeof undefined ' +
    'unknown var void while yield delete satisfies infer never is'
  ).split(' '),
);

const typescriptTokens = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->)|('(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`)|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_]\w*\b)/g;

const dockerKeywords = new Set(
  'FROM RUN CMD COPY ADD WORKDIR EXPOSE ENV ARG ENTRYPOINT VOLUME USER LABEL HEALTHCHECK SHELL AS docker compose services image build ports volumes networks environment depends_on'.split(
    ' ',
  ),
);

const shellKeywords = new Set(
  (
    'ls cd pwd cp mv rm mkdir touch cat less head tail chmod chown chgrp useradd usermod groupadd groups id sudo grep find ps top ' +
    'kill pkill apt dnf export echo printenv env source if then else elif fi for while do done case esac function exit read ' +
    'crontab ssh scp curl ping netstat ss systemctl journalctl ip dig nslookup traceroute df du git aws GET POST PUT PATCH DELETE HTTP'
  ).split(' '),
);

const redisKeywords = new Set(
  (
    'SET GET DEL EXISTS TYPE EXPIRE TTL PERSIST SCAN KEYS INCR INCRBY DECR DECRBY MSET MGET APPEND STRLEN NX XX EX PX LPUSH RPUSH ' +
    'LPOP RPOP LRANGE LLEN LTRIM BLPOP BRPOP LMOVE HSET HGET HGETALL HMGET HDEL HINCRBY HEXPIRE HTTL FIELDS SADD SREM SMEMBERS ' +
    'SISMEMBER SCARD SINTER SUNION SDIFF ZADD ZRANGE ZSCORE ZRANK ZREVRANK ZINCRBY ZREM ZCARD REV WITHSCORES BYSCORE LIMIT JSON FT ' +
    'CREATE SEARCH PUBLISH SUBSCRIBE XADD XREAD XRANGE XGROUP XREADGROUP XACK MULTI EXEC DISCARD WATCH EVAL EVALSHA FUNCTION ' +
    'FCALL SAVE BGSAVE BGREWRITEAOF CONFIG INFO SLOWLOG MEMORY ACL SETUSER AUTH PING SELECT FLUSHDB CLUSTER REPLICAOF'
  ).split(' '),
);

const scriptTokens = /(#[^\n]*|(?<=^|\s)\/\/[^\n]*)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_]\w*\b)/gm;

const looksLikeCsharp = /^\s*(using [\w.]+;|var \w+|public |await )/m;

const sqlKeywords = new Set(
  (
    'add all alter and any apply as asc authorization backup begin between bit break by cascade case cast catch check close ' +
    'clustered coalesce column commit constraint continue convert count create cross current cursor database date datetime2 ' +
    'deallocate decimal declare default delete deny desc distinct drop else end exec execute exists fetch for foreign from ' +
    'full function go grant group having identity if in include index inner insert instead int intersect into is isnull join ' +
    'key left like log matched max merge min next nocount nonclustered not null nvarchar of off offset on open or order out ' +
    'outer output over partition pivot primary print proc procedure references restore return returns revoke right role ' +
    'rollback rollup row rows schema select set some sum table then throw to top tran transaction trigger truncate try ' +
    'union unique unpivot update use user values varchar view when where while with avg except'
  ).split(' '),
);

const sqlTokens = /(--[^\n]*|\/\*[\s\S]*?\*\/)|(\bN?'(?:''|[^'])*'|'(?:''|[^'])*')|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_]\w*\b)/g;

const tokens = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|([$@]*"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])')|(\b\d+(?:\.\d+)?[mMfFdDL]?\b)|(\b[A-Za-z_]\w*\b)/g;

export function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function richText(value: string): string {
  const codes: string[] = [];
  const text = value.replace(/`([^`]*)`/g, (_, code: string) => `\u0000${codes.push(code) - 1}\u0000`);

  return escapeHtml(text)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\u0000(\d+)\u0000/g, (_, index: string) => `<code>${escapeHtml(codes[Number(index)])}</code>`);
}

const grammars: Record<CodeLanguage, { pattern: RegExp; isKeyword: (word: string) => boolean }> = {
  csharp: { pattern: tokens, isKeyword: (word) => keywords.has(word) },
  sql: { pattern: sqlTokens, isKeyword: (word) => sqlKeywords.has(word.toLowerCase()) },
  typescript: { pattern: typescriptTokens, isKeyword: (word) => typescriptKeywords.has(word) },
  docker: { pattern: scriptTokens, isKeyword: (word) => dockerKeywords.has(word) },
  redis: { pattern: scriptTokens, isKeyword: (word) => redisKeywords.has(word) },
  shell: { pattern: scriptTokens, isKeyword: (word) => shellKeywords.has(word) },
  claude: { pattern: scriptTokens, isKeyword: (word) => word === 'claude' },
};

export function highlight(code: string, language: CodeLanguage): string {
  const scripted = language !== 'csharp' && language !== 'sql' && language !== 'typescript';
  const { pattern, isKeyword } = grammars[scripted && looksLikeCsharp.test(code) ? 'csharp' : language];
  let html = '';
  let last = 0;

  for (const match of code.matchAll(pattern)) {
    const [token, comment, text, number, word] = match;
    const kind = comment ? 'comment' : text ? 'string' : number ? 'number' : isKeyword(word) ? 'keyword' : '';

    html += escapeHtml(code.slice(last, match.index));
    html += kind ? `<span class="tok-${kind}">${escapeHtml(token)}</span>` : escapeHtml(token);
    last = match.index + token.length;
  }

  return html + escapeHtml(code.slice(last));
}
