"use strict";
const express = require("express");
const fs = require("node:fs");
const path = require("node:path");
function createKwanzaaAudioRouter(options = {}) {
  const router = express.Router();
  const fetchImpl = options.fetchImpl || fetch;
  const html = fs.readFileSync(path.join(__dirname,"../public/kwanzaa/kwanzaa-storybook.html"),"utf8");
  const stories = JSON.parse(html.match(/const stories=(.*?);\nconst requestedDay/s)[1]);
  const pages = stories.flatMap(s => s[4].map((p,i)=>(i===0?s[0]+". "+s[1]+". ":"")+p[0]+". "+p[1]+(i===2?" Think about it. "+s[5]:"")));
  const questHtml = fs.readFileSync(path.join(__dirname,"../public/kwanzaa/kwanzaa-quest.html"),"utf8");
  const quest = JSON.parse(questHtml.match(/const days=(.*?);const \$=/s)[1]);
  const questPages = quest.map(d=>d[2]+". "+d[3]);
  const settings = {voice:"alloy",format:"mp3",speed:0.9,pitch:0};
  const sharedOrigin = "https://prince-of-pan-africa-backend.onrender.com";
  const pending = new Map();
  router.use((req,res,next)=>{
    if(req.get("origin")==="https://garveyfrontend.onrender.com") res.set("Access-Control-Allow-Origin","https://garveyfrontend.onrender.com");
    res.set("Vary","Origin"); next();
  });
  async function generate(page, isQuest=false) {
    const text=(isQuest?questPages:pages)[page-1];
    const secret=process.env.GARVEY_SHARED_AUDIO_SECRET;
    if(!isQuest && secret && process.env.KWANZAA_SHARED_STORAGE==="enabled"){
      try {
        const r=await fetchImpl(sharedOrigin+"/api/shared-audio/garvey/kwanzaa",{method:"POST",headers:{"content-type":"application/json","x-garvey-audio-secret":secret},body:JSON.stringify({page,text}),signal:AbortSignal.timeout(55000)});
        if(r.ok){const data=await r.json();if(/^\/generated-audio\/skill-world\/[a-f0-9]{64}\.mp3$/.test(data.audio_url)){const audio=await fetchImpl(sharedOrigin+data.audio_url,{signal:AbortSignal.timeout(15000)});if(audio.ok)return Buffer.from(await audio.arrayBuffer());}}
      } catch {}
    }
    const headers={"content-type":"application/json"};
    if(process.env.SKILL_WORLD_TTS_TOKEN) headers["x-internal-token"]=process.env.SKILL_WORLD_TTS_TOKEN;
    const r=await fetchImpl(process.env.SKILL_WORLD_TTS_URL||"https://aivoice-wmrv.onrender.com/speak",{method:"POST",headers,body:JSON.stringify({text,...settings}),signal:AbortSignal.timeout(45000)});
    if(!r.ok) throw Error("Voice unavailable");
    return Buffer.from(await r.arrayBuffer());
  }
  async function serve(req,res,isQuest=false){
    const page=Number(req.params.page);
    if(!Number.isInteger(page)||page<1||page>(isQuest?questPages:pages).length)return res.sendStatus(400);
    try{
      const key=(isQuest?"quest:":"story:")+page;
      if(!pending.has(key))pending.set(key,generate(page,isQuest).finally(()=>pending.delete(key)));
      const audio=await pending.get(key);
      if(!audio.length||audio.length>10000000)throw Error("Invalid audio");
      res.set("Cache-Control","no-store").type("audio/mpeg").send(audio);
    }catch{res.status(503).json({error:"narration_unavailable"});}
  }
  router.get("/quest/:page",(req,res)=>serve(req,res,true));
  router.get("/:page",(req,res)=>serve(req,res));
  return router;
}
module.exports={createKwanzaaAudioRouter};
