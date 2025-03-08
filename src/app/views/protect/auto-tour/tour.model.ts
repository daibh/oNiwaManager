// Define the base Stage model
export interface Stage {
  name: string;
  type: string;
}

// Define the specific Stage types extending the base Stage model
export interface Navigate extends Stage {
  endpoint: string;
}

export interface Jump extends Stage {
  stageName: string;
  when: string;
}

export interface Wait extends Stage {
  selector: string;
  timeOnSeconds: number;
}

export interface Touch extends Stage {
  selector: string;
  repeatOn: string;
  timeOnSeconds: number;
}

export interface Focus extends Stage {
  selector: string;
}

export interface Input extends Stage {
  selector: string;
  text: string;
}

export interface Scroll extends Stage {
  selector: string;
}

export interface Extract extends Stage {
  selector: string;
  to: string;
  as: 'String' | 'Int' | 'Float' | 'Double' | 'Boolean' | 'DateTime';
  category: 'Value' | 'Element';
}

export interface MakeText {
  value: string;
}

export interface MakeVariable {
  name: string;
}

export interface MakeExpression {
  leftOperand: string;
  operator: 'Add' | 'Subtract' | 'Multiply' | 'Divide' | 'Mod';
  rightOperand: string;
}

export interface Make extends Stage {
  data: MakeText | MakeVariable | MakeExpression;
  to: string;
  as: 'String' | 'Int' | 'Float' | 'Double' | 'Boolean' | 'DateTime';
}

export interface Notify extends Stage {
  from: string;
  target: string;
  message: string;
}

export interface Invoke extends Stage {
  method: 'HttpGet' | 'HttpPost' | 'HttpPut' | 'HttpPatch' | 'HttpDelete';
  data: string;
  options: string;
}

// Define the Tour model with the stages
export interface Tour {
  id: string; // Assuming you are using an id in the backend
  name: string;
  stages: Stage[]; // Array of stages, could be any of the Stage types
}