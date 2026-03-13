const API="https://options-analytics-api-y3az.onrender.com"

async function loadMetrics(index){

let r=await fetch(`${API}/metrics/${index}`)

return r.json()

}