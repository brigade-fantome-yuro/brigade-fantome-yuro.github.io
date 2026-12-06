const fs=require('fs'),path=require('path'),vm=require('vm');
const SITE=process.env.SITE?require('path').resolve(process.env.SITE)+'/':require('path').join(__dirname,'../../')+'';
global.self=global;global.location={href:'file://'+SITE+'x.html'};
global.importScripts=(...fs_)=>{for(const f of fs_){const p=(f.startsWith('file://')?f.slice(7):SITE+f).replace(/\?.*$/,'');vm.runInThisContext(fs.readFileSync(p,'utf8'),{filename:p});}};
global.postMessage=(m)=>{global.__last=m};
importScripts('team-worker.js');
module.exports={send:(data)=>{global.onmessage({data});return global.__last.r;}};
