let prompt = require("prompt-sync")()

class Node {
    constructor(val) {
        this.data = val
        this.left = this.rigth = null
    }
}

class Tree {
    constructor() {
        this.root = null
    }
    buildTree() {
        let data = +prompt("Enter a number ")
        if (data === -1) return null
        let newRoot = new Node(data)
        console.log("enter left child for " + data)
        newRoot.left = this.buildTree()
        console.log("enter right child for " + data)
        newRoot.rigth = this.buildTree()
        return newRoot
    }

    printTree(root) {
        if (root === null) return
        process.stdout.write(root.data + " ")
        this.printTree(root.left)
        this.printTree(root.rigth)
    }
}

let obj = new Tree()

this.root = obj.buildTree()
obj.printTree(this.root)