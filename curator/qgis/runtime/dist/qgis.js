// ../../src/model/QgsLayerTreeNode.ts
var e = /* @__PURE__ */ function(e) {
	return e[e.NodeGroup = 0] = "NodeGroup", e[e.NodeLayer = 1] = "NodeLayer", e;
}({}), t = /* @__PURE__ */ function(e) {
	return e[e.Vector = 0] = "Vector", e[e.Raster = 1] = "Raster", e[e.Plugin = 2] = "Plugin", e[e.Mesh = 3] = "Mesh", e[e.VectorTile = 4] = "VectorTile", e[e.Annotation = 5] = "Annotation", e[e.PointCloud = 6] = "PointCloud", e[e.Group = 7] = "Group", e[e.TiledScene = 8] = "TiledScene", e;
}({}), n = /* @__PURE__ */ function(e) {
	return e[e.Bool = 1] = "Bool", e[e.Int = 2] = "Int", e[e.LongLong = 4] = "LongLong", e[e.Double = 6] = "Double", e[e.String = 10] = "String", e[e.ByteArray = 12] = "ByteArray", e[e.Date = 14] = "Date", e[e.Time = 15] = "Time", e[e.DateTime = 16] = "DateTime", e;
}({}), r = /* @__PURE__ */ function(e) {
	return e[e.Unknown = 0] = "Unknown", e[e.Point = 1] = "Point", e[e.LineString = 2] = "LineString", e[e.Polygon = 3] = "Polygon", e[e.MultiPoint = 4] = "MultiPoint", e[e.MultiLineString = 5] = "MultiLineString", e[e.MultiPolygon = 6] = "MultiPolygon", e[e.GeometryCollection = 7] = "GeometryCollection", e[e.CircularString = 8] = "CircularString", e[e.CompoundCurve = 9] = "CompoundCurve", e[e.CurvePolygon = 10] = "CurvePolygon", e[e.MultiCurve = 11] = "MultiCurve", e[e.MultiSurface = 12] = "MultiSurface", e[e.Triangle = 17] = "Triangle", e[e.NoGeometry = 100] = "NoGeometry", e;
}({}), i = /* @__PURE__ */ function(e) {
	return e[e.Point = 0] = "Point", e[e.Line = 1] = "Line", e[e.Polygon = 2] = "Polygon", e[e.Unknown = 3] = "Unknown", e[e.Null = 4] = "Null", e;
}({}), a = /* @__PURE__ */ function(e) {
	return e[e.NoFlags = 0] = "NoFlags", e[e.NoGeometry = 1] = "NoGeometry", e[e.SubsetOfAttributes = 2] = "SubsetOfAttributes", e[e.ExactIntersect = 4] = "ExactIntersect", e[e.IgnoreStaticNodesDuringExpressionCompilation = 8] = "IgnoreStaticNodesDuringExpressionCompilation", e[e.EmbeddedSymbols = 16] = "EmbeddedSymbols", e;
}({}), o = /* @__PURE__ */ function(e) {
	return e[e.TopDownStopAtFirst = 0] = "TopDownStopAtFirst", e[e.TopDownAll = 1] = "TopDownAll", e;
}({});
// src/runtime.ts
function s() {
	return Math.min(Math.max(navigator?.hardwareConcurrency || 4, 4), 16);
}
// ../../node_modules/.pnpm/yocto-queue@1.2.2/node_modules/yocto-queue/index.js
var c = class {
	value;
	next;
	constructor(e) {
		this.value = e;
	}
}, l = class {
	#e;
	#t;
	#n;
	constructor() {
		this.clear();
	}
	enqueue(e) {
		let t = new c(e);
		this.#e ? (this.#t.next = t, this.#t = t) : (this.#e = t, this.#t = t), this.#n++;
	}
	dequeue() {
		let e = this.#e;
		if (e) return this.#e = this.#e.next, this.#n--, this.#e || (this.#t = void 0), e.value;
	}
	peek() {
		if (this.#e) return this.#e.value;
	}
	clear() {
		this.#e = void 0, this.#t = void 0, this.#n = 0;
	}
	get size() {
		return this.#n;
	}
	*[Symbol.iterator]() {
		let e = this.#e;
		for (; e;) yield e.value, e = e.next;
	}
	*drain() {
		for (; this.#e;) yield this.dequeue();
	}
};
// ../../node_modules/.pnpm/p-limit@7.3.3/node_modules/p-limit/index.js
function u(e) {
	let t = !1;
	if (typeof e == "object" && ({concurrency: e, rejectOnClear: t = !1} = e), d(e), typeof t != "boolean") throw TypeError("Expected `rejectOnClear` to be a boolean");
	let n = new l(), r = 0, i = () => {
		r < e && n.size > 0 && (r++, n.dequeue().run());
	}, a = () => {
		r--, i();
	}, o = async (e, t, n) => {
		let r = (async () => e(...n))();
		t(r);
		try {
			await r;
		} catch {}
		a();
	}, s = (t, a, s, c) => {
		let l = { reject: s };
		new Promise((e) => {
			l.run = e, n.enqueue(l);
		}).then(o.bind(void 0, t, a, c)), r < e && i();
	}, c = (e, ...t) => new Promise((n, r) => {
		s(e, n, r, t);
	});
	return Object.defineProperties(c, {
		activeCount: { get: () => r },
		pendingCount: { get: () => n.size },
		clearQueue: { value() {
			if (!t) {
				n.clear();
				return;
			}
			let e = AbortSignal.abort().reason;
			for (; n.size > 0;) n.dequeue().reject(e);
		} },
		concurrency: {
			get: () => e,
			set(t) {
				d(t), e = t, queueMicrotask(() => {
					for (; r < e && n.size > 0;) i();
				});
			}
		},
		map: { async value(e, t) {
			let n = [];
			try {
				Array.from(e, (e, r) => {
					let i = c(t, e, r);
					return n.push(i), i;
				});
			} catch (e) {
				for (let e of n) e.catch(() => {});
				throw e;
			}
			return Promise.all(n);
		} }
	}), c;
}
function d(e) {
	if (!((Number.isInteger(e) || e === 1e400) && e > 0)) throw TypeError("Expected `concurrency` to be a number from 1 and up");
}
// src/QgisApiAdapter.ts
function f(e) {
	return new Uint8ClampedArray(e.buffer, e.byteOffset, e.length).slice();
}
function p(e) {
	let t = !1, n = 0;
	e.finished(() => {
		n = e.renderingTime();
	}), e.destroyed(() => {
		t = !0;
	});
	let r = (n) => {
		if (t) throw Error(`QgsMapRendererParallelJob.${n}(): the job was deleted once its finished callbacks had returned`);
		return e;
	};
	return {
		cancel: () => {
			t || e.cancelWithoutBlocking();
		},
		cancelWithoutBlocking: () => {
			t || e.cancelWithoutBlocking();
		},
		isActive: () => !t && e.isActive(),
		renderingTime: () => t ? n : e.renderingTime(),
		finished: (e) => r("finished").finished(e),
		renderedImage: () => r("renderedImage").renderedImage()
	};
}
var m = class {
	_api;
	_threadPoolSize;
	_limit;
	constructor(e) {
		this._api = e, this._threadPoolSize = s(), this._limit = u(this._threadPoolSize);
	}
	runLimited(e) {
		return this._limit(e);
	}
	renderImage(e, t, n, r, i = window?.devicePixelRatio || 1, a) {
		return this.runLimited(() => new Promise((o) => {
			this._api.renderImage(e, t, n, r, i, (e) => {
				o(new ImageData(f(e), n, r));
			}, a);
		}));
	}
	renderXYZTile(e, t, n, r = 256, i = window?.devicePixelRatio || 1, a = 0, o) {
		return this.runLimited(() => new Promise((s) => {
			this._api.renderXYZTile(e, t, n, r, i, a, (e) => {
				s(new ImageData(f(e), r, r));
			}, o);
		}));
	}
	renderJob(e, t, n, r, i, a) {
		return p(this._api.renderJob(e, t, n, r, i, a));
	}
	mapThemes() {
		let e = this._api.mapThemes(), t = Array(e.size());
		for (let n = 0; n < e.size(); n++) t[n] = e.get(n);
		return t;
	}
};
function h(e) {
	let t = new m(e);
	return new Proxy({}, {
		has(n, r) {
			return r in t || r in e;
		},
		get(n, r) {
			if (r in t) return t[r];
			if (r in e) return e[r];
		}
	});
}
// src/loader.ts
function g(e) {
	return new Promise(async (t, n) => {
		try {
			t({ createQtAppInstance: (await import(
				/* @vite-ignore */
				/* webpackIgnore: true */
				new URL(e, typeof document < "u" ? document.baseURI : import.meta.url).href
)).default });
		} catch (e) {
			n(e);
		}
	});
}
function _(e) {
	return `${(e / 1048576).toFixed(2)} MB`;
}
function v(e, t) {
	return t > 0 && e <= t ? `${_(e)} of ${_(t)}` : _(e);
}
var y = /^Downloading data\.\.\. \((\d+)\/(\d+)\)$/;
function b(e) {
	let t = y.exec(e);
	return t ? `Downloading data... (${v(Number(t[1]), Number(t[2]))})` : e;
}
async function x(e, t) {
	let n = await fetch(e, { credentials: "same-origin" });
	if (!n.ok) throw Error(`${n.status} ${n.statusText} (${e})`);
	if (!n.body) return WebAssembly.compileStreaming(n);
	let [r, i] = n.body.tee(), a = WebAssembly.compileStreaming(new Response(i, { headers: { "Content-Type": "application/wasm" } }));
	a.catch(() => {});
	let o = Number(n.headers.get("Content-Length")) || 0, s = r.getReader(), c = 0;
	for (let e = await s.read(); !e.done; e = await s.read()) c += e.value.byteLength, t(c, o);
	return a;
}
async function S(e = {}) {
	return new Promise(async (t, n) => {
		let r;
		if (e.prefix) r = e.prefix;
		else {
			let e = import.meta.url;
			/.*\/src\/loader\.[ts|js]\?*[^/]*$/.test(e) ? (console.warn("qgis-js loader is running in development mode and no \"prefix\" seems to be configured.\n - Consider adding the QgisRuntimePlugin when bundling with Vite.\n - For more information see: https://github.com/qgis/qgis-js/blob/main/docs/bundling.md"), typeof window < "u" && (r = new URL("assets/wasm", window.location.href).pathname)) : r = new URL(
				/* @vite-ignore */
				"assets/wasm",
				import.meta.url
			).href;
		}
		if (r = r ? r.replace(/\/$/, "") : "assets/wasm", typeof WebAssembly > "u" || !("Suspending" in WebAssembly)) {
			n(/* @__PURE__ */ Error("qgis-js needs WebAssembly JavaScript Promise Integration (JSPI), supported since Chrome/Edge 137, Firefox 153 and Safari 27"));
			return;
		}
		let i;
		try {
			i = await g(`${r}/qgis-js.js`);
		} catch (e) {
			n(Error("Unable to load the qgis-js.js script", { cause: e }));
			return;
		}
		let { createQtAppInstance: a } = i, o;
		try {
			let t = "";
			o = await x(`${r}/qgis-js.wasm`, (n, r) => {
				let i = `Downloading runtime... (${v(n, r)})`;
				i !== t && (t = i, e.onStatus?.(i));
			});
		} catch (e) {
			n(Error("Unable to download the qgis-js runtime", { cause: e }));
			return;
		}
		let c;
		typeof document < "u" && (c = document?.querySelector("#screen"));
		let l, u = !1;
		try {
			l = await a({
				locateFile: (e) => `${r}/` + e,
				instantiateWasm: (e, t) => (WebAssembly.instantiate(o, e).then((e) => t(e, o), (e) => n(Error("Unable to instantiate the qgis-js runtime", { cause: e }))), {}),
				noInitialRun: !0,
				preRun: [function(e) {
					e.qtContainerElements = c ? [c] : [], e.qtFontDpi = 96, e.qgisJsMaxThreads = s(), e.qgisJsOnReady = () => {
						u = !0, t({
							api: h(l),
							module: l,
							fs: l.FS
						});
					};
				}],
				...e.onStatus ? { setStatus: (t) => e.onStatus(b(t)) } : {}
			});
		} catch (e) {
			n(Error("Unable to instantiate the qgis-js runtime", { cause: e }));
			return;
		}
		e.onStatus?.("Starting QGIS...");
		let d = (e) => {
			u ? console.error(e) : n(e);
		};
		Promise.resolve(l.callMain()).then((e) => d(/* @__PURE__ */ Error(`qgis-js exited with code ${e}`)), (e) => d(Error("qgis-js runtime crashed", { cause: e })));
	});
}
// src/index.ts
var C = "4.4.0";
export { a as FeatureRequestFlag, n as FieldType, i as GeometryType, o as IdentifyMode, t as LayerType, e as NodeType, C as QGIS_JS_VERSION, r as WkbType, S as qgis };
