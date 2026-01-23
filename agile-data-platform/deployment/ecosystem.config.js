module.exports = {
  apps: [{
    name: 'agile-data-platform',
    script: 'npx',
    args: 'serve -s dist -p 3002',
    cwd: '/var/www/agile-data-platform',
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '500M',
    env: {
      NODE_ENV: 'production'
    },
    error_file: './logs/err.log',
    out_file: './logs/out.log',
    log_file: './logs/combined.log',
    time: true
  }]
};