type Projection = {
  (point: number[]): [number, number];
  scale(value: number): Projection;
  center(value: number[]): Projection;
  translate(value: number[]): Projection;
  clipExtent(value: number[][]): Projection;
};
export function geoMercator(): Projection;
export function geoPath(
  projection: Projection,
  context: CanvasRenderingContext2D,
): (geometry: unknown) => void;
