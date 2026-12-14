<script setup lang="ts">
import type {ProductSite} from "./types"
import {computed,ref,onMounted,watch} from 'vue'
import {useData,useRouter} from 'vitepress'
import {ArrowRight,ArrowUpRight,Download,Globe,Menu,X,ChevronRight,ChevronDown,BookOpen} from 'lucide-vue-next'
import Graph from './Graph.vue'
import Branches from './Branches.vue'
import Install from './Install.vue'
import DemoVideo from './DemoVideo.vue'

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
const contentsOpen=ref(false)
watch(requestedPath,()=>{contentsOpen.value=false;menu.value=false})
const topics=[
 ['ai-code-review','AI code review','审查 AI 改动','Review an agent’s work across several commits','AI 连续提交了几次，怎样一起审查？'],
 ['git-plugins','Git plugins','Git 插件对比','Compare four Git plugins for DSH','四款 DSH Git 插件怎么选？'],
 ['troubleshooting','Troubleshooting','安装排错','Find a missing sidebar entry','安装后为什么看不到侧栏入口？'],
 ['permissions','Permissions','操作权限','Check which actions can change your repository','哪些操作会修改仓库？']
]
const docs=[
 ['install','Installation','安装指南'],['git-history','Commit history','提交历史'],['branches','Branch operations','分支操作'],
 ['diff-review','Diff & review','差异与审阅'],['repositories','Repositories','多仓库'],...topics,
 ['comparison','From VS Code','从 VS Code 迁移'],['faq','FAQ','常见问题'],['changelog','Changelog','更新日志']
]
const currentGuide=computed(()=>docs.find(([slug])=>page.value.relativePath.endsWith('/'+slug+'/index.md')))
const demos=[
 ['commit-diff.mp4','Explore commit history','浏览提交历史','Follow a branch to its tip. Open a commit and switch from the changed lines to the full file at that revision.','沿分支定位到最新提交，点开文件查看改动行，也能切换到该版本的完整原文。','git-history'],
 ['compare-review.mp4','Review a diff','逐个审阅文件','Pick two commits. Open each file to mark it reviewed, then return to the same comparison to continue.','选择两次提交，逐个打开文件标为已阅。下次按相同方向打开比较，就能接着上次的进度。','diff-review'],
 ['merge-direction.png','Merge branches','合并分支','Check the source and destination before merging. Cherry-pick one commit if you only need a single fix.','合并前核对来源分支和接收分支。只需要一处修复时，可以拣选单条提交。','branches'],
 ['repositories.png','Switch repositories','切换仓库','Tell same-named repositories apart by path and open initialized submodules in the same sidebar.','按路径区分同名仓库，也可以在同一个侧栏里打开已初始化的子模块。','repositories']
]
const media=(file:string)=>'/media/'+(zh.value?'zh':'en')+'/'+file
const preview=(file:string)=>media(file.replace(/\.mp4$/,'.webp'))
const selectedMedia=computed(()=>media(demos[active.value][0]))
const questions=[
 ['How do I review several commits from an AI agent?','AI 连续提交了几次，怎样一起看？',
  'In Git Graph, select the commit just before the task. Hold Ctrl (Cmd on macOS) and select the last commit. The comparison shows all changes between those two versions, including edits by other people.',
  '在 Git Graph 中先选任务开始前的提交，再按住 Ctrl（macOS 用 Cmd）点最后一次提交。逐个打开文件就能看两版之间的差异，其中也可能包含其他人的改动。'],
 ['Do I need an API key to view Git history?','查看提交历史需要 API Key 吗？',
  'No. Git Graph reads the repository with Git on the DSH Host. You can browse commits and file changes without sending a chat message.',
  '不需要。Git Graph 直接调用 DSH 主机上的 Git，打开侧栏就能查看提交和文件差异，无需发送聊天消息。'],
 ['Can the AI push code through Git Graph?','AI 能通过 Git Graph 推送代码吗？',
  'No. The git_graph tool only reads history, refs and status. You can run Git commands such as merge and push in the sidebar. Other tools have separate permissions.',
  '不能。模型使用的 git_graph 工具只能查询历史、引用和状态。你可以在侧栏手动合并或推送，其他工具的权限需要单独确认。'],
 ['Why don’t I see a teammate’s latest commit?','刷新后为什么看不到同事的提交？',
  'Refresh reads the local repository. Use Fetch from all remotes in Git Graph to update remote references, then check the remote branch. Pull only when you want to integrate the changes.',
  '刷新只会重新读取本地仓库。在 Git Graph 里点「从所有远端获取」，再查看对应的远端分支。需要把这些改动合入当前分支时再拉取。'],
 ['Do I need a different plugin for each DSH version?','不同版本的 DSH 需要分别安装吗？',
  'No. Git Graph 1.0.5 supports DSH 0.2 and 0.3 starting at 0.2.0-rc.1. Use the same install command and restart DSH Web after updating.',
  '不用。Git Graph 1.0.5 支持 DSH 0.2 和 0.3 系列，最低版本为 0.2.0-rc.1。两者使用同一条安装命令，更新后重启 DSH Web 即可。']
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
  <p>{{zh?'Git Graph 是 DeepSeek Harness Web 的开源 Git 插件。在 DSH 对话旁查看提交图，逐个文件审查 AI 的改动，再合并分支、推送代码。':'Git Graph is an open-source Git plugin for DeepSeek Harness Web. In the DSH sidebar, browse commits, review AI edits file by file, merge branches and push.'}}</p>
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
  <DemoVideo v-if="selectedMedia.endsWith('.mp4')" :key="selectedMedia" :src="selectedMedia"
   :poster="preview(demos[active][0])" :label="demos[active][zh?2:1]"/>
  <a v-else :href="selectedMedia" target="_blank" rel="noopener">
   <img :key="selectedMedia" :src="selectedMedia" :alt="demos[active][zh?2:1]" loading="lazy">
  </a>
  <div class="thumbs">
   <button v-for="(d,i) in demos" :key="d[0]" :aria-label="d[zh?2:1]" :aria-pressed="i===active" @click="active=i"><img :src="preview(d[0])" alt="" loading="lazy"></button>
  </div>
  <figcaption><a :href="selectedMedia" target="_blank" rel="noopener">{{zh?'Git Graph 1.0.0 实机演示 · 单独打开':'Git Graph 1.0.0 in DSH Web · Open full size'}} ↗</a></figcaption>
 </figure>
</section>
<section class="setup" id="install"><div class="wrap split">
 <div><h2>{{zh?'安装 Git Graph':'Install Git Graph'}}</h2><p>{{zh?'在运行 DSH Web 的主机上准备好 Git 和 pnpm。停止 Web 服务，执行安装命令，再运行 dsh web。':'Install Git and pnpm on the DSH Host. Stop DSH Web, run the install command, then start dsh web.'}}</p><a :href="base+'install/'" class="link">{{zh?'完整安装指南':'Full install guide'}}<ArrowRight/></a></div>
 <Install :zh="zh"/>
</div></section>
<section class="wrap topics split">
 <div><h2>{{zh?'使用指南':'Practical guides'}}</h2>
  <a class="link" :href="base+'comparison/'">{{zh?'从 VS Code 迁移':'Moving from VS Code'}} <ArrowRight/></a>
 </div>
 <div>
  <a v-for="topic in topics" :key="topic[0]" :href="base+topic[0]+'/'">{{topic[zh?4:3]}} <ArrowRight aria-hidden="true"/></a>
 </div>
</section>
<section class="wrap questions split" id="faq">
 <div><h2>{{zh?'常见问题':'FAQ'}}</h2><a class="link" :href="base+'faq/'">{{zh?'更多问题':'All questions'}}<ArrowRight/></a></div>
 <div><details v-for="q in questions" :key="q[0]"><summary>{{q[zh?1:0]}}</summary><p>{{q[zh?3:2]}}</p></details></div>
</section>
</main>
<main v-else-if="page.isNotFound" class="wrap article"><h1>404</h1><a class="link" href="/dsh-git-graph/">Git Graph <ArrowRight/></a></main>
<main v-else class="wrap guide">
 <aside :aria-label="zh?'指南目录':'Guide contents'" @keydown.esc="contentsOpen=false">
  <button class="toc-toggle" :aria-expanded="contentsOpen" aria-controls="guide-links" @click="contentsOpen=!contentsOpen">
   <BookOpen aria-hidden="true"/>{{zh?'指南目录':'Guide contents'}}<ChevronDown aria-hidden="true"/>
  </button>
  <div id="guide-links" :class="{open:contentsOpen}">
   <a v-for="d in docs" :key="d[0]" :href="base+d[0]+'/'" :aria-current="currentGuide===d?'page':undefined" @click="contentsOpen=false">{{d[zh?2:1]}}</a>
  </div>
 </aside>
 <article class="article">
  <div class="crumbs" role="navigation" :aria-label="zh?'面包屑导航':'Breadcrumb'"><a :href="base">Git Graph</a><ChevronRight aria-hidden="true"/>{{currentGuide?.[zh?2:1]}}</div>
  <h1>{{frontmatter.title}}</h1>
  <div class="byline">
   <a href="https://github.com/WhitePlusMS" rel="author">WhitePlusMS</a>
   <time :datetime="frontmatter.updated">{{zh?'更新于':'Updated'}} {{frontmatter.updated}}</time>
   <a :href="theme.repo+'/tree/v'+frontmatter.version">{{zh?'参考版本':'Documented version'}} {{frontmatter.version}}</a>
  </div>
  <Install v-if="frontmatter.install" :zh="zh"/><Content/>
  <div class="sources">
   <a :href="theme.repo+'/blob/v'+frontmatter.version+(zh?'/README.zh.md':'/README.md')">{{zh?'版本文档':'Versioned README'}}</a>
   <a :href="theme.repo+'/releases/tag/v'+frontmatter.version">{{zh?'发布记录':'Release notes'}}</a>
   <a :href="theme.repo+'/issues'">{{zh?'反馈问题':'Report an issue'}}</a>
  </div>
 </article>
</main>
<footer><div class="wrap"><a href="https://github.com/WhitePlusMS">© WhitePlusMS</a><time v-if="frontmatter.home" :datetime="frontmatter.updated">{{zh?'更新于':'Updated'}} {{frontmatter.updated}}</time><a :href="theme.repo">GitHub <ArrowUpRight/></a><a href="https://www.npmjs.com/package/@whiteplusms/dsh-git-graph">npm <ArrowUpRight/></a><a href="/plugin-license.txt">MIT</a></div></footer>
</div>
</template>
