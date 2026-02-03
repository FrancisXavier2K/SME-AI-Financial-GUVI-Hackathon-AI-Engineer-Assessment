import { useState, useCallback } from 'react';
import { Upload, File, X, Check, Loader2 } from 'lucide-react';
import type { UploadedDocument } from '@/types';

interface FileUploadProps {
  onUploadComplete?: (files: UploadedDocument[]) => void;
}

export default function FileUpload({ onUploadComplete }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploads, setUploads] = useState<UploadedDocument[]>([]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    processFiles(files);
  }, []);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files ? Array.from(e.target.files) : [];
    processFiles(files);
  }, []);

  const processFiles = (files: File[]) => {
    const newUploads: UploadedDocument[] = files.map((file) => ({
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      type: file.name.endsWith('.csv') ? 'csv' : file.name.endsWith('.xlsx') ? 'xlsx' : 'pdf',
      size: file.size,
      uploadDate: new Date(),
      status: 'processing',
    }));

    setUploads((prev) => [...prev, ...newUploads]);

    // Simulate processing
    newUploads.forEach((upload, index) => {
      setTimeout(() => {
        setUploads((prev) =>
          prev.map((u) =>
            u.id === upload.id ? { ...u, status: 'completed' } : u
          )
        );
      }, 2000 + index * 500);
    });

    if (onUploadComplete) {
      onUploadComplete(newUploads);
    }
  };

  const removeFile = (id: string) => {
    setUploads((prev) => prev.filter((u) => u.id !== id));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className="space-y-4">
      {/* Drop Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 ${
          isDragging
            ? 'border-gold bg-gold/10'
            : 'border-white/20 bg-dark-gray/50 hover:border-white/40'
        }`}
      >
        <input
          type="file"
          multiple
          accept=".csv,.xlsx,.pdf"
          onChange={handleFileSelect}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        
        <div className="space-y-3">
          <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center transition-colors ${
            isDragging ? 'bg-gold/20' : 'bg-white/5'
          }`}>
            <Upload className={`w-8 h-8 ${isDragging ? 'text-gold' : 'text-white/40'}`} />
          </div>
          
          <div>
            <p className="text-white font-medium">
              {isDragging ? 'Drop files here' : 'Drag & drop files here'}
            </p>
            <p className="text-white/50 text-sm mt-1">
              or click to browse
            </p>
          </div>
          
          <div className="flex justify-center gap-2 text-xs text-white/40">
            <span className="px-2 py-1 rounded bg-white/5">CSV</span>
            <span className="px-2 py-1 rounded bg-white/5">XLSX</span>
            <span className="px-2 py-1 rounded bg-white/5">PDF</span>
          </div>
        </div>
      </div>

      {/* File List */}
      {uploads.length > 0 && (
        <div className="space-y-2">
          {uploads.map((upload) => (
            <div
              key={upload.id}
              className="flex items-center gap-3 p-3 rounded-lg bg-dark-gray border border-white/10"
            >
              <div className="w-10 h-10 rounded-lg bg-teal-dark/30 flex items-center justify-center">
                <File className="w-5 h-5 text-teal-medium" />
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white truncate">{upload.name}</p>
                <p className="text-xs text-white/50">
                  {formatFileSize(upload.size)} • {upload.type.toUpperCase()}
                </p>
              </div>
              
              <div className="flex items-center gap-2">
                {upload.status === 'processing' ? (
                  <Loader2 className="w-5 h-5 text-gold animate-spin" />
                ) : upload.status === 'completed' ? (
                  <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
                    <Check className="w-4 h-4 text-green-400" />
                  </div>
                ) : null}
                
                <button
                  onClick={() => removeFile(upload.id)}
                  className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
