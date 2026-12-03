import multer from "multer";

const storage = multer.diskStorage({
    destination: (_request, _file, callback) => {
        callback(null, "uploads");
    },
    filename: (_request, file, callback) => {
        const [_, extension] = file.mimetype.split("/")
        const newFileName = `${crypto.randomUUID()}.${extension}`
        callback(null, newFileName);
    }
});

export const upload = multer({ storage });