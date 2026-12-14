<script setup lang="ts">
import type {ProductSite} from './types'
import {useData} from 'vitepress'
import InstallCommand from './InstallCommand.vue'

const {theme}=useData<ProductSite>()
defineProps<{zh:boolean}>()
</script>

<template>
 <div class="install-box" data-ui>
  <p>Git Graph v{{theme.release.version}} · DSH 0.2 / 0.3</p>
  <InstallCommand command="dsh plugin --profile web add @whiteplusms/dsh-git-graph" :zh="zh"/>
 </div>
</template>
