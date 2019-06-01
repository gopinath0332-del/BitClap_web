import React, { Component } from "react";
import Creatable from 'react-select/lib/Creatable';
import Select from "react-select";
import { autobind } from 'core-decorators';

import styles from "./dropdown.scss";

@autobind
class DropDown extends Component {
  constructor(args) {
    super(args);
    this.state = {
      value: null
    };
  }

  UNSAFE_componentWillReceiveProps(nextProps) {
    this.setState({
      value: nextProps.value
    });
  }
  dropDownStyles = {
    menu: (provided, state) => ({
      ...provided,
      maxHeight: "250px",
      zIndex: 99999,
      overflow: "auto"
    })
  };
  getProps() {
    const { value,
      isMulti = false,
      clear = false,
      isClearable = true,
      closeMenuOnSelect = true,
      placeholder = "Select....",
      isLoading = false,
      isDisabled = true,
      defaultValue = null,
      options = []
    } = this.props;
    let selectedValue = this.state.value ? this.state.value : value;
    if (clear) {
      selectedValue = null;
    }
    return {
      value: selectedValue,
      isMulti,
      isClearable,
      closeMenuOnSelect,
      placeholder,
      styles: this.dropDownStyles,
      isLoading,
      isDisabled,
      options,
      defaultValue,
      onChange: this.onSelectChange
    };
  }
  onSelectChange(value) {
    this.props.onChange && this.props.onChange(value);
  }
  render() {
    const props = this.getProps();
    return (
      <div className={this.props.className} style={{ width: this.props.controlWidth || "auto" }} title={props.value ? props.value.label : ""}>
        {
          this.props.creatable ?
            <Creatable {...props} />
            :
            <Select {...props} />
        }
      </div>
    );
  }
}

export default DropDown;
