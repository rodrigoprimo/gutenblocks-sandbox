import React, {Component, Fragment} from 'react';
import PropTypes from 'prop-types';
import { Editor } from '@tinymce/tinymce-react';

class EditFieldModal extends Component {
    constructor(props) {
        super(props);
        this.state = {
            modal: false,
            LabelName: '',
            FieldName: '',
            wrapperClass: '',
            fieldType: '',
            validationType: '',
            textFiledValue: '',
            require: false,
            multipleOption: false,
            fieldValue: '',
            OptionValues: [],
            OptionText: [],
            editFieldData: this.props.editFieldData,
            errorMsg: false,
            option: [],
        };
    }

    componentDidMount() {
        0 < this.state.editFieldData.length && this.state.editFieldData.map((item, index) => {
            const enValues = item.values;
            if (undefined !== enValues && 0 < enValues.length) {
                let OptionValues = [];
                let OptionText = []
                let option = [];
                for (let i = 0; i < enValues.length; i++) {
                    OptionValues[i] = enValues[i].value;
                    OptionText[i] = enValues[i].text;
                    option.push({
                        'label': `Option${i + 1}`
                    });
                }
                this.setState({OptionValues, option});
                this.setState({OptionText, option});
            }
        });
    }

    handleChange = (event) => {
        let editFieldData = this.state.editFieldData;
        if ('LabelName' === event.target.name) {
            editFieldData[0].label = event.target.value;
        } else if ('enButtonLabel' === event.target.name) {
            editFieldData[0].button1 = event.target.value;
        } else if ('fieldValue' === event.target.name) {
            editFieldData[0].value = event.target.value;
        } else if( 'textLable' === event.target.name ) {
            editFieldData[0].text = event.target.value;
        } else if( 'FieldName' === event.target.name ) {
            editFieldData[0].id = event.target.value;
            editFieldData[0].name = event.target.value;
        } else if( 'wrapperClass' === event.target.name ) {
            editFieldData[0].className = event.target.value;
        }
        
        this.setState({
            editFieldData: editFieldData
        });

    };
    handleEditorChange = (content, e) => {
        let editFieldData = this.state.editFieldData;
        editFieldData[0].text = content;
        
        this.setState({
            editFieldData: editFieldData
        });

    };

    onSelectValidationType = (event) => {
        event.preventDefault();
        let editFieldData = this.state.editFieldData;
        editFieldData[0].type = event.target.value;
        this.setState({
            editFieldData: editFieldData
        });

    };
    onSelectButtonType = (event) => {
        event.preventDefault();
        let editFieldData = this.state.editFieldData;
        editFieldData[0].button_type = event.target.value;
        this.setState({
            editFieldData: editFieldData
        });
    }

    handleModalClose = (event) => {
        this.props.handleEditModelClose();
    };

    camelCase = (str) => {
        return str.replace(/(?:^\w|[A-Z]|\b\w)/g, function (word, index) {
            return 0 == index ? word.toLowerCase() : word.toUpperCase();
        }).replace(/\s+/g, '');
    };

    handleRequiredCheck = (event) => {
        let checked = event.target.checked;
        let editFieldData = this.state.editFieldData;
        editFieldData[0].required = checked;
        this.setState({
            editFieldData: editFieldData
        });
    };

    handleWrapStyle = (event) => {
        let checked = event.target.checked;
        let editFieldData = this.state.editFieldData;
        editFieldData[0].wrap_style = checked;
        console.log(editFieldData);
        this.setState({
            editFieldData: editFieldData
        });
    };

    handleAllowMultiple = (event) => {
        let checked = event.target.checked;
        let editFieldData = this.state.editFieldData;
        editFieldData[0].multiple = checked;
        this.setState({
            editFieldData: editFieldData
        });
    };

