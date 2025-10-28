import {React, useState} from 'react';
import Plot from 'react-plotly.js';

function Plotter() {
  //const links = props;
  const [xArray, setXarray] = useState([0, 2, 3]);
  const [yArray, setYarray] = useState([0, 5, 6]);
  const [zArray, setZarray] = useState([0, 3, 5]);
  
  // create some setter functions, etc, etc

  return (
    <Plot
      data={[
        {
          x: xArray,
          y: yArray,
          z: zArray,
          type: 'scatter3d',
          mode: 'lines+markers',
          marker: {color: 'red'},
        },
      ]}
      layout={{width: 500, height: 500, title: 'Links'}} // defines the size of the graph
    />
  );
}

export default Plotter;