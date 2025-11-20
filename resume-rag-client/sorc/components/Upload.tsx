import React, { useState } from 'react';
import { UploadCloud, FileText } from 'lucide-react';
import { uploadFiles } from '../api.js';

interface Props {
  onUploadSuccess: (id: string, data: any) => void;
}

const Upload: React.FC<Props> = ({ onUploadSuccess }) => {
  const [resume, setResume] = useState<File | null>(null);
  const [jd, setJd] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!resume || !jd) return alert("Please select both files");
    setLoading(true);
    try {
      const data = await uploadFiles(resume, jd);
      onUploadSuccess(data.resumeId, data.analysis);
    } catch (err) {
      console.error(err);
      alert("Upload failed! Make sure the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-xl mx-auto bg-white rounded-xl shadow-md space-y-6 mt-10">
      <h2 className="text-2xl font-bold text-gray-800 text-center">Resume Screening Tool</h2>
      
      <div className="space-y-4">
        {/* Resume Input */}
        <div className="border-2 border-dashed border-gray-300 p-6 rounded-lg text-center hover:bg-gray-50 transition">
          <FileText className="mx-auto h-10 w-10 text-blue-500" />
          <p className="mt-2 text-sm text-gray-600">Upload Resume (PDF/TXT)</p>
          <input type="file" onChange={(e) => setResume(e.target.files?.[0] || null)} className="mt-4 block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"/>
        </div>

        {/* JD Input */}
        <div className="border-2 border-dashed border-gray-300 p-6 rounded-lg text-center hover:bg-gray-50 transition">
          <FileText className="mx-auto h-10 w-10 text-green-500" />
          <p className="mt-2 text-sm text-gray-600">Upload Job Description (PDF/TXT)</p>
          <input type="file" onChange={(e) => setJd(e.target.files?.[0] || null)} className="mt-4 block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"/>
        </div>
      </div>

      <button 
        onClick={handleUpload} 
        disabled={loading}
        className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:bg-gray-400 flex justify-center items-center gap-2"
      >
        {loading ? "Analyzing..." : <><UploadCloud size={20}/> Start Analysis</>}
      </button>
    </div>
  );
};

export default Upload;