const baseURL = 'http://127.0.0.1:8153'
module.exports = {
  use: { baseURL, channel: process.env.CHROME_CHANNEL },
  webServer: { command: 'python3 -m http.server 8153 --bind 127.0.0.1', url: baseURL }
}
