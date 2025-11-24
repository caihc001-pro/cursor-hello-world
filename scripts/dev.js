const { spawn } = require('child_process');
const { exec } = require('child_process');

// 启动 Next.js 开发服务器
const nextDev = spawn('next', ['dev'], {
  stdio: 'inherit',
  shell: true
});

// 等待服务器启动后打开浏览器
setTimeout(() => {
  exec('open http://localhost:3000', (error) => {
    if (error) {
      console.error('无法打开浏览器:', error);
    }
  });
}, 3000);

// 处理进程退出
process.on('SIGINT', () => {
  nextDev.kill();
  process.exit();
});

process.on('SIGTERM', () => {
  nextDev.kill();
  process.exit();
});

