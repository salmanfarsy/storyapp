import { Link } from "react-router";

const PartList = ({onClose})=>{
    return (<div className="modal">  <Link to="/0/0/0">Part 1</Link>
   <Link to="/0/1/0">Part 2</Link>
   <Link to="/0/2/0">Part 3</Link>
    <button onClick={onClose}>Back</button>
   </div>
    
 
  )
}

export default PartList;