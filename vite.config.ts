import {defineConfig} from 'vite';
import fs from 'node:fs';
const target='https://unsaid-api-testing.sudhu4007.workers.dev';
export default defineConfig({server:{host:'127.0.0.1',strictPort:true,fs:{deny:['**/*secrets*','**/.deployment-host.json','.env*','**/.env*','.testing-secrets.json','**/.testing-secrets.json','**/.git/**','**/.wrangler/**','**/.dev.vars*']},proxy:{'/api':{target,changeOrigin:true,ws:true,configure(proxy){const authorize=(req:any)=>{const secret=JSON.parse(fs.readFileSync('.testing-secrets.json','utf8')).TEST_ACCESS_KEY;req.setHeader('X-Unsaid-Test-Key',secret);};proxy.on('proxyReq',authorize);proxy.on('proxyReqWs',authorize);}}}}});
