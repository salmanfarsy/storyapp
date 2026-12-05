import { useState } from "react";
import { getChapter } from "./getChapter";

const ChapterList = ({getChapterIdx}) =>{
    const [idx, setIdx] = useState(0);
const {text, totalChapters} = getChapter(1, 0, idx);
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