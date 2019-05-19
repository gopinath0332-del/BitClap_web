import React, { Component } from "react";
import classnames from "classnames";
import { autobind } from 'core-decorators';
import { css, StyleSheet } from 'aphrodite/no-important';
import ImgsViewer from 'react-images-viewer';
import { LazyLoadImage } from 'react-lazy-load-image-component';

import List from "../view/list/List";

@autobind
class Projects extends Component {
  state = {
    isOpen: false,
    currImg: 0,
    projects: []
  }

  componentDidMount() {
    $.ajax({
      url: "./images/projects/projects.json",
      success: data => {
        data.projects.length > 0 && this.setState({
          projects: data.projects.map(item => ({ src: `./images/projects/${item}` }))
        });
      }
    });
  }

  openImgsViewer(index, event) {
    event.preventDefault()
    this.setState({
      currImg: index,
      isOpen: true,
    });
  }
  closeImgsViewer() {
    this.setState({
      currImg: 0,
      isOpen: false,
    });
  }
  gotoPrev() {
    this.setState({
      currImg: this.state.currImg - 1
    });
  }
  gotoNext() {
    this.setState({
      currImg: this.state.currImg + 1
    });
  }
  gotoImg(index) {
    this.setState({
      currImg: index
    });
  }
  handleClickImg() {
    if (this.state.currImg === this.state.projects.length - 1) return
    this.gotoNext();
  }
  renderGallery(imgs) {
    if (!imgs) return
    const gallery = imgs.map((obj, i) => {
      return (
        <a
          href={obj.src}
          className={css(classes.thumbnail, classes[obj.orientation])}
          key={i}
          onClick={(e) => this.openImgsViewer(i, e)}
        >
          {/* <img src={obj.src} className={css(classes.source)} /> */}
          <LazyLoadImage className={css(classes.source)}
            src={obj.src} />
        </a>
      );
    });

    return (
      <div className={css(classes.gallery)}>
        <List items={gallery} />
      </div>
    );
  }

  render() {
    return (<div className="projects-home row">
      <h2>Projects</h2>
      {this.renderGallery(this.state.projects)}
      <ImgsViewer
        backdropCloseable
        currImg={this.state.currImg}
        imgs={this.state.projects}
        isOpen={this.state.isOpen}
        onClickImg={this.handleClickImg}
        onClickNext={this.gotoNext}
        onClickPrev={this.gotoPrev}
        onClickThumbnail={this.gotoImg}
        onClose={this.closeImgsViewer}
      />
    </div>);
  }
}


const gutter = {
  small: 2,
  large: 4,
};
const classes = StyleSheet.create({
  gallery: {
    marginRight: -gutter.small,
    overflow: 'auto',
    display: "flex",
    flexWrap: "wrap",
    paddingLeft: "1rem",
    maxHeight: "18rem",
    '@media (min-width: 500px)': {
      marginRight: -gutter.large,
    }
  },

  // anchor
  thumbnail: {
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: "row",
    height: "10rem",
    width: "12rem",
    lineHeight: 0,
    paddingRight: gutter.small,
    paddingBottom: gutter.small,
    overflow: 'hidden',

    '@media (min-width: 500px)': {
      paddingRight: gutter.large,
      paddingBottom: gutter.large,
    }
  },

  // orientation
  landscape: {
    width: '30%',
  },
  square: {
    paddingBottom: gutter.large,
    width: '40%',

    '@media (min-width: 500px)': {
      paddingBottom: gutter.large,
    }
  },

  // actual <img />
  source: {
    border: 0,
    display: 'block',
    height: 'auto',
    maxWidth: '100%',
    width: 'auto'
  },
});

export default Projects;
