import axios from "axios";
import { useNavigate } from "react-router-dom";
const CreatePost=()=>{
    const navigate=useNavigate();
    const handleSubmit=async(e)=>{
        const formData= new FormData(e.target);
        axios.post("http://localhost:3000/create-image",formData).then(()=>{
            navigate('/feed');
        })
        e.preventDefault()
    }
    return (
        <section className="create-post-section">
            <h1>Create Post</h1>
            <form action="" onSubmit={handleSubmit}>
                <input type="file" name="image" accept="image/*" />
                <input type="text" name="caption"  placeholder="Enter Caption" required />
                <button type="submit">Submit</button>
            </form>
        </section>
    )
}
export default CreatePost;