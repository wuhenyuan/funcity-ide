import { Object3D } from 'three';

export class SceneGraphWalker {
  /**
   * 前序遍历 (先父后子)
   * 用途: 初始化, 依赖注入, 向下广播
   * @param node 起始节点
   * @param action 对每个节点执行的操作，返回 false 则停止遍历该分支
   */
  static traversePreOrder(node: Object3D, action: (node: Object3D) => boolean | void): void {
    if (action(node) === false) {
      return;
    }
    for (const child of node.children) {
      SceneGraphWalker.traversePreOrder(child, action);
    }
  }

  /**
   * 后序遍历 (先子后父)
   * 用途: 销毁 (dispose), 聚合计算
   * @param node 起始节点
   * @param action 对每个节点执行的操作
   */
  static traversePostOrder(node: Object3D, action: (node: Object3D) => void): void {
    for (const child of node.children) {
      SceneGraphWalker.traversePostOrder(child, action);
    }
    action(node);
  }

  /**
   * 向上冒泡
   * 用途: 事件冒泡, 通知上层
   * @param startNode 起始节点
   * @param action 对每个节点执行的操作，返回 false 则停止冒泡
   */
  static bubble(startNode: Object3D, action: (node: Object3D) => boolean | void): void {
    let currentNode: Object3D | null = startNode;
    while (currentNode) {
      if (action(currentNode) === false) {
        break;
      }
      currentNode = currentNode.parent;
    }
  }
}
