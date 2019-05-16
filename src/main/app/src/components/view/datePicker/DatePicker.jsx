import React, { Component, Fragment } from "react";
import { autobind } from 'core-decorators';
import DayPickerInput from 'react-day-picker/DayPickerInput';
import 'react-day-picker/lib/style.css';


@autobind
class DatePicker extends Component {

  onChange(day) {
    this.props.onChange && this.props.onChange(day);
  }

  render() {
    return (<DayPickerInput
      dayPickerProps={{
        "fromMonth": new Date(),
        todayButton: 'Today',
        disabledDays: {
          before: new Date()
        },
        ...this.props.dayPickerProps
      }}
      placeholder={this.props.placeHolder}
      onDayChange={this.onChange} />);
  }

}


DatePicker.defaultProps = {
  dayPickerProps: {},
  placeHolder: "YYYY-MM-DD"
};

export default DatePicker;
