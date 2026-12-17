// getPluralizedValue ...
// words ending with "y" transform into "ies"
export function getPluralizedValue(arrLength, wordStr) {
  if (arrLength <= 1) return wordStr;

  const lastChar = wordStr[wordStr.length - 1];
  if (lastChar === "y") {
    const newStr = wordStr.slice(0, -1);
    return `${newStr}ies`;
  } else {
    return `${wordStr}s`;
  }
}