    handleSaveNewField = (event) => {
        const enArr = this.state.editFieldData[0];
        const option = this.state.option;
        const OptionValues = this.state.OptionValues;
        this.setState({errorMsg: false});
        if ('' !== enArr.label || 'Hidden' === enArr.control || 'Checkbox' === enArr.control || 'Display Text' === enArr.control || 'Google-Captcha' === enArr.control) {
            if ('Text Input' === enArr.control) {
                if ('' !== enArr.type) {
                    console.log(this.state.editFieldData);
                    this.props.handleEditField(this.state.editFieldData);
                } else {
                    this.setState({errorMsg: true});
                }
            } else if ('Text Area' === enArr.control) {
                this.props.handleEditField(this.state.editFieldData);
            } else if ('Dropdown Select' === enArr.control || 'Radio' === enArr.control || 'Checkbox' === enArr.control) {
                let optionValueErrorCount = 0;
                if (0 < enArr.values.length) {
                    0 < option.length && option.map(( item, index ) => {
                        if( '' === OptionValues[index] || index >= OptionValues.length || undefined === OptionValues[index]){
                            optionValueErrorCount++;
                        }
                    });

                    if( 0 === optionValueErrorCount ){
                        this.props.handleEditField(this.state.editFieldData);
                    }else{
                        this.setState({errorMsg: true});
                    }
                } else {
                    this.setState({errorMsg: true});
                }
            } else if ('File Upload' === enArr.control) {
                const uploadOptions = enArr.uploadOptions;
                let allowedOption = [];
                for (let key in uploadOptions) {
                    if (uploadOptions.hasOwnProperty(key)) {
                        uploadOptions[key] && allowedOption.push(key);
                    }
                }
                if ('' !== enArr.button1 && 0 < allowedOption.length) {
                    this.props.handleEditField(this.state.editFieldData);
                } else {
                    this.setState({errorMsg: true});
                }
            } else if( 'Hidden' === enArr.control ) {
                this.props.handleEditField(this.state.editFieldData);
            } else if( 'Display Text' === enArr.control ) {
                this.props.handleEditField(this.state.editFieldData);
            } else if( 'Consent' === enArr.control ) {
                this.props.handleEditField(this.state.editFieldData);
            } else if( 'Button' === enArr.control ) {
                if ('' !== enArr.id ){
                    this.props.handleEditField(this.state.editFieldData);
                } else {
                    this.setState({errorMsg: true});
                }
            } else if( 'Google-Captcha' === enArr.control ) {
                this.props.handleEditField(this.state.editFieldData);
            }
        } else {
            this.setState({errorMsg: true});
        }

    };


    addNewOptionHandle = () => {
        const optionLength = this.state.option.length;
        let option = this.state.option;
        option.push({
            'label': `Option${optionLength + 1}`
        });
        $('.multiple-option-group').animate({scrollTop: $('.option-wrap:last').offset().top}, 500);
        this.setState({option});
    };
    deleteOption = (event) => {
        const currentIndex = event.currentTarget.attributes.getNamedItem('index').value;
        let editFieldData = this.state.editFieldData;
        const OptionValues = this.state.OptionValues.filter((cItem, index) => parseInt(index) !== parseInt(currentIndex));
        const enEditFieldDataValue = 0 < editFieldData[0].values.length && editFieldData[0].values.filter((cItem, index) => parseInt(index) !== parseInt(currentIndex));
        editFieldData[0].values = enEditFieldDataValue;
        this.setState({option: this.state.option.filter((cItem, index) => parseInt(index) !== parseInt(currentIndex))});
        this.setState({OptionValues, editFieldData});
    };

    handleOptionChange = (i, event) => {
        let editFieldDataTemp = this.state.editFieldData;
        let enValue = editFieldDataTemp[0].values;
        let optionValues = [...this.state.OptionValues];
        optionValues[i] = event.target.value;
          
        if (i < enValue.length) {
            editFieldDataTemp[0].values[i].value = event.target.value;
        } else {
            for ( let j = 0; j <= i; j++ ){
                if( j >= enValue.length){
                    if( j === i ){
                        editFieldDataTemp[0].values.push({'value': event.target.value});
                    }else{
                        editFieldDataTemp[0].values.push({'value': ''});
                    }
                }
            }

        }
       
       this.setState({OptionValues: optionValues, editFieldData: editFieldDataTemp}); 
    };

