/// <reference types="emscripten" />

/**
 * Common QGIS API which exposes the {@link QgisModelConstructors} and methods that can be accessed from both the public {@link QgisApi} and the {@link InternalQgisApi}.
 */
export declare interface CommonQgisApi extends QgisModelConstructors {
  /**
   * Loads a QGIS project file.
   *
   * Loading runs in the Qt event loop, so that layers which fetch data over the network
   * while loading (e.g. WMS capabilities) can wait for it. Await the result before using
   * the project.
   *
   * @param filename - The path to the QGIS project file.
   * @returns A promise that resolves to true if the project was loaded successfully, false otherwise.
   */
  loadProject(filename: string): Promise<boolean>;

  /**
   * Drops all layers, layouts and variables from the current project,
   * leaving an empty project ready to be populated from JS — useful when
   * building a project dynamically with `QgsVectorLayer.createMemoryLayer`
   * and `addMapLayer`.
   */
  clearProject(): void;

  /**
   * Register a layer (typically created by
   * `QgsVectorLayer.createMemoryLayer`) with the current project. The
   * project takes ownership of the underlying QGIS layer — do NOT call
   * `addMapLayer` twice with the same wrapper.
   *
   * @returns true if the layer was added.
   */
  addMapLayer(layer: QgsVectorLayer): boolean;

  /**
   * Loads a QGIS Layer Definition (.qlr) file into the project.
   *
   * Like {@link CommonQgisApi.loadProject}, loading runs in the Qt event loop.
   *
   * @param path - Path to the .qlr file on the virtual filesystem.
   * @param targetGroup - Optional target group to load into. Defaults to the root group.
   * @returns A promise of the result, indicating success or failure with an error message.
   */
  loadLayerDefinition(
    path: string,
    targetGroup?: QgsLayerTreeGroup,
  ): Promise<LayerDefinitionResult>;

  /**
   * Returns the full extent of the loaded project.
   *
   * @returns The full extent of the loaded project.
   */
  fullExtent(layerIds?: string[]): QgsRectangle;

  /**
   * Returns the default view extent of the loaded project, the initial map extent
   * stored in the project file, transformed to the CRS of the project.
   *
   * @returns The default view extent, or `null` if the project has none.
   */
  defaultViewExtent(): QgsRectangle | null;

  /**
   * Returns the SRID of the loaded project.
   *
   * @returns The SRID of the loaded project.
   */
  srid(): string;

  /**
   * Transforms a rectangle from one SRID to another.
   *
   * @param rect - The rectangle to transform.
   * @param inputSrid - The SRID of the input rectangle.
   * @param outputSrid - The SRID of the output rectangle.
   * @returns The transformed rectangle.
   */
  transformRectangle(
    rect: QgsRectangle,
    inputSrid: string,
    outputSrid: string,
  ): QgsRectangle;

  /**
   * Gets the current map theme of the current project.
   *
   * @returns The name of the current map theme. An empty string if no map theme is set.
   */
  getMapTheme(): string;

  /**
   * Sets a map theme of the current project.
   *
   * @param
   * @returns true if the map theme was loaded successfully, false otherwise.
   */
  setMapTheme(mapTheme: string): boolean;

  /**
   * Returns the global expression variables.
   *
   * These are system-level variables such as `qgis_version`, `qgis_locale`,
   * `qgis_os_name`, `qgis_platform`, etc.
   *
   * @returns A record of variable names to their string values.
   */
  globalVariables(): Record<string, string>;

  /**
   * Returns the project expression variables.
   *
   * These are project-level variables such as `project_crs`, `project_title`,
   * `project_filename`, `layer_ids`, `project_area_units`, etc.
   * Only available after a project has been loaded.
   *
   * @returns A record of variable names to their string values.
   */
  projectVariables(): Record<string, string>;

  /**
   * Sets global expression variables.
   *
   * Custom variables that will be available in all expression contexts.
   * Note: This replaces all custom global variables.
   *
   * @param variables - A record of variable names to their string values.
   */
  setGlobalVariables(variables: Record<string, string>): void;

  /**
   * Sets project expression variables.
   *
   * Custom variables that will be available in the project's expression contexts.
   * Note: This replaces all custom project variables.
   *
   * @param variables - A record of variable names to their string values.
   */
  setProjectVariables(variables: Record<string, string>): void;

  /**
   * Returns the root of the project's layer tree.
   *
   * @returns The root layer tree node.
   */
  layerTreeRoot(): QgsLayerTreeGroup;

  /**
   * Renders the full project legend as a PNG image.
   *
   * Like {@link CommonQgisApi.loadProject}, rendering runs in the Qt event loop, so that
   * legend graphics of WMS layers (GetLegendGraphic) can be downloaded.
   *
   * @param dpi - The DPI for rendering the legend.
   * @param layerIds - Optional IDs of the layers to include. Defaults to the whole layer tree.
   * @returns A promise of a base64 data URL of the legend PNG, or an empty string if the legend is empty.
   */
  renderLegend(dpi: number, layerIds?: string[]): Promise<string>;

  /**
   * Identifies vector features intersecting a rectangle, walking visible
   * layers in top-down render order. Mirrors the core of QGIS's
   * `QgsMapToolIdentify::identifyVectorLayer` without the GUI dependency.
   *
   * The rect is interpreted in `rectSrid`; per-layer queries reproject it
   * into each layer's CRS. Returned feature geometries are in `rectSrid`.
   *
   * Uses `setFilterRect` plus exact geometry intersection
   * (`Qgis::FeatureRequestFlag::ExactIntersect`). When the data provider
   * supports a spatial index, the rectangle hint lets it skip a full-layer
   * scan; providers without an index will fall back to scanning.
   *
   * @param rect - The hit-box rectangle.
   * @param rectSrid - SRID of the rectangle (e.g. the map's project CRS).
   * @param mode - See {@link IdentifyMode}.
   */
  identify(
    rect: QgsRectangle,
    rectSrid: string,
    mode: IdentifyMode,
  ): IdentifyResult[];
}

/**
 * Emscripten file system
 *
 * {@link https://emscripten.org/docs/api_reference/Filesystem-API.html}
 */
export declare type EmscriptenFS = typeof FS;

/**
 * Extension of a EmscriptenModule that adds additional properties
 */
declare interface EmscriptenRuntimeModule extends EmscriptenModule {
  [x: string]: any;
}

/**
 * Mirrors `Qgis::FeatureRequestFlag`. Values are bit flags and can be
 * combined with `|` before passing to {@link QgsFeatureRequest.setFlags}.
 *
 * {@link https://api.qgis.org/api/classQgis.html}
 */
