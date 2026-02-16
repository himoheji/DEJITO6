const { app, BrowserWindow, Menu, ipcMain } = require('electron');

let win;

function createWindow() {
  win = new BrowserWindow({
    width: 400,
    height: 180,
    frame: false, // 枠なし
    resizable: true,
    alwaysOnTop: true,
    transparent: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  win.loadFile('index.html');

  // 右クリックメニューの設定
  win.webContents.on('context-menu', () => {
    const template = [
      {
        label: '常に最前面',
        type: 'checkbox',
        checked: win.isAlwaysOnTop(),
        click: () => win.setAlwaysOnTop(!win.isAlwaysOnTop())
      },
      { type: 'separator' },
      { label: '終了', click: () => app.quit() }
    ];
    const menu = Menu.buildFromTemplate(template);
    menu.popup();
  });
}

// 【重要】自作ドラッグ移動の命令を受け取る
ipcMain.on('move-window', (event, delta) => {
  const pos = win.getPosition();
  win.setPosition(pos[0] + delta.x, pos[1] + delta.y);
});

// ダブルクリックでのサイズ切り替え
ipcMain.on('toggle-size', () => {
  if (!win.isMaximized()) {
    win.maximize();
  } else {
    win.unmaximize();
    win.setSize(400, 180); 
  }
});

app.whenReady().then(createWindow);