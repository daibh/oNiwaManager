// Define the base Stage model
export interface Stage {
  name: string;
}

// Define the specific Stage types extending the base Stage model
export interface NavigateToStage extends Stage {
  endpoint: string;
}

export interface JumpToStage extends Stage {
  stageName: string;
}

export interface WaitForStage extends Stage {
  selector: string;
  waitTimeOnSeconds: number;
  onFailure: string;
}

export interface TouchToStage extends Stage {
  selector: string;
  repeatOn: string;
  delayTimeOnSeconds: number;
}

export interface FocusOnStage extends Stage {
  selector: string;
}

export interface InputOnStage extends Stage {
  selector: string;
  text: string;
}

export interface ScrollIntoStage extends Stage {
  selector: string;
}

// Define the Tour model with the stages
export interface Tour {
  id: string; // Assuming you are using an id in the backend
  name: string;
  stages: Stage[]; // Array of stages, could be any of the Stage types
}