export declare enum FeatureRequestFlag {
  NoFlags = 0,
  NoGeometry = 1,
  SubsetOfAttributes = 2,
  ExactIntersect = 4,
  IgnoreStaticNodesDuringExpressionCompilation = 8,
  EmbeddedSymbols = 16,
}

/**
 * Common `QMetaType::Type` values for use with the {@link QgsField}
 * constructor. The numeric values are stable across Qt 6.x. See the full list
 * at {@link https://doc.qt.io/qt-6/qmetatype.html#Type-enum}.
 */
export declare enum FieldType {
  Bool = 1,
  Int = 2,
  LongLong = 4,
  Double = 6,
  String = 10,
  ByteArray = 12,
  Date = 14,
  Time = 15,
  DateTime = 16,
}

/**
 * Mirror of `Qgis::GeometryType` — the four families of geometry. Returned by
 * {@link QgsWkbTypes.geometryType}.
 */
export declare enum GeometryType {
  Point = 0,
  Line = 1,
  Polygon = 2,
  Unknown = 3,
  Null = 4,
}

/**
 * Subset of `QgsMapToolIdentify::IdentifyMode` that's meaningful in a
 * headless context. The GUI tool also has `ActiveLayer` and `LayerSelection`
 * modes; those are out of scope here.
 */
export declare enum IdentifyMode {
  /** Walk visible layers top-down, return after the first layer with hits. */
  TopDownStopAtFirst = 0,
  /** Walk all visible layers top-down, return every hit. */
  TopDownAll = 1,
}

/**
 * One vector layer's contribution to an identify result set.
 *
 * Slimmer than `QgsMapToolIdentify::IdentifyResult` — vector-only, no
 * derived attributes, no per-layer label. The full `QgsFeature` is in
 * `features` so callers can read attributes/geometry as usual.
 */
export declare interface IdentifyResult {
  layer: QgsMapLayer;
  features: QgsFeature[];
}

/**
 * The internal Qgis API which can be accessed from the QgisRuntimeModule
 *
 * This interface is not a stable API and may change at any time. Use the public {@link QgisApi} instead.
 */
export declare interface InternalQgisApi extends CommonQgisApi {
  renderImage(
    srid: string,
    extent: QgsRectangle,
    width: number,
    height: number,
    pixelRatio: number,
    callback: (tileData: Uint8Array) => void,
    layerIds?: string[],
  ): void;
  renderXYZTile(
    x: number,
    y: number,
    z: number,
    tileSize: number,
    pixelRatio: number,
    extentBuffer: number,
    callback: (tileData: Uint8Array) => void,
    layerIds?: string[],
  ): number;
  renderJob(
    srid: string,
    extent: QgsRectangle,
    width: number,
    height: number,
    pixelRatio: number,
    layerIds?: string[],
  ): InternalQgsMapRendererParallelJob;
  mapThemes(): any;
}

declare interface InternalQgsMapRendererParallelJob extends QgsMapRendererParallelJob {
  destroyed(callback: () => void): void;
}

export declare interface LayerDefinitionResult {
  success: boolean;
  errorMessage: string;
}

export declare enum LayerType {
  Vector = 0,
  Raster = 1,
  Plugin = 2,
  Mesh = 3,
  VectorTile = 4,
  Annotation = 5,
  PointCloud = 6,
  Group = 7,
  TiledScene = 8,
}

export declare enum NodeType {
  NodeGroup = 0,
  NodeLayer = 1,
}

/**
 * Load and initialize a new qgis-js runtime.
 *
 * @param config The {@link QgisRuntimeConfig} that will be taken into account during loading and initialization.
 * @returns A promise that resolves to a {@link QgisRuntime}.
 */
export declare function qgis(config?: QgisRuntimeConfig): Promise<QgisRuntime>;

/**
 * The version of qgis-js.
 */
export declare const QGIS_JS_VERSION: string;

/**
 * Interface representing the public QgisApi.
 */
export declare interface QgisApi extends CommonQgisApi, QgisApiAdapter {}

/**
 * The QgisApiAdapter provides convenience methods in addition to the CommonQgisApi.
 */
export declare interface QgisApiAdapter {
  /**
   * Renders an image of the loaded project.
   *
   * @param srid - The SRID of the image.
   * @param extent - The extent of the image.
   * @param width - The width of the image.
   * @param height - The height of the image.
   * @param pixelRatio - The optional pixel ratio of the image which defaults to 1.
   * @returns The rendered tile as an ImageData object.
   */
  renderImage(
    srid: string,
    extent: QgsRectangle,
    width: number,
    height: number,
    pixelRatio?: number,
    layerIds?: string[],
  ): Promise<ImageData>;

  /**
   * Renders a tile of the loaded project in the XYZ scheme (EPSG:3857).
   *
   * @param x - The x coordinate of the tile.
   * @param y - The y coordinate of the tile.
   * @param z - The z coordinate of the tile.
   * @param tileSize - The optional size of the tile which defaults to 256.
   * @param pixelRatio - The optional pixel ratio of the tile which defaults to 1.
   * @param extentBufferFactor - The optional extent buffer factor of the tile which defaults to 0.
   * @param layerIds - Optional array of layer IDs to render. If omitted, renders all visible layers.
   * @returns The rendered tile as an ImageData object.
   */
  renderXYZTile(
    x: number,
    y: number,
    z: number,
    tileSize?: number,
    pixelRatio?: number,
    extentBufferFactor?: number,
    layerIds?: string[],
  ): Promise<ImageData>;

  /**
   * Renders an image of the loaded project and provides a QgsMapRendererParallelJob object to monitor the rendering progress and to retrieve preview images.
   *
   * @param srid - The SRID of the image.
   * @param extent - The extent of the image.
   * @param width - The width of the image.
   * @param height - The height of the image.
   * @param pixelRatio - The optional pixel ratio of the image which defaults to 1.
   * @returns A QgsMapRendererParallelJob object that can be used to monitor the rendering progress and to retrieve preview images.
   * The job is deleted once its `finished` callbacks have returned: afterwards `isActive()` returns false,
   * `cancel()` does nothing, `renderingTime()` returns the final time, and `renderedImage()` and `finished()` throw.
   */
  renderJob(
    srid: string,
    extent: QgsRectangle,
    width: number,
    height: number,
    pixelRatio: number,
    layerIds?: string[],
  ): QgsMapRendererParallelJob;

  /**
   * Returns the map themes of the loaded project.
   *
   * @returns The map themes of the loaded project.
   */
  mapThemes(): readonly string[];
}

