import ReactMarkdown from 'react-markdown';
import {getChapter} from './getChapter';


const Reader = () =>{
    const text = getChapter(0, 0, 5);
    return(
        
    <div style={{ maxWidth: '700px', margin: '40px auto', padding: '0 20px', lineHeight: '1.7' }}>
      <ReactMarkdown>{text}</ReactMarkdown>
    </div>

    )
}
export default Reader;