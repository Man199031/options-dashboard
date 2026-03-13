const chart = LightweightCharts.createChart(
document.getElementById('chart1'),
{ height:400 }
)

const ceLine=chart.addLineSeries({color:"red"})
const peLine=chart.addLineSeries({color:"green"})
const diffLine=chart.addLineSeries({color:"yellow"})