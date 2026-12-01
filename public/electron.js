const {app, BrowserWindow} = require('electron');
const url = require('url');
const path = require('path');

function createMainWindow() {
    const mainWindow = new BrowserWindow({
        title: 'Cats&FunFacts',
        width: 400,
        height: 430,
        resizable: false,
        resizable: false,
        titleBarStyle: 'hidden',
    });

    const startUrl = url.format({
        pathname: path.join(__dirname, '../build/index.html'),
        protocol: 'file:',
        slashes: true,
    })

    mainWindow.loadURL(startUrl);

    mainWindow.webContents.on('console-message', (event, details) => {
        console.log(details);
    });
}

app.whenReady().then(createMainWindow)