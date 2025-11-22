import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { ChevronLeft, ChevronRight } from "lucide-react";

type IterationControlsProps = {
  currentIteration: number;
  maxIterations: number;
  onPrevious: () => void;
  onNext: () => void;
  onReset: () => void;
  onIterationChange: (iteration: number) => void;
};

export default function IterationControls({
  currentIteration,
  maxIterations,
  onPrevious,
  onNext,
  onReset,
  onIterationChange,
}: IterationControlsProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row items-center justify-center gap-4 flex-wrap">
        <Button
          onClick={onPrevious}
          disabled={currentIteration === 0}
          className="bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg w-full sm:w-auto px-6"
          data-testid="button-previous"
        >
          <ChevronLeft className="mr-2 h-4 w-4" />
          Previous
        </Button>
        
        <div className="flex items-center gap-4 flex-1 w-full lg:max-w-md">
          <Slider
            value={[currentIteration]}
            min={0}
            max={maxIterations}
            step={1}
            onValueChange={(values) => onIterationChange(values[0])}
            className="flex-1 [&_[role=slider]]:bg-gradient-to-r [&_[role=slider]]:from-purple-600 [&_[role=slider]]:to-pink-600 [&_[role=slider]]:border-0"
            data-testid="slider-iteration"
          />
        </div>

        <Button
          onClick={onNext}
          disabled={currentIteration === maxIterations}
          className="bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg w-full sm:w-auto px-6"
          data-testid="button-next"
        >
          Next
          <ChevronRight className="ml-2 h-4 w-4" />
        </Button>
        
        <span className="text-sm font-medium text-foreground text-center w-full sm:w-auto" data-testid="text-iteration-count">
          Iteration: {currentIteration}/{maxIterations}
        </span>

        <Button
          onClick={onReset}
          className="bg-gradient-to-r from-red-500 to-rose-600 text-white shadow-lg w-full sm:w-auto px-6"
          data-testid="button-reset-iteration"
        >
          Reset
        </Button>
      </div>
    </div>
  );
}
