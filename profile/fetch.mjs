import {mkdir,writeFile} from 'node:fs/promises';
const token=process.env.GITHUB_TOKEN;
if(!token){console.log('GITHUB_TOKEN is not set; skipping GitHub data fetch.');process.exit(0)}
const c=JSON.parse(await (await import('node:fs/promises')).readFile(new URL('./config.json',import.meta.url),'utf8'));
const query=`query($login:String!){user(login:$login){name followers{totalCount} repositories(first:100,ownerAffiliations:OWNER,orderBy:{field:STARGAZERS,direction:DESC}){totalCount nodes{name stargazerCount primaryLanguage{name} languages(first:20,orderBy:{field:SIZE,direction:DESC}){edges{size node{name}}}}} contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount}}} totalCommitContributions totalPullRequestContributions totalIssueContributions}}}`;
const res=await fetch('https://api.github.com/graphql',{method:'POST',headers:{Authorization:`bearer ${token}`, 'Content-Type':'application/json'},body:JSON.stringify({query,variables:{login:c.username}})});
if(!res.ok)throw new Error(`GitHub API ${res.status}: ${await res.text()}`);
const body=await res.json();if(body.errors)throw new Error(JSON.stringify(body.errors));const u=body.data.user,cc=u.contributionsCollection,calendar=cc.contributionCalendar;
const repos=u.repositories.nodes, totals={commits:cc.totalCommitContributions,prs:cc.totalPullRequestContributions,issues:cc.totalIssueContributions,stars:repos.reduce((n,r)=>n+r.stargazerCount,0),repos:u.repositories.totalCount,followers:u.followers.totalCount};
const languages={};for(const r of repos)for(const e of r.languages.edges)languages[e.node.name]=(languages[e.node.name]||0)+e.size;
const days=calendar.weeks.flatMap(w=>w.contributionDays);let longest=0,run=0,current=0;for(let i=days.length-1;i>=0;i--){if(days[i].contributionCount){run++;if(i===days.length-1||current===i+1)current=i}else{longest=Math.max(longest,run);run=0}}longest=Math.max(longest,run);
const data={fetchedAt:new Date().toISOString(),totals,calendar,days,languages,streak:{current:days.at(-1)?.contributionCount?days.length-current:0,longest}};
await mkdir(new URL('./data/',import.meta.url),{recursive:true});await writeFile(new URL('./data/github.json',import.meta.url),JSON.stringify(data,null,2));console.log('Saved GitHub data.');