    handleOptionTextChange = (i, event) => {
        let editFieldDataTemp = this.state.editFieldData;
        let enValue = editFieldDataTemp[0].values;
        let optionText = [...this.state.OptionText];
        optionText[i] = event.target.value;
          
        if (i < enValue.length) {
            editFieldDataTemp[0].values[i].text = event.target.value;
        } else {
            for ( let j = 0; j <= i; j++ ){
                if( j >= enValue.length){
                    if( j === i ){
                        editFieldDataTemp[0].values.push({'text': event.target.value});
                    }else{
                        editFieldDataTemp[0].values.push({'text': ''});
                    }
                }
            }

        }
       
       this.setState({OptionText: optionText, editFieldData: editFieldDataTemp}); 
    };

    handleOptionEditorChange = (i, content) => {
        let optionText = [...this.state.OptionText];
        let editFieldDataTemp = this.state.editFieldData;
        optionText[i] = content;
        let enValue = editFieldDataTemp[0].values;
        if (i < enValue.length) {
            editFieldDataTemp[0].values[i].text = content;
        } else {
            for ( let j = 0; j <= i; j++ ){
                if( j >= enValue.length){
                    if( j === i ){
                        editFieldDataTemp[0].values.push({'text': content});
                    }else{
                        editFieldDataTemp[0].values.push({'text': ''});
                    }
                }
            }

        }
        this.setState({OptionText: optionText, editFieldData: editFieldDataTemp});
    };
    handleChangeUploadOption = (event) => {
        let checked = event.target.checked;
        let editFieldData = this.state.editFieldData;
        const currentElement = event.currentTarget.attributes.getNamedItem('id').value;
        editFieldData[0].uploadOptions[currentElement] = checked;
        this.setState({
            editFieldData: editFieldData
        });
    };

