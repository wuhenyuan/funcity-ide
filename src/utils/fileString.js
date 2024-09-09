// import { getTcpNoticeWebsocketUrl } from '@/utils/utils.js';

const { VITE_APP_PUBLIC_PATH } = process.env || {};
const { WEB_APP_PUBLIC_PATH } = window.webconfig || {};
const publicPath = WEB_APP_PUBLIC_PATH || VITE_APP_PUBLIC_PATH;

export const fileContent = (title = 'Frontop') => {
  const basePath = './public';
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
                  pointer-events: none;
                }
                .maptalk-class {
                  height: 100%;
                  width: 100%;
                  display: block !important;
                  position: relative;
                  div {
                    position: absolute;
                    height: 100%;
                    width: 100%;
                  }
                }
              </style>
            </head>
            <body>
              <div
                class="maptalk-class"
                id="maptalkContainer"
              >
                <div id="maptalkcanvas" class="maptalks-canvas"></div>
              </div>
              <script>
                console.log(window);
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
  }
];
