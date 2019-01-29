import cx from 'classnames';
import moment from 'moment';
import React, { Component } from 'react';
import Calendar from './calendar';
import Time from './time';
import { autobind } from 'core-decorators';

import "./less/input-moment.scss";

@autobind
class InputMoment extends Component {
  static defaultProps = {
    prevMonthIcon: 'fa fa-angle-left',
    nextMonthIcon: 'fa fa-angle-right',
    minStep: 1,
    hourStep: 1,
    showTime: true
  };

  constructor(args) {
    super(args);
    this.state = {
      tab: 0,
      date: this.props.moment
    };
  }

  handleClickTab = (e, tab) => {
    e.preventDefault();
    this.setState({ tab: tab });
  };

  handleSave = e => {
    e.preventDefault();
    if (this.props.onSave) this.props.onSave();
  };

  handleOnChange(m) {
    this.props.onChange && this.props.onChange(m);
  }

  setToday() {
    const date = moment();
    this.setState({
      date
    });
    this.handleOnChange(date);
  }

  UNSAFE_componentWillReceiveProps(nextProps) {
    this.setState({
      date: nextProps.moment || moment()
    })
  }

  render() {
    const { tab } = this.state;
    const {
      moment: m,
      className,
      prevMonthIcon,
      nextMonthIcon,
      minStep,
      hourStep,
      onSave,
      showTime,
      ...props
    } = this.props;
    const cls = cx('m-input-moment', className);

    return (
      <div className={cls} {...props}>
        {
          showTime &&
          <div className="options">
            <button type="button"
              className={cx('fa fa-calendar-1 im-btn', { 'is-active': tab === 0 })}
              onClick={e => this.handleClickTab(e, 0)}>Date </button>

            <button type="button"
              className={cx('fa fa-clock im-btn', { 'is-active': tab === 1 })}
              onClick={e => this.handleClickTab(e, 1)}>Time </button>
          </div>
        }

        <div className="tabs">
          <Calendar
            className={cx('tab', { 'is-active': tab === 0 })}
            moment={this.state.date}
            onChange={this.handleOnChange}
            prevMonthIcon={this.props.prevMonthIcon}
            nextMonthIcon={this.props.nextMonthIcon} />
          {
            showTime &&
            <Time
              className={cx('tab', { 'is-active': tab === 1 })}
              moment={m}
              minStep={this.props.minStep}
              hourStep={this.props.hourStep}
              onChange={this.handleOnChange} />
          }
        </div>

        {this.props.onSave ? (
          <button
            type="button"
            className="im-btn btn-save ion-checkmark"
            onClick={this.handleSave}
          >
            Save
          </button>
        ) : null}
        {
          this.props.showToday && <button type="button"
            className="im-btn btn-save ion-checkmark"
            onClick={this.setToday}> Today </button>
        }
      </div>
    );
  }
}

export default InputMoment;
