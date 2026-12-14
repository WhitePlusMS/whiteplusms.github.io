<script setup lang="ts">
import type {ProductSite} from "./types"
import {computed,ref,onMounted} from 'vue'
import {useData,useRouter} from 'vitepress'
import {ArrowRight,ArrowUpRight,Download,Globe,Menu,X,ChevronRight,BookOpen} from 'lucide-vue-next'
import Graph from './Graph.vue'
import Branches from './Branches.vue'
import Install from './Install.vue'

const {theme,page,frontmatter}=useData<ProductSite>()
const requestedPath=ref('/'+page.value.relativePath.replace(/index\.md$/,''))
const zh=computed(()=>requestedPath.value.startsWith('/zh/'))
const base=computed(()=>zh.value?'/zh/dsh-git-graph/':'/dsh-git-graph/')
const router=useRouter()
onMounted(()=>{
  // The address changes before the next Markdown module finishes loading.
  router.onBeforePageLoad=href=>{requestedPath.value=new URL(href,location.href).pathname}
})
const langPath=computed(()=>{
  if(page.value.isNotFound) return '/dsh-git-graph/'
  const path=requestedPath.value
  return zh.value?path.slice(3):'/zh'+path
})
const menu=ref(false),active=ref(0)
const docs=[
 ['install','Installation','安装指南'],['git-history','Commit history','提交历史'],['branches','Branch operations','分支操作'],['diff-review','Diff & review','差异与审阅'],['repositories','Repositories','多仓库'],['comparison','VS Code comparison','与 VS Code 对比'],['faq','FAQ','常见问题'],['changelog','Changelog','更新日志']
]
const demos=[
 ['commit-diff.gif','Explore commit history','浏览提交历史','Follow a branch to its tip. Open a commit and switch from the changed lines to the full file at that revision.','沿分支定位到最新提交，点开文件查看改动行，也能切换到该版本的完整原文。','git-history'],
 ['compare-review.gif','Review a diff','逐个审阅文件','Pick two commits. Open each file to mark it reviewed, then return to the same comparison to continue.','选择两次提交，逐个打开文件标为已阅。下次按相同方向打开比较，就能接着上次的进度。','diff-review'],
 ['merge-direction.png','Merge branches','合并分支','Check the source and destination before merging. Cherry-pick one commit if you only need a single fix.','合并前核对来源分支和接收分支。只需要一处修复时，可以拣选单条提交。','branches'],
 ['repositories.png','Switch repositories','切换仓库','Tell same-named repositories apart by path and open initialized submodules in the same sidebar.','按路径区分同名仓库，也可以在同一个侧栏里打开已初始化的子模块。','repositories']
]
const questions=[
 ['Does the graph need an API key?','看图需要 API Key 吗？','No. The sidebar uses Git on the DSH Host directly, without sending a chat message.','不需要。侧栏直接使用 DSH Host 上的 Git，无需发送聊天消息。'],
 ['Can the AI change my repository?','AI 能通过插件改动仓库吗？','The git_graph tool only reads history, refs and status. The sidebar can write to Git when you run commands such as checkout, merge or push.','模型的 git_graph 工具只读取历史、引用和状态。你在侧栏执行检出、合并或推送时，可以修改仓库。'],
 ['Can I use DSH 0.2?','DSH 0.2 可以安装吗？','For DSH 0.2 starting at 0.2.2-rc.1, choose the 0.2.x install command to pin plugin 1.0.2.','0.2 系列从 0.2.2-rc.1 起可用。选择 0.2.x 安装命令，固定使用插件 1.0.2。']
]
const nav=computed(()=>[[base.value+'#features',zh.value?'功能演示':'Features'],[base.value+'install/',zh.value?'使用指南':'Docs'],[base.value+'faq/','FAQ'],[base.value+'changelog/',zh.value?'更新日志':'Changelog']])

</script>
<template>
<div :class="{home:frontmatter.home,zh}" @keydown.esc="menu=false">
<header><div class="wrap nav">
 <a class="brand" :href="base"><img src="/icon.svg" width="32" height="32" alt="">Git Graph</a>
 <nav :class="{open:menu}"><a v-for="[url,text] in nav" :key="url" :href="url" @click="menu=false">{{text}}</a></nav>
 <div class="right"><a :href="langPath" data-lang :lang="zh?'en':'zh-CN'"><Globe/>{{zh?'EN':'中文'}}</a>
 <a :href="theme.repo" class="gh" aria-label="GitHub"><svg viewBox="0 0 24 24" width="23" height="23" fill="currentColor"><path d="M12 .6a11.7 11.7 0 0 0-3.7 22.8c.59.1.8-.25.8-.56V20.6c-3.25.7-3.94-1.38-3.94-1.38-.53-1.35-1.3-1.71-1.3-1.71-1.06-.73.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.79 2.74 1.27 3.41.97.11-.76.41-1.27.74-1.56-2.6-.3-5.33-1.3-5.33-5.78 0-1.28.46-2.32 1.21-3.14-.12-.3-.52-1.49.12-3.1 0 0 .98-.32 3.22 1.2a11.3 11.3 0 0 1 5.86 0c2.23-1.52 3.21-1.2 3.21-1.2.65 1.61.24 2.8.12 3.1.76.82 1.21 1.86 1.21 3.14 0 4.5-2.74 5.48-5.34 5.77.42.37.79 1.08.79 2.18v3.26c0 .31.21.67.81.55A11.7 11.7 0 0 0 12 .6Z"/></svg></a>
 <button class="toggle" :aria-expanded="menu" :aria-label="zh?'导航':'Navigation'" @click="menu=!menu"><X v-if="menu"/><Menu v-else/></button></div>
