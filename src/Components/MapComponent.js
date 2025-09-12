import React from 'react';
import { GoogleMap, LoadScript } from '@react-google-maps/api';

const containerStyle = {
  width: '600px',
  height: '450px'
};

const center = {
  lat: -3.745,
  lng: -38.523
};

function MapComponent() {
  return (
    <LoadScript googleMapsApiKey="AIzaSyCJzQ2vodaa6GPMlbk8KuMq3cLkp7aVG4Q">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={center}
        zoom={10}
      >
        { /* Child components, such as markers, info windows, etc. */ }
        <></>
      </GoogleMap>
    </LoadScript>
  )
}

export default MapComponent;