import type{Skill,SkillQuery}from"./types.js";
let _sk=0;function uid():string{return`skill-${++_sk}`;}
export class SkillEvolver{private skills:Skill[]=[];
 create(name:string,capability:string,code:string):Skill{const s:Skill={id:uid(),name,capability,code,created:Date.now(),used:0,success:0};this.skills.push(s);return s;}
 query(q:SkillQuery={}):Skill[]{let r=[...this.skills];if(q.capability)r=r.filter(s=>s.capability.toLowerCase().includes(q.capability!.toLowerCase()));if(q.minSuccessRate!==undefined)r=r.filter(s=>s.used===0?true:s.success/s.used>=q.minSuccessRate!);return r.sort((a,b)=>b.used-a.used);}
 recordUsage(id:string,success:boolean):boolean{const s=this.skills.find(x=>x.id===id);if(!s)return false;s.used++;if(success)s.success++;return true;}
 evolve(id:string,newCode:string):Skill|undefined{const s=this.skills.find(x=>x.id===id);if(!s)return undefined;s.code=newCode;return s;}
 count():number{return this.skills.length;}}