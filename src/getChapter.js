import stories from './stories.json';
import { useState, useEffect } from 'react';

// 1. Vite finds all .md files inside your stories folder
const allFiles = import.meta.glob('/src/assets/stories/**/*.md', {
  query: '?raw',
  import: 'default',
});

export const getChapter = (sIdx, pIdx, cIdx)=>{
const currentChapter = stories[sIdx].parts[pIdx].chapters[cIdx];
console.log(stories[sIdx].story)
const [text, setText] = useState('');

useEffect(() => {
    const loadMd = allFiles[currentChapter.chapter];
    console.log(currentChapter.chapter)
    if (loadMd) {
      loadMd().then((content) => setText(content));
    }
  }, [currentChapter.file]);

return text
}