declare interface QgisModelConstructors
  extends
    QgsPointXYConstructors,
    QgsRectangleConstructors,
    QgsFeatureRequestConstructors,
    QgsExpressionConstructors,
    QgsExpressionContextConstructors,
    QgsGeometryConstructors,
    QgsPointConstructors,
    QgsLineStringConstructors,
    QgsPolygonConstructors,
    QgsGeometryCollectionConstructors,
    QgsMultiPointConstructors,
    QgsMultiLineStringConstructors,
    QgsMultiPolygonConstructors,
    QgsCircularStringConstructors,
    QgsCompoundCurveConstructors,
    QgsCurvePolygonConstructors,
    QgsMultiCurveConstructors,
    QgsMultiSurfaceConstructors,
    QgsTriangleConstructors,
    QgsCircleConstructors,
    QgsEllipseConstructors,
    QgsRegularPolygonConstructors,
    QgsQuadrilateralConstructors,
    QgsBox3DConstructors,
    QgsWkbTypesConstructors,
    QgsFieldConstructors,
    QgsFieldsConstructors,
    QgsFeatureConstructors,
    QgsVectorLayerConstructors {}

/**
 * Wraps the {@link EmscriptenRuntimeModule} and exposes the {@link QgisApi} and {@link EmscriptenFS}
 */
declare interface QgisRuntime {
  api: QgisApi;
  module: EmscriptenRuntimeModule;
  fs: EmscriptenFS;
}

/**
 * Boot configuration options for the QGIS runtime.
 */
declare interface QgisRuntimeConfig {
  /**
   * The prefix to use for the {@link EmscriptenRuntimeModule} path.
   */
  prefix?: string;
  /**
   * A callback function that will be called when the runtime status changes
   * (e.g. with the download progress of the runtime).
   */
  onStatus?: (status: string) => void;
}

/**
 * Axis-aligned 3D bounding box. The 3D companion of {@link QgsRectangle}.
 *
 * {@link https://api.qgis.org/api/classQgsBox3D.html}
 */
export declare interface QgsBox3D {
  xMinimum: number;
  yMinimum: number;
  zMinimum: number;
  xMaximum: number;
  yMaximum: number;
  zMaximum: number;
  width(): number;
  height(): number;
  depth(): number;
  /** Volume in CRS units cubed. 0 for collapsed/2D boxes. */
  volume(): number;
  isNull(): boolean;
  isEmpty(): boolean;
  /** True when zMin == zMax (the box collapses to a plane). */
  is2d(): boolean;
  center(): QgsPoint;
  /** Drop the Z dimension and return the XY footprint. */
  toRectangle(): QgsRectangle;
  contains(p: QgsPoint): boolean;
  intersects(other: QgsBox3D): boolean;
  toString(): string;
}

declare interface QgsBox3DConstructors {
  QgsBox3D: {
    new (): QgsBox3D;
    new (
      xMin: number,
      yMin: number,
      zMin: number,
      xMax: number,
      yMax: number,
      zMax: number,
    ): QgsBox3D;
  };
}

/**
 * A circle shape — center + radius + azimuth. Not a
 * {@link https://api.qgis.org/api/classQgsAbstractGeometry.html | QgsAbstractGeometry}
 * itself; convert with {@link toPolygon} or {@link toCircularString} for
 * geometry operations.
 *
 * {@link https://api.qgis.org/api/classQgsCircle.html}
 */
export declare interface QgsCircle {
  center(): QgsPoint;
  radius(): number;
  /** Rotation of the major axis in degrees from north, clockwise. */
  azimuth(): number;
  setRadius(r: number): void;
  setAzimuth(a: number): void;
  area(): number;
  perimeter(): number;
  isEmpty(): boolean;
  /**
   * Approximate as a regular polygon with `segments` straight edges
   * (more segments → smoother circle).
   */
  toPolygon(segments: number): QgsGeometry;
  /** Exact representation as a closed circular-arc curve. */
  toCircularString(): QgsGeometry;
  asWkt(precision: number): string;
}

declare interface QgsCircleConstructors {
  QgsCircle: {
    new (): QgsCircle;
    new (center: QgsPoint, radius: number): QgsCircle;
    new (center: QgsPoint, radius: number, azimuth: number): QgsCircle;
  };
}

/**
 * A curve composed of circular-arc segments. Points are interpreted as a
 * sequence of (start, arcMidpoint, end, arcMidpoint, end, …) — i.e. an
 * odd number of vertices >= 3.
 *
 * {@link https://api.qgis.org/api/classQgsCircularString.html}
 */
export declare interface QgsCircularString {
  numPoints(): number;
  isEmpty(): boolean;
  isClosed(): boolean;
  wkbType(): number;
  length(): number;
  pointN(i: number): QgsPoint;
  startPoint(): QgsPoint;
  endPoint(): QgsPoint;
  asGeometry(): QgsGeometry;
  asWkt(precision: number): string;
  asWkb(): Uint8Array;
}

declare interface QgsCircularStringConstructors {
  QgsCircularString: {
    new (): QgsCircularString;
    fromArray(coords: number[][]): QgsCircularString;
    fromGeometry(geom: QgsGeometry): QgsCircularString | null;
  };
}

/**
 * A curve made of one or more {@link QgsLineString} and / or
 * {@link QgsCircularString} segments joined end-to-end.
 *
 * {@link https://api.qgis.org/api/classQgsCompoundCurve.html}
 */
export declare interface QgsCompoundCurve {
  /** Append a copy of `line` as the next segment. */
  addLineString(line: QgsLineString): void;
  /** Append a copy of `arc` as the next segment. */
  addCircularString(arc: QgsCircularString): void;
  /** Number of child curve segments. */
  nCurves(): number;
  /** Total vertex count across all segments. */
  numPoints(): number;
  isEmpty(): boolean;
  isClosed(): boolean;
  wkbType(): number;
  length(): number;
  /**
   * Child segment at `i` as a {@link QgsGeometry}. Inspect `wkbType()` to
   * tell whether it's a line or circular-string and unwrap with
   * `QgsLineString.fromGeometry` / `QgsCircularString.fromGeometry`.
   */
  curveAt(i: number): QgsGeometry;
  asGeometry(): QgsGeometry;
  asWkt(precision: number): string;
  asWkb(): Uint8Array;
}

declare interface QgsCompoundCurveConstructors {
  QgsCompoundCurve: {
    new (): QgsCompoundCurve;
    fromGeometry(geom: QgsGeometry): QgsCompoundCurve | null;
  };
}

/**
 * A polygon whose rings can be any curve type ({@link QgsLineString},
 * {@link QgsCircularString}, or {@link QgsCompoundCurve}). The parent
 * type of {@link QgsPolygon} — use the latter when all rings are
 * straight-sided.
 *
 * {@link https://api.qgis.org/api/classQgsCurvePolygon.html}
 */
