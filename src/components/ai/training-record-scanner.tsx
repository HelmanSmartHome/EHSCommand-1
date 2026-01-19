'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader, ScanLine, Upload } from 'lucide-react';
import {
  scanAndExtractTrainingRecords,
  type ScanAndExtractTrainingRecordsOutput,
} from '@/ai/flows/scan-and-extract-training-records';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../ui/card';
import { Label } from '../ui/label';
import { Progress } from '../ui/progress';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import Image from 'next/image';
import { toast } from '@/hooks/use-toast';

const toBase64 = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });

export function TrainingRecordScanner() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] =
    useState<ScanAndExtractTrainingRecordsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setResult(null);
      setError(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleScan = async () => {
    if (!file) return;
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const dataUri = await toBase64(file);
      const scanResult = await scanAndExtractTrainingRecords({
        photoDataUri: dataUri,
      });
      setResult(scanResult);
    } catch (err) {
      console.error('Error scanning record:', err);
      setError('Failed to scan the training record. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleSubmit = () => {
    toast({
      title: 'Training Record Submitted',
      description: 'The new training record has been saved.',
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Training Record Scanner</CardTitle>
        <CardDescription>
          Scan a training certificate via camera or upload.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="record-upload">Upload Certificate Image</Label>
          <div className="flex items-center gap-2">
            <Input
              id="record-upload"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="flex-grow"
            />
            <Button size="icon" onClick={() => document.getElementById('record-upload')?.click()} variant="outline">
              <Upload className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {preview && !result && (
          <div className="relative aspect-video w-full max-w-sm mx-auto overflow-hidden rounded-md border">
            <Image src={preview} alt="Certificate preview" fill style={{ objectFit: 'contain' }} />
          </div>
        )}

        <Button onClick={handleScan} disabled={isLoading || !file}>
          {isLoading ? (
            <Loader className="animate-spin" />
          ) : (
            <ScanLine />
          )}
          Scan Record
        </Button>
        
        {error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}

        {result && (
          <div>
            <Alert variant={result.confidenceScore > 0.7 ? "default" : "destructive"}>
              <AlertTitle>Extraction Complete</AlertTitle>
              <AlertDescription>Review the extracted information below.</AlertDescription>
            </Alert>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Employee Name</Label>
                <Input value={result.employeeName} readOnly />
              </div>
              <div className="space-y-2">
                <Label>Course Name</Label>
                <Input value={result.courseName} readOnly />
              </div>
              <div className="space-y-2">
                <Label>Completion Date</Label>
                <Input value={result.completionDate} readOnly />
              </div>
              <div className="space-y-2">
                <Label>Expiration Date</Label>
                <Input value={result.expirationDate} readOnly />
              </div>
            </div>
             <div className="mt-4 space-y-2">
                <Label>Confidence Score</Label>
                <div className="flex items-center gap-2">
                    <Progress value={result.confidenceScore * 100} className="w-full" />
                    <span className="text-sm font-medium">{Math.round(result.confidenceScore * 100)}%</span>
                </div>
            </div>
          </div>
        )}
      </CardContent>
      {result && (
        <CardFooter>
            <Button onClick={handleSubmit}>Submit Record</Button>
        </CardFooter>
      )}
    </Card>
  );
}