    render() {
        const {option, OptionValues, OptionText} = this.state;
        return (
            <div className="modal-main">
                <div className="modal-wrap">
                    <div className="modal-inner">
                        <span className="dashicons dashicons-no-alt main-clearbtn"
                              onClick={this.handleModalClose}></span>
                        {0 < this.state.editFieldData.length && this.state.editFieldData.map((item, index) => {
                            const enArr = item;
                            return (
                                <Fragment key={index}>
                                    <div className="add-field-wrap default-checkbox">
                                        <div className="field-label-wrap">
                                            <span>Required</span>
                                        </div>
                                        <div className="field-content-wrap">
                                            <label className="checkbox-container">
                                                <input id="input_checkbox" type="checkbox" checked={enArr.required}
                                                       onChange={this.handleRequiredCheck}/>
                                            </label>
                                        </div>
                                    </div>
                                    {'Hidden' !== enArr.control && 'Checkbox' !== enArr.control && 'Display Text' !== enArr.control && 'Consent' !== enArr.control && 'Google-Captcha' !== enArr.control &&
                                    <div className="add-field-wrap label-name">
                                        <div className="field-label-wrap">
                                            <span>Label<sup className="medatory"> *</sup></span>
                                        </div>
                                        <div className="field-content-wrap">
                                            <label className="en-field" htmlFor="LabelName">
                                                <input
                                                    type="text"
                                                    name="LabelName"
                                                    id="LabelName"
                                                    value={enArr.label}
                                                    className="form-control"
                                                    onChange={this.handleChange}
                                                    placeholder="Type Label"
                                                />
                                            </label>
                                        </div>
                                    </div>
                                    }
                                    {'Consent' !== enArr.control && 'Google-Captcha' !== enArr.control &&
                                    <div className="add-field-wrap field-name">
                                        <div className="field-label-wrap">
                                            <span>Field Name<sup className="medatory"> *</sup></span>
                                        </div>
                                        <div className="field-content-wrap">
                                        
                                            <label className="en-field" htmlFor="FieldName">
                                                <input
                                                    type="text"
                                                    name="FieldName"
                                                    id="FieldName"
                                                    value={enArr.name}
                                                    className="form-control"
                                                    onChange={this.handleChange}
                                                    placeholder="Field Name"
                                                />
                                            </label>
                                        </div>
                                    </div>
                                    }
                                    <div className="add-field-wrap field-name">
                                        <div className="field-label-wrap">
                                            <span>Class Name<sup className="medatory"> *</sup></span>
                                        </div>
                                        <div className="field-content-wrap">
                                        
                                            <label className="en-field" htmlFor="wrapperClass">
                                                <input
                                                    type="text"
                                                    name="wrapperClass"
                                                    id="wrapperClass"
                                                    value={enArr.className}
                                                    className="form-control"
                                                    onChange={this.handleChange}
                                                    placeholder="Field Class Name"
                                                />
                                            </label>
                                        </div>
                                    </div>
                                    { 'Consent' === enArr.control &&
                                    <div className="add-field-wrap label-name">
                                        <div className="field-label-wrap">
                                            <span>Label<sup className="medatory"> *</sup></span>
                                        </div>
                                        <div className="field-content-wrap">
                                            <Editor
                                                value={enArr.label}
                                                id = 'consent-label'
                                                init={{
                                                    height: 100,
                                                    branding: false,
                                                    force_p_newlines : false,
                                                    forced_root_block : false,
                                                    menubar: false,
                                                    statusbar: false,
                                                    paste_as_text: true,
                                                    relative_urls : false,
                                                    plugins: [
                                                    'lists link image textcolor colorpicker paste'
                                                    ],
                                                    toolbar: [
                                                    'bold italic | forecolor backcolor |\
                                                    link | alignleft aligncenter alignright |' 
                                                    ],
                                                }}
                                                onEditorChange={(newValue, editor) => {
                                                    let editFieldData = this.state.editFieldData;
                                                    editFieldData[0].label = newValue;
                                                    
                                                    this.setState({
                                                        editFieldData: editFieldData
                                                    });
                                                }}
                                            />
                                        </div>
                                    </div>
                                    }
                                    {'Text Input' === enArr.control &&
                                    <div className="validation-field">
                                        <div className="add-field-wrap">
                                            <div className="field-label-wrap">
                                                <span>Validation Type<sup className="medatory"> *</sup></span>
                                            </div>
                                            <div className="field-content-wrap">
                                                <select onChange={this.onSelectValidationType} value={enArr.type}>
                                                    <option value="">Select Validation Type</option>
                                                    <option value="text">Text</option>
                                                    <option value="tel">Mobile Number</option>
                                                    <option value="number">Number</option>
                                                    <option value="date">Date</option>
                                                    <option value="time">Time</option>
                                                    <option value="email">Email Address</option>
                                                    <option value="url">URL</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                    }
                                    { 'email' === enArr.type &&
                                        <div className="add-field-wrap email-wrap-checkbox">
                                            <div className="field-label-wrap">
                                                <span>Apply Styling</span>
                                            </div>
                                            <div className="field-content-wrap">
                                                <label className="checkbox-container">
                                                    <input id="input_style_wrap" type="checkbox" checked={enArr.wrap_style}
                                                        onChange={this.handleWrapStyle}/>
                                                </label>
                                            </div>
                                        </div>
                                    }
                                    {'Text Area' === enArr.control &&
                                    <div className="validation-field">

                                    </div>
                                    }
                                    {'Dropdown Select' === enArr.control &&
                                    <div className="validation-field">
                                        <div className="add-field-wrap">
                                            <div className="field-content-wrap">
                                                <input type="checkbox" className="dff-multiple" name="multiple"
                                                       id="multiple-allow" checked={enArr.multiple}
                                                       onChange={this.handleAllowMultiple}/>
                                                <label htmlFor="multiple-allow">Allow Multiple Selections</label>
                                            </div>
                                        </div>
                                        <div className="add-field-wrap">
                                            <div className="field-label-wrap">
                                                <span>Value <sup className="medatory"> *</sup></span>
                                            </div>
                                            <div className="field-content-wrap">
                                                <div className="multiple-option">
                                                    <div className="multiple-option-group">
                                                        {
                                                            0 < option.length && option.map((item, index) => (
                                                                <Fragment key={index}>
                                                                    <div className="option-wrap">
                                                                        <label className="en-field" htmlFor={`option_${index}`}>
                                                                            <input
                                                                                type="text"
                                                                                name={`option_${index}`}
                                                                                id={`option_${index}`}
                                                                                value={OptionText[index] ? OptionText[index] : ''}
                                                                                className="form-control"
                                                                                onChange={this.handleOptionTextChange.bind(this, index)}
                                                                                placeholder="Option label"
                                                                            />
                                                                        </label>
                                                                        <label className="en-field" htmlFor={`option_${index}`}>
                                                                            <input
                                                                                type="text"
                                                                                name={`option_${index}`}
                                                                                id={`option_${index}`}
                                                                                value={OptionValues[index] ? OptionValues[index] : ''}
                                                                                className="form-control"
                                                                                onChange={this.handleOptionChange.bind(this, index)}
                                                                                placeholder="Option value"
                                                                                dataType="Value"
                                                                            />
                                                                        </label>
                                                                        <span
                                                                            className="dashicons dashicons-no-alt remove-option-text"
                                                                            index={index}
                                                                            onClick={this.deleteOption}></span>
                                                                    </div>
                                                                </Fragment>
                                                            ))
                                                        }
                                                    </div>
                                                    <div className="add-new-option-text"
                                                         onClick={this.addNewOptionHandle}>
                                                        <span className="dashicons dashicons-plus-alt2"></span>
                                                        <span>Add Option</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    }
                                    {'Radio' === enArr.control &&
                                    <div className="validation-field">
                                        <div className="add-field-wrap">
                                            <div className="field-label-wrap">
                                                <span>Value<sup className="medatory"> *</sup></span>
                                            </div>
                                            <div className="field-content-wrap">
                                                <div className="multiple-option">
                                                    <div className="multiple-option-group">
                                                        {
                                                            0 < option.length && option.map((item, index) => (
                                                                <Fragment key={index}>
                                                                    <div className="option-wrap">
                                                                        <label className="en-field" htmlFor={`option_${index}`}>
                                                                            <input
                                                                                type="text"
                                                                                name={`option_${index}`}
                                                                                id={`option_${index}`}
                                                                                value={OptionText[index] ? OptionText[index] : ''}
                                                                                className="form-control"
                                                                                onChange={this.handleOptionTextChange.bind(this, index)}
                                                                                placeholder="Option label"
                                                                            />
                                                                        </label>
                                                                        <label className="en-field" htmlFor={`option_${index}`}>
                                                                            <input
                                                                                type="text"
                                                                                name={`option_${index}`}
                                                                                id={`option_${index}`}
                                                                                value={OptionValues[index] ? OptionValues[index] : ''}
                                                                                className="form-control"
                                                                                onChange={this.handleOptionChange.bind(this, index)}
                                                                                placeholder={item.label}
                                                                            />
                                                                        </label>
                                                                        <span
                                                                            className="dashicons dashicons-no-alt remove-option-text"
                                                                            index={index}
                                                                            onClick={this.deleteOption}></span>
                                                                    </div>
                                                                </Fragment>
                                                            ))
                                                        }
                                                    </div>
                                                    <div className="add-new-option-text"
                                                         onClick={this.addNewOptionHandle}>
                                                        <span className="dashicons dashicons-plus-alt2"></span>
                                                        <span>Add Option</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    }
                                    {'Checkbox' === enArr.control &&
                                    <div className="validation-field">
                                        <div className="add-field-wrap">
                                            <div className="field-label-wrap">
                                                <span>Value<sup className="medatory"> *</sup></span>
                                            </div>
                                            <div className="field-content-wrap">
                                                <div className="multiple-option">
                                                    <div className="multiple-option-group">
                                                        {
                                                            0 < option.length && option.map((item, index) => (
                                                                <Fragment key={index}>
                                                                    <div className="option-wrap">
                                                                        <label className="en-field" htmlFor={`option_${index}`}>
                                                                            <input
                                                                                type="text"
                                                                                name={`option_${index}`}
                                                                                id={`option_${index}`}
                                                                                value={OptionText[index] ? OptionText[index] : ''}
                                                                                className="form-control"
                                                                                onChange={this.handleOptionTextChange.bind(this, index)}
                                                                                placeholder="Option label"
                                                                            />
                                                                        </label>
                                                                        <label className="en-field" htmlFor={`option_${index}`}>
                                                                            <input
                                                                                type="text"
                                                                                name={`option_${index}`}
                                                                                id={`option_${index}`}
                                                                                value={OptionValues[index] ? OptionValues[index] : ''}
                                                                                className="form-control"
                                                                                onChange={this.handleOptionChange.bind(this, index)}
                                                                                placeholder="Option value"
                                                                            />
                                                                        </label>
                                                                        <span
                                                                            className="dashicons dashicons-no-alt remove-option-text"
                                                                            index={index}
                                                                            onClick={this.deleteOption}></span>
                                                                    </div>
                                                                </Fragment>
                                                            ))
                                                        }
                                                    </div>
                                                    <div className="add-new-option-text"
                                                         onClick={this.addNewOptionHandle}>
                                                        <span className="dashicons dashicons-plus-alt2"></span>
                                                        <span>Add Option</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    }
                                    {'File Upload' === enArr.control &&
                                    <div className="validation-field">
                                        {0 < Object.keys(enArr.uploadOptions).length &&
                                        <div className="add-field-wrap">
                                            <div className="field-label-wrap">
                                                <span>Upload Options<sup className="medatory"> *</sup></span></div>
                                            <div className="field-content-wrap">
                                                <div className="multiple-check-option">
                                                    <div className="check-option-wrap">
                                                        <label htmlFor="pdf">
                                                            <input name="uploadOption[]"
                                                                   checked={enArr.uploadOptions.pdf}
                                                                   type="checkbox" id="pdf"
                                                                   onChange={this.handleChangeUploadOption}/>
                                                        </label> .pdf
                                                    </div>
                                                    <div className="check-option-wrap">
                                                        <label htmlFor="doc">
                                                            <input name="uploadOption[]"
                                                                   checked={enArr.uploadOptions.doc}
                                                                   type="checkbox" id="doc"
                                                                   onChange={this.handleChangeUploadOption}/>
                                                        </label> .doc
                                                    </div>
                                                    <div className="check-option-wrap">
                                                        <label htmlFor="png">
                                                            <input name="uploadOption[]"
                                                                   checked={enArr.uploadOptions.png}
                                                                   type="checkbox" id="png"
                                                                   onChange={this.handleChangeUploadOption}/>
                                                        </label> .png
                                                    </div>
                                                    <div className="check-option-wrap">
                                                        <label htmlFor="xlsx">
                                                            <input name="uploadOption[]"
                                                                   checked={enArr.uploadOptions.xlsx}
                                                                   type="checkbox" id="xlsx"
                                                                   onChange={this.handleChangeUploadOption}/>
                                                        </label> .xlsx
                                                    </div>
                                                    <div className="check-option-wrap">
                                                        <label htmlFor="pptx">
                                                            <input name="uploadOption[]"
                                                                   checked={enArr.uploadOptions.pptx}
                                                                   type="checkbox" id="pptx"
                                                                   onChange={this.handleChangeUploadOption}/>
                                                        </label> .pptx
                                                    </div>
                                                    <div className="check-option-wrap">
                                                        <label htmlFor="jpg">
                                                            <input name="uploadOption[]"
                                                                   checked={enArr.uploadOptions.jpg}
                                                                   type="checkbox" id="jpg"
                                                                   onChange={this.handleChangeUploadOption}/>
                                                        </label> .jpg
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        }
                                        <div className="add-field-wrap">
                                            <div className="field-label-wrap">
                                                <span>Button Label 1<sup className="medatory"> *</sup></span>
                                            </div>
                                            <div className="field-content-wrap">
                                                <div className="multiple-option">
                                                    <div className="multiple-option-group">
                                                        <div className="option-wrap">
                                                            <label className="en-field" htmlFor="enButtonLabel">
                                                                <input
                                                                    type="text"
                                                                    name="enButtonLabel"
                                                                    id="enButtonLabel"
                                                                    value={enArr.button1}
                                                                    className="form-control"
                                                                    onChange={this.handleChange}
                                                                    placeholder="Type Label"
                                                                />
                                                            </label>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    }
                                    {'Hidden' === enArr.control && 
                                    <div className="validation-field">
                                    <div className="add-field-wrap">
                                        <div className="field-label-wrap">
                                            <span>Field Value</span>
                                        </div>
                                        <div className="field-content-wrap">
                                            <input
                                                    type="text"
                                                    name="fieldValue"
                                                    id="fieldValue"
                                                    value={enArr.value}
                                                    className="form-control"
                                                    onChange={this.handleChange}
                                                    placeholder="Value"
                                            />
                                        </div>
                                    </div>
                                    </div>
                                    }
                                    {'Display Text' === enArr.control && 
                                    <div className="validation-field">
                                    <div className="add-field-wrap">
                                        <div className="field-label-wrap">
                                            <span>Field Value</span>
                                        </div>
                                        <div className="field-content-wrap">
                                            <Editor
                                                value={enArr.text}
                                                init={{
                                                    placeholder: "Option label",
                                                    height: 100,
                                                    force_p_newlines : false,
                                                    forced_root_block : false,
                                                    branding: false,
                                                    menubar: false,
                                                    statusbar: false,
                                                    paste_as_text: true,
                                                    relative_urls : false,
                                                    plugins: [
                                                    'lists link image textcolor colorpicker paste'
                                                    ],
                                                    toolbar: [
                                                    'bold italic | forecolor backcolor |\
                                                    link | alignleft aligncenter alignright |' 
                                                    ],
                                                }}
                                                onEditorChange={this.handleEditorChange.bind(this)}
                                            />
                                        </div>
                                    </div>
                                    </div>
                                    }
                                    {'Consent' === enArr.control && 
                                    <div className="validation-field">
                                    <div className="add-field-wrap">
                                        <div className="field-label-wrap">
                                            <span>Consent Text<sup class="medatory"> *</sup></span>
                                        </div>
                                        <div className="field-content-wrap">
                                            <Editor
                                                value={enArr.text}
                                                init={{
                                                    placeholder: "Option label",
                                                    height: 100,
                                                    force_p_newlines : false,
                                                    forced_root_block : false,
                                                    branding: false,
                                                    menubar: false,
                                                    statusbar: false,
                                                    paste_as_text: true,
                                                    relative_urls : false,
                                                    plugins: [
                                                    'lists link image textcolor colorpicker paste'
                                                    ],
                                                    toolbar: [
                                                    'bold italic | forecolor backcolor |\
                                                    link | alignleft aligncenter alignright |' 
                                                    ],
                                                }}
                                                onEditorChange={this.handleEditorChange.bind(this)}
                                            />
                                        </div>
                                    </div>
                                    </div>
                                    }
                                    {'Button' === enArr.control && 
                                    <div className="validation-field">
                                    <div className="add-field-wrap">
                                        <div className="field-label-wrap">
                                            <span>Button Type</span>
                                        </div>
                                        <div className="field-content-wrap">
                                            <select onChange={this.onSelectButtonType} value={enArr.button_type}>
                                                <option value="">Select Button Type</option>
                                                <option value="submit">Submit</option>
                                                <option value="reset">Reset</option>
                                                <option value="button">Next</option>
                                            </select>
                                        </div>
                                    </div>
                                    </div>
                                    }
                                    { 'Button' === enArr.control && 'submit' === enArr.button_type &&
                                        <div className="add-field-wrap email-wrap-checkbox">
                                            <div className="field-label-wrap">
                                                <span>Apply Styling</span>
                                            </div>
                                            <div className="field-content-wrap">
                                                <label className="checkbox-container">
                                                    <input id="input_style_wrap" type="checkbox" checked={enArr.wrap_style}
                                                        onChange={this.handleWrapStyle}/>
                                                </label>
                                            </div>
                                        </div>
                                    }
                                </Fragment>
                            );
                        })
                        }
                        <div className="button-wrapper add-field-wrap">
                            <div className="field-content-wrap">
                                <input type="button" value="Save" className="button button-primary"
                                       onClick={this.handleSaveNewField}/>
                                <input type="button" value="Cancel" className="button button-primary"
                                       onClick={this.handleModalClose}/>
                            </div>
                            {this.state.errorMsg &&
                            <div className="error-msg">Please complete all required fields (indicated with *).</div>}
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}

export default EditFieldModal;
EditFieldModal.propTypes = {
    handleEditField: PropTypes.func.isRequired,
    editFieldData: PropTypes.func.isRequired,
    handleEditModelClose: PropTypes.func.isRequired,
};