export declare interface QgsCurvePolygon {
  /**
   * Replace the exterior ring with a clone of `curveGeom`'s underlying
   * curve. The geometry must wrap a curve type; returns `false` otherwise.
   */
  setExteriorRing(curveGeom: QgsGeometry): boolean;
  addInteriorRing(curveGeom: QgsGeometry): boolean;
  /** Empty geometry if no exterior ring is set. */
  exteriorRing(): QgsGeometry;
  numInteriorRings(): number;
  interiorRing(i: number): QgsGeometry;
  isEmpty(): boolean;
  wkbType(): number;
  area(): number;
  perimeter(): number;
  asGeometry(): QgsGeometry;
  asWkt(precision: number): string;
  asWkb(): Uint8Array;
}

declare interface QgsCurvePolygonConstructors {
  QgsCurvePolygon: {
    new (): QgsCurvePolygon;
    fromGeometry(geom: QgsGeometry): QgsCurvePolygon | null;
  };
}

/**
 * An ellipse shape — center + semi-major + semi-minor axes + azimuth. The
 * parent type of {@link QgsCircle} in QGIS. Convert with {@link toPolygon}
 * for geometry operations.
 *
 * {@link https://api.qgis.org/api/classQgsEllipse.html}
 */
export declare interface QgsEllipse {
  center(): QgsPoint;
  semiMajorAxis(): number;
  semiMinorAxis(): number;
  /** Rotation of the major axis in degrees, clockwise from north. */
  azimuth(): number;
  setSemiMajorAxis(v: number): void;
  setSemiMinorAxis(v: number): void;
  setAzimuth(v: number): void;
  area(): number;
  perimeter(): number;
  isEmpty(): boolean;
  /** Distance from center to either focus. */
  focusDistance(): number;
  /** Eccentricity (0 for circle, → 1 for stretched). */
  eccentricity(): number;
  toPolygon(segments: number): QgsGeometry;
  asWkt(precision: number): string;
}

declare interface QgsEllipseConstructors {
  QgsEllipse: {
    new (): QgsEllipse;
    new (center: QgsPoint, semiMajor: number, semiMinor: number): QgsEllipse;
    new (
      center: QgsPoint,
      semiMajor: number,
      semiMinor: number,
      azimuth: number,
    ): QgsEllipse;
  };
}

/**
 * Parses and evaluates a QGIS expression. Build a context (e.g. via
 * `QgsVectorLayer.createExpressionContext()`, then `ctx.setFeature(f)`) and
 * pass it to {@link evaluate} or {@link prepare}.
 *
 * {@link https://api.qgis.org/api/classQgsExpression.html}
 */
export declare interface QgsExpression {
  expression(): string;
  isValid(): boolean;
  hasParserError(): boolean;
  parserErrorString(): string;
  hasEvalError(): boolean;
  evalErrorString(): string;
  /**
   * Pre-compiles the expression for repeated evaluation. Returns false if
   * the parser failed.
   */
  prepare(context: QgsExpressionContext): boolean;
  /**
   * Evaluates the expression in the given context. Check {@link hasEvalError}
   * afterwards if needed.
   */
  evaluate(context: QgsExpressionContext): unknown;
}

declare interface QgsExpressionConstructors {
  QgsExpression: {
    new (expression: string): QgsExpression;
    /**
     * Walks `text` and substitutes every `[% expr %]` placeholder with the
     * result of evaluating that expression in `context`. The natural way to
     * render a `QgsVectorLayer.mapTipTemplate()` for a feature.
     */
    replaceExpressionText(text: string, context: QgsExpressionContext): string;
  };
}

/**
 * The scope stack that an expression sees during evaluation. Typically built
 * by `QgsVectorLayer.createExpressionContext()` which stacks the standard
 * global → project → layer scopes and sets the layer's fields.
 *
 * {@link https://api.qgis.org/api/classQgsExpressionContext.html}
 */
export declare interface QgsExpressionContext {
  setFeature(feature: QgsFeature): void;
  setFields(fields: QgsFields): void;
  variable(name: string): unknown;
}

declare interface QgsExpressionContextConstructors {
  QgsExpressionContext: { new (): QgsExpressionContext };
}

/**
 * A single feature: an id, a geometry, and an ordered list of attribute values.
 *
 * Construct from a schema to push into a memory layer:
 * ```ts
 * const feat = new api.QgsFeature(fields);
 * feat.setGeometry(geom);
 * feat.setAttribute("name", "Alpha");
 * layer.addFeature(feat);
 * ```
 *
 * {@link https://api.qgis.org/api/classQgsFeature.html}
 */
export declare interface QgsFeature {
  id(): number;
  isValid(): boolean;
  hasGeometry(): boolean;
  geometry(): QgsGeometry;
  fields(): QgsFields;
  attributeCount(): number;
  /**
   * All attribute values in field order. Scalar values are converted to JS
   * primitives via QVariant; geometry is NOT included.
   */
  attributes(): unknown[];
  /**
   * Single attribute value by field name or zero-based index. Returns null
   * when the field is unknown or the value is null.
   */
  attribute(nameOrIndex: string | number): unknown | null;
  /** Replace the feature's geometry (the feature stores a copy). */
  setGeometry(geom: QgsGeometry): void;
  /**
   * Set an attribute by field name or zero-based index. Numbers map to
   * doubles, strings to QString, booleans to bool, null/undefined to NULL,
   * Uint8Array to QByteArray. Returns false if the name/index is unknown.
   */
  setAttribute(
    nameOrIndex: string | number,
    value: string | number | boolean | Uint8Array | null,
  ): boolean;
}

declare interface QgsFeatureConstructors {
  QgsFeature: {
    new (): QgsFeature;
    /** Construct with a schema — attributes are initialised to NULL. */
    new (fields: QgsFields): QgsFeature;
  };
}

/**
 * Iterates features pulled lazily from a vector layer (or its data provider).
 * Hold an iterator open across calls to read large layers without
 * materializing all features at once.
 *
 * Differs from the C++ API in that {@link nextFeature} returns the feature
 * value (or null when exhausted) rather than mutating an out-parameter and
 * returning a boolean — that pattern doesn't translate to JS.
 *
 * Callers should {@link close} the iterator when done. Reaching the end
 * (`nextFeature() === null`) closes it implicitly inside QGIS.
 *
 * {@link https://api.qgis.org/api/classQgsFeatureIterator.html}
 */
export declare interface QgsFeatureIterator {
  nextFeature(): QgsFeature | null;
  rewind(): boolean;
  close(): boolean;
  isClosed(): boolean;
  isValid(): boolean;
}

/**
 * A request describing which features to fetch from a vector layer:
 * spatial filter, attribute filter, fid filter, limit, and flags.
 *
 * {@link https://api.qgis.org/api/classQgsFeatureRequest.html}
 */
