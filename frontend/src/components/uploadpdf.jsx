import { uploadPDF } from "../Services/api";

function UploadPDF() {
  async function handleUpload() {
    const response = await uploadPDF();
    alert(response.message);
  }

  return (
    <div>
      <h2>Upload PDF</h2>
      <button onClick={handleUpload}>Upload</button>
    </div>
  );
}

export default UploadPDF;
