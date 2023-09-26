import React from 'react'
import _ from 'lodash'
import {
  Chart as ChartJS, ArcElement, Tooltip, Legend,
} from 'chart.js'
import { Doughnut } from 'react-chartjs-2'

ChartJS.register(ArcElement, Tooltip, Legend)

const DoughnutChart = ({ dataChart }) => {
  const dataChartConfig = {
    // labels: _.map(dataChart, (item) => item.name),
    datasets: [
      {
        // label: '%',
        data: _.map(dataChart, (item) => item.weighting),
        backgroundColor: [
          '#DBDBCD',
          '#94C4D2',
          '#0086BB',
          '#00427E',
          '#001B46',
          '#77BFBB',
          '#CCDCDB',
          '#DAC1A2',
          '#E3B172',
          '#EDC68D',
          '#A38A68',
        ],
        borderColor: [
          '#DBDBCD',
          '#94C4D2',
          '#0086BB',
          '#00427E',
          '#001B46',
          '#77BFBB',
          '#CCDCDB',
          '#DAC1A2',
          '#E3B172',
          '#EDC68D',
          '#A38A68',
        ],
        borderWidth: 1,
      },
    ],
  }
  // const getColor = (context) => {
  //   const index = _.findIndex(context.dataset.data, (item) => item === context.raw)
  //   return dataChartConfig.datasets[0].backgroundColor[index]
  // }

  const configchart = {
    plugins: {
      // tooltip: {
      //   interaction: {
      //     mode: 'point',
      //   },
      //   callbacks: {
      //     title(context) {
      //       console.log('🚀 ~ file: index.js:53 ~ title ~ context:', context)

      //       return _.get(context, '[0]formattedValue')
      //     },
      //     labelColor(context) {
      //       const bg = getColor(context)
      //       console.log('🚀 ~ file: index.js:68 ~ labelColor ~ bg:', bg)

      //       return {
      //         borderColor: bg,
      //         backgroundColor: '#f2f',
      //         borderWidth: 2,
      //         borderDash: [2, 2],
      //         borderRadius: 2,
      //       }
      //     },
      //     labelTextColor(context) {
      //       return '#543453'
      //     },
      //   },
      //   backgroundColor: '#000',
      //   titleFont: {
      //     size: 20,
      //   },
      //   titleColor: '#0066ff',
      //   bodyFontColor: '#000',
      //   bodyFontSize: 14,
      //   displayColors: false,
      // },
      tooltip: {
        // Disable the on-canvas tooltip
        enabled: false,

        external(context) {
          // Tooltip Element
          let tooltipEl = document.getElementById('chartjs-tooltip')

          // Create element on first render
          if (!tooltipEl) {
            tooltipEl = document.createElement('div')
            tooltipEl.id = 'chartjs-tooltip'
            tooltipEl.innerHTML = '<table></table>'
            document.body.appendChild(tooltipEl)
          }

          // Hide if no tooltip
          const tooltipModel = context.tooltip
          if (tooltipModel.opacity === 0) {
            tooltipEl.style.opacity = 0
            return
          }

          // Set caret Position
          tooltipEl.classList.remove('above', 'below', 'no-transform')
          if (tooltipModel.yAlign) {
            tooltipEl.classList.add(tooltipModel.yAlign)
          } else {
            tooltipEl.classList.add('no-transform')
          }

          function getBody(bodyItem) {
            return bodyItem.lines
          }

          // Set Text
          if (tooltipModel.body) {
            const titleLines = tooltipModel.title || []
            const bodyLines = tooltipModel.body.map(getBody)

            let innerHtml = '<thead>'

            titleLines.forEach((title) => {
              innerHtml += `<tr><th>${title}</th></tr>`
            })
            innerHtml += '</thead><tbody>'

            bodyLines.forEach((body, i) => {
              const colors = tooltipModel.labelColors[i]
              let style = `background:${colors.backgroundColor}`
              style += `; border-color:${colors.borderColor}`
              style += '; border-width: 2px'
              style += '; padding: 2px 10px'
              const span = `<span style="${style}">${body}%</span>`
              innerHtml += `<tr><td>${span}</td></tr>`
            })
            innerHtml += '</tbody>'

            const tableRoot = tooltipEl.querySelector('table')
            tableRoot.innerHTML = innerHtml
          }

          const position = context.chart.canvas.getBoundingClientRect()
          // const bodyFont = ChartJS.helpers.toFont(tooltipModel.options.bodyFont)

          // Display, position, and set styles for font
          tooltipEl.style.opacity = 1
          tooltipEl.style.position = 'absolute'
          tooltipEl.style.left = `${position.left + window.pageXOffset + tooltipModel.caretX}px`
          tooltipEl.style.top = `${position.top + window.pageYOffset + tooltipModel.caretY}px`
          tooltipEl.style.fontSize = '15px'
          tooltipEl.style.color = '#fff'
          tooltipEl.style.padding = '15px'
          tooltipEl.style.pointerEvents = 'none'
        },
      },
    },
  }
  return (
    <div className='w-[330px]'>
      <Doughnut
        options={configchart}
        data={dataChartConfig} />
    </div>

  )
}

export default DoughnutChart
