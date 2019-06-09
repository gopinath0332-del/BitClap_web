import React, { Component } from 'react';

class ContactMap extends Component {
    constructor(props) {
        super(props);
        this.state = {  };
    }
    componentDidMount(){
        this.initmap();
    }
    initmap = () =>{
        const myLocation = new google.maps.LatLng(13.125959, 80.219623);
        const mapOptions = {
            center: myLocation,
            zoom: 16
        };
        const marker = new google.maps.Marker({
            position: myLocation,
            title: "Property Location"
        });
        const map = new google.maps.Map(document.getElementById("map1"),
            mapOptions);
        marker.setMap(map);
    }
    render() {
        return (
            <div id="map1" className="contact_map">     

            </div>
        );
    }
}

export default ContactMap;