import * as maptalks from 'maptalks-gl';

class DrawTool {
  constructor(viewer) {
    this.viewer = viewer;
    this.map = viewer.map;
    this.map.addEventListener('contextmenu', () => {
      if (this.isEdit) {
        this.undoDistanceTool();
        this.undoAreaTool();
      }
    });
    this.map.addEventListener('mouseup', () => {
      if (this.isEdit) {
        this.mouseType = 'mouseup';
      }
    });
    this.map.addEventListener('dblclick', () => {
      if (this.isEdit) {
        this.mouseType = 'dblclick';
      }
    });
  }

  undoDistanceTool() {
    if (this.distanceTool && this.distanceTool.isEnabled()) {
      this.distanceTool.undo();
    }
  }

  undoAreaTool() {
    if (this.areaTool && this.areaTool.isEnabled()) {
      this.areaTool.undo();
    }
  }

  startDistanceTool() {
    if (!this.distanceTool) {
      this.distanceTool = new maptalks.DistanceTool({
        symbol: {
          lineColor: '#7b3ff0',
          lineWidth: 2
        },
        vertexSymbol: {
          markerType: 'ellipse',
          markerFill: '#642cff',
          // markerLineColor: 'var(--ft-color-black)',
          markerLineWidth: 0,
          markerWidth: 10,
          markerHeight: 10
        },

        labelOptions: {
          textSymbol: {
            textFaceName: 'monospace',
            textFill: '#fff',
            textLineSpacing: 1,
            textHorizontalAlignment: 'right',
            textDx: 15,
            markerLineColor: '#b4b3b3',
            markerFill: 'var(--ft-color-black)'
          },
          boxStyle: {
            padding: [10, 6],
            symbol: {
              markerType: 'square',
              markerFill: 'var(--ft-color-black)',
              markerFillOpacity: 0.9,
              markerLineColor: '#b4b3b3'
            }
          }
        },
        clearButtonSymbol: [
          {
            markerType: 'square',
            markerFill: 'var(--ft-color-black)',
            markerLineColor: '#b4b3b3',
            markerLineWidth: 2,
            markerWidth: 15,
            markerHeight: 15,
            markerDx: 20
          },
          {
            markerType: 'x',
            markerWidth: 10,
            markerHeight: 10,
            markerLineColor: '#fff',
            markerDx: 20
          }
        ],
        formatLabelContent: (e) => {
          const m = e.toFixed(4);
          if (this.mouseType === 'dblclick') {
            return `总长：${m}米`;
          }
          if (this.mouseType === 'mouseup') {
            return `${m}米`;
          }
          if (this.mouseType === 'mousemove') {
            return `左键双击结束测量，右键撤销上一步。总长度:${m}米`;
          }
          return `总长：${m}米`;
        },
        language: 'zh-CN'
      });
      this.distanceTool.on('drawend', () => {
        this.isEdit = false;
        // 恢复eventBus事件
        this.viewer.funcity.layerClickHandle.enable = this.eventBusEnable;
        this.distanceTool.disable();
      });
      this.distanceTool.on('mousemove', () => {
        this.mouseType = 'mousemove';
      });
      // this.distanceTool.orignMouseDown = this.distanceTool._mouseDownHandler;
      this.distanceTool.addTo(this.map);
    }
    this.isEdit = true;
    this.mouseType = 'mousemove';
    // 关闭eventBus事件
    this.eventBusEnable = this.viewer.funcity.layerClickHandle.enable;
    this.viewer.funcity.layerClickHandle.enable = false;
    // 清空所有操作
    if (this.areaTool) {
      this.areaTool.clear();
    }
    this.distanceTool.disable();
    this.distanceTool.clear();
    // 重新开启
    this.distanceTool.enable();
  }

  endDistanceTool() {
    this.distanceTool.remove();
    this.distanceTool = null;
  }

  startAreaTool() {
    if (!this.areaTool) {
      this.areaTool = new maptalks.AreaTool({
        symbol: {
          lineColor: '#7b3ff0',
          lineWidth: 2,
          polygonFill: '#fff',
          polygonOpacity: 0.3
        },
        vertexSymbol: {
          markerType: 'ellipse',
          markerFill: '#642cff',
          // markerLineColor: '#1bbc9b',
          markerLineWidth: 0,
          markerWidth: 10,
          markerHeight: 10
        },
        labelOptions: {
          textSymbol: {
            textFaceName: 'monospace',
            textFill: '#fff',
            textLineSpacing: 1,
            textHorizontalAlignment: 'right',
            textDx: 15
          },
          boxStyle: {
            padding: [10, 6],
            symbol: {
              markerType: 'square',
              markerFill: 'var(--ft-color-black)',
              markerFillOpacity: 0.9,
              markerLineColor: '#b4b3b3'
            }
          }
        },
        clearButtonSymbol: [
          {
            markerType: 'square',
            markerFill: 'var(--ft-color-black)',
            markerLineColor: '#b4b3b3',
            markerLineWidth: 2,
            markerWidth: 15,
            markerHeight: 15,
            markerDx: 22
          },
          {
            markerType: 'x',
            markerWidth: 10,
            markerHeight: 10,
            markerLineColor: '#fff',
            markerDx: 22
          }
        ],
        formatLabelContent: (e) => {
          const m = e.toFixed(4);
          if (this.mouseType === 'dblclick') {
            return `总面积：${m}平方米`;
          }
          if (this.mouseType === 'mouseup') {
            return `${m}平方米`;
          }
          if (this.mouseType === 'mousemove') {
            return `左键双击结束测量，右键撤销上一步。总面积：${m}平方米`;
          }
          return `总面积：${m}平方米`;
        },
        language: ''
      });
      this.areaTool.on('drawend', () => {
        this.isEdit = false;
        // 恢复eventBus事件
        this.viewer.funcity.layerClickHandle.enable = this.eventBusEnable;
        this.areaTool.disable();
      });
      this.areaTool.on('mousemove', () => {
        this.mouseType = 'mousemove';
      });
      this.areaTool.addTo(this.map);
    }
    this.isEdit = true;
    this.mouseType = 'mousemove';
    // 关闭eventBus事件
    this.eventBusEnable = this.viewer.funcity.layerClickHandle.enable;
    this.viewer.funcity.layerClickHandle.enable = false;
    // 清空所有操作
    if (this.distanceTool) {
      this.distanceTool.clear();
    }
    this.areaTool.disable();
    this.areaTool.clear();
    // 重新开启
    this.areaTool.enable();
  }
}

export default DrawTool;
