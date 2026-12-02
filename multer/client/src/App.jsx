import { useState } from "react"
import { api } from "./lib/axios";

export const App = () => {

    const [file, setFile] = useState(null);
    const [imageUrl, setImageUrl] = useState("");

    const handleUpload = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("image", file);
        const response = await api.post("/file/upload", formData);
        setImageUrl(`http://localhost:8080/file/${response.data.file}`);
    }

    return <div>
        <div>
            {
                (imageUrl || file) ?
                    <img width={500} src={imageUrl ? imageUrl : URL.createObjectURL(file)} alt="image" /> :
                <p>Image not uploaded</p>
            }
            {
                imageUrl ? <p>Display using URL: {imageUrl}</p> : file ? <p>Display using File: {file.name}</p> : null
            }
        </div>
        <form onSubmit={handleUpload}>
            <input type="file" accept="image/*" onChange={(event) => {
                setFile(event.target.files[0]);
            }} />
            <button type="submit">Upload</button>
        </form>
    </div>
}