import fs from 'node:fs';
import path from 'node:path';
import ExactAIScripts from './exact-ai-scripts';

export default function ExactAIPage(){
 const dir=path.join(process.cwd(),'public','ai-source');
 const body=fs.readFileSync(path.join(dir,'body.html'),'utf8');
 const stylesheets=fs.readFileSync(path.join(dir,'stylesheets.txt'),'utf8').split(/\r?\n/).filter(Boolean);
 return <main id="main" className="evo-exact-ai-page">
  {stylesheets.map(href=><link key={href} rel="stylesheet" href={href}/>)}
  <link rel="stylesheet" href="/ai-source/inline.css"/>
  <div className="evo-exact-ai-body" dangerouslySetInnerHTML={{__html:body}}/>
  <ExactAIScripts/>
 </main>;
}
