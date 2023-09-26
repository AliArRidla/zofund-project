import React from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  TimeScale,
} from 'chart.js'
import { Line } from 'react-chartjs-2'
import _ from 'lodash'
import { navigate } from 'gatsby'
import { Spinner } from '../../components'
import 'chartjs-adapter-luxon'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  TimeScale,
  Title,
  Tooltip,
  Legend,
)

const NavView = ({
  data,
  isError,
  // status,
  isLoading,
}) => {
  if (isLoading) {
    return <Spinner loading={isLoading} />
  }
  if (_.isEmpty(data) || isError) {
    navigate('/404/')
  }

  const labels = _.reduce(data, (result, value) => {
    result.push(_.get(value, 'attributes.date'))
    return result
  }, [])
  const dataByDay = _.reduce(data, (result, value) => {
    result.push(_.get(value, 'attributes.nav'))
    return result
  }, [])

  const options = {
    responsive: true,
    layout: {
      padding: 100,
    },
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'NAV',
      },
    },
    scales: {
      x: {
        // type: 'time',
        // time: {
        //   // Luxon format string
        //   tooltipFormat: 'DD T',
        //   // unit: 'day',
        // },
        title: {
          display: true,
          text: 'Date',
        },
      },
      y: {
        min: 0,
        max: 240,
        title: {
          display: true,
          text: 'value',
        },
      },
    },
  }

  // const labels = ['January', 'February', 'March', 'April', 'May', 'June', 'July']

  const dataChart = {
    // labels: [ // Date Objects
    //   newDate(-7),
    //   newDate(-6),
    //   newDate(-5),
    //   newDate(-4),
    //   newDate(-3),
    //   newDate(-2),
    //   newDate(-1),
    //   newDate(0),
    // ],
    labels,
    datasets: [
      {
        label: 'Dataset 1',
        data: dataByDay,
        borderColor: 'rgb(255, 99, 132)',
        backgroundColor: 'rgba(255, 99, 132, 0.5)',
      },
    ],
  }

  return (
    <React.Fragment>
      <p>hello world</p>
      <Line options={options} data={dataChart} />
    </React.Fragment>
  )
}

export default NavView
