// import { getTcpNoticeWebsocketUrl } from '@/utils/utils.js';
// import { getActive } from '@/utils/auth';

const { VITE_APP_PUBLIC_PATH } = process.env || {};
const { WEB_APP_PUBLIC_PATH } = window.webconfig || {};
const publicPath = WEB_APP_PUBLIC_PATH || VITE_APP_PUBLIC_PATH;

export const fileContent = (title = 'Frontop') => {
  const basePath = './public';
  // const userInfo = getActive('userInfo') || {};
  return `<!DOCTYPE html>
          <html lang="en">
            <head>
              <meta charset="utf-8" />
              <meta http-equiv="X-UA-Compatible" content="IE=edge" />
              <meta name="viewport" content="width=device-width,initial-scale=1.0" />
              <link rel="icon" href="${basePath}/favicon.svg" />
              <meta http-equiv="Pragma" content="no-cache" />
              <meta http-equiv="Cache-Control" content="no-cache" />
              <meta http-equiv="Expires" content="0" />
              <script src="./view.js"></script>
              <script src="${basePath}/funcity-ide/ftcity.js"></script>
              <link rel="stylesheet" href="${basePath}/components/style.css" />
              <link rel="stylesheet" href="${basePath}/lib/style.css" />
              <script src="${basePath}/cdn/vue/3.3.4/vue.global.min.js" charset="utf-8"></script>
              <script src="${basePath}/cdn/vuex/4.0.0/vuex.global.min.js" charset="utf-8"></script>
              <script src="${basePath}/components/components.umd.js"></script>
              <script src="${basePath}/lib/index.umd.js"></script>
              <title>${title}</title>
              <style>
                * {
                  padding: 0;
                  margin: 0;
                  text-decoration: unset;
                }
                html,
                body {
                  height: 100vh;
                  width: 100vw;
                  overflow: hidden;
                }
                .maptalk-class {
                  height: 100%;
                  width: 100%;
                  display: block !important;
                  position: relative;
                }
                .cityView {
                  width: 100vw;
                  height: 100vh;
                }
                .maptalks-canvas {
                  width: 100%;
                  height: 100%;
                }
                .mapInfo {
                  position: fixed;
                  bottom: 0;
                  padding: 5px 10px;
                  color: #fbfbfb;
                  font-size: 12px;
                  overflow: visible;
                  left: 50%;
                  transform: translateX(-50%);
                  background: #101314;
                  border-top-left-radius: 4px;
                  border-top-right-radius: 4px;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  div {
                    padding-right: 20px;
                  }
                }
              </style>
            </head>
            <body>
              <div
                class="maptalk-class cityView"
                id="frontopApp"
              >
                <frontop-cloud :option="option"></frontop-cloud>
              </div>
              <script>
                const app = Vue.createApp({
                  data() {
                    return {
                      option: option
                    };
                  },
                  components: {
                    frontopCloud: window.frontopCloud,
                    components: components
                  }
                });
                app.use(frontopCloud, components.install(app));
                app.mount("#frontopApp");
              </script>
            </body>
          </html>`;
};

/**
 * public 下的公共包
 * @return Array
 */
export const publicFileList = [
  {
    filename: 'ftcity.js',
    filedir: 'public/funcity-ide',
    filepath: `${publicPath}funcity-ide/src/ftcity.js`
  },
  {
    filename: 'favicon.svg',
    filedir: 'public',
    filepath: `${publicPath}favicon.svg`
  },
  {
    filename: 'style.css',
    filedir: 'public/components',
    filepath: `${publicPath}components/style.css`
  },
  {
    filename: 'style.css',
    filedir: 'public/lib',
    filepath: `${publicPath}lib/style.css`
  },
  {
    filename: 'components.umd.js',
    filedir: 'public/components',
    filepath: `${publicPath}components/components.umd.js`
  },
  {
    filename: 'index.umd.js',
    filedir: 'public/lib',
    filepath: `${publicPath}lib/index.umd.js`
  }
];

export const skytexture = [
  '/assets/scene/skyTextures/owenScrambledNoise.png',
  '/assets/scene/skyTextures/rankingTile8SPP.png',
  '/assets/scene/skyTextures/scramblingTile8SPP.png',
  '/assets/scene/skyTextures/stars/stars_px.jpg',
  '/assets/scene/skyTextures/stars/stars_nx.jpg',
  '/assets/scene/skyTextures/stars/stars_py.jpg',
  '/assets/scene/skyTextures/stars/stars_ny.jpg',
  '/assets/scene/skyTextures/stars/stars_pz.jpg',
  '/assets/scene/skyTextures/stars/stars_nz.jpg',
  '/assets/scene/skyTextures/moon/moon_px.jpg',
  '/assets/scene/skyTextures/moon/moon_nx.jpg',
  '/assets/scene/skyTextures/moon/moon_py.jpg',
  '/assets/scene/skyTextures/moon/moon_ny.jpg',
  '/assets/scene/skyTextures/moon/moon_pz.jpg',
  '/assets/scene/skyTextures/moon/moon_nz.jpg',
  '/assets/scene/skyTextures/worleyNoise.icon',
  '/assets/scene/skyTextures/perlinNoise.icon'
];