</div></header>
<main v-if="frontmatter.home">
<section class="poster">
 <Branches/>
 <div class="intro">
  <a class="release" :href="theme.repo+'/releases/tag/v'+theme.release.version"><i/>v{{theme.release.version}} {{zh?'已发布':'is out'}} <ChevronRight/></a>
  <h1>DSH <span>Git Graph</span></h1>
  <p>{{zh?'Git Graph 是 DeepSeek Harness Web 的图形化 Git 客户端。你可以在侧栏查看提交图、审阅差异、合并分支和推送代码。':'Git Graph is a visual Git client for DeepSeek Harness Web. Review diffs, merge branches and push from the sidebar.'}}</p>
  <div class="actions">
   <a class="primary" href="#install"><Download/>{{zh?'安装插件':'Install plugin'}}</a>
   <a class="secondary" :href="base+'git-history/'"><BookOpen/>{{zh?'使用指南':'Read the docs'}}</a>
  </div>
 </div>
 <Graph :zh="zh"/>
 <p class="note">{{zh?'交互示例 · 使用模拟提交，不会访问本机仓库':'Interactive demo · Sample commits only. Your repositories stay untouched.'}}</p>
</section>
<section class="wrap feature split" id="features">
 <div><h2>{{zh?'从提交图到代码':'Inside the sidebar'}}</h2>
  <div v-for="(d,i) in demos" :key="d[0]" :class="{active:i===active}">
   <button :aria-expanded="i===active" @click="active=i">{{d[zh?2:1]}} <ChevronRight/></button>
   <div v-if="i===active"><p>{{d[zh?4:3]}}</p><a class="link" :href="base+d[5]+'/'">{{zh?'查看操作步骤':'View guide'}} <ArrowRight/></a></div>
  </div>
 </div>
 <figure>
  <a :href="'/media/'+(zh?'zh':'en')+'/'+demos[active][0]" target="_blank" rel="noopener">
   <img :key="demos[active][0]" :src="'/media/'+(zh?'zh':'en')+'/'+demos[active][0]" :alt="demos[active][zh?2:1]" loading="lazy">
  </a>
  <div class="thumbs">
   <button v-for="(d,i) in demos" :key="d[0]" :aria-label="d[zh?2:1]" :aria-pressed="i===active" @click="active=i"><img :src="'/media/'+(zh?'zh':'en')+'/'+d[0]" alt="" loading="lazy"></button>
  </div>
  <figcaption><a :href="'/media/'+(zh?'zh':'en')+'/'+demos[active][0]" target="_blank" rel="noopener">{{zh?'DSH Web 实机演示 · 点击查看原图':'DSH Web · Open full size'}} ↗</a></figcaption>
 </figure>
</section>
<section class="setup" id="install"><div class="wrap split">
 <div><h2>{{zh?'安装 Git Graph':'Install Git Graph'}}</h2><p>{{zh?'先用 dsh --version 核对版本。在装有 Git 和 pnpm 的 DSH Host 上执行命令，然后启动 dsh web。':'Check dsh --version first. Run the command on your DSH Host with Git and pnpm installed, then start dsh web.'}}</p><a :href="base+'install/'" class="link">{{zh?'完整安装指南':'Full install guide'}}<ArrowRight/></a></div>
 <Install :zh="zh"/>
</div></section>
<section class="wrap questions split">
 <div><h2>{{zh?'常见问题':'FAQ'}}</h2><a class="link" :href="base+'faq/'">{{zh?'更多问题':'All questions'}}<ArrowRight/></a></div>
 <div><details v-for="q in questions" :key="q[0]"><summary>{{q[zh?1:0]}}</summary><p>{{q[zh?3:2]}}</p></details></div>
</section>
</main>
<main v-else-if="page.isNotFound" class="wrap article"><h1>404</h1><a class="link" href="/dsh-git-graph/">Git Graph <ArrowRight/></a></main>
<main v-else class="wrap guide">
 <aside><a v-for="d in docs" :key="d[0]" :href="base+d[0]+'/'" :aria-current="page.relativePath.endsWith('/'+d[0]+'/index.md')?'page':undefined">{{d[zh?2:1]}}</a></aside>
 <article class="article"><h1>{{frontmatter.title}}</h1><Install v-if="frontmatter.install" :zh="zh" guide/><Content/></article>
</main>
<footer><div class="wrap"><a href="https://github.com/WhitePlusMS">© WhitePlusMS</a><a :href="theme.repo">GitHub <ArrowUpRight/></a><a href="https://www.npmjs.com/package/@whiteplusms/dsh-git-graph">npm <ArrowUpRight/></a><a href="/plugin-license.txt">MIT</a></div></footer>
</div>
</template>
