<template>
  <div class="background-board">
    <canvas ref="refCanvas"></canvas>
  </div>
</template>
<script>
export default {
  name: 'background-board',
  props: {
    width: Number,
    height: Number
  },
  mounted() {
    this.initWebGL();
    // this.setupEvents();
    this.resizeCanvas();
    window.addEventListener('resize', this.resizeCanvas);
    this.render();
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.resizeCanvas);
  },
  methods: {
    initWebGL() {
      const canvasEl = this.$refs.refCanvas;
      // const devicePixelRatio = Math.min(window.devicePixelRatio, 2);
      this.pointer = {
        x: 0,
        y: 0,
        tX: 0,
        tY: 0
      };

      const vsSource = `
        precision mediump float;
        varying vec2 vUv;
        attribute vec2 a_position;
        void main() {
          vUv = .5 * (a_position + 1.);
          gl_Position = vec4(a_position, 0.0, 1.0);
        }
      `;

      const fsSource = `
        precision mediump float;
        varying vec2 vUv;
        uniform float u_time;
        uniform float u_ratio;
        uniform vec2 u_pointer_position;
        uniform float u_scroll_progress;
        vec2 rotate(vec2 uv, float th) {
          return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
        }
        float neuro_shape(vec2 uv, float t, float p) {
          vec2 sine_acc = vec2(0.);
          vec2 res = vec2(0.);
          float scale = 8.;
          for (int j = 0; j < 15; j++) {
            uv = rotate(uv, 1.);
            sine_acc = rotate(sine_acc, 1.);
            vec2 layer = uv * scale + float(j) + sine_acc - t;
            sine_acc += sin(layer);
            res += (.5 + .5 * cos(layer)) / scale;
            scale *= (1.2 - .07 * p);
          }
          return res.x + res.y;
        }
        vec3 gradientColor(vec2 uv) {
          vec3 color1 = vec3(0.545, 0.349, 0.906); // #8b58e7
          vec3 color2 = vec3(0.392, 0.172, 0.800); // #642cff
          return mix(color1, color2, uv.x);
      }
        void main() {
          vec2 uv = .5 * vUv;
          uv.x *= u_ratio;
          vec2 pointer = vUv - u_pointer_position;
          pointer.x *= u_ratio;
          float p = clamp(length(pointer), 0., 1.);
          p = .5 * pow(1. - p, 2.);
          float t = .001 * u_time;
          vec3 color = vec3(0.);
          float noise = neuro_shape(uv, t, p);
          noise = 1.2 * pow(noise, 3.);
          noise += pow(noise, 10.);
          noise = max(.0, noise - .5);
          noise *= (1. - length(vUv - .5));
          color = gradientColor(vUv);
          color = color * noise;
          gl_FragColor = vec4(color, noise);
        }
      `;

      const gl = canvasEl.getContext('webgl') || canvasEl.getContext('experimental-webgl');
      if (!gl) {
        alert('WebGL is not supported by your browser.');
        return;
      }

      // eslint-disable-next-line no-shadow
      function createShader(gl, sourceCode, type) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, sourceCode);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          gl.deleteShader(shader);
          return null;
        }
        return shader;
      }

      const vertexShader = createShader(gl, vsSource, gl.VERTEX_SHADER);
      const fragmentShader = createShader(gl, fsSource, gl.FRAGMENT_SHADER);

      // eslint-disable-next-line no-shadow
      function createShaderProgram(gl, vertexShader, fragmentShader) {
        const program = gl.createProgram();
        gl.attachShader(program, vertexShader);
        gl.attachShader(program, fragmentShader);
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
          return null;
        }
        return program;
      }

      this.shaderProgram = createShaderProgram(gl, vertexShader, fragmentShader);
      this.uniforms = this.getUniforms(gl, this.shaderProgram);

      const vertices = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);
      const vertexBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
      gl.useProgram(this.shaderProgram);

      const positionLocation = gl.getAttribLocation(this.shaderProgram, 'a_position');
      gl.enableVertexAttribArray(positionLocation);
      gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
      gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

      this.gl = gl;
    },
    getUniforms(gl, program) {
      const uniforms = {};
      const uniformCount = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
      for (let i = 0; i < uniformCount; i += 1) {
        const uniformName = gl.getActiveUniform(program, i).name;
        uniforms[uniformName] = gl.getUniformLocation(program, uniformName);
      }
      return uniforms;
    },
    render() {
      const currentTime = performance.now();
      this.pointer.x += (this.pointer.tX - this.pointer.x) * 0.5;
      this.pointer.y += (this.pointer.tY - this.pointer.y) * 0.5;

      this.gl.uniform1f(this.uniforms.u_time, currentTime);
      this.gl.uniform2f(
        this.uniforms.u_pointer_position,
        this.pointer.x / window.innerWidth,
        1 - this.pointer.y / window.innerHeight
      );
      this.gl.uniform1f(
        this.uniforms.u_scroll_progress,
        window.pageYOffset / (2 * window.innerHeight)
      );

      this.gl.drawArrays(this.gl.TRIANGLE_STRIP, 0, 4);
      requestAnimationFrame(this.render.bind(this));
    },
    resizeCanvas() {
      const canvasEl = this.$refs.refCanvas;
      // const devicePixelRatio = Math.min(window.devicePixelRatio, 2);
      canvasEl.width = canvasEl.parentElement.offsetWidth || this.width;
      canvasEl.height = canvasEl.parentElement.offsetHeight || this.height;
      this.gl.uniform1f(this.uniforms.u_ratio, canvasEl.width / canvasEl.height);
      this.gl.viewport(0, 0, canvasEl.width, canvasEl.height);
    },
    setupEvents() {
      window.addEventListener('pointermove', this.updateMousePosition);
      window.addEventListener('touchmove', this.updateMousePosition);
      window.addEventListener('click', this.updateMousePosition);
    },
    updateMousePosition(e) {
      const x = e.clientX || e.targetTouches[0].clientX;
      const y = e.clientY || e.targetTouches[0].clientY;
      this.pointer.tX = x;
      this.pointer.tY = y;
    }
  }
};
</script>
<style lang="scss" scoped>
.background-board {
  width: 100%;
  height: 100%;
  pointer-events: none;
  position: absolute;
  top: 0;
  left: 0;
}
</style>
