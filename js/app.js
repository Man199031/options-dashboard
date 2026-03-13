let index="NIFTY"

async function update(){

let data=await loadMetrics(index)

let ce=[]
let pe=[]
let diff=[]

data.forEach(d=>{

ce.push({time:d.time,value:d.ce_total})
pe.push({time:d.time,value:d.pe_total})
diff.push({time:d.time,value:d.oi_diff})

})

ceLine.setData(ce)
peLine.setData(pe)
diffLine.setData(diff)

}

setInterval(update,10000)

update()