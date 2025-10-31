# PM2 Management Commands

## Overview
Your Expo development server is now managed by PM2, which provides:
- Automatic restarts on crashes
- Process monitoring
- Log management
- No more manual reconnection needed when editing code

## Common Commands

### View Status
```bash
pm2 status
```

### View Logs (Live)
```bash
pm2 logs classroom-dashboard
```

### View Last 100 Log Lines
```bash
pm2 logs classroom-dashboard --lines 100 --nostream
```

### Restart Server
```bash
pm2 restart classroom-dashboard
```

### Stop Server
```bash
pm2 stop classroom-dashboard
```

### Start Server
```bash
pm2 start classroom-dashboard
```

### Delete from PM2
```bash
pm2 delete classroom-dashboard
```

### Restart from Config File
```bash
pm2 start ecosystem.config.js
```

### View Detailed Info
```bash
pm2 show classroom-dashboard
```

### Monitor in Real-time
```bash
pm2 monit
```

## Auto-Start on System Boot (Optional)

If you want PM2 to automatically start your server when your computer boots, run:
```bash
sudo env PATH=$PATH:/Users/omkothawade/.nvm/versions/node/v22.20.0/bin /Users/omkothawade/.nvm/versions/node/v22.20.0/lib/node_modules/pm2/bin/pm2 startup launchd -u omkothawade --hp /Users/omkothawade
```

## Logs Location
- Combined logs: `./logs/pm2-combined.log`
- Output logs: `./logs/pm2-out.log`
- Error logs: `./logs/pm2-error.log`

## Troubleshooting

### Server Not Responding
```bash
pm2 restart classroom-dashboard
```

### Clear Cache and Restart
```bash
pm2 stop classroom-dashboard
rm -rf .expo node_modules/.cache
pm2 start classroom-dashboard
```

### Port Already in Use
```bash
lsof -ti:8081 | xargs kill -9
pm2 restart classroom-dashboard
```

## Current Status
Your server is running on: http://localhost:8081
