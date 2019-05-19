import React, { Component, Fragment } from "react";
import { autobind } from 'core-decorators';
import DayPickerInput from 'react-day-picker/DayPickerInput';
import 'react-day-picker/lib/style.css';
import moment from "moment";

@autobind
class DatePicker extends Component {

  onChange(day) {
    this.props.onChange && this.props.onChange(day);
  }

  formatDisplayDate(date){
    return moment(date).format("DD/MM/YYYY");
  }

  render() {
    return (<DayPickerInput
      formatDate={this.formatDisplayDate}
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
  placeHolder: "DD / MM / YYYY"
};

export default DatePicker;
