// Hash Table implementation for O(1) ticket lookup
export class HashTable<T> {
  private table: Map<string, T>;
  
  constructor() {
    this.table = new Map();
  }
  
  // Insert with O(1) average time complexity
  insert(key: string, value: T): void {
    this.table.set(key, value);
  }
  
  // Search with O(1) average time complexity
  search(key: string): T | null {
    return this.table.get(key) || null;
  }
  
  // Delete with O(1) average time complexity
  delete(key: string): boolean {
    return this.table.delete(key);
  }
  
  // Get all entries
  getAll(): T[] {
    return Array.from(this.table.values());
  }
  
  // Get size
  size(): number {
    return this.table.size;
  }
  
  // Check if key exists
  has(key: string): boolean {
    return this.table.has(key);
  }
}

// AVL Tree Node for balanced BST
class AVLNode<T> {
  value: T;
  left: AVLNode<T> | null = null;
  right: AVLNode<T> | null = null;
  height: number = 1;
  
  constructor(value: T) {
    this.value = value;
  }
}

// Balanced Binary Search Tree (AVL Tree) for efficient flight time queries
export class AVLTree<T> {
  private root: AVLNode<T> | null = null;
  private compareFunc: (a: T, b: T) => number;
  
  constructor(compareFunc: (a: T, b: T) => number) {
    this.compareFunc = compareFunc;
  }
  
  private getHeight(node: AVLNode<T> | null): number {
    return node ? node.height : 0;
  }
  
  private getBalance(node: AVLNode<T> | null): number {
    return node ? this.getHeight(node.left) - this.getHeight(node.right) : 0;
  }
  
  private updateHeight(node: AVLNode<T>): void {
    node.height = Math.max(this.getHeight(node.left), this.getHeight(node.right)) + 1;
  }
  
  private rotateRight(y: AVLNode<T>): AVLNode<T> {
    const x = y.left!;
    const T2 = x.right;
    
    x.right = y;
    y.left = T2;
    
    this.updateHeight(y);
    this.updateHeight(x);
    
    return x;
  }
  
  private rotateLeft(x: AVLNode<T>): AVLNode<T> {
    const y = x.right!;
    const T2 = y.left;
    
    y.left = x;
    x.right = T2;
    
    this.updateHeight(x);
    this.updateHeight(y);
    
    return y;
  }
  
  private insertNode(node: AVLNode<T> | null, value: T): AVLNode<T> {
    // Standard BST insertion
    if (!node) return new AVLNode(value);
    
    const cmp = this.compareFunc(value, node.value);
    if (cmp < 0) {
      node.left = this.insertNode(node.left, value);
    } else if (cmp > 0) {
      node.right = this.insertNode(node.right, value);
    } else {
      return node; // Duplicate values not allowed
    }
    
    // Update height
    this.updateHeight(node);
    
    // Get balance factor
    const balance = this.getBalance(node);
    
    // Left Left Case
    if (balance > 1 && this.compareFunc(value, node.left!.value) < 0) {
      return this.rotateRight(node);
    }
    
    // Right Right Case
    if (balance < -1 && this.compareFunc(value, node.right!.value) > 0) {
      return this.rotateLeft(node);
    }
    
    // Left Right Case
    if (balance > 1 && this.compareFunc(value, node.left!.value) > 0) {
      node.left = this.rotateLeft(node.left!);
      return this.rotateRight(node);
    }
    
    // Right Left Case
    if (balance < -1 && this.compareFunc(value, node.right!.value) < 0) {
      node.right = this.rotateRight(node.right!);
      return this.rotateLeft(node);
    }
    
    return node;
  }
  
  // Insert with O(log n) time complexity due to balancing
  insert(value: T): void {
    this.root = this.insertNode(this.root, value);
  }
  
  // Find next value greater than or equal to target
  findNext(target: T): T | null {
    let current = this.root;
    let successor: T | null = null;
    
    while (current) {
      const cmp = this.compareFunc(target, current.value);
      
      if (cmp < 0) {
        successor = current.value;
        current = current.left;
      } else if (cmp > 0) {
        current = current.right;
      } else {
        // Exact match found, return next in-order successor
        if (current.right) {
          let temp = current.right;
          while (temp.left) temp = temp.left;
          return temp.value;
        }
        return successor;
      }
    }
    
    return successor;
  }
  
  // In-order traversal (sorted order)
  inOrder(): T[] {
    const result: T[] = [];
    
    const traverse = (node: AVLNode<T> | null) => {
      if (node) {
        traverse(node.left);
        result.push(node.value);
        traverse(node.right);
      }
    };
    
    traverse(this.root);
    return result;
  }
  
  // Clear the tree
  clear(): void {
    this.root = null;
  }
}