export declare interface QgsFeatureRequest {
  setFilterRect(rect: QgsRectangle): void;
  setFilterExpression(expression: string): void;
  setFilterFid(fid: number): void;
  setFilterFids(fids: number[]): void;
  setLimit(limit: number): void;
  /**
   * Combine {@link FeatureRequestFlag} values with `|` to build the bitmask.
   */
  setFlags(flags: number): void;
  flags(): number;
  setSubsetOfAttributes(names: string[], fields: QgsFields): void;
  /**
   * When set, the filter rect is interpreted in this CRS and returned
   * geometries are reprojected from the layer's source CRS into it.
   * @param authid SRID such as `"EPSG:3857"`.
   */
  setDestinationCrs(authid: string): void;
}

declare interface QgsFeatureRequestConstructors {
  QgsFeatureRequest: { new (): QgsFeatureRequest };
}

/**
 * Encapsulates a field's metadata: name, type, length, precision.
 *
 * Construct a new field for a memory layer schema:
 * ```ts
 * const f = new api.QgsField("population", FieldType.Int);
 * ```
 *
 * {@link https://api.qgis.org/api/classQgsField.html}
 */
export declare interface QgsField {
  name(): string;
  typeName(): string;
  /**
   * QMetaType::Type enum value — compare against {@link FieldType}.
   */
  type(): number;
  alias(): string;
  length(): number;
  precision(): number;
}

declare interface QgsFieldConstructors {
  QgsField: {
    new (): QgsField;
    new (name: string, type: FieldType | number): QgsField;
  };
}

/**
 * Container of fields for a vector layer or feature.
 *
 * To build a schema for {@link QgsVectorLayerConstructors.createMemoryLayer}:
 * ```ts
 * const fields = new api.QgsFields();
 * fields.append(new api.QgsField("name", FieldType.String));
 * fields.append(new api.QgsField("population", FieldType.Int));
 * ```
 *
 * {@link https://api.qgis.org/api/classQgsFields.html}
 */
export declare interface QgsFields {
  count(): number;
  at(index: number): QgsField;
  /**
   * Lookup a field by name. Returns null if no field with that name exists.
   */
  field(name: string): QgsField | null;
  /**
   * Append a copy of `field`. Returns `false` and leaves the schema unchanged
   * if a field with the same name already exists.
   */
  append(field: QgsField): boolean;
}

declare interface QgsFieldsConstructors {
  QgsFields: {
    new (): QgsFields;
  };
}

/**
 * A geometry, mirroring the QGIS QgsGeometry value type. Use {@link asWkb},
 * {@link asWkt}, or {@link asJson} to serialize for consumption in JS (e.g.
 * `ol/format/WKB` in OpenLayers).
 *
 * {@link https://api.qgis.org/api/classQgsGeometry.html}
 */
export declare interface QgsGeometry {
  isNull(): boolean;
  isEmpty(): boolean;
  /**
   * The Qgis::WkbType enum value of the geometry. See {@link WkbType}.
   */
  wkbType(): number;
  /**
   * Well-Known Binary representation. Owned Uint8Array safe to keep across calls.
   */
  asWkb(): Uint8Array;
  /**
   * Well-Known Text representation.
   * @param precision number of decimal places for coordinate values (QGIS default is 17).
   */
  asWkt(precision: number): string;
  /**
   * GeoJSON geometry string (not a Feature). Call `JSON.parse` on the result for
   * an object literal.
   * @param precision number of decimal places for coordinate values (QGIS default is 17).
   */
  asJson(precision: number): string;
  /**
   * Planar area in the geometry's units. Always 0 for non-areal geometries.
   * For ellipsoidal area use a `QgsDistanceArea` (not yet bound).
   */
  area(): number;
  /**
   * Planar length: line length for curves, perimeter for polygons, 0 for points.
   */
  length(): number;
  /**
   * The geometric centroid. Always a single point even for collections.
   */
  centroid(): QgsGeometry;
  /**
   * Axis-aligned bounding box of the geometry.
   */
  boundingBox(): QgsRectangle;
  /**
   * Validity according to GEOS. Cheap; uses the same checks the QGIS validator
   * tool surfaces. For the list of errors use {@link validationErrors}.
   */
  isGeosValid(): boolean;
  /**
   * Human-readable validation messages. Empty array when the geometry is valid.
   */
  validationErrors(): string[];
}

/**
 * A heterogeneous collection of geometries. Use the type-specific subclasses
 * ({@link QgsMultiPoint}, {@link QgsMultiLineString}, {@link QgsMultiPolygon})
 * when all child geometries share the same type.
 *
 * {@link https://api.qgis.org/api/classQgsGeometryCollection.html}
 */
export declare interface QgsGeometryCollection {
  numGeometries(): number;
  isEmpty(): boolean;
  wkbType(): number;
  geometryN(i: number): QgsGeometry;
  /** Append a clone of `geom` to the collection. */
  addGeometry(geom: QgsGeometry): void;
  asGeometry(): QgsGeometry;
  asWkt(precision: number): string;
  asWkb(): Uint8Array;
}

declare interface QgsGeometryCollectionConstructors {
  QgsGeometryCollection: {
    new (): QgsGeometryCollection;
    fromGeometry(geom: QgsGeometry): QgsGeometryCollection | null;
  };
}

declare interface QgsGeometryConstructors {
  QgsGeometry: {
    new (): QgsGeometry;
    fromWkt(wkt: string): QgsGeometry;
    fromWkb(wkb: Uint8Array): QgsGeometry;
  };
}

export declare interface QgsLayerTreeGroup extends QgsLayerTreeNode {
  isMutuallyExclusive: boolean;

  findLayers(): QgsLayerTreeLayer[];
  findGroup(name: string): QgsLayerTreeGroup | null;
  findLayer(layerId: string): QgsLayerTreeLayer | null;
  /**
   * Renders the legend of this group as a PNG image, see `QgisApi.renderLegend`.
   *
   * @returns A promise of a base64 data URL, or an empty string if the legend is empty.
   */
  renderLegend(dpi: number): Promise<string>;
}

export declare interface QgsLayerTreeLayer extends QgsLayerTreeNode {
  layerId(): string;
  layer(): QgsMapLayer | null;
  legendNodes(): QgsLayerTreeModelLegendNode[];
  /**
   * Renders the legend of this layer as a PNG image, see `QgisApi.renderLegend`.
   *
   * @returns A promise of a base64 data URL, or an empty string if the legend is empty.
   */
  renderLegend(dpi: number): Promise<string>;
}

