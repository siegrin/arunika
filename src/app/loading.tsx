import { LoaderCircle } from 'lucide-react';

export default function Loading() {
  return (
    <div className="flex flex-1 justify-center items-center h-full">
      <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
    </div>
  );
}
