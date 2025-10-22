module.exports = {
  apps: [{
    name: 'classroom-dashboard',
    script: 'npm',
    args: 'start',
    cwd: '/Users/omkothawade/gemini/classroom-dashboard',
    watch: false,
    autorestart: true,
    max_restarts: 10,
    env: {
      NODE_ENV: 'development',
    },
    error_file: './logs/pm2-error.log',
    out_file: './logs/pm2-out.log',
    log_file: './logs/pm2-combined.log',
    time: true,
    merge_logs: true,
    max_memory_restart: '1G'
  }]
};
