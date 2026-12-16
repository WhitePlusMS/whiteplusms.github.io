<script setup lang="ts">
import type {ProductSite} from './types'
import {computed,ref} from 'vue'
import {useData} from 'vitepress'
import InstallCommand from './InstallCommand.vue'

const {theme}=useData<ProductSite>()
defineProps<{zh:boolean}>()
const updating=ref(false)
const install='dsh plugin --profile web add @whiteplusms/dsh-git-graph'
const update='dsh plugin --profile web update @whiteplusms/dsh-git-graph --latest'
const command=computed(()=>updating.value ? update : install)
</script>

<template>
 <div class="install-box" data-ui>
  <p>Git Graph v{{theme.release.version}} · DSH 0.2 / 0.3</p>
  <div class="command-modes" role="group" :aria-label="zh?'选择命令':'Choose command'">
   <button :aria-pressed="!updating" @click="updating=false">{{zh?'安装':'Install'}}</button>
   <button :aria-pressed="updating" @click="updating=true">{{zh?'更新':'Update'}}</button>
  </div>
  <InstallCommand :key="command" :command="command" :zh="zh" :updating="updating"/>
 </div>
</template>