export declare interface QgsLayerTreeModelLegendNode {
  isValid(): boolean;
  label(): string;
  /**
   * Renders the symbol of this legend entry as a PNG image of `size` × `size` pixels. For WMS
   * layers it downloads the legend graphic of the server (GetLegendGraphic), which keeps its own
   * size.
   *
   * @returns A promise of a base64 data URL, or an empty string if there is no symbol.
   */
  symbolImage(size: number): Promise<string>;
}

export declare interface QgsLayerTreeNode {
  name: string;
  itemVisibilityChecked: boolean;
  expanded: boolean;

  isValid(): boolean;
  nodeType(): NodeType;
  isGroup(): boolean;
  isLayer(): boolean;
  isVisible(): boolean;
  children(): (QgsLayerTreeGroup | QgsLayerTreeLayer)[];
}

/**
 * A linear (non-curved) line string. Coordinates may include Z and/or M.
 *
 * To construct from raw coordinates use {@link QgsLineStringConstructors.fromArray}:
 * ```ts
 * const line = api.QgsLineString.fromArray([[0, 0], [1, 1], [2, 0]]);
 * ```
 *
 * {@link https://api.qgis.org/api/classQgsLineString.html}
 */
export declare interface QgsLineString {
  numPoints(): number;
  isEmpty(): boolean;
  isClosed(): boolean;
  wkbType(): number;
  /** Sum of segment lengths. */
  length(): number;
  pointN(i: number): QgsPoint;
  startPoint(): QgsPoint;
  endPoint(): QgsPoint;
  /**
   * All vertices as `[x, y]`, `[x, y, z]`, or `[x, y, z, m]` arrays depending
   * on the dimensionality of the line.
   */
  points(): number[][];
  /** Append a vertex. */
  addPoint(p: QgsPoint): void;
  /** Append a copy of the first vertex if not already closed. */
  close(): void;
  asGeometry(): QgsGeometry;
  asWkt(precision: number): string;
  asWkb(): Uint8Array;
}

declare interface QgsLineStringConstructors {
  QgsLineString: {
    new (): QgsLineString;
    fromArray(coords: number[][]): QgsLineString;
    fromGeometry(geom: QgsGeometry): QgsLineString | null;
  };
}

export declare interface QgsMapLayer {
  name: string;
  opacity: number;

  /**
   * Whether QGIS could load the layer. A layer is invalid when its data
   * source can't be read, e.g. a server that is down or doesn't send CORS
   * headers, or a provider that isn't part of qgis-js.
   */
  isValid(): boolean;
  /**
   * Why the layer couldn't be loaded (the errors of the layer and its data
   * provider, one per line). Empty if there is none.
   */
  error(): string;
  type(): LayerType;
  id(): string;
  /**
   * The authid of the layer's source CRS (e.g. `"EPSG:4326"`). Geometries
   * returned by features are expressed in this CRS unless the request used
   * to fetch them sets a different destination CRS via
   * `QgsFeatureRequest.setDestinationCrs()`.
   */
  crs(): string;
}

/**
 * Abstract base class for map rendering implementations
 *
 * {@link https://api.qgis.org/api/classQgsMapRendererJob.html}
 */
declare interface QgsMapRendererJob {
  /**
   * Triggers cancellation of the rendering job without blocking.
   *
   * @deprecated Same as {@link QgsMapRendererJob.cancelWithoutBlocking}: blocking the main
   * thread until the job has terminated could deadlock network requests of the render threads.
   */
  cancel(): void;

  /**
   * Triggers cancellation of the rendering job without blocking.
   */
  cancelWithoutBlocking(): void;

  /**
   * Tell whether the rendering job is currently running in background.
   * @returns True if the job is active, false otherwise.
   */
  isActive(): boolean;

  /**
   * Returns the total time it took to finish the job (in milliseconds)
   * @returns The rendering time in milliseconds.
   */
  renderingTime(): number;

  /**
   * Registers a callback function to be called when the map rendering job is finished.
   * @param callback The callback function to be called.
   */
  finished(callback: () => void): void;
}

/**
 * Job implementation that renders all layers in parallel
 *
 * {@link https://api.qgis.org/api/classQgsMapRendererParallelJob.html}
 */
declare interface QgsMapRendererParallelJob extends QgsMapRendererQImageJob {}

/**
 * Intermediate base class adding functionality that allows client to query the rendered image
 *
 * {@link https://api.qgis.org/api/classQgsMapRendererQImageJob.html}
 */
declare interface QgsMapRendererQImageJob extends QgsMapRendererJob {
  /**
   * Returns the (preview or final) rendered image as RGBA pixels
   * @returns A copy of the rendered image, ready for `new ImageData(pixels, width, height)`.
   */
  renderedImage(): Uint8ClampedArray<ArrayBuffer>;
}

/**
 * A collection of any curve types ({@link QgsLineString},
 * {@link QgsCircularString}, {@link QgsCompoundCurve}).
 *
 * {@link https://api.qgis.org/api/classQgsMultiCurve.html}
 */
export declare interface QgsMultiCurve {
  numGeometries(): number;
  isEmpty(): boolean;
  wkbType(): number;
  /** Sum of child curve lengths. */
  length(): number;
  /** Child curve at `i` as a generic {@link QgsGeometry}. */
  curveN(i: number): QgsGeometry;
  /** Append a clone of the curve wrapped by `curveGeom`. Returns `false` if it isn't a curve. */
  addCurve(curveGeom: QgsGeometry): boolean;
  asGeometry(): QgsGeometry;
  asWkt(precision: number): string;
  asWkb(): Uint8Array;
}

declare interface QgsMultiCurveConstructors {
  QgsMultiCurve: {
    new (): QgsMultiCurve;
    fromGeometry(geom: QgsGeometry): QgsMultiCurve | null;
  };
}

/**
 * A homogeneous collection of {@link QgsLineString} geometries.
 *
 * {@link https://api.qgis.org/api/classQgsMultiLineString.html}
 */
export declare interface QgsMultiLineString {
  numGeometries(): number;
  isEmpty(): boolean;
  wkbType(): number;
  lineStringN(i: number): QgsLineString;
  /** Append a clone of `l`. */
  addLineString(l: QgsLineString): void;
  /** Sum of segment lengths across every child line. */
  length(): number;
  asGeometry(): QgsGeometry;
  asWkt(precision: number): string;
  asWkb(): Uint8Array;
}

declare interface QgsMultiLineStringConstructors {
  QgsMultiLineString: {
    new (): QgsMultiLineString;
    fromGeometry(geom: QgsGeometry): QgsMultiLineString | null;
  };
}

/**
 * A homogeneous collection of {@link QgsPoint} geometries.
 *
 * {@link https://api.qgis.org/api/classQgsMultiPoint.html}
 */
