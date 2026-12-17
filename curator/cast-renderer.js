/* A narrow glTF 2.0 reader for the embedded-texture, unlit portrait reliefs. */
(() => {
  'use strict';
  const canvas = document.getElementById('cast-gl');
  const castNames = new Set(['mira', 'niko', ...Object.keys(window.ExpeditionCast || {})]);
  if (!canvas) return;
  const gl = canvas.getContext('webgl', {
    alpha: true,
    antialias: true,
    premultipliedAlpha: true,
    preserveDrawingBuffer: true,
    powerPreference: 'low-power',
  });
  if (!gl) return;

  const vertexSource = `
    attribute vec3 position;
    attribute vec2 uv;
    attribute vec3 delta;
    uniform float weight;
    uniform float yaw;
    varying vec2 texcoord;
    void main() {
      vec3 p = position + weight * delta;
      float c = cos(yaw), s = sin(yaw);
      gl_Position = vec4(c*p.x + s*p.z, p.y, (s*p.x - c*p.z)*0.45, 1.0);
      texcoord = uv;
    }`;
  const fragmentSource = `
    precision mediump float;
    uniform sampler2D illustrated;
    varying vec2 texcoord;
    void main() {
      vec4 color = texture2D(illustrated, texcoord);
      if (color.a < 0.003) discard;
      gl_FragColor = color;
    }`;
  const poses = {
    A: ['closed', 1],
    B: ['closed', 0.19],
    C: ['open', 0.52],
    D: ['open', 1],
    E: ['rounded', 0.6],
    F: ['rounded', 1],
    G: ['wide', 0.46],
    H: ['wide', 0.87],
  };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const base = new URL('art/', document.currentScript.src);
  const loaded = new Map(),
    pending = new Map();
  let active = null,
    shape = 'X',
    program,
    locations,
    generation = 0;
  let yaw = 0,
    targetYaw = 0,
    frame = 0,
    lastFrame = 0,
    pixels = 256;
  let usable = true,
    motionPaused = false;

  function shader(type, source) {
    const object = gl.createShader(type);
    gl.shaderSource(object, source);
    gl.compileShader(object);
    if (!gl.getShaderParameter(object, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(object));
    return object;
  }

  function initialize() {
    const next = gl.createProgram();
    const vert = shader(gl.VERTEX_SHADER, vertexSource),
      frag = shader(gl.FRAGMENT_SHADER, fragmentSource);
    gl.attachShader(next, vert);
    gl.attachShader(next, frag);
    gl.linkProgram(next);
    gl.deleteShader(vert);
    gl.deleteShader(frag);
    if (!gl.getProgramParameter(next, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(next));
    program = next;
    locations = {
      position: gl.getAttribLocation(program, 'position'),
      uv: gl.getAttribLocation(program, 'uv'),
      delta: gl.getAttribLocation(program, 'delta'),
      yaw: gl.getUniformLocation(program, 'yaw'),
      weight: gl.getUniformLocation(program, 'weight'),
    };
    gl.useProgram(program);
    gl.uniform1i(gl.getUniformLocation(program, 'illustrated'), 0);
    gl.clearColor(0, 0, 0, 0);
    gl.enable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);
  }

  async function load(name, revision) {
    const response = window.miraBytes
      ? new Response(Uint8Array.from(atob(window.miraBytes), (s) => s.charCodeAt(0)))
      : await fetch(new URL(name + '.glb', base), {
          mode: 'same-origin',
          credentials: 'same-origin',
        });
    if (!response.ok) throw Error('Portrait response ' + response.status);
    const file = await response.arrayBuffer();
    const header = new DataView(file);
    if (
      header.getUint32(0, true) !== 0x46546c67 ||
      header.getUint32(4, true) !== 2 ||
      header.getUint32(16, true) !== 0x4e4f534a
    )
      throw Error('Invalid portrait GLB');
    const length = header.getUint32(12, true);
    const doc = JSON.parse(new TextDecoder().decode(new Uint8Array(file, 20, length)));
    const binary = 20 + length + 8;
    if (header.getUint32(binary - 4, true) !== 0x004e4942) throw Error('Missing portrait binary data');
    const mesh = doc.meshes[0],
      part = mesh.primitives[0];
    const material = doc.materials[part.material],
      tex = doc.textures[material.pbrMetallicRoughness.baseColorTexture.index];
    const picture = doc.images[tex.source];
    const bytes = (index) => {
      const view = doc.bufferViews[index];
      return new Uint8Array(file, binary + (view.byteOffset || 0), view.byteLength);
    };
    const blob = URL.createObjectURL(new Blob([bytes(picture.bufferView)], { type: picture.mimeType }));
    const image = new Image();
    try {
      image.src = blob;
      await image.decode();
    } finally {
      URL.revokeObjectURL(blob);
    }
    if (revision !== generation || gl.isContextLost()) return;

    const buffers = new Map();
    function attribute(index, target = gl.ARRAY_BUFFER) {
      const a = doc.accessors[index],
        view = doc.bufferViews[a.bufferView];
      if (!buffers.has(a.bufferView)) {
        const handle = gl.createBuffer();
        gl.bindBuffer(target, handle);
        gl.bufferData(target, bytes(a.bufferView), gl.STATIC_DRAW);
        buffers.set(a.bufferView, handle);
      }
      return {
        buffer: buffers.get(a.bufferView),
        type: a.componentType,
        count: a.count,
        offset: a.byteOffset || 0,
        stride: view.byteStride || 0,
      };
    }
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    // At corner size the 480px illustration needs downsampling. WebGL 1
    // supports mipmaps on power-of-two textures, including mobile devices.
    const surface = document.createElement('canvas');
    surface.width = 2 ** Math.ceil(Math.log2(image.width));
    surface.height = 2 ** Math.ceil(Math.log2(image.height));
    surface.getContext('2d').drawImage(image, 0, 0, surface.width, surface.height);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, surface);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const morphs = Object.fromEntries(
      mesh.extras.targetNames.map((id, i) => [id, attribute(part.targets[i].POSITION)]),
    );
    const model = {
      texture,
      morphs,
      position: attribute(part.attributes.POSITION),
      uv: attribute(part.attributes.TEXCOORD_0),
      indices: attribute(part.indices, gl.ELEMENT_ARRAY_BUFFER),
    };
    loaded.set(name, model);
    if (name === active) publish();
  }

  function bind(input, attribute, size) {
    gl.bindBuffer(gl.ARRAY_BUFFER, attribute.buffer);
    gl.enableVertexAttribArray(input);
    gl.vertexAttribPointer(input, size, attribute.type, false, attribute.stride, attribute.offset);
  }

  function draw() {
    const model = loaded.get(active);
    if (!usable || !model || document.hidden) return;
    if (canvas.width !== pixels || canvas.height !== pixels) canvas.width = canvas.height = pixels;
    gl.viewport(0, 0, pixels, pixels);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.useProgram(program);
    gl.bindTexture(gl.TEXTURE_2D, model.texture);
    bind(locations.position, model.position, 3);
    bind(locations.uv, model.uv, 2);
    const pose = poses[shape];
    if (pose) bind(locations.delta, model.morphs[pose[0]], 3);
    else {
      gl.disableVertexAttribArray(locations.delta);
      gl.vertexAttrib3f(locations.delta, 0, 0, 0);
    }
    gl.uniform1f(locations.weight, pose ? pose[1] : 0);
    gl.uniform1f(locations.yaw, yaw);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, model.indices.buffer);
    gl.drawElements(gl.TRIANGLES, model.indices.count, model.indices.type, model.indices.offset);
  }

  function tick(now) {
    frame = 0;
    if (!active || document.hidden || !usable || motionPaused) return;
    const dt = lastFrame ? now - lastFrame : 16;
    lastFrame = now;
    yaw += (targetYaw - yaw) * (1 - Math.exp(-dt / 190));
    if (Math.abs(targetYaw - yaw) < 0.00025) yaw = targetYaw;
    draw();
    if (yaw !== targetYaw) frame = requestAnimationFrame(tick);
  }

  function applyCue(value) {
    const next = poses[value] ? value : 'X';
    if (next === shape && !reduce.matches) return;
    shape = next;
    targetYaw = reduce.matches || shape === 'X' ? 0 : (active === 'mira' ? 1 : -1) * 0.039;
    if (reduce.matches) yaw = 0;
    draw();
    if (active && !motionPaused && !frame && yaw !== targetYaw) {
      lastFrame = 0;
      frame = requestAnimationFrame(tick);
    }
  }

  function publish() {
    const ready = active && usable && loaded.has(active);
    canvas.hidden = !ready;
    canvas.dataset.actor = ready ? active : '';
    if (ready) draw();
    canvas.dispatchEvent(new Event('cast-change'));
  }

  function select(name) {
    const wanted = castNames.has(name) ? name : null;
    if (active !== wanted) {
      cancelAnimationFrame(frame);
      frame = 0;
      shape = 'X';
      yaw = targetYaw = 0;
      active = wanted;
      publish();
    }
    if (wanted) prepare(wanted);
  }

  function prepare(wanted) {
    if (!usable || loaded.has(wanted) || pending.has(wanted)) return;
    const revision = generation;
    const task = load(wanted, revision).catch(() => {
      if (active === wanted) publish();
    });
    pending.set(wanted, task);
    task.finally(() => {
      if (revision === generation) pending.delete(wanted);
    });
  }

  try {
    initialize();
  } catch {
    return;
  }
  const resize = new ResizeObserver((entries) => {
    const width = entries[0].contentRect.width;
    if (width > 0) {
      pixels = Math.min(480, Math.max(96, Math.round(width * Math.min(2, devicePixelRatio))));
      draw();
    }
  });
  resize.observe(canvas.parentElement);
  reduce.addEventListener('change', () => {
    const previous = shape;
    shape = null;
    applyCue(previous);
  });
  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    generation++;
    usable = false;
    loaded.clear();
    pending.clear();
    cancelAnimationFrame(frame);
    frame = 0;
    publish();
  });
  canvas.addEventListener('webglcontextrestored', () => {
    try {
      initialize();
      usable = true;
      select(active);
    } catch {
      publish();
    }
  });
  window.AdventureCast = Object.freeze({
    select,
    cue: applyCue,
    setMotionPaused(value) {
      motionPaused = value;
      if (motionPaused) {
        cancelAnimationFrame(frame);
        frame = 0;
      } else if (active && !frame && yaw !== targetYaw) {
        lastFrame = 0;
        frame = requestAnimationFrame(tick);
      }
    },
    ready: (name) => usable && active === name && loaded.has(name),
  });
  // Decode the opening speaker while the language cover is on screen.
  if ('requestIdleCallback' in window) requestIdleCallback(() => prepare('mira'), { timeout: 1000 });
  else setTimeout(() => prepare('mira'), 0);
})();
