export interface Skill{id:string;name:string;capability:string;code:string;created:number;used:number;success:number;}
export interface SkillQuery{capability?:string;minSuccessRate?:number;}