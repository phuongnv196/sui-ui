import React from 'react';
import styles from './Code.module.css';

export interface CodeProps {
  children: React.ReactNode;
  block?: boolean;
  className?: string;
  language?: 'js' | 'javascript' | 'ts' | 'typescript' | 'css' | 'html' | 'csharp' | 'c#' | 'php' | 'python' | 'py' | string;
  format?: boolean;
  showLineNumbers?: boolean;
}

// Token types and their regex patterns for each language
const TOKEN_REGEX: Record<string, { regex: RegExp; className: string }[]> = {
  js: [
    { regex: /\/\*[\s\S]*?\*\/|\/\/.*/g, className: 'hl-comment' },
    { regex: /\b(const|let|var|function|return|if|else|for|while|do|break|continue|switch|case|default|import|from|export|class|extends|new|this|super|public|private|protected|static|async|await|try|catch|finally|throw|typeof|instanceof|in|of|null|undefined|true|false|void)\b/g, className: 'hl-keyword' },
    { regex: /\b(Array|Object|String|Number|Boolean|RegExp|Map|Set|Promise|Date|Math|JSON|Error)\b/g, className: 'hl-builtin' },
    { regex: /\b(console|window|document|global|process)\b/g, className: 'hl-global' },
    { regex: /\b([A-Z][A-Za-z_$][\w$]*)\b(?!\s*\()/g, className: 'hl-type' },
    { regex: /\b\d+(?:\.\d+)?(?:e[+-]?\d+)?\b|\b0x[\da-f]+\b|\b0b[01]+\b|\b0o[0-7]+\b/gi, className: 'hl-number' },
    { regex: /[+\-*/%=<>!&|^~?:]+/g, className: 'hl-operator' },
    { regex: /(`[\s\S]*?`|\$\{[\s\S]*?\}|'[^']*'|"[^"]*")/g, className: 'hl-string' },
  ],
  ts: [
    { regex: /\/\*[\s\S]*?\*\/|\/\/.*/g, className: 'hl-comment' },
    { regex: /\b(const|let|var|function|return|if|else|for|while|do|break|continue|switch|case|default|import|from|export|class|extends|new|this|super|public|private|protected|static|async|await|try|catch|finally|throw|typeof|instanceof|in|of|null|undefined|true|false|void|interface|type|enum|implements|readonly|abstract|declare|namespace|as|keyof|is|never|unknown|any|module)\b/g, className: 'hl-keyword' },
    { regex: /\b(Array|Object|String|Number|Boolean|RegExp|Map|Set|Promise|Date|Math|JSON|Error)\b/g, className: 'hl-builtin' },
    { regex: /\b(console|window|document|global|process)\b/g, className: 'hl-global' },
    { regex: /\b([A-Z][A-Za-z_$][\w$]*)\b(?!\s*\()/g, className: 'hl-type' },
    { regex: /\b\d+(?:\.\d+)?(?:e[+-]?\d+)?\b|\b0x[\da-f]+\b|\b0b[01]+\b|\b0o[0-7]+\b/gi, className: 'hl-number' },
    { regex: /[+\-*/%=<>!&|^~?:]+/g, className: 'hl-operator' },
    { regex: /(`[\s\S]*?`|\$\{[\s\S]*?\}|'[^']*'|"[^"]*")/g, className: 'hl-string' },
    { regex: /<[A-Za-z_$][\w$]*>|[A-Za-z_$][\w$]*<.*?>/g, className: 'hl-generic' },
  ],
  css: [
    { regex: /\/\*[\s\S]*?\*\//g, className: 'hl-comment' },
    { regex: /[.#][\w-]+/g, className: 'hl-selector' },
    { regex: /@[\w-]+/g, className: 'hl-keyword' },
    { regex: /\b(absolute|relative|fixed|static|block|inline|flex|grid|none|hidden|visible|auto|inherit|initial|unset|important)\b/g, className: 'hl-important' },
    { regex: /([\w-]+\s*:)/g, className: 'hl-property' },
    { regex: /#[a-f\d]{3,8}\b|\b\d+(?:\.\d+)?(?:px|em|rem|vh|vw|%|s|ms|deg|rad|turn)?\b/gi, className: 'hl-value' },
    { regex: /[+>~]|\s+(?=\{)/g, className: 'hl-operator' },
    { regex: /'[^']*'|"[^"]*"/g, className: 'hl-string' },
  ],
  html: [
    { regex: /<!--[\s\S]*?-->/g, className: 'hl-comment' },
    { regex: /<\/?([a-z][\w.-]*)/gi, className: 'hl-tag' },
    { regex: /\s([a-z][\w.-]*)(?:=|\s)/gi, className: 'hl-attr' },
    { regex: /'[^']*'|"[^"]*"/g, className: 'hl-string' },
    { regex: /&[a-z]+;|&#\d+;/gi, className: 'hl-entity' },
  ],
  python: [
    { regex: /#.*/g, className: 'hl-comment' },
    { regex: /\b(def|class|return|if|else|elif|for|while|break|continue|pass|raise|try|except|finally|with|as|import|from|lambda|yield|in|is|not|and|or|global|nonlocal|del|assert|async|await)\b/g, className: 'hl-keyword' },
    { regex: /\b(print|len|range|str|int|float|bool|list|dict|set|tuple|type|object|super|property|classmethod|staticmethod)\b/g, className: 'hl-builtin' },
    { regex: /\b(self|cls)\b/g, className: 'hl-self' },
    { regex: /\b([A-Z][A-Za-z_][\w]*)\b(?!\s*\()/g, className: 'hl-type' },
    { regex: /\b\d+(?:\.\d+)?(?:e[+-]?\d+)?\b/gi, className: 'hl-number' },
    { regex: /[+\-*/%=<>!&|^~?:]+/g, className: 'hl-operator' },
    { regex: /\b(True|False|None)\b/g, className: 'hl-constant' },
    { regex: /('''[\s\S]*?'''|"""[\s\S]*?"""|'[^']*'|"[^"]*")/g, className: 'hl-string' },
  ],
  csharp: [
    { regex: /\/\/.*|\/\*[\s\S]*?\*\//g, className: 'hl-comment' },
    { regex: /\b(abstract|as|base|bool|break|byte|case|catch|char|checked|class|const|continue|decimal|default|delegate|do|double|else|enum|event|explicit|extern|false|finally|fixed|float|for|foreach|goto|if|implicit|in|int|interface|internal|is|lock|long|namespace|new|null|object|operator|out|override|params|private|protected|public|readonly|ref|return|sbyte|sealed|short|sizeof|stackalloc|static|string|struct|switch|this|throw|true|try|typeof|uint|ulong|unchecked|unsafe|ushort|using|virtual|void|volatile|while|add|alias|ascending|async|await|by|descending|dynamic|equals|from|get|global|group|into|join|let|nameof|on|orderby|partial|remove|select|set|value|var|where|yield)\b/g, className: 'hl-keyword' },
    { regex: /\b(Console|String|Convert|Math|DateTime|TimeSpan|Guid|Uri|Exception|Array|List|Dictionary|HashSet|Queue|Stack)\b/g, className: 'hl-builtin' },
    { regex: /\b([A-Z][A-Za-z_][\w]*)\b(?!\s*\()/g, className: 'hl-type' },
    { regex: /\b\d+(?:\.\d+)?(?:f|d|m)?\b/g, className: 'hl-number' },
    { regex: /[+\-*/%=<>!&|^~?:]+/g, className: 'hl-operator' },
    { regex: /\b(true|false|null)\b/g, className: 'hl-constant' },
    { regex: /(@"[^"]*"|"[^"]*"|'.')/g, className: 'hl-string' },
  ],
};

function normalizeLang(lang: string): string {
  switch (lang.toLowerCase()) {
    case 'js':
    case 'javascript':
      return 'js';
    case 'ts':
    case 'typescript':
      return 'ts';
    case 'c#':
    case 'csharp':
      return 'csharp';
    case 'py':
    case 'python':
      return 'python';
    default:
      return lang.toLowerCase();
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function highlightCode(code: string, lang: string): string {
  const norm = normalizeLang(lang);
  const rules = TOKEN_REGEX[norm];
  if (!rules) return escapeHtml(code);

  // First escape the entire code
  let html = escapeHtml(code);
  
  // Create an array of tokens with their positions
  const tokens: Array<{
    start: number;
    end: number;
    text: string;
    className: string;
  }> = [];

  // Find all tokens
  for (const { regex, className } of rules) {
    // Create a new RegExp instance to avoid lastIndex issues
    const pattern = new RegExp(regex.source, regex.flags);
    let match: RegExpExecArray | null;
    
    while ((match = pattern.exec(code)) !== null) {
      tokens.push({
        start: match.index,
        end: match.index + match[0].length,
        text: match[0],
        className,
      });
    }
  }

  // Sort tokens from longest to shortest, then by position
  tokens.sort((a, b) => {
    const lenDiff = (b.end - b.start) - (a.end - a.start);
    return lenDiff !== 0 ? lenDiff : b.start - a.start;
  });

  // Filter out overlapping tokens (keep only the first/longest match)
  const filteredTokens = tokens.filter((token, i) => {
    return !tokens.slice(0, i).some(prev => 
      token.start >= prev.start && token.start < prev.end
    );
  });

  // Apply highlighting from end to start
  for (const token of filteredTokens.reverse()) {
    html =
      html.substring(0, token.start) +
      `<span class="${token.className}">${html.substring(token.start, token.end)}</span>` +
      html.substring(token.end);
  }

  return html;
}

function formatCode(code: string, lang: string): string {
  const lines = code.split('\n');
  const norm = normalizeLang(lang);
  let indent = 0;
  const indentSize = 2;
  const result: string[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    
    if (!trimmed) {
      result.push('');
      continue;
    }

    // Decrease indent for closing brackets/braces
    if (/^[}\])]/.test(trimmed)) {
      indent = Math.max(0, indent - 1);
    }

    // Add the line with current indentation
    result.push(''.padStart(indent * indentSize) + trimmed);

    // Update indentation based on language
    if (norm === 'python') {
      if (trimmed.endsWith(':')) {
        indent++;
      } else if (/^(elif |else:|except |finally:)/.test(trimmed)) {
        indent = Math.max(0, indent - 1);
      }
    } else if (norm === 'html' || norm === 'xml') {
      const opens = (trimmed.match(/<[^/][^>]*>/g) || []).length;
      const closes = (trimmed.match(/<\/[^>]+>/g) || []).length;
      const selfCloses = (trimmed.match(/<[^>]+\/>/g) || []).length;
      indent += opens - closes - selfCloses;
    } else if (norm === 'css') {
      if (trimmed.includes('{')) indent++;
      if (trimmed.includes('}')) indent = Math.max(0, indent - 1);
    } else {
      // Default for C-style languages
      const opens = (trimmed.match(/[{[(]/g) || []).length;
      const closes = (trimmed.match(/[}\])]/g) || []).length;
      indent += opens - closes;
    }

    indent = Math.max(0, indent);
  }

  return result.join('\n');
}

export const Code: React.FC<CodeProps> = ({
  children,
  block = false,
  className = '',
  language,
  format = false,
  showLineNumbers = false,
}) => {
  const langClass = language ? styles[`lang_${normalizeLang(language)}`] || '' : '';
  const content = typeof children === 'string' ? children : String(children);

  if (block && language) {
    const formatted = format ? formatCode(content, language) : content;
    const highlighted = highlightCode(formatted, language);
    const lines = highlighted.split('\n');

    return (
      <pre className={`${styles.pre} ${langClass} ${className}`.trim()}>
        <code
          className={`${styles.code} ${styles.block}`.trim()}
          data-lang={language}
        >
          {showLineNumbers && (
            <div className={styles.lineNumbers}>
              {lines.map((_, idx) => (
                <span key={idx} className={styles.lineNumber}>
                  {idx + 1}
                </span>
              ))}
            </div>
          )}
          <div
            className={styles.codeContent}
            dangerouslySetInnerHTML={{ __html: lines.join('\n') }}
          />
        </code>
      </pre>
    );
  }

  return (
    <code
      className={`${styles.code} ${block ? styles.block : ''} ${langClass} ${className}`.trim()}
      data-lang={language}
    >
      {children}
    </code>
  );
};


