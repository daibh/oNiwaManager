import { ConnectionEvent, DrawflowNode } from 'drawflow';

export interface IDrawflow {
  [key: string]: DrawflowNode
}

export type NodeEvent = 'nodeCreated' | 'nodeRemoved' | 'nodeSelected' | 'nodeUnselected' | 'nodeMoved' | 'connectionCreated' | 'connectionRemoved';

export interface INodeEventContext {
  type: NodeEvent;
  id?: number;
  node?: DrawflowNode;
  connection?: ConnectionEvent;
  nodeInput?: DrawflowNode;
  nodeOutput?: DrawflowNode;
}
