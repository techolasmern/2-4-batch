const handleFile = async (request, response) => {
    try {
        const file = request.file;
        console.log(file)
        return response.status(200).send({ message: "File uploaded successfully", file: file.filename });
    } catch (error) {
        return response.status(500).send({ message: error.message });
    }
}

export default { handleFile };