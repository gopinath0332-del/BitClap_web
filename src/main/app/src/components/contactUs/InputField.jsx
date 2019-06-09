import React,{Fragment,Component} from 'react';
import  Form, {Control} from 'react-bootstrap/Form';
import './input.scss';

function InputField(props) {
    return(
        <Fragment>
            <Control className="my_input" as ={props.textarea ? "textarea":'input'}
            type={props.type} 
            readOnly={props.readOnly ? true:false}
            value={props.value}
            placeholder={props.placeholder}
            onChange={props.changeHandler} />
            <span className="my_bar"><i></i></span>
            <div className="error_txt">
                <p>{props.errorText}</p>
            </div>
        </Fragment>
    );
}

export default InputField;