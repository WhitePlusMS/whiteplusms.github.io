<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const colors = {
  blue: ['#007cff', '#0bbaff', '#167af9'],
  green: ['#00aa80', '#00d98e', '#02b8a8'],
  pink: ['#ff288a', '#ff5197', '#ff4291'],
}
const branches = [
  { color: 'blue', path: 'M-30 118 C42 118 112 152 112 231V349C112 441 243 402 243 514V806', pulse: 0,
    nodes: [[112,266,'main',320], [156,414,'merge',510]] },
  { color: 'green', path: 'M-20 368 C55 368 112 357 112 266', pulse: 5700,
    nodes: [[68,351,'search',510]] },
  { color: 'pink', path: 'M-40 543 C82 543 82 600 82 600S82 656 172 656H243', pulse: 3100,
    nodes: [[82,600,'v1.0.4',640]] },
  { color: 'green', path: 'M1470 151 C1347 151 1315 218 1315 296V329C1315 430 1195 399 1195 685V710', pulse: 4000,
    nodes: [[1367,178,'feature',210], [1315,302,'merge',390]] },
  { color: 'pink', path: 'M1208 107C1208 209 1315 152 1315 302', pulse: 2200,
    nodes: [[1208,107,'fix',245]] },
  { color: 'blue', path: 'M1460 397C1376 397 1357 450 1357 518V567C1357 653 1293 685 1195 685', pulse: 7200,
    nodes: [[1357,517,'release',760]] },
] as const
const sides = [branches.slice(0,3), branches.slice(3)]
const wires = ref<HTMLDivElement>()
const scale = ref('scale(1)')
const stroke = ref(3.4)
let observer: ResizeObserver | undefined
let poster: HTMLElement | null = null

function resize([{contentRect: {width, height}}]: ResizeObserverEntry[]) {
  if (!width || !height) return
  const radius = Math.max(4.5, Math.min(10, width / 165))
  const sx = width * (width <= 760 ? .69 : 1) / 1440
  scale.value = `scale(${radius / 10 / sx} ${radius / 10 * 830 / height})`
  stroke.value = radius * .39
}

function move(event: PointerEvent) {
  if (event.pointerType !== 'mouse') return
  wires.value?.style.setProperty('--dx', `${(event.clientX / innerWidth - .5) * 12}px`)
  wires.value?.style.setProperty('--dy', `${(event.clientY / innerHeight - .5) * 8}px`)
}
function reset() {
  wires.value?.style.removeProperty('--dx')
  wires.value?.style.removeProperty('--dy')
}
onMounted(() => {
  if (!wires.value) return
  observer = new ResizeObserver(resize)
  observer.observe(wires.value)
  poster = wires.value.parentElement
  poster?.addEventListener('pointermove', move)
  poster?.addEventListener('pointerleave', reset)
})
onUnmounted(() => {
  observer?.disconnect()
  poster?.removeEventListener('pointermove', move)
  poster?.removeEventListener('pointerleave', reset)
})
</script>

<template>
<div ref="wires" class="wires" aria-hidden="true">
  <svg v-for="(lines,side) in sides" :key="side" :class="side ? 'right' : 'left'"
    :viewBox="side ? '1120 0 320 830' : '0 0 320 830'" preserveAspectRatio="none">
    <defs>
      <linearGradient v-for="(palette,name) in colors" :id="'ink-'+side+name" :key="name" x2="0" y2="1">
        <stop v-for="(color,i) in palette" :key="color" :offset="i/2" :stop-color="color"/>
      </linearGradient>
    </defs>
    <g v-for="(line,i) in lines" :key="line.color" :fill="colors[line.color][1]">
      <path :d="line.path" fill="none" :stroke="'url(#ink-'+side+line.color+')'"
        vector-effect="non-scaling-stroke" stroke-linecap="round" pathLength="1"
        :stroke-width="stroke*(i ? .79 : 1)" :style="{animationDelay:(145*i+100*side)+'ms'}"/>
      <g class="pulse" opacity="0">
        <animateMotion :path="line.path" :begin="(1750+line.pulse)+'ms'" dur="9s" repeatCount="indefinite"
          calcMode="linear" keyPoints="0;1;1" keyTimes="0;0.228;1"/>
        <animate attributeName="opacity" :begin="(1750+line.pulse)+'ms'" dur="9s" repeatCount="indefinite"
          values="0;1;1;0;0" keyTimes="0;0.022;0.206;0.228;1"/>
        <g :transform="scale"><circle r="13" opacity=".22"/><circle r="6"/></g>
      </g>
    </g>
    <g v-for="line in lines" :key="'nodes-'+line.color" :fill="colors[line.color][1]">
      <g v-for="[x,y,label,delay] in line.nodes" :key="label" :transform="'translate('+x+' '+y+') '+scale">
        <g class="node" :style="{animationDelay:delay+'ms'}">
          <circle class="halo" r="10" :style="{animationDelay:delay+'ms'}"/>
          <circle class="dot" r="10"/>
          <g class="branch-label" :transform="'translate('+(side ? -110 : 20)+' -16)'">
            <rect width="90" height="32" rx="16" fill="#ffffffed" stroke="#18293820"/>
            <circle cx="14" cy="16" r="3.5"/>
            <text x="24" y="21" font-size="14" font-weight="650" fill="#183045">{{label}}</text>
          </g>
        </g>
      </g>
    </g>
  </svg>
</div>
</template>

<style scoped>
.wires{position:absolute;inset:0 0 auto;height:clamp(720px,58vw,980px);pointer-events:none;z-index:-1}
svg{position:absolute;top:0;width:22.222222%;height:100%;overflow:visible}
.left{left:0}
.right{right:0}
.branch-label,.halo{opacity:0}
.branch-label{transition:opacity .2s}
.dot{transition:transform .24s}
@media (hover:hover) and (min-width:761px){
  .dot{pointer-events:all}
  .node:hover .branch-label{opacity:1}
  .node:hover .dot{transform:scale(1.18)}
}
@media(max-width:760px){
  .wires{height:530px;opacity:.84}
  svg{width:15.333333%}
}
@media(prefers-reduced-motion:no-preference){
  svg{transition:transform .45s ease-out}
  .left{transform:translate(calc(-1 * var(--dx,0px)),var(--dy,0px))}
  .right{transform:translate(var(--dx,0px),var(--dy,0px))}
  path{animation:draw 1.35s ease-out backwards}
  .node{animation:pop .29s cubic-bezier(.22,.94,.5,1.42) both}
  .halo{animation:breathe 3.1s ease-out infinite}
}
@media(prefers-reduced-motion:reduce){.pulse{display:none}}
/* Only dash the paths during entry. Non-scaling strokes measure dashes in screen space. */
@keyframes draw{
  from,to{vector-effect:none;stroke-dasharray:1}
  from{stroke-dashoffset:1}
  to{stroke-dashoffset:0}
}
@keyframes pop{from{transform:scale(0);opacity:0}to{transform:scale(1);opacity:1}}
@keyframes breathe{from{transform:scale(1);opacity:.26}to{transform:scale(2.7);opacity:0}}
</style>
