/* eslint-disable @typescript-eslint/no-explicit-any */
declare module "matter-js" {
  export type Body = any;
  export type Constraint = any;
  export type Engine = any;
  const content: any;
  export default content;
  export = content;
}

declare namespace Matter {
  type Body = any;
  type Constraint = any;
  type Engine = any;
}

declare module "maplibre-gl" {
  export class Map {
    constructor(...args: any[]);
    [key: string]: any;
  }
  export type StyleSpecification = any;
  export const Marker: any;
  export const setWorkerUrl: any;
  const content: any;
  export default content;
}
