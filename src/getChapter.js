import stories from './stories.json';
import { useState, useEffect } from 'react';

// 1. Vite finds all .md files inside your stories folder
const allFiles = import.meta.glob('/src/assets/stories/**/*.md', {
  query: '?raw',
  import: 'default',
});

export const getChapter = (sIdx, pIdx, cIdx)=>{
const currentChapter = stories[sIdx].parts[pIdx].chapters[cIdx];
console.log(stories[sIdx].parts[pIdx].chapters.length)
const totalChapters = stories[sIdx].parts[pIdx].chapters.length;
const storyTitle = stories[sIdx].story ;
const partId = stories[sIdx].parts[pIdx].id;
const partTitle = stories[sIdx].parts[pIdx].title;
const partSubtitle = stories[sIdx].parts[pIdx].subtitle;
const partEpigraph = stories[sIdx].parts[pIdx].epigraph;
const chapterId = stories[sIdx].parts[pIdx].chapters[cIdx].id;
const [text, setText] = useState('');

useEffect(() => {
    const loadMd = allFiles[currentChapter.chapter];
    console.log(currentChapter.chapter)
    if (loadMd) {
      loadMd().then((content) => setText(content));
    }
  }, [currentChapter?.chapter]);

return {text ,storyTitle , partId, partTitle, partSubtitle, partEpigraph, chapterId,totalChapters }
}