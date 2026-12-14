<script setup lang="ts">
import type {ProductSite} from "./types"
import {ref, computed} from 'vue'
import {Copy,Check} from 'lucide-vue-next'
import {useData} from 'vitepress'
const {theme}=useData<ProductSite>()
defineProps<{zh:boolean}>()
const old=ref(false), copied=ref(false), manual=ref(false)
const command=computed(()=> 'dsh plugin --profile web add @whiteplusms/dsh-git-graph'+(old.value?'@1.0.2':''))
const code=ref<HTMLElement>()
async function copy(){
 try{await navigator.clipboard.writeText(command.value); copied.value=true;setTimeout(()=>copied.value=false,2000)}
 catch{window.getSelection()?.selectAllChildren(code.value!);manual.value=true}
}
</script>
<template>
<div class="install-box" data-ui>
 <div class="choices">
  <button v-for="v of [false,true]" :key="String(v)" :aria-pressed="v===old" @click="old=v;copied=manual=false">DSH {{v?'0.2.x':theme.release.dsh}}</button>
 </div>
 <p>{{old?(zh?'仅适用于 0.2 系列中从 0.2.2-rc.1 起的版本。':'For the 0.2 series from 0.2.2-rc.1 onwards.'): (zh?'当前 npm 版本':'Current npm release')+' · v'+theme.release.version}}　Node.js {{old?'≥24.9.0':theme.release.node}}</p>
 <div class="terminal"><code ref="code">{{command}}</code><button @click="copy" :aria-label="zh?'复制安装命令':'Copy install command'"><Check v-if="copied"/><Copy v-else/></button></div>
 <span role="status">{{copied?(zh?'已复制':'Copied'):manual?(zh?'请复制选中的命令':'Copy the selected command'):''}}</span>
</div>
</template>
