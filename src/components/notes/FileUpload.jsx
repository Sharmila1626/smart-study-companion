import React, { useState, useRef } from 'react';

const FileUpload = ({ onFileUpload }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileSelect = (file) => {
    if (!file) return;

    // Check if it's a text file
    if (!file.type.includes('text/') && !file.name.endsWith('.txt')) {
      setUploadStatus({ type: 'error', message: 'Please upload a .txt file' });
      return;
    }

    setUploadStatus({ type: 'loading', message: 'Reading file...' });

    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target.result;
      onFileUpload(content);
      setUploadStatus({ 
        type: 'success', 
        message: `Successfully loaded: ${file.name}`,
        fileName: file.name
      });
    };
    
    reader.onerror = () => {
      setUploadStatus({ type: 'error', message: 'Error reading file' });
    };
    
    reader.readAsText(file);
  };

  const handleFileInputChange = (event) => {
    const file = event.target.files[0];
    handleFileSelect(file);
    // Reset input to allow uploading same file again
    event.target.value = '';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleClear = () => {
    setUploadStatus(null);
  };

  return (
    <div className="form-group">
      <label>
        <i className="fas fa-file-upload"></i>
        Upload Text File
      </label>
      
      <div 
        className={`file-upload-area ${isDragging ? 'dragging' : ''} ${uploadStatus?.type === 'success' ? 'success' : ''}`}
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {uploadStatus?.type === 'loading' ? (
          <div className="upload-status loading">
            <i className="fas fa-spinner fa-spin"></i>
            <p>{uploadStatus.message}</p>
          </div>
        ) : uploadStatus?.type === 'success' ? (
          <div className="upload-status success">
            <i className="fas fa-check-circle"></i>
            <p>{uploadStatus.message}</p>
            <small>Click to upload a different file</small>
            <button 
              onClick={(e) => { e.stopPropagation(); handleClear(); }} 
              className="clear-btn"
            >
              <i className="fas fa-times"></i>
            </button>
          </div>
        ) : uploadStatus?.type === 'error' ? (
          <div className="upload-status error">
            <i className="fas fa-exclamation-circle"></i>
            <p>{uploadStatus.message}</p>
            <small>Click to try again</small>
          </div>
        ) : (
          <div className="upload-default">
            <i className="fas fa-cloud-upload-alt"></i>
            <p><strong>Drag & drop your .txt file here</strong></p>
            <p>or click to browse files</p>
            <small>Supports text files (.txt) with study materials, notes, or any content</small>
          </div>
        )}
        
        <input 
          type="file" 
          ref={fileInputRef}
          accept=".txt,text/plain" 
          onChange={handleFileInputChange}
          style={{ display: 'none' }}
        />
      </div>

      <div className="upload-features">
        <div className="feature-item">
          <i className="fas fa-check"></i>
          <span>Automatic text extraction</span>
        </div>
        <div className="feature-item">
          <i className="fas fa-check"></i>
          <span>Supports long documents</span>
        </div>
        <div className="feature-item">
          <i className="fas fa-check"></i>
          <span>Instant processing</span>
        </div>
      </div>
    </div>
  );
};

export default FileUpload;
