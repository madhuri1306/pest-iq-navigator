
import React, { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Button } from '@/components/ui/button';
import { Upload, CheckCircle, AlertCircle, Image as ImageIcon } from 'lucide-react';

const UploadPage = () => {
  const { toast } = useToast();
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      handleFile(file);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      handleFile(file);
    }
  };

  const handleFile = (file: File) => {
    // Check if file is an image
    if (!file.type.startsWith('image/')) {
      toast({
        title: "Invalid file type",
        description: "Please upload an image file (JPEG, PNG, etc.)",
        variant: "destructive"
      });
      return;
    }
    
    // Create preview URL
    const reader = new FileReader();
    reader.onload = () => {
      setPreviewUrl(reader.result as string);
    };
    reader.readAsDataURL(file);
    
    setUploadedFile(file);
  };

  const handleUpload = async () => {
    if (!uploadedFile) return;
    
    setIsUploading(true);
    
    // Simulate upload delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Success simulation
    toast({
      title: "Upload successful!",
      description: "Your pest image has been uploaded and is being analyzed.",
      variant: "default"
    });
    
    setIsUploading(false);
    // In a real implementation, we would send the file to the server here
  };

  const handleReset = () => {
    setUploadedFile(null);
    setPreviewUrl(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-sky-50 to-white">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">Upload Pest Image</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Upload a clear photo of the insect pest affecting your crops. Our AI will identify it and provide targeted treatment recommendations.
            </p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-glass-card p-8 mb-12">
            {!uploadedFile ? (
              <div
                className={`border-2 border-dashed rounded-xl p-12 text-center transition-all duration-200 ${
                  isDragging ? 'border-primary bg-primary/5' : 'border-border'
                }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <div className="flex flex-col items-center justify-center space-y-4">
                  <div className="p-4 rounded-full bg-leaf-50 text-leaf-500">
                    <ImageIcon size={48} className="mx-auto" />
                  </div>
                  <h3 className="text-xl font-semibold">Drag and drop your image here</h3>
                  <p className="text-muted-foreground max-w-md">
                    For best results, upload a clear, well-lit photo showing the pest in detail
                  </p>
                  <div className="mt-4">
                    <Button variant="outline" size="lg" className="relative overflow-hidden">
                      <input
                        type="file"
                        className="absolute inset-0 cursor-pointer opacity-0"
                        onChange={handleFileInput}
                        accept="image/*"
                      />
                      <Upload className="mr-2" size={18} />
                      Browse Files
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Supported formats: JPG, PNG, GIF (Max size: 10MB)
                  </p>
                </div>
              </div>
            ) : (
              <div className="rounded-xl overflow-hidden">
                <div className="aspect-video bg-gray-100 relative overflow-hidden rounded-t-xl">
                  {previewUrl && (
                    <img
                      src={previewUrl}
                      alt="Preview"
                      className="w-full h-full object-contain"
                    />
                  )}
                </div>
                <div className="p-6 bg-gray-50 rounded-b-xl border-t">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center">
                      <div className="w-12 h-12 rounded-full bg-leaf-100 flex items-center justify-center mr-4">
                        <CheckCircle className="text-leaf-600" />
                      </div>
                      <div>
                        <h3 className="font-medium">{uploadedFile.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {(uploadedFile.size / (1024 * 1024)).toFixed(2)} MB
                        </p>
                      </div>
                    </div>
                    <div className="flex space-x-3">
                      <Button variant="outline" onClick={handleReset}>
                        Choose Another
                      </Button>
                      <Button onClick={handleUpload} disabled={isUploading}>
                        {isUploading ? (
                          <>
                            <span className="animate-pulse">Uploading...</span>
                          </>
                        ) : (
                          <>
                            <Upload className="mr-2" size={16} />
                            Upload & Identify
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          <div className="glass-card rounded-xl p-6 mb-10">
            <h2 className="text-xl font-semibold mb-4">Tips for Good Pest Images</h2>
            <ul className="space-y-3">
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-leaf-600 mr-3 mt-0.5 flex-shrink-0" />
                <span>Take close-up images that clearly show the pest's key features</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-leaf-600 mr-3 mt-0.5 flex-shrink-0" />
                <span>Ensure good lighting to highlight details and coloration</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-leaf-600 mr-3 mt-0.5 flex-shrink-0" />
                <span>Include something for scale if possible (coin, ruler, etc.)</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-leaf-600 mr-3 mt-0.5 flex-shrink-0" />
                <span>Take multiple shots from different angles for better identification</span>
              </li>
              <li className="flex items-start">
                <AlertCircle className="h-5 w-5 text-amber-600 mr-3 mt-0.5 flex-shrink-0" />
                <span>Avoid blurry or dark images as they reduce identification accuracy</span>
              </li>
            </ul>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default UploadPage;
