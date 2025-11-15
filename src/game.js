
// 从 Phaser 库中导入我们需要的关键类
// 在原生ES模块环境中，我们通常这样引入：
// import { Scene, Game } from ‘phaser’;
// 但为了最简单起见，我们暂时通过全局变量 Phaser 来访问，它在 index.html 中被引入。

// 定义我们的第一个游戏场景
class MainScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MainScene' }); // 给这个场景一个唯一的标识符
    }

    // preload 函数：用于加载图像、声音等资源
    preload() {
        // 加载一个logo，我们用它来测试
        // 从 Phaser 官网加载一个示例图片
        this.load.image('logo', 'https://labs.phaser.io/assets/sprites/phaser3-logo.png');
    }

    // create 函数：在资源加载完成后执行一次，用于初始化游戏对象
    create() {
        // 在屏幕中央 (400, 300) 的位置添加一个图片
        const logo = this.add.image(400, 300, 'logo');

        // 给logo添加一个简单的点击交互
        logo.setInteractive();
        logo.on('pointerdown', () => {
            // 点击后，将场景的背景色随机改变
            this.cameras.main.setBackgroundColor(Math.random() * 0xffffff);
        });

        // 在屏幕上添加一段文字
        this.add.text(400, 500, '你好，Phaser！点击Logo变色。', {
            font: '24px Arial',
            fill: '#000000'
        }).setOrigin(0.5); // 将文字的原点设置为中心，这样位置 (400, 500) 就是文字的中心点
    }

    // update 函数：游戏循环，每一帧都会调用，用于处理实时逻辑（如移动、碰撞检测）
    update() {
        // 我们第一个简单的游戏暂时不需要每帧更新的逻辑
    }
}

// Phaser 游戏的配置对象
const config = {
    type: Phaser.AUTO,
    width: 800,        // 你的游戏设计宽度
    height: 600,       // 你的游戏设计高度
    backgroundColor: '#2c3e50',
    parent: 'game-container',
    scene: MainScene,
    // 添加缩放配置
    scale: {
        mode: Phaser.Scale.FIT,     // 缩放模式：保持比例并适应容器
        autoCenter: Phaser.Scale.CENTER_BOTH, // 在容器中水平和垂直居中
        // 可选：设置最小和最大缩放界限
        min: {
            width: 400,
            height: 300
        },
        max: {
            width: 1600,
            height: 1200
        }
    }
};

// 创建并启动游戏！
const game = new Phaser.Game(config);