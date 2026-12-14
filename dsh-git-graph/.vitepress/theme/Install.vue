<script setup lang="ts">
import type {ProductSite} from './types'
import {ref, computed} from 'vue'
import {useData} from 'vitepress'
import InstallCommand from './InstallCommand.vue'

const {theme}=useData<ProductSite>()
defineProps<{zh:boolean; guide?:boolean}>()
const selected=ref(0)
const command='dsh plugin --profile web add @whiteplusms/dsh-git-graph'
const versions=computed(()=>[
 {...theme.value.release,command},
 {dsh:'>=0.2.2-rc.1 <0.3.0',node:'>=24.9.0',version:'1.0.2',command:command+'@1.0.2'}
])
const current=computed(()=>versions.value[selected.value])
</script>

<template>
 <template v-if="guide">
  <p v-if="zh">在运行 DeepSeek Harness Web 的主机上执行 <code>dsh --version</code> 和 <code>node --version</code>。按下表选择 Git Graph 安装命令。使用兼容的 DSH 0.2 系列时，安装和更新都要指定 <code>@1.0.2</code>。</p>
  <p v-else>Run <code>dsh --version</code> and <code>node --version</code> on the DeepSeek Harness Web host. Choose the matching Git Graph command below. On supported DSH 0.2 releases, keep <code>@1.0.2</code> when installing or updating.</p>
  <table class="compat">
   <caption>{{zh?'DSH 与 Git Graph 版本对照':'Git Graph compatibility by DSH version'}}</caption>
   <thead><tr><th scope="col">{{zh?'运行环境':'Requirements'}}</th><th scope="col">{{zh?'插件版本与安装命令':'Plugin version and install command'}}</th></tr></thead>
   <tbody>
    <tr v-for="v in versions" :key="v.dsh">
     <th scope="row">DSH {{v.dsh}}<br>Node.js {{v.node}}</th>
     <td><strong>Git Graph {{v.version}}</strong><InstallCommand :command="v.command" :zh="zh"/></td>
    </tr>
   </tbody>
  </table>
 </template>
 <div v-else class="install-box" data-ui>
  <div class="choices">
   <button v-for="(v,i) in versions" :key="v.dsh" :aria-pressed="i===selected" @click="selected=i">DSH {{i?'0.2.x':v.dsh}}</button>
  </div>
  <p>{{selected?(zh?'仅适用于 0.2 系列中从 0.2.2-rc.1 起的版本。':'For the 0.2 series from 0.2.2-rc.1 onwards.'): (zh?'当前 npm 版本':'Current npm release')+' · v'+current.version}}　Node.js {{current.node}}</p>
  <InstallCommand :command="current.command" :zh="zh"/>
 </div>
</template>
