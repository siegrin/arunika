'use client';

import { useState, useRef, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { products } from '@/lib/products';
import { virtualTryOn } from '@/ai/flows/virtual-try-on';
import { Button } from '@/components/ui/button';
import { Loader2, Camera, Upload, Wand2, RefreshCw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';

export default function VirtualTryOnPage() {
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const productId = searchParams.get('product');
  const product = products.find(p => p.id === productId);

  const [userImage, setUserImage] = useState<string | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    async function getCameraPermission() {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setHasCameraPermission(false);
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setHasCameraPermission(true);
      } catch (err) {
        console.error('Error accessing camera:', err);
        setHasCameraPermission(false);
      }
    }
    getCameraPermission();

    return () => {
        if (videoRef.current && videoRef.current.srcObject) {
            (videoRef.current.srcObject as MediaStream).getTracks().forEach(track => track.stop());
        }
    }
  }, []);

  const captureImage = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
        const dataUri = canvas.toDataURL('image/jpeg');
        setUserImage(dataUri);
        if (videoRef.current && videoRef.current.srcObject) {
            (videoRef.current.srcObject as MediaStream).getTracks().forEach(track => track.stop());
        }
      }
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUri = e.target?.result as string;
        setUserImage(dataUri);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleVirtualTryOn = async () => {
    if (!userImage || !product) return;

    setIsLoading(true);
    setResultImage(null);

    try {
      const result = await virtualTryOn({
        userImage: userImage,
        productImage: product.image,
      });
      setResultImage(result.tryOnImage);
    } catch (error) {
      console.error('Virtual try-on failed:', error);
      toast({
        variant: 'destructive',
        title: 'AI Try-On Failed',
        description: 'Something went wrong. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (!product) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        Product not found.
      </div>
    );
  }

  const renderInitialState = () => (
    <>
      <div className="relative w-full aspect-[3/4] max-w-md bg-gray-200 rounded-lg overflow-hidden shadow-inner">
        {hasCameraPermission ? (
           <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
        ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
                <Camera size={48} className="text-gray-400 mb-4" />
                <h3 className="font-semibold text-lg text-gray-600">Enable your camera</h3>
                <p className="text-sm text-gray-500">Or upload a photo to start the virtual try-on.</p>
            </div>
        )}
      </div>

      {hasCameraPermission === false && (
        <Alert variant="destructive" className="mt-4 max-w-md">
            <Camera size={16} />
            <AlertTitle>Camera Access Denied</AlertTitle>
            <AlertDescription>
            Please allow camera access in your browser settings to use this feature.
            </AlertDescription>
        </Alert>
      )}

      <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full max-w-md">
        <Button onClick={captureImage} disabled={!hasCameraPermission} className="flex-1">
          <Camera className="mr-2" size={18} />
          Capture Photo
        </Button>
        <Button variant="outline" onClick={() => fileInputRef.current?.click()} className="flex-1">
          <Upload className="mr-2" size={18} />
          Upload Image
        </Button>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept="image/*"
        />
      </div>
    </>
  );

  const renderCapturedState = () => (
    <>
      <div className="relative w-full aspect-[3/4] max-w-md bg-gray-200 rounded-lg overflow-hidden shadow-inner">
        {userImage && <Image src={userImage} alt="User" layout="fill" objectFit="cover" />}
      </div>
      <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full max-w-md">
        <Button onClick={handleVirtualTryOn} disabled={isLoading} className="flex-1 bg-primary hover:bg-primary/90">
          <Wand2 className="mr-2" size={18} />
          Start AI Try-On
        </Button>
        <Button variant="outline" onClick={() => setUserImage(null)} disabled={isLoading}>
          <RefreshCw className="mr-2" size={18} />
          Retake
        </Button>
      </div>
    </>
  );

  const renderResultState = () => (
    <>
       <AnimatePresence mode="wait">
        <motion.div
            key={resultImage ? 'result' : 'loader'}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="relative w-full aspect-[3/4] max-w-md bg-gray-200 rounded-lg overflow-hidden shadow-inner flex items-center justify-center"
        >
            {isLoading ? (
                <div className="flex flex-col items-center text-primary">
                    <Loader2 className="h-12 w-12 animate-spin mb-4" />
                    <p className="font-semibold">Generating your look...</p>
                    <p className="text-xs text-muted-foreground">This might take a moment.</p>
                </div>
            ) : (
                resultImage && <Image src={resultImage} alt="Virtual Try-On Result" layout="fill" objectFit="cover" />
            )}
        </motion.div>
       </AnimatePresence>
      <div className="flex gap-4 mt-4 w-full max-w-md">
        <Button variant="outline" onClick={() => { setUserImage(null); setResultImage(null); }} className="flex-1">
          <RefreshCw className="mr-2" size={18} />
          Start Over
        </Button>
      </div>
    </>
  );


  return (
    <div className="pt-24 pb-12 px-4 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-serif text-foreground mb-2">Virtual Try-On</h1>
          <p className="text-muted-foreground">See how "{product.name}" looks on you.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <motion.div 
            layout 
            className="flex flex-col items-center justify-center p-4 bg-card rounded-xl border"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={userImage ? 'captured' : 'initial'}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="w-full flex flex-col items-center"
              >
                {!userImage ? renderInitialState() : (isLoading || resultImage) ? renderResultState() : renderCapturedState() }
              </motion.div>
            </AnimatePresence>
          </motion.div>
          
          <div className="row-start-1 lg:row-start-auto">
             <div className="sticky top-24">
                <div className="relative aspect-[3/4] max-w-md mx-auto bg-gray-200 rounded-lg overflow-hidden shadow-md">
                    <Image src={product.image} alt={product.name} layout="fill" objectFit="cover" />
                </div>
                <div className="mt-4 text-center max-w-md mx-auto">
                    <h2 className="text-2xl font-serif">{product.name}</h2>
                    <p className="text-muted-foreground">{product.type}</p>
                </div>
             </div>
          </div>
        </div>
      </div>
      <canvas ref={canvasRef} className="hidden"></canvas>
    </div>
  );
}
