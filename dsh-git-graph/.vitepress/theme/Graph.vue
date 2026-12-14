<script setup lang="ts">
import { computed,ref,nextTick } from 'vue'
import { GitBranch,FolderGit2,ChevronDown,Search,Maximize2,Minimize2,X,FileCode2,Tag } from 'lucide-vue-next'
const props=defineProps<{zh:boolean}>()
const diff = ref<HTMLElement>()
const search = ref<HTMLInputElement>()
async function choose(i:number){
 selected.value=i===selected.value?-1:i
 await nextTick()
 diff.value?.scrollIntoView({block:'nearest'})
}
async function find(){
 if(searching.value) return reset()
 searching.value=true
 await nextTick()
 search.value?.focus()
}
const branch=ref(''), query=ref(''), searching=ref(false), expanded=ref(false), selected=ref(-1)
const commits=[
  ['main','Merge branch ‘feature/search’','Alex Chen','a18f93c','2m','src/App.vue','<Toolbar />','<Toolbar searchable />'],
  ['feature/search','Add fuzzy search to the command palette','Mia Park','9bc042a','14m','src/search.ts','return items.filter(exact)','return items.filter(fuzzy)'],
  ['','Remember the last selected repository','Alex Chen','e6bf721','26m','src/session.ts','return root','return savedRepo ?? root'],
  ['fix/sidebar','Fix sidebar width on smaller screens','Lena Wu','c8a741e','1h','src/sidebar.css','width: 520px','width: min(520px, 100%)'],
  ['','Highlight matching text in results','Mia Park','a7dd805','2h','src/Results.vue','<span>{{ name }}</span>','<Match :value="name" />'],
  ['','Keep the file list visible on resize','Lena Wu','7e4459d','3h','src/files.css','overflow: hidden','overflow: auto'],
  ['v1.0.0','Release the first version','Alex Chen','de002f1','5h','package.json','"version": "0.9.0"','"version": "1.0.0"']
]
const labels=['main','feature/search','fix/sidebar']
const ancestry=[[0,1,2,4,6],[1,4,6],[3,5,6]]
const colors=['#098ffc','#00bb7d','#f03398']
const lanes=[0,1,0,2,1,2,0]
// Each track follows one parent chain, including the shared merge and fork.
const tracks=[[0,2,6],[0,1,4,6],[3,5,6]]
const rowHeight=50
const rows=computed(()=>commits.map((row,i)=>({row,i})).filter(({row,i})=>
  (!branch.value||ancestry[labels.indexOf(branch.value)].includes(i)) &&
  row.slice(0,4).join(' ').toLowerCase().includes(query.value.trim().toLowerCase())))
const nodes=computed(()=>{
 const active=[...new Set(rows.value.map(({i})=>lanes[i]))].sort()
 return rows.value.map(({i},index)=>({
  i, x:24+29*active.indexOf(lanes[i]), y:(index+0.5)*rowHeight, color:colors[lanes[i]]
 }))
})
const edges=computed(()=>tracks.flatMap((track,lane)=>{
 const chain=nodes.value.filter(node=>track.includes(node.i))
 if(!chain.some(node=>lanes[node.i]===lane)) return []
 return chain.slice(1).map((end,index)=>{
  const start=chain[index]
  const dashed=track.indexOf(end.i)>track.indexOf(start.i)+1
  const d=start.x===end.x
   ? `M${start.x} ${start.y}V${end.y}`
   : `M${start.x} ${start.y}C${start.x} ${start.y+28} ${end.x} ${end.y-28} ${end.x} ${end.y}`
  return {d,dashed,color:colors[lane]}
 })
}))
function reset(){selected.value=-1;searching.value=false;query.value=''}
function escape(){if(selected.value>=0) selected.value=-1
else if(searching.value) reset()
else expanded.value=false}
</script>

<template>
<div class="preview" :class="{expanded}" data-ui @keydown.esc="escape">
 <div class="window">
  <div class="bar">
    <span class="lights" aria-hidden="true"><i/><i/><i/></span>
    <span class="window-name"><img width="18" height="18" src="/icon.svg" alt="">dsh-git-graph</span>
    <button :aria-label="expanded?(props.zh?'退出放大':'Restore'):(props.zh?'放大示例':'Expand demo')" @click="expanded=!expanded"><Minimize2 v-if="expanded"/><Maximize2 v-else/></button>
  </div>
  <div class="tools">
   <span class="repo"><FolderGit2/>frontend/shared</span>
   <label><GitBranch/>{{ branch || (zh?'所有分支':'All branches') }}<ChevronDown/>
    <select v-model="branch" :aria-label="zh?'筛选分支':'Filter branches'" @change="reset">
     <option value="">{{ zh?'所有分支':'All branches' }}</option><option v-for="name in labels" :key="name">{{name}}</option>
    </select>
   </label>
   <span class="hint">{{zh?'点击提交查看差异':'Select a commit to see its diff'}}</span>
   <button :aria-label="zh?'搜索提交':'Search commits'" @click="find"><X v-if="searching"/><Search v-else/></button>
  </div>
  <input ref="search" v-if="searching" v-model="query" type="search" :aria-label="zh?'关键词':'Query'" :placeholder="zh?'搜索提交、作者或哈希':'Search by commit, author or hash'" @input="selected=-1">
  <div class="columns head"><span>{{zh?'图谱':'Graph'}}</span><span>{{zh?'提交说明':'Commit message'}}</span><span>{{zh?'作者':'Author'}}</span><span>{{zh?'时间':'Date'}}</span><span>{{zh?'哈希':'Commit'}}</span></div>
  <div class="history" :style="{'--row-height':rowHeight+'px'}">
   <svg v-if="nodes.length" class="lanes" width="104" :height="nodes.length*rowHeight" aria-hidden="true">
    <g fill="none" stroke-width="3">
     <path v-for="edge in edges" :key="edge.d" :stroke="edge.color" :d="edge.d" :stroke-dasharray="edge.dashed?'5 4':undefined"/>
    </g>
    <circle v-for="node in nodes" :key="node.i" :cx="node.x" :cy="node.y" :r="selected===node.i?8:5.8" :fill="node.color" stroke="white" stroke-width="1.4"/>
   </svg>
   <button v-for="{row,i} in rows" :key="i" class="columns entry" :aria-pressed="selected===i" @click="choose(i)">
    <span aria-hidden="true"></span>
    <span class="subject"><b v-if="row[0]" :class="'ref r'+i"><Tag v-if="i===6"/><GitBranch v-else/>{{row[0]}}</b><span>{{row[1]}}</span></span>
    <span><b class="avatar" :style="{background:colors[lanes[i]]}">{{row[2][0]}}</b>{{row[2]}}</span><span>{{row[4]}}</span><code>{{row[3]}}</code>
   </button>
   <p v-if="!rows.length">{{zh?'未找到提交':'No matching commits'}}</p>
   <aside ref="diff" v-if="selected>=0" class="diff">
    <div><FileCode2/>{{commits[selected][5]}}<button :aria-label="zh?'关闭差异':'Close diff'" @click="selected=-1"><X/></button></div>
    <code>− {{commits[selected][6]}}</code><code>+ {{commits[selected][7]}}</code>
   </aside>
  </div>
 </div>
</div>
</template>
