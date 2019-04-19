import React, { Component, Fragment } from "react";
import Pagination from "react-js-pagination";
import { autobind } from 'core-decorators';
import "./list.scss";

@autobind
class List extends Component {
  constructor(props) {
    super(props);
    this.state = {
      activePage: 1,
      activeIndex: 0,
      lastIndex: this.props.itemsPerPage - 1
    };
  }

  handlePageChange(activePage) {
    const lastIndex = (activePage * this.props.itemsPerPage) - 1;
    const activeIndex = lastIndex - this.props.itemsPerPage + 1;
    this.setState({ activePage, lastIndex, activeIndex });
  }
  render() {
    return (<Fragment>
      {
        this.props.items.filter((item, index) => {
          if (index >= this.state.activeIndex && index <= this.state.lastIndex) {
            return item;
          }
        })
      }
      {
        this.props.items.length > this.props.itemsPerPage
        && <div className="col col-md-12 page-bar">
          <Pagination
            prevPageText='prev'
            nextPageText='next'
            firstPageText='first'
            lastPageText='last'
            hideDisabled
            activePage={this.state.activePage}
            itemsCountPerPage={this.props.itemsPerPage}
            totalItemsCount={this.props.items.length}
            pageRangeDisplayed={this.props.itemsPerPage * 3}
            onChange={this.handlePageChange}
          />
        </div>}

    </Fragment>);
  }
}

List.defaultProps = {
  itemsPerPage: 5
};

export default List;
