import ReactMarkdown from 'react-markdown';
import {getChapter} from './getChapter';
import { useState } from 'react';
import ChapterList from './ChapterList';



const Reader = () =>{
  const [ chapter, setChapter] = useState(0);
    const {text ,storyTitle , partId, partTitle, partSubtitle, partEpigraph, chapterId , totalChapters } = getChapter(0, 0, chapter);

    function nextChapter(){
      if(chapter+1<totalChapters){ setChapter(chapter + 1);}else{alert("reached End of the part")}
    
    
    }
    function prevChapter(){
        if(chapter>0){ setChapter(chapter - 1);}else{alert("its the first chapter")}
    }
    function resetChapter(){
      setChapter(0);
    }
    function getChapterIdx(i){
      setChapter(i)
    }
     console.log(chapterId);
    return(
 
    <div style={{ maxWidth: '700px', margin: '40px auto', padding: '0 20px', lineHeight: '1.7' }}>
      <h1>{storyTitle} {partId == 0 ? ` ` : `:Part - ${partId}`}</h1>
      <h2>{partTitle}</h2>
      <h3>{partSubtitle}</h3>
      <p>{partEpigraph}</p>
      <h4>Chapter - {chapterId}</h4>

      <ReactMarkdown>{text}</ReactMarkdown>
          <h4>Chapter - {chapterId}</h4>
            <button onClick={()=> prevChapter()}>Previous Chapter</button>
      <button onClick={()=> nextChapter()}>Next Chapter</button>
        <button onClick={()=> resetChapter()}>Go Back To First Chapter</button>
   <ChapterList
   getChapterIdx ={getChapterIdx}
   />
    </div>

    )
}
export default Reader;