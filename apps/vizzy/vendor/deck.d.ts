type Options = Record<string, unknown>;
export class Deck {
  constructor(props: Options);
  setProps(props: Options): void;
}
export class WebMercatorViewport {
  constructor(props: Options);
  project(p: number[]): number[];
  unproject(p: number[]): number[];
}
export class LineLayer {
  constructor(props: Options);
}
export class ScatterplotLayer {
  constructor(props: Options);
}
export class GeoJsonLayer {
  constructor(props: Options);
}