export declare interface QgsMultiPoint {
  numGeometries(): number;
  isEmpty(): boolean;
  wkbType(): number;
  pointN(i: number): QgsPoint;
  /** Append a clone of `p`. */
  addPoint(p: QgsPoint): void;
  asGeometry(): QgsGeometry;
  asWkt(precision: number): string;
  asWkb(): Uint8Array;
}

declare interface QgsMultiPointConstructors {
  QgsMultiPoint: {
    new (): QgsMultiPoint;
    fromGeometry(geom: QgsGeometry): QgsMultiPoint | null;
  };
}

/**
 * A homogeneous collection of {@link QgsPolygon} geometries.
 *
 * {@link https://api.qgis.org/api/classQgsMultiPolygon.html}
 */
export declare interface QgsMultiPolygon {
  numGeometries(): number;
  isEmpty(): boolean;
  wkbType(): number;
  polygonN(i: number): QgsPolygon;
  /** Append a clone of `p`. */
  addPolygon(p: QgsPolygon): void;
  /** Sum of child polygon areas. */
  area(): number;
  /** Sum of child polygon perimeters. */
  perimeter(): number;
  asGeometry(): QgsGeometry;
  asWkt(precision: number): string;
  asWkb(): Uint8Array;
}

declare interface QgsMultiPolygonConstructors {
  QgsMultiPolygon: {
    new (): QgsMultiPolygon;
    fromGeometry(geom: QgsGeometry): QgsMultiPolygon | null;
  };
}

/**
 * A collection of surface geometries ({@link QgsPolygon},
 * {@link QgsCurvePolygon}). The curve-aware sibling of
 * {@link QgsMultiPolygon}.
 *
 * {@link https://api.qgis.org/api/classQgsMultiSurface.html}
 */
export declare interface QgsMultiSurface {
  numGeometries(): number;
  isEmpty(): boolean;
  wkbType(): number;
  area(): number;
  perimeter(): number;
  /** Child surface at `i` as a generic {@link QgsGeometry}. */
  surfaceN(i: number): QgsGeometry;
  /** Append a clone of the surface wrapped by `surfaceGeom`. */
  addSurface(surfaceGeom: QgsGeometry): boolean;
  asGeometry(): QgsGeometry;
  asWkt(precision: number): string;
  asWkb(): Uint8Array;
}

declare interface QgsMultiSurfaceConstructors {
  QgsMultiSurface: {
    new (): QgsMultiSurface;
    fromGeometry(geom: QgsGeometry): QgsMultiSurface | null;
  };
}

/**
 * A point geometry. Unlike {@link QgsPointXY}, this is a full
 * {@link https://api.qgis.org/api/classQgsAbstractGeometry.html | QgsAbstractGeometry}
 * subclass that can carry Z and M coordinates and be embedded directly in a
 * {@link QgsGeometry}.
 *
 * Constructor overloads:
 * - `new QgsPoint()` — empty
 * - `new QgsPoint(x, y)` — 2D
 * - `new QgsPoint(x, y, z)` — 3D
 * - `new QgsPoint(x, y, z, m)` — 3D with measure
 *
 * {@link https://api.qgis.org/api/classQgsPoint.html}
 */
export declare interface QgsPoint {
  x: number;
  y: number;
  /** NaN for 2D points. */
  z: number;
  /** NaN for points without an M value. */
  m: number;
  is3D(): boolean;
  isMeasure(): boolean;
  isEmpty(): boolean;
  wkbType(): number;
  /** 2D Cartesian distance to another point. */
  distance(other: QgsPoint): number;
  /** 3D Cartesian distance (includes Z) when both points are 3D. */
  distance3D(other: QgsPoint): number;
  /** Wrap this point as a {@link QgsGeometry} (clones internally). */
  asGeometry(): QgsGeometry;
  asWkt(precision: number): string;
  asWkb(): Uint8Array;
}

declare interface QgsPointConstructors {
  QgsPoint: {
    new (): QgsPoint;
    new (x: number, y: number): QgsPoint;
    new (x: number, y: number, z: number): QgsPoint;
    new (x: number, y: number, z: number, m: number): QgsPoint;
    /**
     * Returns a typed {@link QgsPoint} if `geom` wraps a point, otherwise `null`.
     */
    fromGeometry(geom: QgsGeometry): QgsPoint | null;
  };
}

/**
 * A class to represent a 2D point.
 *
 * {@link https://api.qgis.org/api/classQgsPointXY.html}
 */
export declare interface QgsPointXY {
  x: number;
  y: number;
}

/**
 * The {@link QgsPointXY} constructors.
 */
declare interface QgsPointXYConstructors {
  QgsPointXY: { new (): QgsPointXY };
}

/**
 * A polygon with a linear exterior ring and any number of linear interior
 * (hole) rings. For curved rings see `QgsCurvePolygon` (not yet bound).
 *
 * Typical construction:
 * ```ts
 * const ring = api.QgsLineString.fromArray([[0,0],[1,0],[1,1],[0,1],[0,0]]);
 * const poly = new api.QgsPolygon();
 * poly.setExteriorRing(ring);
 * ```
 *
 * {@link https://api.qgis.org/api/classQgsPolygon.html}
 */
export declare interface QgsPolygon {
  /** Replace the exterior ring. The polygon takes a clone of `ring`. */
  setExteriorRing(ring: QgsLineString): void;
  /** Append an interior (hole) ring. The polygon takes a clone of `ring`. */
  addInteriorRing(ring: QgsLineString): void;
  /** The exterior ring as a {@link QgsLineString}, or `null` if not yet set. */
  exteriorRing(): QgsLineString | null;
  numInteriorRings(): number;
  interiorRing(i: number): QgsLineString | null;
  isEmpty(): boolean;
  wkbType(): number;
  area(): number;
  perimeter(): number;
  asGeometry(): QgsGeometry;
  asWkt(precision: number): string;
  asWkb(): Uint8Array;
}

declare interface QgsPolygonConstructors {
  QgsPolygon: {
    new (): QgsPolygon;
    fromGeometry(geom: QgsGeometry): QgsPolygon | null;
  };
}

/**
 * A four-sided polygon shape that enforces validity (no self-intersections,
 * vertices in cyclic order). Convert with {@link toPolygon} to use as a
 * geometry.
 *
 * {@link https://api.qgis.org/api/classQgsQuadrilateral.html}
 */
export declare interface QgsQuadrilateral {
  /** Whether the four vertices form a valid (non-self-intersecting) quadrilateral. */
  isValid(): boolean;
  /** Convert to a {@link QgsPolygon} wrapped as a generic geometry. */
  toPolygon(): QgsGeometry;
  /** The four corner points. */
  points(): QgsPoint[];
  asWkt(precision: number): string;
}

