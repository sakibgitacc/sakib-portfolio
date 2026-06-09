import { useState, useEffect } from 'react';

const CodeEditor = () => {
  const [displayedCode, setDisplayedCode] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  const codeLines = [
    '<<DOCTYPE html>',
    '<html>',
    '<head><title>Example</title>',
    '</head>',
    '<body>',
    '<h1><ahref="/">Header</a>',
    '</h1>',
    '<nav><ahref="one/">One</a><ahref="two/">Two</a>',
    '<ahref="three/">Three</a>',
    '</nav>',
  ];

  useEffect(() => {
    if (!isTyping) {
      const resetTimer = setTimeout(() => {
        setDisplayedCode([]);
        setCurrentLineIndex(0);
        setCurrentCharIndex(0);
        setIsTyping(true);
      }, 2000);
      return () => clearTimeout(resetTimer);
    }

    if (currentLineIndex >= codeLines.length) {
      setIsTyping(false);
      return;
    }

    const currentLine = codeLines[currentLineIndex];

    if (currentCharIndex < currentLine.length) {
      const timer = setTimeout(() => {
        setDisplayedCode((prev) => {
          const newCode = [...prev];
          if (newCode[currentLineIndex]) {
            newCode[currentLineIndex] = currentLine.slice(0, currentCharIndex + 1);
          } else {
            newCode.push(currentLine.slice(0, currentCharIndex + 1));
          }
          return newCode;
        });
        setCurrentCharIndex((prev) => prev + 1);
      }, 30);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        setCurrentLineIndex((prev) => prev + 1);
        setCurrentCharIndex(0);
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [currentLineIndex, currentCharIndex, isTyping]);

  const renderCodeWithSyntax = (line: string, isCurrentLine: boolean) => {
    const parts = line.split(/(<[^>]+>)/);

    return (
      <>
        {parts.map((part, i) => {
          if (part.startsWith('<') && part.endsWith('>')) {
            if (part.startsWith('</')) {
              return <span key={i} className="text-red-400">{part}</span>;
            }
            return <span key={i} className="text-yellow-400">{part}</span>;
          }
          if (part.includes('=')) {
            return part.split('=').map((segment, j) => (
              <span key={`${i}-${j}`}>
                {j === 0 ? <span className="text-cyan-300">{segment}=</span> : <span className="text-green-400">{segment}</span>}
              </span>
            ));
          }
          return <span key={i} className="text-gray-300">{part}</span>;
        })}
        {isCurrentLine && <span className="animate-blink text-cyan-400">|</span>}
      </>
    );
  };

  return (
    <div className="relative group">
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
      <div className="relative bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-sm rounded-xl p-6 border border-cyan-500/20 group-hover:border-cyan-400/40 transition-all duration-300 shadow-2xl">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>

        <div className="font-mono text-sm space-y-2 min-h-[240px]">
          {codeLines.map((line, index) => (
            <div key={index} className="flex items-start gap-4 group/line hover:bg-cyan-500/5 px-2 py-1 rounded transition-colors duration-200">
              <span className="text-gray-600 select-none w-6 text-right">{index + 1}</span>
              <span className={`transition-all duration-300 ${
                displayedCode[index] ? 'text-gray-300' : 'text-gray-800'
              }`}>
                {displayedCode[index] ? (
                  renderCodeWithSyntax(
                    displayedCode[index],
                    index === currentLineIndex && isTyping && currentCharIndex < line.length
                  )
                ) : (
                  <span className="opacity-0">placeholder</span>
                )}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CodeEditor;