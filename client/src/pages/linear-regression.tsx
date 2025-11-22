import { useState } from "react";
import { ChevronLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Breadcrumb from "@/components/Breadcrumb";
import ProgressBar from "@/components/ProgressBar";
import SectionHeader from "@/components/SectionHeader";
import ContentCard from "@/components/ContentCard";
import HyperparameterTable from "@/components/HyperparameterTable";
import SliderControl from "@/components/SliderControl";
import GraphContainer from "@/components/GraphContainer";
import IterationControls from "@/components/IterationControls";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function LinearRegression() {
  const [learningRate, setLearningRate] = useState(0.05);
  const [iterations, setIterations] = useState(100);
  const [dataset, setDataset] = useState("sales-revenue");
  const [currentIteration, setCurrentIteration] = useState(100);
  const [modelBuilt, setModelBuilt] = useState(true);

  const handleBuildModel = () => {
    setModelBuilt(true);
    setCurrentIteration(iterations);
  };

  const handleResetModel = () => {
    setModelBuilt(false);
    setCurrentIteration(0);
  };

  const handleResetIteration = () => {
    setCurrentIteration(0);
  };

  const handlePrevious = () => {
    if (currentIteration > 0) {
      setCurrentIteration((prev) => Math.max(0, prev - Math.floor(iterations / 10)));
    }
  };

  const handleNext = () => {
    if (currentIteration < iterations) {
      setCurrentIteration((prev) => Math.min(iterations, prev + Math.floor(iterations / 10)));
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="space-y-4">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Learning Path", href: "/learning-path" },
              { label: "...", href: "#" },
              { label: "Content" },
            ]}
          />

          <h1 className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-4xl font-bold text-transparent md:text-5xl text-center" data-testid="heading-page-title">
            Introduction to Linear Regression
          </h1>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="w-full sm:flex-1">
              <ProgressBar current={2} total={5} />
            </div>
            <Button
              variant="outline"
              size="default"
              className="gap-2 w-full sm:w-auto"
              data-testid="button-previous-module"
            >
              <ChevronLeft className="h-4 w-4" data-testid="icon-chevron-left" />
              Previous
            </Button>
          </div>
        </div>

        <ContentCard testId="card-section-1">
          <div className="space-y-6">
            <SectionHeader number={1} title="What is Linear Regression?" />
            <div className="space-y-4 pl-12">
              <p className="text-base leading-relaxed text-foreground" data-testid="text-lr-description">
                Linear Regression is one of the most fundamental and widely used
                techniques in the field of machine learning and statistics. At its
                core, it's a method for modeling the relationship between a{" "}
                <span className="font-semibold text-primary">
                  dependent variable
                </span>{" "}
                (often denoted as Y) and one or more{" "}
                <span className="font-semibold text-primary">
                  independent variables
                </span>{" "}
                (X) by fitting a linear equation to the observed data.
              </p>

              <div className="rounded-lg border-l-4 border-primary bg-primary/5 p-4" data-testid="box-definition">
                <h3 className="mb-2 font-semibold text-primary" data-testid="heading-definition">Definition:</h3>
                <p className="text-sm leading-relaxed text-foreground" data-testid="text-definition">
                  Linear Regression is a{" "}
                  <span className="font-semibold text-primary">
                    supervised learning
                  </span>{" "}
                  algorithm that predicts a continuous output value based on one or
                  more input{" "}
                  <span className="font-semibold text-primary">features</span>,
                  assuming a linear relationship between the inputs and the output.
                </p>
              </div>
            </div>
          </div>
        </ContentCard>

        <ContentCard testId="card-section-3">
          <div className="space-y-6">
            <SectionHeader number={3} title="Intuition behind LR" />
            <div className="space-y-4 pl-12">
              <p className="text-base leading-relaxed text-foreground" data-testid="text-intuition-intro">
                Imagine you're trying to understand the relationship between study
                hours and exam scores. Intuitively, you might expect that more study
                hours lead to higher scores. Linear Regression formalizes this
                intuition by finding the straight line that best represents this
                relationship.
              </p>

              <GraphContainer title="Relationship Between Study Hours and Exam Scores" />

              <p className="text-sm text-muted-foreground" data-testid="text-graph-explanation">
                In the graph above, each point represents a student's study hours
                (x-axis) and their exam score (y-axis). The straight line is the
                "best fit" line that minimizes the distance between itself and all
                the data points.
              </p>
            </div>
          </div>
        </ContentCard>

        <ContentCard testId="card-section-7">
          <div className="space-y-6">
            <SectionHeader number={7} title="Visual Representation" />
            <div className="space-y-6 pl-12">
              <p className="text-base leading-relaxed text-foreground" data-testid="text-visual-intro">
                Let's explore how changing the intercept and slope affects our
                regression line:
              </p>

              <GraphContainer title="Adjust the Intercept and Slope to Fit the Data" />
            </div>
          </div>
        </ContentCard>

        <ContentCard testId="card-section-9">
          <div className="space-y-6">
            <SectionHeader number={9} title="Choose the Hyperparameters" />
            <div className="space-y-6 pl-12">
              <p className="text-base leading-relaxed text-foreground" data-testid="text-hyperparameters-intro">
                Experiment with different hyperparameter combinations to see how they
                affect model training:
              </p>

              <HyperparameterTable />

              <div className="rounded-lg bg-muted/30 p-4" data-testid="box-tip">
                <p className="text-sm text-muted-foreground" data-testid="text-tip">
                  <span className="font-semibold text-foreground">Tip:</span> If the
                  cost function plot oscillates or increases, try reducing the
                  learning rate.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-3 md:gap-4">
                <div className="space-y-3">
                  <label className="text-sm font-medium text-foreground" data-testid="label-dataset">
                    Dataset for Model:
                  </label>
                  <Select value={dataset} onValueChange={setDataset}>
                    <SelectTrigger data-testid="select-dataset-trigger">
                      <SelectValue data-testid="select-dataset-value" />
                    </SelectTrigger>
                    <SelectContent data-testid="select-dataset-content">
                      <SelectItem value="sales-revenue" data-testid="select-option-sales-revenue">Sales Revenue</SelectItem>
                      <SelectItem value="salary-experience" data-testid="select-option-salary-experience">
                        Salary vs Experience
                      </SelectItem>
                      <SelectItem value="house-prices" data-testid="select-option-house-prices">House Prices</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <SliderControl
                  label="Learning Rate (α): 0.050"
                  value={learningRate}
                  min={0.001}
                  max={0.1}
                  step={0.001}
                  onChange={setLearningRate}
                  displayValue={learningRate.toFixed(3)}
                />

                <SliderControl
                  label="Iterations: 100"
                  value={iterations}
                  min={50}
                  max={500}
                  step={10}
                  onChange={setIterations}
                  displayValue={iterations.toString()}
                />
              </div>

              <div className="flex flex-wrap gap-4 justify-end">
                <Button
                  onClick={handleBuildModel}
                  variant="default"
                  size="default"
                  data-testid="button-build-model"
                >
                  Build Model
                </Button>
                <Button
                  onClick={handleResetModel}
                  variant="destructive"
                  size="default"
                  data-testid="button-reset-model"
                >
                  Reset
                </Button>
              </div>
            </div>
          </div>
        </ContentCard>

        {modelBuilt && (
          <ContentCard testId="card-section-4">
            <div className="space-y-6">
              <SectionHeader number={4} title="Model's Growth" />
              <div className="space-y-6 pl-12">
                <div className="rounded-lg bg-primary/10 p-4 text-center" data-testid="box-model-success">
                  <p className="text-sm font-medium text-foreground" data-testid="text-model-success">
                    Model built successfully. Use the controls to navigate through{" "}
                    {Math.floor(iterations / 10)} steps of training.
                  </p>
                </div>

                <IterationControls
                  currentIteration={currentIteration}
                  maxIterations={iterations}
                  onPrevious={handlePrevious}
                  onNext={handleNext}
                  onReset={handleResetIteration}
                  onIterationChange={setCurrentIteration}
                />

                <div className="grid gap-6 md:grid-cols-2">
                  <GraphContainer
                    title={`Linear Regression Model (Iteration ${currentIteration})`}
                    subtitle="Build a model to see results"
                  />
                  <GraphContainer
                    title={`Parameter (θ) vs Cost (Iteration ${currentIteration})`}
                    subtitle="Build a model to see results"
                  />
                </div>
              </div>
            </div>
          </ContentCard>
        )}
      </main>
    </div>
  );
}
