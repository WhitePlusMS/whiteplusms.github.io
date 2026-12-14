import { writeFileSync, readFileSync } from 'node:fs'
const file = '.vitepress/release.json'
const previous = JSON.parse(readFileSync(file, 'utf8'))
const res = await fetch('https://registry.npmjs.org/@whiteplusms%2fdsh-git-graph/latest',{signal:AbortSignal.timeout(15000)})
if(!res.ok) throw Error('npm returned '+res.status)
const {name,version,engines} = await res.json()
if(name !== '@whiteplusms/dsh-git-graph' || !/^\d+\.\d+\.\d+$/.test(version)) throw Error('Unexpected npm package')
if(engines?.dsh!==previous.dsh || engines?.node!==previous.node) throw Error('Compatibility changed. Review install guides before updating.')
writeFileSync(file, JSON.stringify({...previous,version})+'\n')
