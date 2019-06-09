import React, { Component } from 'react';
// eslint-disable-next-line no-unused-vars
import { Tab, Row, Col, Nav } from 'react-bootstrap';
import axios from 'axios';
import './help.scss';


class Help extends Component {
    constructor(props) {
        super(props);
        this.state = { items: [] };
    }
    componentDidMount() {
        axios.get('https://jsonplaceholder.typicode.com/posts').then(respose => {
            console.log(respose);
            var data = respose.data.splice(90);
            let items = data.map((item, i) => {
                return { name: item.title, desc: item.body, id: item.id };
            });
            this.setState({ items: items });
        }).catch(error => {
            console.log(error);
        });
    }
    goTop = () => {
        if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
            document.body.scrollTop = 200;
            document.documentElement.scrollTo({ top: 200, behavior: 'smooth' });
        }
    }
    render() {

        const navLink = (item, key) => {
            let name = item.name;
            return (
                <Nav.Item key={item.id}>
                    <Nav.Link className="my_nav_link" eventKey={item.id} onClick={this.goTop}>{name}</Nav.Link>
                </Nav.Item>
            );
        };

        const tabText = (item) => {
            return (
                <div className="tab_content_outline">
                    <p>{item.desc}</p>
                </div>
            );
        };

        const tabContent = (item, index) => {
            return (
                <Tab.Pane eventKey={item.id}>
                    {tabText(item)}
                </Tab.Pane>
            );
        };

        const loadNav = (item) => {
            return item.map((item, index) => navLink(item, index));
        };

        const loadContent = (item) => {
            return item.map((item, index) => tabContent(item, index));

        };

        return (

            <div className="help_style">
                <div className="banner-image" style={{ backgroundImage: `url(./images/help-banner.png)` }}>
                    <div className="banner-wrapper">
                        <div className="service-title-block text-white text-center">
                            <h1>Help</h1>
                            <p>Lorem Ipsum</p>
                        </div>
                    </div>
                </div>
                <div className="container">
                    <div className="row">
                        <div className="page_header">
                            <h1>Help</h1>
                        </div>
                    </div>
                    <div className="row">
                        <div className="help_body">
                            <Tab.Container id="left-tabs-example" defaultActiveKey={91}>
                                <Row>
                                    <Col sm={3}>
                                        <div className="tab_link">
                                            <Nav variant="pills" className="flex-column">
                                                {loadNav(this.state.items)}
                                            </Nav>
                                        </div>
                                    </Col>
                                    <Col sm={9} className="tab_border">
                                        <div className="tab_content">
                                            <Tab.Content>
                                                {loadContent(this.state.items)}
                                            </Tab.Content>
                                        </div>
                                    </Col>
                                </Row>
                            </Tab.Container>
                        </div>
                    </div>
                </div>
            </div>

        );
    }
}

export default Help;

