<script setup lang="ts">
import {ref} from 'vue'
import {Copy, Check} from 'lucide-vue-next'

const props=defineProps<{command:string; zh:boolean; updating:boolean}>()
const code=ref<HTMLElement>()
const state=ref<'idle'|'copied'|'manual'>('idle')

async function copy(){
 try{
  await navigator.clipboard.writeText(props.command)
  state.value='copied'
  setTimeout(()=>{state.value='idle'},2000)
 }catch{
  if(code.value) window.getSelection()?.selectAllChildren(code.value)
  state.value='manual'
 }
}
</script>

<template>
 <div class="command">
  <div class="terminal">
   <code ref="code">{{command}}</code>
   <button @click="copy" :aria-label="updating ? (zh?'复制更新命令':'Copy update command') : (zh?'复制安装命令':'Copy install command')"><Check v-if="state==='copied'"/><Copy v-else/></button>
  </div>
  <span role="status">{{state==='copied'?(zh?'已复制':'Copied'):state==='manual'?(zh?'请复制选中的命令':'Copy the selected command'):''}}</span>
 </div>
</template>
