<script setup lang="ts">
import { computed, ref, watch, onMounted, onUnmounted } from 'vue'
import { ArrowUpRight, ChevronLeft, ChevronRight, Play, X } from 'lucide-vue-next'
import DemoVideo from './DemoVideo.vue'
import chapters from './chapters.json'
const props=defineProps<{zh:boolean}>()
const selected=ref(0)
const current=computed(()=>chapters[selected.value])
const photo=ref(0)
const viewer=ref<HTMLDialogElement>()
const image=computed(()=>current.value.images[photo.value])
const file=(name:string)=>'/media/'+(props.zh?'zh':'en')+'/'+name
const label=(item:{zh:string,en:string})=>props.zh?item.zh:item.en
function choose(i:number){
 selected.value=i
 photo.value=0
}
function followLink(){
 const index=chapters.findIndex(c=>'#demo-'+c.id===location.hash)
 if(index>=0) choose(index)
}
onMounted(()=>{followLink();window.addEventListener('hashchange',followLink)})
onUnmounted(()=>window.removeEventListener('hashchange',followLink))
function step(delta:number){
 const n=current.value.images.length
 photo.value=(photo.value+delta+n)%n
}
function zoom(index:number){
 photo.value=index
 viewer.value?.showModal()
}
watch(()=>props.zh,()=>viewer.value?.close())
</script>
<template>
<section id="features" class="wrap studio">
 <div class="intro-line"><h2>{{zh?'实机演示':'See Git Graph in action'}}</h2><span>Git Graph 1.2.1 · {{zh?'14 段实录 · 66 张截图':'14 recordings · 66 screenshots'}}</span><a :href="file('full-tour.mp4')" target="_blank" rel="noopener">{{zh?'播放完整演示':'Watch full tour'}} ↗</a></div>
 <div class="stage">
  <select class="mobile-picker" :aria-label="zh?'选择演示':'Choose a recording'" :value="selected" @change="choose(Number(($event.target as HTMLSelectElement).value))">
   <option v-for="(c,i) in chapters" :key="c.id" :value="i">{{i+1}} / {{chapters.length}}　{{label(c)}}</option>
  </select>
  <div class="playlist" :aria-label="zh?'选择演示':'Choose a recording'" role="group">
   <button v-for="(c,i) in chapters" :id="'demo-'+c.id" :key="c.id" :aria-pressed="selected===i" @click="choose(i)">
    <img :src="file(c.id+'.webp')" alt="" loading="lazy" width="56" height="37">
    <span>{{label(c)}}</span><Play v-if="selected===i" :size="15" fill="currentColor"/>
   </button>
  </div>
  <div class="screen">
   <div class="frame">
    <DemoVideo :key="file(current.id)" :src="file(current.id+'.mp4')" :poster="file(current.id+'.webp')" :label="label(current)"/>
   </div>
   <div class="caption">
    <h3>{{label(current)}}</h3>
    <a :href="file(current.id+'.mp4')" target="_blank" rel="noopener">{{zh?'单独播放':'Open video'}} <ArrowUpRight :size="16"/></a>
   </div>
   <p>{{zh?current.descZh:current.descEn}}</p>
   <div class="stills">
    <button v-for="(pic,i) in current.images" :key="pic.id" @click="zoom(i)">
     <img :src="file(pic.id+'.png')" width="1280" height="840" loading="lazy" alt="">
     {{label(pic)}}
    </button>
   </div>
  </div>
 </div>
 <dialog ref="viewer" :aria-label="label(image)" @keydown.left.prevent="step(-1)" @keydown.right.prevent="step(1)" @click.self="viewer?.close()">
  <div class="controls">
   <button @click="step(-1)" :aria-label="zh?'上一张':'Previous'"><ChevronLeft/></button>
   <span>{{photo+1}} / {{current.images.length}} · {{label(image)}}</span>
   <button @click="step(1)" :aria-label="zh?'下一张':'Next'"><ChevronRight/></button>
   <a :href="file(image.id+'.png')" target="_blank" rel="noopener">{{zh?'原图':'Original'}} ↗</a>
   <button @click="viewer?.close()" :aria-label="zh?'关闭':'Close'"><X/></button>
  </div>
  <img :src="file(image.id+'.png')" :alt="label(image)" width="1280" height="840" loading="lazy">
 </dialog>
</section>
</template>
<style scoped>
.studio{padding-block:92px}
.intro-line,.caption,.controls,.playlist button,.caption a{display:flex;align-items:center;gap:10px}
.intro-line,.caption{justify-content:space-between;flex-wrap:wrap}
.intro-line{margin-bottom:32px}
.intro-line a{color:#075dba;font-weight:600}.intro-line h2{margin:0}
.intro-line span,.screen p{color:#465761}
.stage{display:grid;grid-template-columns:265px minmax(0,1fr);gap:42px}
.mobile-picker{display:none}
.playlist{display:grid;align-content:start;gap:5px;max-height:min(78vh,810px);overflow:auto;scrollbar-width:thin;position:sticky;top:24px;padding:4px}
.playlist button{scroll-margin-top:4px}
.playlist button{padding:10px 12px;border-radius:12px;text-align:left;font-weight:600;font-size:16px}
.playlist button:hover{background:#f3f8fb}
.playlist [aria-pressed=true]{background:#dcf7ef;color:#075342}
.playlist img{border-radius:5px;border:1px solid #152b3d18;object-fit:cover}
.playlist svg{margin-left:auto}
.screen{min-width:0}
.frame{padding:clamp(8px,2vw,26px);background:linear-gradient(125deg,#cdfbe8,#dff6ff 55%,#c4e8ff);border-radius:22px}
video{display:block;width:100%;height:auto;aspect-ratio:32/21;border-radius:10px;box-shadow:0 8px 22px #113c5f22}
.caption{margin:22px 0 6px}
.caption h3{font-size:24px}
.caption a{color:#174aca;font-size:15px}
.stills{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(142px,45%),1fr));gap:14px;margin-top:24px}
.stills button{font-size:14px;text-align:left;align-self:start}
.stills img{width:100%;height:auto;border:1px solid #16283624;border-radius:9px;margin-bottom:6px}
.stills button:hover img{border-color:#336dff}
dialog{border:0;padding:0;background:#10191e;color:white;border-radius:14px;margin:auto;width:min(1320px,96vw);max-width:96vw;max-height:94dvh}
dialog::backdrop{background:#0a1425c9}
dialog img{width:100%;height:auto;object-fit:contain;max-height:calc(94dvh - 56px)}
.controls{padding:8px 14px;font-size:14px}
.controls a{margin-left:auto;white-space:nowrap}
.controls button{display:grid;place-items:center;padding:6px}
.controls :is(button,a):hover{color:#81edcc}
@media(max-width:850px){
.studio{padding-block:58px}.stage{grid-template-columns:1fr;gap:18px}
.playlist{display:none}.mobile-picker{display:block;width:100%;border:1px solid #9edacf;border-radius:10px;padding:12px;color:#075342;background:#e6faf3}
.intro-line{margin-bottom:18px}.controls{gap:3px;padding:7px;font-size:12px}
}
</style>
