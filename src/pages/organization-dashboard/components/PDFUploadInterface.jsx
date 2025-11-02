import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import Button from 'components/ui/Button';
import Icon from 'components/AppIcon';

const PDFUploadInterface = () => {
  const [uploadQueue, setUploadQueue] = useState([]);
  const [, setIsUploading] = useState(false);

  const onDrop = useCallback((acceptedFiles) => {
    const newFiles = acceptedFiles?.map(file => ({
      id: Date.now() + Math.random(),
      file,
      name: file?.name,
      size: file?.size,
      progress: 0,
      status: 'pending'
    }));
    
    setUploadQueue(prev => [...prev, ...newFiles]);
    simulateUpload(newFiles);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf']
    },
    multiple: true
  });

  const simulateUpload = (files) => {
    setIsUploading(true);
    files?.forEach((file, index) => {
      setTimeout(() => {
        const interval = setInterval(() => {
          setUploadQueue(prev => prev?.map(item => {
            if (item?.id === file?.id) {
              const newProgress = Math.min(item?.progress + 10, 100);
              return {
                ...item,
                progress: newProgress,
                status: newProgress === 100 ? 'completed' : 'uploading'
              };
            }
            return item;
          }));
        }, 200);

        setTimeout(() => {
          clearInterval(interval);
          if (index === files?.length - 1) {
            setIsUploading(false);
          }
        }, 2000);
      }, index * 500);
    });
  };

  const removeFile = (fileId) => {
    setUploadQueue(prev => prev?.filter(item => item?.id !== fileId));
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i))?.toFixed(2)) + ' ' + sizes?.[i];
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Upload Exam PDFs</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Drag and drop PDF files or click to browse
          </p>
        </div>
        <Button variant="outline" iconName="Settings" iconPosition="left">
          Upload Settings
        </Button>
      </div>
      {/* Upload Area */}
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
          isDragActive 
            ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50 hover:bg-muted/50'
        }`}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center space-y-4">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
            <Icon name="Upload" size={32} className="text-primary" />
          </div>
          <div>
            <p className="text-lg font-medium text-foreground">
              {isDragActive ? 'Drop PDFs here' : 'Upload Exam PDFs'}
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Support for PDF files up to 50MB each
            </p>
          </div>
          <Button variant="outline" iconName="FolderOpen" iconPosition="left">
            Browse Files
          </Button>
        </div>
      </div>
      {/* Upload Queue */}
      {uploadQueue?.length > 0 && (
        <div className="mt-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-foreground">Upload Queue</h3>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setUploadQueue([])}
              iconName="Trash2"
            >
              Clear All
            </Button>
          </div>
          
          <div className="space-y-3">
            {uploadQueue?.map((item) => (
              <div key={item?.id} className="flex items-center space-x-4 p-4 bg-muted/30 rounded-lg">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                    <Icon name="FileText" size={20} className="text-red-600" />
                  </div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {item?.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {formatFileSize(item?.size)}
                  </p>
                  
                  {item?.status === 'uploading' && (
                    <div className="mt-2">
                      <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                        <span>Uploading...</span>
                        <span>{item?.progress}%</span>
                      </div>
                      <div className="w-full bg-border rounded-full h-1.5">
                        <div 
                          className="bg-primary h-1.5 rounded-full transition-all duration-300"
                          style={{ width: `${item?.progress}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="flex items-center space-x-2">
                  {item?.status === 'completed' && (
                    <div className="flex items-center text-success">
                      <Icon name="CheckCircle" size={16} />
                    </div>
                  )}
                  {item?.status === 'uploading' && (
                    <div className="animate-spin">
                      <Icon name="Loader2" size={16} className="text-primary" />
                    </div>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeFile(item?.id)}
                    iconName="X"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Batch Processing Options */}
      <div className="mt-6 p-4 bg-muted/30 rounded-lg">
        <h4 className="text-sm font-medium text-foreground mb-3">Batch Processing Options</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center space-x-2">
            <Icon name="Users" size={16} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Auto-assign teachers</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Clock" size={16} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Priority processing</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Bell" size={16} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Completion notifications</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PDFUploadInterface;