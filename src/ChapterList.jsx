import { useState } from "react";
import { getChapter } from "./getChapter";
import { useParams } from "react-router";

const ChapterList = ({getChapterIdx}) =>{
    const [idx, setIdx] = useState(0);
    const { storyId, partIdx} = useParams();
const {text, totalChapters} = getChapter(storyId, partIdx, idx);
function chapterIdx (i){
setIdx(i)
getChapterIdx(i)
}

const chapterList = [];
  for (let i = 0; i < totalChapters; i++) { 
    chapterList.push(<button onClick={()=> chapterIdx(i)} key={i}>{i+1}</button>)

}
return(

    <div>
    
        {chapterList}
     
    </div>
)

}

export default ChapterList