declare interface QgsQuadrilateralConstructors {
  QgsQuadrilateral: {
    new (): QgsQuadrilateral;
    new (
      p1: QgsPoint,
      p2: QgsPoint,
      p3: QgsPoint,
      p4: QgsPoint,
    ): QgsQuadrilateral;
  };
}

/**
 * A rectangle specified with double values.
 *
 * {@link https://api.qgis.org/api/classQgsRectangle.html}
 */
export declare interface QgsRectangle {
  xMaximum: number;
  xMinimum: number;
  yMaximum: number;
  yMinimum: number;

  scale(factor: number): void;
  move(dx: number, dy: number): void;
  center(): QgsPointXY;
  /**
   * Returns `true` if the rectangle is null or has a zero width or height.
   */
  isEmpty(): boolean;
}

/**
 * The {@link QgsRectangle} constructors.
 */
declare interface QgsRectangleConstructors {
  QgsRectangle: {
    new (): QgsRectangle;
    new (xMin: number, yMin: number, xMax: number, yMax: number): QgsRectangle;
  };
}

/**
 * A regular polygon shape (all sides equal, all angles equal) defined by a
 * center, radius, azimuth and side count. Convert with {@link toPolygon}.
 *
 * {@link https://api.qgis.org/api/classQgsRegularPolygon.html}
 */
export declare interface QgsRegularPolygon {
  center(): QgsPoint;
  /** Radius of the inscribed circle. */
  radius(): number;
  /** Distance from center to midpoint of a side. */
  apothem(): number;
  numberSides(): number;
  setNumberSides(n: number): void;
  setRadius(r: number): void;
  area(): number;
  perimeter(): number;
  /** Side length. */
  length(): number;
  /** Interior angle in radians. */
  interiorAngle(): number;
  /** Central angle in radians. */
  centralAngle(): number;
  isEmpty(): boolean;
  toPolygon(): QgsGeometry;
  asWkt(precision: number): string;
}

declare interface QgsRegularPolygonConstructors {
  QgsRegularPolygon: {
    new (): QgsRegularPolygon;
    /** `pt1` is a vertex on the circumscribed circle. */
    new (
      center: QgsPoint,
      pt1: QgsPoint,
      numberSides: number,
    ): QgsRegularPolygon;
    new (
      center: QgsPoint,
      radius: number,
      azimuth: number,
      numberSides: number,
    ): QgsRegularPolygon;
  };
}

/**
 * A three-vertex polygon. Inherits from {@link QgsPolygon} in QGIS, but
 * exposed here as its own type so the triangle-specific predicates and
 * accessors are reachable.
 *
 * {@link https://api.qgis.org/api/classQgsTriangle.html}
 */
export declare interface QgsTriangle {
  isEmpty(): boolean;
  wkbType(): number;
  area(): number;
  perimeter(): number;
  /** Side lengths in vertex order (`[ab, bc, ca]`). */
  lengths(): number[];
  /** Interior angles in radians, in vertex order. */
  angles(): number[];
  isDegenerate(): boolean;
  isEquilateral(): boolean;
  isIsocele(): boolean;
  isRight(): boolean;
  isScalene(): boolean;
  asGeometry(): QgsGeometry;
  asWkt(precision: number): string;
  asWkb(): Uint8Array;
}

declare interface QgsTriangleConstructors {
  QgsTriangle: {
    new (): QgsTriangle;
    new (a: QgsPoint, b: QgsPoint, c: QgsPoint): QgsTriangle;
    fromGeometry(geom: QgsGeometry): QgsTriangle | null;
  };
}

export declare interface QgsVectorLayer extends QgsMapLayer {
  subsetString(): string;
  setSubsetString(subset: string): boolean;
  featureCount(): number;
  fields(): QgsFields;
  getFeatures(request?: QgsFeatureRequest): QgsFeatureIterator;
  /** The configured display expression (e.g. `"name"`). Empty if none. */
  displayExpression(): string;
  /** The HTML map-tip template, which may contain `[% expr %]` placeholders. Empty if none. */
  mapTipTemplate(): string;
  /**
   * Builds an expression context with the standard scopes stacked
   * (global → project → layer) and the layer's fields set. Call
   * `setFeature(feature)` on the result before passing to an expression.
   */
  createExpressionContext(): QgsExpressionContext;
  /**
   * Append a feature to the layer's data provider and trigger a repaint.
   * For memory-provider layers this works without `startEditing()`. Returns
   * false if the provider rejected the feature.
   */
  addFeature(feature: QgsFeature): boolean;
}

declare interface QgsVectorLayerConstructors {
  QgsVectorLayer: {
    /**
     * Create an in-memory vector layer with the given schema. The layer is
     * heap-allocated; call `api.addMapLayer(layer)` to transfer ownership
     * to the project, otherwise it leaks.
     *
     * @param name human-readable layer name
     * @param wkbType a {@link WkbType} value matching the geometry shape
     * @param crs authid like `"EPSG:3857"`
     * @param fields the field schema (build via `new QgsFields()` + `append`)
     */
    createMemoryLayer(
      name: string,
      wkbType: number,
      crs: string,
      fields: QgsFields,
    ): QgsVectorLayer;
  };
}

/**
 * Static helpers for inspecting and converting WKB type integers.
 *
 * {@link https://api.qgis.org/api/classQgsWkbTypes.html}
 */
export declare interface QgsWkbTypes {
  // intentionally empty — instance methods are not exposed
}

declare interface QgsWkbTypesConstructors {
  QgsWkbTypes: {
    displayString(type: number): string;
    geometryType(type: number): GeometryType;
    flatType(type: number): WkbType;
    singleType(type: number): WkbType;
    multiType(type: number): WkbType;
    hasZ(type: number): boolean;
    hasM(type: number): boolean;
    isSingleType(type: number): boolean;
    isMultiType(type: number): boolean;
  };
}

/**
 * Common WKB type constants matching `Qgis::WkbType`. Z/M variants follow the
 * QGIS offsets (Z = +1000, M = +2000, ZM = +3000). For an exhaustive list see
 * {@link https://api.qgis.org/api/classQgis.html}.
 */
export declare enum WkbType {
  Unknown = 0,
  Point = 1,
  LineString = 2,
  Polygon = 3,
  MultiPoint = 4,
  MultiLineString = 5,
  MultiPolygon = 6,
  GeometryCollection = 7,
  CircularString = 8,
  CompoundCurve = 9,
  CurvePolygon = 10,
  MultiCurve = 11,
  MultiSurface = 12,
  Triangle = 17,
  NoGeometry = 100,
}
